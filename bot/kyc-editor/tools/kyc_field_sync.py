#!/usr/bin/env python3
"""Aplica um spec de categorias (trilhas) a qualquer campo, de uma vez só.

O spec é um JSON: {field_id: [ {id, pt:{name,tagline}, en:{name,tagline}, blocks:[...]}, ... ]}

Para cada campo do spec, reescreve:
  - a ordem dos blocos em data/curriculum.{pt,en}.json (a lei P4 lê daqui)
  - a lista blockIds do campo em src/lib/fields.ts
  - a seção do campo em src/lib/trilhas.ts

Uso: python3 bot/kyc-editor/tools/kyc_field_sync.py spec.json
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]


def spec_order(area_blocks, cats):
    existentes = [b['id'] for b in area_blocks]
    ordem = []
    for c in cats:
        for b in c['blocks']:
            if b not in existentes:
                raise SystemExit(f"bloco do spec não existe no campo: {b}")
            ordem.append(b)
    faltando = [b for b in existentes if b not in ordem]
    if faltando:
        raise SystemExit(f"blocos fora do spec: {faltando}")
    return ordem, cats


def sync(area_id: str, cats: list) -> list:
    # currículo (pt/en) e coleta da ordem
    ordem = None
    for loc in ('pt', 'en'):
        p = ROOT / 'data' / f'curriculum.{loc}.json'
        cur = json.loads(p.read_text())
        area = [a for a in cur if a['id'] == area_id]
        if not area:
            raise SystemExit(f"campo {area_id} não existe no currículo")
        area = area[0]
        ordem, _ = spec_order(area['blocks'], cats)
        byid = {b['id']: b for b in area['blocks']}
        area['blocks'] = [byid[i] for i in ordem]
        p.write_text(json.dumps(cur, ensure_ascii=False, indent=2) + '\n')

    # fields.ts
    fp = ROOT / 'src' / 'lib' / 'fields.ts'
    s = fp.read_text()
    novelinha = '    blockIds: [' + ', '.join(f"'{b}'" for b in ordem) + '],'
    pat = rf"(id: '{area_id}',\n(?:    papel: '[a-z]+',\n)?)    blockIds: \[[^\]]*\],"
    s2, n = re.subn(pat, lambda m: m.group(1) + novelinha, s, count=1)
    if n != 1:
        raise SystemExit(f"fields.ts: campo {area_id} não casou")
    fp.write_text(s2)

    # trilhas.ts
    linhas = [f'  {area_id}: [']
    pos = 0
    for c in cats:
        frm, to = pos, pos + len(c['blocks'])
        pos = to
        linhas.append('    { id: ' + f"'{c['id']}', from: {frm}, to: {to}, "
                      + "pt: { name: " + f"'{c['pt']['name']}', tagline: '{c['pt']['tagline']}" + "' }, "
                      + "en: { name: " + f"'{c['en']['name']}', tagline: '{c['en']['tagline']}" + "' } },")
    linhas.append('  ],')
    tp = ROOT / 'src' / 'lib' / 'trilhas.ts'
    t = tp.read_text()
    t2, n = re.subn(rf"  {area_id}: \[\n(?:.*?\n)*?  \],?\n", '\n'.join(linhas) + '\n', t, count=1)
    if n != 1:
        raise SystemExit(f"trilhas.ts: campo {area_id} não casou")
    tp.write_text(t2)
    return ordem


if __name__ == '__main__':
    spec = json.loads(pathlib.Path(sys.argv[1]).read_text())
    for area_id, cats in spec.items():
        ordem = sync(area_id, cats)
        print(f"{area_id}: {len(ordem)} blocos em {len(cats)} categorias")
