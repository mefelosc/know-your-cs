#!/usr/bin/env python3
"""kyc_dedash — tira os travessoes de IA (—) dos JSONs de conteudo do kyc.

Uso:
    python3 kyc_dedash.py dry  data/articles.pt.json [n_amostras]
    python3 kyc_dedash.py apply data/articles.pt.json

Regras:
- Protege prefixos estruturais: "Etapa N —"/"Step N —" (ArticleBody depende),
  "Passo N —"/"Gabarito N —" -> ": ".
- "—," orfao -> ",".
- Digit — digit -> "–" (intervalo).
- Par de — na mesma string: se o miolo tem virgula ou e longo -> "(miolo)";
  senao -> ", miolo, ".
- Casos soltos: " — " -> ", ".
- Nao toca: blocos type video/code, chaves src/creditUrl/href/url/youtubeId/
  channel/slug/id/topic; en-dash '–' legítimo (intervalos, títulos de video).
"""
import json
import pathlib
import re
import sys

PROT = re.compile(r'^(\s*(?:Etapa|Step)\s*\d+\s*)—(\s*)', re.I)
LABEL = re.compile(r'^(\s*(?:Passo|Step|Gabarito)\s*\d+\s*|\s*Gabarito\s*)\s*—\s*', re.I)
SKIP_KEYS = {'src', 'creditUrl', 'href', 'url', 'youtubeId', 'channel', 'slug', 'id', 'topic', 'credit'}
SKIP_TYPES = {'video'}
SENTINEL = '\x00'


MODES = {}


def one(s: str, stats: dict, mode: str = 'default') -> str:
    if '—' not in s:
        return s
    head = ''
    m = PROT.match(s)
    if m:
        head = s[:m.end()].replace('—', SENTINEL)
        s = s[m.end():]
    m2 = LABEL.match(s)
    if m2 and '—' in s[:m2.end()]:
        head = head + m2.group(0).replace('—', ':').replace('  ', ' ')
        head = re.sub(r'\s*:\s*', ': ', head)
        s = s[m2.end():]
    if mode == 'title':
        s = re.sub(r'(\w)—(\w)', r'\1 \2', s)  # CS 134 OS—7 -> OS 7
    # orfaos "—,"
    s = re.sub(r'\s*—\s*,', ',', s)
    # intervalo numerico
    s = re.sub(r'(\d)\s*—\s*(\d)', r'\1–\2', s)
    n0 = s.count('—')
    if n0 == 0:
        return head.replace(SENTINEL, '—') + s
    # pares (só dentro da mesma frase: sem . ! ? entre os dois)
    guard = 0
    while s.count('—') >= 2 and guard < 12:
        guard += 1
        i1 = s.index('—')
        i2 = s.index('—', i1 + 1)
        before, mid, after = s[:i1], s[i1 + 1:i2], s[i2 + 1:]
        if re.search(r'[.!?…]\s', mid):
            # travessões de frases diferentes: trata o 1º como solto
            s = before.rstrip() + ', ' + s[i1 + 1:].lstrip()
            stats['single'] += 1
            continue
        nested = '(' in mid or ')' in mid
        if (',' in mid or len(mid.strip()) > 70) and not nested:
            s = before.rstrip() + ' (' + mid.strip() + ') ' + after.lstrip()
            stats['paren'] += 1
        else:
            s = before.rstrip() + ', ' + mid.strip() + ', ' + after.lstrip()
            stats['pair_comma'] += 1
    # soltos (inclui sobras no fim de string) — separador por modo
    if '—' in s:
        sep = {'default': ', ', 'title': ': ', 'meta': ' · '}.get(mode, ', ')
        s = re.sub(r'\s*—\s*', sep, s)
        stats['single'] += 1
    # limpezas
    s = re.sub(r',\s*,', ',', s)
    s = re.sub(r'\s+,', ',', s)
    s = re.sub(r',\s*([.;:!?)])', r'\1', s)
    s = re.sub(r':\s*,', ':', s)
    s = re.sub(r'\(\s+', '(', s)
    s = re.sub(r'\s+\)', ')', s)
    s = re.sub(r'  +', ' ', s)
    return head.replace(SENTINEL, '—') + s


def walk(node, stats, key=None, in_topic=False):
    if isinstance(node, dict):
        if node.get('type') in SKIP_TYPES:
            if node.get('type') == 'video' and isinstance(node.get('title'), str) and '—' in node['title']:
                node['title'] = one(node['title'], stats, 'title')
            return node
        for k, v in list(node.items()):
            if k in SKIP_KEYS:
                continue
            node[k] = walk(v, stats, k)
        return node
    if isinstance(node, list):
        return [walk(v, stats, key) for v in node]
    if isinstance(node, str):
        if '—' in node:
            stats['strings'] += 1
            return one(node, stats, MODES.get(key or '', 'default'))
        return node
    return node


def main():
    mode, path = sys.argv[1], pathlib.Path(sys.argv[2])
    MODES.clear()
    if 'videos' in path.name:
        MODES.update({'title': 'title', 'meta': 'meta'})
    raw = path.read_text()
    obj = json.loads(raw)
    m_ind = __import__('re').match(r'\{\n( +)', raw)
    indent = len(m_ind.group(1)) if m_ind else 2
    stats = {'strings': 0, 'paren': 0, 'pair_comma': 0, 'single': 0}
    total_before = raw.count('—')
    out = walk(obj, stats)
    new = json.dumps(out, ensure_ascii=False, indent=indent) + '\n'
    total_after = new.count('—')
    print(f'{path.name}: — {total_before} -> {total_after} | strings {stats["strings"]} | pares-paren {stats["paren"]} | pares-vírgula {stats["pair_comma"]} | soltos {stats["single"]}')
    if mode == 'dry':
        import random
        random.seed(int(sys.argv[3]) if len(sys.argv) > 3 else 42)
        # amostras before/after
        pairs = []
        def collect(a, b):
            if isinstance(a, dict) and isinstance(b, dict):
                for k in a:
                    if k in SKIP_KEYS or (a.get('type') in SKIP_TYPES):
                        continue
                    collect(a[k], b[k])
            elif isinstance(a, list) and isinstance(b, list):
                for x, y in zip(a, b):
                    collect(x, y)
            elif isinstance(a, str) and isinstance(b, str) and a != b and '—' in a:
                pairs.append((a, b))
        collect(json.loads(raw), out)
        print(f'  strings alteradas: {len(pairs)}')
        for a, b in random.sample(pairs, min(int(sys.argv[4]) if len(sys.argv) > 4 else 25, len(pairs))):
            print('  B>', a[:200].replace('\n', ' | '))
            print('  A>', b[:200].replace('\n', ' | '))
            print()
    else:
        path.write_text(new)
        print('  gravado.')


if __name__ == '__main__':
    main()
