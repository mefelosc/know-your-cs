#!/usr/bin/env python3
"""Aplica edições literais (old -> new) em data/articles.{pt,en}.json.

Uso: python3 kyc_apply_edits.py edits.json [--dry]
Formato: {"edits":[{"block":"id","lang":"pt","old":"...","new":"...","why":"..."}]}
Regras: cada 'old' tem de existir EXATAMENTE UMA VEZ no JSON do idioma; o script
falha sem gravar se qualquer edição não casar. Nada de regex: substituição literal.
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
dry = '--dry' in sys.argv
edits = json.loads(pathlib.Path(sys.argv[1]).read_text())['edits']
por_lang = {}
for e in edits:
    por_lang.setdefault(e['lang'], []).append(e)

for lang, lst in por_lang.items():
    p = ROOT / 'data' / f'articles.{lang}.json'
    s = p.read_text()
    falhas = []
    for e in lst:
        n = s.count(e['old'])
        if n != 1:
            falhas.append((e['block'], n, e['old'][:90]))
    if falhas:
        print(f"[{lang}] {len(falhas)} edições não casaram (nada gravado):")
        for b, n, t in falhas[:20]:
            print(f"   {b}: {n} ocorrência(s) :: {t}")
        sys.exit(1)
    for e in lst:
        s = s.replace(e['old'], e['new'], 1)
    if not dry:
        p.write_text(s)
    print(f"[{lang}] {len(lst)} edições aplicadas{' (dry)' if dry else ''}")
