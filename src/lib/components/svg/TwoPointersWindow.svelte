<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          pointers: 'dois ponteiros',
          window: 'janela deslizante',
          pair: 'par atual',
          sum: 'soma da janela',
          note: 'i e j caminham um para o outro; L e R só avançam — cada elemento entra e sai da janela no máximo uma vez.'
        }
      : {
          pointers: 'two pointers',
          window: 'sliding window',
          pair: 'current pair',
          sum: 'window sum',
          note: 'i and j walk toward each other; L and R only move forward — each element enters and leaves the window at most once.'
        };

  const VALUES = [2, 4, 7, 11, 15, 18, 22, 27, 31];
  const I = 1;
  const J = 7;
  const L = 2;
  const R = 5;

  const X = (i: number) => 40 + i * 68;
  const CX = (i: number) => X(i) + 28;
  const WINDOW = VALUES.slice(L, R + 1);
  const SUM = WINDOW.reduce((acc, v) => acc + v, 0);
  const PAIR = VALUES[I] + VALUES[J];
</script>

<svg
  viewBox="0 0 680 380"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Array ordenado com os ponteiros i e j convergindo e, abaixo, uma janela deslizante de L a R com a soma destacada'
    : 'Sorted array with pointers i and j converging and, below, a sliding window from L to R with its sum highlighted'}
>
  <title>{T.pointers} · {T.window}</title>

  <!-- faixa ativa entre i e j -->
  <text x="40" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.pointers.toUpperCase()}</text>
  <text x="640" y="28" text-anchor="end" font-size="10" fill="currentColor" opacity="0.45" font-family="monospace">O(n)</text>

  <rect x={X(I) - 8} y="58" width={X(J) - X(I) + 72} height="60" rx="14" fill="currentColor" opacity="0.04" />
  <rect x={X(I) - 8} y="58" width={X(J) - X(I) + 72} height="60" rx="14" fill="none" stroke="currentColor" stroke-width="1" opacity="0.14" />

  <!-- ponteiros convergentes -->
  <text x={CX(I)} y="50" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">i →</text>
  <text x={CX(J)} y="50" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">← j</text>

  <!-- array ordenado -->
  {#each VALUES as v, i}
    {@const inRange = i >= I && i <= J}
    <rect
      x={X(i)}
      y="64"
      width="56"
      height="48"
      rx="10"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      opacity={inRange ? 1 : 0.3}
    />
    <text
      x={CX(i)}
      y="95"
      text-anchor="middle"
      font-size="16"
      fill="currentColor"
      opacity={inRange ? 0.95 : 0.3}
      font-family="monospace"
    >{v}</text>
  {/each}

  <text x="340" y="142" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">
    {T.pair}: {VALUES[I]} + {VALUES[J]} = {PAIR}
  </text>

  <line x1="40" y1="166" x2="640" y2="166" stroke="currentColor" stroke-width="1" opacity="0.15" stroke-dasharray="3 5" />

  <!-- janela deslizante -->
  <text x="40" y="196" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.window.toUpperCase()}</text>
  <text x="640" y="196" text-anchor="end" font-size="10" fill="currentColor" opacity="0.45" font-family="monospace">O(n)</text>

  <rect
    x={X(L) - 8}
    y="198"
    width={X(R) - X(L) + 72}
    height="60"
    rx="14"
    fill="currentColor"
    class="text-amber-600 dark:text-amber-400"
    opacity="0.08"
  />

  {#each VALUES as v, i}
    {@const inWindow = i >= L && i <= R}
    <rect
      x={X(i)}
      y="204"
      width="56"
      height="48"
      rx="10"
      fill="none"
      stroke="currentColor"
      stroke-width={inWindow ? 2 : 1.4}
      class={inWindow ? 'text-amber-600 dark:text-amber-400' : ''}
      opacity={inWindow ? 1 : 0.35}
    />
    <text
      x={CX(i)}
      y="235"
      text-anchor="middle"
      font-size="16"
      fill="currentColor"
      class={inWindow ? 'text-amber-700 dark:text-amber-300' : ''}
      opacity={inWindow ? 1 : 0.35}
      font-family="monospace"
    >{v}</text>
  {/each}

  <!-- colchetes L e R -->
  <path
    d="M {X(L)} 268 L {X(L)} 282 L {X(R) + 56} 282 L {X(R) + 56} 268"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    class="text-amber-600 dark:text-amber-400"
  />
  <text x={X(L)} y="302" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">L</text>
  <text x={X(R) + 56} y="302" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">R</text>

  <text x="340" y="334" text-anchor="middle" font-size="11" fill="currentColor" font-family="monospace">
    {T.sum}: {WINDOW.join(' + ')} = <tspan class="text-amber-600 dark:text-amber-400" font-weight="700">{SUM}</tspan>
  </text>

  <text x="340" y="364" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
