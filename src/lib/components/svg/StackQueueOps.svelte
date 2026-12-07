<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'Pilha, fila e deque com as pontas ativas',
          stack: 'pilha · LIFO',
          queue: 'fila · FIFO',
          deque: 'deque · duas pontas',
          top: 'topo',
          push: 'empilha',
          pop: 'desempilha',
          back: 'entra',
          front: 'sai',
          both: 'entra e sai',
          note: 'âmbar: a ponta que a operação usa'
        }
      : {
          title: 'Stack, queue and deque with their active ends',
          stack: 'stack · LIFO',
          queue: 'queue · FIFO',
          deque: 'deque · two ends',
          top: 'top',
          push: 'push',
          pop: 'pop',
          back: 'enqueue',
          front: 'dequeue',
          both: 'both ends',
          note: 'amber: the end the operation uses'
        };
</script>

<svg
  viewBox="0 0 640 320"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Pilha com topo ativo, fila com entrada atrás e saída na frente, e deque com as duas pontas ativas'
    : 'Stack with an active top, queue with entry at the back and exit at the front, and deque with both ends active'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="sqo-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <!-- stack -->
  <text x="110" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.stack}</text>
  {#each ['c', 'b', 'a'] as value, i}
    <rect x="50" y={52 + i * 44} width="120" height="38" rx="7" fill="none" stroke="currentColor" stroke-width={i === 0 ? 2.4 : 1.8} class={i === 0 ? 'text-amber-600 dark:text-amber-400' : ''} />
    <text x="110" y={76 + i * 44} text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">{value}</text>
  {/each}
  <line x1="110" y1="44" x2="110" y2="34" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#sqo-arrow)" />
  <text x="110" y="30" text-anchor="middle" font-size="9" fill="currentColor" font-family="monospace">{T.top}</text>
  <text x="192" y="66" font-size="9" fill="currentColor" opacity="0.7" font-family="monospace">{T.push} →</text>
  <text x="192" y="82" font-size="9" fill="currentColor" opacity="0.7" font-family="monospace">← {T.pop}</text>

  <!-- queue -->
  <text x="460" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.queue}</text>
  {#each ['a', 'b', 'c'] as value, i}
    <rect x={350 + i * 70} y="52" width="60" height="44" rx="7" fill="none" stroke="currentColor" stroke-width={i === 0 || i === 2 ? 2.4 : 1.8} class={i === 0 || i === 2 ? 'text-amber-600 dark:text-amber-400' : ''} />
    <text x={380 + i * 70} y="80" text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">{value}</text>
  {/each}
  <line x1="344" y1="74" x2="330" y2="74" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#sqo-arrow)" />
  <text x="306" y="78" text-anchor="middle" font-size="9" fill="currentColor" font-family="monospace">{T.front}</text>
  <line x1="562" y1="74" x2="576" y2="74" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#sqo-arrow)" />
  <text x="600" y="78" text-anchor="middle" font-size="9" fill="currentColor" font-family="monospace">{T.back}</text>

  <!-- deque -->
  <text x="320" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.deque}</text>
  {#each ['x', 'y', 'z'] as value, i}
    <rect x={210 + i * 70} y="216" width="60" height="44" rx="7" fill="none" stroke="currentColor" stroke-width={i === 0 || i === 2 ? 2.4 : 1.8} class={i === 0 || i === 2 ? 'text-amber-600 dark:text-amber-400' : ''} />
    <text x={240 + i * 70} y="244" text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">{value}</text>
  {/each}
  <line x1="204" y1="238" x2="190" y2="238" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#sqo-arrow)" />
  <line x1="424" y1="238" x2="438" y2="238" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#sqo-arrow)" />
  <text x="174" y="242" text-anchor="middle" font-size="9" fill="currentColor" font-family="monospace">{T.both}</text>
  <text x="456" y="242" text-anchor="middle" font-size="9" fill="currentColor" font-family="monospace">{T.both}</text>

  <text x="320" y="302" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
