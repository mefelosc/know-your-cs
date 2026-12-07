<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'Array contíguo comparado com lista ligada',
          array: 'array · bloco contíguo',
          list: 'lista ligada · nós e ponteiros',
          index: 'índice calculado: base + i × tamanho',
          next: 'cada nó guarda o endereço do próximo',
          access: 'acesso O(1)',
          insert: 'inserir no nó O(1)',
          walk: 'buscar O(n)',
          note: 'âmbar: o gesto que cada estrutura faz bem'
        }
      : {
          title: 'Contiguous array compared with a linked list',
          array: 'array · contiguous block',
          list: 'linked list · nodes and pointers',
          index: 'computed index: base + i × size',
          next: 'each node holds the address of the next',
          access: 'O(1) access',
          insert: 'insert at node O(1)',
          walk: 'search O(n)',
          note: 'amber: the gesture each structure does well'
        };
</script>

<svg
  viewBox="0 0 640 300"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Array contíguo com índices calculados à esquerda e lista ligada com nós e setas à direita'
    : 'Contiguous array with computed indices on the left and a linked list with nodes and arrows on the right'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="avl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <text x="170" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.array}</text>
  <text x="500" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.list}</text>

  <!-- array -->
  {#each [2, 5, 9, 14] as value, i}
    <rect x={30 + i * 70} y="64" width="62" height="54" rx="8" fill="none" stroke="currentColor" stroke-width="2" class={i === 2 ? 'text-amber-600 dark:text-amber-400' : ''} />
    <text x={61 + i * 70} y="96" text-anchor="middle" font-size="18" fill="currentColor" font-family="monospace">{value}</text>
    <text x={61 + i * 70} y="136" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">i={i}</text>
  {/each}
  <text x="170" y="172" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">{T.index}</text>
  <text x="170" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">{T.access}</text>

  <!-- linked list -->
  {#each ['a', 'b', 'c'] as label, i}
    <rect x={360 + i * 88} y="66" width="62" height="50" rx="8" fill="none" stroke="currentColor" stroke-width="2" class={i === 0 ? 'text-amber-600 dark:text-amber-400' : ''} />
    <text x={391 + i * 88} y="88" text-anchor="middle" font-size="15" fill="currentColor" font-family="monospace">{label}</text>
    <text x={391 + i * 88} y="105" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">next</text>
    {#if i < 2}
      <line x1={424 + i * 88} y1="91" x2={444 + i * 88} y2="91" stroke="currentColor" stroke-width="2" marker-end="url(#avl-arrow)" />
    {/if}
  {/each}
  <line x1="556" y1="91" x2="600" y2="91" stroke="currentColor" stroke-width="2" marker-end="url(#avl-arrow)" />
  <text x="608" y="95" font-size="13" fill="currentColor" font-family="monospace">∅</text>

  <text x="492" y="172" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">{T.next}</text>
  <text x="492" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">{T.insert}</text>
  <text x="492" y="220" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.walk}</text>

  <line x1="320" y1="40" x2="320" y2="240" stroke="currentColor" stroke-width="1" opacity="0.18" />
  <text x="320" y="278" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
