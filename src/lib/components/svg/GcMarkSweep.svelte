<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'mark-sweep · alcançável vive, ilha cíclica morre',
          roots: 'RAÍZES',
          rootsSub: 'stack + globais',
          stack: 'main()',
          stackSub: 'p → obj A',
          global: 'global g',
          globalSub: '→ obj B',
          heap: 'HEAP',
          mark: 'FASE 1 · MARK',
          markSub: 'pinta o que é alcançável a partir das raízes',
          sweep: 'FASE 2 · SWEEP',
          sweepSub: 'libera o que não foi marcado',
          garbage: 'ilha cíclica inalcançável',
          garbageSub: 'ref = 1 nos dois, mas sem raiz',
          alive: 'vivo · marcado',
          dead: 'lixo · não marcado',
          note: 'sem compactação, o espaço liberado fica fragmentado; o ciclo X↔Y sobrevive ao refcount.',
          refs: 'ref=1'
        }
      : {
          title: 'mark-sweep · reachable lives, cyclic island dies',
          roots: 'ROOTS',
          rootsSub: 'stack + globals',
          stack: 'main()',
          stackSub: 'p → obj A',
          global: 'global g',
          globalSub: '→ obj B',
          heap: 'HEAP',
          mark: 'PHASE 1 · MARK',
          markSub: 'paint everything reachable from the roots',
          sweep: 'PHASE 2 · SWEEP',
          sweepSub: 'free everything that was not marked',
          garbage: 'unreachable cyclic island',
          garbageSub: 'ref = 1 on both, but no root',
          alive: 'alive · marked',
          dead: 'garbage · unmarked',
          note: 'without compaction, freed space gets fragmented; the X↔Y cycle survives refcounting.',
          refs: 'ref=1'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const LIVE = [
    { id: 'A', x: 330, y: 180 },
    { id: 'B', x: 520, y: 150 },
    { id: 'C', x: 360, y: 300 },
    { id: 'D', x: 600, y: 240 },
    { id: 'E', x: 510, y: 360 }
  ];

  const GARBAGE = [
    { id: 'X', x: 700, y: 350 },
    { id: 'Y', x: 780, y: 270 }
  ];
</script>

<svg
  viewBox="0 0 860 540"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Grafo de objetos na heap: as raízes da pilha e das globais alcançam os objetos A e B, que alcançam C, D e E, todos marcados em âmbar na fase Mark; à direita, os objetos X e Y formam um ciclo tracejado sem raiz, coletado na fase Sweep'
    : 'Heap object graph: stack and global roots reach objects A and B, which reach C, D, and E, all marked amber in the Mark phase; on the right, objects X and Y form a dashed rootless cycle that the Sweep phase collects'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="gms-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="gms-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <!-- raízes -->
  <rect x="28" y="110" width="182" height="220" rx="10" fill="currentColor" opacity="0.03" />
  <rect x="28" y="110" width="182" height="220" rx="10" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.5" />
  <text x="44" y="134" font-size="8.5" letter-spacing="1.2" fill="currentColor" opacity="0.55" font-family="monospace">{T.roots}</text>
  <text x="44" y="148" font-size="7.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.rootsSub}</text>

  <rect x="44" y="166" width="150" height="44" rx="7" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.55" />
  <text x="56" y="184" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.stack}</text>
  <text x="56" y="198" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.stackSub}</text>

  <rect x="44" y="246" width="150" height="44" rx="7" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.55" />
  <text x="56" y="264" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.global}</text>
  <text x="56" y="278" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.globalSub}</text>

  <!-- heap -->
  <rect x="236" y="90" width="596" height="340" rx="12" fill="currentColor" opacity="0.015" />
  <rect x="236" y="90" width="596" height="340" rx="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 5" opacity="0.28" />
  <text x="252" y="112" font-size="8" letter-spacing="1.2" fill="currentColor" opacity="0.4" font-family="monospace">{T.heap}</text>

  <!-- arestas das raízes -->
  <line x1="196" y1="188" x2="300" y2="182" stroke="currentColor" stroke-width="1.8" class={AMBER} marker-end="url(#gms-amber)" />
  <line x1="196" y1="268" x2="490" y2="162" stroke="currentColor" stroke-width="1.4" opacity="0.5" marker-end="url(#gms-arrow)" />

  <!-- arestas vivas -->
  <line x1="340" y1="206" x2="352" y2="272" stroke="currentColor" stroke-width="1.4" opacity="0.55" marker-end="url(#gms-arrow)" />
  <line x1="536" y1="176" x2="586" y2="214" stroke="currentColor" stroke-width="1.4" opacity="0.55" marker-end="url(#gms-arrow)" />
  <line x1="386" y1="310" x2="482" y2="350" stroke="currentColor" stroke-width="1.4" opacity="0.55" marker-end="url(#gms-arrow)" />
  <line x1="580" y1="264" x2="530" y2="338" stroke="currentColor" stroke-width="1.4" opacity="0.55" marker-end="url(#gms-arrow)" />

  <!-- ciclo inalcançável -->
  <path d="M 720 330 Q 742 306 760 290" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.55" marker-end="url(#gms-arrow)" />
  <path d="M 760 290 Q 738 326 722 332" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.55" marker-end="url(#gms-arrow)" />

  <!-- objetos vivos -->
  {#each LIVE as node}
    <circle cx={node.x} cy={node.y} r="28" fill="currentColor" class={AMBER} opacity="0.12" />
    <circle cx={node.x} cy={node.y} r="28" fill="none" stroke="currentColor" stroke-width="2" class={AMBER} />
    <text x={node.x} y={node.y + 5} text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{node.id}</text>
  {/each}

  <!-- objetos mortos -->
  {#each GARBAGE as node}
    <circle cx={node.x} cy={node.y} r="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.55" />
    <text x={node.x} y={node.y + 5} text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" opacity="0.55" font-family="monospace">{node.id}</text>
    <text x={node.x} y={node.y + 44} text-anchor="middle" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">{T.refs}</text>
  {/each}

  <text x="252" y="132" font-size="7.5" letter-spacing="1" fill="currentColor" class={AMBER} font-family="monospace">{T.mark}</text>
  <text x="252" y="146" font-size="7.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.markSub}</text>

  <text x="740" y="222" text-anchor="middle" font-size="7.5" letter-spacing="1" fill="currentColor" class={AMBER} font-family="monospace">{T.sweep}</text>
  <text x="740" y="236" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.sweepSub}</text>

  <text x="740" y="406" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" opacity="0.55" font-family="monospace">{T.garbage}</text>
  <text x="740" y="419" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">{T.garbageSub}</text>

  <circle cx="294" cy="472" r="7" fill="currentColor" class={AMBER} opacity="0.15" />
  <circle cx="294" cy="472" r="7" fill="none" stroke="currentColor" stroke-width="1.6" class={AMBER} />
  <text x="308" y="475" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{T.alive}</text>

  <circle cx="444" cy="472" r="7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.55" />
  <text x="458" y="475" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{T.dead}</text>

  <text x="430" y="512" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note}</text>
</svg>
