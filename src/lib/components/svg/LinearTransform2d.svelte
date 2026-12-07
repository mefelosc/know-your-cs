<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          before: 'antes',
          after: 'depois',
          apply: 'aplicar M',
          note: 'o quadrado vira paralelogramo; a área cresce pelo determinante, det(M) = 2',
          title: 'Transformação linear de uma matriz 2×2 no plano'
        }
      : {
          before: 'before',
          after: 'after',
          apply: 'apply M',
          note: 'the square becomes a parallelogram; area grows by the determinant, det(M) = 2',
          title: 'Linear transformation of a 2×2 matrix on the plane'
        };

  const GRID = [0, 1, 2, 3, 4];
  const S = 28;
</script>

<svg
  viewBox="0 0 640 320"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Grade cartesiana antes e depois da matriz dois por dois que leva o vetor i a dois zero e o vetor j a um um'
    : 'Cartesian grid before and after the two-by-two matrix mapping vector i to two zero and vector j to one one'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="lin-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <text x="320" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">M = [[2, 1], [0, 1]]</text>

  <!-- grade antes -->
  {#each GRID as k}
    <line x1={170 + k * S} y1="250" x2={170 + k * S} y2={250 - 4 * S} stroke="currentColor" stroke-width="1" opacity="0.14" />
    <line x1="170" y1={250 - k * S} x2={170 + 4 * S} y2={250 - k * S} stroke="currentColor" stroke-width="1" opacity="0.14" />
  {/each}
  <line x1="150" y1="250" x2="292" y2="250" stroke="currentColor" stroke-width="1.6" opacity="0.75" marker-end="url(#lin-arrow)" />
  <line x1="170" y1="270" x2="170" y2="128" stroke="currentColor" stroke-width="1.6" opacity="0.75" marker-end="url(#lin-arrow)" />

  <!-- quadrado unitário antes -->
  <path d="M 170 250 L 198 250 L 198 222 L 170 222 Z" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.35" />
  <!-- vetores base antes -->
  <line x1="170" y1="250" x2="198" y2="250" stroke="currentColor" stroke-width="2.4" class="text-amber-600 dark:text-amber-400" marker-end="url(#lin-arrow)" />
  <line x1="170" y1="250" x2="170" y2="222" stroke="currentColor" stroke-width="2.4" marker-end="url(#lin-arrow)" />
  <text x="200" y="266" font-size="11" fill="currentColor" font-family="monospace">î</text>
  <text x="152" y="220" font-size="11" fill="currentColor" font-family="monospace">ĵ</text>

  <!-- grade depois -->
  {#each GRID as k}
    <line x1={480 + k * S} y1="250" x2={480 + k * S} y2={250 - 4 * S} stroke="currentColor" stroke-width="1" opacity="0.14" />
    <line x1="480" y1={250 - k * S} x2={480 + 4 * S} y2={250 - k * S} stroke="currentColor" stroke-width="1" opacity="0.14" />
  {/each}
  <line x1="460" y1="250" x2="612" y2="250" stroke="currentColor" stroke-width="1.6" opacity="0.75" marker-end="url(#lin-arrow)" />
  <line x1="480" y1="270" x2="480" y2="128" stroke="currentColor" stroke-width="1.6" opacity="0.75" marker-end="url(#lin-arrow)" />

  <!-- paralelogramo depois -->
  <path d="M 480 250 L 536 250 L 564 222 L 508 222 Z" fill="currentColor" opacity="0.08" stroke="currentColor" stroke-width="1.6" class="text-amber-600 dark:text-amber-400" />
  <!-- vetores transformados -->
  <line x1="480" y1="250" x2="536" y2="250" stroke="currentColor" stroke-width="2.4" class="text-amber-600 dark:text-amber-400" marker-end="url(#lin-arrow)" />
  <line x1="480" y1="250" x2="508" y2="222" stroke="currentColor" stroke-width="2.4" marker-end="url(#lin-arrow)" />
  <text x="540" y="266" font-size="11" fill="currentColor" font-family="monospace">M·î</text>
  <text x="510" y="216" font-size="11" fill="currentColor" font-family="monospace">M·ĵ</text>

  <!-- passagem entre os painéis -->
  <line x1="310" y1="190" x2="446" y2="190" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 4" marker-end="url(#lin-arrow)" class="text-amber-600 dark:text-amber-400" />
  <text x="378" y="182" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8" font-family="monospace">{T.apply}</text>

  <text x="226" y="296" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.before}</text>
  <text x="536" y="296" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.after}</text>

  <text x="320" y="316" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65" font-family="monospace">{T.note}</text>
</svg>
