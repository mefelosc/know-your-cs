#!/usr/bin/env python3
"""Insere um bloco de imagem num artigo, nos dois idiomas, na posicao da etapa.

Uso:
    python3 kyc_img_insert.py <bloco> <pos> <spec.json>
    pos: e1..e9 (apos o 1o paragrafo da Etapa N), lede (apos o lede), end (antes do callout final)
spec.json:
    {"src": "...", "alt": {"pt": "...", "en": "..."},
     "caption": {"pt": "...", "en": "..."},
     "credit": {"pt": "...", "en": "..."}, "creditUrl": "..."}
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path('/home/felos/projects/foss/know-your-cs')


def find_idx(blocks, pos, lang):
    want = 'Etapa' if lang == 'pt' else 'Step'
    if pos == 'lede':
        for i, b in enumerate(blocks):
            if b.get('type') == 'lede':
                return i + 1
        return 1
    if pos == 'end':
        for i in range(len(blocks) - 1, -1, -1):
            if blocks[i].get('type') == 'callout':
                return i
        return len(blocks)
    m = re.match(r'e(\d+)$', pos)
    if m:
        num = m.group(1)
        h = None
        for i, b in enumerate(blocks):
            if b.get('type') == 'heading' and re.match(rf'^\s*{want}\s*{num}\s*[—:–-]', b.get('text', '')):
                h = i
                break
        if h is None:
            raise SystemExit(f'Etapa {num} nao encontrada em {lang}')
        # 1o paragrafo da secao
        for j in range(h + 1, len(blocks)):
            t = blocks[j].get('type')
            if t == 'heading':
                break
            if t == 'paragraph':
                return j + 1
            if t == 'image':
                raise SystemExit(f'ja existe imagem na Etapa {num} de {lang}')
        return h + 1
    raise SystemExit('pos invalida: ' + pos)


def insert(lang, bloco, pos, spec):
    f = ROOT / f'data/articles.{lang}.json'
    obj = json.loads(f.read_text())
    blocks = obj[bloco]
    idx = find_idx(blocks, pos, lang)
    src = spec['src'].split('?')[0]  # Wikimedia anexa utm na API; URL limpa sempre
    img = {'type': 'image', 'src': src,
           'alt': spec['alt'][lang], 'caption': spec['caption'][lang],
           'credit': spec['credit'][lang], 'creditUrl': spec['creditUrl']}
    blocks.insert(idx, img)
    f.write_text(json.dumps(obj, ensure_ascii=False, indent=1) + '\n')
    print(f'{lang}: inserido em {bloco}[{idx}] ({pos})')


if __name__ == '__main__':
    bloco, pos, specf = sys.argv[1], sys.argv[2], sys.argv[3]
    spec = json.loads(pathlib.Path(specf).read_text())
    insert('pt', bloco, pos, spec)
    insert('en', bloco, pos, spec)
