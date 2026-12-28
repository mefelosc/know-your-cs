#!/usr/bin/env python3
"""
render_batch.py — Renderiza projetos HyperFrames prontos (serie-v2/source/<campo>-<lang>/),
codifica em 1080p CRF 20 + faststart, copia para serie-v2/out/ e static/videos/campos/,
e opcionalmente gera uma folha QA (--qa-sheet) com 2 quadros por campo (scene-03 no pico + scene-05).
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SERIE = Path.home() / 'Videos/kyc-aula/serie-v2'
OUT_DIR = SERIE / 'out'
STATIC_VID = ROOT / 'static/videos/campos'
SKILLS = Path(os.environ.get('SKILLS_DIR', '/home/felosthink/.config/orca/agy-sessions/8f362711289481ef9883e1cac270682d/skills'))
HF_CLI = str(SKILLS / 'hyperframes/scripts/plugin-cli.mjs')

CHAPTER_META = [
    ('hook', 'Abertura histórica', 'Historical opening'),
    ('promise', 'A virada', 'The breakthrough'),
    ('mechanism', 'Por dentro', 'Under the hood'),
    ('scale', 'Engenharia e escala', 'Scale & craft'),
    ('ai', 'Em 2026', 'In 2026'),
    ('close', 'Por onde começar', 'Where to start'),
]


def measure_loudness(mp4: Path) -> str:
    r = subprocess.run(
        ['ffmpeg', '-hide_banner', '-nostats', '-i', str(mp4), '-af', 'ebur128=peak=true', '-f', 'null', '-'],
        capture_output=True, text=True
    )
    txt = r.stderr or ''
    summary = txt.split('Summary:')[-1] if 'Summary:' in txt else txt
    mi = re.search(r'I:\s*([-\d.]+)\s*LUFS', summary)
    mp = re.search(r'Peak:\s*([-\d.]+)\s*dBFS', summary)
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


def _find_font(size: int, bold: bool = False):
    from PIL import ImageFont
    candidates = [
        '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
        '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
        '/usr/share/fonts/TTF/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/TTF/DejaVuSans.ttf',
    ]
    for c in candidates:
        if Path(c).exists():
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def _extract_frame(mp4: Path, t: float, out_jpg: Path):
    subprocess.run(
        [
            'ffmpeg', '-y', '-v', 'error', '-ss', f'{max(0.0, t):.3f}', '-i', str(mp4),
            '-frames:v', '1', '-vf', 'scale=640:-2', '-q:v', '3', str(out_jpg),
        ],
        check=True,
    )


def make_qa_sheet(entries: list[tuple[str, str]], sheet_path: Path):
    """Grade visual JPEG: 2 quadros por campo (scene-03 no pico + scene-05) com rótulos."""
    if not entries:
        print('[WARN] --qa-sheet: nenhum vídeo disponível para montar a folha QA.', flush=True)
        return
    try:
        from PIL import Image, ImageDraw
    except Exception as ex:
        print(f'[WARN] --qa-sheet requer Pillow: {ex}', flush=True)
        return

    sheet_path = Path(sheet_path)
    sheet_path.parent.mkdir(parents=True, exist_ok=True)

    thumb_w, thumb_h = 640, 360
    label_h = 34
    pad = 12
    fields_per_row = 2
    cell_w = thumb_w + pad
    cell_h = thumb_h + label_h + pad
    row_w = fields_per_row * 2 * cell_w + pad
    rows = (len(entries) + fields_per_row - 1) // fields_per_row
    row_h = cell_h + pad
    canvas = Image.new('RGB', (row_w, rows * row_h + pad), (18, 17, 16))
    draw = ImageDraw.Draw(canvas)
    font = _find_font(20, bold=True)

    with tempfile.TemporaryDirectory(prefix='kyc-qa-') as tmp:
        tmpdir = Path(tmp)
        for idx, (fid, lang) in enumerate(entries):
            row = idx // fields_per_row
            col_field = idx % fields_per_row
            mp4 = OUT_DIR / (f'{fid}.mp4' if lang == 'pt' else f'{fid}.en.mp4')
            tim_p = SERIE / 'audio' / f'{fid}-{lang}' / 'timings.json'
            if not mp4.exists():
                continue
            segs = []
            if tim_p.exists():
                try:
                    segs = json.loads(tim_p.read_text()).get('segments', [])
                except Exception:
                    segs = []
            t3, t5 = 4.0, 8.0
            if len(segs) == 6:
                s3, s5 = segs[2], segs[4]
                t3 = s3['start'] + max(0.3, min(s3['dur'] - 0.2, s3['dur'] * 0.88))
                t5 = s5['start'] + max(0.3, min(s5['dur'] - 0.2, s5['dur'] * 0.62))
            frames = []
            for scene_key, t in (('scene-03', t3), ('scene-05', t5)):
                fjpg = tmpdir / f'{fid}-{lang}-{scene_key}.jpg'
                try:
                    _extract_frame(mp4, t, fjpg)
                    frames.append(Image.open(fjpg).convert('RGB').resize((thumb_w, thumb_h)))
                except Exception as ex:
                    print(f'  [WARN] QA frame {fid}-{lang} {scene_key}: {ex}', flush=True)
                    frames.append(None)
            for si, (scene_key, img) in enumerate(zip(('scene-03', 'scene-05'), frames)):
                x = pad + (col_field * 2 + si) * cell_w
                y = pad + row * row_h
                if img is not None:
                    canvas.paste(img, (x, y))
                else:
                    draw.rectangle([x, y, x + thumb_w, y + thumb_h], fill=(45, 40, 36))
                    draw.text((x + 12, y + 12), 'sem frame', fill=(200, 190, 180), font=font)
                label = f'{fid} [{lang.upper()}] · {scene_key}'
                draw.text((x + 4, y + thumb_h + 6), label, fill=(250, 246, 238), font=font)
        canvas.save(sheet_path, format='JPEG', quality=88)
    print(f'QA_SHEET OK: {sheet_path} ({len(entries)} campos)', flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--fields', help='CSV de field ids')
    ap.add_argument('--lang', default='both', choices=['pt', 'en', 'both'])
    ap.add_argument('--limit', type=int, default=64)
    ap.add_argument('--force', action='store_true')
    ap.add_argument('--qa-sheet', help='Caminho .jpg da folha QA (2 quadros por campo: scene-03 + scene-05)')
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

    if args.qa_sheet:
        qa_entries = []
        for f in data:
            if fset and f['id'] not in fset:
                continue
            for lang in langs:
                mp4 = OUT_DIR / (f'{f["id"]}.mp4' if lang == 'pt' else f'{f["id"]}.en.mp4')
                if mp4.exists():
                    qa_entries.append((f['id'], lang))
        make_qa_sheet(qa_entries, Path(args.qa_sheet))

    print(f'RENDER_BATCH DONE: {done} vídeos renderizados nesta rodada.')


if __name__ == '__main__':
    main()
