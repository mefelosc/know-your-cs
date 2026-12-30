<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Mode = '2d' | '3d';
  type Shape = 'cube' | 'pyramid';
  type Cell = { i: number; j: number; cov: number };
  type Vec3 = { x: number; y: number; z: number };
  type Tri = [number, number, number];

  $: T =
    locale === 'pt'
      ? {
          title: 'Rasterizador interativo',
          subtitle: 'triângulo 2D · cubo/pirâmide 3D · grade 24×24',
          mode: 'modo',
          mode2d: '2D · triângulo',
          mode3d: '3D · sólido',
          aa: 'Antialiasing 2×2',
          aaOn: 'AA ligado',
          aaOff: 'AA desligado',
          shape: 'sólido',
          cube: 'cubo',
          pyramid: 'pirâmide',
          rotation: 'rotação Y',
          fov: 'FOV da câmera',
          filled: 'pixels preenchidos',
          pixelsNote: 'de 576 pixels da grade',
          edgeInfo: 'Edge function + baricêntricas: 3 testes de meio-plano por pixel.',
          zInfo: 'Projeção perspectiva + z-buffer: o pixel mais perto vence.',
          legend: 'âmbar = pixel coberto · linha = limite do pixel',
          note2d: 'Sem AA o pixel é dentro ou fora; com 2×2 amostras a borda ganha cobertura parcial e a escada suaviza.',
          note3d: 'Cada face vira dois triângulos projetados; o z-buffer decide qual fragmento aparece. Gire e mude o FOV para ver a perspectiva mudar.',
          aria: 'Rasterizador interativo em uma grade de 24 por 24 pixels. No modo 2D, um triângulo é preenchido em âmbar pelo teste de edge functions e baricêntricas, com antialiasing de 2 por 2 opcional. No modo 3D, um cubo ou pirâmide gira e é projetado em perspectiva; as faces são rasterizadas com z-buffer e os pixels preenchidos são contados'
        }
      : {
          title: 'Interactive rasterizer',
          subtitle: '2D triangle · 3D cube/pyramid · 24×24 grid',
          mode: 'mode',
          mode2d: '2D · triangle',
          mode3d: '3D · solid',
          aa: '2×2 antialiasing',
          aaOn: 'AA on',
          aaOff: 'AA off',
          shape: 'solid',
          cube: 'cube',
          pyramid: 'pyramid',
          rotation: 'Y rotation',
          fov: 'camera FOV',
          filled: 'filled pixels',
          pixelsNote: 'out of 576 grid pixels',
          edgeInfo: 'Edge function + barycentrics: 3 half-plane tests per pixel.',
          zInfo: 'Perspective projection + z-buffer: the closest pixel wins.',
          legend: 'amber = covered pixel · line = pixel border',
          note2d: 'Without AA a pixel is in or out; with 2×2 samples the edge gets partial coverage and the staircase smooths out.',
          note3d: 'Each face becomes two projected triangles; the z-buffer decides which fragment shows. Rotate and change FOV to see perspective shift.',
          aria: 'Interactive rasterizer on a 24 by 24 pixel grid. In 2D mode, a triangle is filled in amber using edge functions and barycentric tests, with optional 2 by 2 antialiasing. In 3D mode, a cube or pyramid rotates and is perspective-projected; faces are rasterized with a z-buffer and filled pixels are counted'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const GRID = 24;
  const CELL = 15;
  const ORIGIN = 20;
  const PIXELS = GRID * GRID;
  const SPAN = ORIGIN * 2 + GRID * CELL;

  let mode: Mode = '2d';
  let aa = true;
  let shape: Shape = 'cube';
  let rotY = 30;
  let fov = 60;

  const AA_SAMPLES: [number, number][] = [
    [0.25, 0.25],
    [0.75, 0.25],
    [0.25, 0.75],
    [0.75, 0.75]
  ];
  const CENTER_SAMPLE: [number, number][] = [[0.5, 0.5]];

  const T2D: [number, number][] = [
    [12, 3.4],
    [3.6, 19.8],
    [20.4, 18.9]
  ];

  function buildGridPath(): string {
    let d = '';
    for (let k = 0; k <= GRID; k++) {
      const p = ORIGIN + k * CELL;
      d += `M ${ORIGIN} ${p} H ${ORIGIN + GRID * CELL} M ${p} ${ORIGIN} V ${ORIGIN + GRID * CELL} `;
    }
    return d;
  }

  const GRID_PATH = buildGridPath();

  const TRI_PATH =
    'M ' +
    T2D.map(([x, y]) => `${ORIGIN + x * CELL} ${ORIGIN + y * CELL}`).join(' L ') +
    ' Z';

  function edge(ax: number, ay: number, bx: number, by: number, px: number, py: number): number {
    return (px - ax) * (by - ay) - (py - ay) * (bx - ax);
  }

  function inside2d(px: number, py: number): boolean {
    const [a, b, c] = T2D;
    const e0 = edge(a[0], a[1], b[0], b[1], px, py);
    const e1 = edge(b[0], b[1], c[0], c[1], px, py);
    const e2 = edge(c[0], c[1], a[0], a[1], px, py);
    const hasNeg = e0 < 0 || e1 < 0 || e2 < 0;
    const hasPos = e0 > 0 || e1 > 0 || e2 > 0;
    return !(hasNeg && hasPos);
  }

  function raster2d(antialias: boolean): Cell[] {
    const cells: Cell[] = [];
    const samples = antialias ? AA_SAMPLES : CENTER_SAMPLE;
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        let hits = 0;
        for (const [ox, oy] of samples) {
          if (inside2d(i + ox, j + oy)) hits++;
        }
        if (hits > 0) cells.push({ i, j, cov: hits / samples.length });
      }
    }
    return cells;
  }

  const H = 0.75;
  const CUBE_V: Vec3[] = [
    { x: -H, y: -H, z: H },
    { x: H, y: -H, z: H },
    { x: H, y: H, z: H },
    { x: -H, y: H, z: H },
    { x: -H, y: -H, z: -H },
    { x: H, y: -H, z: -H },
    { x: H, y: H, z: -H },
    { x: -H, y: H, z: -H }
  ];
  const CUBE_T: Tri[] = [
    [0, 1, 2],
    [0, 2, 3],
    [5, 4, 7],
    [5, 7, 6],
    [1, 5, 6],
    [1, 6, 2],
    [4, 0, 3],
    [4, 3, 7],
    [3, 2, 6],
    [3, 6, 7],
    [4, 5, 1],
    [4, 1, 0]
  ];

  const PYR_V: Vec3[] = [
    { x: 0, y: 1.2, z: 0 },
    { x: -0.9, y: -0.75, z: 0.9 },
    { x: 0.9, y: -0.75, z: 0.9 },
    { x: 0.9, y: -0.75, z: -0.9 },
    { x: -0.9, y: -0.75, z: -0.9 }
  ];
  const PYR_T: Tri[] = [
    [0, 1, 2],
    [0, 2, 3],
    [0, 3, 4],
    [0, 4, 1],
    [1, 4, 3],
    [1, 3, 2]
  ];

  const LIGHT: Vec3 = { x: 0.352, y: 0.755, z: 0.553 };
  const TILT = 22;
  const CAM_Z = 4.5;

  function rotateY(v: Vec3, angleDeg: number): Vec3 {
    const a = (angleDeg * Math.PI) / 180;
    const c = Math.cos(a);
    const s = Math.sin(a);
    return { x: v.x * c + v.z * s, y: v.y, z: -v.x * s + v.z * c };
  }

  function tiltX(v: Vec3): Vec3 {
    const a = (TILT * Math.PI) / 180;
    const c = Math.cos(a);
    const s = Math.sin(a);
    return { x: v.x, y: v.y * c - v.z * s, z: v.y * s + v.z * c };
  }

  function rotate(v: Vec3, angleDeg: number): Vec3 {
    return tiltX(rotateY(v, angleDeg));
  }

  function project(v: Vec3, fovDeg: number): { x: number; y: number; z: number } {
    const zc = CAM_Z - v.z;
    const f = 1 / Math.tan((fovDeg * Math.PI) / 360);
    return {
      x: ORIGIN + (12 + (v.x * f) / zc * 12) * CELL,
      y: ORIGIN + (12 - (v.y * f) / zc * 12) * CELL,
      z: zc
    };
  }

  function raster3d(which: Shape, angle: number, fovDeg: number): Cell[] {
    const verts = which === 'cube' ? CUBE_V : PYR_V;
    const tris = which === 'cube' ? CUBE_T : PYR_T;
    const rotated = verts.map((v) => rotate(v, angle));
    const projected = rotated.map((v) => project(v, fovDeg));
    const zbuf = new Array<number>(PIXELS).fill(Infinity);
    const shade = new Array<number>(PIXELS).fill(0);

    for (const tri of tris) {
      const w0 = rotated[tri[0]];
      const w1 = rotated[tri[1]];
      const w2 = rotated[tri[2]];
      const ux = w1.x - w0.x;
      const uy = w1.y - w0.y;
      const uz = w1.z - w0.z;
      const vx = w2.x - w0.x;
      const vy = w2.y - w0.y;
      const vz = w2.z - w0.z;
      let nx = uy * vz - uz * vy;
      let ny = uz * vx - ux * vz;
      let nz = ux * vy - uy * vx;
      const nlen = Math.hypot(nx, ny, nz) || 1;
      nx /= nlen;
      ny /= nlen;
      nz /= nlen;
      const dot = Math.abs(nx * LIGHT.x + ny * LIGHT.y + nz * LIGHT.z);
      const tone = 0.18 + 0.62 * dot;

      const a = projected[tri[0]];
      const b = projected[tri[1]];
      const c = projected[tri[2]];
      const denom = (b.y - c.y) * (a.x - c.x) + (c.x - b.x) * (a.y - c.y);
      if (Math.abs(denom) < 1e-9) continue;

      const minI = Math.max(0, Math.floor((Math.min(a.x, b.x, c.x) - ORIGIN) / CELL));
      const maxI = Math.min(GRID - 1, Math.ceil((Math.max(a.x, b.x, c.x) - ORIGIN) / CELL));
      const minJ = Math.max(0, Math.floor((Math.min(a.y, b.y, c.y) - ORIGIN) / CELL));
      const maxJ = Math.min(GRID - 1, Math.ceil((Math.max(a.y, b.y, c.y) - ORIGIN) / CELL));

      for (let j = minJ; j <= maxJ; j++) {
        for (let i = minI; i <= maxI; i++) {
          const px = ORIGIN + (i + 0.5) * CELL;
          const py = ORIGIN + (j + 0.5) * CELL;
          const wa = ((b.y - c.y) * (px - c.x) + (c.x - b.x) * (py - c.y)) / denom;
          const wb = ((c.y - a.y) * (px - c.x) + (a.x - c.x) * (py - c.y)) / denom;
          const wc = 1 - wa - wb;
          if (wa < -0.001 || wb < -0.001 || wc < -0.001) continue;
          const depth = wa * a.z + wb * b.z + wc * c.z;
          const idx = j * GRID + i;
          if (depth < zbuf[idx]) {
            zbuf[idx] = depth;
            shade[idx] = tone;
          }
        }
      }
    }

    const cells: Cell[] = [];
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        const tone = shade[j * GRID + i];
        if (tone > 0) cells.push({ i, j, cov: tone });
      }
    }
    return cells;
  }

  $: cells = mode === '2d' ? raster2d(aa) : raster3d(shape, rotY, fov);
  $: filled = cells.length;
  $: coverage = aa ? T.aaOn : T.aaOff;
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <div>
      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
      <p class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500 mt-0.5">{T.subtitle}</p>
    </div>
    <p class="mono text-sm font-bold tabular-nums {AMBER}">{filled} / {PIXELS}</p>
  </div>

  <div class="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px] md:items-start">
    <div>
      <svg
        viewBox={`0 0 ${SPAN} ${SPAN}`}
        class="w-full h-auto"
        role="img"
        aria-label={T.aria}
      >
        <title>{T.title}</title>
        <rect x={ORIGIN} y={ORIGIN} width={GRID * CELL} height={GRID * CELL} fill="currentColor" fill-opacity="0.025" stroke="currentColor" stroke-width="1" stroke-opacity="0.35" />

        {#each cells as cell}
          <rect
            x={ORIGIN + cell.i * CELL}
            y={ORIGIN + cell.j * CELL}
            width={CELL}
            height={CELL}
            fill="currentColor"
            class={AMBER}
            opacity={cell.cov}
          />
        {/each}

        <path d={GRID_PATH} fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.1" />

        {#if mode === '2d'}
          <path d={TRI_PATH} fill="none" stroke="currentColor" stroke-width="1.6" class={AMBER} />
          {#each T2D as vertex}
            <circle cx={ORIGIN + vertex[0] * CELL} cy={ORIGIN + vertex[1] * CELL} r="3" fill="currentColor" class={AMBER} />
          {/each}
        {/if}
      </svg>

      <p class="mono mt-2 text-[0.625rem] text-stone-500 dark:text-stone-400" aria-live="polite">
        {T.filled}: <span class="font-bold tabular-nums {AMBER}">{filled}</span> · {T.pixelsNote}
        {#if mode === '2d'} · {coverage}{/if}
      </p>
    </div>

    <div class="flex flex-col gap-3">
      <div>
        <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.mode}</p>
        <div class="mt-1 flex gap-1.5">
          <button
            type="button"
            aria-pressed={mode === '2d'}
            on:click={() => { mode = '2d'; }}
            class="mono flex-1 rounded-lg border px-2 py-1.5 text-[0.625rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {mode === '2d' ? 'border-amber-600 bg-amber-500/10 text-amber-700 dark:text-amber-300' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
          >{T.mode2d}</button>
          <button
            type="button"
            aria-pressed={mode === '3d'}
            on:click={() => { mode = '3d'; }}
            class="mono flex-1 rounded-lg border px-2 py-1.5 text-[0.625rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {mode === '3d' ? 'border-amber-600 bg-amber-500/10 text-amber-700 dark:text-amber-300' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
          >{T.mode3d}</button>
        </div>
      </div>

      {#if mode === '2d'}
        <div>
          <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.aa}</p>
          <button
            type="button"
            aria-pressed={aa}
            on:click={() => { aa = !aa; }}
            class="mono mt-1 w-full rounded-lg border px-3 py-2 text-[0.6875rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {aa ? 'border-amber-600 bg-amber-500/10 text-amber-700 dark:text-amber-300' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400'}"
          >{coverage}</button>
          <p class="mt-2 text-[0.625rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.edgeInfo}</p>
        </div>
      {:else}
        <div>
          <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.shape}</p>
          <div class="mt-1 flex gap-1.5">
            <button
              type="button"
              aria-pressed={shape === 'cube'}
              on:click={() => { shape = 'cube'; }}
              class="mono flex-1 rounded-lg border px-2 py-1.5 text-[0.625rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {shape === 'cube' ? 'border-stone-500 bg-stone-100 dark:bg-white/10 text-stone-800 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400'}"
            >{T.cube}</button>
            <button
              type="button"
              aria-pressed={shape === 'pyramid'}
              on:click={() => { shape = 'pyramid'; }}
              class="mono flex-1 rounded-lg border px-2 py-1.5 text-[0.625rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {shape === 'pyramid' ? 'border-stone-500 bg-stone-100 dark:bg-white/10 text-stone-800 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400'}"
            >{T.pyramid}</button>
          </div>
        </div>

        <label class="block">
          <span class="mono text-xs font-bold text-stone-600 dark:text-stone-300">{T.rotation}: <span class="tabular-nums">{rotY}°</span></span>
          <input
            type="range"
            min="-180"
            max="180"
            step="5"
            bind:value={rotY}
            aria-label={T.rotation}
            class="mt-1 w-full accent-amber-600 dark:accent-amber-400"
          />
        </label>

        <label class="block">
          <span class="mono text-xs font-bold text-stone-600 dark:text-stone-300">{T.fov}: <span class="tabular-nums">{fov}°</span></span>
          <input
            type="range"
            min="50"
            max="100"
            step="1"
            bind:value={fov}
            aria-label={T.fov}
            class="mt-1 w-full accent-amber-600 dark:accent-amber-400"
          />
        </label>

        <p class="text-[0.625rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.zInfo}</p>
      {/if}

      <p class="mono text-[0.5625rem] leading-relaxed text-stone-400 dark:text-stone-500">{T.legend}</p>
    </div>
  </div>

  <p class="mt-3 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{mode === '2d' ? T.note2d : T.note3d}</p>
</div>
