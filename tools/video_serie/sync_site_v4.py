#!/usr/bin/env python3
"""
sync_site_v4.py — Atualiza src/lib/fieldVideos.ts com todas as trilhas documentais v4
já renderizadas em ~/Videos/kyc-aula/serie-v4/out/ (PT e EN), mantendo intacta qualquer
trilha ainda pendente de cota TTS para que fieldVideos.test.ts siga 100% verde.
"""
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SERIE = Path.home() / "Videos/kyc-aula/serie-v4"
OUT_DIR = SERIE / "out"
STATIC_VID = ROOT / "static/videos/campos"
FV_PATH = ROOT / "src/lib/fieldVideos.ts"

AI_FIELDS = {"c13", "c18"}
VOICE_CREDIT = "Google Gemini TTS (Alnilam)"


def chapter_meta(fid: str):
    s5_pt = "Na era da IA" if fid in AI_FIELDS else "Hoje na prática"
    s5_en = "In the AI era" if fid in AI_FIELDS else "Today in practice"
    return [
        ("hook", "Abertura", "Opening"),
        ("promise", "A virada", "The breakthrough"),
        ("mechanism", "Por dentro", "Under the hood"),
        ("scale", "Escala e engenharia", "Scale & craft"),
        ("ai", s5_pt, s5_en),
        ("close", "Por onde começar", "Where to start"),
    ]


def build_archive_credit(fid: str, footage: dict) -> str:
    src_map = {s["id"]: s for s in footage["sources"]}
    clips_map = footage["clips"]
    parts = []
    for cid in footage["fieldClips"][fid]:
        spec = clips_map.get(cid)
        src = src_map.get(spec["source"]) if spec else None
        if src:
            c = (src.get("credit") or "").strip()
            if c and c not in parts:
                parts.append(c)
    fph = footage.get("fieldPhotos", {}).get(fid, {})
    fc = (fph.get("fieldCredit") or "").strip()
    if fc and fc not in parts:
        parts.append(fc)
    for ph in fph.get("photos", [])[:3]:
        c = (ph.get("credit") or "").strip()
        if c and c not in parts:
            parts.append(c)
    return " · ".join(parts)


def mirror_file(src: Path, dst_dir: Path):
    if not src.exists():
        return
    dst_dir.mkdir(parents=True, exist_ok=True)
    dst = dst_dir / src.name
    if not dst.exists() or dst.stat().st_size != src.stat().st_size:
        shutil.copy2(src, dst)


def main():
    raw = FV_PATH.read_text(encoding="utf-8")
    m = re.search(r"export const FIELD_VIDEOS:\s*Record<string,\s*FieldVideo>\s*=\s*(\{[\s\S]*\});\s*$", raw)
    assert m, "Bloco FIELD_VIDEOS não encontrado em fieldVideos.ts"
    header = raw[: m.start()]
    catalog = json.loads(m.group(1))
    scripts = {f["id"]: f for f in json.loads((ROOT / "data/video-scripts-v4.json").read_text(encoding="utf-8"))["fields"]}
    footage = json.loads((ROOT / "data/footage-v4.json").read_text(encoding="utf-8"))

    updated = 0
    for fid, f in scripts.items():
        mp4_pt = OUT_DIR / f"{fid}.mp4"
        vtt_pt = OUT_DIR / f"{fid}.vtt"
        mp4_en = OUT_DIR / f"{fid}.en.mp4"
        vtt_en = OUT_DIR / f"{fid}.en.vtt"
        tim_pt = SERIE / "audio" / f"{fid}-pt/timings.json"
        tim_en = SERIE / "audio" / f"{fid}-en/timings.json"
        has_pt = mp4_pt.exists() and tim_pt.exists()
        has_en = mp4_en.exists() and tim_en.exists()
        if not has_pt and not has_en:
            continue

        entry = catalog.get(fid, {})
        meta = chapter_meta(fid)
        archive_credit = build_archive_credit(fid, footage)

        if has_pt:
            mirror_file(mp4_pt, STATIC_VID)
            mirror_file(vtt_pt, STATIC_VID)
            tpt = json.loads(tim_pt.read_text(encoding="utf-8"))
            entry["src"] = f"/videos/campos/{fid}.mp4"
            entry["captions"] = f"/videos/campos/{fid}.vtt"
            entry["duration"] = tpt["total"]
            entry["chapters"] = [
                {"key": meta[i][0], "start": seg["start"], "pt": meta[i][1], "en": meta[i][2]}
                for i, seg in enumerate(tpt["segments"])
            ]
            entry["transcript"] = "\n\n".join(sc["narration"] for sc in f["pt"]["scenes"])
            entry["voiceCredit"] = VOICE_CREDIT
            entry["archiveCredit"] = archive_credit
            entry.pop("needsAudioSync", None)
            entry.pop("audioSyncNote", None)
            updated += 1

        if has_en:
            mirror_file(mp4_en, STATIC_VID)
            mirror_file(vtt_en, STATIC_VID)
            ten = json.loads(tim_en.read_text(encoding="utf-8"))
            entry["srcEn"] = f"/videos/campos/{fid}.en.mp4"
            entry["captionsEn"] = f"/videos/campos/{fid}.en.vtt"
            entry["durationEn"] = ten["total"]
            entry["chaptersEn"] = [
                {"key": meta[i][0], "start": seg["start"], "pt": meta[i][1], "en": meta[i][2]}
                for i, seg in enumerate(ten["segments"])
            ]
            entry["transcriptEn"] = "\n\n".join(sc["narration"] for sc in f["en"]["scenes"])
            entry["voiceCredit"] = VOICE_CREDIT
            entry["archiveCredit"] = archive_credit
            updated += 1

        catalog[fid] = entry

    FV_PATH.write_text(
        header + "export const FIELD_VIDEOS: Record<string, FieldVideo> = " + json.dumps(catalog, indent=2, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    print(f"SYNC_SITE_V4 OK: {updated} trilhas v4 sincronizadas em src/lib/fieldVideos.ts")


if __name__ == "__main__":
    main()
