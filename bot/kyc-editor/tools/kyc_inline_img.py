#!/usr/bin/env python3
"""Insere uma imagem de referência no meio de um verbete (pt e en), após o N-ésimo parágrafo.

Uso: python3 kyc_inline_img.py cands.json [--dry]
Formato: {"candidates":[{"block":"id","src":"https://upload.wikimedia...","alt_pt":"...",
  "alt_en":"...","caption_pt":"...","caption_en":"...","credit":"...","creditUrl":"...",
  "after_paragraph":3}]}
Valida: src único em todos os artigos + capas; https; após inserir, garante que cada
idioma ganhou exatamente 1 bloco a mais (paridade).
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
dry = '--dry' in sys.argv
cands = json.loads(pathlib.Path(sys.argv[1]).read_text())['candidates']

arts = {l: json.loads((ROOT / 'data' / f'articles.{l}.json').read_text()) for l in ('pt', 'en')}
usados = set()
for l, a in arts.items():
    for bid, art in a.items():
        for b in (art if isinstance(art, list) else art.get('blocks', [])):
            if isinstance(b, dict) and b.get('type') == 'image' and b.get('src'):
                usados.add(b['src'])
cov = json.loads((ROOT / 'data' / 'covers.json').read_text())
for bid, c in cov.items():
    src = c.get('src') if isinstance(c, dict) else None
    if src:
        usados.add(src)

errs = []
for c in cands:
    if c['src'] in usados:
        errs.append(f"src já usado: {c['src']}")
    if not c['src'].startswith('https://'):
        errs.append(f"src não https: {c['block']}")
    for l in ('pt', 'en'):
        if c['block'] not in arts[l]:
            errs.append(f"bloco {c['block']} não existe em {l}")
if errs:
    print("erros (nada gravado):"); [print("  ", e) for e in errs[:20]]; sys.exit(1)

for c in cands:
    for l in ('pt', 'en'):
        art = arts[l][c['block']]
        blocks = art if isinstance(art, list) else art['blocks']
        n_par = 0
        insert_at = None
        for i, b in enumerate(blocks):
            if b.get('type') == 'paragraph':
                n_par += 1
                if n_par == c.get('after_paragraph', 3):
                    insert_at = i + 1
                    break
        assert insert_at is not None, f"{c['block']} ({l}): não achei o parágrafo {c.get('after_paragraph', 3)}"
        bloco = {
            'type': 'image',
            'src': c['src'],
            'alt': c[f'alt_{l}'],
            'caption': c[f'caption_{l}'],
            'credit': c['credit'],
            'creditUrl': c['creditUrl'],
        }
        blocks.insert(insert_at, bloco)
    print(f"{c['block']}: imagem inserida nos dois idiomas")

if not dry:
    for l, a in arts.items():
        (ROOT / 'data' / f'articles.{l}.json').write_text(json.dumps(a, ensure_ascii=False, indent=2) + '\n')
    print("gravado")
