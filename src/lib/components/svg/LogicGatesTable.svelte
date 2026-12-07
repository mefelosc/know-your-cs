<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Shape = 'not' | 'and' | 'or' | 'nand' | 'nor' | 'xor';

  interface GateSpec {
    name: string;
    shape: Shape;
    iec: string;
    expr: string;
    rows: number[][];
  }

  const GATES: GateSpec[] = [
    { name: 'NOT', shape: 'not', iec: '1', expr: 'Y = ¬A', rows: [[0, 1], [1, 0]] },
    { name: 'AND', shape: 'and', iec: '&', expr: 'Y = A · B', rows: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]] },
    { name: 'OR', shape: 'or', iec: '≥1', expr: 'Y = A + B', rows: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]] },
    { name: 'NAND', shape: 'nand', iec: '&', expr: 'Y = ¬(A · B)', rows: [[0, 0, 1], [0, 1, 1], [1, 0, 1], [1, 1, 0]] },
    { name: 'XOR', shape: 'xor', iec: '=1', expr: 'Y = A ⊕ B', rows: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]] }
  ];

  const T =
    locale === 'pt'
      ? { note: 'o mesmo bloco lógico tem dois desenhos; a tabela-verdade é o contrato entre eles.' }
      : { note: 'the same logic block has two drawings; the truth table is the contract between them.' };
</script>

<svg
  viewBox="0 0 700 292"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Grade com as portas lógicas NOT, AND, OR, NAND e XOR, seus símbolos ANSI e IEC e suas tabelas-verdade'
    : 'Grid with the NOT, AND, OR, NAND, and XOR logic gates, their ANSI and IEC symbols, and their truth tables'}
>
  <title>{locale === 'pt' ? 'Símbolos e tabelas-verdade das portas lógicas' : 'Logic gate symbols and truth tables'}</title>

  {#each GATES as g, i}
    {@const px = 20 + i * 136}
    {@const cx = px + 62}
    {@const three = g.rows[0].length === 3}
    <rect x={px} y="20" width="124" height="240" rx="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
    <text x={cx} y="42" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.5" fill="currentColor" font-family="monospace">{g.name}</text>

    <!-- símbolo ANSI -->
    {#if g.shape === 'not'}
      <path d="M {cx - 18} 56 L {cx - 18} 88 L {cx + 8} 72 Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
      <line x1={cx - 36} y1="72" x2={cx - 18} y2="72" stroke="currentColor" stroke-width="1.6" />
      <circle cx={cx + 12} cy="72" r="4" fill="none" stroke="currentColor" stroke-width="1.6" />
      <line x1={cx + 16} y1="72" x2={cx + 30} y2="72" stroke="currentColor" stroke-width="1.6" />
    {:else if g.shape === 'and' || g.shape === 'nand'}
      <path d="M {cx - 26} 56 L {cx - 4} 56 A 16 16 0 0 1 {cx - 4} 88 L {cx - 26} 88 Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
      <line x1={cx - 40} y1="64" x2={cx - 26} y2="64" stroke="currentColor" stroke-width="1.6" />
      <line x1={cx - 40} y1="80" x2={cx - 26} y2="80" stroke="currentColor" stroke-width="1.6" />
      {#if g.shape === 'nand'}
        <circle cx={cx + 16} cy="72" r="4" fill="none" stroke="currentColor" stroke-width="1.6" />
        <line x1={cx + 20} y1="72" x2={cx + 32} y2="72" stroke="currentColor" stroke-width="1.6" />
      {:else}
        <line x1={cx + 12} y1="72" x2={cx + 28} y2="72" stroke="currentColor" stroke-width="1.6" />
      {/if}
    {:else if g.shape === 'or' || g.shape === 'nor'}
      <path d="M {cx - 28} 56 Q {cx - 10} 58 {cx + 12} 72 Q {cx - 10} 86 {cx - 28} 88 Q {cx - 16} 72 {cx - 28} 56 Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
      <line x1={cx - 42} y1="64" x2={cx - 24} y2="64" stroke="currentColor" stroke-width="1.6" />
      <line x1={cx - 42} y1="80" x2={cx - 24} y2="80" stroke="currentColor" stroke-width="1.6" />
      {#if g.shape === 'nor'}
        <circle cx={cx + 16} cy="72" r="4" fill="none" stroke="currentColor" stroke-width="1.6" />
        <line x1={cx + 20} y1="72" x2={cx + 32} y2="72" stroke="currentColor" stroke-width="1.6" />
      {:else}
        <line x1={cx + 12} y1="72" x2={cx + 28} y2="72" stroke="currentColor" stroke-width="1.6" />
      {/if}
    {:else}
      <path d="M {cx - 28} 56 Q {cx - 10} 58 {cx + 12} 72 Q {cx - 10} 86 {cx - 28} 88 Q {cx - 16} 72 {cx - 28} 56 Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
      <path d="M {cx - 36} 56 Q {cx - 24} 72 {cx - 36} 88" fill="none" stroke="currentColor" stroke-width="1.6" />
      <line x1={cx - 46} y1="64" x2={cx - 34} y2="64" stroke="currentColor" stroke-width="1.6" />
      <line x1={cx - 46} y1="80" x2={cx - 34} y2="80" stroke="currentColor" stroke-width="1.6" />
      <line x1={cx + 12} y1="72" x2={cx + 28} y2="72" stroke="currentColor" stroke-width="1.6" />
    {/if}

    <!-- símbolo IEC -->
    <rect x={cx - 22} y="102" width="44" height="32" rx="5" fill="none" stroke="currentColor" stroke-width="1.6" />
    <text x={cx} y="123" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{g.iec}</text>
    <line x1={cx - 38} y1="118" x2={cx - 22} y2="118" stroke="currentColor" stroke-width="1.4" />
    {#if g.shape === 'not' || g.shape === 'nand' || g.shape === 'nor'}
      <circle cx={cx + 26} cy="118" r="4" fill="none" stroke="currentColor" stroke-width="1.5" />
      <line x1={cx + 30} y1="118" x2={cx + 42} y2="118" stroke="currentColor" stroke-width="1.4" />
    {:else}
      <line x1={cx + 22} y1="118" x2={cx + 38} y2="118" stroke="currentColor" stroke-width="1.4" />
    {/if}

    <!-- tabela-verdade -->
    {#if three}
      <text x={cx - 24} y="160" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">A</text>
      <text x={cx} y="160" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">B</text>
      <text x={cx + 24} y="160" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">Y</text>
      <line x1={cx - 34} y1="167" x2={cx + 34} y2="167" stroke="currentColor" stroke-width="1" opacity="0.2" />
      {#each g.rows as row, r}
        <text x={cx - 24} y={181 + r * 15} text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75" font-family="monospace">{row[0]}</text>
        <text x={cx} y={181 + r * 15} text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75" font-family="monospace">{row[1]}</text>
        <text
          x={cx + 24}
          y={181 + r * 15}
          text-anchor="middle"
          font-size="9.5"
          font-weight="700"
          fill="currentColor"
          class={row[2] === 1 ? 'text-amber-600 dark:text-amber-400' : ''}
          opacity={row[2] === 1 ? 1 : 0.55}
          font-family="monospace"
        >{row[2]}</text>
      {/each}
    {:else}
      <text x={cx - 14} y="160" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">A</text>
      <text x={cx + 14} y="160" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">Y</text>
      <line x1={cx - 30} y1="167" x2={cx + 30} y2="167" stroke="currentColor" stroke-width="1" opacity="0.2" />
      {#each g.rows as row, r}
        <text x={cx - 14} y={181 + r * 15} text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75" font-family="monospace">{row[0]}</text>
        <text
          x={cx + 14}
          y={181 + r * 15}
          text-anchor="middle"
          font-size="9.5"
          font-weight="700"
          fill="currentColor"
          class={row[1] === 1 ? 'text-amber-600 dark:text-amber-400' : ''}
          opacity={row[1] === 1 ? 1 : 0.55}
          font-family="monospace"
        >{row[1]}</text>
      {/each}
    {/if}

    <text x={cx} y="248" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{g.expr}</text>
  {/each}

  <text x="350" y="282" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note}</text>
</svg>
