<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  interface Pt {
    x: number;
    y: number;
  }

  $: T =
    locale === 'pt'
      ? {
          title: 'Explorador de overfitting',
          subtitle: '12 pontos ruidosos · 8 treino + 4 validação',
          degree: 'grau do polinômio',
          lambda: 'regularização L2 · λ',
          errors: 'erro RMSE · treino vs validação',
          trainErr: 'treino (8 pontos)',
          valErr: 'validação (4 pontos)',
          legendTrain: 'treino',
          legendVal: 'validação',
          legendCurve: 'curva ajustada',
          regime: 'diagnóstico',
          under: 'underfit · viés alto',
          fit: 'equilíbrio',
          over: 'overfit · variância alta',
          presets: 'atalhos',
          presetUnder: 'grau 1',
          presetFit: 'grau 3',
          presetOver: 'grau 9',
          axisX: 'x',
          axisY: 'y',
          note: 'A curva é ajustada só nos 8 pontos de treino; os 4 de validação medem generalização. Suba o grau sem regularização e o erro de treino zera enquanto a validação sobe — o modelo decorou o ruído.',
          aria: 'Gráfico interativo de ajuste polinomial. Oito pontos de treino preenchidos e quatro pontos de validação vazios aparecem sobre a curva ajustada em âmbar. Abaixo, barras comparam o erro RMSE de treino e de validação em tempo real conforme o grau e a regularização L2 mudam'
        }
      : {
          title: 'Overfitting explorer',
          subtitle: '12 noisy points · 8 train + 4 validation',
          degree: 'polynomial degree',
          lambda: 'L2 regularization · λ',
          errors: 'RMSE error · train vs validation',
          trainErr: 'train (8 points)',
          valErr: 'validation (4 points)',
          legendTrain: 'train',
          legendVal: 'validation',
          legendCurve: 'fitted curve',
          regime: 'diagnosis',
          under: 'underfit · high bias',
          fit: 'balanced',
          over: 'overfit · high variance',
          presets: 'presets',
          presetUnder: 'degree 1',
          presetFit: 'degree 3',
          presetOver: 'degree 9',
          axisX: 'x',
          axisY: 'y',
          note: 'The curve is fitted only on the 8 training points; the 4 validation points measure generalization. Raise the degree without regularization and training error hits zero while validation climbs — the model memorized the noise.',
          aria: 'Interactive polynomial fitting chart. Eight filled training points and four hollow validation points sit around the fitted curve in amber. Below, bars compare training and validation RMSE in real time as the degree and L2 regularization change'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const NOISE_T = [0.06, -0.1, 0.04, 0.12, -0.08, 0.03, -0.12, 0.09];
  const XT = [-0.92, -0.66, -0.41, -0.17, 0.08, 0.33, 0.58, 0.83];
  const XV = [-0.79, -0.29, 0.21, 0.71];
  const NOISE_V = [0.07, -0.09, 0.1, -0.06];

  function truth(x: number): number {
    return 0.52 * Math.sin(3 * x) + 0.08 * x;
  }

  const TRAIN: Pt[] = XT.map((x, i) => ({ x, y: truth(x) + NOISE_T[i] }));
  const VAL: Pt[] = XV.map((x, i) => ({ x, y: truth(x) + NOISE_V[i] }));

  let degree = 3;
  let lambda = 0;

  function mapX(x: number): number {
    return 48 + ((x + 1.1) / 2.2) * 488;
  }

  function mapY(y: number): number {
    return 312 - ((y + 1) / 2) * 280;
  }

  function solve(A: number[][], b: number[]): number[] {
    const n = b.length;
    for (let col = 0; col < n; col++) {
      let piv = col;
      for (let r = col + 1; r < n; r++) {
        if (Math.abs(A[r][col]) > Math.abs(A[piv][col])) piv = r;
      }
      const rowTmp = A[col];
      A[col] = A[piv];
      A[piv] = rowTmp;
      const bTmp = b[col];
      b[col] = b[piv];
      b[piv] = bTmp;
      const d = A[col][col] || 1e-12;
      for (let r = col + 1; r < n; r++) {
        const f = A[r][col] / d;
        if (!f) continue;
        for (let c = col; c < n; c++) A[r][c] -= f * A[col][c];
        b[r] -= f * b[col];
      }
    }
    const out = new Array<number>(n).fill(0);
    for (let r = n - 1; r >= 0; r--) {
      let s = b[r];
      for (let c = r + 1; c < n; c++) s -= A[r][c] * out[c];
      out[r] = s / (A[r][r] || 1e-12);
    }
    return out;
  }

  function fitPoly(deg: number, lam: number): number[] {
    const n = deg + 1;
    const A: number[][] = Array.from({ length: n }, () => new Array<number>(n).fill(0));
    const b: number[] = new Array<number>(n).fill(0);
    for (const p of TRAIN) {
      const f: number[] = [];
      let pw = 1;
      for (let k = 0; k <= deg; k++) {
        f.push(pw);
        pw *= p.x;
      }
      for (let r = 0; r < n; r++) {
        b[r] += f[r] * p.y;
        for (let c = 0; c < n; c++) A[r][c] += f[r] * f[c];
      }
    }
    for (let r = 0; r < n; r++) A[r][r] += lam * 3 + 1e-7;
    return solve(A, b);
  }

  function evalAt(coeffs: number[], x: number): number {
    let y = 0;
    for (let k = coeffs.length - 1; k >= 0; k--) y = y * x + coeffs[k];
    return y;
  }

  function rmse(coeffs: number[], pts: Pt[]): number {
    let acc = 0;
    for (const p of pts) {
      const d = evalAt(coeffs, p.x) - p.y;
      acc += d * d;
    }
    return Math.sqrt(acc / pts.length);
  }

  function buildCurve(coeffs: number[]): string {
    const parts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const x = -1.05 + (i / 140) * 2.1;
      const y = Math.max(-1.08, Math.min(1.08, evalAt(coeffs, x)));
      parts.push(`${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
    }
    return 'M ' + parts.join(' L ');
  }

  function fmt(v: number): string {
    if (!Number.isFinite(v)) return '∞';
    const s = v >= 100 ? v.toFixed(0) : v.toFixed(3);
    return locale === 'pt' ? s.replace('.', ',') : s;
  }

  function preset(deg: number, lam: number) {
    degree = deg;
    lambda = lam;
  }

  $: coeffs = fitPoly(degree, lambda);
  $: trainErr = rmse(coeffs, TRAIN);
  $: valErr = rmse(coeffs, VAL);
  $: curve = buildCurve(coeffs);
  $: trainDots = TRAIN.map((p) => ({ cx: mapX(p.x), cy: mapY(p.y) }));
  $: valDots = VAL.map((p) => ({ cx: mapX(p.x), cy: mapY(p.y) }));
  $: regime =
    trainErr > 0.15 ? 'under' : degree >= 6 && valErr > trainErr * 2.5 ? 'over' : 'fit';
  $: regimeLabel = regime === 'under' ? T.under : regime === 'over' ? T.over : T.fit;
  $: maxErr = Math.max(0.0001, trainErr, valErr);
  $: bars = [
    {
      label: T.trainErr,
      value: trainErr,
      text: fmt(trainErr),
      pct: Math.max(2, Math.min(100, (trainErr / maxErr) * 100)),
      hot: false
    },
    {
      label: T.valErr,
      value: valErr,
      text: fmt(valErr),
      pct: Math.max(2, Math.min(100, (valErr / maxErr) * 100)),
      hot: true
    }
  ];
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <div>
      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
      <p class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500 mt-0.5">{T.subtitle}</p>
    </div>
    <p class="mono text-xs font-bold tabular-nums {AMBER}">{T.degree}: {degree} · λ {lambda.toFixed(2)}</p>
  </div>

  <div class="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px] md:items-start">
    <div>
      <svg viewBox="0 0 560 380" class="w-full h-auto" role="img" aria-label={T.aria}>
        <title>{T.title}</title>
        <defs>
          <clipPath id="ofc-plot">
            <rect x="48" y="32" width="488" height="280" />
          </clipPath>
        </defs>

        <circle cx="56" cy="12" r="4" fill="currentColor" opacity="0.75" />
        <text x="66" y="16" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.legendTrain}</text>
        <circle cx="146" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.8" />
        <text x="156" y="16" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.legendVal}</text>
        <line x1="262" y1="12" x2="286" y2="12" stroke="currentColor" stroke-width="2" class={AMBER} />
        <text x="294" y="16" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.legendCurve}</text>

        <rect x="48" y="32" width="488" height="280" rx="6" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.2" />

        {#each [70.2, 181, 292, 403, 513.8] as gx}
          <line x1={gx} y1="32" x2={gx} y2="312" stroke="currentColor" stroke-width="0.7" opacity="0.07" />
        {/each}
        {#each [102, 172, 242] as gy}
          <line x1="48" y1={gy} x2="536" y2={gy} stroke="currentColor" stroke-width="0.7" opacity="0.07" />
        {/each}

        <line x1="48" y1="172" x2="536" y2="172" stroke="currentColor" stroke-width="0.9" opacity="0.18" />
        <line x1="292" y1="32" x2="292" y2="312" stroke="currentColor" stroke-width="0.9" opacity="0.18" />

        <path d={curve} fill="none" stroke="currentColor" stroke-width="2.2" class={AMBER} clip-path="url(#ofc-plot)" />

        {#each trainDots as dot}
          <circle cx={dot.cx} cy={dot.cy} r="4" fill="currentColor" opacity="0.8" />
        {/each}
        {#each valDots as dot}
          <circle cx={dot.cx} cy={dot.cy} r="4.4" fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.75" />
        {/each}

        <text x="70" y="330" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">−1</text>
        <text x="292" y="330" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">0</text>
        <text x="514" y="330" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">1</text>
        <text x="544" y="330" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.axisX}</text>
        <text x="42" y="175" text-anchor="end" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">0</text>
        <text x="42" y="35" text-anchor="end" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">1</text>
        <text x="42" y="312" text-anchor="end" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">−1</text>
        <text x="38" y="20" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.axisY}</text>
      </svg>

      <div class="mt-3" aria-live="polite">
        <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.errors}</p>
        {#each bars as bar}
          <div class="mt-1.5">
            <div class="mono flex items-baseline justify-between gap-2 text-[0.625rem]">
              <span class={bar.hot ? 'font-bold ' + AMBER : 'text-stone-600 dark:text-stone-300'}>{bar.label}</span>
              <span class="tabular-nums text-stone-600 dark:text-stone-400">{bar.text}</span>
            </div>
            <div class="mt-1 h-2 rounded-full bg-stone-100 dark:bg-white/5 overflow-hidden" aria-hidden="true">
              <div
                class="h-full rounded-full motion-safe:transition-[width] motion-safe:duration-200 motion-reduce:transition-none {bar.hot ? 'bg-amber-600 dark:bg-amber-400' : 'bg-stone-600 dark:bg-stone-400'}"
                style:width="{bar.pct}%"
              ></div>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div class="flex flex-col gap-3">
      <label class="block">
        <span class="mono text-xs font-bold text-stone-600 dark:text-stone-300">{T.degree}: <span class="tabular-nums">{degree}</span></span>
        <input
          type="range"
          min="1"
          max="9"
          step="1"
          bind:value={degree}
          aria-label={T.degree}
          class="mt-1 w-full accent-amber-600 dark:accent-amber-400"
        />
      </label>

      <label class="block">
        <span class="mono text-xs font-bold text-stone-600 dark:text-stone-300">{T.lambda}: <span class="tabular-nums">{lambda.toFixed(2)}</span></span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          bind:value={lambda}
          aria-label={T.lambda}
          class="mt-1 w-full accent-amber-600 dark:accent-amber-400"
        />
      </label>

      <div>
        <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.presets}</p>
        <div class="mt-1 flex flex-wrap gap-1.5">
          <button
            type="button"
            on:click={() => preset(1, 0)}
            class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.625rem] font-bold hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
          >{T.presetUnder}</button>
          <button
            type="button"
            on:click={() => preset(3, 0)}
            class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.625rem] font-bold hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
          >{T.presetFit}</button>
          <button
            type="button"
            on:click={() => preset(9, 0)}
            class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.625rem] font-bold hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
          >{T.presetOver}</button>
        </div>
      </div>

      <div>
        <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.regime}</p>
        <p
          class="mono mt-1 rounded-lg border px-2.5 py-1.5 text-[0.625rem] font-bold {regime === 'over' ? 'border-amber-600/70 bg-amber-500/10 text-amber-700 dark:text-amber-300' : regime === 'under' ? 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400' : 'border-stone-400 dark:border-stone-500 text-stone-700 dark:text-stone-200'}"
        >{regimeLabel}</p>
      </div>
    </div>
  </div>

  <p class="mt-3 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note}</p>
</div>
