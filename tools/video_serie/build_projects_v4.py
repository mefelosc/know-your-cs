#!/usr/bin/env python3
"""
build_projects_v4.py — Monta projetos HyperFrames da série documental v4 (Arquivo Vivo)
com 32 diagramas animados bespoke de Cena 3 (zero caixa genérica reciclada), clipes
exclusivos de data/footage-v4.json, voz Google Gemini TTS (Alnilam), tratamento
fílmico oficial via hyperframes media-treatment e validação estrita 0e/0w.
"""
import argparse
import html
import json
import math
import os
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SCRIPTS_V4 = ROOT / "data/video-scripts-v4.json"
FOOTAGE_V4 = ROOT / "data/footage-v4.json"
SERIE = Path.home() / "Videos/kyc-aula/serie-v4"
SHARED_FONTS = SERIE / "shared-fonts"
SHARED_AUDIO = SERIE / "shared-audio"

GRADE_ARCH = '{"preset":"vintage-wash","intensity":0.30,"details":{"vignette":0.14,"grain":0.09,"grainSize":0.20,"grainRoughness":0.6}}'
GRADE_MOD = '{"details":{"vignette":0.11,"grain":0.06,"grainSize":0.18,"grainRoughness":0.55}}'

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
FONT_CSS = ""


def load_font_css() -> str:
    css_p = SHARED_FONTS / "fonts.css"
    if not css_p.exists():
        raise RuntimeError(f"fonts.css ausente em {css_p}; rode setup_v4_assets.py")
    return css_p.read_text(encoding="utf-8")


def esc(s: str) -> str:
    return html.escape("" if s is None else str(s), quote=True)


def fit_font(text: str, max_px: int, base_fs: int = 24, min_fs: int = 13, ratio: float = 0.58) -> int:
    s = str(text or "")
    if not s:
        return base_fs
    if len(s) * base_fs * ratio <= max_px:
        return base_fs
    return max(min_fs, min(base_fs, int(max_px / (len(s) * ratio))))


def trunc(text: str, max_chars: int = 28) -> str:
    s = str(text or "").strip()
    return s if len(s) <= max_chars else s[: max_chars - 1].rstrip() + "…"


def probe_dur(p: Path) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)]
    ).decode().strip()
    return float(out)


def probe_dims(p: Path) -> tuple[int, int]:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", str(p)]
    ).decode().strip()
    w, h = out.split(",")
    return int(w), int(h)


def is_extreme_photo(p: Path) -> bool:
    w, h = probe_dims(p)
    if h == 0:
        return True
    ratio = w / h
    return ratio < 0.85 or ratio > 2.25 or w < 640


def wrap_scene03(d2: float, diag: dict, img_name: str, svg_inner: str, gs_js: str, callout_pos: str = "top-right") -> str:
    """Shared museum blueprint wrapper for ALL 32 bespoke Scene 3 SVG + GSAP engines."""
    fs_hdr = fit_font(diag.get("title", ""), 1460, 56, 38, 0.49)
    p0, p1, p2 = diag["phases"][:3]
    t_ph1 = round(d2 * 0.14, 2)
    t_ph2 = round(d2 * 0.44, 2)
    t_ph3 = round(d2 * 0.72, 2)
    callout = esc(diag.get("callout", ""))
    callout_html = f'<div id="s3-callout" data-layout-ignore="true">{callout}</div>' if callout else ""

    return f"""<template>
  <style>
    {FONT_CSS}
    * {{ margin:0; padding:0; box-sizing:border-box; }}
    #root {{ position:absolute; inset:0; background:#141210; color:#faf6ee; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; }}
    #s3-wm {{ position:absolute; inset:0; width:1920px; height:1080px; object-fit:cover; opacity:0.07; z-index:0; }}
    #s3-grid {{ position:absolute; inset:0; z-index:1; background-image:linear-gradient(rgba(250,246,238,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(250,246,238,0.045) 1px, transparent 1px); background-size:64px 64px; }}
    #s3-hdr {{ position:absolute; left:108px; right:460px; top:56px; z-index:10; }}
    #s3-kicker {{ font-family:"IBM Plex Mono",monospace; font-weight:500; font-size:28px; letter-spacing:0.12em; text-transform:uppercase; color:#fbbf24; }}
    #s3-title {{ margin-top:6px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:{fs_hdr}px; line-height:1.04; color:#faf6ee; }}
    #s3-callout {{ position:absolute; right:108px; top:68px; z-index:12; max-width:380px; padding:12px 20px; background:rgba(28,25,23,0.94); border-left:4px solid #f59e0b; font-family:"IBM Plex Mono",monospace; font-size:20px; line-height:1.3; color:#fde68a; }}
    #s3-stage {{ position:absolute; left:96px; top:198px; width:1728px; height:590px; z-index:10; overflow:visible; }}
    .g-rot {{ transform-box:fill-box; transform-origin:center; }}
    .pop {{ transform-box:fill-box; transform-origin:center; }}
    #s3-steps {{ position:absolute; left:108px; right:108px; bottom:52px; z-index:12; display:flex; gap:36px; }}
    .step {{ flex:1; border-top:3px solid rgba(250,246,238,0.22); padding-top:12px; opacity:0.55; }}
    .step-k {{ font-family:"IBM Plex Mono",monospace; font-weight:600; font-size:28px; letter-spacing:0.06em; text-transform:uppercase; color:#fbbf24; }}
    .step-t {{ margin-top:4px; font-size:28px; font-weight:500; line-height:1.2; color:#faf6ee; }}
  </style>
  <div id="root" data-composition-id="scene-03" data-width="1920" data-height="1080">
    <img id="s3-wm" data-layout-allow-overlap="true" src="assets/img/{esc(img_name)}" alt="" />
    <div id="s3-grid" data-layout-allow-overlap="true"></div>
    <div id="s3-hdr" class="clip" data-start="0" data-duration="{d2}" data-track-index="1">
      <p id="s3-kicker">{esc(diag.get("kicker", ""))}</p>
      <h2 id="s3-title">{esc(diag.get("title", ""))}</h2>
    </div>
    {callout_html}
    <svg id="s3-stage" class="clip" data-start="0" data-duration="{d2}" data-track-index="2" width="1728" height="590" viewBox="0 0 1728 600" xmlns="http://www.w3.org/2000/svg">
      {svg_inner}
    </svg>
    <div id="s3-steps" class="clip" data-start="0" data-duration="{d2}" data-track-index="3">
      <div id="st-1" class="step"><p class="step-k">{esc(p0[0])}</p><p class="step-t">{esc(p0[1])}</p></div>
      <div id="st-2" class="step"><p class="step-k">{esc(p1[0])}</p><p class="step-t">{esc(p1[1])}</p></div>
      <div id="st-3" class="step"><p class="step-k">{esc(p2[0])}</p><p class="step-t">{esc(p2[1])}</p></div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.to("#st-1", {{ opacity: 1, borderTopColor: "#fbbf24", duration: 0.35 }}, {t_ph1})
      .to("#st-2", {{ opacity: 1, borderTopColor: "#fbbf24", duration: 0.35 }}, {t_ph2})
      .to("#st-3", {{ opacity: 1, borderTopColor: "#fbbf24", duration: 0.35 }}, {t_ph3});
    {gs_js}
    window.__timelines["scene-03"] = tl;
  </script>
</template>
"""


def _T(d2: float, frac: float) -> float:
    return round(max(0.05, min(d2 - 0.35, d2 * frac)), 2)


# ---------------------------------------------------------------------------
# 1. curve-plot: ebbinghaus-curve & complexity-race-chart
# ---------------------------------------------------------------------------
def eng_ebbinghaus(d2: float, diag: dict, img_name: str) -> str:
    markers = diag.get("reviewMarkers", ["D1", "D3", "D7"])
    ser = diag.get("series", [])
    lbl_a = esc(ser[0]["label"]) if len(ser) > 0 else "Reread"
    lbl_b = esc(ser[1]["label"]) if len(ser) > 1 else "Spaced"
    xa = esc(diag.get("xAxis", ""))
    ya = esc(diag.get("yAxis", ""))
    svg = f"""
      <line x1="150" y1="68" x2="1590" y2="68" stroke="#faf6ee" stroke-opacity="0.28" stroke-width="1.5"/>
      <line x1="150" y1="268" x2="1590" y2="268" stroke="#faf6ee" stroke-opacity="0.16" stroke-width="1.5"/>
      <line x1="150" y1="468" x2="1590" y2="468" stroke="#faf6ee" stroke-opacity="0.34" stroke-width="2"/>
      <line x1="150" y1="68" x2="150" y2="468" stroke="#faf6ee" stroke-opacity="0.34" stroke-width="2"/>
      <text data-layout-ignore="true" x="126" y="74" text-anchor="end" font-family="IBM Plex Mono" font-size="22" fill="#d6d3d1">100%</text>
      <text data-layout-ignore="true" x="126" y="274" text-anchor="end" font-family="IBM Plex Mono" font-size="22" fill="#d6d3d1">50%</text>
      <text data-layout-ignore="true" x="126" y="474" text-anchor="end" font-family="IBM Plex Mono" font-size="22" fill="#d6d3d1">0%</text>
      <text data-layout-ignore="true" x="1590" y="556" text-anchor="end" font-family="IBM Plex Mono" font-size="20" fill="#a8a29e">{xa}</text>
      <text data-layout-ignore="true" x="150" y="40" font-family="IBM Plex Mono" font-size="20" fill="#a8a29e">{ya}</text>
      <text data-layout-ignore="true" x="420" y="512" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#fde68a">{esc(markers[0] if len(markers)>0 else 'D1')}</text>
      <text data-layout-ignore="true" x="780" y="512" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#fde68a">{esc(markers[1] if len(markers)>1 else 'D3')}</text>
      <text data-layout-ignore="true" x="1180" y="512" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#fde68a">{esc(markers[2] if len(markers)>2 else 'D7')}</text>
      <defs><mask id="eb-mask"><path id="eb-mpath" d="M 150 68 C 240 205 330 280 420 315 C 560 365 780 398 1180 422 C 1360 432 1490 438 1580 442" fill="none" stroke="#fff" stroke-width="24" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/></mask></defs>
      <g mask="url(#eb-mask)"><path d="M 150 68 C 240 205 330 280 420 315 C 560 365 780 398 1180 422 C 1360 432 1490 438 1580 442" fill="none" stroke="#a8a29e" stroke-width="5" stroke-dasharray="12 8"/></g>
      <path id="eb-a" d="M 150 68 C 240 155 330 218 420 245 L 420 88" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linejoin="round" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>
      <path id="eb-b" d="M 420 88 C 540 140 660 176 780 198 L 780 82" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linejoin="round" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>
      <path id="eb-c" d="M 780 82 C 920 116 1050 140 1180 158 L 1180 76" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linejoin="round" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>
      <path id="eb-d" d="M 1180 76 C 1320 90 1460 104 1580 114" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linejoin="round" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>
      <circle id="en1" class="pop" cx="420" cy="88" r="11" fill="#fbbf24" stroke="#faf6ee" stroke-width="2.5" opacity="0"/>
      <circle id="en2" class="pop" cx="780" cy="82" r="11" fill="#fbbf24" stroke="#faf6ee" stroke-width="2.5" opacity="0"/>
      <circle id="en3" class="pop" cx="1180" cy="76" r="11" fill="#fbbf24" stroke="#faf6ee" stroke-width="2.5" opacity="0"/>
      <circle id="en4" class="pop" cx="1580" cy="114" r="12" fill="#fbbf24" stroke="#faf6ee" stroke-width="2.5" opacity="0"/>
      <text id="eb-la" data-layout-ignore="true" x="1570" y="424" text-anchor="end" font-family="Plus Jakarta Sans" font-weight="600" font-size="24" fill="#a8a29e" opacity="0">{lbl_a}</text>
      <text id="eb-lb" data-layout-ignore="true" x="1570" y="54" text-anchor="end" font-family="Plus Jakarta Sans" font-weight="700" font-size="26" fill="#fbbf24" opacity="0">{lbl_b}</text>
    """
    js = f"""
      tl.to("#eb-mpath", {{ strokeDashoffset: 0, duration: 1.8, ease: "power1.inOut" }}, {_T(d2, 0.12)})
        .to("#eb-la", {{ opacity: 1, duration: 0.4 }}, {_T(d2, 0.25)})
        .to("#eb-a", {{ strokeDashoffset: 0, duration: 1.1, ease: "power1.inOut" }}, {_T(d2, 0.36)})
        .to("#en1", {{ opacity: 1, scale: 1.15, duration: 0.28, ease: "back.out(2)" }}, {_T(d2, 0.45)})
        .to("#eb-b", {{ strokeDashoffset: 0, duration: 0.9, ease: "power1.inOut" }}, {_T(d2, 0.50)})
        .to("#en2", {{ opacity: 1, scale: 1.15, duration: 0.28, ease: "back.out(2)" }}, {_T(d2, 0.58)})
        .to("#eb-c", {{ strokeDashoffset: 0, duration: 0.9, ease: "power1.inOut" }}, {_T(d2, 0.63)})
        .to("#en3", {{ opacity: 1, scale: 1.15, duration: 0.28, ease: "back.out(2)" }}, {_T(d2, 0.72)})
        .to("#eb-d", {{ strokeDashoffset: 0, duration: 0.7, ease: "power1.inOut" }}, {_T(d2, 0.76)})
        .to("#en4", {{ opacity: 1, scale: 1.15, duration: 0.28, ease: "back.out(2)" }}, {_T(d2, 0.82)})
        .to("#eb-lb", {{ opacity: 1, duration: 0.4 }}, {_T(d2, 0.66)});
    """
    return wrap_scene03(d2, diag, img_name, svg, js)


def eng_complexity_race(d2: float, diag: dict, img_name: str) -> str:
    xlabels = diag.get("xLabels", ["10", "100", "1k", "1M"])
    ser = diag.get("series", [])
    colors = ["#fbbf24", "#e7e5e4", "#a8a29e", "#d97706"]
    paths = [
        "M 170 468 C 480 462 960 456 1460 448",
        "M 170 468 C 520 420 980 346 1460 280",
        "M 170 468 C 540 390 1000 265 1460 185",
        "M 170 468 C 360 440 480 300 660 66",
    ]
    end_pts = [(1460, 448), (1460, 280), (1460, 185), (660, 66)]
    xs = [170, 600, 1030, 1460]
    parts = [
        '<line x1="170" y1="468" x2="1520" y2="468" stroke="#faf6ee" stroke-opacity="0.35" stroke-width="2"/>',
        '<line x1="170" y1="64" x2="170" y2="468" stroke="#faf6ee" stroke-opacity="0.35" stroke-width="2"/>',
    ]
    for i, xl in enumerate(xlabels[:4]):
        parts.append(f'<line x1="{xs[i]}" y1="64" x2="{xs[i]}" y2="468" stroke="#faf6ee" stroke-opacity="0.08" stroke-width="1"/>')
        parts.append(f'<text data-layout-ignore="true" x="{xs[i]}" y="514" text-anchor="middle" font-family="IBM Plex Mono" font-size="24" fill="#d6d3d1">n = {esc(xl)}</text>')
    js_lines = []
    for idx, s in enumerate(ser[:4]):
        col = colors[idx % len(colors)]
        ex, ey = end_pts[idx]
        dash = ' stroke-dasharray="10 6"' if idx == 3 else ""
        parts.append(f'<path id="cx-{idx}" d="{paths[idx]}" fill="none" stroke="{col}" stroke-width="6"{dash} stroke-linecap="butt" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>')
        parts.append(f'<circle id="cxd-{idx}" class="pop" cx="{ex}" cy="{ey}" r="9" fill="{col}" opacity="0"/>')
        lbl_x = ex + 20 if idx < 3 else ex + 22
        lbl_y = ey + 8
        parts.append(f'<text id="cxl-{idx}" data-layout-ignore="true" x="{lbl_x}" y="{lbl_y}" font-family="IBM Plex Mono" font-weight="600" font-size="26" fill="{col}" opacity="0">{esc(s.get("name",""))}</text>')
        js_lines.append(f'tl.to("#cx-{idx}", {{ strokeDashoffset: 0, duration: 1.5, ease: "power2.out" }}, {_T(d2, 0.14 + idx * 0.14)})')
        js_lines.append(f'tl.to(["#cxd-{idx}", "#cxl-{idx}"], {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.30 + idx * 0.14)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 2. mechanical-gears: positional-gears & fetch-decode-execute-ring
# ---------------------------------------------------------------------------
def _gear_path(cx: float, cy: float, r_outer: float, r_inner: float, teeth: int = 10) -> str:
    pts = []
    for i in range(teeth * 2):
        a0 = (i / (teeth * 2)) * 2 * math.pi
        a1 = ((i + 0.5) / (teeth * 2)) * 2 * math.pi
        r = r_outer if i % 2 == 0 else r_inner
        pts.append(f"{cx + r * math.cos(a0):.1f},{cy + r * math.sin(a0):.1f}")
        pts.append(f"{cx + r * math.cos(a1):.1f},{cy + r * math.sin(a1):.1f}")
    return "M " + " L ".join(pts) + " Z"


def eng_positional_gears(d2: float, diag: dict, img_name: str) -> str:
    gears = diag.get("gears", [])[:4]
    cx_list = [330, 680, 1030, 1380]
    parts = []
    js_lines = []
    for i, g in enumerate(gears):
        cx = cx_list[i]
        cy = 240
        r = 122 if i < 3 else 132
        fill = "#292524" if i < 3 else "#451a03"
        stroke = "#a8a29e" if i < 3 else "#fbbf24"
        parts.append(
            f'<g transform="translate({cx},{cy})"><g id="gr-{i}">'
            f'<path d="{_gear_path(0, 0, r, r-22, 10)}" fill="{fill}" stroke="{stroke}" stroke-width="4"/>'
            f'<circle cx="0" cy="0" r="{r-46}" fill="#141210" stroke="{stroke}" stroke-width="3"/>'
            f'</g></g>'
        )
        parts.append(f'<text data-layout-ignore="true" x="{cx}" y="{cy+16}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="48" fill="#faf6ee">{esc(g.get("value",0))}</text>')
        parts.append(f'<text data-layout-ignore="true" x="{cx}" y="{cy+182}" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#d6d3d1">{esc(trunc(g.get("label",""), 16))}</text>')
        rot = 180 if i % 2 == 0 else -180
        st_rot = _T(d2, 0.10 + (3 - i) * 0.06)
        dur_rot = round(max(1.2, min(d2 * 0.50, d2 - st_rot - 0.55)), 2)
        js_lines.append(f'tl.to("#gr-{i}", {{ rotation: {rot}, svgOrigin: "0 0", duration: {dur_rot}, ease: "power1.inOut" }}, {st_rot})')
        if i > 0:
            parts.append(f'<path id="cy-{i}" d="M {cx-115} 122 Q {cx-175} 52 {cx-235} 122" fill="none" stroke="#fbbf24" stroke-width="4" stroke-dasharray="100 100" stroke-dashoffset="100" pathLength="100"/>')
            js_lines.append(f'tl.to("#cy-{i}", {{ strokeDashoffset: 0, duration: 0.55 }}, {_T(d2, 0.30 + (3-i)*0.10)})')
    # Punched card strip below
    card_lbl = esc(trunc(diag.get("cardStep", ""), 36))
    carry_lbl = esc(trunc(diag.get("carryRule", ""), 36))
    parts.append('<rect x="200" y="458" width="1328" height="84" rx="10" fill="#1c1917" stroke="#78716c" stroke-width="2"/>')
    for hx in range(250, 1480, 72):
        hfill = "#fbbf24" if (hx // 72) % 3 == 0 else "#292524"
        parts.append(f'<rect x="{hx}" y="482" width="22" height="36" rx="4" fill="{hfill}" stroke="#57534e" stroke-width="1.5"/>')
    parts.append(f'<text data-layout-ignore="true" x="200" y="576" font-family="IBM Plex Mono" font-size="20" fill="#fde68a">{carry_lbl}</text>')
    parts.append(f'<text data-layout-ignore="true" x="1528" y="576" text-anchor="end" font-family="IBM Plex Mono" font-size="20" fill="#a8a29e">{card_lbl}</text>')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_fde_ring(d2: float, diag: dict, img_name: str) -> str:
    ring = diag.get("ring", [])[:4]
    cx, cy, R = 864, 290, 210
    coords = [(cx, cy - R), (cx + R + 110, cy), (cx, cy + R), (cx - R - 110, cy)]
    parts = [
        f'<ellipse cx="{cx}" cy="{cy}" rx="{R+110}" ry="{R}" fill="none" stroke="#57534e" stroke-width="4" stroke-dasharray="10 8"/>',
        f'<ellipse id="fde-arc" cx="{cx}" cy="{cy}" rx="{R+110}" ry="{R}" fill="none" stroke="#f59e0b" stroke-width="6" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>',
        f'<circle cx="{cx}" cy="{cy}" r="112" fill="#1c1917" stroke="#fbbf24" stroke-width="3"/>',
        f'<text data-layout-ignore="true" x="{cx}" y="{cy-8}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="24" fill="#fbbf24">CLOCK</text>',
        f'<text data-layout-ignore="true" x="{cx}" y="{cy+26}" text-anchor="middle" font-family="IBM Plex Mono" font-size="18" fill="#d6d3d1">{esc(trunc(diag.get("isaSplit",""), 24))}</text>',
    ]
    js_lines = [f'tl.to("#fde-arc", {{ strokeDashoffset: 0, duration: {round(d2*0.7,2)}, ease: "power1.inOut" }}, {_T(d2, 0.12)})']
    for i, st in enumerate(ring):
        nx, ny = coords[i]
        parts.append(f'<g id="rn-{i}" opacity="0.45"><rect x="{nx-150}" y="{ny-48}" width="300" height="96" rx="14" fill="#292524" stroke="#78716c" stroke-width="2.5"/>'
                     f'<text data-layout-ignore="true" x="{nx}" y="{ny-6}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="#faf6ee">{esc(trunc(st.get("step",""), 16))}</text>'
                     f'<text data-layout-ignore="true" x="{nx}" y="{ny+28}" text-anchor="middle" font-family="IBM Plex Mono" font-size="18" fill="#fde68a">{esc(trunc(st.get("detail",""), 22))}</text></g>')
        js_lines.append(f'tl.to("#rn-{i}", {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.15 + i * 0.18)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 3. funnel-pipeline (encoding, unix pipe, cpython, compiler, browser, 3d)
# ---------------------------------------------------------------------------
def eng_pipeline(d2: float, diag: dict, img_name: str) -> str:
    arch = diag.get("archetype", "")
    stages = diag.get("stages", [])[:5]
    n = len(stages)
    gap = 40
    total_w = 1600
    w = int((total_w - gap * (n - 1)) / n)
    x0 = 64
    is_funnel = arch == "encoding-funnel"
    parts = []
    js_lines = []
    for i, st in enumerate(stages):
        x = x0 + i * (w + gap)
        h = 340 - i * 36 if is_funnel else 250
        y = int(285 - h / 2)
        title = st.get("label") or st.get("name") or ""
        sub = st.get("detail") or st.get("io") or st.get("artifact") or st.get("output") or ""
        badge = st.get("metric") or st.get("budgetMs") or ""
        fs_t = fit_font(title, w - 32, 26, 15, 0.56)
        fs_s = fit_font(sub, w - 32, 19, 13, 0.58)
        stroke = "#fbbf24" if i == n - 1 else "#78716c"
        fill = "#292524" if i % 2 == 0 else "#1c1917"
        parts.append(f'<g id="ps-{i}" opacity="0.40"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{fill}" stroke="{stroke}" stroke-width="2.5"/>')
        parts.append(f'<text data-layout-ignore="true" x="{x+w/2:.1f}" y="{y+38}" text-anchor="middle" font-family="IBM Plex Mono" font-size="18" fill="#fbbf24">0{i+1}</text>')
        parts.append(f'<text data-layout-ignore="true" x="{x+w/2:.1f}" y="{y+h/2-4:.1f}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="{fs_t}" fill="#faf6ee">{esc(trunc(title, 20))}</text>')
        parts.append(f'<text data-layout-ignore="true" x="{x+w/2:.1f}" y="{y+h/2+34:.1f}" text-anchor="middle" font-family="IBM Plex Mono" font-size="{fs_s}" fill="#d6d3d1">{esc(trunc(sub, 24))}</text>')
        if badge:
            parts.append(f'<rect x="{x+24}" y="{y+h-52}" width="{w-48}" height="34" rx="17" fill="#451a03" stroke="#d97706" stroke-width="1.5"/>')
            parts.append(f'<text data-layout-ignore="true" x="{x+w/2:.1f}" y="{y+h-29}" text-anchor="middle" font-family="IBM Plex Mono" font-size="17" fill="#fde68a">{esc(trunc(badge, 18))}</text>')
        parts.append("</g>")
        if i < n - 1:
            ax1 = x + w + 4
            ax2 = x + w + gap - 4
            pipe_sym = "|" if arch == "unix-pipe-flow" else "›"
            parts.append(f'<line id="pa-{i}" x1="{ax1}" y1="285" x2="{ax2}" y2="285" stroke="#f59e0b" stroke-width="5" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>')
            parts.append(f'<text data-layout-ignore="true" x="{(ax1+ax2)/2:.1f}" y="272" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="24" fill="#fbbf24">{pipe_sym}</text>')
            js_lines.append(f'tl.to("#pa-{i}", {{ strokeDashoffset: 0, duration: 0.35 }}, {_T(d2, 0.14 + i * 0.15 + 0.08)})')
        js_lines.append(f'tl.to("#ps-{i}", {{ opacity: 1, duration: 0.38 }}, {_T(d2, 0.12 + i * 0.15)})')

    # Moving amber token across the pipeline
    parts.append(f'<circle id="pipe-tok" cx="{x0+w/2:.1f}" cy="480" r="10" fill="#fbbf24" opacity="0"/>')
    parts.append(f'<line x1="{x0+w/2:.1f}" y1="480" x2="{x0+(n-1)*(w+gap)+w/2:.1f}" y2="480" stroke="#44403c" stroke-width="3"/>')
    js_lines.append(f'tl.fromTo("#pipe-tok", {{ opacity: 1, cx: {x0+w/2:.1f} }}, {{ cx: {x0+(n-1)*(w+gap)+w/2:.1f}, duration: {round(d2*0.68,2)}, ease: "power1.inOut" }}, {_T(d2, 0.12)})')

    # Extra archetype-specific footer bar
    if diag.get("exampleToken"):
        parts.append(f'<rect x="64" y="512" width="1600" height="54" rx="10" fill="#1c1917" stroke="#57534e" stroke-width="1.5"/>')
        parts.append(f'<text data-layout-ignore="true" x="864" y="547" text-anchor="middle" font-family="IBM Plex Mono" font-size="24" fill="#fde68a">{esc(diag["exampleToken"])}</text>')
    elif diag.get("inputSample") or diag.get("outputSample"):
        parts.append(f'<rect x="64" y="512" width="760" height="54" rx="10" fill="#1c1917" stroke="#57534e" stroke-width="1.5"/>')
        parts.append(f'<text data-layout-ignore="true" x="444" y="547" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#e7e5e4">{esc(diag.get("inputSample",""))}</text>')
        parts.append(f'<rect x="904" y="512" width="760" height="54" rx="10" fill="#451a03" stroke="#f59e0b" stroke-width="1.5"/>')
        parts.append(f'<text data-layout-ignore="true" x="1284" y="547" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#fde68a">{esc(diag.get("outputSample",""))}</text>')
    elif diag.get("frameBudgetMs"):
        fb = diag["frameBudgetMs"]
        parts.append(f'<rect x="64" y="516" width="1600" height="44" rx="8" fill="#1c1917" stroke="#57534e" stroke-width="1.5"/>')
        parts.append(f'<rect id="fb-fill" x="68" y="520" width="10" height="36" rx="6" fill="#d97706"/>')
        parts.append(f'<text data-layout-ignore="true" x="864" y="545" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="21" fill="#faf6ee">FRAME BUDGET · {esc(fb)} ms (60 fps)</text>')
        js_lines.append(f'tl.to("#fb-fill", {{ attr: {{ width: 1592 }}, duration: {round(d2*0.65,2)}, ease: "power1.out" }}, {_T(d2, 0.14)})')

    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 4. layered-stack (ten-station-elevator, nand-to-alu, container-vs-vm, atlas cutaway)
# ---------------------------------------------------------------------------
def eng_elevator(d2: float, diag: dict, img_name: str) -> str:
    layers = diag.get("layers", [])[:10]
    parts = ['<rect x="260" y="34" width="110" height="528" rx="10" fill="#1c1917" stroke="#78716c" stroke-width="2.5"/>']
    parts.append('<rect id="elev-car" x="272" y="502" width="86" height="42" rx="6" fill="#f59e0b"/>')
    js_lines = [f'tl.to("#elev-car", {{ attr: {{ y: 46 }}, duration: {round(d2*0.74,2)}, ease: "power1.inOut" }}, {_T(d2, 0.12)})']
    # Bottom (hardware=0) to Top (pixel=9)
    n = len(layers)
    for i, lbl in enumerate(layers):
        row_idx = n - 1 - i
        y = 40 + row_idx * 52
        fs = fit_font(lbl, 960, 22, 16, 0.56)
        parts.append(f'<g id="el-{i}" opacity="0.38"><rect x="420" y="{y}" width="1040" height="44" rx="8" fill="#292524" stroke="#57534e" stroke-width="1.5"/>'
                     f'<text data-layout-ignore="true" x="454" y="{y+29}" font-family="IBM Plex Mono" font-size="{fs}" fill="#faf6ee">{esc(trunc(lbl, 44))}</text>'
                     f'<line x1="370" y1="{y+22}" x2="420" y2="{y+22}" stroke="#fbbf24" stroke-width="2.5"/></g>')
        js_lines.append(f'tl.to("#el-{i}", {{ opacity: 1, duration: 0.25 }}, {_T(d2, 0.12 + (i / max(1, n)) * 0.70)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_ladder(d2: float, diag: dict, img_name: str) -> str:
    steps = diag.get("steps", [])[:6]
    n = len(steps)
    parts = []
    js_lines = []
    for i, s in enumerate(steps):
        x = 90 + i * 238
        y = 472 - i * 76
        w = 340
        h = 62
        stroke = "#fbbf24" if i == n - 1 else "#78716c"
        fill = "#451a03" if i == n - 1 else "#292524"
        parts.append(f'<g id="ld-{i}" opacity="0.35"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{fill}" stroke="{stroke}" stroke-width="2.5"/>'
                     f'<text data-layout-ignore="true" x="{x+22}" y="{y+39}" font-family="IBM Plex Mono" font-weight="600" font-size="{fit_font(s, w-40, 22, 14, 0.58)}" fill="#faf6ee">{esc(trunc(s, 28))}</text></g>')
        if i < n - 1:
            parts.append(f'<line id="ldl-{i}" x1="{x+w/2:.0f}" y1="{y}" x2="{x+w/2:.0f}" y2="{y-14}" stroke="#f59e0b" stroke-width="4" opacity="0"/>')
            js_lines.append(f'tl.to("#ldl-{i}", {{ opacity: 1, duration: 0.2 }}, {_T(d2, 0.16 + i * 0.12)})')
        js_lines.append(f'tl.to("#ld-{i}", {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.12 + i * 0.12)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_container_vs_vm(d2: float, diag: dict, img_name: str) -> str:
    cols = diag.get("columns", [])[:2]
    trade = diag.get("tradeoffLabels", ["", ""])
    parts = []
    js_lines = []
    for ci, col in enumerate(cols):
        bx = 160 if ci == 0 else 940
        cw = 620
        layers = col.get("layers", [])[:5]
        accent = "#a8a29e" if ci == 0 else "#fbbf24"
        parts.append(f'<text data-layout-ignore="true" x="{bx+cw/2:.0f}" y="68" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="30" fill="{accent}">{esc(col.get("label",""))}</text>')
        for li, lbl in enumerate(layers):
            y = 104 + li * 82
            fill = "#451a03" if (ci == 1 and li in (1, 2)) else "#292524"
            stroke = "#f59e0b" if (ci == 1 and li < 3) else "#57534e"
            parts.append(f'<g id="cv-{ci}-{li}" opacity="0.35"><rect x="{bx}" y="{y}" width="{cw}" height="68" rx="10" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
                         f'<text data-layout-ignore="true" x="{bx+cw/2:.0f}" y="{y+42}" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#faf6ee">{esc(trunc(lbl, 34))}</text></g>')
            js_lines.append(f'tl.to("#cv-{ci}-{li}", {{ opacity: 1, duration: 0.28 }}, {_T(d2, 0.12 + ci * 0.22 + li * 0.08)})')
        if ci < len(trade) and trade[ci]:
            parts.append(f'<text data-layout-ignore="true" x="{bx+cw/2:.0f}" y="556" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="21" fill="{accent}">{esc(trunc(trade[ci], 34))}</text>')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_atlas_cutaway(d2: float, diag: dict, img_name: str) -> str:
    layers = diag.get("layers", [])[:6]
    parts = ['<rect id="scan-beam" x="150" y="486" width="1428" height="72" rx="12" fill="#f59e0b" fill-opacity="0.16" stroke="#fbbf24" stroke-width="2.5"/>']
    js_lines = [f'tl.to("#scan-beam", {{ attr: {{ y: 56 }}, duration: {round(d2*0.72,2)}, ease: "power1.inOut" }}, {_T(d2, 0.12)})']
    for i, ly in enumerate(layers):
        y = 56 + i * 84
        parts.append(f'<g id="at-{i}" opacity="0.45"><rect x="170" y="{y}" width="1388" height="68" rx="10" fill="#1c1917" stroke="#57534e" stroke-width="2"/>'
                     f'<text data-layout-ignore="true" x="210" y="{y+42}" font-family="IBM Plex Mono" font-weight="600" font-size="22" fill="#fbbf24">{esc(ly.get("part",""))}</text>'
                     f'<text data-layout-ignore="true" x="430" y="{y+43}" font-family="Plus Jakarta Sans" font-weight="700" font-size="27" fill="#faf6ee">{esc(trunc(ly.get("name",""), 36))}</text></g>')
        rev_idx = len(layers) - 1 - i
        js_lines.append(f'tl.to("#at-{rev_idx}", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.12 + i * 0.11)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 5. scale-zoom-transistor: cmos-switch-zoom
# ---------------------------------------------------------------------------
def eng_cmos_zoom(d2: float, diag: dict, img_name: str) -> str:
    levels = diag.get("levels", [])[:4]
    cx_base = 420
    cy_base = 285
    radii = [235, 170, 108, 52]
    parts = []
    js_lines = []
    for i, lv in enumerate(levels):
        r = radii[i]
        stroke = "#fbbf24" if i == 3 else "#78716c"
        fill = "#451a03" if i == 3 else ("#1c1917" if i % 2 == 0 else "#292524")
        parts.append(f'<circle id="zm-{i}" class="pop" cx="{cx_base}" cy="{cy_base}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="3" opacity="0.35"/>')
        ly = 110 + i * 116
        parts.append(f'<line x1="{cx_base+r*0.72:.0f}" y1="{cy_base-r*0.25 if i<2 else cy_base:.0f}" x2="780" y2="{ly+24}" stroke="{stroke}" stroke-width="2" stroke-dasharray="6 4"/>')
        parts.append(f'<g id="zml-{i}" opacity="0.38"><rect x="780" y="{ly-12}" width="440" height="72" rx="10" fill="#292524" stroke="{stroke}" stroke-width="2"/>'
                     f'<text data-layout-ignore="true" x="808" y="{ly+20}" font-family="IBM Plex Mono" font-weight="600" font-size="22" fill="#fbbf24">{esc(lv.get("scale",""))}</text>'
                     f'<text data-layout-ignore="true" x="808" y="{ly+48}" font-family="Plus Jakarta Sans" font-size="22" fill="#faf6ee">{esc(trunc(lv.get("label",""), 26))}</text></g>')
        js_lines.append(f'tl.to(["#zm-{i}", "#zml-{i}"], {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.12 + i * 0.16)})')
    # CMOS pair schematic on right
    parts.append('<rect x="1280" y="96" width="380" height="390" rx="14" fill="#1c1917" stroke="#fbbf24" stroke-width="2.5"/>')
    parts.append('<text data-layout-ignore="true" x="1470" y="138" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="22" fill="#fbbf24">CMOS PAIR</text>')
    parts.append('<rect id="sw-p" x="1350" y="176" width="240" height="74" rx="10" fill="#451a03" stroke="#fbbf24" stroke-width="2"/>')
    parts.append('<text data-layout-ignore="true" x="1470" y="220" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#faf6ee">pMOS · ON (1)</text>')
    parts.append('<rect id="sw-n" x="1350" y="300" width="240" height="74" rx="10" fill="#292524" stroke="#78716c" stroke-width="2"/>')
    parts.append('<text data-layout-ignore="true" x="1470" y="344" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#a8a29e">nMOS · OFF</text>')
    parts.append(f'<text data-layout-ignore="true" x="1470" y="446" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" fill="#fde68a">{esc(diag.get("voltageDrop",""))}</text>')
    js_lines.append(f'tl.to("#sw-p", {{ fill: "#292524", stroke: "#78716c", duration: 0.35 }}, {_T(d2, 0.56)})')
    js_lines.append(f'tl.to("#sw-n", {{ fill: "#451a03", stroke: "#fbbf24", duration: 0.35 }}, {_T(d2, 0.56)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 6. memory-frame-map (register-stack-frame, memory-layout-map, virtual-memory-scheduler)
# ---------------------------------------------------------------------------
def eng_register_stack(d2: float, diag: dict, img_name: str) -> str:
    regs = diag.get("registers", [])[:4]
    frames = diag.get("stackFrame", [])[:4]
    two_p = diag.get("twoPass", [])
    parts = [
        '<text data-layout-ignore="true" x="430" y="64" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="24" fill="#fbbf24">REGISTERS</text>',
        '<text data-layout-ignore="true" x="1290" y="64" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="24" fill="#fbbf24">STACK FRAME</text>',
    ]
    js_lines = []
    for i, r in enumerate(regs):
        y = 98 + i * 92
        parts.append(f'<g id="rg-{i}" opacity="0.4"><rect x="110" y="{y}" width="640" height="72" rx="10" fill="#292524" stroke="#57534e" stroke-width="2"/>'
                     f'<text data-layout-ignore="true" x="148" y="{y+44}" font-family="IBM Plex Mono" font-weight="700" font-size="26" fill="#fbbf24">{esc(r.get("name",""))}</text>'
                     f'<text data-layout-ignore="true" x="260" y="{y+44}" font-family="Plus Jakarta Sans" font-size="24" fill="#faf6ee">{esc(trunc(r.get("role",""), 28))}</text></g>')
        js_lines.append(f'tl.to("#rg-{i}", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.12 + i * 0.10)})')
    for i, fr in enumerate(frames):
        y = 98 + i * 92
        stroke = "#fbbf24" if i == 3 else "#78716c"
        parts.append(f'<g id="sf-{i}" opacity="0.4"><rect x="970" y="{y}" width="640" height="72" rx="10" fill="#1c1917" stroke="{stroke}" stroke-width="2"/>'
                     f'<text data-layout-ignore="true" x="1008" y="{y+44}" font-family="IBM Plex Mono" font-weight="600" font-size="24" fill="#fde68a">{esc(fr.get("offset",""))}</text>'
                     f'<text data-layout-ignore="true" x="1130" y="{y+44}" font-family="Plus Jakarta Sans" font-size="24" fill="#faf6ee">{esc(trunc(fr.get("label",""), 26))}</text></g>')
        js_lines.append(f'tl.to("#sf-{i}", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.28 + i * 0.11)})')
    parts.append('<line x1="750" y1="226" x2="970" y2="226" stroke="#f59e0b" stroke-width="4" stroke-dasharray="10 6"/>')
    for idx, tp in enumerate(two_p[:2]):
        bx = 110 + idx * 780
        parts.append(f'<rect x="{bx}" y="492" width="720" height="62" rx="10" fill="#451a03" stroke="#d97706" stroke-width="2"/>')
        parts.append(f'<text data-layout-ignore="true" x="{bx+360}" y="531" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#fde68a">{esc(trunc(tp, 38))}</text>')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_memory_layout(d2: float, diag: dict, img_name: str) -> str:
    segs = diag.get("segments", [])[:4]
    parts = [
        '<text data-layout-ignore="true" x="864" y="54" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" fill="#a8a29e">0xFFFFFFFF (HIGH)</text>',
        '<text data-layout-ignore="true" x="864" y="566" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" fill="#a8a29e">0x00000000 (LOW)</text>',
    ]
    js_lines = []
    for i, s in enumerate(segs):
        y = 84 + i * 116
        dtxt = s.get("dir", "")
        arrow = "↓" if dtxt in ("desce", "down") else ("↑" if dtxt in ("sobe", "up") else "■")
        fill = "#451a03" if arrow != "■" else "#292524"
        stroke = "#fbbf24" if arrow != "■" else "#78716c"
        parts.append(f'<g id="ml-{i}" opacity="0.4"><rect x="330" y="{y}" width="1068" height="92" rx="12" fill="{fill}" stroke="{stroke}" stroke-width="2.5"/>'
                     f'<text data-layout-ignore="true" x="378" y="{y+56}" font-family="IBM Plex Mono" font-weight="700" font-size="30" fill="#fbbf24">{esc(s.get("name","").upper())}  {arrow}</text>'
                     f'<text data-layout-ignore="true" x="1352" y="{y+56}" text-anchor="end" font-family="Plus Jakarta Sans" font-size="25" fill="#faf6ee">{esc(trunc(s.get("note",""), 32))}</text></g>')
        js_lines.append(f'tl.to("#ml-{i}", {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.14 + i * 0.16)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_vm_scheduler(d2: float, diag: dict, img_name: str) -> str:
    segs = diag.get("segments", [])[:4]
    tline = diag.get("timeline", [])[:4]
    parts = [
        '<text data-layout-ignore="true" x="450" y="58" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="22" fill="#fbbf24">VIRTUAL MEMORY (MMU)</text>',
        '<text data-layout-ignore="true" x="1290" y="58" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="22" fill="#fbbf24">CPU SCHEDULER</text>',
    ]
    js_lines = []
    for i, s in enumerate(segs):
        y = 88 + i * 108
        parts.append(f'<g id="vm-{i}" opacity="0.4"><rect x="86" y="{y}" width="728" height="86" rx="10" fill="#292524" stroke="#78716c" stroke-width="2"/>'
                     f'<text data-layout-ignore="true" x="116" y="{y+36}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="#faf6ee">{esc(trunc(s.get("label",""), 22))}</text>'
                     f'<text data-layout-ignore="true" x="116" y="{y+66}" font-family="IBM Plex Mono" font-size="18" fill="#d6d3d1">{esc(trunc(s.get("role",""), 28))}</text>'
                     f'<rect x="650" y="{y+20}" width="136" height="44" rx="8" fill="#451a03" stroke="#d97706" stroke-width="1.5"/>'
                     f'<text data-layout-ignore="true" x="718" y="{y+49}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="18" fill="#fde68a">{esc(s.get("perm",""))}</text></g>')
        js_lines.append(f'tl.to("#vm-{i}", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.12 + i * 0.11)})')
    # Gantt bars right
    total_bar = 710
    for i, t in enumerate(tline):
        bx = 918 + int((t.get("start", 0) / 85.0) * total_bar)
        bw = max(90, int((t.get("dur", 20) / 85.0) * total_bar))
        by = 120 + i * 96
        col = "#f59e0b" if "Espera" not in t.get("state", "") and "Wait" not in t.get("state", "") else "#57534e"
        parts.append(f'<text data-layout-ignore="true" x="918" y="{by-10}" font-family="IBM Plex Mono" font-size="20" fill="#fde68a">{esc(t.get("pid",""))} · {esc(trunc(t.get("state",""), 18))}</text>')
        parts.append(f'<rect x="918" y="{by}" width="{total_bar}" height="44" rx="8" fill="#1c1917" stroke="#44403c" stroke-width="1.5"/>')
        parts.append(f'<rect id="gb-{i}" x="{bx}" y="{by+4}" width="0" height="36" rx="6" fill="{col}"/>')
        js_lines.append(f'tl.to("#gb-{i}", {{ attr: {{ width: {bw} }}, duration: 0.55, ease: "power2.out" }}, {_T(d2, 0.22 + i * 0.14)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 7. graph-dag-tree (math-bridge-graph, language-family-tree, git-commit-dag)
# ---------------------------------------------------------------------------
def eng_math_bridge(d2: float, diag: dict, img_name: str) -> str:
    nodes = diag.get("nodes", [])[:5]
    parts = []
    js_lines = []
    for i, nd in enumerate(nodes):
        y = 74 + i * 98
        parts.append(f'<g id="mb-{i}" opacity="0.38"><rect x="110" y="{y}" width="440" height="72" rx="12" fill="#292524" stroke="#fbbf24" stroke-width="2.5"/>'
                     f'<text data-layout-ignore="true" x="330" y="{y+45}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="27" fill="#faf6ee">{esc(trunc(nd.get("label",""), 22))}</text>'
                     f'<rect x="1178" y="{y}" width="440" height="72" rx="12" fill="#1c1917" stroke="#a8a29e" stroke-width="2"/>'
                     f'<text data-layout-ignore="true" x="1398" y="{y+45}" text-anchor="middle" font-family="IBM Plex Mono" font-size="24" fill="#fde68a">{esc(trunc(nd.get("target",""), 24))}</text></g>')
        parts.append(f'<path id="mbe-{i}" d="M 550 {y+36} C 780 {y+36} 948 {y+36} 1178 {y+36}" fill="none" stroke="#f59e0b" stroke-width="5" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>')
        js_lines.append(f'tl.to("#mb-{i}", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.12 + i * 0.13)})')
        js_lines.append(f'tl.to("#mbe-{i}", {{ strokeDashoffset: 0, duration: 0.55 }}, {_T(d2, 0.18 + i * 0.13)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_lang_tree(d2: float, diag: dict, img_name: str) -> str:
    nodes = diag.get("nodes", [])
    edges = diag.get("edges", [])
    col_x = {0: 150, 1: 520, 2: 920, 3: 1380}
    col_buckets: dict[int, list[dict]] = {}
    for nd in nodes:
        col_buckets.setdefault(nd.get("col", 0), []).append(nd)
    pos = {}
    for c, lst in col_buckets.items():
        step = 480 / (len(lst) + 1)
        for i, nd in enumerate(lst):
            pos[nd["id"]] = (col_x.get(c, 150), int(48 + step * (i + 1)))
    parts = []
    js_lines = []
    for ei, ed in enumerate(edges):
        a, b = ed[0], ed[1]
        if a in pos and b in pos:
            x1, y1 = pos[a]
            x2, y2 = pos[b]
            parts.append(f'<path id="lte-{ei}" d="M {x1+110} {y1} C {(x1+x2)/2:.0f} {y1} {(x1+x2)/2:.0f} {y2} {x2-110} {y2}" fill="none" stroke="#f59e0b" stroke-width="4" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>')
            js_lines.append(f'tl.to("#lte-{ei}", {{ strokeDashoffset: 0, duration: 0.55 }}, {_T(d2, 0.18 + ei * 0.10)})')
    for ni, nd in enumerate(nodes):
        x, y = pos[nd["id"]]
        parts.append(f'<g id="ltn-{ni}" opacity="0.35"><rect x="{x-115}" y="{y-36}" width="230" height="72" rx="12" fill="#292524" stroke="#fbbf24" stroke-width="2.5"/>'
                     f'<text data-layout-ignore="true" x="{x}" y="{y+9}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="{fit_font(nd.get("label",""), 200, 21, 14, 0.58)}" fill="#faf6ee">{esc(trunc(nd.get("label",""), 18))}</text></g>')
        js_lines.append(f'tl.to("#ltn-{ni}", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.10 + nd.get("col",0) * 0.15)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_git_dag(d2: float, diag: dict, img_name: str) -> str:
    commits = diag.get("commits", [])[:5]
    objs = diag.get("objects", ["blob", "tree", "commit"])
    coords = {"a1f": (210, 290), "b4c": (520, 290), "c7e": (880, 155), "d92": (880, 415), "e05": (1270, 290)}
    pos = {}
    for i, c in enumerate(commits):
        pos[c["id"]] = coords.get(c["id"], (210 + i * 265, 290))
    parts = []
    js_lines = []
    for ei, ed in enumerate(diag.get("edges", [])):
        if ed[0] in pos and ed[1] in pos:
            x1, y1 = pos[ed[0]]
            x2, y2 = pos[ed[1]]
            parts.append(f'<path id="ge-{ei}" d="M {x1} {y1} C {(x1+x2)/2:.0f} {y1} {(x1+x2)/2:.0f} {y2} {x2} {y2}" fill="none" stroke="#f59e0b" stroke-width="6" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>')
            js_lines.append(f'tl.to("#ge-{ei}", {{ strokeDashoffset: 0, duration: 0.5 }}, {_T(d2, 0.15 + ei * 0.10)})')
    for i, c in enumerate(commits):
        x, y = pos[c["id"]]
        fill = "#451a03" if c.get("branch") else "#292524"
        parts.append(f'<g id="gc-{i}" class="pop" opacity="0.3"><circle cx="{x}" cy="{y}" r="42" fill="{fill}" stroke="#fbbf24" stroke-width="4"/>'
                     f'<text data-layout-ignore="true" x="{x}" y="{y+8}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="22" fill="#faf6ee">{esc(c["id"])}</text>'
                     f'<text data-layout-ignore="true" x="{x}" y="{y+74}" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="22" fill="#d6d3d1">{esc(trunc(c.get("label",""), 16))}</text></g>')
        js_lines.append(f'tl.to("#gc-{i}", {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.12 + i * 0.12)})')
    # Object pills bottom
    for oi, ob in enumerate(objs[:3]):
        ox = 440 + oi * 310
        parts.append(f'<rect x="{ox}" y="512" width="240" height="52" rx="26" fill="#1c1917" stroke="#a8a29e" stroke-width="2"/>')
        parts.append(f'<text data-layout-ignore="true" x="{ox+120}" y="546" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#fde68a">{esc(ob)}</text>')
    # HEAD badge moving
    parts.append('<g id="head-tag"><rect x="1355" y="264" width="136" height="52" rx="10" fill="#f59e0b"/><text data-layout-ignore="true" x="1423" y="298" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="24" fill="#11100f">HEAD</text></g>')
    js_lines.append(f'tl.fromTo("#head-tag", {{ opacity: 0, x: -24 }}, {{ opacity: 1, x: 0, duration: 0.4 }}, {_T(d2, 0.68)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 8. concentric-rings: chomsky-complexity-rings
# ---------------------------------------------------------------------------
def eng_chomsky(d2: float, diag: dict, img_name: str) -> str:
    rings = diag.get("rings", [])[:4]
    cx, cy = 540, 294
    rads = [96, 156, 218, 278]
    fills = ["#451a03", "#2d1a0b", "#1c1917", "#141210"]
    parts = []
    js_lines = []
    for i in range(len(rings) - 1, -1, -1):
        rg = rings[i]
        r = rads[i]
        stroke = "#fbbf24" if i == 0 else ("#d97706" if i == 3 else "#78716c")
        parts.append(f'<circle id="cr-{i}" class="pop" cx="{cx}" cy="{cy}" r="{r}" fill="{fills[i]}" stroke="{stroke}" stroke-width="3" opacity="0.25"/>')
        js_lines.append(f'tl.to("#cr-{i}", {{ opacity: 1, duration: 0.4 }}, {_T(d2, 0.12 + i * 0.16)})')
    for i, rg in enumerate(rings):
        ly = 104 + i * 116
        parts.append(f'<g id="crl-{i}" opacity="0.35"><rect x="940" y="{ly}" width="690" height="84" rx="12" fill="#292524" stroke="#78716c" stroke-width="2"/>'
                     f'<text data-layout-ignore="true" x="976" y="{ly+36}" font-family="Plus Jakarta Sans" font-weight="700" font-size="27" fill="#fbbf24">{esc(trunc(rg.get("label",""), 28))}</text>'
                     f'<text data-layout-ignore="true" x="976" y="{ly+66}" font-family="IBM Plex Mono" font-size="20" fill="#e7e5e4">{esc(trunc(rg.get("model",""), 32))}</text>'
                     f'<line x1="{cx+rads[i]*0.82:.0f}" y1="{cy}" x2="940" y2="{ly+42}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/></g>')
        js_lines.append(f'tl.to("#crl-{i}", {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.16 + i * 0.16)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 9. network-protocol-flow (packet-encapsulation-hop, tls-handshake, raft)
# ---------------------------------------------------------------------------
def eng_packet_hop(d2: float, diag: dict, img_name: str) -> str:
    layers = diag.get("layers", [])[:4]
    hops = diag.get("hops", [])[:5]
    parts = []
    js_lines = []
    # Nested Russian-doll header boxes on top
    for i, ly in enumerate(layers):
        pad = i * 32
        x = 180 + pad * 2.2
        w = 1368 - pad * 4.4
        y = 32 + i * 44
        h = 224 - i * 44
        fill = "#451a03" if i == 3 else "#1c1917"
        stroke = "#fbbf24" if i in (0, 3) else "#78716c"
        parts.append(f'<g id="pk-{i}" opacity="0.4"><rect x="{x:.0f}" y="{y}" width="{w:.0f}" height="{h}" rx="12" fill="{fill}" stroke="{stroke}" stroke-width="2.5"/>'
                     f'<text data-layout-ignore="true" x="{x+24:.0f}" y="{y+31}" font-family="IBM Plex Mono" font-weight="600" font-size="20" fill="#fbbf24">{esc(ly.get("code",""))} · {esc(trunc(ly.get("label",""), 20))}</text>'
                     f'<text data-layout-ignore="true" x="{x+w-24:.0f}" y="{y+31}" text-anchor="end" font-family="IBM Plex Mono" font-size="18" fill="#d6d3d1">{esc(trunc(ly.get("header",""), 22))}</text></g>')
        js_lines.append(f'tl.to("#pk-{i}", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.12 + i * 0.10)})')
    # Subsea hop arc bottom
    parts.append('<path id="hop-arc" d="M 180 416 Q 864 336 1548 416" fill="none" stroke="#f59e0b" stroke-width="5" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>')
    js_lines.append(f'tl.to("#hop-arc", {{ strokeDashoffset: 0, duration: {round(d2*0.6,2)} }}, {_T(d2, 0.25)})')
    xs = [180, 522, 864, 1206, 1548]
    for i, hp in enumerate(hops):
        hx = xs[i]
        parts.append(f'<g id="hp-{i}" opacity="0.4"><circle cx="{hx}" cy="416" r="24" fill="#292524" stroke="#fbbf24" stroke-width="3"/>'
                     f'<text data-layout-ignore="true" x="{hx}" y="476" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="22" fill="#faf6ee">{esc(trunc(hp.get("node",""), 16))}</text>'
                     f'<text data-layout-ignore="true" x="{hx}" y="508" text-anchor="middle" font-family="IBM Plex Mono" font-size="18" fill="#fde68a">{esc(hp.get("latency",""))}</text></g>')
        js_lines.append(f'tl.to("#hp-{i}", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.24 + i * 0.12)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_tls_handshake(d2: float, diag: dict, img_name: str) -> str:
    actors = diag.get("actors", [])[:2]
    steps = diag.get("steps", [])[:4]
    lx, rx = 380, 1348
    parts = [
        f'<line x1="{lx}" y1="120" x2="{lx}" y2="546" stroke="#78716c" stroke-width="4" stroke-dasharray="8 8"/>',
        f'<line x1="{rx}" y1="120" x2="{rx}" y2="546" stroke="#78716c" stroke-width="4" stroke-dasharray="8 8"/>',
    ]
    for ax, ac in [(lx, actors[0] if len(actors) > 0 else {}), (rx, actors[1] if len(actors) > 1 else {})]:
        parts.append(f'<rect x="{ax-210}" y="30" width="420" height="84" rx="14" fill="#292524" stroke="#fbbf24" stroke-width="2.5"/>')
        parts.append(f'<text data-layout-ignore="true" x="{ax}" y="68" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="#faf6ee">{esc(ac.get("label",""))}</text>')
        parts.append(f'<text data-layout-ignore="true" x="{ax}" y="98" text-anchor="middle" font-family="IBM Plex Mono" font-size="18" fill="#fde68a">{esc(trunc(ac.get("role",""), 28))}</text>')
    js_lines = []
    for i, st in enumerate(steps):
        y = 178 + i * 96
        fwd = st.get("from", "cli") == (actors[0].get("id", "cli") if actors else "cli")
        x1, x2 = (lx + 16, rx - 16) if fwd else (rx - 16, lx + 16)
        col = "#fbbf24" if i == 3 else "#e7e5e4"
        parts.append(f'<line id="tl-{i}" x1="{x1}" y1="{y}" x2="{x2}" y2="{y+18}" stroke="{col}" stroke-width="5" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>')
        parts.append(f'<g id="tlt-{i}" opacity="0"><rect x="614" y="{y-28}" width="500" height="58" rx="10" fill="#1c1917" stroke="{col}" stroke-width="2"/>'
                     f'<text data-layout-ignore="true" x="864" y="{y}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="20" fill="{col}">{esc(st.get("seq",""))} · {esc(trunc(st.get("message",""), 26))}</text>'
                     f'<text data-layout-ignore="true" x="864" y="{y+22}" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="16" fill="#d6d3d1">{esc(trunc(st.get("note",""), 32))}</text></g>')
        js_lines.append(f'tl.to("#tl-{i}", {{ strokeDashoffset: 0, duration: 0.5 }}, {_T(d2, 0.14 + i * 0.18)})')
        js_lines.append(f'tl.to("#tlt-{i}", {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.20 + i * 0.18)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_raft_cluster(d2: float, diag: dict, img_name: str) -> str:
    nodes = diag.get("nodes", [])[:5]
    # Pentagon cluster split: quorum left (3) vs partitioned right (2)
    coords = [(410, 175), (210, 395), (610, 395), (1180, 210), (1380, 395)]
    parts = [
        '<rect x="70" y="64" width="700" height="446" rx="20" fill="#1c1917" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="10 6"/>',
        '<text data-layout-ignore="true" x="420" y="100" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" fill="#fbbf24">QUORUM (3 / 5)</text>',
        '<line x1="880" y1="64" x2="880" y2="510" stroke="#78716c" stroke-width="4" stroke-dasharray="12 12"/>',
        '<text data-layout-ignore="true" x="880" y="544" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" fill="#a8a29e">PARTITION</text>',
        '<line id="rf-1" x1="410" y1="225" x2="255" y2="355" stroke="#f59e0b" stroke-width="5" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>',
        '<line id="rf-2" x1="410" y1="225" x2="565" y2="355" stroke="#f59e0b" stroke-width="5" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>',
    ]
    js_lines = [
        f'tl.to("#rf-1", {{ strokeDashoffset: 0, duration: 0.6 }}, {_T(d2, 0.25)})',
        f'tl.to("#rf-2", {{ strokeDashoffset: 0, duration: 0.6 }}, {_T(d2, 0.35)})',
    ]
    for i, nd in enumerate(nodes):
        nx, ny = coords[i]
        is_leader = i == 0
        is_part = i >= 3
        stroke = "#fbbf24" if is_leader else ("#57534e" if is_part else "#d6d3d1")
        fill = "#451a03" if is_leader else "#292524"
        parts.append(f'<g id="rf-{i}-n" opacity="{0.5 if is_part else 0.4}"><circle cx="{nx}" cy="{ny}" r="66" fill="{fill}" stroke="{stroke}" stroke-width="4"/>'
                     f'<text data-layout-ignore="true" x="{nx}" y="{ny-10}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="#faf6ee">{esc(nd.get("label",""))}</text>'
                     f'<text data-layout-ignore="true" x="{nx}" y="{ny+18}" text-anchor="middle" font-family="IBM Plex Mono" font-size="17" fill="#fde68a">{esc(trunc(nd.get("role",""), 14))}</text>'
                     f'<text data-layout-ignore="true" x="{nx}" y="{ny+40}" text-anchor="middle" font-family="IBM Plex Mono" font-size="16" fill="#a8a29e">{esc(nd.get("term",""))} · {esc(nd.get("log",""))}</text></g>')
        js_lines.append(f'tl.to("#rf-{i}-n", {{ opacity: {0.55 if is_part else 1}, duration: 0.3 }}, {_T(d2, 0.12 + i * 0.10)})')
    # State legend right bottom
    for si, st in enumerate(diag.get("states", [])[:3]):
        sx = 970 + si * 235
        parts.append(f'<text data-layout-ignore="true" x="{sx}" y="520" font-family="IBM Plex Mono" font-size="17" fill="#d6d3d1">{esc(st.get("label",""))}</text>')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 10. storage-btree-wal: btree-wal-engine
# ---------------------------------------------------------------------------
def eng_btree_wal(d2: float, diag: dict, img_name: str) -> str:
    tree = diag.get("tree", [])[:3]
    log = diag.get("log", [])[:4]
    parts = [
        '<text data-layout-ignore="true" x="390" y="64" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="23" fill="#fbbf24">WAL JOURNAL (APPEND-ONLY)</text>',
        '<text data-layout-ignore="true" x="1280" y="64" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="23" fill="#fbbf24">B+TREE INDEX</text>',
    ]
    js_lines = []
    for i, lg in enumerate(log):
        y = 104 + i * 102
        stroke = "#fbbf24" if i == len(log) - 1 else "#57534e"
        fill = "#451a03" if i == len(log) - 1 else "#292524"
        parts.append(f'<g id="wl-{i}" opacity="0.3"><rect x="86" y="{y}" width="620" height="82" rx="10" fill="{fill}" stroke="{stroke}" stroke-width="2.5"/>'
                     f'<text data-layout-ignore="true" x="116" y="{y+34}" font-family="IBM Plex Mono" font-weight="600" font-size="20" fill="#fde68a">{esc(lg.get("lsn",""))}</text>'
                     f'<text data-layout-ignore="true" x="116" y="{y+64}" font-family="IBM Plex Mono" font-size="22" fill="#faf6ee">{esc(trunc(lg.get("op",""), 24))}</text>'
                     f'<text data-layout-ignore="true" x="680" y="{y+48}" text-anchor="end" font-family="IBM Plex Mono" font-size="18" fill="#d6d3d1">{esc(trunc(lg.get("state",""), 14))}</text></g>')
        js_lines.append(f'tl.to("#wl-{i}", {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.12 + i * 0.12)})')
    for i, tr in enumerate(tree):
        w = 340 + i * 140
        x = int(1280 - w / 2)
        y = 114 + i * 148
        stroke = "#fbbf24" if i == 2 else "#78716c"
        parts.append(f'<g id="bt-{i}" opacity="0.35"><rect x="{x}" y="{y}" width="{w}" height="92" rx="12" fill="#1c1917" stroke="{stroke}" stroke-width="2.5"/>'
                     f'<text data-layout-ignore="true" x="1280" y="{y+38}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="26" fill="#faf6ee">{esc(tr.get("level",""))} · {esc(trunc(tr.get("label",""), 18))}</text>'
                     f'<text data-layout-ignore="true" x="1280" y="{y+70}" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" fill="#fde68a">{esc(tr.get("keys",""))}</text></g>')
        if i < 2:
            parts.append(f'<line id="bte-{i}" x1="1280" y1="{y+92}" x2="1280" y2="{y+148}" stroke="#f59e0b" stroke-width="4" opacity="0"/>')
            js_lines.append(f'tl.to("#bte-{i}", {{ opacity: 1, duration: 0.25 }}, {_T(d2, 0.44 + i * 0.16)})')
        js_lines.append(f'tl.to("#bt-{i}", {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.36 + i * 0.16)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 11. loop-timeline-budget (ci-test-pyramid, rtos-interrupt, mobile-budget)
# ---------------------------------------------------------------------------
def eng_ci_pyramid(d2: float, diag: dict, img_name: str) -> str:
    layers = diag.get("layers", [])[:3]
    loop = diag.get("loop", [])[:4]
    widths = [290, 500, 720]
    parts = ['<text data-layout-ignore="true" x="450" y="64" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="23" fill="#fbbf24">TEST PYRAMID</text>']
    js_lines = []
    for i, ly in enumerate(layers):
        w = widths[i]
        x = 450 - w / 2
        y = 114 + i * 136
        fill = "#451a03" if i == 2 else "#292524"
        parts.append(f'<g id="py-{i}" opacity="0.35"><rect x="{x:.0f}" y="{y}" width="{w}" height="106" rx="12" fill="{fill}" stroke="#fbbf24" stroke-width="2.5"/>'
                     f'<text data-layout-ignore="true" x="450" y="{y+44}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="26" fill="#faf6ee">{esc(trunc(ly.get("label",""), 20))}</text>'
                     f'<text data-layout-ignore="true" x="450" y="{y+78}" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" fill="#fde68a">{esc(ly.get("share",""))} · {esc(ly.get("speed",""))}</text></g>')
        js_lines.append(f'tl.to("#py-{i}", {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.32 - i * 0.08)})')
    # Circular loop right
    cx, cy, R = 1310, 300, 185
    parts.append(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="#57534e" stroke-width="4" stroke-dasharray="10 8"/>')
    parts.append(f'<circle id="ci-ring" cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="#f59e0b" stroke-width="6" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>')
    js_lines.append(f'tl.to("#ci-ring", {{ strokeDashoffset: 0, duration: {round(d2*0.65,2)} }}, {_T(d2, 0.25)})')
    pos = [(cx, cy - R), (cx + R, cy), (cx, cy + R), (cx - R, cy)]
    for i, lp in enumerate(loop):
        px, py = pos[i]
        parts.append(f'<g id="cl-{i}" opacity="0.4"><rect x="{px-110}" y="{py-40}" width="220" height="80" rx="12" fill="#1c1917" stroke="#fbbf24" stroke-width="2"/>'
                     f'<text data-layout-ignore="true" x="{px}" y="{py-4}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="22" fill="#faf6ee">{esc(lp.get("label",""))}</text>'
                     f'<text data-layout-ignore="true" x="{px}" y="{py+24}" text-anchor="middle" font-family="IBM Plex Mono" font-size="16" fill="#fde68a">{esc(trunc(lp.get("gate",""), 18))}</text></g>')
        js_lines.append(f'tl.to("#cl-{i}", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.30 + i * 0.14)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_rtos_timeline(d2: float, diag: dict, img_name: str) -> str:
    tracks = diag.get("tracks", [])[:3]
    parts = [
        f'<line x1="1420" y1="68" x2="1420" y2="518" stroke="#f59e0b" stroke-width="4" stroke-dasharray="10 8"/>',
        f'<text data-layout-ignore="true" x="1420" y="54" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="20" fill="#fbbf24">{esc(diag.get("deadlineMarker","DEADLINE"))}</text>',
    ]
    js_lines = []
    bar_spans = [(340, 260), (620, 480), (960, 420)]
    for i, tr in enumerate(tracks):
        y = 110 + i * 140
        bx, bw = bar_spans[i]
        parts.append(f'<text data-layout-ignore="true" x="86" y="{y+26}" font-family="Plus Jakarta Sans" font-weight="700" font-size="26" fill="#faf6ee">{esc(tr.get("name",""))}</text>')
        parts.append(f'<text data-layout-ignore="true" x="86" y="{y+58}" font-family="IBM Plex Mono" font-size="20" fill="#fde68a">{esc(tr.get("budget",""))}</text>')
        parts.append(f'<rect x="330" y="{y}" width="1290" height="72" rx="10" fill="#1c1917" stroke="#44403c" stroke-width="2"/>')
        parts.append(f'<rect id="rt-{i}" x="{bx}" y="{y+10}" width="0" height="52" rx="8" fill="{"#f59e0b" if i==0 else "#b45309" if i==1 else "#57534e"}"/>')
        evs = " · ".join(tr.get("events", []))
        parts.append(f'<text id="rte-{i}" data-layout-ignore="true" x="{bx+18}" y="{y+44}" font-family="IBM Plex Mono" font-size="20" fill="#faf6ee" opacity="0">{esc(trunc(evs, 32))}</text>')
        js_lines.append(f'tl.to("#rt-{i}", {{ attr: {{ width: {bw} }}, duration: 0.7, ease: "power2.out" }}, {_T(d2, 0.14 + i * 0.20)})')
        js_lines.append(f'tl.to("#rte-{i}", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.22 + i * 0.20)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_mobile_budget(d2: float, diag: dict, img_name: str) -> str:
    gauges = diag.get("gauges", [])[:4]
    parts = []
    js_lines = []
    for i, g in enumerate(gauges):
        y = 84 + i * 118
        pct = max(10, min(100, int(g.get("pressure", 70))))
        bw = int(pct / 100.0 * 960)
        col = "#f59e0b" if pct >= 80 else "#d97706"
        parts.append(f'<text data-layout-ignore="true" x="110" y="{y+30}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="#faf6ee">{esc(g.get("label",""))}</text>')
        parts.append(f'<text data-layout-ignore="true" x="110" y="{y+64}" font-family="IBM Plex Mono" font-size="20" fill="#d6d3d1">{esc(trunc(g.get("limit",""), 24))}</text>')
        parts.append(f'<rect x="460" y="{y+14}" width="960" height="48" rx="12" fill="#1c1917" stroke="#57534e" stroke-width="2"/>')
        parts.append(f'<rect id="mg-{i}" x="464" y="{y+18}" width="0" height="40" rx="10" fill="{col}"/>')
        parts.append(f'<text data-layout-ignore="true" x="1450" y="{y+48}" font-family="IBM Plex Mono" font-weight="700" font-size="28" fill="#fbbf24">{pct}%</text>')
        js_lines.append(f'tl.to("#mg-{i}", {{ attr: {{ width: {bw} }}, duration: 0.85, ease: "power2.out" }}, {_T(d2, 0.14 + i * 0.14)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


# ---------------------------------------------------------------------------
# 12. compute-tensor-quantum (neural-gradient, cpu-vs-gpu, bloch-quantum)
# ---------------------------------------------------------------------------
def eng_neural_gradient(d2: float, diag: dict, img_name: str) -> str:
    layers = diag.get("layers", [])[:4]
    xs = [280, 670, 1060, 1450]
    coords_by_l = []
    parts = []
    for li, ly in enumerate(layers):
        nn = min(5, int(ly.get("nodes", 4)))
        ys = [int(110 + (340 / max(1, nn - 1)) * j) if nn > 1 else 280 for j in range(nn)]
        coords_by_l.append([(xs[li], y) for y in ys])
    # Draw edges first
    for li in range(len(coords_by_l) - 1):
        for x1, y1 in coords_by_l[li]:
            for x2, y2 in coords_by_l[li + 1]:
                parts.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#57534e" stroke-opacity="0.55" stroke-width="1.8"/>')
    # Animated forward / backward bars
    parts.append('<line id="fwd-wave" x1="280" y1="74" x2="1450" y2="74" stroke="#faf6ee" stroke-width="5" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>')
    parts.append('<line id="bwd-wave" x1="1450" y1="538" x2="280" y2="538" stroke="#f59e0b" stroke-width="6" pathLength="100" style="stroke-dasharray:100 100;stroke-dashoffset:100;"/>')
    parts.append(f'<text data-layout-ignore="true" x="865" y="576" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="22" fill="#fbbf24">{esc(diag.get("backwardPassLabel","BACKPROP"))}</text>')
    js_lines = [
        f'tl.to("#fwd-wave", {{ strokeDashoffset: 0, duration: {round(d2*0.36,2)} }}, {_T(d2, 0.12)})',
        f'tl.to("#bwd-wave", {{ strokeDashoffset: 0, duration: {round(d2*0.36,2)} }}, {_T(d2, 0.50)})',
    ]
    for li, ly in enumerate(layers):
        for ni, (x, y) in enumerate(coords_by_l[li]):
            parts.append(f'<circle id="nn-{li}-{ni}" class="pop" cx="{x}" cy="{y}" r="22" fill="#292524" stroke="#fbbf24" stroke-width="3"/>')
        parts.append(f'<text data-layout-ignore="true" x="{xs[li]}" y="510" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="22" fill="#faf6ee">{esc(ly.get("name",""))}</text>')
        js_lines.append(f'tl.to("[id^=nn-{li}-]", {{ fill: "#451a03", duration: 0.35 }}, {_T(d2, 0.14 + li * 0.12)})')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_cpu_vs_gpu(d2: float, diag: dict, img_name: str) -> str:
    cpu = diag.get("cpuLayout", {})
    gpu = diag.get("gpuLayout", {})
    parts = [
        f'<text data-layout-ignore="true" x="380" y="64" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="22" fill="#d6d3d1">{esc(trunc(cpu.get("label","CPU"), 28))}</text>',
        f'<text data-layout-ignore="true" x="1220" y="64" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="22" fill="#fbbf24">{esc(trunc(gpu.get("label","GPU"), 28))}</text>',
    ]
    js_lines = []
    # 4 large CPU cores
    for i in range(4):
        cx = 160 + (i % 2) * 230
        cy = 104 + (i // 2) * 190
        parts.append(f'<rect id="cc-{i}" x="{cx}" y="{cy}" width="206" height="162" rx="14" fill="#292524" stroke="#a8a29e" stroke-width="3"/>')
        parts.append(f'<text data-layout-ignore="true" x="{cx+103}" y="{cy+92}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="28" fill="#faf6ee">CORE {i}</text>')
    js_lines.append(f'tl.to("#cc-0", {{ fill: "#451a03", stroke: "#fbbf24", duration: 0.4 }}, {_T(d2, 0.15)})')
    # 8x8 GPU SIMT warp matrix
    for r in range(4):
        for c in range(16):
            gx = 816 + c * 50
            gy = 104 + r * 92
            parts.append(f'<rect id="gw-{r}-{c}" x="{gx}" y="{gy}" width="40" height="72" rx="6" fill="#292524" stroke="#57534e" stroke-width="1.5"/>')
        js_lines.append(f'tl.to("[id^=gw-{r}-]", {{ fill: "#f59e0b", stroke: "#fde68a", duration: 0.35, stagger: 0.015 }}, {_T(d2, 0.28 + r * 0.14)})')
    parts.append(f'<text data-layout-ignore="true" x="380" y="530" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" fill="#a8a29e">{esc(trunc(cpu.get("cacheFocus",""), 30))}</text>')
    parts.append(f'<text data-layout-ignore="true" x="1220" y="530" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" fill="#fde68a">{esc(trunc(gpu.get("memoryFocus",""), 30))}</text>')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


def eng_quantum(d2: float, diag: dict, img_name: str) -> str:
    qubits = diag.get("qubits", [])[:2]
    # Left: Bloch sphere
    bx, by, br = 370, 290, 175
    parts = [
        f'<circle cx="{bx}" cy="{by}" r="{br}" fill="#1c1917" stroke="#fbbf24" stroke-width="3"/>',
        f'<ellipse cx="{bx}" cy="{by}" rx="{br}" ry="54" fill="none" stroke="#78716c" stroke-width="2" stroke-dasharray="8 6"/>',
        f'<line x1="{bx}" y1="{by-br-20}" x2="{bx}" y2="{by+br+20}" stroke="#57534e" stroke-width="2"/>',
        f'<text data-layout-ignore="true" x="{bx}" y="{by-br-32}" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#faf6ee">|0⟩</text>',
        f'<text data-layout-ignore="true" x="{bx}" y="{by+br+48}" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#faf6ee">|1⟩</text>',
        f'<line id="q-vec" x1="{bx}" y1="{by}" x2="{bx+124}" y2="{by-112}" stroke="#fbbf24" stroke-width="6" stroke-linecap="round"/>',
        f'<circle id="q-tip" cx="{bx+124}" cy="{by-112}" r="10" fill="#fbbf24"/>',
    ]
    js_lines = [f'tl.fromTo("#q-vec", {{ attr: {{ x2: {bx}, y2: {by-br} }} }}, {{ attr: {{ x2: {bx+124}, y2: {by-112} }}, duration: 1.2, ease: "power2.out" }}, {_T(d2, 0.14)})']
    # Right: 2-qubit quantum circuit
    gx_list = [860, 1130, 1400]
    for qi, q in enumerate(qubits):
        wy = 210 + qi * 168
        parts.append(f'<text data-layout-ignore="true" x="720" y="{wy+8}" font-family="IBM Plex Mono" font-weight="700" font-size="28" fill="#fbbf24">{esc(q.get("wire", f"q{qi}"))}</text>')
        parts.append(f'<line x1="780" y1="{wy}" x2="1580" y2="{wy}" stroke="#a8a29e" stroke-width="4"/>')
        for gi, gate in enumerate(q.get("gates", [])[:3]):
            gx = gx_list[gi]
            fill = "#451a03" if gate in ("H", "CNOT") else "#292524"
            parts.append(f'<g id="qg-{qi}-{gi}" opacity="0.35"><rect x="{gx-56}" y="{wy-44}" width="112" height="88" rx="12" fill="{fill}" stroke="#fbbf24" stroke-width="3"/>'
                         f'<text data-layout-ignore="true" x="{gx}" y="{wy+10}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="700" font-size="26" fill="#faf6ee">{esc(trunc(gate, 6))}</text></g>')
            js_lines.append(f'tl.to("#qg-{qi}-{gi}", {{ opacity: 1, duration: 0.35 }}, {_T(d2, 0.20 + gi * 0.20)})')
    # Vertical entanglement connector
    parts.append('<line id="q-ent" x1="1130" y1="254" x2="1130" y2="334" stroke="#f59e0b" stroke-width="5" opacity="0"/>')
    js_lines.append(f'tl.to("#q-ent", {{ opacity: 1, duration: 0.3 }}, {_T(d2, 0.42)})')
    parts.append(f'<text data-layout-ignore="true" x="1180" y="504" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" fill="#fde68a">{esc(diag.get("noiseNote",""))}</text>')
    return wrap_scene03(d2, diag, img_name, "\n".join(parts), "\n".join(js_lines))


ARCHETYPE_BUILDERS = {
    "ebbinghaus-curve": eng_ebbinghaus,
    "complexity-race-chart": eng_complexity_race,
    "positional-gears": eng_positional_gears,
    "fetch-decode-execute-ring": eng_fde_ring,
    "encoding-funnel": eng_pipeline,
    "unix-pipe-flow": eng_pipeline,
    "cpython-pipeline": eng_pipeline,
    "compiler-pipeline-stages": eng_pipeline,
    "browser-render-pipeline": eng_pipeline,
    "graphics-3d-pipeline": eng_pipeline,
    "ten-station-elevator": eng_elevator,
    "nand-to-alu-ladder": eng_ladder,
    "container-vs-vm-stack": eng_container_vs_vm,
    "full-atlas-stack-cutaway": eng_atlas_cutaway,
    "cmos-switch-zoom": eng_cmos_zoom,
    "register-stack-frame": eng_register_stack,
    "memory-layout-map": eng_memory_layout,
    "virtual-memory-scheduler": eng_vm_scheduler,
    "math-bridge-graph": eng_math_bridge,
    "language-family-tree": eng_lang_tree,
    "git-commit-dag": eng_git_dag,
    "chomsky-complexity-rings": eng_chomsky,
    "packet-encapsulation-hop": eng_packet_hop,
    "tls-handshake-flow": eng_tls_handshake,
    "raft-consensus-cluster": eng_raft_cluster,
    "btree-wal-engine": eng_btree_wal,
    "ci-test-pyramid-loop": eng_ci_pyramid,
    "rtos-interrupt-timeline": eng_rtos_timeline,
    "mobile-budget-gauge": eng_mobile_budget,
    "neural-gradient-flow": eng_neural_gradient,
    "cpu-vs-gpu-warp-grid": eng_cpu_vs_gpu,
    "bloch-interference-circuit": eng_quantum,
}


def build_credits_line(fid: str, chosen_stems: list[str], footage: dict) -> str:
    src_map = {s["id"]: s for s in footage["sources"]}
    clips_map = footage["clips"]
    parts = []
    for stem in chosen_stems:
        spec = clips_map.get(stem)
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


def build_one(field: dict, lang: str, footage: dict, skip_check: bool = False) -> tuple[str, bool, str]:
    fid = field["id"]
    aud_dir = SERIE / "audio" / f"{fid}-{lang}"
    timings_p = aud_dir / "timings.json"
    if not timings_p.exists():
        return f"{fid}-{lang}", False, "no-audio"

    timings = json.loads(timings_p.read_text(encoding="utf-8"))
    segs = timings["segments"]
    total = timings["total"]
    b0, b1, b2, b3, b4, b5 = segs
    L = field[lang]
    scenes = L["scenes"]
    diag = L["diagramSpec"]
    arch = diag["archetype"]
    assert arch in ARCHETYPE_BUILDERS, f"Unknown archetype: {arch}"

    proj = SERIE / "source" / f"{fid}-{lang}"
    for sub in ("assets/video", "assets/img", "assets/audio", "assets/fonts", "compositions"):
        (proj / sub).mkdir(parents=True, exist_ok=True)

    # Copy shared fonts & audio
    for wf in SHARED_FONTS.glob("*.woff2"):
        dst = proj / "assets/fonts" / wf.name
        if not dst.exists():
            shutil.copy2(wf, dst)
    for af in ("bed.mp3", "tick.mp3", "whoosh.mp3"):
        shutil.copy2(SHARED_AUDIO / af, proj / "assets/audio" / af)
    for s in segs:
        shutil.copy2(s["file"], proj / "assets/audio" / f"{s['id']}.wav")

    # Copy 5 exclusive clips
    clip_ids = footage["fieldClips"][fid]
    clips_dir = SERIE / "footage/clips"
    chosen_clips, chosen_stems, clip_durs = [], [], []
    for cid in clip_ids:
        p = clips_dir / f"{cid}.mp4"
        if not p.exists():
            return f"{fid}-{lang}", False, f"missing-clip:{cid}"
        shutil.copy2(p, proj / "assets/video" / p.name)
        chosen_clips.append(p.name)
        chosen_stems.append(cid)
        clip_durs.append(probe_dur(p))
    v1, v2, v4, v5a, v5b = chosen_clips
    dv1, dv2, dv4, dv5a, dv5b = clip_durs

    # Copy historical photos
    img_src_dir = SERIE / "footage/img" / fid
    avail_imgs = sorted(img_src_dir.glob("photo-*.jpg"))
    if not avail_imgs:
        return f"{fid}-{lang}", False, "no-photos"
    img_names, img_ext = [], {}
    for im in avail_imgs:
        dst_im = proj / "assets/img" / im.name
        shutil.copy2(im, dst_im)
        img_names.append(im.name)
        img_ext[im.name] = is_extreme_photo(dst_im)
    pick = lambda i: img_names[i % len(img_names)]
    img1, img2, img3, img4 = pick(0), pick(1), pick(2), pick(3)
    c1 = "framed" if img_ext.get(img1) else ""
    c2 = "framed" if img_ext.get(img2) else ""
    c4 = "framed" if img_ext.get(img4) else ""

    # Clamp ALL video durations safely
    d0, d1, d2, d3, d4, d5 = b0["dur"], b1["dur"], b2["dur"], b3["dur"], b4["dur"], b5["dur"]
    cut0 = round(max(1.5, min(d0 - 1.5, max(d0 * 0.45, d0 - dv1 + 0.15))), 2)
    dur_v1_s01 = round(min(d0 - cut0, dv1 - 0.05), 2)

    wipe1 = round(max(1.8, min(d1 * 0.46, dv2 - 0.90)), 2)
    dur_v2_s02 = round(min(d1, min(dv2 - 0.08, wipe1 + 0.80)), 2)

    cut3 = round(max(2.0, min(d3 * 0.48, dv4 - 0.15)), 2)
    dur_v4_s04 = round(min(cut3 + 0.08, dv4 - 0.05), 2)

    # Scene 05: 2 clips seamlessly spanning d4 (even for 17.5s c10-pt!)
    cut4 = round(max(1.0, min(dv5a - 0.15, max(d4 * 0.48, d4 - dv5b + 0.15))), 2)
    cut4 = round(min(cut4, d4 - 1.0), 2)
    dur_v5a = round(min(cut4 + 0.08, dv5a - 0.05), 2)
    dur_v5b = round(min(d4 - cut4, dv5b - 0.05), 2)

    cred_line = build_credits_line(fid, chosen_stems, footage)
    voice_lbl = "Narração: Google Gemini TTS (Alnilam)" if lang == "pt" else "Narration: Google Gemini TTS (Alnilam)"
    field_kicker = f"KNOW YOUR CS · {'CAMPO' if lang == 'pt' else 'FIELD'} {field['num']:02d}"
    field_title = field["namePt"] if lang == "pt" else field["nameEn"]
    next_lbl = f"Comece por: {field['firstBlockPt']} →" if lang == "pt" else f"Start with: {field['firstBlockEn']} →"

    (proj / "hyperframes.json").write_text(json.dumps({
        "name": proj.name, "width": 1920, "height": 1080, "fps": 30, "duration": total
    }, indent=2))
    (proj / "package.json").write_text(json.dumps({"name": proj.name, "private": True, "type": "module"}, indent=2))

    # Root index.html
    (proj / "index.html").write_text(f"""<!doctype html>
<html lang="{'pt-BR' if lang == 'pt' else 'en'}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>* {{ margin:0; padding:0; box-sizing:border-box; }} html, body {{ width:1920px; height:1080px; overflow:hidden; background:#11100f; }}</style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="1920" data-height="1080" style="position:relative">
      <div id="scene-01" data-composition-id="scene-01" data-composition-src="compositions/scene-01.html" data-start="{b0['start']}" data-duration="{d0}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="scene-02" data-composition-id="scene-02" data-composition-src="compositions/scene-02.html" data-start="{b1['start']}" data-duration="{d1}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="scene-03" data-composition-id="scene-03" data-composition-src="compositions/scene-03.html" data-start="{b2['start']}" data-duration="{d2}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="scene-04" data-composition-id="scene-04" data-composition-src="compositions/scene-04.html" data-start="{b3['start']}" data-duration="{d3}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="scene-05" data-composition-id="scene-05" data-composition-src="compositions/scene-05.html" data-start="{b4['start']}" data-duration="{d4}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="scene-06" data-composition-id="scene-06" data-composition-src="compositions/scene-06.html" data-start="{b5['start']}" data-duration="{d5}" data-track-index="1" data-track-kind="graphics"></div>
      <div id="prog-track" style="position:absolute;left:0;right:0;bottom:0;height:4px;z-index:80;background:rgba(250,246,238,0.14)"></div>
      <div id="prog-fill" class="clip" data-start="0" data-duration="{total}" data-track-index="9" style="position:absolute;left:0;right:0;bottom:0;height:4px;z-index:81;background:#d97706;transform-origin:left center"></div>
      <audio id="bed" data-start="0" data-duration="{total}" data-track-index="0" data-volume="0.16" src="assets/audio/bed.mp3"></audio>
      <audio id="vo-1" data-start="{b0['start']}" data-duration="{b0['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b0['id']}.wav"></audio>
      <audio id="vo-2" data-start="{b1['start']}" data-duration="{b1['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b1['id']}.wav"></audio>
      <audio id="vo-3" data-start="{b2['start']}" data-duration="{b2['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b2['id']}.wav"></audio>
      <audio id="vo-4" data-start="{b3['start']}" data-duration="{b3['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b3['id']}.wav"></audio>
      <audio id="vo-5" data-start="{b4['start']}" data-duration="{b4['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b4['id']}.wav"></audio>
      <audio id="vo-6" data-start="{b5['start']}" data-duration="{b5['vo_dur']}" data-track-index="1" data-volume="1" src="assets/audio/{b5['id']}.wav"></audio>
      <audio id="sfx-t1" data-start="{round(b2['start']+d2*0.14,2)}" data-duration="0.09" data-track-index="2" data-volume="0.16" src="assets/audio/tick.mp3"></audio>
      <audio id="sfx-t2" data-start="{round(b2['start']+d2*0.44,2)}" data-duration="0.09" data-track-index="2" data-volume="0.16" src="assets/audio/tick.mp3"></audio>
      <audio id="sfx-t3" data-start="{round(b2['start']+d2*0.72,2)}" data-duration="0.09" data-track-index="2" data-volume="0.16" src="assets/audio/tick.mp3"></audio>
      <audio id="sfx-end" data-start="{b5['start']}" data-duration="0.65" data-track-index="3" data-volume="0.22" src="assets/audio/whoosh.mp3"></audio>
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

    # Scene 01
    t1_fs = fit_font(scenes[0]["title"], 1420, 74, 48, 0.49)
    (proj / "compositions/scene-01.html").write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#11100f; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#faf6ee; }}
    .full {{ position:absolute; inset:0; width:1920px; height:1080px; overflow:hidden; }}
    .full img, video.full {{ width:100%; height:100%; object-fit:cover; display:block; }}
    .full img.framed {{ object-fit:contain; padding:56px 96px 140px; background:#141210; }}
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.28) 0%, rgba(17,16,15,0.08) 42%, rgba(17,16,15,0.78) 72%, rgba(17,16,15,0.95) 100%); z-index:10; }}
    #lt {{ position:absolute; left:108px; bottom:94px; z-index:20; max-width:1420px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.14em; color:#fcd34d; text-transform:uppercase; }}
    #lt-rule {{ margin:14px 0 16px; width:180px; height:4px; background:#d97706; transform-origin:left center; }}
    #lt-title {{ font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:{t1_fs}px; line-height:1.05; color:#faf6ee; }}
  </style>
  <div id="root" data-composition-id="scene-01" data-width="1920" data-height="1080">
    <div id="hero-wrap" class="full clip" data-start="0" data-duration="{round(cut0+0.08,2)}" data-track-index="1" style="z-index:1">
      <img id="hero-img" class="{c1}" src="assets/img/{img1}" alt="{esc(field_title)}" />
    </div>
    <video id="arch-v1" class="full clip" muted src="assets/video/{v1}" data-start="{cut0}" data-hf-media-start-basis="local" data-duration="{dur_v1_s01}" data-media-start="0" data-track-index="2" style="z-index:2"></video>
    <div id="scrim"></div>
    <div id="lt" class="clip" data-start="0" data-duration="{d0}" data-track-index="3">
      <p id="lt-meta">{esc(scenes[0]['kicker'])}</p>
      <div id="lt-rule"></div>
      <h1 id="lt-title">{esc(scenes[0]['title'])}</h1>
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

    # Scene 02
    t2_fs = fit_font(scenes[1]["title"], 1420, 74, 48, 0.49)
    (proj / "compositions/scene-02.html").write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#11100f; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#faf6ee; }}
    .full {{ position:absolute; inset:0; width:1920px; height:1080px; overflow:hidden; }}
    .full img, video.full {{ width:100%; height:100%; object-fit:cover; display:block; }}
    .full img.framed {{ object-fit:contain; padding:56px 96px 140px; background:#141210; }}
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.28) 0%, rgba(17,16,15,0.10) 42%, rgba(17,16,15,0.80) 72%, rgba(17,16,15,0.95) 100%); z-index:10; }}
    #wipe-mask {{ position:absolute; inset:0; z-index:3; overflow:hidden; }}
    #lt {{ position:absolute; left:108px; bottom:94px; z-index:20; max-width:1420px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.14em; color:#fcd34d; text-transform:uppercase; }}
    #lt-title {{ margin-top:12px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:{t2_fs}px; line-height:1.05; color:#faf6ee; }}
    #thesis {{ position:absolute; right:108px; top:92px; z-index:20; padding:20px 30px; background:rgba(17,16,15,0.94); border-left:5px solid #d97706; max-width:720px; }}
    #thesis p {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.05em; color:#faf6ee; }}
  </style>
  <div id="root" data-composition-id="scene-02" data-width="1920" data-height="1080">
    <video id="arch-v2" class="full clip" muted src="assets/video/{v2}" data-start="0" data-duration="{dur_v2_s02}" data-media-start="0" data-track-index="1" style="z-index:1"></video>
    <div id="wipe-mask" class="clip" data-start="{wipe1}" data-duration="{round(d1-wipe1,2)}" data-track-index="2">
      <div class="full"><img id="photo-2" class="{c2}" src="assets/img/{img2}" alt="" /></div>
    </div>
    <div id="scrim"></div>
    <div id="thesis" class="clip" data-start="{round(wipe1+0.15,2)}" data-duration="{round(d1-wipe1-0.15,2)}" data-track-index="3">
      <p>{esc(L['thesis'])}</p>
    </div>
    <div id="lt" class="clip" data-start="0" data-duration="{d1}" data-track-index="4">
      <p id="lt-meta">{esc(scenes[1]['kicker'])}</p>
      <h2 id="lt-title">{esc(scenes[1]['title'])}</h2>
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

    # Scene 03 (bespoke engine per field archetype!)
    s3_html = ARCHETYPE_BUILDERS[arch](d2, diag, img3)
    (proj / "compositions/scene-03.html").write_text(s3_html, encoding="utf-8")

    # Scene 04
    tp1 = round(cut3 + 0.15, 2)
    tp2 = round(cut3 + (d3 - cut3) * 0.38, 2)
    tp3 = round(cut3 + (d3 - cut3) * 0.68, 2)
    pin1, pin2, pin3 = [esc(x) for x in L["pins"][:3]]
    t4_fs = fit_font(scenes[3]["title"], 1420, 72, 46, 0.49)
    (proj / "compositions/scene-04.html").write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#11100f; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#faf6ee; }}
    .full {{ position:absolute; inset:0; width:1920px; height:1080px; overflow:hidden; }}
    .full img, video.full {{ width:100%; height:100%; object-fit:cover; display:block; }}
    .full img.framed {{ object-fit:contain; padding:56px 96px 140px; background:#141210; }}
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.28) 0%, rgba(17,16,15,0.12) 42%, rgba(17,16,15,0.80) 72%, rgba(17,16,15,0.95) 100%); z-index:10; }}
    #lt {{ position:absolute; left:108px; bottom:88px; z-index:20; max-width:1420px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.14em; color:#fcd34d; text-transform:uppercase; }}
    #lt-title {{ margin-top:10px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:{t4_fs}px; line-height:1.05; }}
    #pins-row {{ position:absolute; left:108px; right:108px; top:180px; z-index:22; display:flex; justify-content:space-between; align-items:flex-start; gap:24px; }}
    .pin {{ flex:0 1 auto; max-width:32%; background:rgba(17,16,15,0.94); border-left:5px solid #fbbf24; padding:16px 24px; font-family:"IBM Plex Mono",monospace; font-size:28px; line-height:1.2; color:#faf6ee; opacity:0; }}
  </style>
  <div id="root" data-composition-id="scene-04" data-width="1920" data-height="1080">
    <video id="arch-v4" class="full clip" muted src="assets/video/{v4}" data-start="0" data-duration="{dur_v4_s04}" data-media-start="0" data-track-index="1" style="z-index:1"></video>
    <div id="macro-wrap" class="full clip" data-start="{cut3}" data-duration="{round(d3-cut3,2)}" data-track-index="2" style="z-index:2">
      <img id="macro-img" class="{c4}" src="assets/img/{img4}" alt="" />
    </div>
    <div id="scrim"></div>
    <div id="pins-row">
      <div id="pin-1" class="pin">{pin1}</div>
      <div id="pin-2" class="pin">{pin2}</div>
      <div id="pin-3" class="pin">{pin3}</div>
    </div>
    <div id="lt" class="clip" data-start="0" data-duration="{d3}" data-track-index="3">
      <p id="lt-meta">{esc(scenes[3]['kicker'])}</p>
      <h2 id="lt-title">{esc(scenes[3]['title'])}</h2>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#macro-img", {{ scale: 1.05, y: 0 }}, {{ scale: 1.15, y: -26, duration: {round(d3-cut3,2)}, ease: "none" }}, {cut3})
      .fromTo("#pin-1", {{ opacity: 0, x: -18 }}, {{ opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }}, {tp1})
      .fromTo("#pin-2", {{ opacity: 0, x: -18 }}, {{ opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }}, {tp2})
      .fromTo("#pin-3", {{ opacity: 0, x: -18 }}, {{ opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }}, {tp3});
    window.__timelines["scene-04"] = tl;
  </script>
</template>
""")

    # Scene 05
    t5_fs = fit_font(scenes[4]["title"], 1460, 74, 48, 0.49)
    (proj / "compositions/scene-05.html").write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#11100f; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#faf6ee; }}
    video.full {{ position:absolute; inset:0; width:1920px; height:1080px; object-fit:cover; display:block; }}
    #scrim {{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(17,16,15,0.22) 0%, rgba(17,16,15,0.12) 45%, rgba(17,16,15,0.88) 100%); z-index:10; }}
    #lt {{ position:absolute; left:108px; bottom:94px; z-index:20; max-width:1460px; }}
    #lt-meta {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.14em; color:#fbbf24; text-transform:uppercase; }}
    #lt-title {{ margin-top:12px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:{t5_fs}px; line-height:1.05; }}
  </style>
  <div id="root" data-composition-id="scene-05" data-width="1920" data-height="1080">
    <video id="mod-v1" class="full clip" muted src="assets/video/{v5a}" data-start="0" data-duration="{dur_v5a}" data-media-start="0" data-track-index="1" style="z-index:1"></video>
    <video id="mod-v2" class="full clip" muted src="assets/video/{v5b}" data-start="{cut4}" data-hf-media-start-basis="local" data-duration="{dur_v5b}" data-media-start="0" data-track-index="2" style="z-index:2"></video>
    <div id="scrim"></div>
    <div id="lt" class="clip" data-start="0" data-duration="{d4}" data-track-index="3">
      <p id="lt-meta">{esc(scenes[4]['kicker'])}</p>
      <h2 id="lt-title">{esc(scenes[4]['title'])}</h2>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#lt-title", {{ y: 12 }}, {{ y: 0, duration: 0.55, ease: "power3.out" }}, 0);
    window.__timelines["scene-05"] = tl;
  </script>
</template>
""")

    # Scene 06 (warm museum paper + real legal credits + Google Gemini TTS Alnilam)
    fs_s6 = fit_font(field_title, 1640, 94, 54, 0.50)
    (proj / "compositions/scene-06.html").write_text(f"""<template>
  <style>
    {FONT_CSS}
    #root {{ position:absolute; inset:0; background:#faf6ee; overflow:hidden; font-family:"Plus Jakarta Sans",sans-serif; color:#1c1917; }}
    #watermark {{ position:absolute; right:96px; top:180px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:330px; line-height:0.85; color:#b45309; opacity:0.09; z-index:0; }}
    #wrap {{ position:absolute; left:140px; right:140px; top:236px; z-index:2; }}
    #kicker {{ font-family:"IBM Plex Mono",monospace; font-size:28px; letter-spacing:0.18em; color:#b45309; text-transform:uppercase; }}
    #title {{ margin-top:18px; font-family:"Instrument Serif",Georgia,serif; font-weight:400; font-size:{fs_s6}px; line-height:1.02; letter-spacing:-0.02em; color:#1c1917; }}
    #rule {{ margin-top:32px; width:260px; height:5px; background:#d97706; transform-origin:left center; }}
    #next {{ margin-top:32px; font-size:34px; font-weight:600; color:#44403c; }}
    #credits {{ position:absolute; left:140px; right:140px; bottom:58px; z-index:2; font-family:"IBM Plex Mono",monospace; font-size:17px; line-height:1.45; color:#57534e; }}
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
      .fromTo("#next", {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }}, 1.4)
      .fromTo("#credits", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.5 }}, 0.5);
    window.__timelines["scene-06"] = tl;
  </script>
</template>
""")

    # Apply official HyperFrames media-treatment grading
    treatments = [
        ("compositions/scene-01.html", "#hero-img, #arch-v1", GRADE_ARCH),
        ("compositions/scene-02.html", "#arch-v2", GRADE_ARCH),
        ("compositions/scene-02.html", "#photo-2", GRADE_MOD),
        ("compositions/scene-04.html", "#arch-v4", GRADE_ARCH),
        ("compositions/scene-04.html", "#macro-img", GRADE_MOD),
        ("compositions/scene-05.html", "#mod-v1, #mod-v2", GRADE_MOD),
    ]
    for frel, sel, grade in treatments:
        subprocess.run(
            HF_CMD + ["media-treatment", f"--project={proj}", f"--file={frel}", f"--selector={sel}", f"--grading={grade}", "--apply", "--json"],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )

    if not skip_check:
        res = subprocess.run(HF_CMD + ["check", str(proj), "--json"], capture_output=True, text=True)
        raw = res.stdout or ""
        s_idx, e_idx = raw.find("{"), raw.rfind("}")
        if s_idx < 0 or e_idx <= s_idx:
            return f"{fid}-{lang}", False, f"check-nonjson(rc={res.returncode}): {(res.stderr or raw)[:200]}"
        try:
            j = json.loads(raw[s_idx:e_idx + 1])
        except json.JSONDecodeError as ex:
            return f"{fid}-{lang}", False, f"check-badjson: {ex}"
        strict = ("lint", "layout", "contrast", "craft", "audio")
        errs = sum(j.get(k, {}).get("errorCount", 0) for k in ("lint", "runtime", "layout", "contrast", "craft", "audio"))
        warns = sum(j.get(k, {}).get("warningCount", 0) for k in strict)
        if errs > 0 or warns > 0 or res.returncode != 0:
            detail = {k: (j.get(k, {}).get("errorCount", 0), j.get(k, {}).get("warningCount", 0)) for k in ("lint", "layout", "contrast", "craft", "audio", "runtime")}
            return f"{fid}-{lang}", False, f"check-fail e={errs} w={warns} rc={res.returncode} {detail}"
        (proj / "checked.ok").write_text(json.dumps({"ok": True, "total": total, "arch": arch}))
    else:
        (proj / "checked.ok").write_text(json.dumps({"ok": True, "total": total, "arch": arch, "skippedCheck": True}))

    return f"{fid}-{lang}", True, f"{total}s [{arch}]"


def main():
    global FONT_CSS
    ap = argparse.ArgumentParser()
    ap.add_argument("--fields", help="CSV de field ids")
    ap.add_argument("--lang", default="both", choices=["pt", "en", "both"])
    ap.add_argument("--jobs", type=int, default=4)
    ap.add_argument("--skip-check", action="store_true")
    ap.add_argument("--validate-all", action="store_true")
    args = ap.parse_args()

    FONT_CSS = load_font_css()
    fields = json.loads(SCRIPTS_V4.read_text(encoding="utf-8"))["fields"]
    footage = json.loads(FOOTAGE_V4.read_text(encoding="utf-8"))

    # Dry-render all 64 Scene 3 HTMLs in memory to confirm zero KeyErrors
    for f in fields:
        for lg in ("pt", "en"):
            diag = f[lg]["diagramSpec"]
            arch = diag["archetype"]
            assert arch in ARCHETYPE_BUILDERS, f"Missing builder for {f['id']}.{lg} ({arch})"
            html_out = ARCHETYPE_BUILDERS[arch](12.0, diag, "photo-0.jpg")
            assert 'id="s3-stage"' in html_out
    print(f"VALIDATE_ALL OK: 64/64 Scene 3 bespoke HTML templates rendered in memory ({len(ARCHETYPE_BUILDERS)} archetypes).")
    if args.validate_all:
        return

    fset = set(args.fields.split(",")) if args.fields else None
    langs = ["pt", "en"] if args.lang == "both" else [args.lang]
    tasks = []
    for f in fields:
        if fset and f["id"] not in fset:
            continue
        for lg in langs:
            if (SERIE / "audio" / f"{f['id']}-{lg}" / "timings.json").exists():
                tasks.append((f, lg))

    print(f"Building {len(tasks)} ready projects with jobs={args.jobs} (HF={HF_CMD})...", flush=True)
    ok_count = 0
    fails = []
    with ThreadPoolExecutor(max_workers=max(1, args.jobs)) as ex:
        futs = [ex.submit(build_one, f, lg, footage, args.skip_check) for f, lg in tasks]
        for fu in as_completed(futs):
            label, ok, msg = fu.result()
            if ok:
                ok_count += 1
                print(f"  BUILT OK {label} ({msg})", flush=True)
            else:
                fails.append((label, msg))
                print(f"  BUILD FAIL {label}: {msg}", file=sys.stderr, flush=True)
    print(f"BUILD_PROJECTS_V4 DONE: {ok_count}/{len(tasks)} OK, {len(fails)} FAIL", flush=True)
    if fails:
        sys.exit(1)


if __name__ == "__main__":
    main()
