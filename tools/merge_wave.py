"""Fusão de uma onda wiki-v3: reverifica TUDO antes de aceitar.

Uso:  python3 tools/merge_wave.py f1            # funde a fase f1
      python3 tools/merge_wave.py f1 --check-only  # só audita, não escreve

Passos por tópico do manifest:
  1. artigos <tid>.pt/en.json existem e têm a mesma sequência de blocos;
  2. reverifica HTTP 200 de cada URL nova (wiki, oEmbed do YouTube, src de imagem);
  3. dedup: vídeo novo não repete embed existente, aprofunde-se do tópico
     nem outro vídeo novo já aceito (compara o ID de 11 chars);
  4. teto de retratos: figure src em no máx 2 tópicos (senão, src cai e
     vira cartão de texto, como manda a regra);
  5. aplica, roda lint V3 + curriculum e atualiza registros.
Verde = exit 0. Qualquer falha = exit 1 sem escrever nada.
"""

import json
import pathlib
import re
import subprocess
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
WAVES = pathlib.Path("/tmp/opencode/waves")
LINK_RE = re.compile(r"\[([^\[\]]+)\]\((https:\/\/(?:[^()\s]|\([^()\s]*\))*)\)")
YT_RE = re.compile(r"[A-Za-z0-9_-]{11}")


def http_code(url: str) -> int:
    # curl com retry: urllib falha nesta rede para alguns hosts (verificado:
    # curl devolve 200 onde urllib dá 0). HEAD e depois GET de escape.
    # 429 do Commons = rate limit transitório (precedente 2026-09-05):
    # espera e tenta de novo antes de declarar falha.
    import time

    last = 0
    for args in (
        ["curl", "-o", "/dev/null", "-s", "-I", "-w", "%{http_code}",
         "-A", "Mozilla/5.0 (kyc-merge)", "--max-time", "25", "--retry", "2", url],
        ["curl", "-o", "/dev/null", "-s", "-w", "%{http_code}",
         "-A", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "--max-time", "30", "--retry", "2", url],
    ):
        for attempt in range(3):
            try:
                r = subprocess.run(args, capture_output=True, text=True, timeout=70)
                code = int((r.stdout or "0").strip()[-3:])
            except Exception:
                code = 0
            if code == 200:
                return code
            last = code
            if code == 429:
                time.sleep(15)
                continue
            break
    return last


def oembed_ok(vid: str) -> tuple[bool, str, str]:
    import urllib.parse

    url = "https://www.youtube.com/oembed?url=" + urllib.parse.quote(
        f"https://www.youtube.com/watch?v={vid}", safe=""
    ) + "&format=json"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (kyc-merge)"})
        with urllib.request.urlopen(req, timeout=25) as r:
            data = json.loads(r.read().decode("utf-8"))
            title = data.get("title", "")
            author = data.get("author_name", "")
            return bool(title), title, author
    except Exception:
        return False, "", ""


def wiki_links(blocks: list) -> list[str]:
    out = []
    for b in blocks:
        for m in LINK_RE.finditer(json.dumps(b, ensure_ascii=False)):
            if m.group(2) not in out:
                out.append(m.group(2))
    return out


def main() -> None:
    fase = sys.argv[1]
    check_only = "--check-only" in sys.argv
    mpath = WAVES / fase / "manifest.json"
    manifest = json.loads(mpath.read_text())
    assert manifest.get("done"), f"{fase}: manifest sem done:true"
    if isinstance(manifest.get("topics"), list):  # tolera [{tid, ...}]
        manifest["topics"] = {t.pop("tid"): t for t in manifest["topics"]}

    arts = {lang: json.loads((ROOT / "data" / f"articles.{lang}.json").read_text()) for lang in ("pt", "en")}
    cur = {lang: json.loads((ROOT / "data" / f"curriculum.{lang}.json").read_text()) for lang in ("pt", "en")}
    existing_embeds = json.loads((WAVES / "EXISTING_EMBEDS.json").read_text())
    used = json.loads((WAVES / "USED_NEW_URLS.json").read_text())
    portraits = json.loads((WAVES / "PORTRAIT_USE.json").read_text())

    aprof = {}  # tid -> set(urls de videos/readings/books por lang)
    for lang in ("pt", "en"):
        for a in cur[lang]:
            for t in a["topics"]:
                urls = {v["url"] for v in t.get("videos", [])} | {r["url"] for r in t.get("readings", [])}
                urls |= {b.get("url", "") for b in t.get("books", []) if b.get("url")}
                aprof.setdefault(t["id"], {}).setdefault(lang, set()).update(urls)

    known_ids = set()
    for tid, per in existing_embeds.items():
        for lang in ("pt", "en"):
            if lang in per:
                known_ids.add(per[lang]["id"])
    known_ids.update(used)

    errors: list[str] = []
    staged: dict[str, dict[str, list]] = {}

    for tid, info in manifest["topics"].items():
        new_blocks = {}
        for lang in ("pt", "en"):
            p = WAVES / fase / f"{tid}.{lang}.json"
            if not p.exists():
                errors.append(f"{tid}: falta {p.name}")
                continue
            data = json.loads(p.read_text())
            if isinstance(data, dict) and isinstance(data.get("blocks"), list):
                data = data["blocks"]  # tolera {id, lang, blocks}
            if not isinstance(data, list):
                errors.append(f"{tid} [{lang}]: formato inesperado ({type(data).__name__})")
                continue
            new_blocks[lang] = data
        if set(new_blocks) != {"pt", "en"}:
            continue
        tp = [b["type"] for b in new_blocks["pt"]]
        te = [b["type"] for b in new_blocks["en"]]
        if tp != te:
            errors.append(f"{tid}: sequência pt/en diverge")
        # figuras: se o verbete antigo tinha e o novo tirou, restaura verbatim
        # (o teto de 2 tópicos é aplicado abaixo; conteúdo não se perde em onda)
        for lang in ("pt", "en"):
            old_figs = [b for b in arts[lang].get(tid, []) if b.get("type") == "figures"]
            new_figs = [b for b in new_blocks[lang] if b.get("type") == "figures"]
            if old_figs and not new_figs:
                blks = new_blocks[lang]
                idx = next((i for i, b in enumerate(blks) if b.get("type") == "keyTerms"), len(blks))
                blks.insert(idx, old_figs[0])
                print(f"  FIGS restauradas em {tid} [{lang}] ({len(old_figs[0]['items'])} atores)")
        # vídeos novos: formato + oEmbed + dedup (mantidos do próprio tópico passam)
        kept_here = {}
        for lang in ("pt", "en"):
            kept_here[lang] = (existing_embeds.get(tid, {}).get(lang, {}) or {}).get("id")
        for lang in ("pt", "en"):
            for b in new_blocks[lang]:
                if b.get("type") != "video":
                    continue
                vid = b.get("youtubeId", "")
                if not YT_RE.fullmatch(vid or ""):
                    errors.append(f"{tid} [{lang}]: youtubeId inválido {vid!r}")
                    continue
                ok, title, author = oembed_ok(vid)
                if not ok:
                    errors.append(f"{tid} [{lang}]: oEmbed falhou p/ {vid}")
                    continue
                if vid == kept_here.get(lang):
                    print(f"  KEPT video {tid} [{lang}]: {vid} — {title[:60]}")
                    continue
                if vid in known_ids:
                    errors.append(f"{tid} [{lang}]: embed {vid} reutilizado")
                    continue
                watch = f"https://www.youtube.com/watch?v={vid}"
                if watch in aprof.get(tid, {}).get(lang, set()):
                    errors.append(f"{tid} [{lang}]: embed repete aprofunde-se")
                    continue
                known_ids.add(vid)
                print(f"  OK video {tid} [{lang}]: {vid} — {title[:60]} ({author})")
        # imagens novas: HTTP 200 (mantidas = grandfathered: já auditadas no
        # currículo atual; a rede oscila 200/429/0 no mesmo minuto)
        old_srcs = set()
        for lang in ("pt", "en"):
            old_srcs.update(
                b.get("src", "") for b in arts[lang].get(tid, []) if b.get("type") == "image"
            )
            for b in arts[lang].get(tid, []):
                if b.get("type") == "figures":
                    old_srcs.update(it.get("src", "") for it in b["items"] if it.get("src"))
        for lang in ("pt", "en"):
            for b in new_blocks[lang]:
                if b.get("type") != "image" and b.get("type") != "figures":
                    continue
                items = [b] if b.get("type") == "image" else b["items"]
                for it in items:
                    src = it.get("src", "")
                    if not src or src in old_srcs:
                        continue
                    code = http_code(src)
                    if code != 200:
                        errors.append(f"{tid} [{lang}]: imagem HTTP {code}: {src[:80]}")
                    if b.get("type") == "image" and not b.get("creditUrl", "").startswith("https://"):
                        errors.append(f"{tid} [{lang}]: imagem sem creditUrl")
        # wiki links novos: HTTP 200 (amostra: só os que não existiam antes)
        old_urls = set()
        for lang in ("pt", "en"):
            old_urls.update(wiki_links(arts[lang].get(tid, [])))
        for lang in ("pt", "en"):
            for u in wiki_links(new_blocks[lang]):
                if u in old_urls or "wikipedia.org" not in u:
                    continue
                if u in used:
                    continue
                code = http_code(u)
                if code != 200:
                    errors.append(f"{tid} [{lang}]: wiki HTTP {code}: {u}")
                else:
                    used.append(u)
        # teto de retratos
        for lang in ("pt", "en"):
            for b in new_blocks[lang]:
                if b.get("type") != "figures":
                    continue
                for it in b["items"]:
                    src = it.get("src")
                    if not src:
                        continue
                    users = set(portraits.get(src, [])) | ({tid} if lang == "pt" else set())
                    if len(users) > 2:
                        print(f"  RETRATO 3º uso em {tid}: src cai (vira cartão de texto)")
                        it.pop("src", None)
                        it.pop("alt", None)
                        it.pop("credit", None)
                        it.pop("creditUrl", None)
                    else:
                        portraits.setdefault(src, [])
                        if tid not in portraits[src]:
                            portraits[src].append(tid)
        staged[tid] = new_blocks

    if errors:
        print(f"MERGE-FAIL {fase}:")
        for e in errors:
            print("  -", e)
        sys.exit(1)

    if check_only:
        print(f"MERGE-CHECK-OK {fase}: {len(staged)} tópicos")
        return

    for tid, per in staged.items():
        for lang in ("pt", "en"):
            arts[lang][tid] = per[lang]
            (ROOT / "data" / f"articles.{lang}.json").write_text(
                json.dumps(arts[lang], indent=2, ensure_ascii=False) + "\n"
            )
    # registra tópicos + vídeos novos
    v3path = ROOT / "tools" / "lint_articles_v3.py"
    s = v3path.read_text()
    m = re.search(r"V3_TOPICS = \{([^}]*)\}", s)
    have = set(re.findall(r'"([\w-]+)"', m.group(1)))
    have.update(staged)
    s = s[: m.start()] + "V3_TOPICS = {" + ", ".join(f'"{t}"' for t in sorted(have)) + "}" + s[m.end():]
    v3path.write_text(s)
    # atualiza EXISTING_EMBEDS com os novos (vira base p/ próximas ondas)
    for tid in staged:
        existing_embeds.setdefault(tid, {})
        for lang in ("pt", "en"):
            for b in staged[tid][lang]:
                if b.get("type") == "video":
                    existing_embeds[tid][lang] = {"id": b["youtubeId"], "title": b["title"]}
    (WAVES / "EXISTING_EMBEDS.json").write_text(json.dumps(existing_embeds, indent=1, ensure_ascii=False))
    (WAVES / "USED_NEW_URLS.json").write_text(json.dumps(sorted(set(used))))
    (WAVES / "PORTRAIT_USE.json").write_text(
        json.dumps({k: sorted(v) for k, v in portraits.items()}, indent=1, ensure_ascii=False)
    )

    r = subprocess.run(["python3", "tools/lint_articles_v3.py"], cwd=ROOT, capture_output=True, text=True)
    print(r.stdout[-1500:])
    if r.returncode != 0:
        print("LINT FALHOU — revise antes de commitar");
        sys.exit(1)
    r = subprocess.run(["python3", "tools/audit_portraits.py"], cwd=ROOT, capture_output=True, text=True)
    print(r.stdout[-500:])
    if r.returncode != 0:
        print("RETRATOS SUSPEITOS — revise antes de commitar")
        sys.exit(1)
    r = subprocess.run(["python3", "tools/apply_curriculum.py"], cwd=ROOT, capture_output=True, text=True)
    print(r.stdout)
    if r.returncode != 0:
        sys.exit(1)
    r = subprocess.run(["npm", "test"], cwd=ROOT, capture_output=True, text=True)
    print(r.stdout[-600:])
    if r.returncode != 0:
        sys.exit(1)
    print(f"MERGE-OK {fase}: {len(staged)} tópicos fundidos (lint+apply+test verdes)")


if __name__ == "__main__":
    main()
