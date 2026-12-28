#!/usr/bin/env python3
"""
sync_site.py — Atualiza src/lib/fieldVideos.ts com todos os vídeos documentais v2
já renderizados em ~/Videos/kyc-aula/serie-v2/out/ (PT e EN), mantendo v1 intacto
nos campos ainda pendentes.
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SERIE = Path.home() / 'Videos/kyc-aula/serie-v2'
OUT_DIR = SERIE / 'out'
FV_PATH = ROOT / 'src/lib/fieldVideos.ts'

CHAPTER_META = [
    ('hook', 'Abertura histórica', 'Historical opening'),
    ('promise', 'A virada', 'The breakthrough'),
    ('mechanism', 'Por dentro', 'Under the hood'),
    ('scale', 'Engenharia e escala', 'Scale & craft'),
    ('ai', 'Em 2026', 'In 2026'),
    ('close', 'Por onde começar', 'Where to start'),
]

raw = FV_PATH.read_text()
m = re.search(r'export const FIELD_VIDEOS:\s*Record<string,\s*FieldVideo>\s*=\s*(\{[\s\S]*\});\s*$', raw)
assert m, 'Não encontrei bloco FIELD_VIDEOS em fieldVideos.ts'
header = raw[:m.start()]
catalog = json.loads(m.group(1))
scripts = {f['id']: f for f in json.loads((ROOT / 'data/video-scripts-v2.json').read_text())['fields']}

updated = 0
for fid, f in scripts.items():
    mp4_pt = OUT_DIR / f'{fid}.mp4'
    mp4_en = OUT_DIR / f'{fid}.en.mp4'
    tim_pt = SERIE / 'audio' / f'{fid}-pt/timings.json'
    tim_en = SERIE / 'audio' / f'{fid}-en/timings.json'
    if not mp4_pt.exists() and not mp4_en.exists():
        continue

    entry = catalog.get(fid, {})
    if mp4_pt.exists() and tim_pt.exists():
        tpt = json.loads(tim_pt.read_text())
        entry['src'] = f'/videos/campos/{fid}.mp4'
        entry['captions'] = f'/videos/campos/{fid}.vtt'
        entry['duration'] = tpt['total']
        entry['chapters'] = [
            {'key': CHAPTER_META[i][0], 'start': seg['start'], 'pt': CHAPTER_META[i][1], 'en': CHAPTER_META[i][2]}
            for i, seg in enumerate(tpt['segments'])
        ]
        entry['transcript'] = '\n\n'.join(f['pt']['beats'])
        entry['transcriptEn'] = '\n\n'.join(f['en']['beats'])
        entry['voiceCredit'] = 'Gemini (Alnilam)'
        entry['archiveCredit'] = 'NASA · Internet Archive · Wikimedia Commons (PD/CC)'
        entry.pop('needsAudioSync', None)
        entry.pop('audioSyncNote', None)
        updated += 1

    if mp4_en.exists() and tim_en.exists():
        ten = json.loads(tim_en.read_text())
        entry['srcEn'] = f'/videos/campos/{fid}.en.mp4'
        entry['captionsEn'] = f'/videos/campos/{fid}.en.vtt'
        entry['durationEn'] = ten['total']
        entry['chaptersEn'] = [
            {'key': CHAPTER_META[i][0], 'start': seg['start'], 'pt': CHAPTER_META[i][1], 'en': CHAPTER_META[i][2]}
            for i, seg in enumerate(ten['segments'])
        ]
        entry['voiceCredit'] = 'Gemini (Alnilam)'
        entry['archiveCredit'] = 'NASA · Internet Archive · Wikimedia Commons (PD/CC)'
        updated += 1

    catalog[fid] = entry

FV_PATH.write_text(header + 'export const FIELD_VIDEOS: Record<string, FieldVideo> = ' + json.dumps(catalog, indent=2, ensure_ascii=False) + ';\n')
print(f'SYNC_SITE OK: {updated} trilhas v2 sincronizadas em src/lib/fieldVideos.ts')
