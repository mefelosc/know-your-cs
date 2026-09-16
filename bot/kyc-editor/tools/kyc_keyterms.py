#!/usr/bin/env python3
"""Insere o bloco `keyTerms` (Conceitos-chave) nos verbetes, nos dois idiomas.

Uso: python3 kyc_keyterms.py kt.json [--dry]
Formato: {"blocks":[{"block":"id","title_pt":"Conceitos-chave","title_en":"Key concepts",
  "items_pt":[{"term":"...","text":"uma frase"}],
  "items_en":[{"term":"...","text":"one sentence"}]}]}

Valida antes de gravar:
 - mesma quantidade de itens em pt e en; todo item com term e text preenchidos;
 - 3 a 8 itens por bloco (o teste do repo exige conteudo; o padrao do projeto e 3-8);
 - sem travessao em prosa; term curto (<= 60 chars) e text de uma frase (<= 220 chars);
 - o bloco ainda NAO tem keyTerms;
 - insercao na MESMA posicao nos dois idiomas: logo antes do primeiro de
   ['figures', 'video'] (a ordem canonica e timeline -> keyTerms -> figures -> video
   -> callout), ou no fim se nao houver nenhum.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
dry = '--dry' in sys.argv
spec = json.loads(pathlib.Path(sys.argv[1]).read_text())['blocks']

arts = {}
for lang in ('pt', 'en'):
    p = ROOT / 'data' / f'articles.{lang}.json'
    raw = p.read_text()
    m = re.match(r'\{\n(\s+)', raw)
    arts[lang] = (json.loads(raw), p, len(m.group(1)) if m else 1)

errs = []
for s in spec:
    ip, ie = s['items_pt'], s['items_en']
    if len(ip) != len(ie):
        errs.append(f"{s['block']}: {len(ip)} itens pt != {len(ie)} en")
    if not 3 <= len(ip) <= 8:
        errs.append(f"{s['block']}: {len(ip)} itens (o projeto pede 3 a 8)")
    for it in ip + ie:
        if not it.get('term') or not it.get('text'):
            errs.append(f"{s['block']}: item sem term/text")
            continue
        if len(it['term']) > 60:
            errs.append(f"{s['block']}: term longo demais: {it['term'][:40]}")
        if len(it['text']) > 220:
            errs.append(f"{s['block']}: text longo demais ({len(it['text'])})")
        if '—' in it['text'] or '—' in it['term']:
            errs.append(f"{s['block']}: travessão em prosa")
    for lang in ('pt', 'en'):
        if s['block'] not in arts[lang][0]:
            errs.append(f"{s['block']}: não existe em articles.{lang}")
            continue
        if any(isinstance(b, dict) and b.get('type') == 'keyTerms' for b in arts[lang][0][s['block']]):
            errs.append(f"{s['block']} ({lang}): já tem keyTerms")

if errs:
    print('erros (nada gravado):')
    for e in errs[:30]:
        print('  ', e)
    sys.exit(1)

def pos(blocks):
    for i, b in enumerate(blocks):
        if isinstance(b, dict) and b.get('type') in ('figures', 'video'):
            return i
    return len(blocks)

for s in spec:
    if pos(arts['pt'][0][s['block']]) != pos(arts['en'][0][s['block']]):
        errs.append(f"{s['block']}: posições diferentes entre idiomas")
if errs:
    print('erros de posição (nada gravado):')
    for e in errs:
        print('  ', e)
    sys.exit(1)

for s in spec:
    for lang in ('pt', 'en'):
        blocks = arts[lang][0][s['block']]
        at = pos(blocks)
        blocks.insert(at, {'type': 'keyTerms', 'title': s[f'title_{lang}'], 'items': s[f'items_{lang}']})
    print(f"{s['block']}: keyTerms com {len(s['items_pt'])} termos nos dois idiomas")

if not dry:
    for lang in ('pt', 'en'):
        a, p, ind = arts[lang]
        p.write_text(json.dumps(a, ensure_ascii=False, indent=ind) + '\n')
    print('gravado')
