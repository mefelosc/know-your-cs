#!/usr/bin/env python3
"""
fetch_footage.py — Baixa vídeos PD/CC verificados (data/footage-v2.json), gera
contact sheets 4x3 com timestamps, recorta clipes limpos 1080p/30fps sem barras
pretas e baixa as fotos históricas reais de cada campo (data/video-scripts-v2.json).
Idempotente e retomável: pula qualquer arquivo já baixado e válido.
"""
import argparse, json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SERIE = Path.home() / 'Videos/kyc-aula/serie-v2'
PILOT = Path.home() / 'Videos/kyc-aula/pilot-v2'
RAW_DIR = SERIE / 'footage/raw'
CLIPS_DIR = SERIE / 'footage/clips'
SHEETS_DIR = SERIE / 'footage/sheets'
IMG_DIR = SERIE / 'footage/img'

# Recortes curados (fonte -> [(clip_id, start_s, dur_s, optional_crop_filter)])
# Já aproveita os 6 clipes inspecionados no Piloto A e define recortes seguros sem slates iniciais.
CLIP_SPECS = {
    'ia-univac-1956': [
        ('clip-univac-room', 0.0, 6.5, None),
        ('clip-univac-tape', 6.4, 8.5, None),
    ],
    'nasa-apollo-mcc': [
        ('clip-apollo-mcc', 92.0, 14.0, 'crop=920:690:180:15'),
    ],
    'nasa-supercomputer': [
        ('clip-nasa-aisle', 108.0, 12.0, None),
        ('clip-nasa-blades', 176.0, 14.0, None),
        ('clip-nasa-sim', 205.0, 10.0, None),
    ],
    'ia-printing-1947': [
        ('clip-printing-press', 145.0, 12.0, None),
        ('clip-printing-books', 195.0, 12.0, None),
    ],
    'ia-sharp-1970': [
        ('clip-sharp-1970', 18.5, 11.5, None),
    ],
    'ia-comm-primer-1953': [
        ('clip-comm-primer-1', 292.0, 13.0, None),
        ('clip-comm-primer-2', 988.0, 13.0, None),
    ],
    'ia-electricity-1945': [
        ('clip-electricity-1945', 826.0, 13.0, None),
    ],
    'ia-electronics-1943': [
        ('clip-electronics-1943', 2.0, 13.0, None),
    ],
    'ia-dod-circuits-1968': [
        ('clip-dod-circuits-1968', 170.0, 13.0, None),
    ],
    'commons-zoom-microchip': [
        ('clip-zoom-microchip', 88.0, 14.0, None),
    ],
    'commons-transistor': [
        ('clip-transistor-eng', 41.0, 11.0, None),
    ],
    'commons-oscilloscope': [
        ('clip-oscilloscope-1963', 22.0, 13.0, None),
    ],
    'commons-hdd-1994': [
        ('clip-hdd-1994', 0.0, 13.0, None),
    ],
    'commons-white-rabbit': [
        ('clip-white-rabbit', 4.0, 12.0, None),
    ],
    'commons-ibm-quantum': [
        ('clip-ibm-quantum', 8.5, 8.0, None),
    ],
    'commons-qkd': [
        ('clip-qkd', 551.0, 13.0, None),
    ],
    'commons-arduino-robot': [
        ('clip-arduino-robot', 3.0, 12.0, None),
    ],
    'commons-transistor-radio': [
        ('clip-transistor-radio', 52.0, 13.0, None),
    ],
    'nasa-cfd-sim': [
        ('clip-nasa-cfd', 2.5, 13.0, None),
    ],
    'nasa-voyager': [
        ('clip-voyager', 12.0, 13.0, None),
    ],
    'nasa-scan': [
        ('clip-nasa-scan', 58.5, 10.0, 'crop=1032:580:124:140'),
    ],
    'nasa-vr-lab': [
        ('clip-nasa-vr-lab', 23.5, 13.0, None),
    ],
    'nasa-astrobee': [
        ('clip-nasa-astrobee', 21.0, 10.5, None),
    ],
    'nasa-mars-ai': [
        ('clip-mars-ai', 37.0, 13.0, None),
    ],
}

def probe_dur(path: Path) -> float:
    out = subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(path)]
    ).decode().strip()
    return float(out)

def detect_crop(path: Path, ss: float) -> str | None:
    """Detecta barras pretas (pillarbox/letterbox) com ffmpeg cropdetect."""
    proc = subprocess.run(
        ['ffmpeg', '-v', 'info', '-ss', str(ss), '-t', '3', '-i', str(path), '-vf', 'cropdetect=24:16:0', '-f', 'null', '-'],
        capture_output=True, text=True
    )
    crops = [line.split('crop=')[-1].strip() for line in proc.stderr.splitlines() if 'crop=' in line]
    if not crops:
        return None
    best = max(set(crops), key=crops.count)
    w, h, x, y = [int(v) for v in best.split(':')]
    # Só aplica se o recorte preservar >= 65% da imagem (evita falso positivo em tela escura)
    info = subprocess.check_output(
        ['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', str(path)]
    ).decode().strip()
    sw, sh = [int(v) for v in info.split(',')]
    if w >= sw * 0.65 and h >= sh * 0.65 and (w < sw - 16 or h < sh - 16):
        return f'crop={best}'
    return None

def download(url: str, dst: Path):
    tmp = dst.with_suffix(dst.suffix + '.part')
    safe_url = url.replace(' ', '%20')
    subprocess.run(['curl', '-L', '-f', '-sS', '--max-time', '120', '--retry', '2', '-A', 'KnowYourCS-Documentary/1.0', '-o', str(tmp), safe_url], check=True)
    tmp.replace(dst)

def make_sheet(raw: Path, out: Path):
    if out.exists() and out.stat().st_size > 10_000:
        return
    dur = probe_dur(raw)
    step = max(1.0, dur / 13.0)
    vf = f"fps=1/{step:.3f},scale=384:-1,drawtext=text='%{{pts\\:hms}}':x=8:y=8:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=4x3"
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(raw), '-vf', vf, '-frames:v', '1', str(out)], check=True)

def cut_clip(raw: Path, clip_id: str, ss: float, dur: float, explicit_crop: str | None):
    out = CLIPS_DIR / f'{clip_id}.mp4'
    if out.exists() and out.stat().st_size > 100_000:
        return
    total = probe_dur(raw)
    if ss + dur > total:
        ss = max(0.0, total - dur - 0.5)
    real_dur = min(dur, max(2.0, total - ss))
    crop = explicit_crop or detect_crop(raw, ss)
    vf_parts = ([crop] if crop else []) + ['scale=1920:1080:force_original_aspect_ratio=increase', 'crop=1920:1080', 'fps=30']
    subprocess.run([
        'ffmpeg', '-y', '-v', 'error', '-ss', f'{ss:.2f}', '-t', f'{real_dur:.2f}', '-i', str(raw),
        '-an', '-vf', ','.join(vf_parts),
        '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-g', '10', '-pix_fmt', 'yuv420p', str(out)
    ], check=True)
    print(f'  CUT OK {clip_id}.mp4 ({real_dur:.1f}s, crop={crop or "none"})')

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--only', help='Lista separada por vírgula de source IDs para baixar/cortar')
    ap.add_argument('--photos-only', action='store_true')
    ap.add_argument('--skip-photos', action='store_true')
    args = ap.parse_args()

    for d in (RAW_DIR, CLIPS_DIR, SHEETS_DIR, IMG_DIR):
        d.mkdir(parents=True, exist_ok=True)

    # Reaproveita arquivos já baixados do Piloto v2 sem baixar de novo!
    pilot_map = {
        'univac-1956.mp4': 'ia-univac-1956.mp4',
        'nasa-apollo-mcc-1969.mp4': 'nasa-apollo-mcc.mp4',
        'nasa-supercomputer-2019.mp4': 'nasa-supercomputer.mp4',
    }
    for src_name, dst_name in pilot_map.items():
        p_src = PILOT / 'footage/raw' / src_name
        p_dst = RAW_DIR / dst_name
        if p_src.exists() and not p_dst.exists():
            shutil.copy2(p_src, p_dst)
    for c in (PILOT / 'footage/clips').glob('*.mp4'):
        dst = CLIPS_DIR / c.name
        if not dst.exists():
            shutil.copy2(c, dst)

    footage = json.loads((ROOT / 'data/footage-v2.json').read_text())
    only_set = set(args.only.split(',')) if args.only else None

    if not args.photos_only:
        for s in footage['sources']:
            sid = s['id']
            if only_set and sid not in only_set:
                continue
            ext = Path(s['url'].split('?')[0]).suffix.lower() or '.mp4'
            raw_path = RAW_DIR / f'{sid}{ext}'
            if not raw_path.exists() or raw_path.stat().st_size < 50_000:
                print(f'DOWNLOADING {sid} ({s["source"]})...')
                try:
                    download(s['url'], raw_path)
                except Exception as e:
                    print(f'  FAIL download {sid}: {e}', file=sys.stderr)
                    continue
            try:
                make_sheet(raw_path, SHEETS_DIR / f'{sid}.jpg')
                for clip_id, ss, dur, crop in CLIP_SPECS.get(sid, []):
                    cut_clip(raw_path, clip_id, ss, dur, crop)
            except Exception as e:
                print(f'  FAIL process {sid}: {e}', file=sys.stderr)

    if not args.skip_photos:
        scripts = json.loads((ROOT / 'data/video-scripts-v2.json').read_text())['fields']
        ok_p = 0
        for f in scripts:
            fdir = IMG_DIR / f['id']
            fdir.mkdir(parents=True, exist_ok=True)
            # Sempre baixa capa local do campo + até 4 fotos históricas reais do repo
            local_cover = ROOT / 'static' / f['fieldCover'].lstrip('/')
            if local_cover.exists():
                dst0 = fdir / 'photo-0.jpg'
                if not dst0.exists():
                    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(local_cover), '-q:v', '2', str(dst0)], check=True)
            for idx, ph in enumerate(f.get('photos', [])[:4], start=1):
                dst = fdir / f'photo-{idx}.jpg'
                if dst.exists() and dst.stat().st_size > 5000:
                    ok_p += 1
                    continue
                try:
                    url = ph['src']
                    if url.startswith('/'):
                        local_p = ROOT / 'static' / url.lstrip('/')
                        if local_p.exists():
                            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(local_p), '-q:v', '2', str(dst)], check=True)
                            ok_p += 1
                            continue
                    tmp = dst.with_suffix('.dl')
                    url = url.replace('thumb.wikimedia.org', 'upload.wikimedia.org')
                    download(url, tmp)
                    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(tmp), '-q:v', '2', str(dst)], check=True)
                    tmp.unlink(missing_ok=True)
                    ok_p += 1
                    time.sleep(0.15)
                except Exception as e:
                    print(f'  WARN photo {f["id"]}#{idx}: {e}', file=sys.stderr)
        print(f'PHOTOS READY: {ok_p} historical photos verified locally')

if __name__ == '__main__':
    main()
