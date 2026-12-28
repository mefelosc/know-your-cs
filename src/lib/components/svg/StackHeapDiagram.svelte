<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
</script>

<svg viewBox="0 0 600 240" class="w-full h-auto" role="presentation" data-locale={locale}>
  <title>{locale === 'pt' ? 'Diagrama pilha e heap' : 'Stack and heap diagram'}</title>
  <!-- pilha cresce para baixo -->
  <text x="140" y="24" text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">{locale === 'pt' ? 'pilha ↓' : 'stack ↓'}</text>
  {#each ['main()', 'foo()', 'bar()'] as f, i}
    {@const y = 36 + i * 44}
    <rect x="40" y={y} width="200" height="36" rx="9" fill="none" stroke="currentColor" stroke-width="2" />
    <text x="140" y={y + 24} text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">{f}</text>
  {/each}
  <!-- heap cresce para cima -->
  <text x="460" y="216" text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">↑ heap</text>
  {#each [0, 1, 2, 3] as b}
    {@const y = 168 - b * 40}
    <rect x="360" y={y} width="200" height="32" rx="9" fill="currentColor" opacity={0.75 - b * 0.15} />
  {/each}
  <text x="300" y="120" text-anchor="middle" font-size="15" fill="currentColor" opacity="0.7">{locale === 'pt' ? '↔ livres no meio' : '↔ free in the middle'}</text>
</svg>
