<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'planos de join · como o otimizador decide',
          nl: '1 · Nested Loop Join',
          nlBadge: 'O(N · M)',
          outer: 'A · outer',
          inner: 'B · inner',
          nlLine1: 'para cada linha de A,',
          nlLine2: 'varre B inteira',
          nlComparisons: '12 comparações',
          nlNote: 'sem índice, o custo cresce com o produto dos tamanhos',
          hj: '2 · Hash Join',
          hjBadge: 'O(N + M)',
          build: 'BUILD · menor tabela',
          buildShort: 'build',
          probe: 'PROBE',
          buildNote: 'build na menor entrada',
          probeNote: 'probe O(1) por linha',
          collision: 'colisões viram lista no bucket',
          memory: 'memória extra O(M)',
          mj: '3 · Merge Join',
          mjBadge: 'O(N + M) · após ordenar',
          sortedA: 'A ordenado',
          sortedB: 'B ordenado',
          advance: 'ambos ordenados: avança o menor',
          match: 'match: avança os dois lados',
          sortCost: 'ordenar custa N log N + M log M',
          already: 'se já houver índice ordenado, é uma passada só',
          mjNote: 'merge só compensa com entradas ordenadas ou índice',
          aria: 'Comparação de três planos de join em três painéis. No primeiro, Nested Loop: para cada uma das 3 linhas de A, uma varredura completa das 4 linhas de B, total de 12 comparações, custo O de N vezes M. No segundo, Hash Join: as 4 linhas da tabela menor B constroem uma tabela hash com baldes h0 a h3, uma colisão em h2 é resolvida por lista, e a linha 6 de A sonda o balde em tempo constante, custo O de N mais M. No terceiro, Merge Join: as listas ordenadas A com 1, 3, 5, 7 e B com 2, 3, 6, 7 avançam em paralelo com ponteiros i e j, destacando o match no 3, após custo de ordenação N log N mais M log M.'
        }
      : {
          title: 'join plans · how the optimizer decides',
          nl: '1 · Nested Loop Join',
          nlBadge: 'O(N · M)',
          outer: 'A · outer',
          inner: 'B · inner',
          nlLine1: 'for each row of A,',
          nlLine2: 'scan all of B',
          nlComparisons: '12 comparisons',
          nlNote: 'without an index, cost grows with the product of sizes',
          hj: '2 · Hash Join',
          hjBadge: 'O(N + M)',
          build: 'BUILD · smaller table',
          buildShort: 'build',
          probe: 'PROBE',
          buildNote: 'build on the smaller input',
          probeNote: 'O(1) probe per row',
          collision: 'collisions become a list in the bucket',
          memory: 'extra memory O(M)',
          mj: '3 · Merge Join',
          mjBadge: 'O(N + M) · after sorting',
          sortedA: 'A sorted',
          sortedB: 'B sorted',
          advance: 'both sorted: advance the smaller',
          match: 'match: advance both sides',
          sortCost: 'sorting costs N log N + M log M',
          already: 'with a sorted index, it is a single pass',
          mjNote: 'merge only pays off with sorted inputs or an index',
          aria: 'Comparison of three join plans in three panels. In the first, Nested Loop: for each of the 3 rows of A, a full scan of the 4 rows of B, 12 comparisons in total, cost O of N times M. In the second, Hash Join: the 4 rows of the smaller table B build a hash table with buckets h0 to h3, a collision in h2 is handled by a list, and row 6 of A probes the bucket in constant time, cost O of N plus M. In the third, Merge Join: the sorted lists A with 1, 3, 5, 7 and B with 2, 3, 6, 7 advance in parallel with pointers i and j, highlighting the match at 3, after a sorting cost of N log N plus M log M.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
  const A_VALUES = [1, 2, 3];
  const B_VALUES = [3, 6, 10, 14];
  const HASH_ROWS = [
    { key: 'h0', values: '—' },
    { key: 'h1', values: '—' },
    { key: 'h2', values: '6, 10, 14', hot: true },
    { key: 'h3', values: '3' }
  ];
  const PROBE_A = [3, 6, 9];
  const MERGE_A = [1, 3, 5, 7];
  const MERGE_B = [2, 3, 6, 7];
</script>

<svg
  viewBox="0 0 900 570"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="qpj-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="qpj-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <!-- 1 · nested loop -->
  <rect x="20" y="44" width="860" height="166" rx="10" fill="currentColor" opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.2" />
  <text x="40" y="68" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.nl}</text>
  <text x="860" y="68" text-anchor="end" font-size="10" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.nlBadge}</text>

  <text x="44" y="92" font-size="7" letter-spacing="0.8" fill="currentColor" class={MUTED} font-family="monospace">{T.outer}</text>
  {#each A_VALUES as value, i}
    {@const hot = i === 1}
    <rect
      x="44"
      y={100 + i * 24}
      width="110"
      height="20"
      rx="3"
      fill="currentColor"
      class={hot ? AMBER : undefined}
      fill-opacity={hot ? 0.14 : 0.04}
      stroke="currentColor"
      stroke-width={hot ? 1.3 : 0.8}
      stroke-opacity={hot ? 1 : 0.35}
    />
    <text x={hot ? 154 : 50} y={114 + i * 24} text-anchor={hot ? 'end' : 'start'} font-size="8" font-weight="700" fill="currentColor" class={hot ? AMBER : undefined} opacity={hot ? 1 : 0.6} font-family="monospace">{value}</text>
  {/each}

  <text x="300" y="92" font-size="7" letter-spacing="0.8" fill="currentColor" class={MUTED} font-family="monospace">{T.inner}</text>
  {#each B_VALUES as value, i}
    <rect x="300" y={96 + i * 22} width="110" height="18" rx="3" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.35" />
    <text x="406" y={108 + i * 22} text-anchor="end" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{value}</text>
  {/each}

  {#each [0, 1, 2, 3] as row}
    <line
      x1="156"
      y1="134"
      x2="296"
      y2={105 + row * 22}
      stroke="currentColor"
      stroke-width="1.1"
      class={AMBER}
      opacity="0.75"
      marker-end="url(#qpj-amber)"
    />
  {/each}

  <text x="470" y="110" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.nlLine1}</text>
  <text x="470" y="124" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.nlLine2}</text>
  <text x="470" y="152" font-size="12" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">3 × 4 = {T.nlComparisons}</text>
  <text x="470" y="170" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">N = 3 · M = 4</text>
  <text x="470" y="192" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.nlNote}</text>

  <!-- 2 · hash join -->
  <rect x="20" y="226" width="860" height="160" rx="10" fill="currentColor" opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.2" />
  <text x="40" y="250" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.hj}</text>
  <text x="860" y="250" text-anchor="end" font-size="10" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.hjBadge}</text>

  <text x="40" y="272" font-size="7" letter-spacing="0.8" fill="currentColor" class={MUTED} font-family="monospace">{T.build}</text>
  {#each B_VALUES as value, i}
    <rect x="40" y={278 + i * 20} width="140" height="17" rx="3" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.35" />
    <text x="172" y={290 + i * 20} text-anchor="end" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{value}</text>
  {/each}
  <line x1="184" y1="314" x2="222" y2="314" stroke="currentColor" stroke-width="1.3" class={AMBER} marker-end="url(#qpj-amber)" />
  <text x="203" y="306" text-anchor="middle" font-size="6.5" fill="currentColor" class={AMBER} font-family="monospace">{T.buildShort}</text>

  <rect x="228" y="274" width="206" height="86" rx="5" fill="currentColor" opacity="0.02" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.3" />
  {#each HASH_ROWS as row, i}
    {@const hot = row.hot === true}
    <rect
      x="232"
      y={278 + i * 19}
      width="198"
      height="17"
      rx="2"
      fill="currentColor"
      class={hot ? AMBER : undefined}
      fill-opacity={hot ? 0.14 : 0}
      stroke="currentColor"
      stroke-width={hot ? 1.1 : 0}
      stroke-opacity={hot ? 1 : 0}
    />
    <text x="240" y={290 + i * 19} font-size="7.5" font-weight="700" fill="currentColor" class={hot ? AMBER : undefined} opacity={hot ? 1 : 0.55} font-family="monospace">{row.key}</text>
    <text x="418" y={290 + i * 19} text-anchor="end" font-size="7.5" fill="currentColor" class={hot ? AMBER : undefined} opacity={hot ? 1 : 0.45} font-family="monospace">{row.values}</text>
  {/each}

  <text x="530" y="272" font-size="7" letter-spacing="0.8" fill="currentColor" class={MUTED} font-family="monospace">{T.probe}</text>
  {#each PROBE_A as value, i}
    {@const hot = i === 1}
    <rect
      x="530"
      y={278 + i * 26}
      width="100"
      height="21"
      rx="3"
      fill="currentColor"
      class={hot ? AMBER : undefined}
      fill-opacity={hot ? 0.14 : 0.03}
      stroke="currentColor"
      stroke-width={hot ? 1.2 : 0.8}
      stroke-opacity={hot ? 1 : 0.35}
    />
    <text x="624" y={293 + i * 26} text-anchor="end" font-size="8" font-weight="700" fill="currentColor" class={hot ? AMBER : undefined} opacity={hot ? 1 : 0.6} font-family="monospace">{value}</text>
  {/each}

  <path d="M 526 315 C 500 315 482 324 438 324" fill="none" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#qpj-amber)" />
  <text x="486" y="308" text-anchor="middle" font-size="6.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.probe}</text>

  <text x="660" y="294" font-size="7.5" fill="currentColor" class={AMBER} font-family="monospace">{T.buildNote}</text>
  <text x="660" y="310" font-size="7.5" fill="currentColor" class={AMBER} font-family="monospace">{T.probeNote}</text>
  <text x="660" y="326" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.collision}</text>
  <text x="660" y="342" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.memory}</text>
  <text x="660" y="366" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">N + M = 3 + 4</text>

  <!-- 3 · merge join -->
  <rect x="20" y="398" width="860" height="158" rx="10" fill="currentColor" opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.2" />
  <text x="40" y="422" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.mj}</text>
  <text x="860" y="422" text-anchor="end" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.mjBadge}</text>

  <text x="44" y="446" font-size="7" letter-spacing="0.8" fill="currentColor" class={MUTED} font-family="monospace">{T.sortedA}</text>
  {#each MERGE_A as value, i}
    {@const hot = value === 3}
    <rect
      x={100 + i * 58}
      y="452"
      width="50"
      height="24"
      rx="3"
      fill="currentColor"
      class={hot ? AMBER : undefined}
      fill-opacity={hot ? 0.16 : 0.03}
      stroke="currentColor"
      stroke-width={hot ? 1.3 : 0.8}
      stroke-opacity={hot ? 1 : 0.4}
    />
    <text x={125 + i * 58} y="468" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={hot ? AMBER : undefined} opacity={hot ? 1 : 0.6} font-family="monospace">{value}</text>
  {/each}
  <path d="M 175 442 L 191 442 L 183 449 Z" fill="currentColor" class={AMBER} />
  <text x="160" y="438" text-anchor="end" font-size="7" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">i</text>
  <text x="44" y="494" font-size="7" letter-spacing="0.8" fill="currentColor" class={MUTED} font-family="monospace">{T.sortedB}</text>
  {#each MERGE_B as value, i}
    {@const hot = value === 3}
    <rect
      x={100 + i * 58}
      y="500"
      width="50"
      height="24"
      rx="3"
      fill="currentColor"
      class={hot ? AMBER : undefined}
      fill-opacity={hot ? 0.16 : 0.03}
      stroke="currentColor"
      stroke-width={hot ? 1.3 : 0.8}
      stroke-opacity={hot ? 1 : 0.4}
    />
    <text x={125 + i * 58} y="516" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={hot ? AMBER : undefined} opacity={hot ? 1 : 0.6} font-family="monospace">{value}</text>
  {/each}
  <path d="M 175 534 L 191 534 L 183 527 Z" fill="currentColor" class={AMBER} />
  <text x="160" y="546" text-anchor="end" font-size="7" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">j</text>

  <line x1="183" y1="476" x2="183" y2="498" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2" class={AMBER} marker-end="url(#qpj-amber)" />

  <text x="480" y="456" font-size="7.5" fill="currentColor" class={AMBER} font-family="monospace">{T.advance}</text>
  <text x="480" y="472" font-size="7.5" fill="currentColor" class={AMBER} font-family="monospace">{T.match}</text>
  <text x="480" y="492" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.sortCost}</text>
  <text x="480" y="508" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.already}</text>
  <text x="480" y="530" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.mjNote}</text>
</svg>
