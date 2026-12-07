<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'viés × variância · o dilema do ajuste',
          meta: 'UNDERFIT · SWEET SPOT · OVERFIT',
          under: 'UNDERFITTING',
          underSub: 'grau 1 · viés alto',
          underC1: 'erro de treino alto',
          underC2: 'não aprendeu o padrão',
          sweet: 'SWEET SPOT',
          sweetSub: 'grau 3 · generaliza',
          sweetC1: 'fita o padrão sem decorar',
          sweetC2: 'menor erro de validação',
          over: 'OVERFITTING',
          overSub: 'grau 7 · variância alta',
          overC1: 'erro de treino ≈ 0',
          overC2: 'validação explode: decorou o ruído',
          errorChart: 'ERRO × COMPLEXIDADE',
          errorRight: 'validação nunca é usada para ajustar',
          bias: 'viés alto',
          variance: 'variância alta',
          sweetLabel: 'sweet spot',
          yLabel: 'ERRO',
          grade: 'grau do polinômio →',
          train: 'erro de treino',
          val: 'erro de validação',
          best: 'mínimo de validação = melhor generalização',
          foot: 'o sweet spot equilibra viés e variância; regularização (L2) empurra o modelo para a esquerda do gráfico.',
          aria: 'Três mini-gráficos de ajuste polinomial sobre os mesmos oito pontos ruidosos. À esquerda, uma reta de grau 1 não acompanha a curva e deixa erro de treino e validação altos: underfitting, viés alto. No centro, uma curva suave de grau 3 acompanha a tendência: sweet spot, em âmbar. À direita, uma curva de grau 7 passa por todos os pontos e oscila entre eles: overfitting, variância alta. Embaixo, um gráfico de erro por complexidade mostra o erro de treino caindo sempre e o erro de validação em U, com o mínimo onde fica o sweet spot'
        }
      : {
          title: 'bias × variance · the fitting dilemma',
          meta: 'UNDERFIT · SWEET SPOT · OVERFIT',
          under: 'UNDERFITTING',
          underSub: 'degree 1 · high bias',
          underC1: 'high training error',
          underC2: 'it did not learn the pattern',
          sweet: 'SWEET SPOT',
          sweetSub: 'degree 3 · generalizes',
          sweetC1: 'follows the pattern without memorizing',
          sweetC2: 'lowest validation error',
          over: 'OVERFITTING',
          overSub: 'degree 7 · high variance',
          overC1: 'training error ≈ 0',
          overC2: 'validation explodes: it memorized noise',
          errorChart: 'ERROR × COMPLEXITY',
          errorRight: 'validation is never used to fit',
          bias: 'high bias',
          variance: 'high variance',
          sweetLabel: 'sweet spot',
          yLabel: 'ERROR',
          grade: 'polynomial degree →',
          train: 'training error',
          val: 'validation error',
          best: 'validation minimum = best generalization',
          foot: 'the sweet spot balances bias and variance; regularization (L2) pushes the model to the left of the chart.',
          aria: 'Three polynomial-fit mini charts over the same eight noisy points. On the left, a degree-1 straight line misses the curve and leaves training and validation errors high: underfitting, high bias. In the center, a smooth degree-3 curve follows the trend: sweet spot, in amber. On the right, a degree-7 curve passes through every point and wiggles between them: overfitting, high variance. Below, an error-by-complexity chart shows training error always falling and validation error forming a U, with its minimum at the sweet spot'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  // mesmos 8 pontos ruidosos nos três painéis
  const U = [0.08, 0.2, 0.32, 0.44, 0.56, 0.68, 0.8, 0.92];
  const V = [0.3, 0.38, 0.34, 0.5, 0.62, 0.58, 0.72, 0.66];

  function powers(x: number, deg: number): number[] {
    const out: number[] = [];
    let p = 1;
    for (let k = 0; k <= deg; k++) {
      out.push(p);
      p *= x;
    }
    return out;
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
    const x = new Array<number>(n).fill(0);
    for (let r = n - 1; r >= 0; r--) {
      let s = b[r];
      for (let c = r + 1; c < n; c++) s -= A[r][c] * x[c];
      x[r] = s / (A[r][r] || 1e-12);
    }
    return x;
  }

  function fit(deg: number): number[] {
    const n = deg + 1;
    const A = Array.from({ length: n }, () => new Array<number>(n).fill(0));
    const b = new Array<number>(n).fill(0);
    for (let i = 0; i < U.length; i++) {
      const p = powers(U[i] - 0.5, deg);
      for (let r = 0; r < n; r++) {
        b[r] += p[r] * V[i];
        for (let c = 0; c < n; c++) A[r][c] += p[r] * p[c];
      }
    }
    for (let r = 0; r < n; r++) A[r][r] += 1e-9;
    return solve(A, b);
  }

  function evalPoly(coeffs: number[], x: number): number {
    let y = 0;
    for (let k = coeffs.length - 1; k >= 0; k--) y = y * x + coeffs[k];
    return y;
  }

  function curvePath(coeffs: number[], bx: number): string {
    const parts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const u = i / 100;
      const v = Math.max(-0.4, Math.min(1.4, evalPoly(coeffs, u - 0.5)));
      parts.push(`${(bx + 28 + u * 202).toFixed(1)} ${(234 - v * 132).toFixed(1)}`);
    }
    return 'M ' + parts.join(' L ');
  }

  const PANELS = [
    {
      bx: 32,
      deg: 1,
      title: T.under,
      sub: T.underSub,
      c1: T.underC1,
      c2: T.underC2,
      hot: false
    },
    {
      bx: 320,
      deg: 3,
      title: T.sweet,
      sub: T.sweetSub,
      c1: T.sweetC1,
      c2: T.sweetC2,
      hot: true
    },
    {
      bx: 608,
      deg: 7,
      title: T.over,
      sub: T.overSub,
      c1: T.overC1,
      c2: T.overC2,
      hot: false
    }
  ].map((panel) => ({ ...panel, path: curvePath(fit(panel.deg), panel.bx) }));
</script>

<svg
  viewBox="0 0 900 600"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    {#each PANELS as panel, index}
      <clipPath id={`bv-clip-${index}`}>
        <rect x={panel.bx + 28} y="102" width="202" height="132" />
      </clipPath>
    {/each}
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  {#each PANELS as panel, index}
    <text x={panel.bx + 130} y="54" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1" fill="currentColor" class={panel.hot ? AMBER : undefined} font-family="monospace">{panel.title}</text>
    <text x={panel.bx + 130} y="70" text-anchor="middle" font-size="7.5" fill="currentColor" class={panel.hot ? AMBER : MUTED} font-family="monospace">{panel.sub}</text>

    <rect x={panel.bx} y="84" width="260" height="170" rx="10" fill="currentColor" fill-opacity={panel.hot ? 0.035 : 0.02} stroke="currentColor" stroke-width={panel.hot ? 1.5 : 1} stroke-opacity={panel.hot ? 0.7 : 0.3} class={panel.hot ? AMBER : undefined} />
    <line x1={panel.bx + 28} y1="234" x2={panel.bx + 230} y2="234" stroke="currentColor" stroke-width="1" opacity="0.25" />
    <line x1={panel.bx + 28} y1="102" x2={panel.bx + 28} y2="234" stroke="currentColor" stroke-width="1" opacity="0.25" />

    {#each [0.25, 0.5, 0.75] as g}
      <line x1={panel.bx + 28 + g * 202} y1="102" x2={panel.bx + 28 + g * 202} y2="234" stroke="currentColor" stroke-width="0.7" opacity="0.07" />
      <line x1={panel.bx + 28} y1={234 - g * 132} x2={panel.bx + 230} y2={234 - g * 132} stroke="currentColor" stroke-width="0.7" opacity="0.07" />
    {/each}

    <path d={panel.path} fill="none" stroke="currentColor" stroke-width={panel.hot ? 2.2 : 1.7} stroke-opacity={panel.hot ? 1 : 0.8} class={panel.hot ? AMBER : undefined} clip-path={`url(#bv-clip-${index})`} />

    {#each U as u, i}
      <circle cx={panel.bx + 28 + u * 202} cy={234 - V[i] * 132} r="3.1" fill="currentColor" opacity={panel.hot ? 0.85 : 0.6} />
    {/each}

    <text x={panel.bx + 130} y="272" text-anchor="middle" font-size="8" fill="currentColor" class={panel.hot ? AMBER : MUTED} font-family="monospace">{panel.c1}</text>
    <text x={panel.bx + 130} y="286" text-anchor="middle" font-size="8" fill="currentColor" class={panel.hot ? AMBER : MUTED} font-family="monospace">{panel.c2}</text>
  {/each}

  <!-- erro × complexidade -->
  <rect x="16" y="306" width="868" height="250" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="328" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.errorChart}</text>
  <text x="868" y="328" text-anchor="end" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.errorRight}</text>

  {#each [360, 392, 424, 456, 488] as gy}
    <line x1="70" y1={gy} x2="840" y2={gy} stroke="currentColor" stroke-width="0.7" opacity="0.08" />
  {/each}

  <text x="130" y="348" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.bias}</text>
  <text x="262" y="348" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.sweetLabel}</text>
  <text x="720" y="348" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.variance}</text>

  <line x1="262" y1="360" x2="262" y2="488" stroke="currentColor" stroke-width="1.1" stroke-dasharray="5 4" class={AMBER} opacity="0.6" />

  <path d="M 70 382 C 150 448, 240 474, 360 482 C 520 490, 700 490, 840 490" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.65" />
  <path d="M 70 368 C 130 410, 180 436, 262 438 C 350 440, 450 424, 560 400 C 680 366, 780 352, 840 348" fill="none" stroke="currentColor" stroke-width="2.2" class={AMBER} />

  <circle cx="262" cy="438" r="4" fill="currentColor" class={AMBER} />
  {#each [1, 3, 5, 7, 9] as grade}
    <text x={70 + (grade - 1) * 96.25} y="508" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{grade}</text>
  {/each}
  <text x="46" y="392" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace" transform="rotate(-90 46 392)">{T.yLabel}</text>

  <line x1="70" y1="532" x2="94" y2="532" stroke="currentColor" stroke-width="1.8" opacity="0.65" />
  <text x="102" y="536" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.train}</text>
  <line x1="240" y1="532" x2="264" y2="532" stroke="currentColor" stroke-width="2.2" class={AMBER} />
  <text x="272" y="536" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.val}</text>
  <circle cx="470" cy="532" r="3.5" fill="currentColor" class={AMBER} />
  <text x="482" y="536" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.best}</text>
  <text x="840" y="528" text-anchor="end" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.grade}</text>

  <text x="32" y="578" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.foot}</text>
</svg>
