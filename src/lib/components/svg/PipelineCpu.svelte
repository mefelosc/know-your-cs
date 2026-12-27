<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
</script>

<svg viewBox="0 0 600 220" class="w-full h-auto" role="presentation" data-locale={locale}>
  <title>{locale === 'pt' ? 'Pipeline de CPU com 5 estágios' : '5-stage CPU pipeline'}</title>
  <defs>
    <marker id="pl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>
  {#each ['IF', 'ID', 'EX', 'MEM', 'WB'] as stage, i}
    {@const x = 20 + i * 114}
    <rect x={x} y="40" width="100" height="64" rx="12" fill="none" stroke="currentColor" stroke-width="2" />
    <text x={x + 50} y="78" text-anchor="middle" font-size="22" fill="currentColor" font-family="monospace">{stage}</text>
    {#if i < 4}
      <line x1={x + 100} y1="72" x2={x + 114} y2="72" stroke="currentColor" stroke-width="2" marker-end="url(#pl-arrow)" />
    {/if}
  {/each}
  <!-- clock -->
  {#each [0, 1, 2, 3, 4, 5, 6] as t}
    {@const x = 40 + t * 80}
    <line x1={x} y1="150" x2={x} y2="168" stroke="currentColor" stroke-width="2" />
    <text x={x} y="188" text-anchor="middle" font-size="14" fill="currentColor" font-family="monospace">t{t + 1}</text>
  {/each}
  <text x="300" y="212" text-anchor="middle" font-size="15" fill="currentColor" opacity="0.7">{locale === 'pt' ? '5 instruções em voo ao mesmo tempo' : '5 instructions in flight at once'}</text>
</svg>
