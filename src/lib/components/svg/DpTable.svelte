<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
</script>

<svg viewBox="0 0 600 200" class="w-full h-auto" role="presentation" data-locale={locale}>
  <title>{locale === 'pt' ? 'Tabela de programação dinâmica da mochila' : 'Knapsack dynamic programming table'}</title>
  {#each [0, 1, 2, 3] as r}
    {#each [0, 1, 2, 3, 4, 5] as c}
      {@const x = 60 + c * 80}
      {@const y = 20 + r * 44}
      {@const done = r === 0 || c / 6 <= r / 3}
      <rect x={x} y={y} width="68" height="34" rx="8" fill={done ? 'currentColor' : 'none'} opacity={done ? 0.8 : 1} stroke="currentColor" stroke-width="2" />
    {/each}
  {/each}
  <text x="60" y="192" font-size="15" fill="currentColor" opacity="0.7">{locale === 'pt' ? 'linhas = itens · colunas = capacidade · cada célula reaproveita' : 'rows = items · columns = capacity · each cell reuses prior work'}</text>
</svg>
