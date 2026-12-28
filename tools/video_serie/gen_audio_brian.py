#!/usr/bin/env python3
"""
gen_audio_brian.py — Gerador retomável das narrações oficiais v3 com a voz
Microsoft Neural en-US-BrianMultilingualNeural (via uvx edge-tts, custo zero).

- Gera 6 segmentos WAV individuais por (campo, idioma): 01-gancho.wav .. 06-fecho.wav.
- Normaliza para -16 LUFS / -1.5 dBTP, 44,1 kHz mono, aparando apenas silêncio externo.
- Retry automático (4 tentativas, backoff 2s/4s/8s) contra falhas transitórias de rede.
- Seguro para rodar em paralelo por --fields (cada worker escreve em pastas próprias).
- Pula (campo, idioma) já concluído (timings.json com voz Brian + 6 WAVs > 20 KB) salvo --force.
"""
import argparse
import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SERIE = Path.home() / 'Videos/kyc-aula/serie-v2'
AUDIO_ROOT = SERIE / 'audio'

VOICE = 'en-US-BrianMultilingualNeural'
VOICE_LABEL = 'Microsoft Neural (Brian Multilingual)'
RATE = '-2%'
MODEL = VOICE
BEAT_IDS = ['01-gancho', '02-virada', '03-mecanismo', '04-escala', '05-hoje', '06-fecho']
PADS = [0.45, 0.45, 0.45, 0.45, 0.45, 0.90]
MIN_DUR = 2.8
MAX_DUR = 22.0
MIN_WAV_BYTES = 20_000

TRIM_NORM_AF = (
    'silenceremove=start_periods=1:start_threshold=-48dB:start_duration=0.05,'
    'areverse,'
    'silenceremove=start_periods=1:start_threshold=-48dB:start_duration=0.05,'
    'areverse,'
    'loudnorm=I=-16:TP=-1.5:LRA=9,aresample=44100'
)


def probe_dur(path: Path) -> float:
    out = subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(path)],
        text=True,
    ).strip()
    return float(out)


def fmt_vtt_time(seconds: float) -> str:
    if seconds < 0:
        seconds = 0.0
    ms_total = int(round(seconds * 1000))
    h, rem = divmod(ms_total, 3600000)
    m, rem = divmod(rem, 60000)
    s, ms = divmod(rem, 1000)
    return f'{h:02d}:{m:02d}:{s:02d}.{ms:03d}'


def write_captions(segments: list[dict], out_path: Path):
    lines = ['WEBVTT', '']
    for seg in segments:
        start = seg['start']
        end = start + seg['vo_dur']
        lines.append(f'{fmt_vtt_time(start)} --> {fmt_vtt_time(end)}')
        lines.append(seg['text'])
        lines.append('')
    out_path.write_text('\n'.join(lines), encoding='utf-8')


def wav_is_valid(path: Path) -> bool:
    if not path.exists() or path.stat().st_size <= MIN_WAV_BYTES:
        return False
    try:
        d = probe_dur(path)
    except Exception:
        return False
    return MIN_DUR <= d <= MAX_DUR


def already_done(out_dir: Path) -> bool:
    timings_p = out_dir / 'timings.json'
    if not timings_p.exists():
        return False
    try:
        meta = json.loads(timings_p.read_text(encoding='utf-8'))
    except Exception:
        return False
    if meta.get('voice') != VOICE_LABEL:
        return False
    segs = meta.get('segments')
    if not isinstance(segs, list) or len(segs) != 6:
        return False
    return all(wav_is_valid(out_dir / f'{bid}.wav') for bid in BEAT_IDS)


def synthesize_mp3(text: str, mp3_path: Path):
    last_err = ''
    for attempt in range(1, 5):
        if mp3_path.exists():
            mp3_path.unlink()
        cmd = [
            'uvx', 'edge-tts',
            '--voice', VOICE,
            f'--rate={RATE}',
            '--text', text,
            '--write-media', str(mp3_path),
            '--no-progress',
        ]
        try:
            res = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        except subprocess.TimeoutExpired as ex:
            last_err = f'timeout: {ex}'
            res = None
        except FileNotFoundError as ex:
            raise RuntimeError('uvx não encontrado no PATH; instale uv/uvx antes de gerar áudio.') from ex
        if res is not None and res.returncode == 0 and mp3_path.exists() and mp3_path.stat().st_size > 1000:
            return
        if res is not None:
            detail = (res.stderr or res.stdout or '').strip().replace('\n', ' ')
            last_err = f'exit={res.returncode} {detail[:240]}'
        if attempt < 4:
            wait = 2 ** attempt  # 2s, 4s, 8s
            print(f'  [retry {attempt}/3] edge-tts falhou ({last_err}); aguardando {wait}s...', flush=True)
            time.sleep(wait)
    raise RuntimeError(f'edge-tts falhou após 4 tentativas: {last_err}')


def clean_temp_files(out_dir: Path, beat_id: str | None = None):
    patterns = ['*.mp3', '*.raw.wav']
    for pat in patterns:
        for p in out_dir.glob(pat):
            if beat_id is not None and not p.name.startswith(beat_id):
                continue
            p.unlink(missing_ok=True)


def generate_beat(out_dir: Path, beat_id: str, text: str, force: bool) -> float:
    final_wav = out_dir / f'{beat_id}.wav'
    if not force and wav_is_valid(final_wav):
        return probe_dur(final_wav)

    mp3_path = out_dir / f'{beat_id}.mp3'
    raw_wav = out_dir / f'{beat_id}.raw.wav'
    try:
        synthesize_mp3(text, mp3_path)
        res = subprocess.run(
            [
                'ffmpeg', '-y', '-v', 'error', '-i', str(mp3_path),
                '-af', TRIM_NORM_AF,
                '-ac', '1', '-ar', '44100',
                str(raw_wav),
            ],
            capture_output=True, text=True,
        )
        if res.returncode != 0 or not raw_wav.exists():
            raise RuntimeError(f'ffmpeg falhou em {beat_id}: {(res.stderr or "")[:300]}')
        vo_dur = probe_dur(raw_wav)
        if not (MIN_DUR <= vo_dur <= MAX_DUR):
            raise RuntimeError(
                f'duração fora da faixa de sanidade em {beat_id}: {vo_dur:.3f}s '
                f'(esperado {MIN_DUR:.1f}s..{MAX_DUR:.1f}s)'
            )
        raw_wav.replace(final_wav)
        vo_dur = probe_dur(final_wav)
        if not (MIN_DUR <= vo_dur <= MAX_DUR):
            raise RuntimeError(f'duração inválida após normalização em {beat_id}: {vo_dur:.3f}s')
        return vo_dur
    finally:
        mp3_path.unlink(missing_ok=True)
        raw_wav.unlink(missing_ok=True)


def process_field(field: dict, lang: str, force: bool):
    fid = field['id']
    out_dir = AUDIO_ROOT / f'{fid}-{lang}'
    out_dir.mkdir(parents=True, exist_ok=True)

    if not force and already_done(out_dir):
        print(f'SKIP {fid}-{lang} (já concluído com {VOICE_LABEL})', flush=True)
        return False

    # Se existe timings.json de outra voz (ex.: Alnilam antigo), não reaproveitar WAVs antigos.
    timings_p = out_dir / 'timings.json'
    wrong_voice = False
    if timings_p.exists():
        try:
            prev_meta = json.loads(timings_p.read_text(encoding='utf-8'))
            wrong_voice = prev_meta.get('voice') != VOICE_LABEL
        except Exception:
            wrong_voice = True
    beat_force = bool(force or wrong_voice)

    beats = field[lang]['beats']
    if len(beats) != 6:
        raise ValueError(f'{fid}.{lang} deve ter 6 beats (tem {len(beats)})')

    print(f'=== BRIAN {field["num"]:02d} {fid} [{lang.upper()}] ({VOICE}) ===', flush=True)
    durations = []
    for i, bid in enumerate(BEAT_IDS):
        d = generate_beat(out_dir, bid, beats[i], force=beat_force)
        durations.append(d)
        print(f'  {bid}: {d:.3f}s', flush=True)

    # Timeline cumulativa com pads editoriais (0.45s cenas 1-5, 0.90s cena 6)
    t = 0.0
    timed = []
    for i, bid in enumerate(BEAT_IDS):
        vo_dur = round(durations[i], 3)
        pad = PADS[i]
        dur = round(vo_dur + pad, 2)
        start = round(t, 2)
        item = {
            'id': bid,
            'text': beats[i],
            'file': str(out_dir / f'{bid}.wav'),
            'vo_dur': vo_dur,
            'voice_duration': vo_dur,
            'start': start,
            'dur': dur,
            'duration': dur,
            'pad': pad,
        }
        timed.append(item)
        t = round(t + dur, 2)

    meta = {
        'fieldId': fid,
        'num': field['num'],
        'lang': lang,
        'voice': VOICE_LABEL,
        'model': MODEL,
        'rate': RATE,
        'total': round(t, 2),
        'pads': PADS,
        'segments': timed,
    }
    timings_tmp = out_dir / 'timings.json.tmp'
    timings_tmp.write_text(json.dumps(meta, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    timings_tmp.replace(out_dir / 'timings.json')
    write_captions(timed, out_dir / 'captions.vtt')
    clean_temp_files(out_dir)
    print(f'  DONE {fid}-{lang}: {meta["total"]}s', flush=True)
    return True


def main():
    ap = argparse.ArgumentParser(description='Gera áudios oficiais Brian Multilingual (PT/EN).')
    ap.add_argument('--fields', help='CSV de field ids (ex.: c18,computacao-quantica)')
    ap.add_argument('--lang', default='both', choices=['pt', 'en', 'both'])
    ap.add_argument('--force', action='store_true', help='Regera mesmo se já concluído')
    args = ap.parse_args()

    data = json.loads((ROOT / 'data/video-scripts-v2.json').read_text(encoding='utf-8'))['fields']
    fset = set(args.fields.split(',')) if args.fields else None
    langs = ['pt', 'en'] if args.lang == 'both' else [args.lang]

    known = {f['id'] for f in data}
    if fset:
        missing = sorted(fset - known)
        if missing:
            raise SystemExit(f'Campos desconhecidos em --fields: {", ".join(missing)}')

    produced = 0
    errors = []
    for field in data:
        if fset and field['id'] not in fset:
            continue
        for lang in langs:
            try:
                if process_field(field, lang, force=args.force):
                    produced += 1
            except Exception as ex:
                errors.append((field['id'], lang, str(ex)))
                print(f'ERROR {field["id"]}-{lang}: {ex}', file=sys.stderr, flush=True)

    print(f'GEN_AUDIO_BRIAN FINISHED: {produced} narrações novas concluídas nesta rodada.', flush=True)
    if errors:
        print('FALHAS:', file=sys.stderr)
        for fid, lang, err in errors:
            print(f'  - {fid}-{lang}: {err}', file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
