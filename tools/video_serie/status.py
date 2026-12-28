#!/usr/bin/env python3
"""status.py — Painel instantâneo de progresso dos 64 vídeos documentais (32 PT + 32 EN)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SERIE = Path.home() / 'Videos/kyc-aula/serie-v2'
scripts = json.loads((ROOT / 'data/video-scripts-v2.json').read_text())['fields']
footage = json.loads((ROOT / 'data/footage-v2.json').read_text())['sources']

clips = list((SERIE / 'footage/clips').glob('*.mp4')) if (SERIE / 'footage/clips').exists() else []
raws = list((SERIE / 'footage/raw').glob('*')) if (SERIE / 'footage/raw').exists() else []

def aud_label(d: Path) -> tuple[bool, str]:
    if (d / 'timings.json').exists():
        return True, 'OK'
    if d.exists():
        n = sum(1 for p in d.glob('0*.wav') if not p.name.endswith('.raw.wav') and p.stat().st_size > 20_000)
        if n > 0:
            return False, f'{n}/6'
    return False, '—'

aud_pt = aud_en = prj_pt = prj_en = mp4_pt = mp4_en = 0
print(f'Acervo de vídeo PD/CC: {len(raws)}/{len(footage)} filmes baixados · {len(clips)} clipes 1080p recortados')
print(f'{"#":>2} {"Campo":22s} | {"Fotos":>5} | {"Audio PT":8s} {"Audio EN":8s} | {"Proj PT":7s} {"Proj EN":7s} | {"MP4 PT":6s} {"MP4 EN":6s}')
print('-' * 88)
for f in scripts:
    fid = f['id']
    nph = len(list((SERIE / 'footage/img' / fid).glob('photo-*.jpg'))) if (SERIE / 'footage/img' / fid).exists() else 0
    ap, ap_lbl = aud_label(SERIE / 'audio' / f'{fid}-pt')
    ae, ae_lbl = aud_label(SERIE / 'audio' / f'{fid}-en')
    pp = (SERIE / 'source' / f'{fid}-pt/checked.ok').exists()
    pe = (SERIE / 'source' / f'{fid}-en/checked.ok').exists()
    mp = (SERIE / 'out' / f'{fid}.mp4').exists()
    me = (SERIE / 'out' / f'{fid}.en.mp4').exists()
    aud_pt += ap; aud_en += ae; prj_pt += pp; prj_en += pe; mp4_pt += mp; mp4_en += me
    print(f'{f["num"]:02d} {fid:22s} | {nph:5d} | {ap_lbl:8s} {ae_lbl:8s} | {("OK" if pp else "—"):7s} {("OK" if pe else "—"):7s} | {("OK" if mp else "—"):6s} {("OK" if me else "—"):6s}')
print('-' * 88)
print(f'TOTAIS (64 vídeos): Áudio {aud_pt+aud_en}/64 (PT {aud_pt}/32, EN {aud_en}/32) | Projetos {prj_pt+prj_en}/64 | MP4s {mp4_pt+mp4_en}/64')
