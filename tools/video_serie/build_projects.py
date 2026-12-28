#!/usr/bin/env python3
"""
build_projects.py — Monta projetos HyperFrames no Estilo A (Arquivo Vivo — Museu & Cinema)
para todo (campo, idioma) que já tiver narração Alnilam pronta em serie-v2/audio/.
Aplica media-treatment (grão/vinheta fílmica, zero filtro CSS) e roda hyperframes check --json.
"""
import argparse, html, json, os, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SERIE = Path.home() / 'Videos/kyc-aula/serie-v2'
SHARED_FONTS = Path.home() / 'Videos/kyc-aula/campos/shared-fonts'
OLD_AUDIO = Path.home() / 'Videos/kyc-aula/campos/source/contar-e-calcular/assets/audio'
SKILLS = Path(os.environ.get('SKILLS_DIR', '/home/felosthink/.config/orca/agy-sessions/8f362711289481ef9883e1cac270682d/skills'))
HF_CLI = str(SKILLS / 'hyperframes/scripts/plugin-cli.mjs')

FONT_CSS = (SHARED_FONTS / 'fonts.css').read_text().replace('../shared-fonts/', 'assets/fonts/')
GRADE_ARCH = '{"preset":"vintage-wash","intensity":0.32,"details":{"vignette":0.14,"grain":0.10,"grainSize":0.20,"grainRoughness":0.6}}'
GRADE_MOD = '{"details":{"vignette":0.11,"grain":0.06,"grainSize":0.18,"grainRoughness":0.55}}'

REQ_LANG_KEYS = ('k1', 't1', 'k2', 't2', 'thesis', 'k4', 't4', 'k5', 't5', 'pins', 'beats', 'diag')
REQ_DIAG_KEYS = ('kicker', 'title', 'leftTitle', 'leftRows', 'bus', 'rightTitle', 'u1Title', 'u1Sub', 'u1Code', 'u2Title', 'u2Sub', 'u2Val', 'reg', 'regOut', 'phases')

# Larguras internas úteis (px) e parâmetros de fonte dos campos SVG de scene-03 (#box-reg alargado para 874px)
SVG_BOXES = {
    'leftTitle': (404, 28, 21, 0.60),
    'leftRows':  (368, 28, 21, 0.60),
    'bus':       (245, 28, 20, 0.60),
    'rightTitle':(874, 28, 21, 0.60),
    'u1Title':   (374, 30, 21, 0.56),
    'u1Sub':     (374, 28, 21, 0.60),
    'u1Code':    (374, 28, 21, 0.60),
    'u2Title':   (304, 30, 21, 0.56),
    'u2Sub':     (304, 28, 21, 0.60),
    'u2Val':     (304, 30, 21, 0.60),
    'reg':       (818, 28, 21, 0.60),
    'regOut':    (818, 28, 21, 0.60),
}

def esc(s: str) -> str:
    return html.escape(s, quote=True)

def fit_font(text: str, max_px: int, base_fs: int = 28, min_fs: int = 21, ratio: float = 0.60) -> int:
    if not text:
        return base_fs
    est = len(text) * base_fs * ratio
    if est <= max_px:
        return base_fs
    fitted = int(max_px / (len(text) * ratio))
    return max(min_fs, min(base_fs, fitted))

def probe_dur(p: Path) -> float:
    out = subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]
    ).decode().strip()
    return float(out)

def probe_dims(p: Path) -> tuple[int, int]:
    out = subprocess.check_output(
        ['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', str(p)]
    ).decode().strip()
    w, h = out.split(',')
    return int(w), int(h)

def is_extreme_photo(p: Path) -> bool:
    w, h = probe_dims(p)
    if h == 0:
        return True
    ratio = w / h
    return ratio < 0.85 or ratio > 2.25 or w < 640

def validate_field_script(field: dict, lang: str):
    fid = field['id']
    L = field.get(lang)
    if not isinstance(L, dict):
        raise ValueError(f'Schema inválido: {fid}.{lang} ausente')
    for k in REQ_LANG_KEYS:
        if k not in L or not L[k]:
            raise ValueError(f'Schema inválido: {fid}.{lang}.{k} ausente ou vazio')
    if len(L['beats']) != 6:
        raise ValueError(f'Schema inválido: {fid}.{lang}.beats deve ter 6 itens')
    if len(L['pins']) != 3:
        raise ValueError(f'Schema inválido: {fid}.{lang}.pins deve ter 3 itens')
    diag = L['diag']
    for k in REQ_DIAG_KEYS:
        if k not in diag or not diag[k]:
            raise ValueError(f'Schema inválido: {fid}.{lang}.diag.{k} ausente ou vazio')
    if len(diag['leftRows']) != 4:
        raise ValueError(f'Schema inválido: {fid}.{lang}.diag.leftRows deve ter 4 itens')
    if len(diag['phases']) != 3:
        raise ValueError(f'Schema inválido: {fid}.{lang}.diag.phases deve ter 3 itens')
    # Checa overflow SVG mesmo no tamanho mínimo permitido
    for k, (max_px, base_fs, min_fs, ratio) in SVG_BOXES.items():
        vals = diag['leftRows'] if k == 'leftRows' else [diag[k]]
        for v in vals:
            fs = fit_font(v, max_px, base_fs, min_fs, ratio)
            est = len(v) * fs * ratio
            if est > max_px + 2:
                raise ValueError(f'SVG overflow em {fid}.{lang}.diag.{k}: "{v}" ({est:.0f}px > {max_px}px mesmo em {fs}px)')

def build_credits_line(field: dict, chosen_clip_stems: list[str], footage_meta: dict) -> str:
    sources_by_id = {s['id']: s for s in footage_meta.get('sources', [])}
    clip_to_src = footage_meta.get('clips', {})
    parts = []
    # 1. Créditos de TODOS os 5 clipes usados (exigência legal CC BY / CC BY-SA)
    for stem in chosen_clip_stems:
        sid = clip_to_src.get(stem)
        src = sources_by_id.get(sid) if sid else None
        if src:
            c = (src.get('credit') or '').strip()
            if c and c not in parts:
                parts.append(c)
    # 2. Créditos de TODAS as 4 fotos usadas (photo-0 = fieldCover, photo-1..3 = field['photos'][:3])
    fc = (field.get('fieldCredit') or '').strip()
    if fc and fc not in parts:
        parts.append(fc)
    for ph in field.get('photos', [])[:3]:
        c = (ph.get('credit') or '').strip()
        if c and c not in parts:
            parts.append(c)
    return ' · '.join(parts)

def build_one(field: dict, lang: str, footage_meta: dict, skip_check: bool = False):
    fid = field['id']
    aud_dir = SERIE / 'audio' / f'{fid}-{lang}'
    timings_p = aud_dir / 'timings.json'
    if not timings_p.exists():
        return False

    validate_field_script(field, lang)

    timings = json.loads(timings_p.read_text())
    segs = timings['segments']
    total = timings['total']
    b0, b1, b2, b3, b4, b5 = segs
    L = field[lang]
    diag = L['diag']

    proj = SERIE / 'source' / f'{fid}-{lang}'
    for sub in ('assets/video', 'assets/img', 'assets/audio', 'assets/fonts', 'compositions'):
        (proj / sub).mkdir(parents=True, exist_ok=True)

    # Fontes locais
    for wf in SHARED_FONTS.glob('*.woff2'):
        if not (proj / 'assets/fonts' / wf.name).exists():
            shutil.copy2(wf, proj / 'assets/fonts' / wf.name)

    # Áudio (trilha + sfx + 6 narrações Alnilam)
    for af in ('bed.mp3', 'tick.mp3', 'whoosh.mp3'):
        shutil.copy2(OLD_AUDIO / af, proj / 'assets/audio' / af)
    for s in segs:
        shutil.copy2(s['file'], proj / 'assets/audio' / f"{s['id']}.wav")

    # Clipes de vídeo reais (com fallback seguro se algum clipe opcional ainda não foi baixado)
    clips_dir = SERIE / 'footage/clips'
    fallbacks = ['clip-univac-room', 'clip-univac-tape', 'clip-apollo-mcc', 'clip-nasa-aisle', 'clip-nasa-blades']
    chosen_clips = []
    chosen_stems = []
    clip_durs = []
    for idx, cid in enumerate(field['clips']):
        p = clips_dir / f'{cid}.mp4'
        if not p.exists():
            fb = fallbacks[idx % len(fallbacks)]
            print(f'  [WARN] {fid}-{lang}: clipe ausente {cid}.mp4; usando fallback {fb}.mp4', file=sys.stderr)
            p = clips_dir / f'{fb}.mp4'
        shutil.copy2(p, proj / 'assets/video' / p.name)
        chosen_clips.append(p.name)
        chosen_stems.append(p.stem)
        clip_durs.append(probe_dur(p))
    v1, v2, v4, v5a, v5b = chosen_clips
    dv1, dv2, dv4, dv5a, dv5b = clip_durs

    # Fotos históricas reais do campo (photo-0..photo-4)
    img_src_dir = SERIE / 'footage/img' / fid
    avail_imgs = sorted(img_src_dir.glob('photo-*.jpg'))
    if not avail_imgs:
        raise RuntimeError(f'Sem fotos locais para {fid}; rode fetch_footage.py primeiro')
    img_names = []
    img_extreme = {}
    for im in avail_imgs:
        dst_im = proj / 'assets/img' / im.name
        shutil.copy2(im, dst_im)
        img_names.append(im.name)
        img_extreme[im.name] = is_extreme_photo(dst_im)
    def pick_img(i): return img_names[i % len(img_names)]
    img1, img2, img3, img4 = pick_img(0), pick_img(1), pick_img(2), pick_img(3)

    img1_cls = 'framed' if img_extreme.get(img1) else ''
    img2_cls = 'framed' if img_extreme.get(img2) else ''
    img4_cls = 'framed' if img_extreme.get(img4) else ''

    # Créditos reais completos: todos os 5 clipes (incluindo CC BY / CC BY-SA) + todas as 4 fotos usadas
    cred_line = build_credits_line(field, chosen_stems, footage_meta)
    voice_lbl = 'Narração: Gemini (Alnilam)' if lang == 'pt' else 'Narration: Gemini (Alnilam)'
    field_kicker = f"KNOW YOUR CS · {'CAMPO' if lang == 'pt' else 'FIELD'} {field['num']:02d}"
    field_title = field['namePt'] if lang == 'pt' else field['nameEn']
    next_lbl = f"Comece por: {field['firstBlockPt']} →" if lang == 'pt' else f"Start with: {field['firstBlockEn']} →"

    (proj / 'hyperframes.json').write_text(json.dumps({
        'name': proj.name, 'width': 1920, 'height': 1080, 'fps': 30, 'duration': total
    }, indent=2))
    (proj / 'package.json').write_text(json.dumps({'name': proj.name, 'private': True, 'type': 'module'}, indent=2))

    # Timestamps proporcionais dentro da cena 3 (mecanismo) para as 3 fases na fala
    d2 = b2['dur']
    t_ph1 = round(b2['vo_dur'] * 0.34, 2)
    t_ph2 = round(b2['vo_dur'] * 0.60, 2)
    t_ph3 = round(b2['vo_dur'] * 0.80, 2)

    # index.html raiz
    (proj / 'index.html').write_text(f"""<!doctype html>
<html lang="{'pt-BR' if lang == 'pt' else 'en'}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ width: 1920px; height: 1080px; overflow: hidden; background: #11100f; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="1920" data-height="1080" style="position: relative">
      <div id="scene-01" data-composition-id="scene-01" data-composition-src="compositions/scene-01.html" data-start="{b0['start']}" data-duration="{b0['dur']}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="scene-02" data-composition-id="scene-02" data-composition-src="compositions/scene-02.html" data-start="{b1['start']}" data-duration="{b1['dur']}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="scene-03" data-composition-id="scene-03" data-composition-src="compositions/scene-03.html" data-start="{b2['start']}" data-duration="{b2['dur']}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="scene-04" data-composition-id="scene-04" data-composition-src="compositions/scene-04.html" data-start="{b3['start']}" data-duration="{b3['dur']}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="scene-05" data-composition-id="scene-05" data-composition-src="compositions/scene-05.html" data-start="{b4['start']}" data-duration="{b4['dur']}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="scene-06" data-composition-id="scene-06" data-composition-src="compositions/scene-06.html" data-start="{b5['start']}" data-duration="{b5['dur']}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="prog-track" style="position:absolute;left:0;right:0;bottom:0;height:4px;z-index:80;background:rgba(250,246,238,0.14)"></div>
      <div id="prog-fill" class="clip" data-start="0" data-duration="{total}" data-track-index="9" style="position:absolute;left:0;right:0;bottom:0;height:4px;z-index:81;background:#d97706;transform-origin:left center"></div>
      <audio id="bed" data-start="0" data-duration="{total}" data-track-index="0" data-volume="0.13" src="assets/audio/bed.mp3"></audio>
      <audio id="vo-1" data-start="{b0['start']}" data-duration="{b0['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b0['id']}.wav"></audio>
      <audio id="vo-2" data-start="{b1['start']}" data-duration="{b1['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b1['id']}.wav"></audio>
      <audio id="vo-3" data-start="{b2['start']}" data-duration="{b2['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b2['id']}.wav"></audio>
      <audio id="vo-4" data-start="{b3['start']}" data-duration="{b3['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b3['id']}.wav"></audio>
      <audio id="vo-5" data-start="{b4['start']}" data-duration="{b4['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b4['id']}.wav"></audio>
      <audio id="vo-6" data-start="{b5['start']}" data-duration="{b5['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b5['id']}.wav"></audio>
      <audio id="sfx-t1" data-start="{round(b2['start']+t_ph1,2)}" data-duration="0.09" data-track-index="2" data-volume="0.18" src="assets/audio/tick.mp3"></audio>
      <audio id="sfx-t2" data-start="{round(b2['start']+t_ph2,2)}" data-duration="0.09" data-track-index="2" data-volume="0.18" src="assets/audio/tick.mp3"></audio>
      <audio id="sfx-t3" data-start="{round(b2['start']+t_ph3,2)}" data-duration="0.09" data-track-index="2" data-volume="0.18" src="assets/audio/tick.mp3"></audio>
      <audio id="sfx-end" data-start="{b5['start']}" data-duration="0.65" data-track-index="3" data-volume="0.16" src="assets/audio/whoosh.mp3"></audio>
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      const tl = gsap.timeline({{ paused: true }});
      tl.fromTo("#prog-fill", {{ scaleX: 0 }}, {{ scaleX: 1, duration: {total}, ease: "none" }}, 0);
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
""")

    # Scene 01: Foto histórica real -> corte no meio para vídeo real de arquivo (nunca excede duração do clipe)
    d0 = b0['dur']
    cut0 = round(min(d0 - 1.5, max(d0 * 0.48, d0 - dv1 + 0.15)), 2)
    (proj / 'compositions/scene-01.html').write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#11100f; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#faf6ee; }}
    .full {{ position:absolute; inset:0; width:1920px; height:1080px; overflow:hidden; }}
    .full img, video.full {{ width:100%; height:100%; object-fit:cover; display:block; }}
    .full img.framed {{ object-fit:contain; padding:56px 96px 140px; background:#141210; }}
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.28) 0%, rgba(17,16,15,0.06) 45%, rgba(17,16,15,0.84) 100%); z-index:10; }}
    #lt {{ position:absolute; left:108px; bottom:94px; z-index:20; max-width:1360px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.16em; color:#fbbf24; text-transform:uppercase; }}
    #lt-rule {{ margin:14px 0 16px; width:180px; height:4px; background:#d97706; transform-origin:left center; }}
    #lt-title {{ font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:74px; line-height:1.04; letter-spacing:-0.01em; color:#faf6ee; }}
  </style>
  <div id="root" data-composition-id="scene-01" data-width="1920" data-height="1080">
    <div id="hero-wrap" class="full clip" data-start="0" data-duration="{round(cut0+0.08,2)}" data-track-index="1" style="z-index:1">
      <img id="hero-img" class="{img1_cls}" src="assets/img/{img1}" alt="{esc(field_title)}" />
    </div>
    <video id="arch-v1" class="full clip" muted src="assets/video/{v1}" data-start="{cut0}" data-hf-media-start-basis="local" data-duration="{round(d0-cut0,2)}" data-media-start="0" data-track-index="2" style="z-index:2"></video>
    <div id="scrim"></div>
    <div id="lt" class="clip" data-start="0" data-duration="{d0}" data-track-index="3">
      <p id="lt-meta">{esc(L['k1'])}</p>
      <div id="lt-rule"></div>
      <h1 id="lt-title">{esc(L['t1'])}</h1>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#hero-img", {{ scale: 1.03, x: 0 }}, {{ scale: 1.11, x: -24, duration: {round(cut0+0.08,2)}, ease: "none" }}, 0)
      .fromTo("#lt-rule", {{ scaleX: 0.25 }}, {{ scaleX: 1, duration: 0.75, ease: "power3.out" }}, 0)
      .fromTo("#lt-title", {{ y: 14 }}, {{ y: 0, duration: 0.65, ease: "power3.out" }}, 0);
    window.__timelines["scene-01"] = tl;
  </script>
</template>
""")

    # Scene 02: Vídeo real de arquivo -> wipe horizontal revelando 2ª foto histórica + tese
    d1 = b1['dur']
    wipe1 = round(max(1.8, min(d1 * 0.46, dv2 - 0.90)), 2)
    (proj / 'compositions/scene-02.html').write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#11100f; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#faf6ee; }}
    .full {{ position:absolute; inset:0; width:1920px; height:1080px; overflow:hidden; }}
    .full img, video.full {{ width:100%; height:100%; object-fit:cover; display:block; }}
    .full img.framed {{ object-fit:contain; padding:56px 96px 140px; background:#141210; }}
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.22) 0%, rgba(17,16,15,0.12) 48%, rgba(17,16,15,0.86) 100%); z-index:10; }}
    #wipe-mask {{ position:absolute; inset:0; z-index:3; overflow:hidden; }}
    #lt {{ position:absolute; left:108px; bottom:94px; z-index:20; max-width:1380px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.16em; color:#fbbf24; text-transform:uppercase; }}
    #lt-title {{ margin-top:12px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:78px; line-height:1.03; color:#faf6ee; }}
    #thesis {{ position:absolute; right:108px; top:96px; z-index:20; padding:22px 32px; background:rgba(17,16,15,0.84); border-left:5px solid #d97706; }}
    #thesis p {{ font-family:"IBM Plex Mono",monospace; font-size:30px; letter-spacing:0.08em; color:#faf6ee; }}
  </style>
  <div id="root" data-composition-id="scene-02" data-width="1920" data-height="1080">
    <video id="arch-v2" class="full clip" muted src="assets/video/{v2}" data-start="0" data-duration="{round(min(d1, wipe1+0.85),2)}" data-media-start="0" data-track-index="1" style="z-index:1"></video>
    <div id="wipe-mask" class="clip" data-start="{wipe1}" data-duration="{round(d1-wipe1,2)}" data-track-index="2">
      <div class="full"><img id="photo-2" class="{img2_cls}" src="assets/img/{img2}" alt="" /></div>
    </div>
    <div id="scrim"></div>
    <div id="thesis" class="clip" data-start="{round(wipe1+0.15,2)}" data-duration="{round(d1-wipe1-0.15,2)}" data-track-index="3">
      <p>{esc(L['thesis'])}</p>
    </div>
    <div id="lt" class="clip" data-start="0" data-duration="{d1}" data-track-index="4">
      <p id="lt-meta">{esc(L['k2'])}</p>
      <h2 id="lt-title">{esc(L['t2'])}</h2>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#wipe-mask", {{ clipPath: "inset(0 100% 0 0)" }}, {{ clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "power3.inOut" }}, {wipe1})
      .fromTo("#photo-2", {{ scale: 1.08 }}, {{ scale: 1.01, duration: {round(d1-wipe1,2)}, ease: "none" }}, {wipe1})
      .fromTo("#thesis", {{ x: 36, opacity: 0 }}, {{ x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }}, {round(wipe1+0.2,2)})
      .fromTo("#lt-title", {{ y: 12 }}, {{ y: 0, duration: 0.55, ease: "power3.out" }}, 0);
    window.__timelines["scene-02"] = tl;
  </script>
</template>
""")

    # Scene 03: Diagrama técnico animado exclusivo do campo (sincronizado às 3 fases da fala!)
    r0_raw, r1_raw, r2_raw, r3_raw = diag['leftRows']
    r0, r1, r2, r3 = [esc(x) for x in diag['leftRows']]
    fs_lt = fit_font(diag['leftTitle'], *SVG_BOXES['leftTitle'])
    fs_r0 = fit_font(r0_raw, *SVG_BOXES['leftRows'])
    fs_r1 = fit_font(r1_raw, *SVG_BOXES['leftRows'])
    fs_r2 = fit_font(r2_raw, *SVG_BOXES['leftRows'])
    fs_r3 = fit_font(r3_raw, *SVG_BOXES['leftRows'])
    fs_bus = fit_font(diag['bus'], *SVG_BOXES['bus'])
    fs_rt = fit_font(diag['rightTitle'], *SVG_BOXES['rightTitle'])
    fs_u1t = fit_font(diag['u1Title'], *SVG_BOXES['u1Title'])
    fs_u1s = fit_font(diag['u1Sub'], *SVG_BOXES['u1Sub'])
    fs_u1c = fit_font(diag['u1Code'], *SVG_BOXES['u1Code'])
    fs_u2t = fit_font(diag['u2Title'], *SVG_BOXES['u2Title'])
    fs_u2s = fit_font(diag['u2Sub'], *SVG_BOXES['u2Sub'])
    fs_u2v = fit_font(diag['u2Val'], *SVG_BOXES['u2Val'])
    fs_reg = fit_font(diag['reg'], *SVG_BOXES['reg'])
    fs_rego = fit_font(diag['regOut'], *SVG_BOXES['regOut'])
    p0, p1, p2 = diag['phases']
    (proj / 'compositions/scene-03.html').write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#141210; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#faf6ee; }}
    #bg-tex {{ position:absolute; inset:0; opacity:0.10; }}
    #bg-tex img {{ width:100%; height:100%; object-fit:cover; }}
    #grid {{ position:absolute; inset:0; background-image:linear-gradient(rgba(250,246,238,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(250,246,238,0.04) 1px, transparent 1px); background-size:64px 64px; }}
    #hdr {{ position:absolute; left:108px; top:72px; right:108px; z-index:10; }}
    #hdr-k {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.16em; color:#fbbf24; text-transform:uppercase; }}
    #hdr-t {{ font-family:"Instrument Serif",Georgia,serif; font-size:60px; font-weight:400; color:#faf6ee; margin-top:6px; }}
    #svg-stage {{ position:absolute; left:80px; top:214px; width:1760px; height:640px; z-index:10; }}
    #phase-strip {{ position:absolute; left:108px; right:108px; bottom:70px; display:flex; gap:40px; z-index:10; }}
    .ph {{ flex:1; border-top:3px solid rgba(250,246,238,0.22); padding-top:16px; opacity:0.45; }}
    .ph-n {{ font-family:"IBM Plex Mono",monospace; font-size:28px; color:#fbbf24; letter-spacing:0.1em; }}
    .ph-l {{ margin-top:6px; font-size:30px; font-weight:600; color:#faf6ee; }}
  </style>
  <div id="root" data-composition-id="scene-03" data-width="1920" data-height="1080">
    <div id="bg-tex" class="clip" data-start="0" data-duration="{d2}" data-track-index="0"><img src="assets/img/{img3}" alt="" /></div>
    <div id="grid"></div>
    <div id="hdr" class="clip" data-start="0" data-duration="{d2}" data-track-index="1">
      <p id="hdr-k">{esc(diag['kicker'])}</p>
      <h2 id="hdr-t">{esc(diag['title'])}</h2>
    </div>
    <svg id="svg-stage" class="clip" data-start="0" data-duration="{d2}" data-track-index="2" viewBox="0 0 1760 640" fill="none">
      <g id="blk-left">
        <rect x="40" y="56" width="460" height="504" rx="16" fill="#1c1917" stroke="#78716c" stroke-width="2.5"/>
        <text x="68" y="110" fill="#fbbf24" font-family="IBM Plex Mono" font-size="{fs_lt}" letter-spacing="1.5">{esc(diag['leftTitle'])}</text>
        <rect id="cell-0" x="68" y="144" width="404" height="72" rx="8" fill="#292524" stroke="#44403c" stroke-width="1.5"/>
        <text x="86" y="190" fill="#d6d3d1" font-family="IBM Plex Mono" font-size="{fs_r0}">{r0}</text>
        <rect id="cell-1" x="68" y="236" width="404" height="72" rx="8" fill="#292524" stroke="#44403c" stroke-width="1.5"/>
        <text x="86" y="282" fill="#faf6ee" font-family="IBM Plex Mono" font-size="{fs_r1}">{r1}</text>
        <rect id="cell-2" x="68" y="328" width="404" height="72" rx="8" fill="#292524" stroke="#44403c" stroke-width="1.5"/>
        <text x="86" y="374" fill="#a8a29e" font-family="IBM Plex Mono" font-size="{fs_r2}">{r2}</text>
        <rect id="cell-3" x="68" y="438" width="404" height="84" rx="8" fill="#181614" stroke="#57534e" stroke-dasharray="8 6" stroke-width="1.5"/>
        <text x="86" y="490" fill="#a8a29e" font-family="IBM Plex Mono" font-size="{fs_r3}">{r3}</text>
      </g>
      <path id="bus-base" d="M 500 272 L 720 272 L 720 188 L 800 188" stroke="#57534e" stroke-width="4" pathLength="100"/>
      <path id="bus-glow" d="M 500 272 L 720 272 L 720 188 L 800 188" stroke="#f59e0b" stroke-width="6" stroke-dasharray="100 120" stroke-dashoffset="110" pathLength="100"/>
      <text x="514" y="318" fill="#a8a29e" font-family="IBM Plex Mono" font-size="{fs_bus}">{esc(diag['bus'])}</text>
      <g id="blk-right">
        <rect x="770" y="56" width="950" height="504" rx="16" fill="#181614" stroke="#78716c" stroke-width="2.5"/>
        <text x="808" y="110" fill="#fbbf24" font-family="IBM Plex Mono" font-size="{fs_rt}" letter-spacing="1.5">{esc(diag['rightTitle'])}</text>
        <rect id="box-u1" x="808" y="144" width="430" height="178" rx="12" fill="#292524" stroke="#57534e" stroke-width="2"/>
        <text x="836" y="192" fill="#faf6ee" font-family="Plus Jakarta Sans" font-weight="700" font-size="{fs_u1t}">{esc(diag['u1Title'])}</text>
        <text id="u1-sub" x="836" y="242" fill="#fbbf24" font-family="IBM Plex Mono" font-size="{fs_u1s}">{esc(diag['u1Sub'])}</text>
        <text id="u1-code" x="836" y="290" fill="#d6d3d1" font-family="IBM Plex Mono" font-size="{fs_u1c}">{esc(diag['u1Code'])}</text>
        <path id="wire-u1-u2" d="M 1238 232 L 1326 232" stroke="#f59e0b" stroke-width="5" stroke-dasharray="100 120" stroke-dashoffset="110" pathLength="100"/>
        <rect id="box-u2" x="1326" y="144" width="356" height="178" rx="12" fill="#292524" stroke="#57534e" stroke-width="2"/>
        <text x="1352" y="192" fill="#faf6ee" font-family="Plus Jakarta Sans" font-weight="700" font-size="{fs_u2t}">{esc(diag['u2Title'])}</text>
        <text x="1352" y="238" fill="#a8a29e" font-family="IBM Plex Mono" font-size="{fs_u2s}">{esc(diag['u2Sub'])}</text>
        <text id="u2-val" x="1352" y="290" fill="#fbbf24" font-family="IBM Plex Mono" font-size="{fs_u2v}">{esc(diag['u2Val'])}</text>
        <rect id="box-reg" x="808" y="362" width="874" height="156" rx="12" fill="#201d1b" stroke="#57534e" stroke-width="2"/>
        <text x="836" y="416" fill="#d6d3d1" font-family="IBM Plex Mono" font-size="{fs_reg}">{esc(diag['reg'])}</text>
        <text id="reg-out" x="836" y="476" fill="#fbbf24" font-family="IBM Plex Mono" font-size="{fs_rego}">{esc(diag['regOut'])}</text>
      </g>
      <circle id="pkt" cx="500" cy="272" r="13" fill="#fbbf24" opacity="0"/>
    </svg>
    <div id="phase-strip" class="clip" data-start="0" data-duration="{d2}" data-track-index="3">
      <div id="ph-1" class="ph"><p class="ph-n">{esc(p0[0])}</p><p class="ph-l">{esc(p0[1])}</p></div>
      <div id="ph-2" class="ph"><p class="ph-n">{esc(p1[0])}</p><p class="ph-l">{esc(p1[1])}</p></div>
      <div id="ph-3" class="ph"><p class="ph-n">{esc(p2[0])}</p><p class="ph-l">{esc(p2[1])}</p></div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#blk-left", {{ x: -24, opacity: 0.7 }}, {{ x: 0, opacity: 1, duration: 0.7, ease: "power3.out" }}, 0)
      .fromTo("#blk-right", {{ x: 24, opacity: 0.7 }}, {{ x: 0, opacity: 1, duration: 0.7, ease: "power3.out" }}, 0.15)
      .set(["#u1-sub", "#u1-code", "#u2-val", "#reg-out"], {{ opacity: 0 }}, 0)
      .to("#cell-1", {{ stroke: "#fbbf24", fill: "#451a03", duration: 0.35 }}, {t_ph1})
      .to("#ph-1", {{ opacity: 1, borderTopColor: "#fbbf24", duration: 0.35 }}, {t_ph1})
      .to("#bus-glow", {{ strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }}, {round(t_ph1+0.1,2)})
      .fromTo("#pkt", {{ opacity: 1, cx: 500, cy: 272 }}, {{ cx: 720, cy: 272, duration: 0.45, ease: "none" }}, {round(t_ph1+0.1,2)})
      .to("#pkt", {{ cx: 720, cy: 188, duration: 0.25, ease: "none" }}, {round(t_ph1+0.55,2)})
      .to("#pkt", {{ cx: 800, cy: 188, duration: 0.25, ease: "none" }}, {round(t_ph1+0.80,2)})
      .to("#pkt", {{ opacity: 0, duration: 0.15 }}, {round(t_ph1+1.05,2)})
      .to("#u1-sub", {{ opacity: 1, duration: 0.3 }}, {round(t_ph1+0.95,2)})
      .to("#ph-2", {{ opacity: 1, borderTopColor: "#fbbf24", duration: 0.35 }}, {t_ph2})
      .to("#box-u1", {{ stroke: "#fbbf24", fill: "#36200b", duration: 0.35 }}, {t_ph2})
      .to("#u1-code", {{ opacity: 1, duration: 0.35 }}, {round(t_ph2+0.2,2)})
      .to("#wire-u1-u2", {{ strokeDashoffset: 0, duration: 0.6, ease: "power2.out" }}, {round(t_ph2+0.5,2)})
      .to("#ph-3", {{ opacity: 1, borderTopColor: "#fbbf24", duration: 0.35 }}, {t_ph3})
      .to("#box-u2", {{ stroke: "#fbbf24", fill: "#3d2208", duration: 0.35 }}, {t_ph3})
      .to("#u2-val", {{ opacity: 1, duration: 0.35 }}, {round(t_ph3+0.15,2)})
      .to("#box-reg", {{ stroke: "#fbbf24", duration: 0.35 }}, {round(t_ph3+0.6,2)})
      .to("#reg-out", {{ opacity: 1, duration: 0.35 }}, {round(t_ph3+0.7,2)});
    window.__timelines["scene-03"] = tl;
  </script>
</template>
""")

    # Scene 04: Filmagem real -> foto macro histórica com 3 rótulos cronometrados
    d3 = b3['dur']
    cut3 = round(max(2.0, min(d3 * 0.48, dv4 - 0.15)), 2)
    tp1 = round(cut3 + 0.15, 2)
    tp2 = round(cut3 + (d3 - cut3) * 0.38, 2)
    tp3 = round(cut3 + (d3 - cut3) * 0.68, 2)
    pin1, pin2, pin3 = [esc(x) for x in L['pins']]
    (proj / 'compositions/scene-04.html').write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#11100f; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#faf6ee; }}
    .full {{ position:absolute; inset:0; width:1920px; height:1080px; overflow:hidden; }}
    .full img, video.full {{ width:100%; height:100%; object-fit:cover; display:block; }}
    .full img.framed {{ object-fit:contain; padding:56px 96px 140px; background:#141210; }}
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.22) 0%, rgba(17,16,15,0.18) 50%, rgba(17,16,15,0.88) 100%); z-index:10; }}
    #lt {{ position:absolute; left:108px; bottom:88px; z-index:20; max-width:1400px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.16em; color:#fbbf24; text-transform:uppercase; }}
    #lt-title {{ margin-top:10px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:74px; line-height:1.03; }}
    #pins-row {{ position:absolute; left:108px; right:108px; top:190px; z-index:22; display:flex; justify-content:space-between; align-items:flex-start; gap:24px; }}
    .pin {{ flex:0 1 auto; max-width:32%; background:rgba(17,16,15,0.88); border-left:5px solid #fbbf24; padding:16px 24px; font-family:"IBM Plex Mono",monospace; font-size:26px; line-height:1.25; color:#faf6ee; letter-spacing:0.05em; }}
  </style>
  <div id="root" data-composition-id="scene-04" data-width="1920" data-height="1080">
    <video id="arch-v4" class="full clip" muted src="assets/video/{v4}" data-start="0" data-duration="{round(cut3+0.08,2)}" data-media-start="0" data-track-index="1" style="z-index:1"></video>
    <div id="macro-wrap" class="full clip" data-start="{cut3}" data-duration="{round(d3-cut3,2)}" data-track-index="2" style="z-index:2">
      <img id="macro-img" class="{img4_cls}" src="assets/img/{img4}" alt="" />
    </div>
    <div id="scrim"></div>
    <div id="pins-row">
      <div id="pin-1" class="pin clip" data-start="{tp1}" data-duration="{round(d3-tp1,2)}" data-track-index="3">{pin1}</div>
      <div id="pin-2" class="pin clip" data-start="{tp2}" data-duration="{round(d3-tp2,2)}" data-track-index="4">{pin2}</div>
      <div id="pin-3" class="pin clip" data-start="{tp3}" data-duration="{round(d3-tp3,2)}" data-track-index="5">{pin3}</div>
    </div>
    <div id="lt" class="clip" data-start="0" data-duration="{d3}" data-track-index="6">
      <p id="lt-meta">{esc(L['k4'])}</p>
      <h2 id="lt-title">{esc(L['t4'])}</h2>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#macro-img", {{ scale: 1.05, y: 0 }}, {{ scale: 1.15, y: -26, duration: {round(d3-cut3,2)}, ease: "none" }}, {cut3})
      .fromTo("#pin-1", {{ x: -20, opacity: 0 }}, {{ x: 0, opacity: 1, duration: 0.4, ease: "power3.out" }}, {tp1})
      .fromTo("#pin-2", {{ x: -20, opacity: 0 }}, {{ x: 0, opacity: 1, duration: 0.4, ease: "power3.out" }}, {tp2})
      .fromTo("#pin-3", {{ x: -20, opacity: 0 }}, {{ x: 0, opacity: 1, duration: 0.4, ease: "power3.out" }}, {tp3});
    window.__timelines["scene-04"] = tl;
  </script>
</template>
""")

    # Scene 05: Dois planos reais em HD do mundo moderno (2026 / Era da IA)
    d4 = b4['dur']
    cut4 = round(max(2.0, min(dv5a - 0.15, max(d4 * 0.44, d4 - dv5b + 0.15))), 2)
    (proj / 'compositions/scene-05.html').write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#11100f; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#faf6ee; }}
    video.full {{ position:absolute; inset:0; width:1920px; height:1080px; object-fit:cover; display:block; }}
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.22) 0%, rgba(17,16,15,0.12) 45%, rgba(17,16,15,0.86) 100%); z-index:10; }}
    #lt {{ position:absolute; left:108px; bottom:94px; z-index:20; max-width:1460px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.16em; color:#fbbf24; text-transform:uppercase; }}
    #lt-title {{ margin-top:12px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:76px; line-height:1.03; }}
  </style>
  <div id="root" data-composition-id="scene-05" data-width="1920" data-height="1080">
    <video id="mod-v1" class="full clip" muted src="assets/video/{v5a}" data-start="0" data-duration="{round(cut4+0.08,2)}" data-media-start="0" data-track-index="1" style="z-index:1"></video>
    <video id="mod-v2" class="full clip" muted src="assets/video/{v5b}" data-start="{cut4}" data-hf-media-start-basis="local" data-duration="{round(d4-cut4,2)}" data-media-start="0" data-track-index="2" style="z-index:2"></video>
    <div id="scrim"></div>
    <div id="lt" class="clip" data-start="0" data-duration="{d4}" data-track-index="3">
      <p id="lt-meta">{esc(L['k5'])}</p>
      <h2 id="lt-title">{esc(L['t5'])}</h2>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#lt-title", {{ y: 12 }}, {{ y: 0, duration: 0.55, ease: "power3.out" }}, 0);
    window.__timelines["scene-05"] = tl;
  </script>
</template>
""")

    # Scene 06: Cartela museu em papel quente + créditos verificados
    d5 = b5['dur']
    (proj / 'compositions/scene-06.html').write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#faf6ee; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#1c1917; }}
    #wrap {{ position:absolute; left:140px; right:140px; top:250px; }}
    #kicker {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.2em; color:#b45309; text-transform:uppercase; }}
    #title {{ margin-top:20px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:94px; line-height:1.0; letter-spacing:-0.02em; color:#1c1917; }}
    #rule {{ margin-top:34px; width:260px; height:5px; background:#d97706; transform-origin:left center; }}
    #next {{ margin-top:34px; font-size:34px; font-weight:600; color:#44403c; }}
    #credits {{ position:absolute; left:140px; right:140px; bottom:74px; font-family:"IBM Plex Mono",monospace; font-size:22px; line-height:1.5; color:#78716c; }}
  </style>
  <div id="root" data-composition-id="scene-06" data-width="1920" data-height="1080">
    <div id="wrap" class="clip" data-start="0" data-duration="{d5}" data-track-index="1">
      <p id="kicker">{esc(field_kicker)}</p>
      <h1 id="title">{esc(field_title)}</h1>
      <div id="rule"></div>
      <p id="next">{esc(next_lbl)}</p>
    </div>
    <p id="credits" class="clip" data-start="0.4" data-duration="{round(d5-0.4,2)}" data-track-index="2" data-layout-ignore="true">
      {esc(cred_line)} · {esc(voice_lbl)}
    </p>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#rule", {{ scaleX: 0.15 }}, {{ scaleX: 1, duration: 0.7, ease: "power3.out" }}, 0.1)
      .fromTo("#title", {{ y: 16 }}, {{ y: 0, duration: 0.6, ease: "power3.out" }}, 0)
      .fromTo("#next", {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }}, 1.6)
      .fromTo("#credits", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.5 }}, 0.5);
    window.__timelines["scene-06"] = tl;
  </script>
</template>
""")

    # Aplica tratamento fílmico oficial via hyperframes media-treatment (nunca CSS!)
    treatments = [
        ('compositions/scene-01.html', '#hero-img, #arch-v1', GRADE_ARCH),
        ('compositions/scene-02.html', '#arch-v2', GRADE_ARCH),
        ('compositions/scene-02.html', '#photo-2', GRADE_MOD),
        ('compositions/scene-04.html', '#arch-v4', GRADE_ARCH),
        ('compositions/scene-04.html', '#macro-img', GRADE_MOD),
        ('compositions/scene-05.html', '#mod-v1, #mod-v2', GRADE_MOD),
    ]
    for frel, sel, grade in treatments:
        subprocess.run(
            ['node', HF_CLI, 'media-treatment', f'--project={proj}', f'--file={frel}', f'--selector={sel}', f'--grading={grade}', '--apply', '--json'],
            check=True, stdout=subprocess.DEVNULL
        )

    if not skip_check:
        res = subprocess.run(['node', HF_CLI, 'check', str(proj), '--json'], capture_output=True, text=True)
        raw = res.stdout or ''
        s_idx, e_idx = raw.find('{'), raw.rfind('}')
        if s_idx < 0 or e_idx <= s_idx:
            print(f'  CHECK FAIL {fid}-{lang}: saída não-JSON (exit={res.returncode}): {(res.stderr or raw)[:240]}', file=sys.stderr)
            return False
        try:
            j = json.loads(raw[s_idx:e_idx + 1])
        except json.JSONDecodeError as ex:
            print(f'  CHECK FAIL {fid}-{lang}: JSON inválido ({ex})', file=sys.stderr)
            return False
        errs = sum(j.get(k, {}).get('errorCount', 0) for k in ('lint', 'runtime', 'layout', 'contrast', 'craft', 'audio'))
        if errs > 0 or res.returncode != 0:
            print(f'  CHECK FAIL {fid}-{lang}: errors={errs} exit={res.returncode}', file=sys.stderr)
            return False
        (proj / 'checked.ok').write_text(json.dumps({'ok': True, 'total': total}))
    else:
        (proj / 'checked.ok').write_text(json.dumps({'ok': True, 'total': total, 'skippedCheck': True}))

    print(f'BUILT OK {fid}-{lang} ({total}s)')
    return True

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--fields', help='CSV de field ids')
    ap.add_argument('--lang', default='both', choices=['pt', 'en', 'both'])
    ap.add_argument('--skip-check', action='store_true')
    args = ap.parse_args()

    data = json.loads((ROOT / 'data/video-scripts-v2.json').read_text())['fields']
    footage_meta = json.loads((ROOT / 'data/footage-v2.json').read_text())
    fset = set(args.fields.split(',')) if args.fields else None
    langs = ['pt', 'en'] if args.lang == 'both' else [args.lang]

    built = 0
    for f in data:
        if fset and f['id'] not in fset:
            continue
        for lang in langs:
            if build_one(f, lang, footage_meta, skip_check=args.skip_check):
                built += 1
    print(f'BUILD_PROJECTS DONE: {built} projetos montados e validados.')

if __name__ == '__main__':
    main()
