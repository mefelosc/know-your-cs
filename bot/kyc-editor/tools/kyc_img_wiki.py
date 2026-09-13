#!/usr/bin/env python3
"""Coleta imagens de artigos da Wikipedia (en) e filtra dominio publico.

Uso: python3 kyc_img_wiki.py "Article One" "Article Two" ...
Saida: JSON {article: [ {t, lic, pd, artist, wh, thumb, page}, ... ]}
Mesmas regras do kyc_img_search: so Commons, so PD (decisao final humana),
thumburl da API, pacing + retry para 429.
"""
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

UA = 'know-your-cs-curation/1.0 (educational wiki; contact: felos)'
API = 'https://en.wikipedia.org/w/api.php'
CAPI = 'https://commons.wikimedia.org/w/api.php'
SKIP = ('logo', 'commons', 'wikidata', 'symbol', 'flag', 'icon', 'ambox',
        'edit-', 'question_book', 'crystal', 'padlock', 'portal', 'wikiquote',
        'wikisource', 'wikinews', 'wikibooks', 'wikiversity', 'wiktionary')


def api(base, params, retries=3):
    params = dict(params, format='json')
    url = base + '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    delay = 5.0
    for attempt in range(retries + 1):
        try:
            return json.loads(urllib.request.urlopen(req, timeout=30).read())
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < retries:
                time.sleep(delay)
                delay *= 3
                continue
            raise
    raise RuntimeError('429 persistente')


def clean(html):
    if not isinstance(html, str):
        return '?'
    t = re.sub(r'<[^>]+>', '', html)
    return t.replace('&amp;', '&').replace('&nbsp;', ' ').strip()[:70]


def article_files(title):
    r = api(API, {'action': 'query', 'prop': 'images', 'titles': title,
                  'imlimit': '500'})
    files = []
    for p in (r.get('query', {}).get('pages', {}) or {}).values():
        for im in (p.get('images') or []):
            t = im.get('title', '')
            if t.startswith('File:'):
                fn = t[5:]
                if any(s in fn.lower() for s in SKIP):
                    continue
                files.append(t)
    return files


def info_for(titles, width=960):
    out = {}
    for i in range(0, len(titles), 50):
        r = api(CAPI, {'action': 'query', 'titles': '|'.join(titles[i:i + 50]),
                       'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata',
                       'iiurlwidth': str(width)})
        for p in (r.get('query', {}).get('pages', {}) or {}).values():
            ii = (p.get('imageinfo') or [{}])[0]
            if not ii:
                continue
            em = ii.get('extmetadata', {})
            lic = clean(em.get('LicenseShortName', {}).get('value'))
            artist = clean(em.get('Artist', {}).get('value'))
            pd = ('public domain' in lic.lower()) or lic.strip().upper().startswith('PD')
            w = ii.get('width') or 0
            if w and w < 350:
                continue
            out[p.get('title')] = {'t': p.get('title', '').replace('File:', ''),
                                   'lic': lic, 'pd': pd, 'artist': artist,
                                   'wh': f"{ii.get('width')}x{ii.get('height')}",
                                   'thumb': ii.get('thumburl'),
                                   'page': ii.get('descriptionurl')}
        time.sleep(1.0)
    return out


def main(articles):
    result = {}
    all_files = []
    per_article = {}
    for a in articles:
        try:
            fs = article_files(a)
        except Exception as e:
            per_article[a] = []
            print(f'# aviso: {a}: {e}', file=sys.stderr)
            continue
        per_article[a] = fs
        all_files += fs
        time.sleep(1.0)
    all_files = list(dict.fromkeys(all_files))[:200]
    info = info_for(all_files)
    for a, fs in per_article.items():
        result[a] = [info[t] for t in fs if t in info]
    return result


if __name__ == '__main__':
    print(json.dumps(main(sys.argv[1:]), ensure_ascii=False, indent=1))
