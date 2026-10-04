#!/usr/bin/env python3
"""Escreve no curriculum.{pt,en}.json os campos que o kyc_bloco_apply nao toca:
explainPrompt, why, readings, books (vem do sidecar c14-curriculum-fields.json + meta.json).
Idempotente: re-executar nao muda nada. Nao commita.
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
NOTES = ROOT / "bot" / "kyc-editor" / "notes"
BID = sys.argv[1] if len(sys.argv) > 1 else "html-css"
PREFIX = sys.argv[2] if len(sys.argv) > 2 else "c14"


def load(p):
    return json.loads(p.read_text(encoding="utf-8"))


def save(p, d):
    p.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


side = load(NOTES / f"{PREFIX}-curriculum-fields.json")
meta = load(NOTES / f"{PREFIX}-{BID}.meta.json")
campo = side[BID]

for lang in ("pt", "en"):
    path = ROOT / "data" / f"curriculum.{lang}.json"
    cur = load(path)
    achou = False
    for area in cur:
        for blk in area["blocks"]:
            if blk["id"] != BID:
                continue
            blk["title"] = campo[lang]["title"]
            blk["why"] = campo[lang]["why"]
            blk["explainPrompt"] = campo[lang]["explainPrompt"]
            blk["readings"] = meta[f"readings{lang.capitalize()}"]
            blk["books"] = meta["books"]
            achou = True
    if not achou:
        raise SystemExit(f"{BID} nao esta em curriculum.{lang}.json")
    save(path, cur)
    print(f"{lang}: title/why/explainPrompt/readings/books gravados")
print(f"OK: campos do curriculo gravados para {BID}")
