#!/usr/bin/env python3
"""
render_batch.py — Renderiza projetos HyperFrames prontos (serie-v2/source/<campo>-<lang>/),
codifica em 1080p CRF 20 + faststart, copia para serie-v2/out/ e static/videos/campos/,
e atualiza src/lib/fieldVideos.ts com suporte nativo PT + EN e créditos reais.
"""
import argparse, json, os, re, shutil, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SERIE = Path.home() / 'Videos/kyc-aula/serie-v2'
OUT_DIR = SERIE / 'out'
STATIC_VID = ROOT / 'static/videos/campos'
SKILLS = Path(os.environ.get('SKILLS_DIR', '/home/felosthink/.config/orca/agy-sessions/8f362711289481ef9883e1cac270682d/skills'))
HF_CLI = str(SKILLS / 'hyperframes/scripts/plugin-cli.mjs')

def measure_loudness(mp4: Path) -> str:
    r = subprocess.run(
        ['ffmpeg', '-hide_banner', '-nostats', '-i', str(mp4), '-af', 'ebur128=peak=true', '-f', 'null', '-'],
        capture_output=True, text=True
    )
    txt = r.stderr or ''
    mi = re.search(r'I:\s*([-\d.]+)\s*LUFS', txt)
    mp = re.search(r'Peak:\s*([-\d.]+)\s*dBFS', txt)
    if mi and mp:
        return f'I={mi.group(1)} LUFS, TP={mp.group(1)} dBTP'
    return 'loudness=n/a'

def render_one(fid: str, lang: str, force: bool = False) -> bool:
    proj = SERIE / 'source' / f'{fid}-{lang}'
    if not (proj / 'checked.ok').exists():
        return False
    out_mp4 = OUT_DIR / (f'{fid}.mp4' if lang == 'pt' else f'{fid}.en.mp4')
    out_vtt = OUT_DIR / (f'{fid}.vtt' if lang == 'pt' else f'{fid}.en.vtt')
    if out_mp4.exists() and out_mp4.stat().st_size > 1_000_000 and not force:
        return False

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    STATIC_VID.mkdir(parents=True, exist_ok=True)
    raw_mp4 = proj / 'out-raw.mp4'
    print(f'=== RENDERING {fid} [{lang.upper()}] ===', flush=True)
    subprocess.run(['node', HF_CLI, 'render', str(proj), '-o', str(raw_mp4)], check=True)
    subprocess.run([
        'ffmpeg', '-y', '-v', 'error', '-i', str(raw_mp4),
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '192k', str(out_mp4)
    ], check=True)
    raw_mp4.unlink(missing_ok=True)
    shutil.copy2(SERIE / 'audio' / f'{fid}-{lang}/captions.vtt', out_vtt)
    shutil.copy2(out_mp4, STATIC_VID / out_mp4.name)
    shutil.copy2(out_vtt, STATIC_VID / out_vtt.name)
    mb = out_mp4.stat().st_size / 1048576
    loud = measure_loudness(out_mp4)
    print(f'  RENDERED OK {out_mp4.name} ({mb:.1f} MB, {loud})', flush=True)
    return True

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--fields', help='CSV de field ids')
    ap.add_argument('--lang', default='both', choices=['pt', 'en', 'both'])
    ap.add_argument('--limit', type=int, default=64)
    ap.add_argument('--force', action='store_true')
    args = ap.parse_args()

    data = json.loads((ROOT / 'data/video-scripts-v2.json').read_text())['fields']
    fset = set(args.fields.split(',')) if args.fields else None
    langs = ['pt', 'en'] if args.lang == 'both' else [args.lang]

    done = 0
    for f in data:
        if done >= args.limit:
            break
        if fset and f['id'] not in fset:
            continue
        for lang in langs:
            if done >= args.limit:
                break
            if render_one(f['id'], lang, force=args.force):
                done += 1
    print(f'RENDER_BATCH DONE: {done} vídeos renderizados nesta rodada.')

if __name__ == '__main__':
    main()
