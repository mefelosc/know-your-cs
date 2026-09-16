#!/usr/bin/env python3
"""Troca um slot de vídeo (página -> vídeo real verificado) em data/videos.{pt,en}.json.

Uso: python3 kyc_video_fix.py fixes.json [--dry]
Formato: {"fixes":[{"block":"id","lang":"pt|en","slot":0,
                    "entry":{"title":"...","url":"https://www.youtube.com/watch?v=ID",
                             "meta":"...","desc":"..."},"why":"..."}]}

Valida antes de gravar (não grava nada se qualquer item falhar):
 - a URL é YouTube e o ID resolve no oEmbed (título + autor devolvidos);
 - a URL NÃO existe em nenhum outro slot de vídeo (pt/en) nem em embed de artigo;
 - entrada com title/desc não vazios e sem travessão em prosa.
"""
import json
import pathlib
import re
import sys
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[3]
UA = 'know-your-cs/1.0 (edu)'
dry = '--dry' in sys.argv
fixes = json.loads(pathlib.Path(sys.argv[1]).read_text())['fixes']

# tudo que já está em uso (para o dedup)
usados = {}
for lang in ('pt', 'en'):
    for bid, lst in json.loads((ROOT / 'data' / f'videos.{lang}.json').read_text()).items():
        for i, it in enumerate(lst):
            usados[it['url']] = f'videos.{lang}:{bid}[{i}]'
    for bid, art in json.loads((ROOT / 'data' / f'articles.{lang}.json').read_text()).items():
        for b in art:
            if isinstance(b, dict) and b.get('type') == 'video':
                yid = b.get('youtubeId')
                if yid:
                    usados[f'https://www.youtube.com/watch?v={yid}'] = f'embed.{lang}:{bid}'
                u = b.get('url') or b.get('src')
                if u:
                    usados[u] = f'embed.{lang}:{bid}'

errs, urls_novas = [], {}
for f in fixes:
    e = f['entry']
    u = e['url']
    if not re.match(r'^https://www\.youtube\.com/watch\?v=[A-Za-z0-9_-]{11}$', u):
        errs.append(f'{f["block"]}/{f["lang"]}: URL fora do padrão: {u}')
        continue
    if u in usados and usados[u] != f'videos.{f["lang"]}:{f["block"]}[{f["slot"]}]':
        errs.append(f'{f["block"]}/{f["lang"]}: URL já usada em {usados[u]}')
    if u in urls_novas:
        errs.append(f'{f["block"]}/{f["lang"]}: URL repetida dentro do próprio lote')
    urls_novas[u] = f['block']
    if not e.get('title') or not e.get('desc'):
        errs.append(f'{f["block"]}/{f["lang"]}: title/desc vazios')
    if '—' in (e.get('desc') or '') + (e.get('title') or ''):
        errs.append(f'{f["block"]}/{f["lang"]}: travessão em prosa')

if not errs:
    ids = sorted({f['entry']['url'].split('v=')[1] for f in fixes})
    for vid in ids:
        oemb = 'https://www.youtube.com/oembed?' + urllib.parse.urlencode(
            {'url': f'https://www.youtube.com/watch?v={vid}', 'format': 'json'})
        try:
            req = urllib.request.Request(oemb, headers={'User-Agent': UA})
            d = json.load(urllib.request.urlopen(req, timeout=20))
            print(f'oEmbed ok: {vid} | {d.get("author_name")} | {d.get("title")[:60]}')
        except Exception as ex:
            errs.append(f'oEmbed falhou para {vid}: {ex}')

if errs:
    print('erros (nada gravado):')
    for e in errs[:30]:
        print('  ', e)
    sys.exit(1)

por_lang = {}
for f in fixes:
    por_lang.setdefault(f['lang'], []).append(f)
for lang, lst in por_lang.items():
    p = ROOT / 'data' / f'videos.{lang}.json'
    v = json.loads(p.read_text())
    for f in lst:
        if f['slot'] == -1:
            v[f['block']].append(f['entry'])
        else:
            v[f['block']][f['slot']] = f['entry']
    if not dry:
        p.write_text(json.dumps(v, ensure_ascii=False, indent=2) + '\n')
    print(f'[{lang}] {len(lst)} slots trocados{" (dry)" if dry else ""}')
