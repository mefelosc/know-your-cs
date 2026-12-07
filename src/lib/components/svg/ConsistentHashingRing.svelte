<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'hash consistente · anel 0 … 2³²−1',
          move: '1/K DAS CHAVES SE MOVE',
          intro1: 'cada chave pertence ao próximo nó no sentido horário.',
          intro2: 'adicionar ou remover um nó move só as chaves vizinhas.',
          keysTitle: 'CHAVES → DONO',
          removeTitle: 'REMOVER N3',
          removeSub: 'k4 e k5 migram para N1; 2/6 = 1/3 das chaves',
          removeSub2: 'as outras 4 ficam onde estão',
          before: 'ANTES',
          after: 'DEPOIS',
          note1: 'só 1/k das chaves muda de dono; o resto fica.',
          note2: 'nós virtuais espalham cada nó em várias posições.',
          note3: 'sem hash consistente, quase tudo remapearia.',
          clockwise: '↻ sentido horário · chave → próximo nó',
          wrap: '0 e 2³²−1 são o mesmo ponto do anel',
          key: 'chave',
          vnode: 'nó virtual',
          pnode: 'nó físico',
          k1: 'k1 → N1',
          k2: 'k2 → N2a · N2',
          k3: 'k3 → N2a · N2',
          k4: 'k4 → N3a · N3',
          k5: 'k5 → N3a · N3',
          k6: 'k6 → N1a · N1'
        }
      : {
          title: 'consistent hashing · ring 0 … 2³²−1',
          move: '1/K OF THE KEYS MOVE',
          intro1: 'each key belongs to the next node clockwise.',
          intro2: 'adding or removing a node moves only its neighbor keys.',
          keysTitle: 'KEYS → OWNER',
          removeTitle: 'REMOVE N3',
          removeSub: 'k4 and k5 move to N1; 2/6 = 1/3 of the keys',
          removeSub2: 'the other 4 stay where they are',
          before: 'BEFORE',
          after: 'AFTER',
          note1: 'only 1/k of the keys changes owner; the rest stays.',
          note2: 'virtual nodes spread each node across several positions.',
          note3: 'without consistent hashing, almost everything would remap.',
          clockwise: '↻ clockwise · key → next node',
          wrap: '0 and 2³²−1 are the same ring point',
          key: 'key',
          vnode: 'virtual node',
          pnode: 'physical node',
          k1: 'k1 → N1',
          k2: 'k2 → N2a · N2',
          k3: 'k3 → N2a · N2',
          k4: 'k4 → N3a · N3',
          k5: 'k5 → N3a · N3',
          k6: 'k6 → N1a · N1'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const CX = 300;
  const CY = 315;
  const R = 180;

  const PHYS = [
    { id: 'N1', angle: 25 },
    { id: 'N2', angle: 145 },
    { id: 'N3', angle: 265 }
  ];

  const VNODES = [
    { id: 'N1a', angle: 5 },
    { id: 'N1b', angle: 45 },
    { id: 'N2a', angle: 125 },
    { id: 'N2b', angle: 165 },
    { id: 'N3a', angle: 245 },
    { id: 'N3b', angle: 285 }
  ];

  const KEYS = [
    { id: 'k1', label: T.k1, angle: 20, target: 25, hot: false },
    { id: 'k2', label: T.k2, angle: 60, target: 125, hot: false },
    { id: 'k3', label: T.k3, angle: 110, target: 125, hot: false },
    { id: 'k4', label: T.k4, angle: 190, target: 245, hot: true },
    { id: 'k5', label: T.k5, angle: 225, target: 245, hot: true },
    { id: 'k6', label: T.k6, angle: 330, target: 365, hot: false }
  ];

  function pt(angleDeg: number, radius: number) {
    const a = (angleDeg * Math.PI) / 180;
    return { x: CX + radius * Math.sin(a), y: CY - radius * Math.cos(a) };
  }

  function arcPath(from: number, to: number, radius: number) {
    const a = pt(from, radius);
    const b = pt(to, radius);
    const large = to - from > 180 ? 1 : 0;
    return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${radius} ${radius} 0 ${large} 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
  }

  $: physViews = PHYS.map((node) => {
    const dot = pt(node.angle, R);
    const pill = pt(node.angle, 222);
    return { ...node, dot, pill };
  });

  $: vnodeViews = VNODES.map((node) => {
    const dot = pt(node.angle, R);
    const label = pt(node.angle, 153);
    return { ...node, dot, label };
  });

  $: keyViews = KEYS.map((key) => {
    const dot = pt(key.angle, 150);
    const label = pt(key.angle, 128);
    return { ...key, dot, label, arc: arcPath(key.angle, key.target, 172) };
  });

  $: ticks = Array.from({ length: 12 }, (_, i) => {
    const a = pt(i * 30, 180);
    const b = pt(i * 30, 185);
    return { a, b };
  });
</script>

<svg
  viewBox="0 0 940 600"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Anel de hash consistente de 0 a 2 elevado a 32 menos 1. Três nós físicos N1, N2 e N3 e seis nós virtuais ocupam posições no anel; seis chaves âmbar apontam para o próximo nó no sentido horário. O painel à direita mostra que remover N3 move apenas as chaves k4 e k5, um terço do total, enquanto as demais permanecem nos mesmos donos'
    : 'Consistent hashing ring from 0 to 2 to the 32 minus 1. Three physical nodes N1, N2 and N3 and six virtual nodes occupy positions on the ring; six amber keys point to the next node clockwise. The panel on the right shows that removing N3 moves only keys k4 and k5, one third of the total, while the others keep their owners'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="ring-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="916" y="28" text-anchor="end" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.move}</text>

  <!-- anel -->
  <circle cx={CX} cy={CY} r={R} fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.55" />
  {#each ticks as tick}
    <line x1={tick.a.x} y1={tick.a.y} x2={tick.b.x} y2={tick.b.y} stroke="currentColor" stroke-width="1" opacity="0.25" />
  {/each}
  <text x={CX} y="122" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">0 ≡ 2³²</text>

  <!-- arcos das chaves até o dono -->
  {#each keyViews as key}
    <path d={key.arc} fill="none" stroke="currentColor" stroke-width={key.hot ? 1.6 : 1.1} class={AMBER} opacity={key.hot ? 0.9 : 0.45} marker-end="url(#ring-amber)" />
  {/each}

  <!-- nós virtuais -->
  {#each vnodeViews as node}
    <circle cx={node.dot.x} cy={node.dot.y} r="3.5" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.65" />
    <text x={node.label.x} y={node.label.y + 2} text-anchor="middle" font-size="7" fill="currentColor" opacity="0.62" font-family="monospace">{node.id}</text>
  {/each}

  <!-- chaves -->
  {#each keyViews as key}
    <circle
      cx={key.dot.x}
      cy={key.dot.y}
      r="4"
      fill="currentColor"
      class={AMBER}
      fill-opacity={key.hot ? 0.85 : 0.35}
      stroke="currentColor"
      stroke-width={key.hot ? 1.2 : 0.9}
    />
    <text x={key.label.x} y={key.label.y + 2} text-anchor="middle" font-size="8" font-weight={key.hot ? '700' : '400'} fill="currentColor" class={key.hot ? AMBER : MUTED} font-family="monospace">{key.id}</text>
  {/each}

  <!-- nós físicos -->
  {#each physViews as node}
    <circle cx={node.dot.x} cy={node.dot.y} r="6" fill="currentColor" opacity="0.8" />
    <rect x={node.pill.x - 29} y={node.pill.y - 13} width="58" height="26" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1" />
    <text x={node.pill.x} y={node.pill.y + 4} text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{node.id}</text>
  {/each}

  <text x={CX} y="542" text-anchor="middle" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.clockwise}</text>
  <text x={CX} y="560" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.wrap}</text>

  <!-- painel direito -->
  <rect x="520" y="56" width="400" height="464" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="536" y="80" font-size="9" letter-spacing="1" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.move}</text>
  <text x="536" y="104" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.intro1}</text>
  <text x="536" y="120" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.intro2}</text>

  <text x="536" y="148" font-size="7.5" letter-spacing="1" fill="currentColor" opacity="0.5" font-family="monospace">{T.keysTitle}</text>
  <text x="536" y="172" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.k1}</text>
  <text x="710" y="172" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.k4}</text>
  <text x="536" y="192" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.k2}</text>
  <text x="710" y="192" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.k5}</text>
  <text x="536" y="212" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.k3}</text>
  <text x="710" y="212" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.k6}</text>

  <rect x="536" y="236" width="368" height="64" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" stroke-opacity="0.5" />
  <text x="548" y="256" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.removeTitle}</text>
  <text x="548" y="272" font-size="7.5" fill="currentColor" class={AMBER} font-family="monospace">{T.removeSub}</text>
  <text x="548" y="287" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.removeSub2}</text>

  <!-- distribuição antes -->
  <text x="536" y="322" font-size="7.5" letter-spacing="0.8" fill="currentColor" opacity="0.55" font-family="monospace">{T.before}</text>
  <rect x="590" y="312" width="104.67" height="16" rx="3" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.4" />
  <rect x="694.67" y="312" width="104.67" height="16" rx="3" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.4" />
  <rect x="799.33" y="312" width="104.67" height="16" rx="3" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.4" />
  <text x="642" y="323" text-anchor="middle" font-size="6.5" fill="currentColor" opacity="0.6" font-family="monospace">N1 · 2</text>
  <text x="747" y="323" text-anchor="middle" font-size="6.5" fill="currentColor" opacity="0.6" font-family="monospace">N2 · 2</text>
  <text x="851" y="323" text-anchor="middle" font-size="6.5" fill="currentColor" opacity="0.6" font-family="monospace">N3 · 2</text>

  <!-- distribuição depois -->
  <text x="536" y="360" font-size="7.5" letter-spacing="0.8" fill="currentColor" opacity="0.55" font-family="monospace">{T.after}</text>
  <rect x="590" y="350" width="209.33" height="16" rx="3" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.4" />
  <rect x="694.67" y="350" width="104.66" height="16" rx="3" fill="currentColor" class={AMBER} fill-opacity="0.22" stroke="currentColor" stroke-width="1" stroke-opacity="0.8" />
  <rect x="799.33" y="350" width="104.67" height="16" rx="3" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.4" />
  <text x="642" y="361" text-anchor="middle" font-size="6.5" fill="currentColor" opacity="0.6" font-family="monospace">N1 · 4</text>
  <text x="747" y="361" text-anchor="middle" font-size="6.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">+2</text>
  <text x="851" y="361" text-anchor="middle" font-size="6.5" fill="currentColor" opacity="0.6" font-family="monospace">N2 · 2</text>

  <text x="536" y="392" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="536" y="410" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>
  <text x="536" y="428" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.note3}</text>

  <circle cx="542" cy="466" r="3.5" fill="currentColor" class={AMBER} opacity="0.7" />
  <text x="552" y="469" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.key}</text>
  <circle cx="620" cy="466" r="3.5" fill="none" stroke="currentColor" stroke-width="1" opacity="0.6" />
  <text x="630" y="469" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.vnode}</text>
  <rect x="740" y="459" width="14" height="14" rx="3" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="0.9" />
  <text x="760" y="469" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.pnode}</text>
</svg>
