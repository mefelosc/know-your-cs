<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'min-heap · árvore ≡ array',
          parent: 'pai(i)',
          left: 'esq(i)',
          right: 'dir(i)',
          order: 'mesma ordem',
          example: 'exemplo com i = 3: pai 1, esq 7, dir 8'
        }
      : {
          title: 'min-heap · tree ≡ array',
          parent: 'parent(i)',
          left: 'left(i)',
          right: 'right(i)',
          order: 'same order',
          example: 'example with i = 3: parent 1, left 7, right 8'
        };

  const VALUES = [3, 7, 5, 9, 8, 6, 12];
  const NODES = [
    { x: 340, y: 66 },
    { x: 200, y: 142 },
    { x: 480, y: 142 },
    { x: 120, y: 218 },
    { x: 280, y: 218 },
    { x: 400, y: 218 },
    { x: 560, y: 218 }
  ];
  const EDGES: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6]
  ];

  const R = 22;
  const CELL = 64;
  const GAP = 8;
  const START = 92;
  const CELL_X = (i: number) => START + i * (CELL + GAP);
  const CELL_CX = (i: number) => CELL_X(i) + CELL / 2;

  function link(a: number, b: number): string {
    const n1 = NODES[a];
    const n2 = NODES[b];
    const dx = n2.x - n1.x;
    const dy = n2.y - n1.y;
    const d = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / d;
    const uy = dy / d;
    return `M ${n1.x + ux * R} ${n1.y + uy * R} L ${n2.x - ux * R} ${n2.y - uy * R}`;
  }
</script>

<svg
  viewBox="0 0 680 440"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Min-heap de sete nós alinhado a um array contíguo de sete posições, com as fórmulas de pai, filho esquerdo e filho direito'
    : 'Min-heap with seven nodes aligned to a contiguous seven-slot array, with the parent, left child, and right child formulas'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="heap-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <text x="40" y="26" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="640" y="26" text-anchor="end" font-size="10" fill="currentColor" opacity="0.45" font-family="monospace">heap[i]</text>

  <!-- arestas da árvore -->
  {#each EDGES as [a, b]}
    <path d={link(a, b)} fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.55" />
  {/each}

  <!-- nós com o índice do array -->
  {#each VALUES as v, i}
    {@const n = NODES[i]}
    <circle cx={n.x} cy={n.y} r={R} fill="none" stroke="currentColor" stroke-width="1.8" />
    <text x={n.x} y={n.y + 6} text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">{v}</text>
    <circle cx={n.x + 20} cy={n.y - 17} r="9" fill="none" stroke="currentColor" stroke-width="1" opacity="0.4" />
    <text x={n.x + 20} y={n.y - 14} text-anchor="middle" font-size="8" fill="currentColor" opacity="0.65" font-family="monospace">{i}</text>
  {/each}

  <!-- ligação árvore -> array -->
  <path d="M 340 248 L 340 272" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 4" opacity="0.5" marker-end="url(#heap-arrow)" />
  <text x="350" y="264" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.order}</text>

  <!-- array contíguo -->
  {#each VALUES as v, i}
    <rect
      x={CELL_X(i)}
      y="280"
      width={CELL}
      height="48"
      rx="9"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      opacity={i === 0 ? 1 : 0.8}
    />
    <text x={CELL_CX(i)} y="311" text-anchor="middle" font-size="16" fill="currentColor" font-family="monospace">{v}</text>
    <text x={CELL_CX(i)} y="346" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{i}</text>
  {/each}

  <!-- fórmulas -->
  <rect x="40" y="358" width="196" height="46" rx="9" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3" />
  <text x="54" y="376" font-size="8.5" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.parent.toUpperCase()}</text>
  <text x="54" y="394" font-size="13" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">⌊(i − 1) / 2⌋</text>

  <rect x="242" y="358" width="196" height="46" rx="9" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3" />
  <text x="256" y="376" font-size="8.5" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.left.toUpperCase()}</text>
  <text x="256" y="394" font-size="13" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">2i + 1</text>

  <rect x="444" y="358" width="196" height="46" rx="9" fill="none" stroke="currentColor" stroke-width="1" opacity="0.3" />
  <text x="458" y="376" font-size="8.5" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.right.toUpperCase()}</text>
  <text x="458" y="394" font-size="13" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">2i + 2</text>

  <text x="340" y="424" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.example}</text>
</svg>
