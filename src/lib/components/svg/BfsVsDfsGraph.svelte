<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'Mesmo grafo em largura e em profundidade',
          bfs: 'largura · fila',
          dfs: 'profundidade · pilha',
          order: 'ordem',
          queue: 'fila',
          stack: 'pilha',
          note: 'âmbar: o vértice visitado no passo'
        }
      : {
          title: 'Same graph breadth-first and depth-first',
          bfs: 'breadth · queue',
          dfs: 'depth · stack',
          order: 'order',
          queue: 'queue',
          stack: 'stack',
          note: 'amber: the vertex visited at the step'
        };
</script>

<svg
  viewBox="0 0 640 340"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Grafo de quatro vértices à esquerda visitado em largura e à direita visitado em profundidade, com fila e pilha'
    : 'Four-vertex graph on the left visited breadth-first and on the right depth-first, with queue and stack'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="bvd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <!-- left graph: BFS -->
  <text x="160" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.bfs}</text>
  <line x1="160" y1="78" x2="100" y2="140" stroke="currentColor" stroke-width="1.6" opacity="0.7" />
  <line x1="160" y1="78" x2="220" y2="140" stroke="currentColor" stroke-width="1.6" opacity="0.7" />
  <line x1="100" y1="140" x2="160" y2="204" stroke="currentColor" stroke-width="1.6" opacity="0.7" />
  <line x1="220" y1="140" x2="160" y2="204" stroke="currentColor" stroke-width="1.6" opacity="0.7" />

  <circle cx="160" cy="78" r="22" fill="none" stroke="currentColor" stroke-width="2.4" class="text-amber-600 dark:text-amber-400" />
  <text x="160" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" font-family="monospace">1</text>
  <circle cx="100" cy="140" r="22" fill="none" stroke="currentColor" stroke-width="2.4" class="text-amber-600 dark:text-amber-400" />
  <text x="100" y="146" text-anchor="middle" font-size="15" fill="currentColor" font-family="monospace">2</text>
  <circle cx="220" cy="140" r="22" fill="none" stroke="currentColor" stroke-width="2.4" class="text-amber-600 dark:text-amber-400" />
  <text x="220" y="146" text-anchor="middle" font-size="15" fill="currentColor" font-family="monospace">3</text>
  <circle cx="160" cy="204" r="22" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="160" y="210" text-anchor="middle" font-size="15" fill="currentColor" font-family="monospace">4</text>

  <text x="160" y="258" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7" font-family="monospace">{T.order}: 1, 2, 3, 4</text>
  <text x="160" y="278" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65" font-family="monospace">{T.queue}: 1 → 2 → 3 → 4</text>

  <!-- right graph: DFS -->
  <text x="480" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.dfs}</text>
  <line x1="480" y1="78" x2="420" y2="140" stroke="currentColor" stroke-width="1.6" opacity="0.7" />
  <line x1="480" y1="78" x2="540" y2="140" stroke="currentColor" stroke-width="1.6" opacity="0.7" />
  <line x1="420" y1="140" x2="480" y2="204" stroke="currentColor" stroke-width="1.6" opacity="0.7" />
  <line x1="540" y1="140" x2="480" y2="204" stroke="currentColor" stroke-width="1.6" opacity="0.7" />

  <circle cx="480" cy="78" r="22" fill="none" stroke="currentColor" stroke-width="2.4" class="text-amber-600 dark:text-amber-400" />
  <text x="480" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" font-family="monospace">1</text>
  <circle cx="420" cy="140" r="22" fill="none" stroke="currentColor" stroke-width="2.4" class="text-amber-600 dark:text-amber-400" />
  <text x="420" y="146" text-anchor="middle" font-size="15" fill="currentColor" font-family="monospace">2</text>
  <circle cx="480" cy="204" r="22" fill="none" stroke="currentColor" stroke-width="2.4" class="text-amber-600 dark:text-amber-400" />
  <text x="480" y="210" text-anchor="middle" font-size="15" fill="currentColor" font-family="monospace">4</text>
  <circle cx="540" cy="140" r="22" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="540" y="146" text-anchor="middle" font-size="15" fill="currentColor" font-family="monospace">3</text>

  <text x="480" y="258" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7" font-family="monospace">{T.order}: 1, 2, 4, 3</text>
  <text x="480" y="278" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65" font-family="monospace">{T.stack}: 1 → 2 → 4 ⟲ 3</text>

  <line x1="320" y1="44" x2="320" y2="296" stroke="currentColor" stroke-width="1" opacity="0.18" />
  <text x="320" y="322" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
