<script lang="ts">
  import { onMount } from 'svelte';
  import { locale } from '$lib/i18n';
  import {
    setupHiDPICanvas,
    createScrollChoreographer,
    clamp,
    lerp,
    smoothstep,
    type ScrollChoreographer
  } from '$lib/scrolly';

  /** CTA dinâmico: próximo bloco real do aluno (ou o bloco 1, /bloco/por-que-computar). */
  export let ctaHref: string = '/bloco/por-que-computar';
  export let ctaLabel: string = '';
  export let totalFields: number = 32;
  export let totalBlocks: number = 388;

  interface PartCopy {
    title: { pt: string; en: string };
    body: { pt: string; en: string };
    second: { pt: string; en: string };
  }

  const PARTS: PartCopy[] = [
    {
      title: { pt: 'Rampa pré-código', en: 'Pre-code ramp' },
      body: {
        pt: 'Antes do computador: estudar, contar, representar informação e mapear o todo.',
        en: 'Before the computer: studying, counting, representing information and mapping the whole.'
      },
      second: {
        pt: 'Sem código ainda: método, contagem e bits apresentados como ideias, não como sintaxe.',
        en: 'No code yet: method, counting and bits presented as ideas, not syntax.'
      }
    },
    {
      title: { pt: 'Silício e arquitetura', en: 'Silicon and architecture' },
      body: {
        pt: 'Da física do semicondutor às portas lógicas e ao ciclo de busca e execução.',
        en: 'From semiconductor physics to logic gates and the fetch–execute cycle.'
      },
      second: {
        pt: 'O sinal vira porta, a porta vira somador, e o somador vira uma máquina que obedece.',
        en: 'Signal becomes gate, gate becomes adder, and the adder becomes a machine that obeys.'
      }
    },
    {
      title: { pt: 'Primeira geração e Unix', en: 'First generation and Unix' },
      body: {
        pt: 'Montador, C, bancada de compilação e a transição para linguagens de alto nível.',
        en: 'Assembler, C, the build bench and the move to high-level languages.'
      },
      second: {
        pt: 'A primeira geração de linguagens troca o mnemônico pela fórmula legível.',
        en: 'The first generation of languages trades mnemonics for readable formulas.'
      }
    },
    {
      title: { pt: 'Algoritmos, teoria e compiladores', en: 'Algorithms, theory and compilers' },
      body: {
        pt: 'Estruturas de dados em C e Python, limites da computação e semântica.',
        en: 'Data structures in C and Python, the limits of computation and semantics.'
      },
      second: {
        pt: 'Aqui a pergunta muda: não é só como faz, é quanto custa e o que é impossível.',
        en: 'Here the question changes: not just how it works, but what it costs and what is impossible.'
      }
    },
    {
      title: { pt: 'Sistemas operacionais e redes', en: 'Operating systems and networks' },
      body: {
        pt: 'Processos, escalonamento, protocolos, armazenamento e segurança.',
        en: 'Processes, scheduling, protocols, storage and security.'
      },
      second: {
        pt: 'O gerente invisível decide quem usa a CPU, a memória e o fio.',
        en: 'The invisible manager decides who gets the CPU, memory and the wire.'
      }
    },
    {
      title: { pt: 'Engenharia, Web e distribuídos', en: 'Engineering, Web and distributed systems' },
      body: {
        pt: 'Arquitetura de software, Web moderna, replicação e nuvem.',
        en: 'Software architecture, the modern Web, replication and the cloud.'
      },
      second: {
        pt: 'Software com gente em volta: times, deploys e máquinas que concordam.',
        en: 'Software with people around it: teams, deploys and machines that agree.'
      }
    },
    {
      title: { pt: 'Fronteira e síntese', en: 'Frontier and synthesis' },
      body: {
        pt: 'Hardware dedicado, IA, embarcados, computação quântica e projeto final.',
        en: 'Dedicated hardware, AI, embedded systems, quantum computing and the final project.'
      },
      second: {
        pt: 'O prédio inteiro, outra vez do chão ao topo — agora com dono e endereço.',
        en: 'The whole building again, floor to roof — now with an owner and an address.'
      }
    }
  ];

  const BANDS: [number, number][] = PARTS.map((_, i) => [i / 7, (i + 1) / 7]);

  $: L = {
    eyebrow:
      $locale === 'pt'
        ? `Jornada · ${totalFields} campos · ${totalBlocks} blocos`
        : `Journey · ${totalFields} fields · ${totalBlocks} blocks`,
    title: $locale === 'pt' ? 'Do sinal ao sistema.' : 'From signal to system.',
    intro:
      $locale === 'pt'
        ? 'A Ciência da Computação inteira na ordem certa: role e veja cada camada nascer da anterior.'
        : 'All of computer science in the right order: scroll and watch each layer being born from the one below.',
    explore: $locale === 'pt' ? 'Explorar descendo ↓' : 'Explore scrolling down ↓',
    cue: $locale === 'pt' ? 'Ir para a Jornada ↓' : 'Go to the Journey ↓',
    partWord: $locale === 'pt' ? 'Parte' : 'Part',
    fieldsWord: $locale === 'pt' ? 'campos' : 'fields',
    explorePart: $locale === 'pt' ? 'Explorar no Mapa Vivo →' : 'Explore in the Live Map →',
    railLabel: $locale === 'pt' ? 'Ir para a parte' : 'Go to part',
    defaultCta: $locale === 'pt' ? 'Começar pelo Bloco 1 →' : 'Start with Block 1 →'
  };
  $: ctaText = ctaLabel || L.defaultCta;

  let trackEl: HTMLElement | null = null;
  let canvasEl: HTMLCanvasElement | null = null;
  let barEl: HTMLElement | null = null;
  let railEls: HTMLButtonElement[] = [];
  let activeStep = 0;
  $: padStep = String(activeStep).padStart(2, '0');
  $: activePart = PARTS[activeStep];

  interface Palette {
    ink: string;
    muted: string;
    accent: string;
    strong: string;
    border: string;
    surface: string;
  }

  function readPalette(): Palette {
    const fallback: Palette = {
      ink: '#111318',
      muted: '#555b66',
      accent: '#1d4ed8',
      strong: '#111318',
      border: 'rgba(17,19,24,0.09)',
      surface: '#efece6'
    };
    if (typeof window === 'undefined' || !document?.documentElement) return fallback;
    try {
      const cs = window.getComputedStyle(document.documentElement);
      const get = (name: string) => cs.getPropertyValue(name).trim();
      return {
        ink: get('--f-ink') || fallback.ink,
        muted: get('--f-muted') || fallback.muted,
        accent: get('--f-accent') || fallback.accent,
        strong: get('--f-ink') || fallback.strong,
        border: get('--f-border') || fallback.border,
        surface: get('--f-surface-alt') || fallback.surface
      };
    } catch {
      return fallback;
    }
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
    g.font = `${weight} ${size}px "IBM Plex Mono", ui-monospace, monospace`;
    g.textAlign = align;
    g.textBaseline = 'middle';
    g.fillText(text, x, y);
  }

  function box(
    g: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    stroke: string,
    fill: string | null,
    r = 8
  ) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    g.strokeStyle = stroke;
    g.lineWidth = 1.5;
    g.stroke();
  }

  function withAlpha(hexLike: string, alpha: number): string {
    const m = hexLike.match(/#([0-9a-f]{6})/i);
    if (!m) return hexLike;
    const n = parseInt(m[1], 16);
    const r = (n >> 16) & 255;
    const gg = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r},${gg},${b},${clamp(alpha, 0, 1)})`;
  }

  type Drawer = (g: CanvasRenderingContext2D, cx: number, cy: number, R: number, t: number, p: Palette) => void;

  const drawLayer0: Drawer = (g, cx, cy, R, t, p) => {
    const yWave = cy - 0.35 * R;
    const amp = 0.28 * R;
    const wl = 0.62 * R;
    const x0 = cx - 1.4 * R;
    g.beginPath();
    for (let x = x0; x <= cx + 1.4 * R; x += 4) {
      const y = yWave + Math.sin(((x - x0) / wl) * Math.PI * 2 + t * 1.3) * amp;
      if (x === x0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokeStyle = p.muted;
    g.lineWidth = 2.5;
    g.stroke();
    const bits = [0, 1, 0, 1, 1, 0];
    const cellW = 0.44 * R;
    const cyBits = cy + 0.45 * R;
    bits.forEach((bit, i) => {
      const x = cx - cellW * 3 + i * cellW;
      const yTop = cyBits - (bit ? cellW : cellW * 0.45);
      g.beginPath();
      g.moveTo(x, yTop);
      g.lineTo(x, cyBits + cellW * 0.4);
      g.strokeStyle = bit ? p.accent : p.muted;
      g.lineWidth = 2.5;
      g.stroke();
      if (bit) label(g, '1', x + cellW / 2, yTop - R * 0.14, Math.max(10, R * 0.12), p.accent);
    });
    label(g, $locale === 'pt' ? 'sinal → bit' : 'signal → bit', cx, cy + 1.05 * R, Math.max(10, R * 0.11), p.muted);
  };

  function nandGate(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, p: Palette, on: boolean) {
    const cy = y + h / 2;
    const tipX = x + w * 0.78;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + w * 0.5, y);
    g.arc(x + w * 0.5, cy, h / 2, -Math.PI / 2, Math.PI / 2);
    g.lineTo(x, y + h);
    g.closePath();
    g.strokeStyle = on ? p.accent : p.strong;
    g.lineWidth = 2;
    g.stroke();
    g.beginPath();
    g.arc(tipX + h * 0.14, cy, h * 0.14, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.moveTo(x - w * 0.25, y + h * 0.3);
    g.lineTo(x, y + h * 0.3);
    g.moveTo(x - w * 0.25, y + h * 0.7);
    g.lineTo(x, y + h * 0.7);
    g.moveTo(tipX + h * 0.3, cy);
    g.lineTo(tipX + w * 0.22, cy);
    g.stroke();
  }

  const drawLayer1: Drawer = (g, cx, cy, R, t, p) => {
    const gw = 1.0 * R;
    const gh = 0.62 * R;
    const phase = Math.floor(t * 1.4) % 3;
    nandGate(g, cx - 1.15 * R, cy - 0.62 * R, gw, gh, p, phase === 0);
    nandGate(g, cx - 1.15 * R, cy + 0.28 * R, gw, gh, p, phase === 1);
    nandGate(g, cx + 0.35 * R, cy - 0.17 * R, gw, gh, p, phase === 2);
    g.beginPath();
    g.moveTo(cx - 0.15 * R, cy - 0.31 * R);
    g.lineTo(cx + 0.35 * R, cy - 0.31 * R);
    g.strokeStyle = p.muted;
    g.stroke();
    label(g, 'NAND', cx, cy + 0.95 * R, Math.max(10, R * 0.11), p.muted);
  };

  const drawLayer2: Drawer = (g, cx, cy, R, t, p) => {
    const stages = $locale === 'pt' ? ['Buscar', 'Decodificar', 'Executar'] : ['Fetch', 'Decode', 'Execute'];
    const active = Math.floor(t * 1.1) % 3;
    stages.forEach((s, i) => {
      const pw = 0.78 * R;
      const px = cx - 1.2 * R + i * (pw + 0.16 * R);
      box(g, px, cy - 1.05 * R, pw, 0.42 * R, i === active ? p.accent : p.border, i === active ? withAlpha(p.accent, 0.12) : null, 8);
      label(g, s, px + pw / 2, cy - 0.84 * R, Math.max(9, R * 0.09), i === active ? p.accent : p.muted);
    });
    const cpuW = 1.9 * R;
    const cpuH = 1.15 * R;
    box(g, cx - cpuW / 2, cy - 0.35 * R, cpuW, cpuH, p.strong, p.surface, 12);
    ['PC', 'IR', 'ALU', 'ACC'].forEach((r, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const rw = cpuW * 0.42;
      const rh = cpuH * 0.36;
      const rx = cx - cpuW / 2 + cpuW * 0.05 + col * (rw + cpuW * 0.045);
      const ry = cy - 0.35 * R + cpuH * 0.09 + row * (rh + cpuH * 0.09);
      box(g, rx, ry, rw, rh, p.border, null, 6);
      label(g, r, rx + rw / 2, ry + rh / 2, Math.max(9, R * 0.1), p.muted);
    });
    const ramY = cy + 1.0 * R;
    const cells = 8;
    const cellW = 0.33 * R;
    const hit = Math.floor(((t * 0.4) % 1) * cells);
    for (let i = 0; i < cells; i++) {
      const x = cx - (cells * cellW) / 2 + i * cellW;
      box(g, x, ramY, cellW - 3, 0.34 * R, i === hit ? p.accent : p.border, i === hit ? withAlpha(p.accent, 0.15) : null, 5);
    }
  };

  const drawLayer3: Drawer = (g, cx, cy, R, t, p) => {
    const nodes: [number, number][] = [
      [cx - 0.9 * R, cy - 0.85 * R],
      [cx - 1.25 * R, cy - 0.2 * R],
      [cx - 0.55 * R, cy - 0.2 * R],
      [cx - 1.45 * R, cy + 0.35 * R],
      [cx - 1.05 * R, cy + 0.35 * R],
      [cx - 0.75 * R, cy + 0.35 * R],
      [cx - 0.35 * R, cy + 0.35 * R]
    ];
    const edges: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
    g.strokeStyle = p.border;
    g.lineWidth = 1.5;
    edges.forEach(([a, b]) => {
      g.beginPath();
      g.moveTo(nodes[a][0], nodes[a][1]);
      g.lineTo(nodes[b][0], nodes[b][1]);
      g.stroke();
    });
    nodes.forEach(([x, y], i) => {
      g.beginPath();
      g.arc(x, y, R * 0.13, 0, Math.PI * 2);
      g.fillStyle = i === Math.floor(t * 1.5) % nodes.length ? p.accent : p.surface;
      g.fill();
      g.strokeStyle = p.strong;
      g.stroke();
    });
    const heights = [0.22, 0.38, 0.5, 0.64, 0.8, 0.97];
    const baseY = cy + 0.95 * R;
    heights.forEach((hf, i) => {
      const grow = 0.88 + 0.12 * Math.sin(t * 1.6 - i * 0.7);
      const bw = 0.18 * R;
      const x = cx + 0.35 * R + i * (bw + 0.08 * R);
      const hgt = hf * R * grow;
      g.fillStyle = withAlpha(p.accent, 0.55);
      g.fillRect(x, baseY - hgt, bw, hgt);
    });
  };

  const drawLayer4: Drawer = (g, cx, cy, R, t, p) => {
    ['P1', 'P2', 'P3'].forEach((name, i) => {
      const pw = 0.78 * R;
      const px = cx - 1.3 * R + i * (pw + 0.2 * R);
      const active = i === Math.floor(t * 1.2) % 3;
      box(g, px, cy - 0.95 * R, pw, 0.5 * R, active ? p.accent : p.border, active ? withAlpha(p.accent, 0.12) : null, 8);
      label(g, name, px + pw / 2, cy - 0.7 * R, Math.max(10, R * 0.11), active ? p.accent : p.ink);
    });
    const barY = cy - 0.1 * R;
    const barW = 2.7 * R;
    const barX = cx - barW / 2;
    const slices: [number, string][] = [
      [0.34, p.accent],
      [0.24, p.muted],
      [0.18, p.accent],
      [0.24, p.strong]
    ];
    let x = barX;
    slices.forEach(([frac, color]) => {
      const w = frac * barW;
      g.fillStyle = withAlpha(color, 0.55);
      g.fillRect(x + 1, barY, w - 2, 0.3 * R);
      x += w;
    });
    const headX = barX + ((t * 0.16) % 1) * barW;
    g.beginPath();
    g.moveTo(headX, barY - 0.12 * R);
    g.lineTo(headX, barY + 0.42 * R);
    g.strokeStyle = p.ink;
    g.lineWidth = 2;
    g.stroke();
    ($locale === 'pt' ? ['Aplicação', 'Transporte', 'Rede'] : ['Application', 'Transport', 'Network']).forEach((s, i) => {
      const y = cy + 0.55 * R + i * 0.27 * R;
      box(g, cx - 1.35 * R, y, 2.7 * R, 0.2 * R, p.border, null, 5);
      label(g, s, cx - 1.2 * R, y + 0.1 * R, Math.max(8, R * 0.08), p.muted, 'left');
      const dir = i % 2 === 0 ? 1 : -1;
      const f = ((t * 0.3 * dir + i * 0.37) % 1 + 1) % 1;
      const px = lerp(cx - 0.4 * R, cx + 1.25 * R, dir === 1 ? f : 1 - f);
      g.beginPath();
      g.arc(px, y + 0.1 * R, R * 0.055, 0, Math.PI * 2);
      g.fillStyle = p.accent;
      g.fill();
    });
  };

  const drawLayer5: Drawer = (g, cx, cy, R, t, p) => {
    const nodes: [number, number][] = [];
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      nodes.push([cx + Math.cos(a) * 1.05 * R, cy - 0.35 * R + Math.sin(a) * 1.05 * R]);
    }
    const edges: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [1, 3]];
    g.strokeStyle = p.border;
    g.lineWidth = 1.5;
    edges.forEach(([a, b]) => {
      g.beginPath();
      g.moveTo(nodes[a][0], nodes[a][1]);
      g.lineTo(nodes[b][0], nodes[b][1]);
      g.stroke();
    });
    edges.forEach(([a, b], i) => {
      const f = (t * 0.35 + i * 0.28) % 1;
      const px = lerp(nodes[a][0], nodes[b][0], f);
      const py = lerp(nodes[a][1], nodes[b][1], f);
      g.beginPath();
      g.arc(px, py, R * 0.07, 0, Math.PI * 2);
      g.fillStyle = p.accent;
      g.fill();
    });
    nodes.forEach(([x, y], i) => {
      g.beginPath();
      g.arc(x, y, R * 0.17, 0, Math.PI * 2);
      g.fillStyle = i === 0 ? withAlpha(p.accent, 0.18) : p.surface;
      g.fill();
      g.strokeStyle = i === 0 ? p.accent : p.strong;
      g.stroke();
    });
    label(g, $locale === 'pt' ? 'réplicas concordam' : 'replicas agree', cx, cy + 1.0 * R, Math.max(9, R * 0.1), p.muted);
  };

  const drawLayer6: Drawer = (g, cx, cy, R, t, p) => {
    const cols = 4;
    const rows = 3;
    const tile = 0.34 * R;
    const gap = 0.13 * R;
    const gx = cx - 1.35 * R;
    const gy = cy - 0.8 * R;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wave = 0.5 + 0.5 * Math.sin(t * 2.2 + c * 0.9 + r * 1.3);
        const x = gx + c * (tile + gap);
        const y = gy + r * (tile + gap);
        g.fillStyle = withAlpha(p.accent, 0.12 + wave * 0.4);
        g.beginPath();
        g.roundRect(x, y, tile, tile, 6);
        g.fill();
        g.strokeStyle = p.border;
        g.stroke();
      }
    }
    const qx = cx + 1.0 * R;
    const qy = cy - 0.35 * R;
    const qr = 0.34 * R;
    g.beginPath();
    g.arc(qx, qy, qr, 0, Math.PI * 2);
    g.strokeStyle = p.strong;
    g.lineWidth = 2;
    g.stroke();
    g.beginPath();
    g.ellipse(qx, qy, qr * 1.25, qr * 0.42, -0.5, 0, Math.PI * 2);
    g.strokeStyle = p.accent;
    g.stroke();
    const oa = t * 1.8;
    const ox = qx + Math.cos(oa) * qr * 1.25 * Math.cos(-0.5) - Math.sin(oa) * qr * 0.42 * Math.sin(-0.5);
    const oy = qy + Math.cos(oa) * qr * 1.25 * Math.sin(-0.5) + Math.sin(oa) * qr * 0.42 * Math.cos(-0.5);
    g.beginPath();
    g.arc(ox, oy, R * 0.07, 0, Math.PI * 2);
    g.fillStyle = p.accent;
    g.fill();
    const floors = 7;
    const fw = 0.3 * R;
    const fh = 0.32 * R;
    const fgap = 0.07 * R;
    const rowW = floors * fw + (floors - 1) * fgap;
    const fx0 = cx - rowW / 2;
    const fy = cy + 0.85 * R;
    floorsArray().forEach((i) => {
      const x = fx0 + i * (fw + fgap);
      box(g, x, fy, fw, fh, p.border, i === Math.floor(t * 1.2) % floors ? withAlpha(p.accent, 0.2) : p.surface, 4);
    });
    label(
      g,
      $locale === 'pt' ? 'o prédio inteiro — P0 a P6' : 'the whole building — P0 to P6',
      fx0,
      fy - 0.18 * R,
      Math.max(9, R * 0.09),
      p.muted,
      'left',
      500
    );
  };

  function floorsArray(): number[] {
    return [0, 1, 2, 3, 4, 5, 6];
  }

  const DRAWERS: Drawer[] = [drawLayer0, drawLayer1, drawLayer2, drawLayer3, drawLayer4, drawLayer5, drawLayer6];

  let choreo: ScrollChoreographer | null = null;
  let handle: ReturnType<typeof setupHiDPICanvas> | null = null;
  let frameNo = 0;
  let palette: Palette = readPalette();

  function layerWeight(p: number, i: number): number {
    const [start, end] = BANDS[i];
    const fadeIn = i === 0 ? 1 : smoothstep(start - 0.02, start + 0.04, p);
    const fadeOut = i === 6 ? 1 : 1 - smoothstep(end - 0.04, end + 0.02, p);
    return clamp(Math.min(fadeIn, fadeOut), 0, 1);
  }

  function draw(progress: number, time: number) {
    const g = handle?.ctx;
    const w = handle?.width ?? 0;
    const h = handle?.height ?? 0;
    if (!g || w < 10 || h < 10) return;
    frameNo += 1;
    if (frameNo % 60 === 0) palette = readPalette();
    g.clearRect(0, 0, w, h);
    if (barEl) barEl.style.width = `${(clamp(progress, 0, 1) * 100).toFixed(2)}%`;
    const cx = w * 0.5;
    const cy = h * 0.52;
    const R = clamp(Math.min(w, h) * 0.17, 90, 210);
    DRAWERS.forEach((drawFn, i) => {
      const weight = layerWeight(progress, i);
      if (weight <= 0.01) return;
      g.save();
      g.globalAlpha = weight;
      const drift = (1 - weight) * 24;
      drawFn(g, cx, cy + (i % 2 === 0 ? drift : drift), R, time, palette);
      g.restore();
    });
    PARTS.forEach((_, i) => {
      const rail = railEls[i];
      if (rail) rail.dataset.active = i === activeStep ? 'true' : 'false';
    });
  }

  function exploreDown() {
    if (!trackEl || typeof window === 'undefined') return;
    const top = trackEl.getBoundingClientRect().top + window.scrollY;
    const target = top + trackEl.offsetHeight - window.innerHeight;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(0, target), behavior: reduced ? 'auto' : 'smooth' });
  }

  onMount(() => {
    palette = readPalette();
    handle = setupHiDPICanvas(canvasEl, () => {
      palette = readPalette();
    });
    choreo = createScrollChoreographer({
      trackEl,
      stepSelector: '[data-home-step]',
      onFrame: (f) => {
        // O trilho segue a banda de progresso do track (as etapas são segmentos
        // visuais dentro do palco fixo, não segmentos de scroll).
        const idx = clamp(Math.floor(f.progress * 7), 0, 6);
        if (idx !== activeStep) activeStep = idx;
        draw(f.progress, f.time);
      }
    });
    return () => {
      choreo?.destroy();
      handle?.destroy();
      choreo = null;
      handle = null;
    };
  });
</script>

<section bind:this={trackEl} class="home-track" aria-label={$locale === 'pt' ? 'A jornada em sete camadas' : 'The journey in seven layers'}>
  <div class="home-stage">
    <div class="home-grid">
      <div class="home-narrative">
        <p class="f-eyebrow">{L.eyebrow}</p>
        <h1>{L.title}</h1>
        <p class="home-intro-sub">{L.intro}</p>
        <div class="home-top-actions">
          <button type="button" class="f-btn f-btn-primary" on:click={exploreDown}>{L.explore}</button>
          <a class="f-btn f-btn-secondary" href={ctaHref}>{ctaText}</a>
        </div>

        <div class="home-part-block" aria-live="polite">
          {#key activeStep}
            <div class="f-reveal">
              <p class="f-eyebrow home-part-kicker">{L.partWord} {activeStep} — {activePart.title[$locale]}</p>
              <p class="home-part-body">
                {activePart.body[$locale]}
                <span class="home-part-second">{activePart.second[$locale]}</span>
              </p>
              <a class="home-part-link" href={`/campos#part-${activeStep}`}>{L.explorePart}</a>
            </div>
          {/key}
        </div>

        <nav class="home-rail" aria-label={$locale === 'pt' ? 'Partes da jornada' : 'Journey parts'}>
          {#each PARTS as part, i (i)}
            <button
              bind:this={railEls[i]}
              type="button"
              class="home-rail-btn"
              data-active={i === activeStep ? 'true' : 'false'}
              aria-label={`${L.railLabel} ${i} — ${part.title[$locale]}`}
              aria-current={i === activeStep ? 'true' : undefined}
              on:click={() => choreo?.jumpToStep(i)}
            >{String(i).padStart(2, '0')}</button>
          {/each}
        </nav>
        <div class="home-progress" aria-hidden="true">
          <div bind:this={barEl} class="home-progress-fill"></div>
        </div>
      </div>

      <div class="home-instrument" aria-hidden="true">
        <p class="home-instrument-label mono">
          {$locale === 'pt' ? 'CAMADA' : 'LAYER'} {padStep} // {activePart.title[$locale].toUpperCase()}
        </p>
        <canvas bind:this={canvasEl} class="home-canvas"></canvas>
        <p class="home-instrument-foot mono">ESCALE NO SCROLL ↓</p>
      </div>
    </div>

    <div class="home-steps" aria-hidden="true">
      {#each PARTS as _, i (i)}
        <div class="home-step" data-home-step></div>
      {/each}
    </div>
  </div>
</section>

<style>
  .home-track {
    position: relative;
    height: 560vh;
    background: var(--f-bg);
  }
  .home-stage {
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100svh;
    min-height: 560px;
    overflow: hidden;
  }
  .home-grid {
    display: grid;
    grid-template-columns: minmax(0, 44%) minmax(0, 56%);
    gap: clamp(20px, 3.5vw, 48px);
    align-items: center;
    height: 100%;
    width: min(1320px, 100%);
    margin-inline: auto;
    padding: calc(var(--f-header-h) + 18px) 28px 24px;
  }
  .home-narrative {
    min-width: 0;
    max-width: 520px;
  }
  .home-narrative h1 {
    font-family: var(--f-font-display);
    font-size: clamp(34px, 4.6vw, 60px);
    line-height: 1.04;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--f-ink);
    margin: 0;
  }
  .home-intro-sub {
    margin: 16px 0 0;
    font-size: clamp(14px, 1.5vw, 17px);
    line-height: 1.55;
    color: var(--f-muted);
    max-width: 46ch;
  }
  .home-top-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 22px;
  }
  .home-part-block {
    margin-top: 30px;
    padding-top: 22px;
    border-top: 1px solid var(--f-border);
    min-height: 128px;
  }
  .home-part-kicker {
    margin-bottom: 8px;
  }
  .home-part-body {
    margin: 0;
    font-size: 15px;
    line-height: 1.6;
    color: var(--f-muted);
    max-width: 52ch;
  }
  .home-part-second {
    color: var(--f-ink);
  }
  .home-part-link {
    display: inline-block;
    margin-top: 10px;
    font-size: 13.5px;
    font-weight: 600;
    color: var(--f-accent);
  }
  .home-rail {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 24px;
  }
  .home-rail-btn {
    min-width: 38px;
    height: 32px;
    padding: 0 8px;
    border-radius: 980px;
    border: 1px solid transparent;
    background: transparent;
    font-family: var(--f-font-mono);
    font-size: 11.5px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--f-muted);
    cursor: pointer;
    transition:
      transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
      background-color 180ms ease,
      color 180ms ease,
      border-color 180ms ease;
  }
  .home-rail-btn:hover {
    color: var(--f-ink);
    border-color: var(--f-border);
  }
  .home-rail-btn:active {
    transform: scale(0.985);
  }
  .home-rail-btn[data-active='true'] {
    background: var(--f-accent);
    border-color: var(--f-accent);
    color: var(--f-accent-ink, #ffffff);
  }
  .home-progress {
    height: 2px;
    margin-top: 14px;
    background: var(--f-border);
    overflow: hidden;
  }
  .home-progress-fill {
    height: 100%;
    width: 0%;
    background: var(--f-accent);
  }
  .home-instrument {
    position: relative;
    display: flex;
    flex-direction: column;
    height: min(62vh, 620px);
    min-height: 380px;
    border: 1px solid var(--f-border-strong);
    border-radius: 20px;
    background:
      linear-gradient(var(--f-border) 1px, transparent 1px),
      linear-gradient(90deg, var(--f-border) 1px, transparent 1px),
      var(--f-surface);
    background-size: 24px 24px;
    overflow: hidden;
  }
  .home-instrument-label {
    position: absolute;
    top: 14px;
    left: 16px;
    z-index: 2;
    margin: 0;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: var(--f-muted);
    pointer-events: none;
  }
  .home-canvas {
    flex: 1;
    min-height: 0;
    width: 100%;
    display: block;
  }
  .home-instrument-foot {
    margin: 0;
    padding: 10px 16px;
    border-top: 1px solid var(--f-border);
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.16em;
    color: var(--f-muted);
    pointer-events: none;
  }
  .home-steps {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .home-step {
    height: calc(100% / 7);
  }
  @media (max-width: 960px) {
    .home-track {
      height: 500vh;
    }
    .home-grid {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto minmax(0, 1fr);
      gap: 16px;
      padding-top: calc(var(--f-header-h) + 12px);
    }
    .home-narrative {
      max-width: none;
    }
    .home-intro-sub {
      display: none;
    }
    .home-part-block {
      margin-top: 16px;
      padding-top: 14px;
      min-height: 0;
    }
    .home-part-second {
      display: none;
    }
    .home-rail {
      margin-top: 12px;
    }
    .home-instrument {
      height: auto;
      min-height: 300px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .home-rail-btn {
      transition: none;
    }
    .home-rail-btn:active {
      transform: none;
    }
  }
</style>
