import json, sys, pathlib
ROOT = pathlib.Path('/home/felos/projects/foss/know-your-cs')
blk = sys.argv[1]; payload = json.loads(pathlib.Path(sys.argv[2]).read_text())
for lang, fname in (('pt', 'data/quiz-v2.pt.json'), ('en', 'data/quiz-v2.en.json')):
    p = ROOT/fname; raw = p.read_text(); d = json.loads(raw)
    assert json.dumps(d, ensure_ascii=False, indent=1) + '\n' == raw, 'round-trip!'
    for qi_s, opts in payload[lang].items():
        qi = int(qi_s); q = d[blk][qi]; ci = q['correctIndex']
        assert len(opts) == len(q['options']) == 4 and len(set(opts)) == 4, f'{lang} q{qi}: 4 opções únicas'
        q['options'] = opts
        lc = len(opts[ci]); ld = max(len(o) for j, o in enumerate(opts) if j != ci)
        print(f'{lang} q{qi}: {lc}/{ld} = {lc/ld:.2f}', 'OK' if lc/ld <= 1.25 else '<<< ALTO')
    p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n')
    if lang == 'pt':
        print('--- CORRETA APLICADA (confira o sentido!) ---')
        for qi_s in sorted(payload['pt'], key=int):
            q = d[blk][int(qi_s)]; ci = q['correctIndex']
            o = q['options'][ci]
            print(f'  q{qi_s} ci={ci}: ' + (o['text'] if isinstance(o, dict) else o)[:95])
print('gravado', blk)
