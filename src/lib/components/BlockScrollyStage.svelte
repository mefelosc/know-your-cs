<script lang="ts">
  import { onMount, createEventDispatcher } from 'svelte';
  import type { Locale } from '$lib/i18n';
  import type { BlockMarginalia } from '$lib/marginalia';
  import type { ContentBlock, OverviewItem } from '$lib/types';
  import {
    setupHiDPICanvas,
    createScrollChoreographer,
    clamp,
    lerp,
    smoothstep,
    band,
    type ScrollChoreographer
  } from '$lib/scrolly';

  export let blockId: string = '';
  export let locale: Locale = 'pt';
  export let content: ContentBlock[] = [];
  export let part: number | undefined = undefined;
  export let kind: string | undefined = undefined;
  export let title: string = '';
  export let why: string = '';
  export let requires: string[] = [];
  /** Margem Viva do bloco (3 pilotos); os chips §N sincronizam com o painel. */
  export let marginalia: BlockMarginalia | null = null;
  /** Marcador aceso vindo do painel (`§1`..`§3`) ou de hover nos chips. */
  export let activeMarker: string | null = null;
  /** Passo para o qual rolar quando o painel pede (`null` = sem pedido). */
  export let jumpToIndex: number | null = null;

  const dispatch = createEventDispatcher<{
    markerHover: { marker: string | null; stepIndex: number | null };
    markerSelect: { marker: string; stepIndex: number };
  }>();

  interface StageStep {
    title: string;
    paragraphs: string[];
    items: string[];
    code: string;
    terms: string[];
  }

  function stripMd(s: string): string {
    return s
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[*_`#>]/g, '')
      .trim();
  }

  function buildSteps(blocks: ContentBlock[], loc: Locale): StageStep[] {
    const steps: StageStep[] = [
      {
        title: loc === 'pt' ? 'Abertura' : 'Opening',
        paragraphs: [],
        items: [],
        code: '',
        terms: []
      }
    ];
    const current = () => steps[steps.length - 1];
    for (const b of blocks) {
      switch (b.type) {
        case 'heading': {
          const clean = stripMd(b.text).replace(/^(Etapa|Step)\s*\d+\s*[—–-]\s*/i, '');
          steps.push({ title: clean, paragraphs: [], items: [], code: '', terms: [] });
          break;
        }
        case 'lede':
        case 'paragraph':
        case 'callout':
          current().paragraphs.push(stripMd(b.text));
          break;
        case 'list':
          b.items.forEach((it) => current().items.push(stripMd(it)));
          break;
        case 'code':
          current().code += (current().code ? '\n' : '') + b.code;
          break;
        case 'keyTerms':
          b.items.forEach((it) => current().terms.push(it.term));
          break;
        case 'overview':
          b.items.forEach((it: OverviewItem) => current().terms.push(it.label));
          break;
        case 'timeline':
          b.items.forEach((it) => current().items.push(`${it.year} — ${it.title}`));
          break;
        default:
          break;
      }
    }
    return steps.filter((s) => s.title || s.paragraphs.length > 0);
  }

  $: steps = buildSteps(content, locale);
  // Nota da margem por passo (referência direta às props: o template só lê o mapa).
  $: stepNotes = steps.map((_, i) => marginalia?.notes.find((n) => n.stepIndex === i) ?? null);
  $: sceneKind =
    blockId === 'da-tecla-ao-pixel'
      ? 'hardware'
      : blockId === 'ordenacao-algoritmos'
        ? 'algo'
        : blockId === 'so-processos'
          ? 'os'
          : 'generic';
  $: effectivePart = clamp(part ?? 0, 0, 6);
  $: L = {
    stepWord: locale === 'pt' ? 'Etapa' : 'Step',
    readDetail: locale === 'pt' ? 'Ler detalhe completo' : 'Read full detail',
    stageHint:
      sceneKind === 'hardware'
        ? locale === 'pt'
          ? 'Aperte uma tecla de verdade — ou clique numa abaixo.'
          : 'Press a real key — or click one below.'
        : sceneKind === 'algo'
          ? locale === 'pt'
            ? 'Role pelas etapas; a corrida libera no último passo.'
            : 'Scroll through the steps; the race unlocks on the last one.'
          : sceneKind === 'os'
            ? locale === 'pt'
              ? 'Role devagar na troca de contexto; depois opere o escalonador.'
              : 'Scroll slowly through the context switch; then run the scheduler.'
            : locale === 'pt'
              ? 'Role pelas etapas do verbete: o palco acompanha.'
              : 'Scroll through the article steps: the stage follows.'
  };

  /* ---------------- paleta / helpers de desenho ---------------- */

  interface Palette {
    ink: string;
    muted: string;
    accent: string;
    strong: string;
    border: string;
    surface: string;
    track: string;
  }
  let palette: Palette = {
    ink: '#1d1d1f',
    muted: '#6e6e73',
    accent: '#0066cc',
    strong: '#1d1d1f',
    border: '#d2d2d7',
    surface: '#ffffff',
    track: '#f5f5f7'
  };

  function readPalette(): Palette {
    if (typeof window === 'undefined' || !document?.documentElement) return palette;
    try {
      const cs = window.getComputedStyle(document.documentElement);
      const getv = (n: string) => cs.getPropertyValue(n).trim();
      return {
        ink: getv('--f-ink') || palette.ink,
        muted: getv('--f-muted') || palette.muted,
        accent: getv('--f-accent') || palette.accent,
        strong: getv('--f-ink') || palette.strong,
        border: getv('--f-border') || palette.border,
        surface: getv('--f-surface') || palette.surface,
        track: getv('--f-surface-alt') || palette.track
      };
    } catch {
      return palette;
    }
  }

  function withAlpha(color: string, alpha: number): string {
    const m = color.match(/#([0-9a-f]{6})/i);
    if (!m) return color;
    const n = parseInt(m[1], 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${clamp(alpha, 0, 1)})`;
  }

  function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  }

  function label(
    g: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    size: number,
    color: string,
    align: CanvasTextAlign = 'center',
    weight = 600
  ) {
    g.fillStyle = color;
    g.font = `${weight} ${size}px "Bricolage Grotesque", "Plus Jakarta Sans", system-ui, sans-serif`;
    g.textAlign = align;
    g.textBaseline = 'middle';
    g.fillText(text, x, y);
  }

  function monoLabel(
    g: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    size: number,
    color: string,
    align: CanvasTextAlign = 'center',
    weight = 600
  ) {
    g.fillStyle = color;
    g.font = `${weight} ${size}px "IBM Plex Mono", "JetBrains Mono", ui-monospace, monospace`;
    g.textAlign = align;
    g.textBaseline = 'middle';
    g.fillText(text, x, y);
  }

  function truncate(g: CanvasRenderingContext2D, text: string, maxW: number): string {
    if (g.measureText(text).width <= maxW) return text;
    let out = text;
    while (out.length > 1 && g.measureText(out + '…').width > maxW) out = out.slice(0, -1);
    return out + '…';
  }

  function stageHeader(g: CanvasRenderingContext2D, w: number, text: string, sub: string, p: Palette, fs: number) {
    label(g, truncate(g, text, w - 32), 16, 22, fs + 2, p.ink, 'left', 700);
    if (sub) label(g, truncate(g, sub, w - 32), 16, 42, fs - 1, p.muted, 'left', 500);
  }

  /* ---------------- cena HARDWARE (da-tecla-ao-pixel) ---------------- */

  let hwChar = 'A';
  let hwPressAt = 0;

  $: hwInfo = ((): { cp: number; utf8: string; scan: string } => {
    const ch = hwChar || 'A';
    const cp = ch.codePointAt(0) ?? 65;
    let bytes: number[] = [cp & 0xff];
    try {
      bytes = Array.from(new TextEncoder().encode(ch));
    } catch {
      bytes = [cp & 0xff];
    }
    const known: Record<string, number> = { A: 0x1e, K: 0x25, Ç: 0x2b, '7': 0x08, '{': 0x34 };
    const scan = known[ch] ?? ((cp * 7) & 0xff);
    return {
      cp,
      utf8: bytes.map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' '),
      scan: `0x${scan.toString(16).padStart(2, '0').toUpperCase()}`
    };
  })();

  function pressKey(ch: string) {
    hwChar = ch;
    hwPressAt = performance.now();
  }

  function drawHardware(
    g: CanvasRenderingContext2D,
    w: number,
    h: number,
    station: number,
    stepProgress: number,
    time: number,
    p: Palette,
    fs: number
  ) {
    const hits = hwPressAt ? clamp(1 - (performance.now() - hwPressAt) / 450, 0, 1) : 0;
    const titles =
      locale === 'pt'
        ? [
            'O choque mecânico (switch & bounce)',
            'A matriz do teclado e o código de varredura',
            'A interrupção na CPU (IRQ1)',
            'Do mapa de teclado ao UTF-8',
            'Curvas Bézier viram grade de pixels',
            'Subpixels RGB acesos no monitor'
          ]
        : [
            'The mechanical shock (switch & bounce)',
            'The keyboard matrix and the scan code',
            'The CPU interrupt (IRQ1)',
            'From key map to UTF-8',
            'Bézier curves become a pixel grid',
            'RGB subpixels lit on the monitor'
          ];
    stageHeader(g, w, titles[station] ?? titles[0], '', p, fs);
    const top = 64;
    const ch = hwChar || 'A';

    if (station === 0) {
      // tecla + contato
      const kx = w * 0.16;
      const ky = top + 18 + hits * 8;
      rr(g, kx, ky, 92, 52, 10);
      g.fillStyle = p.surface;
      g.fill();
      g.strokeStyle = p.strong;
      g.lineWidth = 2;
      g.stroke();
      label(g, ch, kx + 46, ky + 27, fs + 8, p.ink, 'center', 700);
      label(g, locale === 'pt' ? 'tecla' : 'key', kx + 46, ky + 72, fs - 1, p.muted);
      g.beginPath();
      g.moveTo(kx + 46, ky + 52);
      g.lineTo(kx + 46, ky + 92);
      g.strokeStyle = p.muted;
      g.stroke();
      monoLabel(g, locale === 'pt' ? 'contato metálico' : 'metal contact', kx + 46, ky + 108, fs - 1, '#d70015');
      // osciloscópio: bouncing vs limpo
      const ox = w * 0.42;
      const oy = top + 10;
      const ow = w - ox - 20;
      const oh = Math.min(150, h - top - 70);
      rr(g, ox, oy, ow, oh, 10);
      g.strokeStyle = p.border;
      g.stroke();
      monoLabel(g, 'OSCILOSCÓPIO', ox + 12, oy + 16, fs - 1, p.muted, 'left');
      monoLabel(g, '5V', ox + 12, oy + 38, fs - 1, p.muted, 'left');
      monoLabel(g, '0V', ox + 12, oy + oh - 14, fs - 1, p.muted, 'left');
      const midY = oy + oh * 0.55;
      const t01 = clamp(stepProgress * 1.3 + hits * 0.4, 0, 1);
      // bouncing
      g.beginPath();
      for (let x = 0; x <= ow - 24; x += 3) {
        const fx = x / Math.max(1, ow - 24);
        let y = midY;
        if (fx < 0.3) y = midY;
        else if (fx < 0.45 + t01 * 0.2) y = midY - Math.abs(Math.sin(fx * 90)) * 22 * (1 - fx);
        else y = midY - 30;
        if (x === 0) g.moveTo(ox + 12 + x, y);
        else g.lineTo(ox + 12 + x, y);
      }
      g.strokeStyle = '#d70015';
      g.lineWidth = 2;
      g.stroke();
      // limpo (direita)
      const cx0 = ox + ow * 0.58;
      g.beginPath();
      g.moveTo(cx0, midY);
      g.lineTo(cx0 + ow * 0.1, midY);
      g.lineTo(cx0 + ow * 0.1 + 6, midY - 30);
      g.lineTo(ox + ow - 12, midY - 30);
      g.strokeStyle = '#0b7a3e';
      g.stroke();
      monoLabel(g, locale === 'pt' ? 'analógico: quica' : 'analog: bounces', ox + 14, oy + oh + 16, fs - 1, '#d70015', 'left');
      monoLabel(g, locale === 'pt' ? 'debounced: pulso limpo 0→1' : 'debounced: clean 0→1 pulse', cx0, oy + oh + 16, fs - 1, '#0b7a3e', 'left');
    } else if (station === 1) {
      const cols = 4;
      const rows = 3;
      const cw = 64;
      const chh = 44;
      const gap = 10;
      const gx = w * 0.14;
      const gy = top + 26;
      const idx = (ch.codePointAt(0) ?? 65) % (cols * rows);
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      for (let r = 0; r < rows; r++) {
        monoLabel(g, `${locale === 'pt' ? 'linha' : 'row'} ${r + 1}`, gx - 10, gy + r * (chh + gap) + chh / 2, fs - 1, p.accent, 'right');
        for (let cIdx = 0; cIdx < cols; cIdx++) {
          const x = gx + cIdx * (cw + gap);
          const y = gy + r * (chh + gap);
          const active = r === row || cIdx === col;
          const both = r === row && cIdx === col;
          rr(g, x, y, cw, chh, 8);
          g.fillStyle = both ? withAlpha(p.accent, 0.28) : active ? withAlpha(p.accent, 0.1) : p.surface;
          g.fill();
          g.strokeStyle = both ? p.accent : p.border;
          g.stroke();
          label(g, String.fromCharCode(65 + r * cols + cIdx), x + cw / 2, y + chh / 2, fs + 1, both ? p.accent : p.muted, 'center', 700);
        }
      }
      monoLabel(g, `${locale === 'pt' ? 'coluna' : 'column'} ${col + 1}`, gx + col * (cw + gap) + cw / 2, gy + rows * (chh + gap) + 6, fs - 1, p.accent);
      const x1 = gx + cols * cw + (cols - 1) * gap + 14;
      const x2 = w - 24;
      const cyC = gy + 60;
      g.beginPath();
      g.moveTo(x1, cyC);
      g.lineTo(x2, cyC);
      g.strokeStyle = p.border;
      g.stroke();
      monoLabel(g, locale === 'pt' ? 'cabo serial síncrono' : 'synchronous serial cable', (x1 + x2) / 2, cyC + 20, fs - 1, p.muted);
      rr(g, x2 - 130, cyC - 42, 130, 34, 8);
      g.strokeStyle = p.strong;
      g.stroke();
      label(g, locale === 'pt' ? 'controlador' : 'controller', x2 - 65, cyC - 25, fs - 1, p.ink);
      monoLabel(g, `scan code ${ch} · ${hwInfo.scan} · ${hwInfo.scan === '0x1E' ? '' : ''}${(parseInt(hwInfo.scan, 16) || 0).toString(2).padStart(8, '0')}₂`, w / 2, h - 24, fs, p.muted);
    } else if (station === 2) {
      const vx = w * 0.12;
      const vy = top + 14;
      const vw = Math.min(300, w * 0.42);
      const vh = 196;
      label(g, locale === 'pt' ? 'vetor de interrupções' : 'interrupt vector', vx, vy - 8, fs - 1, p.muted, 'left');
      ['IRQ0 · timer', 'IRQ1 · teclado', 'IRQ2 · cascata', 'IRQ3 · serial', 'IRQ4 · mouse', 'IRQ5 · áudio'].forEach((r, i) => {
        const y = vy + i * 32;
        const active = i === 1;
        rr(g, vx, y, vw, 26, 6);
        g.fillStyle = active ? withAlpha(p.accent, 0.16) : p.surface;
        g.fill();
        g.strokeStyle = active ? p.accent : p.border;
        g.stroke();
        label(g, r, vx + 12, y + 13, fs - 1, active ? p.accent : p.muted, 'left', active ? 700 : 500);
        if (active) label(g, '← você', vx + vw - 10, y + 13, fs - 1, p.accent, 'right', 700);
      });
      const rx = w * 0.68;
      const ry = vy + vh / 2 - 10;
      const rad = Math.min(74, w * 0.12);
      label(g, 'ring buffer', rx, ry - rad - 14, fs - 1, p.muted);
      g.beginPath();
      g.arc(rx, ry, rad, 0, Math.PI * 2);
      g.strokeStyle = p.border;
      g.lineWidth = 3;
      g.stroke();
      const startA = -Math.PI / 2;
      const sweep = (0.25 + clamp(stepProgress, 0, 1) * 0.65) * Math.PI * 2;
      g.beginPath();
      g.arc(rx, ry, rad, startA, startA + sweep);
      g.strokeStyle = p.accent;
      g.stroke();
      const hx = rx + Math.cos(startA + sweep) * rad;
      const hy = ry + Math.sin(startA + sweep) * rad;
      g.beginPath();
      g.arc(hx, hy, 6, 0, Math.PI * 2);
      g.fillStyle = p.accent;
      g.fill();
      label(g, locale === 'pt' ? 'cabeça do anel avança sem perder eventos' : 'ring head advances without dropping events', rx, ry + rad + 18, fs - 1, p.muted);
      void vh;
    } else if (station === 3) {
      label(g, `${ch} · ${locale === 'pt' ? 'decimal' : 'decimal'} ${hwInfo.cp} · UTF-8 ${hwInfo.utf8}`, w / 2, top + 26, fs + 2, p.ink, 'center', 700);
      const weights = [128, 64, 32, 16, 8, 4, 2, 1];
      const bw = Math.min(64, (w - 48) / 8 - 6);
      const totalW = 8 * bw + 7 * 6;
      const x0 = (w - totalW) / 2;
      const y = top + 70;
      weights.forEach((wt, i) => {
        const lit = (hwInfo.cp & wt) !== 0;
        const x = x0 + i * (bw + 6);
        rr(g, x, y, bw, 58, 8);
        g.fillStyle = lit ? withAlpha(p.accent, 0.22) : p.surface;
        g.fill();
        g.strokeStyle = lit ? p.accent : p.border;
        g.stroke();
        monoLabel(g, String(wt), x + bw / 2, y + 32, fs - 1, lit ? p.accent : p.muted);
        monoLabel(g, lit ? '1' : '0', x + bw / 2, y + 72, fs + 2, lit ? p.accent : p.muted, 'center', 700);
      });
      label(g, locale === 'pt' ? 'pesos 128 · 64 · 32 · 16 · 8 · 4 · 2 · 1 — somam o código' : 'weights 128 · 64 · 32 · 16 · 8 · 4 · 2 · 1 — sum to the code point', w / 2, y + 104, fs - 1, p.muted);
    } else if (station === 4) {
      const gs = Math.min(180, h - top - 80);
      const gx = w * 0.16;
      const gy = top + 22;
      // grade amostrada
      const cells = 10;
      const cell = gs / cells;
      for (let r = 0; r < cells; r++) {
        for (let cIdx = 0; cIdx < cells; cIdx++) {
          const coverage = clamp(0.5 + 0.5 * Math.sin(cIdx * 0.7 + r * 1.1 + stepProgress * 4), 0, 1);
          const inside = Math.abs(r - cIdx * 0.7 - 2) < 2.2;
          g.fillStyle = withAlpha(p.accent, inside ? 0.15 + coverage * 0.55 : 0.04);
          g.fillRect(gx + cIdx * cell + 1, gy + r * cell + 1, cell - 2, cell - 2);
        }
      }
      g.strokeStyle = p.border;
      g.strokeRect(gx, gy, gs, gs);
      label(g, locale === 'pt' ? 'nós e hastes Bézier' : 'Bézier nodes and stems', gx + gs / 2, gy + gs + 18, fs - 1, p.accent);
      // curva com pontos de controle
      const bx = w * 0.62;
      const by = top + 40;
      const bw2 = w - bx - 30;
      const bh2 = Math.min(150, h - top - 90);
      g.beginPath();
      g.moveTo(bx, by + bh2 * 0.85);
      g.bezierCurveTo(bx + bw2 * 0.3, by + bh2 * 0.05, bx + bw2 * 0.55, by + bh2 * 0.95, bx + bw2, by + bh2 * 0.3);
      g.strokeStyle = p.accent;
      g.lineWidth = 3;
      g.stroke();
      const cps: [number, number][] = [
        [bx, by + bh2 * 0.85],
        [bx + bw2 * 0.3, by + bh2 * 0.05],
        [bx + bw2 * 0.55, by + bh2 * 0.95],
        [bx + bw2, by + bh2 * 0.3]
      ];
      g.setLineDash([4, 4]);
      g.beginPath();
      g.moveTo(cps[0][0], cps[0][1]);
      g.lineTo(cps[1][0], cps[1][1]);
      g.moveTo(cps[2][0], cps[2][1]);
      g.lineTo(cps[3][0], cps[3][1]);
      g.strokeStyle = p.muted;
      g.lineWidth = 1.2;
      g.stroke();
      g.setLineDash([]);
      cps.forEach(([x, y]) => {
        g.beginPath();
        g.arc(x, y, 5, 0, Math.PI * 2);
        g.fillStyle = p.surface;
        g.fill();
        g.strokeStyle = p.strong;
        g.stroke();
      });
      label(g, locale === 'pt' ? 'grade amostrada: cobertura vira intensidade' : 'sampled grid: coverage becomes intensity', bx + bw2 / 2, by + bh2 + 18, fs - 1, p.muted);
    } else {
      const cols = 5;
      const rows = 3;
      const cell = Math.min(56, (w - 80) / (cols * 3));
      const x0 = (w - cols * cell * 3 - (cols - 1) * 14) / 2;
      const y0 = top + 44;
      const glyph = (cx: number, cy: number, size: number, color: string, alpha: number) => {
        g.save();
        g.globalAlpha = alpha;
        g.fillStyle = color;
        g.font = `700 ${size}px "Plus Jakarta Sans", "Inter", sans-serif`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(ch, cx, cy);
        g.restore();
      };
      for (let r = 0; r < rows; r++) {
        for (let cIdx = 0; cIdx < cols; cIdx++) {
          const baseX = x0 + cIdx * (cell * 3 + 14);
          const baseY = y0 + r * (cell + 12);
          const on = (r * cols + cIdx) % 3 !== 2 || stepProgress > 0.4;
          glyph(baseX + cell * 0.5, baseY + cell / 2, cell * 0.95, '#d70015', on ? 0.75 : 0.25);
          glyph(baseX + cell * 1.5, baseY + cell / 2, cell * 0.95, '#0b7a3e', on ? 0.75 : 0.25);
          glyph(baseX + cell * 2.5, baseY + cell / 2, cell * 0.95, '#0066cc', on ? 0.75 : 0.25);
          g.strokeStyle = p.border;
          g.strokeRect(baseX, baseY, cell * 3, cell);
        }
      }
      monoLabel(g, 'R', x0 + cell * 0.5, y0 - 18, fs, '#d70015');
      monoLabel(g, 'G', x0 + cell * 1.5, y0 - 18, fs, '#0b7a3e');
      monoLabel(g, 'B', x0 + cell * 2.5, y0 - 18, fs, '#0066cc');
      label(
        g,
        locale === 'pt'
          ? `“${ch}” montado por intensidade de subpixel — anti-aliasing nasce aqui`
          : `“${ch}” built from subpixel intensity — anti-aliasing is born here`,
        w / 2,
        y0 + rows * (cell + 12) + 8,
        fs - 1,
        p.muted
      );
    }
    void time;
  }

  /* ---------------- cena ALGO (ordenacao-algoritmos) ---------------- */

  type AlgoKey = 'insertion' | 'merge' | 'quick';
  interface Frame {
    arr: number[];
    cmp: number;
    moves: number;
    hi: number[];
    pivot: number;
  }

  let algoScenario: 'random' | 'reversed' | 'nearly' = 'random';
  let algoN = 16;
  let algoSpeed = 1;
  let raceRunning = false;
  let raceAnnounced = false;
  let raceInput: number[] = [];
  let raceFrames: Record<AlgoKey, Frame[]> = { insertion: [], merge: [], quick: [] };
  let raceCursors: Record<AlgoKey, number> = { insertion: 0, merge: 0, quick: 0 };

  function makeInput(scenario: typeof algoScenario, n: number): number[] {
    let seed = 1234567;
    const rnd = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    const arr = Array.from({ length: n }, () => 1 + Math.floor(rnd() * n));
    if (scenario === 'reversed') arr.sort((a, b) => b - a);
    else if (scenario === 'nearly') {
      arr.sort((a, b) => a - b);
      for (let i = 0; i < Math.min(3, n - 1); i++) {
        const j = Math.floor(rnd() * n);
        const t = arr[i];
        arr[i] = arr[j];
        arr[j] = t;
      }
    }
    return arr;
  }

  function insertionFrames(input: number[]): Frame[] {
    const a = input.slice();
    const frames: Frame[] = [{ arr: a.slice(), cmp: 0, moves: 0, hi: [], pivot: -1 }];
    let cmp = 0;
    let moves = 0;
    for (let i = 1; i < a.length; i++) {
      let j = i;
      while (j > 0) {
        cmp++;
        frames.push({ arr: a.slice(), cmp, moves, hi: [j - 1, j], pivot: -1 });
        if (a[j - 1] <= a[j]) break;
        const t = a[j];
        a[j] = a[j - 1];
        a[j - 1] = t;
        moves++;
        j--;
        frames.push({ arr: a.slice(), cmp, moves, hi: [j, j + 1], pivot: -1 });
      }
    }
    frames.push({ arr: a.slice(), cmp, moves, hi: [], pivot: -1 });
    return frames;
  }

  function mergeFrames(input: number[]): Frame[] {
    const a = input.slice();
    const frames: Frame[] = [{ arr: a.slice(), cmp: 0, moves: 0, hi: [], pivot: -1 }];
    let cmp = 0;
    let moves = 0;
    const rec = (lo: number, hi: number) => {
      if (hi - lo <= 1) return;
      const mid = (lo + hi) >> 1;
      rec(lo, mid);
      rec(mid, hi);
      const left = a.slice(lo, mid);
      const right = a.slice(mid, hi);
      let i = 0;
      let j = 0;
      let k = lo;
      const seg: number[] = [];
      for (let s = lo; s < hi; s++) seg.push(s);
      while (i < left.length && j < right.length) {
        cmp++;
        frames.push({ arr: a.slice(), cmp, moves, hi: [lo + i, mid + j], pivot: -1 });
        if (left[i] <= right[j]) a[k++] = left[i++];
        else a[k++] = right[j++];
        moves++;
        frames.push({ arr: a.slice(), cmp, moves, hi: [k - 1], pivot: -1 });
      }
      while (i < left.length) {
        a[k++] = left[i++];
        moves++;
      }
      while (j < right.length) {
        a[k++] = right[j++];
        moves++;
      }
      void seg;
      frames.push({ arr: a.slice(), cmp, moves, hi: [], pivot: -1 });
    };
    rec(0, a.length);
    return frames;
  }

  function quickFrames(input: number[]): Frame[] {
    const a = input.slice();
    const frames: Frame[] = [{ arr: a.slice(), cmp: 0, moves: 0, hi: [], pivot: -1 }];
    let cmp = 0;
    let moves = 0;
    const rec = (lo: number, hi: number) => {
      if (hi - lo <= 1) return;
      const pivotVal = a[hi - 1];
      let store = lo;
      for (let j = lo; j < hi - 1; j++) {
        cmp++;
        frames.push({ arr: a.slice(), cmp, moves, hi: [j, store], pivot: hi - 1 });
        if (a[j] < pivotVal) {
          if (store !== j) {
            const t = a[store];
            a[store] = a[j];
            a[j] = t;
            moves++;
          }
          store++;
        }
      }
      if (store !== hi - 1) {
        const t = a[store];
        a[store] = a[hi - 1];
        a[hi - 1] = t;
        moves++;
      }
      frames.push({ arr: a.slice(), cmp, moves, hi: [store], pivot: store });
      rec(lo, store);
      rec(store + 1, hi);
    };
    rec(0, a.length);
    return frames;
  }

  function frameAt(frames: Frame[], cursor: number): Frame {
    if (!frames.length) return { arr: [], cmp: 0, moves: 0, hi: [], pivot: -1 };
    const i = clamp(Math.floor(cursor), 0, frames.length - 1);
    return frames[i];
  }

  function rebuildRace() {
    raceInput = makeInput(algoScenario, algoN);
    raceFrames = {
      insertion: insertionFrames(raceInput),
      merge: mergeFrames(raceInput),
      quick: quickFrames(raceInput)
    };
    raceCursors = { insertion: 0, merge: 0, quick: 0 };
    raceRunning = false;
    raceAnnounced = false;
  }

  function raceRate(): number {
    const lens = (Object.values(raceFrames) as Frame[][]).map((f) => Math.max(1, f.length - 1));
    return Math.max(6, 40 / Math.max(...lens) * 10);
  }

  function drawBars(
    g: CanvasRenderingContext2D,
    arr: number[],
    x0: number,
    yBase: number,
    maxW: number,
    maxH: number,
    p: Palette,
    hi: number[],
    pivot: number
  ) {
    if (!arr.length) return;
    const bw = maxW / arr.length;
    const maxV = Math.max(...arr, algoN, 1);
    arr.forEach((v, i) => {
      const hgt = (v / maxV) * maxH;
      const isHi = hi.includes(i);
      const isPivot = i === pivot;
      g.fillStyle = isPivot ? '#d70015' : withAlpha(p.accent, isHi ? 0.95 : 0.55);
      g.fillRect(x0 + i * bw + 1, yBase - hgt, Math.max(2, bw - 2), hgt);
    });
  }

  function drawAlgo(
    g: CanvasRenderingContext2D,
    w: number,
    h: number,
    stage: number,
    stepProgress: number,
    time: number,
    dt: number,
    p: Palette,
    fs: number
  ) {
    const top = 58;
    const availH = Math.max(90, h - top - 34);
    if (stage === 0) {
      stageHeader(g, w, locale === 'pt' ? 'Insertion Sort — a parede quadrática' : 'Insertion Sort — the quadratic wall', locale === 'pt' ? 'arcos ligam cada par comparado · contador ao vivo' : 'arcs link each compared pair · live counter', p, fs);
      const fr = frameAt(raceFrames.insertion, stepProgress * Math.max(0, raceFrames.insertion.length - 1));
      drawBars(g, fr.arr, 20, top + availH, w - 40, availH - 10, p, fr.hi, -1);
      // arcos
      if (fr.hi.length === 2) {
        const bw = (w - 40) / Math.max(1, fr.arr.length);
        const maxV = Math.max(...fr.arr, 1);
        const xa = 20 + fr.hi[0] * bw + bw / 2;
        const xb = 20 + fr.hi[1] * bw + bw / 2;
        const ya = top + availH - (fr.arr[fr.hi[0]] / maxV) * (availH - 10);
        const yb = top + availH - (fr.arr[fr.hi[1]] / maxV) * (availH - 10);
        g.beginPath();
        g.moveTo(xa, ya);
        g.quadraticCurveTo((xa + xb) / 2, Math.min(ya, yb) - 26, xb, yb);
        g.strokeStyle = p.accent;
        g.lineWidth = 2;
        g.stroke();
      }
      monoLabel(g, `${locale === 'pt' ? 'comparações' : 'comparisons'}: ${fr.cmp} · ${locale === 'pt' ? 'movimentos' : 'moves'}: ${fr.moves}`, w - 16, top + 14, fs, p.muted, 'right');
      label(g, 'n(n−1)/2', w / 2, h - 14, fs + 1, p.muted);
    } else if (stage === 1) {
      stageHeader(g, w, locale === 'pt' ? 'Merge Sort — dividir até restar 1' : 'Merge Sort — split down to 1', locale === 'pt' ? 'colchetes por andar da árvore · profundidade log₂ n' : 'brackets per tree level · depth log₂ n', p, fs);
      const fr = frameAt(raceFrames.merge, stepProgress * Math.max(0, raceFrames.merge.length - 1));
      drawBars(g, fr.arr, 20, top + availH, w - 40, availH - 16, p, fr.hi, -1);
      // colchetes por nível
      const levels = Math.max(1, Math.ceil(Math.log2(Math.max(2, fr.arr.length))));
      const bw = (w - 40) / Math.max(1, fr.arr.length);
      for (let lv = 0; lv <= levels; lv++) {
        const segLen = Math.max(1, Math.round(fr.arr.length / Math.pow(2, lv)));
        const y = top + availH + 8 + lv * 2;
        g.strokeStyle = withAlpha(p.accent, 0.7 - lv * 0.12);
        for (let s = 0; s < fr.arr.length; s += segLen) {
          const x = 20 + s * bw;
          const x2 = 20 + Math.min(fr.arr.length, s + segLen) * bw;
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x2, y);
          g.stroke();
        }
        void y;
      }
      monoLabel(g, `${locale === 'pt' ? 'comparações' : 'comparisons'}: ${fr.cmp}`, w - 16, top + 14, fs, p.muted, 'right');
    } else if (stage === 2) {
      stageHeader(g, w, 'Quick Sort — particionar em volta do pivô', locale === 'pt' ? 'o pivô (vermelho) separa menores e maiores' : 'the pivot (red) splits smaller and larger', p, fs);
      const fr = frameAt(raceFrames.quick, stepProgress * Math.max(0, raceFrames.quick.length - 1));
      drawBars(g, fr.arr, 20, top + availH, w - 40, availH - 10, p, fr.hi, fr.pivot);
      monoLabel(g, `${locale === 'pt' ? 'comparações' : 'comparisons'}: ${fr.cmp} · ${locale === 'pt' ? 'movimentos' : 'moves'}: ${fr.moves}`, w - 16, top + 14, fs, p.muted, 'right');
      if (fr.pivot >= 0 && fr.arr.length) {
        const bw = (w - 40) / fr.arr.length;
        const px = 20 + fr.pivot * bw + bw / 2;
        monoLabel(g, 'pivô', px, top + availH + 12, fs - 1, '#d70015');
      }
    } else if (stage === 3) {
      stageHeader(g, w, locale === 'pt' ? 'n² contra n log₂ n' : 'n² vs n log₂ n', '', p, fs);
      const x0 = 54;
      const y0 = top + availH;
      const cw = w - x0 - 24;
      const chh = availH - 18;
      g.strokeStyle = p.border;
      g.stroke();
      g.beginPath();
      g.moveTo(x0, y0);
      g.lineTo(x0 + cw, y0);
      g.moveTo(x0, y0);
      g.lineTo(x0, y0 - chh);
      g.stroke();
      const nMax = Math.max(12, algoN);
      const drawCurve = (fn: (n: number) => number, color: string) => {
        g.beginPath();
        for (let i = 0; i <= 60; i++) {
          const n = 1 + (nMax * i) / 60;
          const v = fn(n);
          const vmax = Math.max(nMax * nMax, nMax * Math.log2(Math.max(2, nMax)));
          const x = x0 + (i / 60) * cw;
          const y = y0 - (v / vmax) * chh;
          if (i === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        }
        g.strokeStyle = color;
        g.lineWidth = 2.5;
        g.stroke();
      };
      drawCurve((n) => n * n, '#d70015');
      drawCurve((n) => n * Math.log2(Math.max(2, n)), p.accent);
      const vmaxAll = Math.max(nMax * nMax, nMax * Math.log2(Math.max(2, nMax)));
      const ySq = y0 - ((nMax * nMax) / vmaxAll) * chh;
      const yNg = y0 - ((nMax * Math.log2(Math.max(2, nMax))) / vmaxAll) * chh;
      monoLabel(g, 'n²', x0 + cw - 20, ySq - 8, fs + 1, '#d70015', 'right');
      monoLabel(g, 'n log₂ n', x0 + cw - 20, yNg + 14, fs + 1, p.accent, 'right');
      label(g, 'n', x0 + cw, y0 + 16, fs, p.muted, 'right');
      label(g, locale === 'pt' ? 'custo (comparações)' : 'cost (comparisons)', x0 + 8, top + 8, fs - 1, p.muted, 'left');
    } else {
      // corrida ao vivo
      stageHeader(
        g,
        w,
        locale === 'pt' ? 'Corrida ao vivo — mesmo vetor, três algoritmos' : 'Live race — same array, three algorithms',
        algoScenario === 'reversed'
          ? locale === 'pt'
            ? 'cenário invertido · o pivô decide'
            : 'reversed array · the pivot decides'
          : algoScenario === 'nearly'
            ? locale === 'pt'
              ? 'cenário quase ordenado · inserção agradece'
              : 'nearly sorted · insertion thanks you'
            : locale === 'pt'
              ? 'cenário aleatório · as três largam iguais'
              : 'random array · all three start equal',
        p,
        fs
      );
      if (raceRunning) {
        const rate = raceRate() * algoSpeed;
        (Object.keys(raceCursors) as AlgoKey[]).forEach((key) => {
          raceCursors[key] = Math.min(
            Math.max(0, raceFrames[key].length - 1),
            raceCursors[key] + dt * rate
          );
        });
        const doneAll = (Object.keys(raceCursors) as AlgoKey[]).every(
          (key) => raceCursors[key] >= Math.max(0, raceFrames[key].length - 1)
        );
        if (doneAll && !raceAnnounced) {
          raceAnnounced = true;
          raceRunning = false;
        }
      }
      const algos: { key: AlgoKey; name: string }[] = [
        { key: 'insertion', name: 'Insertion' },
        { key: 'merge', name: 'Merge' },
        { key: 'quick', name: 'Quick' }
      ];
      const laneH = availH / 3;
      algos.forEach((algo, li) => {
        const fr = frameAt(raceFrames[algo.key], raceCursors[algo.key]);
        const total = Math.max(1, raceFrames[algo.key].length - 1);
        const frac = clamp(raceCursors[algo.key] / total, 0, 1);
        const yBase = top + laneH * (li + 1) - 16;
        label(g, algo.name, 20, top + laneH * li + 12, fs, p.ink, 'left', 700);
        monoLabel(g, `cmp ${fr.cmp}`, w - 16, top + laneH * li + 12, fs, p.muted, 'right');
        drawBars(g, fr.arr, 20, yBase, w - 40, laneH - 34, p, fr.hi, fr.pivot);
        g.fillStyle = p.track;
        g.fillRect(20, yBase + 5, w - 40, 4);
        g.fillStyle = p.accent;
        g.fillRect(20, yBase + 5, (w - 40) * frac, 4);
      });
      if (!raceRunning && raceCursors.insertion === 0 && !raceAnnounced) {
        label(
          g,
          locale === 'pt' ? 'Aperte Iniciar para correr.' : 'Press Start to race.',
          w / 2,
          h - 14,
          fs,
          p.accent
        );
      }
    }
    void time;
  }

  /* ---------------- cena OS (so-processos) ---------------- */

  type ProcState = 'NOVO' | 'PRONTO' | 'EXECUTANDO' | 'BLOQUEADO' | 'ZUMBI';
  interface Proc {
    pid: number;
    name: string;
    ppid: number;
    state: ProcState;
    pc: number;
    rax: number;
    rsp: number;
  }
  let osProcs: Proc[] = [];
  let osLog = '';
  let osSeq = 103;

  function osReset() {
    osProcs = [
      { pid: 100, name: 'shell', ppid: 1, state: 'EXECUTANDO', pc: 412, rax: 7, rsp: 88 },
      { pid: 101, name: 'editor', ppid: 100, state: 'PRONTO', pc: 96, rax: 0, rsp: 64 }
    ];
    osSeq = 102;
    osLog = locale === 'pt' ? 'kernel: shell em execução, editor na fila de prontos.' : 'kernel: shell running, editor in the ready queue.';
  }

  function osRunning(): Proc | undefined {
    return osProcs.find((pr) => pr.state === 'EXECUTANDO');
  }

  function osScheduleNext(why: string) {
    const next = osProcs.find((pr) => pr.state === 'PRONTO');
    if (next) {
      next.state = 'EXECUTANDO';
      osLog = `${why} → ${next.name} (PID ${next.pid}) ${locale === 'pt' ? 'assume a CPU' : 'takes the CPU'}`;
    } else {
      osLog = `${why} → ${locale === 'pt' ? 'CPU ociosa' : 'idle CPU'}`;
    }
    osProcs = osProcs.slice();
  }

  function osFork() {
    const parent = osRunning();
    const pid = ++osSeq;
    const names = ['worker', 'filho', 'tarefa', 'leitor'];
    const child: Proc = {
      pid,
      name: `${names[pid % names.length]}-${pid}`,
      ppid: parent?.pid ?? 100,
      state: 'PRONTO',
      pc: 128,
      rax: 0,
      rsp: 72
    };
    osProcs = [...osProcs, child];
    osLog = `fork(): PID ${pid} (${child.name}) ${locale === 'pt' ? 'criado' : 'created'} → PRONTO`;
  }

  function osSched() {
    const run = osRunning();
    if (run) run.state = 'PRONTO';
    osScheduleNext('escalonar()');
  }

  function osRead() {
    const run = osRunning();
    if (!run) {
      osLog = locale === 'pt' ? 'kernel: ninguém executando para bloquear.' : 'kernel: nobody running to block.';
      return;
    }
    run.state = 'BLOQUEADO';
    osLog = `${run.name} (PID ${run.pid}) read() → BLOQUEADO (I/O)`;
    osScheduleNext('read()');
  }

  function osIoDone() {
    const blocked = osProcs.find((pr) => pr.state === 'BLOQUEADO');
    if (!blocked) {
      osLog = locale === 'pt' ? 'kernel: nenhum I/O pendente.' : 'kernel: no pending I/O.';
      return;
    }
    blocked.state = 'PRONTO';
    osLog = `I/O ${locale === 'pt' ? 'concluído' : 'done'}: PID ${blocked.pid} (${blocked.name}) → PRONTO`;
    osProcs = osProcs.slice();
  }

  function osExit() {
    const run = osRunning();
    if (!run) {
      osLog = locale === 'pt' ? 'kernel: exit() sem processo EXECUTANDO.' : 'kernel: exit() with nobody running.';
      return;
    }
    run.state = 'ZUMBI';
    osLog = `${run.name} (PID ${run.pid}) exit() → ZUMBI (${locale === 'pt' ? 'aguarda wait do pai' : 'awaits parent wait'})`;
    osScheduleNext('exit()');
  }

  function osWait() {
    const zombie = osProcs.find((pr) => pr.state === 'ZUMBI');
    if (!zombie) {
      osLog = locale === 'pt' ? 'wait(): nenhum filho zumbi para colher.' : 'wait(): no zombie child to reap.';
      return;
    }
    osProcs = osProcs.filter((pr) => pr.pid !== zombie.pid);
    osLog = `wait(): PID ${zombie.pid} (${zombie.name}) ${locale === 'pt' ? 'colhido — ficha apagada' : 'reaped — record deleted'}`;
  }

  function drawOs(
    g: CanvasRenderingContext2D,
    w: number,
    h: number,
    stage: number,
    stepProgress: number,
    time: number,
    p: Palette,
    fs: number
  ) {
    const top = 58;
    const availH = Math.max(90, h - top - 30);
    if (stage === 0) {
      stageHeader(g, w, locale === 'pt' ? '1 trabalho · CPU parada em I/O' : '1 job · CPU idle on I/O', '', p, fs);
      const bw = w - 48;
      const bx = 24;
      const by = top + availH * 0.34;
      const bh = 54;
      label(g, locale === 'pt' ? 'sem próximo trabalho' : 'no next job', bx + 8, by + bh + 22, fs, p.muted, 'left');
      const runSeg = bw * 0.16;
      const waitSeg = bw * 0.66;
      g.fillStyle = withAlpha(p.accent, 0.75);
      g.fillRect(bx, by + 2, runSeg - 2, bh - 4);
      g.fillStyle = withAlpha(p.muted, 0.35);
      g.fillRect(bx + runSeg, by + 2, waitSeg - 2, bh - 4);
      g.fillStyle = withAlpha(p.border, 0.5);
      g.fillRect(bx + runSeg + waitSeg, by + 2, bw - runSeg - waitSeg - 2, bh - 4);
      label(g, locale === 'pt' ? 'trabalho' : 'job', bx + runSeg / 2, by + bh / 2, fs, '#ffffff', 'center', 700);
      label(g, 'I/O …', bx + runSeg + waitSeg / 2, by + bh / 2, fs + 2, p.ink, 'center', 700);
      label(
        g,
        locale === 'pt' ? 'Esperar o disco congela tudo: não há para onde trocar.' : 'Waiting on disk freezes everything: nowhere to switch to.',
        w / 2,
        by + bh + 52,
        fs,
        p.muted
      );
    } else if (stage === 1) {
      stageHeader(g, w, locale === 'pt' ? '02 · PCB — a ficha completa, em camadas' : '02 · PCB — the full record, in layers', '', p, fs);
      const bw = Math.min(420, w - 48);
      const bx = (w - bw) / 2;
      const by = top + 10;
      const bh = availH - 10;
      rr(g, bx, by, bw, bh, 14);
      g.fillStyle = p.surface;
      g.fill();
      g.strokeStyle = p.strong;
      g.lineWidth = 2;
      g.stroke();
      label(g, 'PCB[101] · editor', bx + 18, by + 24, fs + 1, p.ink, 'left', 700);
      const rows =
        locale === 'pt'
          ? [
              ['PID', '101'],
              ['PPID (pai)', '100'],
              ['Estado', 'PRONTO'],
              ['PC', '96'],
              ['Registradores', 'RAX 0 · RSP 64'],
              ['Mapa de memória', 'texto · heap · pilha'],
              ['Arquivos abertos', '3 (0, 1, 2)']
            ]
          : [
              ['PID', '101'],
              ['PPID (parent)', '100'],
              ['State', 'READY'],
              ['PC', '96'],
              ['Registers', 'RAX 0 · RSP 64'],
              ['Memory map', 'text · heap · stack'],
              ['Open files', '3 (0, 1, 2)']
            ];
      const lineH = Math.min(34, (bh - 56) / rows.length);
      rows.forEach(([k, v], i) => {
        const y = by + 52 + i * lineH + lineH / 2;
        if (i > 0) {
          g.beginPath();
          g.moveTo(bx + 14, y - lineH / 2);
          g.lineTo(bx + bw - 14, y - lineH / 2);
          g.strokeStyle = p.border;
          g.lineWidth = 1;
          g.stroke();
        }
        label(g, k, bx + 18, y, fs, p.muted, 'left', 500);
        label(g, v, bx + bw - 18, y, fs, p.ink, 'right', 700);
      });
      label(
        g,
        locale === 'pt' ? 'sem caixa-preta: cada campo é um dado que o kernel move na troca' : 'no black box: each field is data the kernel moves on a switch',
        w / 2,
        by + bh + 16,
        fs - 1,
        p.muted
      );
    } else if (stage === 2) {
      stageHeader(g, w, locale === 'pt' ? 'Troca de contexto em câmera lenta' : 'Context switch in slow motion', locale === 'pt' ? 'role devagar: tudo volta, porque trocar é só mover dados' : 'scroll slowly: everything comes back, switching is just moving data', p, fs);
      const sp = clamp(stepProgress, 0, 1);
      const bw = Math.min(190, w * 0.3);
      const bh = Math.min(150, availH - 30);
      const by = top + 26;
      const boxA = { x: 24, y: by };
      const boxB = { x: w - 24 - bw, y: by };
      const cpuW = Math.min(170, w * 0.26);
      const cpu = { x: (w - cpuW) / 2, y: by + bh * 0.18 };
      const drawPcbBox = (bx: number, titleText: string, active: boolean) => {
        rr(g, bx, by, bw, bh, 12);
        g.fillStyle = active ? withAlpha(p.accent, 0.1) : p.surface;
        g.fill();
        g.strokeStyle = active ? p.accent : p.border;
        g.lineWidth = active ? 2 : 1.5;
        g.stroke();
        label(g, titleText, bx + 14, by + 20, fs, active ? p.accent : p.muted, 'left', 700);
        ['PC', 'RAX', 'RSP'].forEach((r, i) => {
          label(g, `${r} · ${[412, 7, 88][i]}`, bx + 14, by + 48 + i * 26, fs - 1, p.muted, 'left');
        });
      };
      drawPcbBox(boxA.x, 'PCB[100] · shell', sp < 0.45);
      drawPcbBox(boxB.x, 'PCB[101] · editor', sp > 0.55);
      // CPU central
      rr(g, cpu.x, cpu.y, cpuW, 92, 12);
      g.fillStyle = p.surface;
      g.fill();
      g.strokeStyle = p.strong;
      g.lineWidth = 2;
      g.stroke();
      const cpuLabel = sp < 0.45 ? 'CPU · PID 100' : sp > 0.55 ? 'CPU · PID 101' : `CPU · ${locale === 'pt' ? 'trocando…' : 'switching…'}`;
      label(g, cpuLabel, cpu.x + cpuW / 2, cpu.y + 30, fs, p.ink, 'center', 700);
      label(g, sp < 0.5 ? 'PC 412 · RAX 7' : 'PC 96 · RAX 0', cpu.x + cpuW / 2, cpu.y + 56, fs - 1, p.muted);
      // setas de mover registradores
      const arrow = (x1: number, y1: number, x2: number, y2: number, frac: number, color: string) => {
        const mx = lerp(x1, x2, frac);
        const my = lerp(y1, y2, frac);
        g.beginPath();
        g.moveTo(x1, y1);
        g.lineTo(mx, my);
        g.strokeStyle = color;
        g.lineWidth = 2;
        g.stroke();
        g.beginPath();
        g.arc(mx, my, 4, 0, Math.PI * 2);
        g.fillStyle = color;
        g.fill();
      };
      const saveFrac = smoothstep(0.05, 0.5, sp);
      const loadFrac = smoothstep(0.5, 0.95, sp);
      arrow(boxA.x + bw, by + 62, cpu.x, cpu.y + 46, saveFrac, p.muted);
      arrow(cpu.x + cpuW, cpu.y + 46, boxB.x, by + 62, loadFrac, p.accent);
      label(g, '← ' + (locale === 'pt' ? 'role para trás: tudo volta, porque trocar é só mover dados' : 'scroll back: everything returns, switching is just moving data'), w / 2, by + bh + 22, fs - 1, p.muted);
    } else if (stage === 3) {
      stageHeader(g, w, locale === 'pt' ? 'Estados do processo' : 'Process states', '', p, fs);
      const states =
        locale === 'pt'
          ? ['NOVO', 'PRONTO', 'EXECUTANDO', 'BLOQUEADO', 'ZUMBI']
          : ['NEW', 'READY', 'RUNNING', 'BLOCKED', 'ZOMBIE'];
      const bw = (w - 48 - (states.length - 1) * 18) / states.length;
      const by = top + availH * 0.36;
      const bh = 56;
      states.forEach((s, i) => {
        const x = 24 + i * (bw + 18);
        const active = i === Math.floor(((time * 0.35) % 1) * states.length);
        rr(g, x, by, bw, bh, 10);
        g.fillStyle = active ? withAlpha(p.accent, 0.16) : p.surface;
        g.fill();
        g.strokeStyle = active ? p.accent : p.border;
        g.lineWidth = active ? 2 : 1.5;
        g.stroke();
        label(g, truncate(g, s, bw - 10), x + bw / 2, by + bh / 2, fs - 1, active ? p.accent : p.ink, 'center', 700);
        if (i < states.length - 1) {
          monoLabel(g, '→', x + bw + 9, by + bh / 2, fs + 2, p.muted);
        }
      });
      label(g, locale === 'pt' ? 'exit() → ZUMBI · wait() do pai apaga a ficha' : 'exit() → ZOMBIE · parent wait() erases the record', w / 2, by + bh + 30, fs, p.muted);
      label(g, locale === 'pt' ? 'o filho sai da CPU mas não da tabela, até ser colhido' : 'the child leaves the CPU but not the table, until reaped', w / 2, by + bh + 54, fs - 1, p.muted);
      void time;
    } else {
      stageHeader(g, w, locale === 'pt' ? 'Simulador PCB ao vivo' : 'Live PCB simulator', locale === 'pt' ? 'use os botões abaixo do palco' : 'use the buttons below the stage', p, fs);
      const rowsList = osProcs.length ? osProcs : [];
      const bx = 24;
      const bw = w - 48;
      const by = top + 12;
      const rowH = 34;
      // cabeçalho da tabela (folga: colunas fixas, nomes truncados)
      const colX = [bx + 12, bx + 86, bx + 196, bx + 296];
      const headers = ['PID', locale === 'pt' ? 'NOME' : 'NAME', 'PPID', locale === 'pt' ? 'ESTADO' : 'STATE'];
      headers.forEach((hdr, i) => {
        label(g, hdr, colX[i], by + 12, fs - 1, p.muted, 'left', 700);
      });
      rowsList.forEach((pr, i) => {
        const y = by + 30 + i * rowH;
        const stripe = pr.state === 'EXECUTANDO';
        rr(g, bx, y, bw, rowH - 6, 8);
        g.fillStyle = stripe ? withAlpha(p.accent, 0.12) : i % 2 ? p.track : p.surface;
        g.fill();
        g.strokeStyle = stripe ? p.accent : p.border;
        g.lineWidth = 1;
        g.stroke();
        label(g, String(pr.pid), colX[0], y + (rowH - 6) / 2, fs, p.ink, 'left', 700);
        label(g, truncate(g, pr.name, 104), colX[1], y + (rowH - 6) / 2, fs, p.ink, 'left');
        label(g, String(pr.ppid), colX[2], y + (rowH - 6) / 2, fs, p.muted, 'left');
        label(g, pr.state, colX[3], y + (rowH - 6) / 2, fs, stripe ? p.accent : p.muted, 'left', 700);
      });
      if (!rowsList.length) {
        label(g, locale === 'pt' ? 'tabela vazia — fork() para criar' : 'empty table — fork() to create', w / 2, by + 60, fs, p.muted);
      }
      label(g, truncate(g, osLog, w - 40), w / 2, h - 16, fs - 1, p.accent);
    }
  }

  /* ---------------- motor genérico por Parte ---------------- */

  function drawGeneric(
    g: CanvasRenderingContext2D,
    w: number,
    h: number,
    partNum: number,
    stepProgress: number,
    time: number,
    p: Palette,
    fs: number,
    stepTitle: string,
    terms: string[]
  ) {
    const top = 58;
    stageHeader(g, w, stepTitle, '', p, fs);
    const cx = w / 2;
    const cy = top + (h - top) / 2 + 8;
    const R = clamp(Math.min(w, h) * 0.19, 70, 170);
    const prog = clamp(stepProgress, 0, 1);

    if (partNum === 0) {
      // onda + contagem + bitstream
      g.beginPath();
      for (let x = cx - 1.4 * R; x <= cx + 1.4 * R; x += 4) {
        const y = cy - 0.5 * R + Math.sin((x / (0.6 * R)) + time * 1.2) * 0.22 * R;
        if (x === cx - 1.4 * R) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.strokeStyle = p.muted;
      g.lineWidth = 2;
      g.stroke();
      const beads = 7;
      for (let i = 0; i < beads; i++) {
        const lit = i / beads <= prog;
        g.beginPath();
        g.arc(cx - 1.2 * R + i * 0.4 * R, cy + 0.15 * R, R * 0.09, 0, Math.PI * 2);
        g.fillStyle = lit ? withAlpha(p.accent, 0.8) : p.track;
        g.fill();
        g.strokeStyle = p.border;
        g.stroke();
      }
      [0, 1, 1, 0, 1, 0].forEach((b, i) => {
        const x = cx - 1.25 * R + i * 0.5 * R;
        rr(g, x, cy + 0.55 * R, 0.42 * R, 0.34 * R, 6);
        g.fillStyle = b ? withAlpha(p.accent, 0.25) : p.surface;
        g.fill();
        g.strokeStyle = b ? p.accent : p.border;
        g.stroke();
        monoLabel(g, String(b), x + 0.21 * R, cy + 0.72 * R, fs, b ? p.accent : p.muted, 'center', 700);
      });
    } else if (partNum === 1) {
      // relógio (onda quadrada) + registradores pulsando
      g.beginPath();
      const x0 = cx - 1.35 * R;
      const yTop = cy - 0.75 * R;
      const seg = (2.7 * R) / 8;
      g.moveTo(x0, yTop);
      for (let i = 0; i < 8; i++) {
        const up = i % 2 === 0;
        g.lineTo(x0 + (i + 0.5) * seg, up ? yTop : yTop + 0.36 * R);
        g.lineTo(x0 + (i + 1) * seg, up ? yTop : yTop + 0.36 * R);
      }
      g.strokeStyle = p.accent;
      g.lineWidth = 2;
      g.stroke();
      monoLabel(g, 'CLK', x0 - 6, yTop - 12, fs - 1, p.accent, 'left');
      ['PC', 'IR', 'ACC'].forEach((r, i) => {
        const rx = cx - 1.05 * R + i * 0.78 * R;
        const active = i === Math.floor(time * 1.2) % 3;
        rr(g, rx, cy - 0.05 * R, 0.66 * R, 0.5 * R, 8);
        g.fillStyle = active ? withAlpha(p.accent, 0.16) : p.surface;
        g.fill();
        g.strokeStyle = active ? p.accent : p.border;
        g.stroke();
        label(g, r, rx + 0.33 * R, cy + 0.2 * R, fs + 1, active ? p.accent : p.muted, 'center', 700);
      });
      label(g, locale === 'pt' ? 'energia vira porta, porta vira registrador' : 'energy becomes gate, gate becomes register', cx, cy + 0.75 * R, fs - 1, p.muted);
    } else if (partNum === 2) {
      // memória + ponteiro + pilha/heap
      const cells = 8;
      const cw = (2.4 * R) / cells;
      const mx = cx - 1.2 * R;
      const my = cy - 0.35 * R;
      const hit = Math.floor(prog * (cells - 1));
      for (let i = 0; i < cells; i++) {
        rr(g, mx + i * cw, my, cw - 3, 0.44 * R, 5);
        g.fillStyle = i === hit ? withAlpha(p.accent, 0.25) : p.surface;
        g.fill();
        g.strokeStyle = i === hit ? p.accent : p.border;
        g.stroke();
      }
      const px = mx + hit * cw + cw / 2;
      g.beginPath();
      g.moveTo(px, my - 16);
      g.lineTo(px, my - 2);
      g.strokeStyle = p.accent;
      g.lineWidth = 2;
      g.stroke();
      label(g, locale === 'pt' ? 'ponteiro' : 'pointer', px, my - 26, fs - 1, p.accent);
      rr(g, cx - 1.2 * R, cy + 0.35 * R, 1.05 * R, 0.62 * R, 8);
      g.strokeStyle = p.border;
      g.stroke();
      label(g, locale === 'pt' ? 'pilha ↓ cresce' : 'stack ↓ grows', cx - 0.67 * R, cy + 0.66 * R, fs - 1, p.muted);
      rr(g, cx + 0.15 * R, cy + 0.35 * R, 1.05 * R, 0.62 * R, 8);
      g.strokeStyle = p.border;
      g.stroke();
      label(g, locale === 'pt' ? 'heap ↑ cresce' : 'heap ↑ grows', cx + 0.67 * R, cy + 0.66 * R, fs - 1, p.muted);
      for (let i = 0; i < 3; i++) {
        g.fillStyle = withAlpha(p.accent, 0.35 + i * 0.18);
        g.fillRect(cx - 1.05 * R + 8, cy + 0.45 * R + i * 0.14 * R, 0.85 * R, 0.08 * R);
        g.fillRect(cx + 0.3 * R, cy + 0.82 * R - i * 0.14 * R, 0.85 * R, 0.08 * R);
      }
    } else if (partNum === 3) {
      // árvore + grafo + estados
      const nodes: [number, number][] = [
        [cx - 0.95 * R, cy - 0.6 * R],
        [cx - 1.35 * R, cy - 0.05 * R],
        [cx - 0.55 * R, cy - 0.05 * R],
        [cx - 1.5 * R, cy + 0.45 * R],
        [cx - 1.1 * R, cy + 0.45 * R],
        [cx - 0.7 * R, cy + 0.45 * R],
        [cx - 0.35 * R, cy + 0.45 * R]
      ];
      g.strokeStyle = p.border;
      [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, b]) => {
        g.beginPath();
        g.moveTo(nodes[a][0], nodes[a][1]);
        g.lineTo(nodes[b][0], nodes[b][1]);
        g.stroke();
      });
      nodes.forEach(([x, y], i) => {
        const active = i === Math.floor(prog * (nodes.length - 1));
        g.beginPath();
        g.arc(x, y, R * 0.11, 0, Math.PI * 2);
        g.fillStyle = active ? p.accent : p.surface;
        g.fill();
        g.strokeStyle = p.strong;
        g.stroke();
      });
      // máquina de estados à direita
      const sx = cx + 0.75 * R;
      const sy = cy - 0.25 * R;
      g.beginPath();
      g.arc(sx, sy, R * 0.22, 0, Math.PI * 2);
      g.strokeStyle = p.accent;
      g.stroke();
      label(g, 'q0', sx, sy, fs, p.accent, 'center', 700);
      g.beginPath();
      g.arc(sx + 0.85 * R, sy, R * 0.22, 0, Math.PI * 2);
      g.strokeStyle = p.border;
      g.stroke();
      label(g, 'q1', sx + 0.85 * R, sy, fs, p.muted, 'center', 700);
      g.beginPath();
      g.moveTo(sx + R * 0.22, sy);
      g.lineTo(sx + 0.85 * R - R * 0.22, sy);
      g.strokeStyle = p.muted;
      g.stroke();
      monoLabel(g, prog > 0.5 ? '1' : '0', sx + 0.42 * R, sy - 14, fs - 1, p.muted);
    } else if (partNum === 4) {
      // fila de CPU + páginas + chave
      ['P1', 'P2', 'P3'].forEach((nm, i) => {
        const active = i === Math.floor(time * 1.2) % 3;
        const bx = cx - 1.3 * R + i * 0.92 * R;
        rr(g, bx, cy - 0.85 * R, 0.78 * R, 0.46 * R, 8);
        g.fillStyle = active ? withAlpha(p.accent, 0.16) : p.surface;
        g.fill();
        g.strokeStyle = active ? p.accent : p.border;
        g.stroke();
        label(g, nm, bx + 0.39 * R, cy - 0.62 * R, fs + 1, active ? p.accent : p.ink, 'center', 700);
      });
      // quadro de páginas
      const frames = 6;
      const cw = 0.36 * R;
      for (let i = 0; i < frames; i++) {
        const x = cx - 1.3 * R + i * (cw + 5);
        const mapped = i === Math.floor(prog * (frames - 1));
        rr(g, x, cy - 0.05 * R, cw, 0.5 * R, 6);
        g.fillStyle = mapped ? withAlpha(p.accent, 0.22) : p.track;
        g.fill();
        g.strokeStyle = mapped ? p.accent : p.border;
        g.stroke();
      }
      label(g, locale === 'pt' ? 'memória paginada' : 'paged memory', cx - 1.3 * R, cy + 0.62 * R, fs - 1, p.muted, 'left');
      // chave criptográfica estilizada
      const kx = cx + 0.85 * R;
      const ky = cy + 0.35 * R;
      g.beginPath();
      g.arc(kx, ky, R * 0.17, 0, Math.PI * 2);
      g.strokeStyle = p.accent;
      g.lineWidth = 3;
      g.stroke();
      g.beginPath();
      g.moveTo(kx + R * 0.15, ky + R * 0.1);
      g.lineTo(kx + R * 0.42, ky + R * 0.38);
      g.moveTo(kx + R * 0.32, ky + R * 0.28);
      g.lineTo(kx + R * 0.44, ky + R * 0.2);
      g.stroke();
    } else if (partNum === 5) {
      // nós distribuídos + pipeline
      const nodes: [number, number][] = [];
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        nodes.push([cx + Math.cos(a) * 0.85 * R, cy - 0.3 * R + Math.sin(a) * 0.8 * R]);
      }
      g.strokeStyle = p.border;
      [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2]].forEach(([a, b]) => {
        g.beginPath();
        g.moveTo(nodes[a][0], nodes[a][1]);
        g.lineTo(nodes[b][0], nodes[b][1]);
        g.stroke();
      });
      const leaderIdx = Math.floor(time * 0.9) % nodes.length;
      nodes.forEach(([x, y], i) => {
        const isLeader = i === leaderIdx;
        g.beginPath();
        g.arc(x, y, R * 0.14, 0, Math.PI * 2);
        g.fillStyle = isLeader ? withAlpha(p.accent, 0.25) : p.surface;
        g.fill();
        g.strokeStyle = isLeader ? p.accent : p.strong;
        g.stroke();
      });
      const steps5 = locale === 'pt' ? ['HTTP', 'cache', 'réplica'] : ['HTTP', 'cache', 'replica'];
      steps5.forEach((s, i) => {
        const bx = cx - 1.2 * R + i * 0.88 * R;
        rr(g, bx, cy + 0.6 * R, 0.76 * R, 0.36 * R, 8);
        g.strokeStyle = p.border;
        g.stroke();
        label(g, s, bx + 0.38 * R, cy + 0.78 * R, fs - 1, p.muted);
        if (i < 2) monoLabel(g, '→', bx + 0.82 * R, cy + 0.78 * R, fs + 1, p.accent);
      });
    } else {
      // parte 6: tensores + pipeline GPU + qubit + andares
      const tile = 0.3 * R;
      const gap = 0.1 * R;
      for (let r = 0; r < 3; r++) {
        for (let cIdx = 0; cIdx < 4; cIdx++) {
          const wave = 0.5 + 0.5 * Math.sin(time * 2 + cIdx * 0.9 + r * 1.3);
          const x = cx - 1.3 * R + cIdx * (tile + gap);
          const y = cy - 0.7 * R + r * (tile + gap);
          g.fillStyle = withAlpha(p.accent, 0.1 + wave * 0.35);
          rr(g, x, y, tile, tile, 6);
          g.fill();
          g.strokeStyle = p.border;
          g.stroke();
        }
      }
      const qx = cx + 0.85 * R;
      const qy = cy - 0.35 * R;
      g.beginPath();
      g.arc(qx, qy, R * 0.26, 0, Math.PI * 2);
      g.strokeStyle = p.strong;
      g.lineWidth = 2;
      g.stroke();
      g.beginPath();
      g.ellipse(qx, qy, R * 0.34, R * 0.13, -0.5, 0, Math.PI * 2);
      g.strokeStyle = p.accent;
      g.stroke();
      for (let i = 0; i < 7; i++) {
        const x = cx - 1.05 * R + i * 0.32 * R;
        rr(g, x, cy + 0.55 * R, 0.26 * R, 0.3 * R, 4);
        g.fillStyle = i === Math.floor(time * 1.4) % 7 ? withAlpha(p.accent, 0.25) : p.surface;
        g.fill();
        g.strokeStyle = p.border;
        g.stroke();
      }
    }

    // termos da etapa em rodapé do palco (com folga, sem sobrepor o diagrama)
    if (terms.length) {
      const shown = terms.slice(0, 3).join(' · ');
      label(g, truncate(g, shown, w - 32), w / 2, h - 14, fs - 1, p.muted);
    }
    void kind;
  }

  /* ---------------- maestro ---------------- */

  let trackEl: HTMLElement | null = null;
  let canvasEl: HTMLCanvasElement | null = null;
  let activeIdx = 0;
  let choreo: ScrollChoreographer | null = null;
  let handle: ReturnType<typeof setupHiDPICanvas> | null = null;
  let frameNo = 0;
  let lastJump: number | null = null;

  // Pedido de salto vindo da Margem Viva: rola o passo correspondente.
  // (`lastJump` evita re-rolar a cada frame; o pai zera e reaplica p/ repetir o clique.)
  $: if (jumpToIndex === null) {
    if (lastJump !== null) lastJump = null;
  } else if (jumpToIndex !== lastJump) {
    lastJump = jumpToIndex;
    choreo?.jumpToStep(jumpToIndex);
  }

  function chipHover(i: number) {
    const note = stepNotes[i];
    dispatch('markerHover', { marker: note?.marker ?? null, stepIndex: note ? i : null });
  }

  function chipLeave() {
    dispatch('markerHover', { marker: null, stepIndex: null });
  }

  function chipSelect(i: number) {
    const note = stepNotes[i];
    if (!note) return;
    dispatch('markerSelect', { marker: note.marker, stepIndex: i });
    choreo?.jumpToStep(i);
  }

  function draw(frame: { progress: number; activeStep: number; stepProgress: number; time: number; dt: number }) {
    const g = handle?.ctx;
    const w = handle?.width ?? 0;
    const h = handle?.height ?? 0;
    if (!g || w < 10 || h < 10) return;
    frameNo += 1;
    if (frameNo % 60 === 0) palette = readPalette();
    g.clearRect(0, 0, w, h);
    // Micro-grade milimetrada discreta atrás da cena (papel pautado, sem ruído).
    g.strokeStyle = withAlpha(palette.border, 0.45);
    g.lineWidth = 1;
    g.beginPath();
    for (let gx = 24; gx < w; gx += 24) {
      g.moveTo(gx, 0);
      g.lineTo(gx, h);
    }
    for (let gy = 24; gy < h; gy += 24) {
      g.moveTo(0, gy);
      g.lineTo(w, gy);
    }
    g.stroke();
    const fs = clamp(w / 62, 9, 13);
    const step = steps[clamp(frame.activeStep, 0, Math.max(0, steps.length - 1))];
    if (sceneKind === 'hardware') {
      const station = clamp(Math.floor(band(frame.progress, 0, 1) * 6), 0, 5);
      drawHardware(g, w, h, station, frame.stepProgress, frame.time, palette, fs);
    } else if (sceneKind === 'algo') {
      const stage = clamp(Math.floor(band(frame.progress, 0, 1) * 5), 0, 4);
      drawAlgo(g, w, h, stage, frame.stepProgress, frame.time, frame.dt, palette, fs);
    } else if (sceneKind === 'os') {
      const stage = clamp(Math.floor(band(frame.progress, 0, 1) * 5), 0, 4);
      drawOs(g, w, h, stage, frame.stepProgress, frame.time, palette, fs);
    } else {
      drawGeneric(
        g,
        w,
        h,
        effectivePart,
        frame.stepProgress,
        frame.time,
        palette,
        fs,
        step?.title ?? title,
        step?.terms ?? []
      );
    }
  }

  function onKeyDown(e: KeyboardEvent) {
    if (sceneKind !== 'hardware') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
    if (e.key.length === 1) pressKey(e.key);
  }

  onMount(() => {
    palette = readPalette();
    if (sceneKind === 'algo') rebuildRace();
    if (sceneKind === 'os') osReset();
    handle = setupHiDPICanvas(canvasEl, () => {
      palette = readPalette();
    });
    choreo = createScrollChoreographer({
      trackEl,
      stepSelector: '[data-step-card]',
      onFrame: (f) => {
        if (f.activeStep !== activeIdx) {
          activeIdx = f.activeStep;
          const note = marginalia?.notes.find((n) => n.stepIndex === f.activeStep) ?? null;
          dispatch('markerHover', { marker: note?.marker ?? null, stepIndex: note ? f.activeStep : null });
        }
        draw(f);
      }
    });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      choreo?.destroy();
      handle?.destroy();
      choreo = null;
      handle = null;
    };
  });
</script>

<div class="grid gap-8 lg:grid-cols-[minmax(0,44fr)_minmax(0,56fr)] items-start stage-wide">
  <div bind:this={trackEl} class="flex flex-col gap-4 min-w-0">
    {#each steps as step, i (i)}
      <section
        class="step-card"
        data-step-card
        data-active={i === activeIdx ? 'true' : 'false'}
        aria-current={i === activeIdx ? 'true' : undefined}
      >
        <div class="step-head">
          <span class="step-num">{L.stepWord} {String(i + 1).padStart(2, '0')}</span>
          {#if stepNotes[i]}
            <button
              type="button"
              class="marker-chip"
              data-marker={stepNotes[i].marker}
              data-kind={stepNotes[i].kind}
              data-active={activeMarker === stepNotes[i].marker ? 'true' : 'false'}
              aria-pressed={activeMarker === stepNotes[i].marker}
              title={stepNotes[i].title}
              on:mouseenter={() => chipHover(i)}
              on:mouseleave={chipLeave}
              on:focus={() => chipHover(i)}
              on:blur={chipLeave}
              on:click={() => chipSelect(i)}
            >{stepNotes[i].marker}</button>
          {/if}
        </div>
        <h3>{step.title}</h3>
        {#if step.paragraphs[0]}
          <p class="line-clamp-3">{step.paragraphs[0]}</p>
        {/if}
        {#if step.paragraphs.length > 1 || step.items.length || step.code || step.terms.length}
          <details class="mt-2">
            <summary class="cursor-pointer text-[13px] font-semibold" style="color: var(--f-accent);">{L.readDetail}</summary>
            <div class="mt-2 space-y-2 text-[14px] leading-relaxed" style="color: var(--f-ink);">
              {#each step.paragraphs as para, pi (pi)}
                <p>{para}</p>
              {/each}
              {#if step.items.length}
                <ul class="list-disc pl-5 space-y-1">
                  {#each step.items as item, ii (ii)}
                    <li>{item}</li>
                  {/each}
                </ul>
              {/if}
              {#if step.code}
                <pre class="mono overflow-x-auto rounded-xl border px-3 py-2 text-[12px] leading-relaxed" style="border-color: var(--f-border); background: var(--f-surface-alt);">{step.code}</pre>
              {/if}
              {#if step.terms.length}
                <p class="flex flex-wrap gap-1.5">
                  {#each step.terms as term, ti (ti)}
                    <span class="rounded-full border px-2.5 py-1 text-[11px] font-semibold" style="border-color: var(--f-border); color: var(--f-muted);">{term}</span>
                  {/each}
                </p>
              {/if}
            </div>
          </details>
        {/if}
      </section>
    {/each}
    {#if why}
      <p class="px-1 text-[13px] leading-relaxed" style="color: var(--f-muted);">{why}</p>
    {/if}
    {#if requires.length}
      <p class="mono px-1 text-[11px] uppercase tracking-[0.14em]" style="color: var(--f-muted);">
        {locale === 'pt' ? 'Base' : 'Base'}: {requires.join(' · ')}
      </p>
    {/if}
  </div>

  <div class="min-w-0">
    <div class="f-stage-sticky stage-sticky">
      <canvas bind:this={canvasEl} aria-label={title} class="w-full"></canvas>

      {#if sceneKind === 'hardware'}
        <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label={locale === 'pt' ? 'Teclas para testar' : 'Keys to try'}>
          {#each ['A', 'K', 'Ç', '7', '{'] as k (k)}
            <button
              type="button"
              on:click={() => pressKey(k)}
              aria-pressed={hwChar === k ? 'true' : 'false'}
              class="mono min-w-[38px] h-[34px] px-2 rounded-lg border text-[13px] font-bold"
              style="background: {hwChar === k ? 'var(--f-accent)' : 'var(--f-surface)'}; color: {hwChar === k ? '#ffffff' : 'var(--f-ink)'}; border-color: var(--f-border);"
            >{k}</button>
          {/each}
          <span class="mono ml-auto text-[11px] tabular-nums" style="color: var(--f-muted);">
            scan code {hwInfo.scan} · UTF-8 {hwInfo.utf8}
          </span>
        </div>
      {:else if sceneKind === 'algo'}
        <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label={locale === 'pt' ? 'Controles da corrida' : 'Race controls'}>
          <div class="f-segmented" role="group" aria-label={locale === 'pt' ? 'Cenário' : 'Scenario'}>
            <button type="button" class="f-seg-btn" aria-pressed={algoScenario === 'random'} on:click={() => { algoScenario = 'random'; rebuildRace(); }}>{locale === 'pt' ? 'Aleatório' : 'Random'}</button>
            <button type="button" class="f-seg-btn" aria-pressed={algoScenario === 'reversed'} on:click={() => { algoScenario = 'reversed'; rebuildRace(); }}>{locale === 'pt' ? 'Invertido' : 'Reversed'}</button>
            <button type="button" class="f-seg-btn" aria-pressed={algoScenario === 'nearly'} on:click={() => { algoScenario = 'nearly'; rebuildRace(); }}>{locale === 'pt' ? 'Quase ordenado' : 'Nearly sorted'}</button>
          </div>
          <div class="f-segmented" role="group" aria-label="n">
            {#each [12, 16, 24] as n (n)}
              <button type="button" class="f-seg-btn" aria-pressed={algoN === n} on:click={() => { algoN = n; rebuildRace(); }}>{n}</button>
            {/each}
          </div>
          <button
            type="button"
            class="f-btn f-btn-primary !min-h-[34px] !py-1.5 !px-4 !text-[13px]"
            on:click={() => {
              if (raceCursors.insertion >= Math.max(0, raceFrames.insertion.length - 1) && raceAnnounced) rebuildRace();
              raceRunning = !raceRunning;
              if (raceRunning) raceAnnounced = false;
            }}
          >{raceRunning ? (locale === 'pt' ? 'Pausar' : 'Pause') : locale === 'pt' ? 'Iniciar corrida' : 'Start race'}</button>
        </div>
      {:else if sceneKind === 'os'}
        <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label={locale === 'pt' ? 'Chamadas ao kernel' : 'Kernel calls'}>
          <button type="button" class="f-btn f-btn-primary !min-h-[34px] !py-1.5 !px-4 !text-[13px]" on:click={osFork}>fork()</button>
          <button type="button" class="f-btn f-btn-secondary !min-h-[34px] !py-1.5 !px-4 !text-[13px]" on:click={osSched}>{locale === 'pt' ? 'escalonar()' : 'schedule()'}</button>
          <button type="button" class="f-btn f-btn-secondary !min-h-[34px] !py-1.5 !px-4 !text-[13px]" on:click={osRead}>read()</button>
          <button type="button" class="f-btn f-btn-secondary !min-h-[34px] !py-1.5 !px-4 !text-[13px]" on:click={osIoDone}>{locale === 'pt' ? 'concluir I/O' : 'finish I/O'}</button>
          <button type="button" class="f-btn f-btn-secondary !min-h-[34px] !py-1.5 !px-4 !text-[13px]" on:click={osExit}>exit()</button>
          <button type="button" class="f-btn f-btn-secondary !min-h-[34px] !py-1.5 !px-4 !text-[13px]" on:click={osWait}>wait()</button>
          <button type="button" class="f-btn f-btn-ghost !min-h-[34px] !py-1.5 !px-3 !text-[13px]" on:click={osReset}>{locale === 'pt' ? 'Reiniciar' : 'Reset'}</button>
        </div>
        {#if osLog}
          <p class="mono text-[11px] leading-snug" style="color: var(--f-muted);">{osLog}</p>
        {/if}
      {/if}

      <p class="text-[12.5px] leading-snug m-0" style="color: var(--f-muted);">
        {steps[activeIdx]?.title ? `${steps[activeIdx].title} — ` : ''}{L.stageHint}
      </p>
    </div>
  </div>
</div>

<style>
  .stage-sticky {
    top: 76px;
    max-height: calc(100vh - 96px);
    max-height: calc(100svh - 96px);
  }
  .stage-sticky canvas {
    height: min(380px, calc(100svh - 270px));
    min-height: 190px;
  }
  @media (max-width: 1023px) {
    .stage-sticky {
      position: static;
      max-height: none;
    }
  }
  .step-card {
    border: 1px solid var(--f-border, #d2d2d7);
    border-left: 3px solid var(--f-border, #d2d2d7);
    border-radius: 14px;
    padding: 20px 22px;
    background: var(--f-surface, #ffffff);
    opacity: 0.55;
    transition: opacity 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    min-width: 0;
  }
  .step-card[data-active='true'] {
    opacity: 1;
    border-left-color: var(--f-accent, #0066cc);
    box-shadow: var(--f-card-shadow, 0 2px 16px rgb(29 29 31 / 0.06));
  }
  .step-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 8px;
  }
  .marker-chip {
    font-family: var(--f-font-mono, 'IBM Plex Mono', ui-monospace, monospace);
    font-size: 12px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 999px;
    border: 1px solid var(--f-margin-border, #bcdccf);
    background: var(--f-margin-soft, #e6f4ef);
    color: var(--f-margin, #1a7f64);
    cursor: pointer;
    transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }
  .marker-chip:hover,
  .marker-chip[data-active='true'] {
    transform: translateY(-2px);
    border-color: var(--f-margin, #1a7f64);
  }
  .step-card h3 {
    font-family: var(--f-font-display, 'Bricolage Grotesque', sans-serif);
    font-size: 19px;
    font-weight: 700;
    line-height: 1.25;
    margin: 0 0 8px;
    color: var(--f-ink, #1d1d1f);
  }
  .step-card p {
    margin: 0;
    font-size: 16px;
    line-height: 1.65;
    color: var(--f-muted, #6e6e73);
  }
  .step-card[data-active='true'] p {
    color: var(--f-ink, #1d1d1f);
  }
  .step-num {
    font-family: var(--f-font-mono, 'IBM Plex Mono', ui-monospace, monospace);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: var(--f-accent, #0066cc);
  }
  @media (prefers-reduced-motion: reduce) {
    .step-card,
    .marker-chip {
      transition: none;
    }
    .marker-chip:hover,
    .marker-chip[data-active='true'] {
      transform: none;
    }
  }
</style>
