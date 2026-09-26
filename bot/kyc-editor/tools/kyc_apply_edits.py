#!/usr/bin/env python3
"""Aplica edições literais (old -> new) em data/articles.{pt,en}.json ou
data/quiz-v2.{pt,en}.json (campo opcional "file": "articles" (default) | "quiz").

Uso: python3 kyc_apply_edits.py edits.json [--dry]
Formato: {"edits":[{"file":"quiz","block":"id","lang":"pt","old":"...","new":"...","why":"..."}]}
Regras: cada 'old' tem de existir EXATAMENTE UMA VEZ no JSON do idioma; o script
falha sem gravar se qualquer edição não casar. Nada de regex: substituição literal.
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
dry = '--dry' in sys.argv
edits = json.loads(pathlib.Path(sys.argv[1]).read_text())['edits']
por_arq = {}
for e in edits:
    por_arq.setdefault((e.get('file', 'articles'), e['lang']), []).append(e)

for (arq, lang), lst in por_arq.items():
    nome = f'articles.{lang}.json' if arq == 'articles' else f'quiz-v2.{lang}.json'
    p = ROOT / 'data' / nome
    s = p.read_text()
    falhas = []
    for e in lst:
        n = s.count(e['old'])
        if n != e.get('count', 1):
            falhas.append((e['block'], n, e['old'][:90]))
    if falhas:
        print(f"[{nome}] {len(falhas)} edições não casaram (nada gravado):")
        for b, n, t in falhas[:20]:
            print(f"   {b}: {n} ocorrência(s) :: {t}")
        sys.exit(1)
    for e in lst:
        s = s.replace(e['old'], e['new'], e.get('count', 1))
    if not dry:
        p.write_text(s)
    print(f"[{nome}] {len(lst)} edições aplicadas{' (dry)' if dry else ''}")
