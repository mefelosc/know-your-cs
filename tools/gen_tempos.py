#!/usr/bin/env python3
"""Gera src/lib/dados/tempos.json: minutos de leitura por bloco (pt/en).

Mesma régua do `readingMinutes` de src/lib/article.ts: palavras de prosa dos
verbetes a 200 palavras/min, mínimo 1 (código, URLs e créditos ficam fora).
Usado só pelo estimador de ritmo (menu ⚙ e página do campo); o índice leve
continua sem o texto dos verbetes.

Uso: python3 tools/gen_tempos.py [--check]
"""
from __future__ import annotations

import json
import math
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
OUT = ROOT / "src" / "lib" / "dados" / "tempos.json"

LINK_RE = re.compile(r"\[([^\]]+)\]\([^)]*\)")
TAG_RE = re.compile(r"<[^>]+>")
STRIP_RE = re.compile(r"[*_`#>|]")
WORD_RE = re.compile(r"[^\W_][\w'’-]*", re.UNICODE)


def words_of(s: str | None) -> int:
    if not s:
        return 0
    clean = LINK_RE.sub(r"\1", s)
    clean = TAG_RE.sub(" ", clean)
    clean = STRIP_RE.sub(" ", clean)
    return len(WORD_RE.findall(clean))


def article_words(blocks: list[dict]) -> int:
    n = 0
    for b in blocks:
        if not isinstance(b, dict):
            continue
        t = b.get("type")
        if t in ("lede", "heading", "paragraph", "callout"):
            n += words_of(b.get("text"))
        elif t == "list":
            for item in b.get("items") or []:
                n += words_of(item)
        elif t == "timeline":
            n += words_of(b.get("title"))
            for item in b.get("items") or []:
                n += words_of(item.get("title"))
                n += words_of(item.get("text"))
        elif t == "figures":
            n += words_of(b.get("title"))
            for item in b.get("items") or []:
                n += words_of(item.get("name"))
                n += words_of(item.get("role"))
                n += words_of(item.get("text"))
        elif t == "keyTerms":
            n += words_of(b.get("title"))
            for item in b.get("items") or []:
                n += words_of(item.get("term"))
                n += words_of(item.get("text"))
        elif t == "links":
            n += words_of(b.get("title"))
            for item in b.get("items") or []:
                n += words_of(item.get("title"))
        elif t == "overview":
            n += words_of(b.get("title"))
            for item in b.get("items") or []:
                n += words_of(item.get("label"))
        elif t == "video":
            n += words_of(b.get("title"))
        elif t in ("image", "svg", "interactive"):
            n += words_of(b.get("caption"))
        # code: fora (não é leitura corrida)
    return n


def js_round(x: float) -> int:
    return int(math.floor(x + 0.5))


def minutes_for(blocks: list[dict]) -> int:
    w = article_words(blocks)
    if w == 0:
        return 0
    return max(1, js_round(w / 200))


def build() -> dict:
    out: dict[str, dict[str, int]] = {"pt": {}, "en": {}}
    for lang in ("pt", "en"):
        curr = json.loads((DATA / f"curriculum.{lang}.json").read_text(encoding="utf-8"))
        for field in curr:
            for b in field.get("blocks") or []:
                m = minutes_for(b.get("content") or [])
                if m:
                    out[lang][b["id"]] = m
    return out


def main() -> int:
    result = build()
    text = json.dumps(result, ensure_ascii=False, separators=(",", ":"), sort_keys=True) + "\n"
    if "--check" in sys.argv:
        try:
            current = OUT.read_text(encoding="utf-8")
        except OSError:
            current = ""
        if current != text:
            print("tempos.json desatualizado — rode python3 tools/gen_tempos.py")
            return 1
        print("tempos.json em dia")
        return 0
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(text, encoding="utf-8")
    for lang in ("pt", "en"):
        total = sum(result[lang].values())
        print(f"{lang}: {len(result[lang])} blocos · {total} min de leitura (~{total / 60:.1f} h)")
    print(f"escrito em {OUT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
