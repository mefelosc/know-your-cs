<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'caso ll · rotação à direita',
          before: 'antes · BF(30) = +2',
          after: 'depois · BF(20) = 0',
          rotate: 'rotação à direita',
          note: 'o filho da esquerda sobe; o antigo pai desce à direita. Duas arestas mudam, a ordem continua válida.'
        }
      : {
          title: 'll case · right rotation',
          before: 'before · BF(30) = +2',
          after: 'after · BF(20) = 0',
          rotate: 'right rotation',
          note: 'the left child rises; the old parent falls to the right. Two edges change, the ordering still holds.'
        };

  interface Node {
    v: number;
    x: number;
    y: number;
  }

  const R = 24;

  const LEFT: Node[] = [
    { v: 30, x: 180, y: 72 },
    { v: 20, x: 112, y: 158 },
    { v: 10, x: 44, y: 244 }
  ];
  const LEFT_EDGES: [number, number][] = [[0, 1], [1, 2]];

  const RIGHT: Node[] = [
    { v: 20, x: 500, y: 72 },
    { v: 10, x: 440, y: 158 },
    { v: 30, x: 560, y: 158 }
  ];
  const RIGHT_EDGES: [number, number][] = [[0, 1], [0, 2]];

  function link(a: Node, b: Node): string {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const d = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / d;
    const uy = dy / d;
    return `M ${a.x + ux * R} ${a.y + uy * R} L ${b.x - ux * R} ${b.y - uy * R}`;
  }
</script>

<svg
  viewBox="0 0 680 340"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Árvore binária desbalanceada com fator +2 à esquerda e a mesma árvore balanceada após uma rotação simples à direita no caso LL'
    : 'Unbalanced binary tree with balance factor +2 on the left and the same tree balanced after a single right rotation in the LL case'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="avl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="avl-arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="40" y="26" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <!-- árvore desbalanceada -->
  {#each LEFT_EDGES as [a, b]}
    <path d={link(LEFT[a], LEFT[b])} fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.65" />
  {/each}
  {#each LEFT as n}
    <circle
      cx={n.x}
      cy={n.y}
      r={R}
      fill="none"
      stroke="currentColor"
      stroke-width={n.v === 30 ? 2.4 : 1.8}
      class={n.v === 30 ? 'text-amber-600 dark:text-amber-400' : ''}
    />
    <text x={n.x} y={n.y + 6} text-anchor="middle" font-size="17" fill="currentColor" font-family="monospace">{n.v}</text>
  {/each}

  <!-- fator de balanceamento em destaque -->
  <rect x="214" y="52" width="36" height="20" rx="6" fill="none" stroke="currentColor" stroke-width="1.2" class="text-amber-600 dark:text-amber-400" />
  <text x="232" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">+2</text>

  <text x="112" y="294" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.before}</text>

  <!-- seta da rotação -->
  <path
    d="M 262 108 L 398 108"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    class="text-amber-600 dark:text-amber-400"
    marker-end="url(#avl-arrow-amber)"
  />
  <text x="330" y="92" text-anchor="middle" font-size="10" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">{T.rotate}</text>

  <!-- árvore balanceada -->
  {#each RIGHT_EDGES as [a, b], i}
    <path
      d={link(RIGHT[a], RIGHT[b])}
      fill="none"
      stroke="currentColor"
      stroke-width={i === 1 ? 2.6 : 1.8}
      class={i === 1 ? 'text-amber-600 dark:text-amber-400' : ''}
      opacity={i === 1 ? 1 : 0.65}
    />
  {/each}
  {#each RIGHT as n}
    <circle cx={n.x} cy={n.y} r={R} fill="none" stroke="currentColor" stroke-width="1.8" />
    <text x={n.x} y={n.y + 6} text-anchor="middle" font-size="17" fill="currentColor" font-family="monospace">{n.v}</text>
  {/each}

  <text x="500" y="294" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.after}</text>

  <text x="340" y="326" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
