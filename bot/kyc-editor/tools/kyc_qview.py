import json, sys, pathlib
ROOT = pathlib.Path('/home/felos/projects/foss/know-your-cs')
qp = json.loads((ROOT/'data/quiz-v2.pt.json').read_text())
qe = json.loads((ROOT/'data/quiz-v2.en.json').read_text())
blk = sys.argv[1]
for lang, qz in (('PT', qp), ('EN', qe)):
    print(f'===== {lang} =====')
    for i, q in enumerate(qz[blk]):
        if 'correctIndex' not in q or 'options' not in q:
            print(f'[{i}] {q["id"]} (sem options)'); continue
        ci = q['correctIndex']; opts = q['options']
        lc = len(opts[ci]); ld = max(len(o) for j, o in enumerate(opts) if j != ci)
        r = lc / max(ld, 1); flag = 'SEV' if r > 1.5 else ('soft' if r > 1.15 else 'ok')
        print(f'[{i}] {q["id"]} ci={ci} {flag} {r:.2f}')
        print(f'  Q: {q["question"]}')
        for j, o in enumerate(opts):
            print(f'   {"*" if j == ci else " "} {len(o):3} {o}')
