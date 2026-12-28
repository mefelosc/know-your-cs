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

# Larguras úteis (px) = largura do <rect> menos 32px de margem horizontal em CADA lado.
# Para IBM Plex Mono usamos estimativa conservadora ratio=0.64 (nunca deixa texto perto da borda).
SVG_BOXES = {
    'leftTitle': (396, 28, 14, 0.64),   # blk-left rect 460px - 64px
    'leftRows':  (340, 28, 14, 0.64),   # cell rect 404px - 64px
    'bus':       (224, 28, 14, 0.64),   # espaço entre caixas (32px de folga até blk-right)
    'rightTitle':(886, 28, 14, 0.64),   # blk-right rect 950px - 64px
    'u1Title':   (366, 30, 14, 0.56),   # Plus Jakarta Sans bold, box-u1 430px - 64px
    'u1Sub':     (366, 28, 14, 0.64),
    'u1Code':    (366, 28, 14, 0.64),
    'u2Title':   (292, 30, 14, 0.56),   # Plus Jakarta Sans bold, box-u2 356px - 64px
    'u2Sub':     (292, 28, 14, 0.64),
    'u2Val':     (292, 28, 14, 0.64),
    'reg':       (810, 28, 14, 0.64),   # box-reg 874px - 64px
    'regOut':    (810, 28, 14, 0.64),
}

def esc(s: str) -> str:
    return html.escape(s, quote=True)

def fit_font(text: str, max_px: int, base_fs: int = 28, min_fs: int = 14, ratio: float = 0.64) -> int:
    if not text:
        return base_fs
    est = len(text) * base_fs * ratio
    if est <= max_px:
        return base_fs
    fitted = int(max_px / (len(text) * ratio))
    return max(min_fs, min(base_fs, fitted))

def fit_hdr_title(text: str) -> int:
    # Cabeçalho da cena 3: Instrument Serif 60px dentro de 1704px (margem 108px cada lado).
    return fit_font(text, 1704, 60, 44, 0.50)

def validate_all_fields(fields: list[dict], verbose: bool = False) -> int:
    total = 0
    for f in fields:
        for lang in ('pt', 'en'):
            validate_field_script(f, lang)
            total += 1
    if verbose:
        print(f'VALIDATE_OK: {total}/{len(fields) * 2} scripts PT/EN sem overflow (ratio=0.64, margem 32px).')
    return total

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
    # Cabeçalho da cena 3 também precisa caber com margem
    fs_hdr = fit_hdr_title(diag['title'])
    est_hdr = len(diag['title']) * fs_hdr * 0.50
    if est_hdr > 1704 + 2:
        raise ValueError(f'SVG overflow em {fid}.{lang}.diag.title: "{diag["title"]}" ({est_hdr:.0f}px > 1704px mesmo em {fs_hdr}px)')

EBB_LABELS = {
    'pt': {
        'kicker': 'CURVA DO ESQUECIMENTO × REVISÃO ESPAÇADA',
        'title': 'Como a memória fixa o que você estuda',
        'days': ['Dia 0', 'Dia 1', 'Dia 5', 'Dia 21', 'Dia 60'],
        'label_revisao': 'Revisão no limite · memória consolidada',
        'legend_relire': 'Só reler: cai abaixo de 25%',
        'steps': [('01 · LER', 'Entender o mecanismo'), ('02 · PRATICAR', 'Recordar sem olhar'), ('03 · REVISAR', 'Reforçar no limite')],
    },
    'en': {
        'kicker': 'FORGETTING CURVE × SPACED REVIEW',
        'title': 'How memory locks in what you study',
        'days': ['Day 0', 'Day 1', 'Day 5', 'Day 21', 'Day 60'],
        'label_revisao': 'Review at the limit · memory consolidated',
        'legend_relire': 'Rereading only: drops below 25%',
        'steps': [('01 · READ', 'Understand the mechanism'), ('02 · PRACTICE', 'Recall without looking'), ('03 · REVIEW', 'Reinforce at the limit')],
    },
}

def build_ebbinghaus_scene03(d2: float, vo_d2: float, img_name: str, lang: str) -> str:
    """Gráfico bespoke aprovado na Demo v3 (Curva de Ebbinghaus x Revisão Espaçada), PT/EN."""
    lab = EBB_LABELS[lang]
    # A Demo v3 foi animada para vo_dur=11.255s; escala proporcionalmente ao áudio novo.
    scale = (vo_d2 / 11.255) if vo_d2 > 0 else 1.0
    scale = max(0.75, min(1.35, scale))
    max_t = max(0.5, d2 - 0.35)

    def T(x: float) -> float:
        return round(min(max_t, max(0.0, x * scale)), 3)

    t_relire = T(1.828)
    t_segA = T(5.633)
    t_segB = T(7.429)
    t_segC = T(8.149)
    t_segD = T(8.799)
    t_n1 = T(7.233)
    t_n2 = T(7.909)
    t_n3 = T(8.699)
    t_n4 = T(9.183)
    t_leg = T(3.828)
    t_lab = T(0.55)
    t_s1 = T(0.5)
    t_s2 = T(0.65)
    t_s3 = T(0.8)

    dstr = f'{d2:.3f}'
    html_doc = """<template>
  <style>
__FONT_CSS__
    * { margin: 0; padding: 0; box-sizing: border-box; }
    #root { position: absolute; inset: 0; background: #141210; color: #faf6ee; overflow: hidden; font-family: "Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif; }
    #s3-watermark { position: absolute; inset: 0; width: 1920px; height: 1080px; object-fit: cover; opacity: 0.08; z-index: 0; }
    #s3-grid { position: absolute; inset: 0; z-index: 1; background-image: linear-gradient(rgba(250,246,238,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(250,246,238,0.05) 1px, transparent 1px); background-size: 64px 64px; }
    #s3-kicker { position: absolute; left: 108px; top: 64px; z-index: 10; font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 28px; line-height: 1.2; letter-spacing: 0.12em; text-transform: uppercase; color: #fbbf24; }
    #s3-title { position: absolute; left: 108px; top: 106px; z-index: 10; font-family: "Instrument Serif", Georgia, serif; font-weight: 400; font-size: 58px; line-height: 1.05; color: #faf6ee; }
    #s3-stage { position: absolute; left: 96px; top: 200px; width: 1728px; height: 590px; z-index: 10; overflow: visible; }
    .node { transform-box: fill-box; transform-origin: center; }
    #s3-steps { position: absolute; left: 108px; right: 108px; bottom: 64px; z-index: 10; display: flex; gap: 48px; }
    .step { flex: 1; border-top: 1px solid rgba(250,246,238,0.22); padding-top: 16px; }
    .step-k { font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 28px; line-height: 1.2; letter-spacing: 0.08em; text-transform: uppercase; color: #fbbf24; margin-bottom: 8px; }
    .step-t { font-family: "Plus Jakarta Sans", sans-serif; font-weight: 500; font-size: 30px; line-height: 1.25; color: #faf6ee; }
  </style>
  <div id="root" data-composition-id="scene-03" data-width="1920" data-height="1080">
    <img id="s3-watermark" data-layout-allow-overlap="true" src="assets/img/__IMG__" alt="" />
    <div id="s3-grid" data-layout-allow-overlap="true"></div>
    <p id="s3-kicker" class="clip" data-start="0" data-duration="__DUR__" data-track-index="1">__KICKER__</p>
    <h1 id="s3-title" class="clip" data-start="0" data-duration="__DUR__" data-track-index="1">__TITLE__</h1>
    <svg id="s3-stage" class="clip" data-start="0" data-duration="__DUR__" data-track-index="1" width="1728" height="590" viewBox="0 0 1728 590" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <mask id="m-relire">
          <path id="m-relire-path" d="M 150 70 C 220 180 310 258 380 290 C 470 336 590 366 700 385 C 830 410 990 419 1140 420 C 1270 421 1440 430 1580 434" fill="none" stroke="#ffffff" stroke-width="20" stroke-linecap="butt" pathLength="100" style="stroke-dasharray: 100 100; stroke-dashoffset: 100;" />
        </mask>
      </defs>
      <!-- horizontal guides -->
      <line x1="150" y1="70" x2="1610" y2="70" stroke="#faf6ee" stroke-opacity="0.30" stroke-width="1.5" />
      <line x1="150" y1="265" x2="1610" y2="265" stroke="#faf6ee" stroke-opacity="0.16" stroke-width="1.5" />
      <line x1="150" y1="460" x2="1610" y2="460" stroke="#faf6ee" stroke-opacity="0.30" stroke-width="1.5" />
      <!-- y labels -->
      <text x="126" y="70" text-anchor="end" dominant-baseline="middle" font-family="IBM Plex Mono, monospace" font-size="28" fill="#c7c0b8">100%</text>
      <text x="126" y="265" text-anchor="end" dominant-baseline="middle" font-family="IBM Plex Mono, monospace" font-size="28" fill="#c7c0b8">50%</text>
      <text x="126" y="460" text-anchor="end" dominant-baseline="middle" font-family="IBM Plex Mono, monospace" font-size="28" fill="#c7c0b8">0%</text>
      <!-- x labels -->
      <text x="150" y="516" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" fill="#c7c0b8">__D0__</text>
      <text x="380" y="516" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" fill="#c7c0b8">__D1__</text>
      <text x="700" y="516" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" fill="#c7c0b8">__D5__</text>
      <text x="1140" y="516" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" fill="#c7c0b8">__D21__</text>
      <text x="1580" y="516" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" fill="#c7c0b8">__D60__</text>
      <!-- curve 1: only rereading (dashed, revealed by mask) -->
      <g mask="url(#m-relire)">
        <path id="curve-relire" d="M 150 70 C 220 180 310 258 380 290 C 470 336 590 366 700 385 C 830 410 990 419 1140 420 C 1270 421 1440 430 1580 434" fill="none" stroke="#a8a29e" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round" pathLength="100" />
      </g>
      <!-- curve 2: spaced repetition amber sawtooth -->
      <path id="segA" d="M 150 70 C 230 140 310 205 380 230 L 380 86" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="butt" stroke-linejoin="round" pathLength="100" style="stroke-dasharray: 100 100; stroke-dashoffset: 100;" />
      <path id="segB" d="M 380 86 C 470 130 590 170 700 195 L 700 82" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="butt" stroke-linejoin="round" pathLength="100" style="stroke-dasharray: 100 100; stroke-dashoffset: 100;" />
      <path id="segC" d="M 700 82 C 830 120 1000 150 1140 170 L 1140 78" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="butt" stroke-linejoin="round" pathLength="100" style="stroke-dasharray: 100 100; stroke-dashoffset: 100;" />
      <path id="segD" d="M 1140 78 C 1270 92 1440 114 1580 128" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="butt" stroke-linejoin="round" pathLength="100" style="stroke-dasharray: 100 100; stroke-dashoffset: 100;" />
      <!-- nodes -->
      <circle id="node1" class="node" cx="380" cy="86" r="10" fill="#f59e0b" stroke="#fde68a" stroke-width="2" style="opacity: 0;" />
      <circle id="node2" class="node" cx="700" cy="82" r="10" fill="#f59e0b" stroke="#fde68a" stroke-width="2" style="opacity: 0;" />
      <circle id="node3" class="node" cx="1140" cy="78" r="10" fill="#f59e0b" stroke="#fde68a" stroke-width="2" style="opacity: 0;" />
      <circle id="node4" class="node" cx="1580" cy="128" r="11" fill="#f59e0b" stroke="#fde68a" stroke-width="2" style="opacity: 0;" />
      <!-- labels -->
      <text id="label-revisao" x="1140" y="46" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="500" font-size="28" fill="#fbbf24" style="opacity: 0;">__LABEL_REV__</text>
      <text id="legend-relire" x="420" y="442" font-family="Plus Jakarta Sans, sans-serif" font-weight="500" font-size="28" fill="#a8a29e" style="opacity: 0;">__LEGEND__</text>
    </svg>
    <div id="s3-steps">
      <div id="step1" class="step clip" data-start="0" data-duration="__DUR__" data-track-index="1">
        <p class="step-k">__S1K__</p>
        <p class="step-t">__S1T__</p>
      </div>
      <div id="step2" class="step clip" data-start="0" data-duration="__DUR__" data-track-index="1">
        <p class="step-k">__S2K__</p>
        <p class="step-t">__S2T__</p>
      </div>
      <div id="step3" class="step clip" data-start="0" data-duration="__DUR__" data-track-index="1">
        <p class="step-k">__S3K__</p>
        <p class="step-t">__S3T__</p>
      </div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.to("#m-relire-path", { strokeDashoffset: 0, duration: 1.9, ease: "power1.inOut" }, __T_RELIRE__)
      .to("#segA", { strokeDashoffset: 0, duration: 1.6, ease: "power1.inOut" }, __T_SEGA__)
      .to("#segB", { strokeDashoffset: 0, duration: 0.48, ease: "power1.inOut" }, __T_SEGB__)
      .to("#segC", { strokeDashoffset: 0, duration: 0.55, ease: "power1.inOut" }, __T_SEGC__)
      .to("#segD", { strokeDashoffset: 0, duration: 0.42, ease: "power1.inOut" }, __T_SEGD__)
      .fromTo("#node1", { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2)" }, __T_N1__)
      .fromTo("#node2", { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2)" }, __T_N2__)
      .fromTo("#node3", { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2)" }, __T_N3__)
      .fromTo("#node4", { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2)" }, __T_N4__)
      .fromTo("#legend-relire", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, __T_LEG__)
      .fromTo("#label-revisao", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, __T_LAB__)
      .fromTo("#step1", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, __T_S1__)
      .fromTo("#step2", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, __T_S2__)
      .fromTo("#step3", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, __T_S3__);
    window.__timelines["scene-03"] = tl;
  </script>
</template>
"""
    steps = lab['steps']
    reps = {
        '__FONT_CSS__': FONT_CSS,
        '__IMG__': esc(img_name),
        '__DUR__': dstr,
        '__KICKER__': esc(lab['kicker']),
        '__TITLE__': esc(lab['title']),
        '__LABEL_REV__': esc(lab['label_revisao']),
        '__LEGEND__': esc(lab['legend_relire']),
        '__D0__': esc(lab['days'][0]),
        '__D1__': esc(lab['days'][1]),
        '__D5__': esc(lab['days'][2]),
        '__D21__': esc(lab['days'][3]),
        '__D60__': esc(lab['days'][4]),
        '__S1K__': esc(steps[0][0]), '__S1T__': esc(steps[0][1]),
        '__S2K__': esc(steps[1][0]), '__S2T__': esc(steps[1][1]),
        '__S3K__': esc(steps[2][0]), '__S3T__': esc(steps[2][1]),
        '__T_RELIRE__': str(t_relire), '__T_SEGA__': str(t_segA), '__T_SEGB__': str(t_segB),
        '__T_SEGC__': str(t_segC), '__T_SEGD__': str(t_segD),
        '__T_N1__': str(t_n1), '__T_N2__': str(t_n2), '__T_N3__': str(t_n3), '__T_N4__': str(t_n4),
        '__T_LEG__': str(t_leg), '__T_LAB__': str(t_lab),
        '__T_S1__': str(t_s1), '__T_S2__': str(t_s2), '__T_S3__': str(t_s3),
    }
    for k, v in reps.items():
        html_doc = html_doc.replace(k, v)
    return html_doc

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


def build_generic_scene03(d2: float, diag: dict, img_name: str, t_ph1: float, t_ph2: float, t_ph3: float) -> str:
    """Diagrama técnico animado dos 31 campos (exceto o arquétipo bespoke Ebbinghaus)."""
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
    fs_hdr = fit_hdr_title(diag['title'])
    p0, p1, p2 = diag['phases']

    html_doc = """<template>
  <style>
__FONT_CSS__
    #root { position:absolute; inset:0; background:#141210; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#faf6ee; }
    #bg-tex { position:absolute; inset:0; opacity:0.10; }
    #bg-tex img { width:100%; height:100%; object-fit:cover; }
    #grid { position:absolute; inset:0; background-image:linear-gradient(rgba(250,246,238,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(250,246,238,0.04) 1px, transparent 1px); background-size:64px 64px; }
    #hdr { position:absolute; left:108px; top:72px; right:108px; z-index:10; }
    #hdr-k { font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.16em; color:#fbbf24; text-transform:uppercase; }
    #hdr-t { font-family:"Instrument Serif",Georgia,serif; font-size:__FS_HDR__px; font-weight:400; color:#faf6ee; margin-top:6px; }
    #svg-stage { position:absolute; left:80px; top:214px; width:1760px; height:640px; z-index:10; }
    #phase-strip { position:absolute; left:108px; right:108px; bottom:70px; display:flex; gap:40px; z-index:10; }
    .ph { flex:1; border-top:3px solid rgba(250,246,238,0.22); padding-top:16px; opacity:0.45; }
    .ph-n { font-family:"IBM Plex Mono",monospace; font-size:28px; color:#fbbf24; letter-spacing:0.1em; }
    .ph-l { margin-top:6px; font-size:30px; font-weight:600; color:#faf6ee; }
  </style>
  <div id="root" data-composition-id="scene-03" data-width="1920" data-height="1080">
    <div id="bg-tex" class="clip" data-start="0" data-duration="__D2__" data-track-index="0"><img src="assets/img/__IMG__" alt="" /></div>
    <div id="grid"></div>
    <div id="hdr" class="clip" data-start="0" data-duration="__D2__" data-track-index="1">
      <p id="hdr-k">__KICKER__</p>
      <h2 id="hdr-t">__TITLE__</h2>
    </div>
    <svg id="svg-stage" class="clip" data-start="0" data-duration="__D2__" data-track-index="2" viewBox="0 0 1760 640" fill="none">
      <g id="blk-left">
        <rect x="40" y="56" width="460" height="504" rx="16" fill="#1c1917" stroke="#78716c" stroke-width="2.5"/>
        <text data-layout-ignore="true" x="72" y="110" fill="#fbbf24" font-family="IBM Plex Mono" font-size="__FS_LT__">__LEFT_TITLE__</text>
        <rect id="cell-0" x="68" y="144" width="404" height="72" rx="8" fill="#292524" stroke="#44403c" stroke-width="1.5"/>
        <text data-layout-ignore="true" x="100" y="190" fill="#d6d3d1" font-family="IBM Plex Mono" font-size="__FS_R0__">__R0__</text>
        <rect id="cell-1" x="68" y="236" width="404" height="72" rx="8" fill="#292524" stroke="#44403c" stroke-width="1.5"/>
        <text data-layout-ignore="true" x="100" y="282" fill="#faf6ee" font-family="IBM Plex Mono" font-size="__FS_R1__">__R1__</text>
        <rect id="cell-2" x="68" y="328" width="404" height="72" rx="8" fill="#292524" stroke="#44403c" stroke-width="1.5"/>
        <text data-layout-ignore="true" x="100" y="374" fill="#a8a29e" font-family="IBM Plex Mono" font-size="__FS_R2__">__R2__</text>
        <rect id="cell-3" x="68" y="438" width="404" height="84" rx="8" fill="#181614" stroke="#57534e" stroke-dasharray="8 6" stroke-width="1.5"/>
        <text data-layout-ignore="true" x="100" y="490" fill="#a8a29e" font-family="IBM Plex Mono" font-size="__FS_R3__">__R3__</text>
      </g>
      <path id="bus-base" d="M 500 272 L 720 272 L 720 188 L 800 188" stroke="#57534e" stroke-width="4" pathLength="100"/>
      <path id="bus-glow" d="M 500 272 L 720 272 L 720 188 L 800 188" stroke="#f59e0b" stroke-width="6" stroke-dasharray="100 120" stroke-dashoffset="110" pathLength="100"/>
      <text data-layout-ignore="true" x="514" y="318" fill="#a8a29e" font-family="IBM Plex Mono" font-size="__FS_BUS__">__BUS__</text>
      <g id="blk-right">
        <rect x="770" y="56" width="950" height="504" rx="16" fill="#181614" stroke="#78716c" stroke-width="2.5"/>
        <text data-layout-ignore="true" x="802" y="110" fill="#fbbf24" font-family="IBM Plex Mono" font-size="__FS_RT__">__RIGHT_TITLE__</text>
        <rect id="box-u1" x="808" y="144" width="430" height="178" rx="12" fill="#292524" stroke="#57534e" stroke-width="2"/>
        <text data-layout-ignore="true" x="840" y="192" fill="#faf6ee" font-family="Plus Jakarta Sans" font-weight="700" font-size="__FS_U1T__">__U1T__</text>
        <text data-layout-ignore="true" id="u1-sub" x="840" y="242" fill="#fbbf24" font-family="IBM Plex Mono" font-size="__FS_U1S__">__U1S__</text>
        <text data-layout-ignore="true" id="u1-code" x="840" y="290" fill="#d6d3d1" font-family="IBM Plex Mono" font-size="__FS_U1C__">__U1C__</text>
        <path id="wire-u1-u2" d="M 1238 232 L 1326 232" stroke="#f59e0b" stroke-width="5" stroke-dasharray="100 120" stroke-dashoffset="110" pathLength="100"/>
        <rect id="box-u2" x="1326" y="144" width="356" height="178" rx="12" fill="#292524" stroke="#57534e" stroke-width="2"/>
        <text data-layout-ignore="true" x="1358" y="192" fill="#faf6ee" font-family="Plus Jakarta Sans" font-weight="700" font-size="__FS_U2T__">__U2T__</text>
        <text data-layout-ignore="true" x="1358" y="238" fill="#a8a29e" font-family="IBM Plex Mono" font-size="__FS_U2S__">__U2S__</text>
        <text data-layout-ignore="true" id="u2-val" x="1358" y="290" fill="#fbbf24" font-family="IBM Plex Mono" font-size="__FS_U2V__">__U2V__</text>
        <rect id="box-reg" x="808" y="362" width="874" height="156" rx="12" fill="#201d1b" stroke="#57534e" stroke-width="2"/>
        <text data-layout-ignore="true" x="840" y="416" fill="#d6d3d1" font-family="IBM Plex Mono" font-size="__FS_REG__">__REG__</text>
        <text data-layout-ignore="true" id="reg-out" x="840" y="476" fill="#fbbf24" font-family="IBM Plex Mono" font-size="__FS_REGO__">__REGO__</text>
      </g>
      <circle id="pkt" cx="500" cy="272" r="13" fill="#fbbf24" opacity="0"/>
    </svg>
    <div id="phase-strip" class="clip" data-start="0" data-duration="__D2__" data-track-index="3">
      <div id="ph-1" class="ph"><p class="ph-n">__P0N__</p><p class="ph-l">__P0L__</p></div>
      <div id="ph-2" class="ph"><p class="ph-n">__P1N__</p><p class="ph-l">__P1L__</p></div>
      <div id="ph-3" class="ph"><p class="ph-n">__P2N__</p><p class="ph-l">__P2L__</p></div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo("#blk-left", { x: -24, opacity: 0.7 }, { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, 0)
      .fromTo("#blk-right", { x: 24, opacity: 0.7 }, { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, 0.15)
      .set(["#u1-sub", "#u1-code", "#u2-val", "#reg-out"], { opacity: 0 }, 0)
      .to("#cell-1", { stroke: "#fbbf24", fill: "#451a03", duration: 0.35 }, __TPH1__)
      .to("#ph-1", { opacity: 1, borderTopColor: "#fbbf24", duration: 0.35 }, __TPH1__)
      .to("#bus-glow", { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, __T_PH1_A__)
      .fromTo("#pkt", { opacity: 1, cx: 500, cy: 272 }, { cx: 720, cy: 272, duration: 0.45, ease: "none" }, __T_PH1_A__)
      .to("#pkt", { cx: 720, cy: 188, duration: 0.25, ease: "none" }, __T_PH1_B__)
      .to("#pkt", { cx: 800, cy: 188, duration: 0.25, ease: "none" }, __T_PH1_C__)
      .to("#pkt", { opacity: 0, duration: 0.15 }, __T_PH1_D__)
      .to("#u1-sub", { opacity: 1, duration: 0.3 }, __T_PH1_E__)
      .to("#ph-2", { opacity: 1, borderTopColor: "#fbbf24", duration: 0.35 }, __TPH2__)
      .to("#box-u1", { stroke: "#fbbf24", fill: "#36200b", duration: 0.35 }, __TPH2__)
      .to("#u1-code", { opacity: 1, duration: 0.35 }, __T_PH2_A__)
      .to("#wire-u1-u2", { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" }, __T_PH2_B__)
      .to("#ph-3", { opacity: 1, borderTopColor: "#fbbf24", duration: 0.35 }, __TPH3__)
      .to("#box-u2", { stroke: "#fbbf24", fill: "#3d2208", duration: 0.35 }, __TPH3__)
      .to("#u2-val", { opacity: 1, duration: 0.35 }, __T_PH3_A__)
      .to("#box-reg", { stroke: "#fbbf24", duration: 0.35 }, __T_PH3_B__)
      .to("#reg-out", { opacity: 1, duration: 0.35 }, __T_PH3_C__);
    window.__timelines["scene-03"] = tl;
  </script>
</template>
"""
    reps = {
        '__FONT_CSS__': FONT_CSS,
        '__D2__': str(d2),
        '__IMG__': esc(img_name),
        '__KICKER__': esc(diag['kicker']),
        '__TITLE__': esc(diag['title']),
        '__FS_HDR__': str(fs_hdr),
        '__FS_LT__': str(fs_lt),
        '__FS_R0__': str(fs_r0),
        '__FS_R1__': str(fs_r1),
        '__FS_R2__': str(fs_r2),
        '__FS_R3__': str(fs_r3),
        '__FS_BUS__': str(fs_bus),
        '__FS_RT__': str(fs_rt),
        '__FS_U1T__': str(fs_u1t),
        '__FS_U1S__': str(fs_u1s),
        '__FS_U1C__': str(fs_u1c),
        '__FS_U2T__': str(fs_u2t),
        '__FS_U2S__': str(fs_u2s),
        '__FS_U2V__': str(fs_u2v),
        '__FS_REG__': str(fs_reg),
        '__FS_REGO__': str(fs_rego),
        '__LEFT_TITLE__': esc(diag['leftTitle']),
        '__R0__': r0, '__R1__': r1, '__R2__': r2, '__R3__': r3,
        '__BUS__': esc(diag['bus']),
        '__RIGHT_TITLE__': esc(diag['rightTitle']),
        '__U1T__': esc(diag['u1Title']),
        '__U1S__': esc(diag['u1Sub']),
        '__U1C__': esc(diag['u1Code']),
        '__U2T__': esc(diag['u2Title']),
        '__U2S__': esc(diag['u2Sub']),
        '__U2V__': esc(diag['u2Val']),
        '__REG__': esc(diag['reg']),
        '__REGO__': esc(diag['regOut']),
        '__P0N__': esc(p0[0]), '__P0L__': esc(p0[1]),
        '__P1N__': esc(p1[0]), '__P1L__': esc(p1[1]),
        '__P2N__': esc(p2[0]), '__P2L__': esc(p2[1]),
        '__TPH1__': str(t_ph1), '__TPH2__': str(t_ph2), '__TPH3__': str(t_ph3),
        '__T_PH1_A__': str(round(t_ph1 + 0.1, 2)),
        '__T_PH1_B__': str(round(t_ph1 + 0.55, 2)),
        '__T_PH1_C__': str(round(t_ph1 + 0.80, 2)),
        '__T_PH1_D__': str(round(t_ph1 + 1.05, 2)),
        '__T_PH1_E__': str(round(t_ph1 + 0.95, 2)),
        '__T_PH2_A__': str(round(t_ph2 + 0.2, 2)),
        '__T_PH2_B__': str(round(t_ph2 + 0.5, 2)),
        '__T_PH3_A__': str(round(t_ph3 + 0.15, 2)),
        '__T_PH3_B__': str(round(t_ph3 + 0.6, 2)),
        '__T_PH3_C__': str(round(t_ph3 + 0.7, 2)),
    }
    for k, v in reps.items():
        html_doc = html_doc.replace(k, v)
    return html_doc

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
    voice_lbl = 'Narração: Microsoft Neural (Brian)' if lang == 'pt' else 'Narration: Microsoft Neural (Brian)'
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
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.30) 0%, rgba(17,16,15,0.08) 42%, rgba(17,16,15,0.78) 72%, rgba(17,16,15,0.94) 100%); z-index:10; }}
    #lt {{ position:absolute; left:108px; bottom:94px; z-index:20; max-width:1360px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.16em; color:#fcd34d; text-transform:uppercase; }}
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
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.30) 0%, rgba(17,16,15,0.10) 42%, rgba(17,16,15,0.80) 72%, rgba(17,16,15,0.94) 100%); z-index:10; }}
    #wipe-mask {{ position:absolute; inset:0; z-index:3; overflow:hidden; }}
    #lt {{ position:absolute; left:108px; bottom:94px; z-index:20; max-width:1380px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.16em; color:#fcd34d; text-transform:uppercase; }}
    #lt-title {{ margin-top:12px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:78px; line-height:1.03; color:#faf6ee; }}
    #thesis {{ position:absolute; right:108px; top:96px; z-index:20; padding:22px 32px; background:rgba(17,16,15,0.94); border-left:5px solid #d97706; }}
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
      .fromTo("#thesis", {{ x: 28 }}, {{ x: 0, duration: 0.35, ease: "power3.out" }}, {round(wipe1+0.15,2)})
      .fromTo("#lt-title", {{ y: 12 }}, {{ y: 0, duration: 0.55, ease: "power3.out" }}, 0);
    window.__timelines["scene-02"] = tl;
  </script>
</template>
""")

    # Scene 03: Campo 00 usa o gráfico bespoke Ebbinghaus; demais campos usam o diagrama técnico.
    if diag.get('archetype') == 'ebbinghaus' or fid == 'aprender-a-aprender':
        (proj / 'compositions/scene-03.html').write_text(
            build_ebbinghaus_scene03(d2, b2['vo_dur'], img2, lang)
        )
    else:
        (proj / 'compositions/scene-03.html').write_text(
            build_generic_scene03(d2, diag, img3, t_ph1, t_ph2, t_ph3)
        )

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
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.30) 0%, rgba(17,16,15,0.12) 42%, rgba(17,16,15,0.80) 72%, rgba(17,16,15,0.94) 100%); z-index:10; }}
    #lt {{ position:absolute; left:108px; bottom:88px; z-index:20; max-width:1400px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.16em; color:#fcd34d; text-transform:uppercase; }}
    #lt-title {{ margin-top:10px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:74px; line-height:1.03; }}
    #pins-row {{ position:absolute; left:108px; right:108px; top:190px; z-index:22; display:flex; justify-content:space-between; align-items:flex-start; gap:24px; }}
    .pin {{ flex:0 1 auto; max-width:32%; background:rgba(17,16,15,0.94); border-left:5px solid #fbbf24; padding:16px 24px; font-family:"IBM Plex Mono",monospace; font-size:30px; line-height:1.2; color:#faf6ee; letter-spacing:0.03em; }}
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
      .fromTo("#pin-1", {{ x: -18 }}, {{ x: 0, duration: 0.35, ease: "power3.out" }}, {tp1})
      .fromTo("#pin-2", {{ x: -18 }}, {{ x: 0, duration: 0.35, ease: "power3.out" }}, {tp2})
      .fromTo("#pin-3", {{ x: -18 }}, {{ x: 0, duration: 0.35, ease: "power3.out" }}, {tp3});
    window.__timelines["scene-04"] = tl;
  </script>
</template>
""")

    # Scene 05: Dois planos reais em HD do mundo moderno (2026 / Era da IA)
    # Respeita a duração exata dos clipes (ai-nvidia-gpus-1 = 8.0s; ai-nvidia-gpus-2 = 13.0s)
    d4 = b4['dur']
    max_v1 = max(0.5, dv5a - 0.10)
    max_v2 = max(0.5, dv5b - 0.10)
    min_cut = max(0.5, d4 - max_v2)
    preferred = max(d4 * 0.44, min_cut)
    cut4 = round(min(max_v1, preferred), 2)
    cut4 = round(max(0.50, min(cut4, d4 - 0.50)), 2)
    if d4 - cut4 > dv5b:
        cut4 = round(max(0.50, d4 - dv5b), 2)
        cut4 = round(min(cut4, max_v1), 2)
    dur_v1 = round(min(cut4 + 0.08, dv5a), 2)
    dur_v2 = round(min(d4 - cut4, dv5b), 2)
    if d4 - cut4 > dv5b + 0.05:
        print(f'  [WARN] {fid}-{lang}: cena 5 ({d4:.2f}s) maior que soma dos clipes ({dv5a + dv5b:.2f}s)', file=sys.stderr)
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
    <video id="mod-v1" class="full clip" muted src="assets/video/{v5a}" data-start="0" data-duration="{dur_v1}" data-media-start="0" data-track-index="1" style="z-index:1"></video>
    <video id="mod-v2" class="full clip" muted src="assets/video/{v5b}" data-start="{cut4}" data-hf-media-start-basis="local" data-duration="{dur_v2}" data-media-start="0" data-track-index="2" style="z-index:2"></video>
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

    # Scene 06: Cartela museu em papel quente + marca-d'água do campo + créditos verificados
    d5 = b5['dur']
    fs_s6_title = fit_font(field_title, 1640, 94, 56, 0.50)
    (proj / 'compositions/scene-06.html').write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#faf6ee; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#1c1917; }}
    #watermark {{ position:absolute; right:96px; top:190px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:330px; line-height:0.85; color:#b45309; opacity:0.09; z-index:0; }}
    #wrap {{ position:absolute; left:140px; right:140px; top:250px; z-index:2; }}
    #kicker {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.2em; color:#b45309; text-transform:uppercase; }}
    #title {{ margin-top:20px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:{fs_s6_title}px; line-height:1.0; letter-spacing:-0.02em; color:#1c1917; }}
    #rule {{ margin-top:34px; width:260px; height:5px; background:#d97706; transform-origin:left center; }}
    #next {{ margin-top:34px; font-size:34px; font-weight:600; color:#44403c; }}
    #credits {{ position:absolute; left:140px; right:140px; bottom:74px; z-index:2; font-family:"IBM Plex Mono",monospace; font-size:22px; line-height:1.5; color:#78716c; }}
  </style>
  <div id="root" data-composition-id="scene-06" data-width="1920" data-height="1080">
    <div id="watermark" data-layout-allow-overlap="true">{field['num']:02d}</div>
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
        strict_cats = ('lint', 'layout', 'contrast', 'craft', 'audio')
        errs = sum(j.get(k, {}).get('errorCount', 0) for k in ('lint', 'runtime', 'layout', 'contrast', 'craft', 'audio'))
        warns = sum(j.get(k, {}).get('warningCount', 0) for k in strict_cats)
        if errs > 0 or warns > 0 or res.returncode != 0:
            detail = {k: (j.get(k, {}).get('errorCount', 0), j.get(k, {}).get('warningCount', 0)) for k in ('lint', 'layout', 'contrast', 'craft', 'audio', 'runtime')}
            print(f'  CHECK FAIL {fid}-{lang}: errors={errs} warnings={warns} exit={res.returncode} {detail}', file=sys.stderr)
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
    ap.add_argument('--validate-all', action='store_true', help='Só valida schema/overflow dos 64 scripts e sai')
    args = ap.parse_args()

    data = json.loads((ROOT / 'data/video-scripts-v2.json').read_text())['fields']
    footage_meta = json.loads((ROOT / 'data/footage-v2.json').read_text())
    validated = validate_all_fields(data, verbose=True)
    if args.validate_all:
        return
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
