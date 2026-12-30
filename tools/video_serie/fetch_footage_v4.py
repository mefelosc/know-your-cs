#!/usr/bin/env python3
"""
fetch_footage_v4.py — Baixa vídeos PD/CC verificados (data/footage-v4.json), gera
contact sheets 4x3 com timestamps, recorta clipes limpos 1080p/30fps sem barras
pretas e baixa as fotos históricas reais de cada campo em ~/Videos/kyc-aula/serie-v4/footage/.

Político com a Wikimedia Commons: downloads da Commons rodam em fila sequencial com
pausa curta e retry em HTTP 429; NASA e Internet Archive rodam em paralelo.
Idempotente e retomável: pula qualquer arquivo já baixado e válido.
"""
import argparse
import json
import subprocess
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FOOTAGE_V4 = ROOT / "data/footage-v4.json"
SERIE = Path.home() / "Videos/kyc-aula/serie-v4"
RAW_DIR = SERIE / "footage/raw"
CLIPS_DIR = SERIE / "footage/clips"
SHEETS_DIR = SERIE / "footage/sheets"
IMG_DIR = SERIE / "footage/img"

UA = "KnowYourCSDocumentary/1.0 (https://github.com/mefelosc/know-your-cs; educational atlas)"
_commons_lock = threading.Lock()


def probe_dur(path: Path) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)]
    ).decode().strip()
    return float(out)


def probe_dims(path: Path) -> tuple[int, int]:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", str(path)]
    ).decode().strip()
    w, h = out.split(",")
    return int(w), int(h)


def detect_crop(path: Path, ss: float) -> str | None:
    proc = subprocess.run(
        ["ffmpeg", "-v", "info", "-ss", f"{ss:.2f}", "-t", "3", "-i", str(path), "-vf", "cropdetect=24:16:0", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    crops = [line.split("crop=")[-1].strip() for line in proc.stderr.splitlines() if "crop=" in line]
    if not crops:
        return None
    best = max(set(crops), key=crops.count)
    w, h, _x, _y = [int(v) for v in best.split(":")]
    sw, sh = probe_dims(path)
    if w >= sw * 0.65 and h >= sh * 0.65 and (w < sw - 16 or h < sh - 16):
        return f"crop={best}"
    return None


def download_file(url: str, dst: Path, is_commons: bool = False, max_time: int = 240):
    tmp = dst.with_suffix(dst.suffix + ".part")
    safe_url = url.replace(" ", "%20")
    for att in range(4):
        try:
            if is_commons:
                with _commons_lock:
                    r = subprocess.run(
                        ["curl", "-L", "-f", "-sS", "-w", "%{http_code}", "--max-time", str(max_time),
                         "--retry", "2", "-A", UA, "-o", str(tmp), safe_url],
                        capture_output=True, text=True,
                    )
                    time.sleep(0.9)
            else:
                r = subprocess.run(
                    ["curl", "-L", "-f", "-sS", "-w", "%{http_code}", "--max-time", str(max_time),
                     "--retry", "2", "-A", UA, "-o", str(tmp), safe_url],
                    capture_output=True, text=True,
                )
            if r.returncode == 0 and tmp.exists() and tmp.stat().st_size > 10_000:
                tmp.replace(dst)
                return
            stderr = r.stderr or ""
            if "429" in stderr and att < 3:
                wait = 10 * (att + 1)
                print(f"  [429 wait {wait}s] {dst.name}", flush=True)
                time.sleep(wait)
                continue
            raise RuntimeError(f"curl rc={r.returncode}: {stderr.strip()[:160]}")
        except Exception:
            if tmp.exists():
                tmp.unlink(missing_ok=True)
            if att == 3:
                raise
            time.sleep(3 * (att + 1))


def make_sheet(raw: Path, out: Path):
    if out.exists() and out.stat().st_size > 10_000:
        return
    dur = probe_dur(raw)
    step = max(1.0, dur / 13.0)
    vf = (
        f"fps=1/{step:.3f},scale=384:-1,"
        "drawtext=text='%{pts\\:hms}':x=8:y=8:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.7,"
        "tile=4x3"
    )
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(raw), "-vf", vf, "-frames:v", "1", str(out)], check=True)


def cut_clip(raw: Path, clip_id: str, ss: float, dur: float, explicit_crop: str | None):
    out = CLIPS_DIR / f"{clip_id}.mp4"
    if out.exists() and out.stat().st_size > 100_000:
        return False
    total = probe_dur(raw)
    if ss + dur > total:
        ss = max(0.0, total - dur - 0.3)
    real_dur = min(dur, max(2.0, total - ss))
    crop = explicit_crop or detect_crop(raw, ss)
    vf_parts = ([crop] if crop else []) + [
        "scale=1920:1080:force_original_aspect_ratio=increase",
        "crop=1920:1080",
        "fps=30",
    ]
    tmp_out = out.with_suffix(".tmp.mp4")
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error", "-ss", f"{ss:.2f}", "-t", f"{real_dur:.2f}", "-i", str(raw),
            "-an", "-vf", ",".join(vf_parts),
            "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-g", "10", "-pix_fmt", "yuv420p",
            str(tmp_out),
        ],
        check=True,
    )
    tmp_out.replace(out)
    print(f"  CUT OK {clip_id}.mp4 ({real_dur:.1f}s, crop={crop or 'none'})", flush=True)
    return True


def process_source(src: dict, clips_for_src: list[tuple[str, dict]]):
    sid = src["id"]
    ext = Path(src["url"].split("?")[0]).suffix.lower() or ".mp4"
    raw_path = RAW_DIR / f"{sid}{ext}"
    if not raw_path.exists() or raw_path.stat().st_size < 50_000:
        print(f"DOWNLOADING {sid} ({src['source']})...", flush=True)
        download_file(src["url"], raw_path, is_commons=(src["source"] == "commons"))
    make_sheet(raw_path, SHEETS_DIR / f"{sid}.jpg")
    cut_count = 0
    for clip_id, spec in clips_for_src:
        if cut_clip(raw_path, clip_id, float(spec["start"]), float(spec["dur"]), spec.get("crop")):
            cut_count += 1
    return sid, cut_count


def fetch_photos(field_photos: dict):
    ok_p = 0
    warn_p = 0
    for fid, info in field_photos.items():
        fdir = IMG_DIR / fid
        fdir.mkdir(parents=True, exist_ok=True)
        cover_rel = info.get("fieldCover", "").lstrip("/")
        local_cover = ROOT / "static" / cover_rel
        if cover_rel and local_cover.exists():
            dst0 = fdir / "photo-0.jpg"
            if not dst0.exists() or dst0.stat().st_size < 5_000:
                subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(local_cover), "-q:v", "2", str(dst0)], check=True)
            ok_p += 1
        for idx, ph in enumerate(info.get("photos", [])[:3], start=1):
            dst = fdir / f"photo-{idx}.jpg"
            if dst.exists() and dst.stat().st_size > 5_000:
                ok_p += 1
                continue
            url = ph.get("src", "")
            if not url:
                continue
            try:
                if url.startswith("/"):
                    local_p = ROOT / "static" / url.lstrip("/")
                    if local_p.exists():
                        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(local_p), "-q:v", "2", str(dst)], check=True)
                        ok_p += 1
                        continue
                tmp = dst.with_suffix(".dl")
                dl_url = url.replace("thumb.wikimedia.org", "upload.wikimedia.org")
                download_file(dl_url, tmp, is_commons=("wikimedia.org" in dl_url), max_time=60)
                subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(tmp), "-q:v", "2", str(dst)], check=True)
                tmp.unlink(missing_ok=True)
                ok_p += 1
            except Exception as e:
                warn_p += 1
                print(f"  WARN photo {fid}#{idx}: {e}", file=sys.stderr, flush=True)
    print(f"PHOTOS READY: {ok_p} ok, {warn_p} warnings", flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", help="Lista CSV de source IDs")
    ap.add_argument("--jobs", type=int, default=4, help="Workers paralelos para NASA/IA (Commons é sempre sequencial)")
    ap.add_argument("--photos-only", action="store_true")
    ap.add_argument("--skip-photos", action="store_true")
    args = ap.parse_args()

    for d in (RAW_DIR, CLIPS_DIR, SHEETS_DIR, IMG_DIR):
        d.mkdir(parents=True, exist_ok=True)

    data = json.loads(FOOTAGE_V4.read_text(encoding="utf-8"))
    clips_by_src: dict[str, list[tuple[str, dict]]] = {}
    for cid, spec in data["clips"].items():
        clips_by_src.setdefault(spec["source"], []).append((cid, spec))

    if not args.photos_only:
        only_set = set(args.only.split(",")) if args.only else None
        sources = [s for s in data["sources"] if not only_set or s["id"] in only_set]
        print(f"Processing {len(sources)} video sources ({len(data['clips'])} clips total)...", flush=True)
        errs = []
        total_cuts = 0
        with ThreadPoolExecutor(max_workers=max(1, args.jobs)) as ex:
            futs = {ex.submit(process_source, s, clips_by_src.get(s["id"], [])): s["id"] for s in sources}
            for fu in as_completed(futs):
                sid = futs[fu]
                try:
                    _sid, nc = fu.result()
                    total_cuts += nc
                except Exception as e:
                    errs.append((sid, str(e)))
                    print(f"  FAIL source {sid}: {e}", file=sys.stderr, flush=True)
        print(f"FOOTAGE DONE: {len(sources) - len(errs)}/{len(sources)} sources ok, +{total_cuts} new clips cut, {len(errs)} errors", flush=True)
        if errs:
            print("Failed sources:", errs, file=sys.stderr)

    if not args.skip_photos:
        fetch_photos(data.get("fieldPhotos", {}))


if __name__ == "__main__":
    main()
