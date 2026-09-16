#!/usr/bin/env python3
"""Aplica correções de quiz (options + correctIndex) em data/quiz-v2.{pt,en}.json.

Uso: python3 kyc_apply_quiz.py fixes.json [--dry]
Formato: {"fixes":[{"block":"id","lang":"pt","qid":"q3","options_novas":[...4...],
                    "correctIndex_novo":2}]}
Valida: 4 opções únicas, correctIndex válido; não grava nada se algo falhar.
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
dry = '--dry' in sys.argv
fixes = json.loads(pathlib.Path(sys.argv[1]).read_text())['fixes']
por_lang = {}
for f in fixes:
    por_lang.setdefault(f['lang'], []).append(f)

for lang, lst in por_lang.items():
    p = ROOT / 'data' / f'quiz-v2.{lang}.json'
    q = json.loads(p.read_text())
    errs = []
    for f in lst:
        blk = q.get(f['block'])
        if not blk:
            errs.append(f"bloco inexistente: {f['block']}"); continue
        quest = next((x for x in blk if x['id'] == f['qid']), None)
        if not quest:
            errs.append(f"questão inexistente: {f['block']}/{f['qid']}"); continue
        opts = f['options_novas']; ci = f['correctIndex_novo']
        if len(opts) != 4 or len(set(opts)) != 4:
            errs.append(f"opções inválidas em {f['block']}/{f['qid']}")
        if not isinstance(ci, int) or not 0 <= ci < 4:
            errs.append(f"correctIndex inválido em {f['block']}/{f['qid']}")
    if errs:
        print("erros (nada gravado):"); [print("  ", e) for e in errs[:20]]; sys.exit(1)
    for f in lst:
        quest = next(x for x in q[f['block']] if x['id'] == f['qid'])
        quest['options'] = f['options_novas']
        quest['correctIndex'] = f['correctIndex_novo']
        if f.get('explanation_nova'):
            quest['explanation'] = f['explanation_nova']
    if not dry:
        p.write_text(json.dumps(q, ensure_ascii=False, indent=2) + '\n')
    print(f"[{lang}] {len(lst)} questões corrigidas{' (dry)' if dry else ''}")
