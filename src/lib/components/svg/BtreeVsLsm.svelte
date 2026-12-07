<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'b+tree vs lsm-tree · onde cada um ganha',
          btree: 'B+Tree',
          lsm: 'LSM-Tree',
          read: 'leitura',
          write: 'escrita',
          root: 'raiz',
          leaf: 'folhas encadeadas',
          range: 'range scan · 3 páginas',
          btreeFoot: 'ótimo para leitura · O(log n)',
          btreeNote: 'split e merge de páginas encarecem a escrita',
          insert: 'nova escrita',
          wal: 'WAL',
          walSub: 'append-only · fsync',
          walNote: 'recuperação após crash',
          mem: 'MemTable',
          memSub: 'ordenada em RAM',
          flush: 'flush (cheia)',
          compaction: 'compaction',
          compactionSub: 'merge em background',
          sstable: 'SSTable L0',
          sstable1: 'SSTable L1',
          merged: 'runs mesclados',
          immutable: 'imutável',
          lsmFoot: 'ótimo para escrita · append sequencial',
          lsmNote: 'ler exige procurar em vários níveis',
          readPath: 'leitura: MemTable → L0 → L1',
          note: 'o B+Tree paga divisões na escrita; o LSM paga buscas em vários níveis na leitura.',
          levels: 'níveis'
        }
      : {
          title: 'b+tree vs lsm-tree · where each one wins',
          btree: 'B+Tree',
          lsm: 'LSM-Tree',
          read: 'read',
          write: 'write',
          root: 'root',
          leaf: 'linked leaves',
          range: 'range scan · 3 pages',
          btreeFoot: 'great for reads · O(log n)',
          btreeNote: 'page splits and merges make writes expensive',
          insert: 'new write',
          wal: 'WAL',
          walSub: 'append-only · fsync',
          walNote: 'recovery after a crash',
          mem: 'MemTable',
          memSub: 'sorted in RAM',
          flush: 'flush (full)',
          compaction: 'compaction',
          compactionSub: 'background merge',
          sstable: 'SSTable L0',
          sstable1: 'SSTable L1',
          merged: 'merged runs',
          immutable: 'immutable',
          lsmFoot: 'great for writes · sequential append',
          lsmNote: 'reads must probe several levels',
          readPath: 'read: MemTable → L0 → L1',
          note: 'B+Tree pays splits on writes; LSM pays multi-level probes on reads.',
          levels: 'levels'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const LEAVES = [
    { x: 26, keys: ['10', '15'] },
    { x: 128, keys: ['20', '30'] },
    { x: 230, keys: ['40', '45'], active: true },
    { x: 332, keys: ['50', '60'] }
  ];

  const INTERNALS = [
    { x: 70, key: '20', kids: [0, 1] },
    { x: 250, key: '50', kids: [2, 3] }
  ];
</script>

<svg
  viewBox="0 0 900 520"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Comparação lado a lado: à esquerda, uma B+Tree com raiz, nós internos, folhas ordenadas e ponteiros sequenciais para leitura; à direita, uma LSM-Tree com WAL, MemTable, flush para SSTables imutáveis e compaction em background para escrita'
    : 'Side-by-side comparison: on the left, a B+Tree with root, internal nodes, sorted leaves, and sequential pointers for reads; on the right, an LSM-Tree with WAL, MemTable, flush to immutable SSTables, and background compaction for writes'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="bvl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="bvl-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <!-- painel B+Tree -->
  <rect x="20" y="56" width="410" height="414" rx="14" fill="currentColor" opacity="0.02" />
  <rect x="20" y="56" width="410" height="414" rx="14" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
  <text x="40" y="84" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">{T.btree}</text>
  <text x="410" y="84" text-anchor="end" font-size="8" letter-spacing="1.2" fill="currentColor" class={MUTED} font-family="monospace">{T.read.toUpperCase()}</text>

  <!-- raiz -->
  <rect x="175" y="112" width="100" height="40" rx="7" fill="currentColor" opacity="0.05" />
  <rect x="175" y="112" width="100" height="40" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="225" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">40</text>
  <text x="225" y="104" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.root}</text>

  <!-- nós internos -->
  {#each INTERNALS as node}
    <rect x={node.x} y="196" width="100" height="38" rx="7" fill="currentColor" opacity="0.05" />
    <rect x={node.x} y="196" width="100" height="38" rx="7" fill="none" stroke="currentColor" stroke-width="1.4" />
    <text x={node.x + 50} y="220" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{node.key}</text>
  {/each}

  <!-- arestas raiz → internos -->
  <path d="M 225 152 L 225 170 L 120 170 L 120 192" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.6" marker-end="url(#bvl-arrow)" />
  <path d="M 225 152 L 225 170 L 300 170 L 300 192" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.6" marker-end="url(#bvl-arrow)" />

  <!-- arestas internos → folhas -->
  {#each INTERNALS as node}
    {#each node.kids as ki}
      {@const leaf = LEAVES[ki]}
      <path d={`M ${node.x + 50} 234 L ${node.x + 50} 258 L ${leaf.x + 44} 258 L ${leaf.x + 44} 296`} fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.45" marker-end="url(#bvl-arrow)" />
    {/each}
  {/each}

  <!-- folhas ordenadas -->
  {#each LEAVES as leaf}
    <rect x={leaf.x} y="302" width="88" height="46" rx="6" fill="currentColor" class={leaf.active ? AMBER : undefined} opacity={leaf.active ? 0.12 : 0.04} />
    <rect x={leaf.x} y="302" width="88" height="46" rx="6" fill="none" stroke="currentColor" stroke-width={leaf.active ? 1.8 : 1.3} class={leaf.active ? AMBER : undefined} opacity={leaf.active ? 1 : 0.7} />
    <line x1={leaf.x + 44} y1="302" x2={leaf.x + 44} y2="348" stroke="currentColor" stroke-width="0.8" opacity="0.25" />
    <text x={leaf.x + 22} y="331" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" class={leaf.active ? AMBER : undefined} font-family="monospace">{leaf.keys[0]}</text>
    <text x={leaf.x + 66} y="331" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" class={leaf.active ? AMBER : undefined} font-family="monospace">{leaf.keys[1]}</text>
  {/each}

  <!-- ponteiros sequenciais entre folhas -->
  {#each LEAVES.slice(0, 3) as leaf, i}
    <line x1={leaf.x + 88} y1="325" x2={LEAVES[i + 1].x - 3} y2="325" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#bvl-amber)" />
  {/each}

  <text x="225" y="368" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.leaf}</text>
  <text x="274" y="386" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.range}</text>

  <line x1="40" y1="410" x2="410" y2="410" stroke="currentColor" stroke-width="1" opacity="0.12" />
  <text x="40" y="430" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">✓ {T.btreeFoot}</text>
  <text x="40" y="448" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.btreeNote}</text>

  <!-- painel LSM -->
  <rect x="460" y="56" width="420" height="414" rx="14" fill="currentColor" opacity="0.02" />
  <rect x="460" y="56" width="420" height="414" rx="14" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
  <text x="480" y="84" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">{T.lsm}</text>
  <text x="860" y="84" text-anchor="end" font-size="8" letter-spacing="1.2" fill="currentColor" class={MUTED} font-family="monospace">{T.write.toUpperCase()}</text>

  <!-- escrita: WAL + MemTable -->
  <text x="670" y="112" text-anchor="middle" font-size="8" letter-spacing="1" fill="currentColor" class={AMBER} font-family="monospace">{T.insert.toUpperCase()}</text>
  <path d="M 670 116 L 670 124 L 555 124 L 555 132" fill="none" stroke="currentColor" stroke-width="1.3" class={AMBER} marker-end="url(#bvl-amber)" />
  <path d="M 670 116 L 670 124 L 755 124 L 755 132" fill="none" stroke="currentColor" stroke-width="1.3" class={AMBER} marker-end="url(#bvl-amber)" />

  <rect x="480" y="136" width="150" height="52" rx="8" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="492" y="156" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.wal}</text>
  <text x="492" y="172" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.walSub}</text>

  <rect x="660" y="136" width="190" height="52" rx="8" fill="currentColor" opacity="0.04" />
  <rect x="660" y="136" width="190" height="52" rx="8" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="672" y="156" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.mem}</text>
  <text x="672" y="172" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.memSub}</text>

  <text x="492" y="206" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.walNote}</text>

  <!-- estatísticas -->
  <text x="492" y="250" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.levels}: L0 → L1</text>
  <text x="492" y="268" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.readPath}</text>

  <!-- flush -->
  <line x1="755" y1="188" x2="755" y2="210" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#bvl-amber)" />
  <text x="765" y="204" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.flush}</text>

  <!-- SSTables L0 -->
  {#each [0, 1, 2] as row}
    <rect x="675" y={218 + row * 26} width="160" height="22" rx="5" fill="currentColor" opacity="0.05" />
    <rect x="675" y={218 + row * 26} width="160" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5" />
    <text x="687" y={233 + row * 26} font-size="8" font-weight="700" fill="currentColor" font-family="monospace">{T.sstable} · {row + 1}</text>
    <text x="823" y={233 + row * 26} text-anchor="end" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">{T.immutable}</text>
  {/each}

  <!-- compaction -->
  <line x1="755" y1="302" x2="755" y2="326" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#bvl-amber)" />
  <text x="745" y="306" text-anchor="end" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.compaction}</text>
  <text x="745" y="320" text-anchor="end" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.compactionSub}</text>

  <rect x="675" y="332" width="160" height="40" rx="6" fill="currentColor" class={AMBER} opacity="0.08" />
  <rect x="675" y="332" width="160" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="1.4" class={AMBER} />
  <text x="687" y="349" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.sstable1}</text>
  <text x="687" y="363" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.merged}</text>

  <line x1="480" y1="410" x2="860" y2="410" stroke="currentColor" stroke-width="1" opacity="0.12" />
  <text x="480" y="430" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">✓ {T.lsmFoot}</text>
  <text x="480" y="448" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.lsmNote}</text>

  <text x="450" y="496" text-anchor="middle" font-size="9" fill="currentColor" class={MUTED} font-family="monospace">{T.note}</text>
</svg>
