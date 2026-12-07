<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          before: 'antes · dois conjuntos',
          after: 'depois · union(a, b)',
          findBefore: 'find(z) · antes',
          findAfter: 'find(z) · depois',
          setA: 'conjunto A · rank 1',
          setB: 'conjunto B · rank 1',
          rootRing: 'anel duplo = raiz',
          rank2: 'rank(a) = 2',
          depth2: 'profundidade 2',
          depth1: 'profundidade 1',
          hops2: '2 saltos até a raiz',
          hop1: '1 salto direto'
        }
      : {
          before: 'before · two sets',
          after: 'after · union(a, b)',
          findBefore: 'find(z) · before',
          findAfter: 'find(z) · after',
          setA: 'set A · rank 1',
          setB: 'set B · rank 1',
          rootRing: 'double ring = root',
          rank2: 'rank(a) = 2',
          depth2: 'depth 2',
          depth1: 'depth 1',
          hops2: '2 hops to the root',
          hop1: '1 direct hop'
        };

  interface DsuNode {
    id: string;
    x: number;
    y: number;
    root?: boolean;
    hot?: boolean;
  }

  const P1: DsuNode[] = [
    { id: 'a', x: 135, y: 118, root: true },
    { id: 'x', x: 95, y: 162 },
    { id: 'y', x: 175, y: 162 },
    { id: 'b', x: 255, y: 118, root: true },
    { id: 'z', x: 255, y: 162 }
  ];
  const P1_EDGES: [number, number][] = [
    [1, 0],
    [2, 0],
    [4, 3]
  ];

  const P2: DsuNode[] = [
    { id: 'a', x: 515, y: 110, root: true },
    { id: 'x', x: 435, y: 156 },
    { id: 'y', x: 595, y: 156 },
    { id: 'b', x: 515, y: 156, hot: true },
    { id: 'z', x: 515, y: 202 }
  ];
  const P2_EDGES: [number, number, boolean][] = [
    [1, 0, false],
    [2, 0, false],
    [3, 0, true],
    [4, 3, false]
  ];

  const P3: DsuNode[] = [
    { id: 'z', x: 85, y: 336 },
    { id: 'b', x: 185, y: 336 },
    { id: 'a', x: 285, y: 336, root: true }
  ];
  const P3_EDGES: [number, number][] = [
    [0, 1],
    [1, 2]
  ];

  const P4: DsuNode[] = [
    { id: 'a', x: 515, y: 306, root: true },
    { id: 'z', x: 465, y: 366, hot: true },
    { id: 'b', x: 565, y: 366 }
  ];
  const P4_EDGES: [number, number, boolean][] = [
    [1, 0, true],
    [2, 0, false]
  ];

  function seg(a: DsuNode, b: DsuNode, r: number, shrink = 0): string {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const d = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / d;
    const uy = dy / d;
    return `M ${a.x + ux * r} ${a.y + uy * r} L ${b.x - ux * (r + shrink)} ${b.y - uy * (r + shrink)}`;
  }
</script>

<svg
  viewBox="0 0 700 450"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Union-find com dois conjuntos disjuntos antes e depois de union(a, b) por rank, e find com path compression achatando os ponteiros direto para a raiz'
    : 'Union-find with two disjoint sets before and after union(a, b) by rank, and find with path compression flattening the pointers straight to the root'}
>
  <title>{locale === 'pt' ? 'Union-find: união por rank e compressão de caminho' : 'Union-find: union by rank and path compression'}</title>
  <defs>
    <marker id="ufd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="ufd-arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <!-- painel 1: dois conjuntos -->
  <rect x="30" y="54" width="310" height="176" rx="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
  <text x="46" y="78" font-size="10" letter-spacing="1.2" fill="currentColor" opacity="0.55" font-family="monospace">{T.before.toUpperCase()}</text>
  <text x="324" y="78" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.rootRing}</text>

  {#each P1_EDGES as [from, to]}
    <path d={seg(P1[from], P1[to], 16, 3)} fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.55" marker-end="url(#ufd-arrow)" />
  {/each}
  {#each P1 as n}
    {#if n.root}
      <circle cx={n.x} cy={n.y} r="22" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
    {/if}
    <circle cx={n.x} cy={n.y} r="16" fill="none" stroke="currentColor" stroke-width="1.7" />
    <text x={n.x} y={n.y + 5} text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">{n.id}</text>
  {/each}
  <text x="135" y="200" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.setA}</text>
  <text x="255" y="200" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.setB}</text>

  <!-- painel 2: depois da união -->
  <rect x="360" y="54" width="310" height="176" rx="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
  <text x="376" y="78" font-size="10" letter-spacing="1.2" fill="currentColor" opacity="0.55" font-family="monospace">{T.after.toUpperCase()}</text>
  <text x="654" y="78" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.rank2}</text>

  {#each P2_EDGES as [from, to, hot]}
    <path
      d={seg(P2[from], P2[to], 15, 3)}
      fill="none"
      stroke="currentColor"
      stroke-width={hot ? 2.4 : 1.4}
      opacity={hot ? 1 : 0.55}
      class={hot ? 'text-amber-600 dark:text-amber-400' : ''}
      marker-end={hot ? 'url(#ufd-arrow-amber)' : 'url(#ufd-arrow)'}
    />
  {/each}
  {#each P2 as n}
    {#if n.root}
      <circle cx={n.x} cy={n.y} r="21" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
    {/if}
    <circle
      cx={n.x}
      cy={n.y}
      r="15"
      fill="none"
      stroke="currentColor"
      stroke-width={n.hot ? 2.4 : 1.7}
      class={n.hot ? 'text-amber-600 dark:text-amber-400' : ''}
    />
    <text x={n.x} y={n.y + 5} text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">{n.id}</text>
  {/each}

  <!-- painel 3: find antes da compressão -->
  <rect x="30" y="254" width="310" height="176" rx="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
  <text x="46" y="278" font-size="10" letter-spacing="1.2" fill="currentColor" opacity="0.55" font-family="monospace">{T.findBefore.toUpperCase()}</text>
  <text x="324" y="278" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.depth2}</text>

  {#each P3_EDGES as [from, to]}
    <path d={seg(P3[from], P3[to], 18, 3)} fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.6" marker-end="url(#ufd-arrow)" />
  {/each}
  {#each P3 as n}
    {#if n.root}
      <circle cx={n.x} cy={n.y} r="24" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
    {/if}
    <circle cx={n.x} cy={n.y} r="18" fill="none" stroke="currentColor" stroke-width="1.7" />
    <text x={n.x} y={n.y + 5} text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">{n.id}</text>
  {/each}
  <text x="185" y="392" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.hops2}</text>

  <!-- painel 4: find depois da compressão -->
  <rect x="360" y="254" width="310" height="176" rx="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
  <text x="376" y="278" font-size="10" letter-spacing="1.2" fill="currentColor" opacity="0.55" font-family="monospace">{T.findAfter.toUpperCase()}</text>
  <text x="654" y="278" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.depth1}</text>

  {#each P4_EDGES as [from, to, hot]}
    <path
      d={seg(P4[from], P4[to], 17, 3)}
      fill="none"
      stroke="currentColor"
      stroke-width={hot ? 2.4 : 1.4}
      opacity={hot ? 1 : 0.55}
      class={hot ? 'text-amber-600 dark:text-amber-400' : ''}
      marker-end={hot ? 'url(#ufd-arrow-amber)' : 'url(#ufd-arrow)'}
    />
  {/each}
  {#each P4 as n}
    {#if n.root}
      <circle cx={n.x} cy={n.y} r="24" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
    {/if}
    <circle
      cx={n.x}
      cy={n.y}
      r={n.root ? 17 : 16}
      fill="none"
      stroke="currentColor"
      stroke-width={n.hot ? 2.4 : 1.7}
      class={n.hot ? 'text-amber-600 dark:text-amber-400' : ''}
    />
    <text x={n.x} y={n.y + 5} text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">{n.id}</text>
  {/each}
  <text x="515" y="406" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.hop1}</text>
</svg>
