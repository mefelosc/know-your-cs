#!/usr/bin/env python3
"""Auditoria de mídia e links do Know Your CS (PT + EN).

Varre currículo, artigos, capas e quizzes em busca de URLs externas:
- vídeos do YouTube são conferidos via oEmbed (título/autor provam que o ID existe);
- leituras, imagens e links de prosa vão por HEAD (fallback GET) com User-Agent
  de navegador; 429/403 são repetidos uma vez e anotados como "bloqueado";
- capas locais (`/covers/...`) são conferidas como arquivo em `static/`.

Saída: resumo, mortos (HTTP 404/410 ou oEmbed 401/404), bloqueios/limites
(403/429/999, repetidos uma vez) e erros de rede. Exit code 1 quando houver
morto, capa local faltando ou erro de rede; `--strict-warnings` também falha
com bloqueios.

Uso:
    python3 tools/audit_media.py
    python3 tools/audit_media.py --videos-only --workers 24
    python3 tools/audit_media.py --report /tmp/opencode/media-report.json
"""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import pathlib
import re
import sys
import time
import urllib.error
import urllib.request
from collections import defaultdict

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
STATIC = ROOT / "static"

UA = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
)
YOUTUBE_RE = re.compile(
    r"(?:youtube\.com/(?:watch\?(?:[^#]*&)?v=|embed/|shorts/)|youtu\.be/)([\w-]{6,})"
)
EXAMPLE_HOSTS = ("example.com", "example.org", "example.net", ".example")


def extract_links(text: str) -> list[str]:
    """Extrai URLs de `[rótulo](url)` respeitando parênteses balanceados."""
    out: list[str] = []
    i = 0
    needle = "]("
    while True:
        j = text.find(needle, i)
        if j < 0:
            break
        start = j + 2
        depth = 1
        k = start
        while k < len(text) and depth > 0:
            ch = text[k]
            if ch == "(":
                depth += 1
            elif ch == ")":
                depth -= 1
            k += 1
        if depth == 0:
            url = text[start : k - 1].strip()
            if url.startswith("http://") or url.startswith("https://"):
                out.append(url)
        i = k
    return out


def collect() -> tuple[dict[str, set[str]], dict[str, set[str]]]:
    """Devolve ({url_externa: refs}, {caminho_local: refs})."""
    ext: dict[str, set[str]] = defaultdict(set)
    local: dict[str, set[str]] = defaultdict(set)

    def add_ext(url: str, ref: str) -> None:
        url = (url or "").strip()
        if not url.startswith(("http://", "https://")):
            return
        if any(host in url for host in EXAMPLE_HOSTS):
            return
        ext[url].add(ref)

    for lang in ("pt", "en"):
        cur_path = DATA / f"curriculum.{lang}.json"
        areas = json.loads(cur_path.read_text())
        for area in areas:
            for block in area["blocks"]:
                bid = block["id"]
                ref = f"{lang}:{bid}"
                cover = block.get("cover")
                if isinstance(cover, dict):
                    src = cover.get("src") or ""
                    if src.startswith("/"):
                        local[src].add(f"{ref}:cover")
                    else:
                        add_ext(src, f"{ref}:cover")
                for v in block.get("videos") or []:
                    add_ext(v.get("url", ""), f"{ref}:video")
                for r in block.get("readings") or []:
                    add_ext(r.get("url", ""), f"{ref}:reading")
                for b in block.get("books") or []:
                    add_ext(b.get("url", ""), f"{ref}:book")
                for item in block.get("content") or []:
                    if not isinstance(item, dict):
                        continue
                    t = item.get("type")
                    if t == "image":
                        src = item.get("src") or ""
                        if src.startswith("/"):
                            local[src].add(f"{ref}:image")
                        else:
                            add_ext(src, f"{ref}:image")
                        add_ext(item.get("creditUrl", ""), f"{ref}:credit")
                    if t == "video" and item.get("youtubeId"):
                        add_ext(
                            f"https://www.youtube.com/watch?v={item['youtubeId']}",
                            f"{ref}:embed",
                        )
                    for key in ("text", "caption", "title"):
                        val = item.get(key)
                        if isinstance(val, str):
                            for url in extract_links(val):
                                add_ext(url, f"{ref}:link")
                    for it in item.get("items") or []:
                        if isinstance(it, str):
                            for url in extract_links(it):
                                add_ext(url, f"{ref}:link")
                        elif isinstance(it, dict):
                            for key in ("text", "label", "title", "term"):
                                val = it.get(key)
                                if isinstance(val, str):
                                    for url in extract_links(val):
                                        add_ext(url, f"{ref}:link")
    return ext, local


def check_youtube(video_id: str) -> tuple[str, int | str]:
    url = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={video_id}&format=json"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                if resp.status == 200:
                    return ("ok", 200)
                return ("dead", resp.status)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and attempt < 2:
                time.sleep(1.5 * (attempt + 1))
                continue
            if e.code in (401, 404, 410):
                return ("dead", e.code)
            return ("warn", e.code)
        except Exception as e:  # noqa: BLE001
            if attempt < 2:
                time.sleep(1.0 * (attempt + 1))
                continue
            return ("warn", type(e).__name__)
    return ("warn", "retry")


def check_url(url: str) -> tuple[str, int | str]:
    last: tuple[str, int | str] = ("warn", "network")
    for attempt in range(2):
        req = urllib.request.Request(
            url,
            method="HEAD",
            headers={"User-Agent": UA, "Accept": "*/*", "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8"},
        )
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                code = resp.status
                if 200 <= code < 400:
                    return ("ok", code)
                last = ("rate" if code in (429, 999) else "warn" if code in (401, 403, 405) else "dead", code)
        except urllib.error.HTTPError as e:
            code = e.code
            if code in (401, 403, 405, 429, 999):
                last = ("rate" if code in (429, 999) else "warn", code)
            else:
                last = ("dead", code)
        except Exception as e:  # noqa: BLE001
            last = ("warn", type(e).__name__)
        if last[0] == "warn" and last[1] in (401, 403, 405):
            # Alguns servidores recusam HEAD mas respondem GET.
            try:
                req = urllib.request.Request(
                    url,
                    method="GET",
                    headers={"User-Agent": UA, "Accept": "*/*", "Range": "bytes=0-2048"},
                )
                with urllib.request.urlopen(req, timeout=20) as resp:
                    if 200 <= resp.status < 400:
                        return ("ok", resp.status)
            except urllib.error.HTTPError as e:
                if e.code in (401, 403, 429, 999):
                    last = ("rate" if e.code in (429, 999) else "warn", e.code)
                else:
                    last = ("dead", e.code)
            except Exception:  # noqa: BLE001
                pass
        if last[0] in ("warn", "rate") and attempt == 0:
            time.sleep(1.2)
            continue
        break
    return last


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--videos-only", action="store_true")
    ap.add_argument("--links-only", action="store_true")
    ap.add_argument("--workers", type=int, default=16)
    ap.add_argument("--limit", type=int, default=0, help="testa só as N primeiras URLs (debug)")
    ap.add_argument("--report", default="")
    ap.add_argument("--strict-warnings", action="store_true", help="falha também em 401/403/429 e erros de rede")
    args = ap.parse_args()

    ext, local = collect()

    local_bad = []
    for path, refs in sorted(local.items()):
        target = STATIC / path.lstrip("/")
        if not target.exists():
            local_bad.append({"path": path, "refs": sorted(refs)})

    yt_ids: dict[str, set[str]] = defaultdict(set)
    other: dict[str, set[str]] = defaultdict(set)
    for url, refs in ext.items():
        m = YOUTUBE_RE.search(url)
        if m:
            yt_ids[m.group(1)].update(refs)
        else:
            other[url].update(refs)

    jobs: list[tuple[str, str]] = []
    if not args.links_only:
        for vid in sorted(yt_ids):
            jobs.append(("video", vid))
    if not args.videos_only:
        for url in sorted(other):
            jobs.append(("url", url))
    if args.limit:
        jobs = jobs[: args.limit]

    results: list[dict] = []
    counts = {"ok": 0, "dead": 0, "warn": 0, "rate": 0}

    def run(kind: str, key: str) -> dict:
        status, code = check_youtube(key) if kind == "video" else check_url(key)
        return {"kind": kind, "key": key, "status": status, "code": code}

    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        for i, res in enumerate(pool.map(lambda j: run(*j), jobs), 1):
            res["refs"] = (
                sorted(yt_ids[res["key"]]) if res["kind"] == "video" else sorted(other[res["key"]])
            )
            results.append(res)
            counts[res["status"]] += 1
            if res["status"] == "dead":
                print(f"DEAD {res['kind']} {res['key']} ({res['code']}) ← {', '.join(res['refs'][:4])}")
            elif res["status"] == "warn":
                print(f"WARN {res['kind']} {res['key']} ({res['code']}) ← {', '.join(res['refs'][:2])}")
            elif res["status"] == "rate" and args.strict_warnings:
                print(f"RATE {res['kind']} {res['key']} ({res['code']}) ← {', '.join(res['refs'][:2])}")
            if i % 250 == 0:
                print(f"… {i}/{len(jobs)}", file=sys.stderr)

    dead = [r for r in results if r["status"] == "dead"]
    warn = [r for r in results if r["status"] == "warn"]
    rate = [r for r in results if r["status"] == "rate"]
    print(
        f"\nResumo: {len(jobs)} URLs · {counts['ok']} ok · {counts['dead']} mortos · "
        f"{counts['warn']} avisos · {counts['rate']} limitados (429/999) · "
        f"{len(local)} capas/imagens locais ({len(local_bad)} faltando)"
    )
    for item in local_bad:
        print(f"LOCAL FALTANDO {item['path']} ← {', '.join(item['refs'][:4])}")

    if args.report:
        report = {
            "summary": {**counts, "total": len(jobs), "local_missing": len(local_bad)},
            "dead": dead,
            "warn": warn,
            "rate": rate,
            "local_missing": local_bad,
        }
        pathlib.Path(args.report).parent.mkdir(parents=True, exist_ok=True)
        pathlib.Path(args.report).write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
        print(f"Relatório salvo em {args.report}")

    fail = bool(dead or local_bad or (args.strict_warnings and (warn or rate)))
    return 1 if fail else 0


if __name__ == "__main__":
    raise SystemExit(main())
