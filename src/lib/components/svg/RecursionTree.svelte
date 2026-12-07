<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const LEVEL2: [number, string][] = [[39, 'T(n/4)'], [191, 'T(n/4)'], [343, 'T(n/4)'], [495, 'T(n/4)']];

  const T =
    locale === 'pt'
      ? {
          levels: 'log₂ n níveis',
          cost: 'custo por nível',
          leaves: 'folhas: custo c cada',
          total: 'cn por nível × log₂ n níveis = O(n log n)',
          title: 'Árvore de recorrência do merge sort'
        }
      : {
          levels: 'log₂ n levels',
          cost: 'cost per level',
          leaves: 'leaves: cost c each',
          total: 'cn per level × log₂ n levels = O(n log n)',
          title: 'Merge sort recursion tree'
        };
</script>

<svg
  viewBox="0 0 640 340"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Árvore de recorrência do merge sort: T de n se divide em dois T de n sobre 2, com custo cn por nível e log base 2 de n níveis'
    : 'Merge sort recursion tree: T of n splits into two T of n over 2, with cost cn per level across log base 2 of n levels'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="tree-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <!-- conexões -->
  <line x1="320" y1="80" x2="165" y2="112" stroke="currentColor" stroke-width="1.5" opacity="0.55" />
  <line x1="320" y1="80" x2="475" y2="112" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" />
  <line x1="165" y1="142" x2="89" y2="176" stroke="currentColor" stroke-width="1.5" opacity="0.55" />
  <line x1="165" y1="142" x2="241" y2="176" stroke="currentColor" stroke-width="1.5" opacity="0.55" />
  <line x1="475" y1="142" x2="393" y2="176" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" />
  <line x1="475" y1="142" x2="545" y2="176" stroke="currentColor" stroke-width="1.5" opacity="0.55" />

  {#each [89, 241, 393, 545] as cx}
    <line x1={cx} y1="202" x2={cx - 38} y2="246" stroke="currentColor" stroke-width="1.2" opacity="0.45" />
    <line x1={cx} y1="202" x2={cx + 38} y2="246" stroke="currentColor" stroke-width="1.2" opacity="0.45" />
  {/each}

  <!-- nó raiz -->
  <rect x="260" y="48" width="120" height="32" rx="9" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="320" y="69" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" font-family="monospace">T(n)</text>

  <!-- nível 1 -->
  <rect x="105" y="112" width="120" height="30" rx="8" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="165" y="132" text-anchor="middle" font-size="12" fill="currentColor" font-family="monospace">T(n/2)</text>
  <rect x="415" y="112" width="120" height="30" rx="8" fill="none" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" />
  <text x="475" y="132" text-anchor="middle" font-size="12" fill="currentColor" font-family="monospace">T(n/2)</text>

  <!-- nível 2 -->
  {#each LEVEL2 as [x, label]}
    <rect x={x} y="176" width="100" height="26" rx="8" fill="none" stroke="currentColor" stroke-width="1.4" opacity={x === 343 ? 1 : 0.75} class={x === 343 ? 'text-amber-600 dark:text-amber-400' : ''} />
    <text x={x + 50} y="194" text-anchor="middle" font-size="11" fill="currentColor" font-family="monospace">{label}</text>
  {/each}

  <!-- folhas -->
  {#each [24, 100, 176, 252, 328, 404, 480, 556] as x}
    <rect x={x} y="246" width="54" height="24" rx="6" fill="none" stroke="currentColor" stroke-width="1" opacity="0.55" />
    <text x={x + 27} y="263" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8" font-family="monospace">T(1)</text>
  {/each}

  <!-- custos por nível -->
  <text x="632" y="68" text-anchor="end" font-size="11" fill="currentColor" font-family="monospace">cn</text>
  <text x="632" y="132" text-anchor="end" font-size="11" fill="currentColor" font-family="monospace">cn</text>
  <text x="632" y="195" text-anchor="end" font-size="11" fill="currentColor" font-family="monospace">cn</text>
  <text x="632" y="263" text-anchor="end" font-size="10" fill="currentColor" opacity="0.7" font-family="monospace">c</text>

  <!-- chave dos níveis -->
  <line x1="26" y1="52" x2="26" y2="270" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-start="url(#tree-arrow)" marker-end="url(#tree-arrow)" />
  <text x="18" y="161" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7" font-family="monospace" transform="rotate(-90 18 161)">{T.levels}</text>

  <text x="320" y="300" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.65" font-family="monospace">{T.cost} = cn · {T.leaves}</text>
  <text x="320" y="324" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.total}</text>
</svg>
