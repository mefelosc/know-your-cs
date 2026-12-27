<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
</script>

<svg viewBox="0 0 600 220" class="w-full h-auto" role="presentation" data-locale={locale}>
  <title>{locale === 'pt' ? 'Busca binária destacando o intervalo [lo, hi]' : 'Binary search highlighting the [lo, hi] range'}</title>
  {#each [2, 5, 9, 14, 21, 33, 55, 89] as v, i}
    {@const x = 30 + i * 68}
    {@const isMid = i === 3}
    <rect x={x} y="60" width="56" height="56" rx="10" fill="none" stroke="currentColor" stroke-width="2" class={isMid ? 'fill-stone-900 dark:fill-stone-100' : ''} opacity={isMid ? 0.9 : 1} />
    <text x={x + 28} y="95" text-anchor="middle" font-size="19" fill="currentColor" class={isMid ? 'fill-stone-100 dark:fill-stone-950' : ''} font-family="monospace">{v}</text>
  {/each}
  <!-- colchetes lo/hi -->
  <path d="M 166 130 L 166 148 L 250 148" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="150" y="168" text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">lo</text>
  <path d="M 370 130 L 370 148 L 286 148" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="386" y="168" text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">hi</text>
  <text x="268" y="168" text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">mid=14 ✓</text>
  <text x="300" y="205" text-anchor="middle" font-size="15" fill="currentColor" opacity="0.7">{locale === 'pt' ? 'metade descartada a cada passo: O(log n)' : 'half discarded at each step: O(log n)'}</text>
</svg>
