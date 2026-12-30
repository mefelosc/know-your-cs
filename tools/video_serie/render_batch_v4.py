#!/usr/bin/env python3
"""
render_batch_v4.py — Renderiza projetos HyperFrames v4 aprovados (checked.ok),
codifica em 1080p 30fps H.264 CRF 20 +faststart com áudio normalizado -14 LUFS
(pico <= -1.0 dBTP), copia para ~/Videos/kyc-aula/serie-v4/out/ e static/videos/campos/,
e gera as 4 folhas QA cobrindo scene-03 (pico) e scene-05 dos 32 campos.
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
SCRIPTS_V4 = ROOT / "data/video-scripts-v4.json"
SERIE = Path.home() / "Videos/kyc-aula/serie-v4"
OUT_DIR = SERIE / "out"
QA_DIR = SERIE / "qa"
STATIC_VID = ROOT / "static/videos/campos"
DEFAULT_HF = Path("/home/felosc/.npm/_npx/702923228c2ce1e6/node_modules/.bin/hyperframes")


def resolve_hf_cmd() -> list[str]:
    env_hf = os.environ.get("HF_CLI")
    if env_hf:
        return ["node", env_hf] if env_hf.endswith((".mjs", ".js")) else [env_hf]
    found = shutil.which("hyperframes")
    if found:
        return [found]
    if DEFAULT_HF.exists():
        return [str(DEFAULT_HF)]
    return ["hyperframes"]


HF_CMD = resolve_hf_cmd()


def measure_loudness(mp4: Path) -> str:
    r = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(mp4), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    txt = r.stderr or ""
    summary = txt.split("Summary:")[-1] if "Summary:" in txt else txt
    mi = re.search(r"I:\s*([-\d.]+)\s*LUFS", summary)
    mp = re.search(r"Peak:\s*([-\d.]+)\s*dBFS", summary)
    return f"I={mi.group(1)} LUFS, TP={mp.group(1)} dBTP" if (mi and mp) else "loudness=n/a"


def render_one(fid: str, lang: str, force: bool = False) -> tuple[str, bool, str]:
    proj = SERIE / "source" / f"{fid}-{lang}"
    if not (proj / "checked.ok").exists():
        return f"{fid}-{lang}", False, "not-checked"
    out_mp4 = OUT_DIR / (f"{fid}.mp4" if lang == "pt" else f"{fid}.en.mp4")
    out_vtt = OUT_DIR / (f"{fid}.vtt" if lang == "pt" else f"{fid}.en.vtt")
    if out_mp4.exists() and out_mp4.stat().st_size > 1_000_000 and not force:
        return f"{fid}-{lang}", True, "skipped-existing"

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    STATIC_VID.mkdir(parents=True, exist_ok=True)
    raw_mp4 = proj / "out-raw.mp4"
    tmp_mp4 = out_mp4.with_suffix(".tmp.mp4")
    subprocess.run(HF_CMD + ["render", str(proj), "-o", str(raw_mp4)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error", "-i", str(raw_mp4),
            "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
            "-af", "loudnorm=I=-14:TP=-1.5:LRA=9,alimiter=limit=-1.2dB:level=false:attack=5:release=50",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            str(tmp_mp4),
        ],
        check=True,
    )
    tmp_mp4.replace(out_mp4)
    raw_mp4.unlink(missing_ok=True)
    shutil.copy2(SERIE / "audio" / f"{fid}-{lang}/captions.vtt", out_vtt)
    shutil.copy2(out_mp4, STATIC_VID / out_mp4.name)
    shutil.copy2(out_vtt, STATIC_VID / out_vtt.name)
    mb = out_mp4.stat().st_size / 1048576
    loud = measure_loudness(out_mp4)
    return f"{fid}-{lang}", True, f"{mb:.1f} MB | {loud}"


def _font(size: int):
    for c in (
        "/usr/share/fonts/TTF/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/liberation/LiberationSans-Bold.ttf",
    ):
        if Path(c).exists():
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def build_qa_sheets():
    QA_DIR.mkdir(parents=True, exist_ok=True)
    fields = json.loads(SCRIPTS_V4.read_text(encoding="utf-8"))["fields"]
    font = _font(22)
    tw, th = 640, 360
    for si in range(4):
        shard = fields[si * 8 : (si + 1) * 8]
        # 8 rows x 2 cols (scene-03 peak | scene-05)
        canvas = Image.new("RGB", (tw * 2 + 24, th * 8 + 9 * 10), (20, 18, 16))
        draw = ImageDraw.Draw(canvas)
        for ri, f in enumerate(shard):
            fid = f["id"]
            y = 10 + ri * (th + 10)
            mp4 = OUT_DIR / f"{fid}.mp4"
            tim_p = SERIE / "audio" / f"{fid}-pt/timings.json"
            if not mp4.exists() or not tim_p.exists():
                for ci, col_lbl in enumerate(("SCENE 03", "SCENE 05")):
                    x = 8 + ci * (tw + 8)
                    draw.rectangle([x, y, x + tw, y + th], fill=(38, 34, 30), outline=(120, 113, 108), width=2)
                    draw.text((x + 24, y + th // 2 - 14), f"{f['num']:02d} {fid} [{col_lbl}] — PENDENTE QUOTA", fill=(251, 191, 36), font=font)
                continue
            segs = json.loads(tim_p.read_text())["segments"]
            t3 = segs[2]["start"] + segs[2]["dur"] * 0.78
            t5 = segs[4]["start"] + segs[4]["dur"] * 0.62
            for ci, (t, lbl) in enumerate(((t3, "S03"), (t5, "S05"))):
                x = 8 + ci * (tw + 8)
                tmp = QA_DIR / f".tmp-{fid}-{lbl}.jpg"
                subprocess.run(
                    ["ffmpeg", "-y", "-v", "error", "-ss", f"{t:.2f}", "-i", str(mp4), "-frames:v", "1", "-vf", f"scale={tw}:{th}", str(tmp)],
                    check=True,
                )
                im = Image.open(tmp).convert("RGB")
                canvas.paste(im, (x, y))
                tmp.unlink(missing_ok=True)
                draw.rectangle([x, y, x + 360, y + 34], fill=(17, 16, 15))
                draw.text((x + 10, y + 5), f"{f['num']:02d} {fid} · {lbl} ({t:.1f}s)", fill=(251, 191, 36), font=font)
        out_jpg = QA_DIR / f"shard-{si + 1}.jpg"
        canvas.save(out_jpg, quality=88)
        print(f"QA SHEET OK: {out_jpg} ({out_jpg.stat().st_size // 1024} KB)", flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fields", help="CSV de field ids")
    ap.add_argument("--lang", default="both", choices=["pt", "en", "both"])
    ap.add_argument("--jobs", type=int, default=3)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--qa-sheets", action="store_true")
    args = ap.parse_args()

    fields = json.loads(SCRIPTS_V4.read_text(encoding="utf-8"))["fields"]
    fset = set(args.fields.split(",")) if args.fields else None
    langs = ["pt", "en"] if args.lang == "both" else [args.lang]

    tasks = []
    for f in fields:
        if fset and f["id"] not in fset:
            continue
        for lg in langs:
            if (SERIE / "source" / f"{f['id']}-{lg}/checked.ok").exists():
                tasks.append((f["id"], lg))

    print(f"Rendering {len(tasks)} checked projects with jobs={args.jobs}...", flush=True)
    ok_count = 0
    fails = []
    with ThreadPoolExecutor(max_workers=max(1, args.jobs)) as ex:
        futs = [ex.submit(render_one, fid, lg, args.force) for fid, lg in tasks]
        for fu in as_completed(futs):
            label, ok, msg = fu.result()
            if ok:
                ok_count += 1
                print(f"  RENDER OK {label} | {msg}", flush=True)
            else:
                fails.append((label, msg))
                print(f"  RENDER FAIL {label}: {msg}", file=sys.stderr, flush=True)
    print(f"RENDER_BATCH_V4 DONE: {ok_count}/{len(tasks)} OK, {len(fails)} FAIL", flush=True)

    if args.qa_sheets:
        build_qa_sheets()
    if fails:
        sys.exit(1)


if __name__ == "__main__":
    main()
