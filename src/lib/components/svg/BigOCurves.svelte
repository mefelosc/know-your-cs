<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? { x: 'tamanho da entrada n', y: 'operações', note: 'cada curva é uma promessa de crescimento; a constante só decide a corrida curta' }
      : { x: 'input size n', y: 'operations', note: 'each curve is a growth promise; the constant only decides the short race' };

  // eixo: x = 56 + 52n, y = 300 - 3.5v (n de 0 a 9; v até 81)
  const X = (n: number) => 56 + n * 52;
  const Y = (v: number) => 300 - v * 3.5;
  const line = (n1: number, v1: number, n2: number, v2: number) => `M ${X(n1)} ${Y(v1)} L ${X(n2)} ${Y(v2)}`;
  const poly = (pts: [number, number][]) => pts.map(([n, v], i) => `${i === 0 ? 'M' : 'L'} ${X(n)} ${Y(v)}`).join(' ');

  const logPts: [number, number][] = [[1, 0], [2, 1], [4, 2], [8, 3]];
  const nlognPts: [number, number][] = [[1, 0], [2, 2], [4, 8], [8, 24], [9, 28.5]];
  const squarePts: [number, number][] = [
    [0, 0], [1, 1], [2, 4], [3, 9], [4, 16], [5, 25], [6, 36], [7, 49], [8, 64], [9, 81]
  ];
  const expPts: [number, number][] = [[0, 1], [1, 2], [2, 4], [3, 8], [4, 16], [5, 32], [6, 64]];

  const LEGEND = [
    { label: 'O(1)', cls: 'opacity-70', dash: '' },
    { label: 'O(log n)', cls: 'opacity-70', dash: '4 4' },
    { label: 'O(n)', cls: 'opacity-90', dash: '' },
    { label: 'O(n log n)', cls: 'opacity-90', dash: '7 4' },
    { label: 'O(n²)', cls: 'text-amber-600 dark:text-amber-400', dash: '' },
    { label: 'O(2ⁿ)', cls: 'opacity-80', dash: '3 4' }
  ];
</script>

<svg
  viewBox="0 0 640 340"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Gráfico comparando as curvas de complexidade O(1), O(log n), O(n), O(n log n), O(n ao quadrado) e O(2 elevado a n)'
    : 'Chart comparing the complexity curves O(1), O(log n), O(n), O(n log n), O(n squared), and O(2 to the n)'}
>
  <title>{locale === 'pt' ? 'Curvas de crescimento das classes de complexidade' : 'Growth curves of the complexity classes'}</title>
  <defs>
    <marker id="bigo-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <!-- grade -->
  {#each [0, 16, 32, 48, 64] as v}
    <line x1="56" y1={Y(v)} x2="524" y2={Y(v)} stroke="currentColor" stroke-width="1" opacity="0.12" />
    <text x="50" y={Y(v) + 4} text-anchor="end" font-size="10" fill="currentColor" opacity="0.55" font-family="monospace">{v}</text>
  {/each}
  {#each [0, 2, 4, 6, 8] as n}
    <line x1={X(n)} y1="300" x2={X(n)} y2={Y(81) - 12} stroke="currentColor" stroke-width="1" opacity="0.1" />
    <text x={X(n)} y="316" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.55" font-family="monospace">{n}</text>
  {/each}

  <!-- eixos -->
  <line x1="56" y1="300" x2="530" y2="300" stroke="currentColor" stroke-width="1.8" marker-end="url(#bigo-arrow)" />
  <line x1="56" y1="300" x2="56" y2="42" stroke="currentColor" stroke-width="1.8" marker-end="url(#bigo-arrow)" />
  <text x="536" y="304" font-size="11" fill="currentColor" opacity="0.7" font-family="monospace">n</text>
  <text x="16" y="170" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.7" font-family="monospace" transform="rotate(-90 16 170)">{T.y}</text>

  <!-- O(1) -->
  <path d={line(0, 1, 9, 1)} fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.7" />
  <!-- O(log n) -->
  <path d={poly(logPts)} fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.7" />
  <!-- O(n) -->
  <path d={line(0, 0, 9, 9)} fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.9" />
  <!-- O(n log n) -->
  <path d={poly(nlognPts)} fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="7 4" opacity="0.9" />
  <!-- O(n²), destaque âmbar -->
  <path d={poly(squarePts)} fill="none" stroke="currentColor" stroke-width="2.2" class="text-amber-600 dark:text-amber-400" />
  <!-- O(2ⁿ) -->
  <path d={poly(expPts)} fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 4" opacity="0.8" />
  <line x1={X(6)} y1={Y(64)} x2={X(7)} y2="22" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 4" opacity="0.55" marker-end="url(#bigo-arrow)" />
  <text x={X(7) + 6} y="20" font-size="11" fill="currentColor" font-family="monospace">2ⁿ</text>

  <!-- legenda -->
  {#each LEGEND as item, i}
    <line x1="548" y1={68 + i * 30} x2="578" y2={68 + i * 30} stroke="currentColor" stroke-width="2.2" stroke-dasharray={item.dash} class={item.cls} />
    <text x="586" y={72 + i * 30} font-size="10" fill="currentColor" opacity="0.8" font-family="monospace">{item.label}</text>
  {/each}

  <text x="320" y="334" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
