#!/usr/bin/env python3
"""Busca imagens de dominio publico no Wikimedia Commons.

Uso: python3 kyc_img_search.py "termo um" "termo dois" ...
Saida: JSON por termo no stdout.
Regras do projeto: so Commons, so dominio publico (decisao final e humana),
thumburl da API (iiurlwidth), sem retratos. Pacing + retry para 429.
"""
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

UA = 'know-your-cs-curation/1.0 (educational wiki; contact: felos)'
API = 'https://commons.wikimedia.org/w/api.php'


def api(params):
    params = dict(params, format='json')
    url = API + '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    delay = 5.0
    for attempt in range(4):
        try:
            return json.loads(urllib.request.urlopen(req, timeout=30).read())
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 3:
                time.sleep(delay)
                delay *= 3
                continue
            raise
    raise RuntimeError('429 persistente')


def clean(html):
    if not isinstance(html, str):
        return '?'
    t = re.sub(r'<[^>]+>', '', html)
    t = t.replace('&amp;', '&').replace('&nbsp;', ' ').strip()
    return t[:70]


def main(terms, n=6, width=960):
    per_term = {}
    all_titles = []
    for term in terms:
        r = api({'action': 'query', 'list': 'search',
                 'srsearch': f'{term} filetype:bitmap', 'srnamespace': '6',
                 'srlimit': str(n)})
        titles = [x['title'] for x in r.get('query', {}).get('search', [])]
        per_term[term] = titles
        all_titles += titles
        time.sleep(1.2)
    # imageinfo em UMA chamada (limite 50 titulos)
    all_titles = all_titles[:50]
    info = {}
    for i in range(0, len(all_titles), 50):
        r2 = api({'action': 'query', 'titles': '|'.join(all_titles[i:i + 50]),
                  'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata',
                  'iiurlwidth': str(width)})
        for p in (r2.get('query', {}).get('pages', {}) or {}).values():
            ii = (p.get('imageinfo') or [{}])[0]
            if not ii:
                continue
            em = ii.get('extmetadata', {})
            lic = clean(em.get('LicenseShortName', {}).get('value'))
            artist = clean(em.get('Artist', {}).get('value'))
            pd = ('public domain' in lic.lower()) or lic.strip().upper().startswith('PD')
            info[p.get('title')] = {'lic': lic, 'pd': pd, 'artist': artist,
                                    'wh': f"{ii.get('width')}x{ii.get('height')}",
                                    'thumb': ii.get('thumburl'),
                                    'page': ii.get('descriptionurl')}
        time.sleep(1.2)
    out = {}
    for term, titles in per_term.items():
        out[term] = []
        for t in titles:
            d = info.get(t)
            if d:
                out[term].append({'t': t.replace('File:', ''), **d})
    return out


if __name__ == '__main__':
    print(json.dumps(main(sys.argv[1:]), ensure_ascii=False, indent=1))
