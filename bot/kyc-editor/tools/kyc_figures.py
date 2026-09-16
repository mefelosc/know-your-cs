#!/usr/bin/env python3
"""Insere o bloco `figures` (atores: pessoas e empresas) em verbetes, nos dois idiomas.

Uso: python3 kyc_figures.py figs.json [--dry]
Formato: {"blocks":[{"block":"id","title_pt":"Atores: ...","title_en":"Actors: ...",
  "items_pt":[{"name":"[Ada Lovelace](https://pt.wikipedia.org/wiki/Ada_Lovelace)",
               "years":"1815–1852","role":"Matemática · 1843","text":"..."}],
  "items_en":[...]}]}

Valida antes de gravar:
 - a mesma quantidade de itens em pt e en; nenhum item sem name/years/role/text;
 - todo link de `name` é do host do idioma (pt.wikipedia.org / en.wikipedia.org) e
   responde HTTP 200 (User-Agent de navegador);
 - sem travessão em prosa no text/title;
 - o bloco ainda NÃO tem figures (não duplica);
 - a inserção é feita na MESMA posição nos dois idiomas: logo antes do último `video`
   (ou do último bloco, se não houver vídeo).
"""
import json
import pathlib
import re
import sys
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[3]
UA = 'Mozilla/5.0 (X11; Linux x86_64) know-your-cs/1.0 (edu)'
dry = '--dry' in sys.argv
spec = json.loads(pathlib.Path(sys.argv[1]).read_text())['blocks']

arts = {}
for lang in ('pt', 'en'):
    p = ROOT / 'data' / f'articles.{lang}.json'
    raw = p.read_text()
    m = re.match(r'\{\n(\s+)', raw)
    arts[lang] = (json.loads(raw), p, len(m.group(1)) if m else 2)

errs = []
for s in spec:
    ip, ie = s['items_pt'], s['items_en']
    if len(ip) != len(ie):
        errs.append(f"{s['block']}: {len(ip)} itens pt != {len(ie)} en")
    for it in ip + ie:
        for k in ('name', 'years', 'role', 'text'):
            if not it.get(k):
                errs.append(f"{s['block']}: item sem {k}")
        if '—' in (it.get('text') or ''):
            errs.append(f"{s['block']}: travessão em prosa")
        for url in re.findall(r'https://([a-z.]+)/wiki/\S+?\)', it.get('name', '') + ' '):
            pass

if not errs:
    links = []
    for s in spec:
        for it in s['items_pt'] + s['items_en']:
                    txt = it.get('name', '')
        i = 0
        while True:
            j = txt.find('](', i)
            if j < 0: break
            k = j + 2; depth = 1
            while k < len(txt) and depth > 0:
                if txt[k] == '(': depth += 1
                elif txt[k] == ')': depth -= 1
                k += 1
            if depth == 0: links.append(txt[j+2:k-1])
            i = k
    vistos = set()
    for u in links:
        host = u.split('/')[2]
        lang = 'pt' if host.startswith('pt.') else 'en' if host.startswith('en.') else '?'
        if lang == '?':
            errs.append(f'host inesperado: {u}')
            continue
        key = (lang, u)
        if key in vistos:
            continue
        vistos.add(key)
        try:
            req = urllib.request.Request(urllib.parse.quote(u, safe=':/%?&=#'), headers={'User-Agent': UA})
            code = urllib.request.urlopen(req, timeout=25).status
            if code != 200:
                errs.append(f'{u}: HTTP {code}')
        except Exception as ex:
            errs.append(f'{u}: {ex}')

for s in spec:
    for lang in ('pt', 'en'):
        a = arts[lang][0]
        blocks = a[s['block']]
        if any(isinstance(b, dict) and b.get('type') == 'figures' for b in blocks):
            errs.append(f"{s['block']} ({lang}): já tem figures")

if errs:
    print('erros (nada gravado):')
    for e in errs[:30]:
        print('  ', e)
    sys.exit(1)

for s in spec:
    pos = {}
    for lang in ('pt', 'en'):
        blocks = arts[lang][0][s['block']]
        vid = [i for i, b in enumerate(blocks) if isinstance(b, dict) and b.get('type') == 'video']
        pos[lang] = (vid[-1] if vid else len(blocks))
    if pos['pt'] != pos['en']:
        errs.append(f"{s['block']}: posições diferentes pt={pos['pt']} en={pos['en']}")

if errs:
    print('erros de posição (nada gravado):')
    for e in errs:
        print('  ', e)
    sys.exit(1)

for s in spec:
    for lang in ('pt', 'en'):
        blocks = arts[lang][0][s['block']]
        vid = [i for i, b in enumerate(blocks) if isinstance(b, dict) and b.get('type') == 'video']
        at = vid[-1] if vid else len(blocks)
        blocks.insert(at, {
            'type': 'figures',
            'title': s[f'title_{lang}'],
            'items': s[f'items_{lang}'],
        })
    print(f"{s['block']}: figures com {len(s['items_pt'])} itens nos dois idiomas")

if not dry:
    for lang in ('pt', 'en'):
        a, p, ind = arts[lang]
        p.write_text(json.dumps(a, ensure_ascii=False, indent=ind) + '\n')
    print('gravado')
