<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'Tabela hash com encadeamento e uma colisão',
          hash: 'hash(chave) % 5',
          bucket: 'gaveta',
          chain: 'corrente do slot 2',
          collision: 'colisão: duas chaves no mesmo slot',
          note: 'âmbar: a corrente que resolve a colisão'
        }
      : {
          title: 'Hash table with chaining and one collision',
          hash: 'hash(key) % 5',
          bucket: 'bucket',
          chain: 'chain of slot 2',
          collision: 'collision: two keys in the same slot',
          note: 'amber: the chain that resolves the collision'
        };
</script>

<svg
  viewBox="0 0 640 320"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Tabela hash com cinco gavetas, a chave ana no slot 0 e as chaves bia e caio colidindo no slot 2 em corrente'
    : 'Hash table with five buckets, key ana in slot 0 and keys bia and caio colliding in slot 2 on a chain'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="htc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <text x="320" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.hash}</text>

  {#each ['ana', 'bia', 'caio', 'duda', 'edu'] as value, i}
    <text x="64" y={72 + i * 46} text-anchor="end" font-size="12" fill="currentColor" font-family="monospace">{value}</text>
    <line x1="76" y1={67 + i * 46} x2="116" y2={67 + i * 46} stroke="currentColor" stroke-width="1.6" marker-end="url(#htc-arrow)" opacity="0.75" />
  {/each}

  {#each [0, 1, 2, 3, 4] as slot, i}
    <rect x="128" y={46 + i * 46} width="120" height="42" rx="7" fill="none" stroke="currentColor" stroke-width={slot === 2 ? 2.4 : 1.6} class={slot === 2 ? 'text-amber-600 dark:text-amber-400' : ''} />
    <text x="140" y={72 + i * 46} font-size="10" fill="currentColor" opacity="0.65" font-family="monospace">{slot}</text>
    {#if slot === 0}
      <text x="188" y={72 + i * 46} text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">ana</text>
    {:else if slot === 2}
      <text x="188" y={72 + i * 46} text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">bia</text>
    {:else if slot === 3}
      <text x="188" y={72 + i * 46} text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">duda</text>
    {/if}
  {/each}

  <!-- chain from slot 2 -->
  <line x1="248" y1="137" x2="288" y2="137" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#htc-arrow)" />
  <rect x="294" y="114" width="94" height="42" rx="7" fill="none" stroke="currentColor" stroke-width="2.2" class="text-amber-600 dark:text-amber-400" />
  <text x="341" y="140" text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">caio</text>
  <line x1="388" y1="137" x2="420" y2="137" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#htc-arrow)" />
  <text x="432" y="141" font-size="13" fill="currentColor" font-family="monospace">∅</text>

  <text x="360" y="190" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">{T.chain}</text>
  <text x="360" y="210" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65" font-family="monospace">{T.collision}</text>
  <text x="320" y="286" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
