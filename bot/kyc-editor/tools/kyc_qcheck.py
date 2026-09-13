#!/usr/bin/env python3
"""Verifica que a opcao CORRETA (correctIndex) contem o fragmento esperado.

Uso: python3 kyc_qcheck.py <bloco> "<qi>:<frag_pt>[|<frag_en>]" ...
  - com "|frag_en": confere tambem o EN com o fragmento proprio.
  - sem "|": confere so o PT (EN fica de fora pra nao dar falso positivo).
Ex.:  python3 kyc_qcheck.py tcp-udp "1:Confirmar os bytes|Confirm the received"
"""
import json, pathlib, sys
ROOT = pathlib.Path('/home/felos/projects/foss/know-your-cs')
blk = sys.argv[1]
bad = 0
for spec in sys.argv[2:]:
    qi, rest = spec.split(':', 1)
    qi = int(qi)
    frag_pt, _, frag_en = rest.partition('|')
    checks = [('pt', frag_pt)] + ([('en', frag_en)] if frag_en else [])
    for lang, frag in checks:
        qz = json.loads((ROOT / f'data/quiz-v2.{lang}.json').read_text())
        q = qz[blk][qi]
        opts = [o['text'] if isinstance(o, dict) else o for o in q['options']]
        cor = opts[q['correctIndex']]
        ok = frag.lower() in cor.lower()
        if not ok:
            bad += 1
        print(f"{lang} q{qi} ci={q['correctIndex']} {'OK' if ok else 'MISMATCH'} :: {cor[:70]}")
print('RESULTADO:', 'TUDO OK' if bad == 0 else f'{bad} MISMATCH(es)')
