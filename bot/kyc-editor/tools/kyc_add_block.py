#!/usr/bin/env python3
"""Publica um bloco novo do Campo 0: esqueleto, requires, fill, gates e commit.

O payload é o JSON do tools/fill_block.py, mais uma chave "meta":
  "meta": {"title": {"pt","en"}, "why": {"pt","en"}, "requires": [...],
           "buildsOn": {"pt","en"}, "depth": 1..4}

Uso: python3 bot/kyc-editor/tools/kyc_add_block.py /tmp/kyc_fill/blocks/x.json "feat(c0): ..."
"""
import collections
import json
import pathlib
import re
import subprocess
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[3]


def run(cmd, check=True, quiet=False):
    r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    if not quiet and r.stdout:
        print(r.stdout.strip()[-400:])
    if r.stderr and r.returncode and not quiet:
        print(r.stderr.strip()[-400:])
    if check and r.returncode:
        print(f'FALHOU: {" ".join(map(str, cmd))}')
        sys.exit(1)
    return r


def main():
    payload_path, msg = sys.argv[1], sys.argv[2]
    pay = json.loads(pathlib.Path(payload_path).read_text())
    meta = pay['meta']
    bid = pay['id']

    for loc in ('pt', 'en'):
        p = ROOT / 'data' / f'curriculum.{loc}.json'
        cur = json.loads(p.read_text())
        c0 = [a for a in cur if a['id'] == 'c0'][0]
        if not any(b['id'] == bid for b in c0['blocks']):
            c0['blocks'].append({
                'id': bid, 'areaId': 'c0',
                'title': meta['title'][loc], 'why': meta['why'][loc],
                'explainPrompt': '', 'videos': [], 'readings': [], 'books': [], 'quiz': [], 'content': [],
            })
            p.write_text(json.dumps(cur, ensure_ascii=False, indent=2) + '\n')
    rp = ROOT / 'data' / 'requires.json'
    req = json.loads(rp.read_text())
    req[bid] = {'requires': meta['requires'], 'buildsOn': meta['buildsOn'], 'depth': meta['depth']}
    rp.write_text(json.dumps(req, ensure_ascii=False, indent=2) + '\n')

    run(['python3', 'bot/kyc-editor/tools/kyc_c0_sync.py'], quiet=True)

    # checagens editoriais antes de gravar: letras equilibradas e distratores parelhos
    problems = []
    for lang in ('pt', 'en'):
        qs = pay['quiz'][lang]
        cnt = collections.Counter(q['correctIndex'] for q in qs)
        for letter in (0, 1, 2, 3):
            if not (0.14 * len(qs) <= cnt.get(letter, 0) <= 0.4 * len(qs)):
                problems.append(f'{lang}: letra {letter} com {cnt.get(letter,0)}/{len(qs)}')
        for q in qs:
            L = [len(o) for o in q['options']]
            c = L[q['correctIndex']]
            others = L[:q['correctIndex']] + L[q['correctIndex'] + 1:]
            if c / max(others) > 1.45:
                problems.append(f"{lang}: {q['id']} resposta {c/max(others):.2f}x maior que o distrator")
    if problems:
        print('PROBLEMAS EDITORIAIS:')
        for p_ in problems:
            print(' -', p_)
        sys.exit(1)

    # videos verificados por oEmbed (titulo e autor reais) antes de gravar
    for lang in ('pt', 'en'):
        for v in pay['videos'][lang]:
            m = re.search(r'v=([A-Za-z0-9_-]{11})', v['url'])
            if not m:
                print('video sem id:', v['url']); sys.exit(1)
            try:
                r = urllib.request.urlopen(urllib.request.Request(
                    f'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={m.group(1)}&format=json',
                    headers={'User-Agent': 'Mozilla/5.0'}), timeout=25)
                d = json.loads(r.read())
                print(f"  video ok [{lang}]: {d.get('title')} | {d.get('author_name')}")
            except Exception as e:
                print('VIDEO NAO VERIFICADO:', v['url'], e); sys.exit(1)

    run(['python3', 'tools/fill_block.py', payload_path])
    lp = ROOT / 'tools' / 'lint_articles_v3.py'
    s = lp.read_text()
    if f'"{bid}"' not in s:
        s = s.replace('V3_TOPICS = {', f'V3_TOPICS = {{\n    "{bid}",', 1)
        lp.write_text(s)

    run(['python3', 'tools/apply_curriculum.py'], quiet=True)
    run(['python3', 'tools/split_curriculum.py'], quiet=True)
    r = run(['python3', 'tools/lint_articles_v3.py'])
    if 'falhas=0' not in r.stdout:
        print('V3 com falhas, não commita'); sys.exit(1)
    run(['python3', 'tools/lint_requires.py'])
    r = run(['npm', 'test'])
    if 'failed' in r.stdout:
        print('testes vermelhos, não commita'); sys.exit(1)
    r = run(['npx', 'svelte-check'])
    if 'errors' not in r.stdout or '0 errors' not in r.stdout:
        print('svelte-check vermelho, não commita'); sys.exit(1)
    run(['npm', 'run', 'build'], quiet=True)

    run(['git', 'add', '-A'], quiet=True)
    run(['git', 'commit', '-q', '-m', msg], quiet=True)
    run(['git', 'push'], quiet=True)
    print(f'PUBLICADO {bid}')


if __name__ == '__main__':
    main()
