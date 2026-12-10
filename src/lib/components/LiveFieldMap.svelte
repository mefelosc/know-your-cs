<script lang="ts">
  import { onMount } from 'svelte';
  import { get } from 'svelte/store';
  import { locale, tt } from '$lib/i18n';
  import { progress, fieldBreakdown } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import {
    FIELDS,
    fieldLabel,
    isFieldOpen,
    isFieldDone,
    unlockDependencies,
    type FieldMeta
  } from '$lib/fields';
  import { filterFieldsByStatus, type FieldFilter } from '$lib/ladder';
  import { unlockAll } from '$lib/unlock';
  import { setupHiDPICanvas, createSound, clamp, easeInOut, soundEnabled as soundEnabledFlag } from '$lib/scrolly';

  /** Filtro de status compartilhado com a galeria da página (/campos). */
  export let statusFilter: FieldFilter = 'all';

  $: L = {
    hint: $locale === 'pt' ? 'Arraste para mover · roda para ampliar · clique num campo' : 'Drag to pan · scroll to zoom · click a field',
    zoomIn: $locale === 'pt' ? 'Ampliar' : 'Zoom in',
    zoomOut: $locale === 'pt' ? 'Reduzir' : 'Zoom out',
    fit: $locale === 'pt' ? 'Enquadrar tudo' : 'Fit all',
    prereq: $locale === 'pt' ? 'Pré-requisitos' : 'Prerequisites',
    opens: $locale === 'pt' ? 'Abre em seguida' : 'Unlocks next',
    noPrereq: $locale === 'pt' ? 'Abre desde o início.' : 'Open from the start.',
    noOpens: $locale === 'pt' ? 'Nenhum campo depende diretamente deste.' : 'No field depends directly on this one.',
    openField: $locale === 'pt' ? 'Abrir Campo →' : 'Open Field →',
    close: $locale === 'pt' ? 'Fechar' : 'Close',
    blocks: $locale === 'pt' ? 'blocos' : 'blocks',
    done: tt($locale, 'done_label'),
    open: tt($locale, 'field_status_open'),
    progressWord: tt($locale, 'field_status_progress'),
    locked: tt($locale, 'locked'),
    mapLabel: $locale === 'pt' ? 'Mapa vivo dos 32 campos' : 'Live map of the 32 fields'
  };

  interface MapNode {
    field: FieldMeta;
    x: number;
    y: number;
    idxInPart: number;
    done: number;
    total: number;
    full: number;
    isDone: boolean;
    isOpen: boolean;
    visible: boolean;
    num: string;
    title: string;
  }

  const COL_W = 270;
  const ROW_H = 96;
  const NODE_W = 228;
  const NODE_H = 64;

  $: counts = resourceCounts($locale);
  $: visibleIds = new Set(
    filterFieldsByStatus(FIELDS, statusFilter, $progress, counts, $unlockAll).map((f) => f.id)
  );
  $: nodes = ((): MapNode[] => {
    const perPart = new Map<number, number>();
    return FIELDS.map((field) => {
      const idx = perPart.get(field.part) ?? 0;
      perPart.set(field.part, idx + 1);
      const bd = fieldBreakdown($progress, counts, field.blockIds);
      const isDone = isFieldDone($progress, counts, field.id);
      const isOpen = $unlockAll || isFieldOpen($progress, counts, field.id);
      const lbl = fieldLabel(field, $locale);
      return {
        field,
        x: field.part * COL_W + COL_W / 2,
        y: idx * ROW_H + ROW_H / 2,
        idxInPart: idx,
        done: bd.done,
        total: bd.total,
        full: bd.full,
        isDone,
        isOpen,
        visible: visibleIds.has(field.id),
        num: lbl.num,
        title: lbl.title
      };
    });
  })();
  $: nodeById = new Map(nodes.map((n) => [n.field.id, n] as const));
  $: edges = nodes.flatMap((n) =>
    (n.field.unlockAfter ?? []).map((fromId) => ({ fromId, toId: n.field.id }))
  );

  let selectedId = '';
  $: selected = selectedId ? nodeById.get(selectedId) : undefined;
  $: selectedField = selected?.field;
  $: selectedDeps = selectedField ? unlockDependencies(selectedField.id) : [];
  $: selectedOpens = selectedField
    ? FIELDS.filter((f) => (f.unlockAfter ?? []).includes(selectedField!.id))
    : [];
  $: selectedStatus = !selected
    ? ''
    : selected.isDone
      ? selected.full === selected.total && selected.total > 0
        ? tt($locale, 'mastered_label')
        : L.done
      : !selected.isOpen
        ? L.locked
        : selected.done > 0
          ? L.progressWord
          : L.open;
  $: selectedPct = selected && selected.total > 0 ? Math.round((selected.done / selected.total) * 100) : 0;
  $: selectedCover = selectedField?.cover.src ?? (selectedField ? `/covers/fields/${selectedField.id}.webp` : '');

  let canvasEl: HTMLCanvasElement | null = null;
  let wrapEl: HTMLElement | null = null;

  interface Cam {
    x: number;
    y: number;
    scale: number;
  }
  let cam: Cam = { x: 900, y: 300, scale: 0.5 };
  let tween: { from: Cam; to: Cam; start: number; dur: number } | null = null;

  function reducedMotion(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function startTween(to: Cam, durMs = 680) {
    if (reducedMotion()) {
      cam = to;
      tween = null;
      return;
    }
    tween = { from: { ...cam }, to: { ...to }, start: performance.now(), dur: durMs };
  }

  function fitView(animate = true) {
    const w = handle?.width || wrapEl?.clientWidth || 900;
    const h = handle?.height || 560;
    const maxX = 7 * COL_W;
    const rows = Math.max(...nodes.map((n) => n.idxInPart + 1), 1);
    const maxY = rows * ROW_H;
    const scale = clamp(Math.min(w / (maxX + 80), h / (maxY + 80)), 0.15, 1.1);
    const target: Cam = { x: maxX / 2, y: maxY / 2, scale };
    if (animate) startTween(target);
    else cam = target;
  }

  function flyTo(fieldId: string) {
    const node = nodeById.get(fieldId);
    if (!node) return;
    selectedId = fieldId;
    startTween({ x: node.x, y: node.y, scale: Math.max(cam.scale, 0.85) });
    tickSound();
  }

  function tickSound() {
    try {
      createSound(get(soundEnabledFlag)).playTick();
    } catch {
      // sem áudio: segue o jogo
    }
  }
  function zoomCenter(factor: number) {
    const scale = clamp(cam.scale * factor, 0.15, 2.4);
    startTween({ x: cam.x, y: cam.y, scale }, 260);
  }

  function selectField(fieldId: string, fly = false) {
    if (fly) flyTo(fieldId);
    else {
      selectedId = fieldId;
      tickSound();
    }
  }

  /* ---------------- desenho ---------------- */

  interface Palette {
    ink: string;
    muted: string;
    accent: string;
    border: string;
    surface: string;
    track: string;
  }

  let palette: Palette = { ink: '#1d1d1f', muted: '#6e6e73', accent: '#0066cc', border: '#d2d2d7', surface: '#ffffff', track: '#f5f5f7' };

  function readPalette(): Palette {
    if (typeof window === 'undefined' || !document?.documentElement) return palette;
    try {
      const cs = window.getComputedStyle(document.documentElement);
      const getv = (n: string) => cs.getPropertyValue(n).trim();
      return {
        ink: getv('--f-ink') || palette.ink,
        muted: getv('--f-muted') || palette.muted,
        accent: getv('--f-accent') || palette.accent,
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

  function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
  }

  function cubicPoint(
    p0: [number, number],
    p1: [number, number],
    p2: [number, number],
    p3: [number, number],
    t: number
  ): [number, number] {
    const u = 1 - t;
    const a = u * u * u;
    const b = 3 * u * u * t;
    const cc = 3 * u * t * t;
    const d = t * t * t;
    return [a * p0[0] + b * p1[0] + cc * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + cc * p2[1] + d * p3[1]];
  }

  function truncate(c: CanvasRenderingContext2D, text: string, maxWidth: number): string {
    if (c.measureText(text).width <= maxWidth) return text;
    let out = text;
    while (out.length > 1 && c.measureText(out + '…').width > maxWidth) out = out.slice(0, -1);
    return out + '…';
  }

  function drawCard(c: CanvasRenderingContext2D, node: MapNode, now: number) {
    const x = node.x - NODE_W / 2;
    const y = node.y - NODE_H / 2;
    const isSel = node.field.id === selectedId;
    c.save();
    if (!node.visible) c.globalAlpha = 0.16;
    const stroke = isSel
      ? palette.accent
      : node.isDone
        ? palette.accent
        : node.isOpen
          ? palette.ink
          : palette.muted;
    if (!node.isOpen && !node.isDone) c.setLineDash([6, 4]);
    rr(c, x, y, NODE_W, NODE_H, 12);
    c.fillStyle = palette.surface;
    c.fill();
    c.strokeStyle = stroke;
    c.lineWidth = isSel ? 2.5 : 1.5;
    c.stroke();
    c.setLineDash([]);

    // selo de status
    const badge = node.isDone ? '✓' : !node.isOpen ? '🔒' : node.done > 0 ? '◐' : '';
    c.font = '600 11px "JetBrains Mono", ui-monospace, monospace';
    c.textBaseline = 'middle';
    if (badge) {
      c.fillStyle = node.isDone ? palette.accent : palette.muted;
      c.textAlign = 'right';
      c.fillText(badge, x + NODE_W - 10, y + 14);
    }

    c.fillStyle = palette.muted;
    c.font = '600 10px "JetBrains Mono", ui-monospace, monospace';
    c.textAlign = 'left';
    c.fillText(`${$locale === 'pt' ? 'CAMPO' : 'FIELD'} ${node.num}`, x + 12, y + 15);

    c.fillStyle = palette.ink;
    c.font = '700 13px "Plus Jakarta Sans", "Inter", sans-serif';
    c.fillText(truncate(c, node.title, NODE_W - 24), x + 12, y + 34);

    c.fillStyle = palette.muted;
    c.font = '500 11px "JetBrains Mono", ui-monospace, monospace';
    c.fillText(`${node.field.icon} ${node.done}/${node.total}`, x + 12, y + 52);

    // barra de progresso
    const barW = NODE_W - 58;
    const barX = x + 56;
    const barY = y + 48;
    rr(c, barX, barY, barW, 5, 3);
    c.fillStyle = palette.track;
    c.fill();
    if (node.total > 0 && node.done > 0) {
      rr(c, barX, barY, Math.max(6, barW * (node.done / node.total)), 5, 3);
      c.fillStyle = palette.accent;
      c.fill();
    }

    if (isSel) {
      const pulse = 0.5 + 0.5 * Math.sin(now * 3);
      rr(c, x - 5, y - 5, NODE_W + 10, NODE_H + 10, 15);
      c.strokeStyle = withAlpha(palette.accent, 0.35 + pulse * 0.3);
      c.lineWidth = 2;
      c.stroke();
    }
    c.restore();
  }

  function drawEdge(
    c: CanvasRenderingContext2D,
    from: MapNode,
    to: MapNode,
    now: number,
    dimmed: boolean
  ) {
    const p0: [number, number] = [from.x + NODE_W / 2, from.y];
    const p3: [number, number] = [to.x - NODE_W / 2, to.y];
    const dx = Math.max(40, Math.abs(p3[0] - p0[0]) * 0.45);
    const p1: [number, number] = [p0[0] + dx, p0[1]];
    const p2: [number, number] = [p3[0] - dx, p3[1]];
    c.save();
    c.globalAlpha = dimmed ? 0.12 : 0.75;
    c.beginPath();
    c.moveTo(p0[0], p0[1]);
    c.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
    c.strokeStyle = to.isDone ? palette.accent : palette.muted;
    c.lineWidth = to.isDone ? 2 : 1.4;
    c.stroke();
    // pulso direcional
    const t = (now * 0.28 + ((from.idxInPart + to.idxInPart) % 5) * 0.17) % 1;
    const [px, py] = cubicPoint(p0, p1, p2, p3, t);
    c.beginPath();
    c.arc(px, py, 3.5 / Math.max(0.4, cam.scale), 0, Math.PI * 2);
    c.fillStyle = palette.accent;
    c.fill();
    // seta
    const [ax, ay] = cubicPoint(p0, p1, p2, p3, 0.97);
    const ang = Math.atan2(p3[1] - ay, p3[0] - ax);
    c.beginPath();
    c.moveTo(p3[0], p3[1]);
    c.lineTo(p3[0] - 9 * Math.cos(ang - 0.42), p3[1] - 9 * Math.sin(ang - 0.42));
    c.moveTo(p3[0], p3[1]);
    c.lineTo(p3[0] - 9 * Math.cos(ang + 0.42), p3[1] - 9 * Math.sin(ang + 0.42));
    c.strokeStyle = to.isDone ? palette.accent : palette.muted;
    c.lineWidth = 1.6;
    c.stroke();
    c.restore();
  }

  function draw(nowMs: number) {
    const c = handle?.ctx;
    const w = handle?.width ?? 0;
    const h = handle?.height ?? 0;
    if (!c || w < 10 || h < 10) return;
    const now = nowMs * 0.001;
    if (tween) {
      const t = clamp((nowMs - tween.start) / tween.dur, 0, 1);
      const e = easeInOut(t);
      cam = {
        x: tween.from.x + (tween.to.x - tween.from.x) * e,
        y: tween.from.y + (tween.to.y - tween.from.y) * e,
        scale: tween.from.scale + (tween.to.scale - tween.from.scale) * e
      };
      if (t >= 1) tween = null;
    }
    if (Math.floor(nowMs / 1000) !== Math.floor((nowMs - 16) / 1000)) {
      // relê a paleta ~1×/s para acompanhar a troca de tema sem custo por frame
      palette = readPalette();
    }
    c.clearRect(0, 0, w, h);
    c.save();
    c.translate(w / 2, h / 2);
    c.scale(cam.scale, cam.scale);
    c.translate(-cam.x, -cam.y);

    // rótulos das 7 colunas (Partes)
    c.font = '700 12px "JetBrains Mono", ui-monospace, monospace';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (let part = 0; part < 7; part++) {
      c.fillStyle = palette.muted;
      c.fillText(`${$locale === 'pt' ? 'PARTE' : 'PART'} ${part}`, part * COL_W + COL_W / 2, -34);
    }

    edges.forEach((e) => {
      const from = nodeById.get(e.fromId);
      const to = nodeById.get(e.toId);
      if (!from || !to) return;
      drawEdge(c, from, to, now, !from.visible || !to.visible);
    });
    nodes.forEach((n) => drawCard(c, n, now));
    c.restore();
  }

  /* ---------------- interação ---------------- */

  let handle: ReturnType<typeof setupHiDPICanvas> | null = null;
  let rafId = 0;
  let dragging = false;
  let dragMoved = false;
  let lastPX = 0;
  let lastPY = 0;

  function canvasPoint(e: PointerEvent): [number, number] {
    const rect = canvasEl?.getBoundingClientRect();
    if (!rect) return [0, 0];
    return [e.clientX - rect.left, e.clientY - rect.top];
  }

  function hitField(e: PointerEvent): MapNode | undefined {
    const [sx, sy] = canvasPoint(e);
    const w = handle?.width ?? 0;
    const h = handle?.height ?? 0;
    const wx = (sx - w / 2) / cam.scale + cam.x;
    const wy = (sy - h / 2) / cam.scale + cam.y;
    return nodes.find(
      (n) =>
        Math.abs(wx - n.x) <= NODE_W / 2 + 6 &&
        Math.abs(wy - n.y) <= NODE_H / 2 + 6
    );
  }

  function onPointerDown(e: PointerEvent) {
    if (!canvasEl) return;
    canvasEl.setPointerCapture(e.pointerId);
    dragging = true;
    dragMoved = false;
    lastPX = e.clientX;
    lastPY = e.clientY;
    tween = null;
  }

  function onPointerMove(e: PointerEvent) {
    if (!dragging) return;
    const dx = e.clientX - lastPX;
    const dy = e.clientY - lastPY;
    lastPX = e.clientX;
    lastPY = e.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 2) dragMoved = true;
    cam.x -= dx / cam.scale;
    cam.y -= dy / cam.scale;
  }

  function onPointerUp(e: PointerEvent) {
    const wasDrag = dragMoved;
    dragging = false;
    dragMoved = false;
    if (wasDrag) return;
    const hit = hitField(e);
    if (hit) selectField(hit.field.id);
  }

  function onWheel(e: WheelEvent) {
    if (!canvasEl) return;
    e.preventDefault();
    const [sx, sy] = canvasPoint(e as unknown as PointerEvent);
    const w = handle?.width ?? 0;
    const h = handle?.height ?? 0;
    const wxBefore = (sx - w / 2) / cam.scale + cam.x;
    const wyBefore = (sy - h / 2) / cam.scale + cam.y;
    const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
    cam.scale = clamp(cam.scale * factor, 0.15, 2.4);
    cam.x = wxBefore - (sx - w / 2) / cam.scale;
    cam.y = wyBefore - (sy - h / 2) / cam.scale;
    tween = null;
  }

  function onDblClick(e: MouseEvent) {
    const hit = hitField(e as unknown as PointerEvent);
    if (hit) flyTo(hit.field.id);
    else zoomCenter(1.35);
  }

  function onCanvasKeyDown(e: KeyboardEvent) {
    const step = 90 / cam.scale;
    if (e.key === 'ArrowLeft') cam.x -= step;
    else if (e.key === 'ArrowRight') cam.x += step;
    else if (e.key === 'ArrowUp') cam.y -= step;
    else if (e.key === 'ArrowDown') cam.y += step;
    else if (e.key === '+' || e.key === '=') zoomCenter(1.2);
    else if (e.key === '-' || e.key === '_') zoomCenter(1 / 1.2);
    else return;
    e.preventDefault();
  }

  onMount(() => {
    palette = readPalette();
    handle = setupHiDPICanvas(canvasEl, () => {
      palette = readPalette();
    });
    fitView(false);
    // abre já no campo atual do aluno (primeiro não concluído aberto)
    const current =
      nodes.find((n) => n.isOpen && !n.isDone) ?? nodes[0];
    if (current) selectedId = current.field.id;

    let stopped = false;
    const frame = (now: number) => {
      if (stopped) return;
      draw(now);
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);
    return () => {
      stopped = true;
      cancelAnimationFrame(rafId);
      handle?.destroy();
      handle = null;
    };
  });
</script>

<div bind:this={wrapEl} class="relative rounded-[18px] border overflow-hidden" style="background: var(--f-surface-alt); border-color: var(--f-border);">
  <canvas
    bind:this={canvasEl}
    class="block w-full h-[520px] md:h-[600px] cursor-grab active:cursor-grabbing touch-none"
    tabindex="0"
    aria-label={L.mapLabel}
    on:pointerdown={onPointerDown}
    on:pointermove={onPointerMove}
    on:pointerup={onPointerUp}
    on:pointercancel={() => {
      dragging = false;
      dragMoved = false;
    }}
    on:wheel={onWheel}
    on:dblclick={onDblClick}
    on:keydown={onCanvasKeyDown}
  ></canvas>

  <div class="absolute left-3 top-3 flex flex-col gap-1.5">
    <button type="button" class="f-seg-btn !bg-[var(--f-surface)] border" style="border-color: var(--f-border);" aria-label={L.zoomIn} title={L.zoomIn} on:click={() => zoomCenter(1.3)}>＋</button>
    <button type="button" class="f-seg-btn !bg-[var(--f-surface)] border" style="border-color: var(--f-border);" aria-label={L.zoomOut} title={L.zoomOut} on:click={() => zoomCenter(1 / 1.3)}>－</button>
    <button type="button" class="f-seg-btn !bg-[var(--f-surface)] border" style="border-color: var(--f-border);" aria-label={L.fit} title={L.fit} on:click={() => fitView(true)}>⤢</button>
  </div>

  <p class="absolute left-3 bottom-3 mono text-[11px] px-2.5 py-1.5 rounded-full border pointer-events-none" style="background: var(--f-surface); border-color: var(--f-border); color: var(--f-muted);">
    {L.hint}
  </p>

  {#if selectedField && selected}
    <aside
      class="absolute right-3 top-3 bottom-3 w-[320px] max-w-[calc(100%-24px)] rounded-[18px] border shadow-2xl overflow-y-auto"
      style="background: var(--f-surface); border-color: var(--f-border); box-shadow: var(--f-panel-shadow);"
      aria-label={selectedField[$locale].name}
    >
      <div class="relative">
        <img src={selectedCover} alt={selectedField.cover.alt[$locale]} class="block w-full aspect-[16/9] object-cover" loading="lazy" />
        <button
          type="button"
          class="absolute right-2.5 top-2.5 grid place-items-center w-8 h-8 rounded-full border text-sm"
          style="background: var(--f-surface); border-color: var(--f-border); color: var(--f-ink);"
          aria-label={L.close}
          on:click={() => (selectedId = '')}
        >✕</button>
        <span class="mono absolute left-2.5 bottom-2.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]" style="background: var(--f-surface); color: var(--f-ink); border: 1px solid var(--f-border);">
          {selectedStatus}
        </span>
      </div>
      <div class="p-5">
        <p class="mono text-[10px] uppercase tracking-[0.16em]" style="color: var(--f-muted);">
          {$locale === 'pt' ? 'Parte' : 'Part'} {selectedField.part} · {$locale === 'pt' ? 'Campo' : 'Field'} {selected.num}
        </p>
        <h3 class="f-display text-xl font-bold leading-tight mt-1">{selectedField[$locale].name}</h3>
        <p class="text-[13px] leading-relaxed mt-2" style="color: var(--f-muted);">{selectedField[$locale].tagline}</p>

        <div class="mt-4 flex items-baseline justify-between gap-3">
          <span class="mono tabular-nums text-[13px] font-semibold">{selected.done}/{selected.total} {L.blocks}</span>
          <span class="mono tabular-nums text-[12px]" style="color: var(--f-muted);">{selectedPct}%</span>
        </div>
        <div class="mt-1.5 h-1.5 rounded-full overflow-hidden" style="background: var(--f-surface-alt); border: 1px solid var(--f-border);" aria-hidden="true">
          <div class="h-full rounded-full transition-all duration-300" style="width: {selectedPct}%; background: var(--f-accent);"></div>
        </div>

        <div class="mt-5">
          <p class="mono text-[10px] uppercase tracking-[0.16em]" style="color: var(--f-muted);">{L.prereq}</p>
          {#if selectedDeps.length}
            <div class="mt-2 flex flex-wrap gap-1.5">
              {#each selectedDeps as dep (dep.id)}
                <button type="button" on:click={() => flyTo(dep.id)} class="rounded-full border px-3 py-1.5 text-xs font-semibold hover:[border-color:var(--f-accent)]" style="border-color: var(--f-border); color: var(--f-ink);">
                  {dep.icon} {dep[$locale].name}
                </button>
              {/each}
            </div>
          {:else}
            <p class="mt-1.5 text-[12.5px]" style="color: var(--f-muted);">{L.noPrereq}</p>
          {/if}
        </div>

        <div class="mt-4">
          <p class="mono text-[10px] uppercase tracking-[0.16em]" style="color: var(--f-muted);">{L.opens}</p>
          {#if selectedOpens.length}
            <div class="mt-2 flex flex-wrap gap-1.5">
              {#each selectedOpens as dep (dep.id)}
                <button type="button" on:click={() => flyTo(dep.id)} class="rounded-full border px-3 py-1.5 text-xs font-semibold hover:[border-color:var(--f-accent)]" style="border-color: var(--f-border); color: var(--f-ink);">
                  {dep.icon} {dep[$locale].name}
                </button>
              {/each}
            </div>
          {:else}
            <p class="mt-1.5 text-[12.5px]" style="color: var(--f-muted);">{L.noOpens}</p>
          {/if}
        </div>

        <a href={`/campo/${selectedField.id}`} class="f-btn f-btn-primary w-full mt-6">{L.openField}</a>
        {#if !selected.isOpen && !selected.isDone}
          <p class="mt-3 text-[12px] leading-relaxed" style="color: var(--f-muted);">
            🔒 {tt($locale, 'gate_body_a')} {selectedDeps.map((d) => d[$locale].name).join(' · ') || '—'} {tt($locale, 'gate_body_b')}
          </p>
        {/if}
      </div>
    </aside>
  {/if}
</div>
