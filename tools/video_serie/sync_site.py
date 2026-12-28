#!/usr/bin/env python3
"""
sync_site.py — Atualiza src/lib/fieldVideos.ts com todos os vídeos documentais v2
já renderizados em ~/Videos/kyc-aula/serie-v2/out/ (PT e EN), mantendo v1 intacto
nos campos ainda pendentes.
"""
import json, re, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SERIE = Path.home() / 'Videos/kyc-aula/serie-v2'
OUT_DIR = SERIE / 'out'
STATIC_VID = ROOT / 'static/videos/campos'
FV_PATH = ROOT / 'src/lib/fieldVideos.ts'

CHAPTER_META = [
    ('hook', 'Abertura histórica', 'Historical opening'),
    ('promise', 'A virada', 'The breakthrough'),
    ('mechanism', 'Por dentro', 'Under the hood'),
    ('scale', 'Engenharia e escala', 'Scale & craft'),
    ('ai', 'Em 2026', 'In 2026'),
    ('close', 'Por onde começar', 'Where to start'),
]

DEFAULT_VOICE_CREDIT = 'Microsoft Neural (Brian Multilingual)'

def voice_credit_from_timings(tim: dict) -> str:
    v = str(tim.get('voice') or '').strip()
    return v or DEFAULT_VOICE_CREDIT

def build_archive_credit(f: dict, footage_meta: dict) -> str:
    sources_by_id = {s['id']: s for s in footage_meta.get('sources', [])}
    clip_to_src = footage_meta.get('clips', {})
    parts = []
    # Todos os 5 clipes usados no campo (garante atribuição CC BY / CC BY-SA real)
    for cid in f.get('clips', []):
        sid = clip_to_src.get(cid)
        src = sources_by_id.get(sid) if sid else None
        if src:
            c = (src.get('credit') or '').strip()
            if c and c not in parts:
                parts.append(c)
    # Todas as 4 fotos usadas (fieldCover + photos[:3])
    fc = (f.get('fieldCredit') or '').strip()
    if fc and fc not in parts:
        parts.append(fc)
    for ph in f.get('photos', [])[:3]:
        c = (ph.get('credit') or '').strip()
        if c and c not in parts:
            parts.append(c)
    return ' · '.join(parts)

def mirror_file(src: Path, dst_dir: Path):
    if not src.exists():
        return
    dst_dir.mkdir(parents=True, exist_ok=True)
    dst = dst_dir / src.name
    if not dst.exists() or dst.stat().st_size != src.stat().st_size:
        shutil.copy2(src, dst)

raw = FV_PATH.read_text()
m = re.search(r'export const FIELD_VIDEOS:\s*Record<string,\s*FieldVideo>\s*=\s*(\{[\s\S]*\});\s*$', raw)
assert m, 'Não encontrei bloco FIELD_VIDEOS em fieldVideos.ts'
header = raw[:m.start()]
catalog = json.loads(m.group(1))
scripts = {f['id']: f for f in json.loads((ROOT / 'data/video-scripts-v2.json').read_text())['fields']}
footage_meta = json.loads((ROOT / 'data/footage-v2.json').read_text())

updated = 0
for fid, f in scripts.items():
    mp4_pt = OUT_DIR / f'{fid}.mp4'
    vtt_pt = OUT_DIR / f'{fid}.vtt'
    mp4_en = OUT_DIR / f'{fid}.en.mp4'
    vtt_en = OUT_DIR / f'{fid}.en.vtt'
    tim_pt = SERIE / 'audio' / f'{fid}-pt/timings.json'
    tim_en = SERIE / 'audio' / f'{fid}-en/timings.json'
    has_pt = mp4_pt.exists() and tim_pt.exists()
    has_en = mp4_en.exists() and tim_en.exists()
    if not has_pt and not has_en:
        continue

    entry = catalog.get(fid, {})
    archive_credit = build_archive_credit(f, footage_meta)

    if has_pt:
        mirror_file(mp4_pt, STATIC_VID)
        mirror_file(vtt_pt, STATIC_VID)
        tpt = json.loads(tim_pt.read_text())
        entry['src'] = f'/videos/campos/{fid}.mp4'
        entry['captions'] = f'/videos/campos/{fid}.vtt'
        entry['duration'] = tpt['total']
        entry['chapters'] = [
            {'key': CHAPTER_META[i][0], 'start': seg['start'], 'pt': CHAPTER_META[i][1], 'en': CHAPTER_META[i][2]}
            for i, seg in enumerate(tpt['segments'])
        ]
        entry['transcript'] = '\n\n'.join(f['pt']['beats'])
        entry['voiceCredit'] = voice_credit_from_timings(tpt)
        entry['archiveCredit'] = archive_credit
        entry.pop('needsAudioSync', None)
        entry.pop('audioSyncNote', None)
        updated += 1

    if has_en:
        mirror_file(mp4_en, STATIC_VID)
        mirror_file(vtt_en, STATIC_VID)
        ten = json.loads(tim_en.read_text())
        entry['srcEn'] = f'/videos/campos/{fid}.en.mp4'
        entry['captionsEn'] = f'/videos/campos/{fid}.en.vtt'
        entry['durationEn'] = ten['total']
        entry['chaptersEn'] = [
            {'key': CHAPTER_META[i][0], 'start': seg['start'], 'pt': CHAPTER_META[i][1], 'en': CHAPTER_META[i][2]}
            for i, seg in enumerate(ten['segments'])
        ]
        entry['transcriptEn'] = '\n\n'.join(f['en']['beats'])
        entry['voiceCredit'] = voice_credit_from_timings(ten)
        entry['archiveCredit'] = archive_credit
        updated += 1

    catalog[fid] = entry

FV_PATH.write_text(header + 'export const FIELD_VIDEOS: Record<string, FieldVideo> = ' + json.dumps(catalog, indent=2, ensure_ascii=False) + ';\n')
print(f'SYNC_SITE OK: {updated} trilhas v2 sincronizadas em src/lib/fieldVideos.ts')
