<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'ray tracing · raios + bvh',
          meta: 'SHADOW · REFLECTION · PRUNING',
          scene: '1 · CÂMERA, RAIOS E INTERSEÇÃO',
          camera: 'CÂMERA',
          pixel: '1 pixel',
          primary: 'raio primário',
          hit: 'interseção',
          shadow: 'sombra',
          reflection: 'reflexão',
          light: 'LUZ',
          normal: 'normal',
          legendPrimary: 'raio primário',
          legendNormal: 'normal',
          legendShadow: 'sombra',
          legendReflection: 'reflexão',
          sceneNote: 'a sombra nasce no ponto de interseção e testa se a luz é visível; a reflexão continua o raio.',
          bvh: '2 · BVH · PODA',
          root: 'RAIZ · AABB',
          rootSub: 'caixa da cena',
          leftNode: 'AABB ESQ.',
          leftNodeSub: '4 folhas',
          rightNode: 'AABB DIR.',
          rightNodeSub: '4 folhas',
          leaf: 'AABB',
          pruned: '✗ podado',
          hitLeaf: '✓ hit',
          missLeaf: 'miss',
          missLeaf2: '✗',
          pruneNote: 'o raio não cruza a AABB da esquerda:',
          pruneNote2: 'a subárvore inteira é pulada.',
          cost: 'CUSTO POR RAIO',
          brute: 'força bruta · 1M triângulos',
          bvhCost: 'BVH · ~20 testes',
          costNote1: 'a AABB é barata de testar: se o raio',
          costNote2: 'não cruza, o ramo inteiro é descartado.',
          costTag: 'O(n) → O(log n)',
          aria: 'Ray tracing em dois painéis. À esquerda, uma câmera lança um raio primário que acerta uma esfera; no ponto de interseção nascem um raio de sombra em âmbar, que vai até a luz, uma normal tracejada e um raio de reflexão em âmbar. À direita, uma árvore BVH com caixas delimitadoras AABB: a raiz liga dois nós, a subárvore esquerda é podada em âmbar porque o raio não cruza sua caixa, e a direita desce até quatro folhas, com uma folha marcada como hit. Embaixo, barras comparam um milhão de testes por raio na força bruta com cerca de vinte testes na BVH'
        }
      : {
          title: 'ray tracing · rays + bvh',
          meta: 'SHADOW · REFLECTION · PRUNING',
          scene: '1 · CAMERA, RAYS AND INTERSECTION',
          camera: 'CAMERA',
          pixel: '1 pixel',
          primary: 'primary ray',
          hit: 'intersection',
          shadow: 'shadow',
          reflection: 'reflection',
          light: 'LIGHT',
          normal: 'normal',
          legendPrimary: 'primary ray',
          legendNormal: 'normal',
          legendShadow: 'shadow ray',
          legendReflection: 'reflection ray',
          sceneNote: 'the shadow ray starts at the intersection and checks whether the light is visible; the reflection ray continues.',
          bvh: '2 · BVH · PRUNING',
          root: 'ROOT · AABB',
          rootSub: 'scene box',
          leftNode: 'LEFT AABB',
          leftNodeSub: '4 leaves',
          rightNode: 'RIGHT AABB',
          rightNodeSub: '4 leaves',
          leaf: 'AABB',
          pruned: '✗ pruned',
          hitLeaf: '✓ hit',
          missLeaf: 'miss',
          missLeaf2: '✗',
          pruneNote: 'the ray does not cross the left AABB:',
          pruneNote2: 'the whole subtree is skipped.',
          cost: 'COST PER RAY',
          brute: 'brute force · 1M triangles',
          bvhCost: 'BVH · ~20 tests',
          costNote1: 'AABB tests are cheap: if the ray',
          costNote2: 'misses, the whole branch is discarded.',
          costTag: 'O(n) → O(log n)',
          aria: 'Ray tracing in two panels. On the left, a camera shoots a primary ray that hits a sphere; at the intersection point an amber shadow ray goes to the light, a dashed normal and an amber reflection ray are spawned. On the right, a BVH tree with AABB bounding boxes: the root connects two nodes, the left subtree is pruned in amber because the ray misses its box, and the right side descends to four leaves, one marked as a hit. At the bottom, bars compare one million tests per ray in brute force with about twenty tests in the BVH'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const LEAVES = [
    { cx: 572, hot: false, pruned: true, status: T.missLeaf2 },
    { cx: 656, hot: false, pruned: true, status: T.missLeaf2 },
    { cx: 740, hot: true, pruned: false, status: T.hitLeaf },
    { cx: 824, hot: false, pruned: false, status: T.missLeaf }
  ];

  const LIGHT_RAYS = [0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x1: 400 + Math.cos(rad) * 20,
      y1: 92 + Math.sin(rad) * 20,
      x2: 400 + Math.cos(rad) * 25,
      y2: 92 + Math.sin(rad) * 25
    };
  });
</script>

<svg
  viewBox="0 0 900 620"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="ray-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="ray-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  <!-- cena -->
  <rect x="16" y="46" width="480" height="500" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="68" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.scene}</text>

  <circle cx="285" cy="265" r="80" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.3" stroke-opacity="0.55" />

  <rect x="40" y="430" width="48" height="30" rx="4" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6" />
  <circle cx="88" cy="445" r="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6" />
  <text x="64" y="474" text-anchor="middle" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.camera}</text>

  <circle cx="400" cy="92" r="16" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.3" class={AMBER} />
  {#each LIGHT_RAYS as ray}
    <line
      x1={ray.x1}
      y1={ray.y1}
      x2={ray.x2}
      y2={ray.y2}
      stroke="currentColor"
      stroke-width="1"
      class={AMBER}
      opacity="0.7"
    />
  {/each}
  <text x="400" y="128" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.light}</text>

  <!-- raio primário -->
  <line x1="96" y1="445" x2="249" y2="194" stroke="currentColor" stroke-width="1.4" marker-end="url(#ray-arrow)" />
  <text x="170" y="300" text-anchor="end" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.primary}</text>

  <rect x="138" y="366" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.7" />
  <text x="152" y="384" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.pixel}</text>

  <!-- normal, sombra e reflexão -->
  <line x1="285" y1="265" x2="244" y2="183" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.55" />
  <line x1="249" y1="194" x2="385" y2="102" stroke="currentColor" stroke-width="1.5" class={AMBER} stroke-dasharray="5 4" marker-end="url(#ray-amber)" />
  <text x="318" y="130" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.shadow}</text>

  <line x1="249" y1="194" x2="466" y2="211" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#ray-amber)" />
  <text x="350" y="232" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.reflection}</text>

  <circle cx="249" cy="194" r="4" fill="currentColor" class={AMBER} />
  <text x="232" y="180" text-anchor="end" font-size="7.5" fill="currentColor" font-family="monospace">{T.hit}</text>

  <!-- legenda da cena -->
  <line x1="32" y1="490" x2="56" y2="490" stroke="currentColor" stroke-width="1.4" marker-end="url(#ray-arrow)" />
  <text x="62" y="494" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.legendPrimary}</text>
  <line x1="170" y1="490" x2="194" y2="490" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.6" />
  <text x="200" y="494" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.legendNormal}</text>

  <line x1="32" y1="506" x2="56" y2="506" stroke="currentColor" stroke-width="1.5" class={AMBER} stroke-dasharray="5 4" marker-end="url(#ray-amber)" />
  <text x="62" y="510" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.legendShadow}</text>
  <line x1="170" y1="506" x2="194" y2="506" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#ray-amber)" />
  <text x="200" y="510" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.legendReflection}</text>

  <text x="32" y="536" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.sceneNote}</text>

  <!-- bvh -->
  <rect x="512" y="46" width="372" height="500" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="528" y="68" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.bvh}</text>

  <line x1="698" y1="124" x2="614" y2="164" stroke="currentColor" stroke-width="1.2" class={AMBER} stroke-dasharray="5 4" opacity="0.7" />
  <line x1="698" y1="124" x2="782" y2="164" stroke="currentColor" stroke-width="1.2" opacity="0.45" />
  <line x1="614" y1="204" x2="572" y2="244" stroke="currentColor" stroke-width="1" class={AMBER} stroke-dasharray="4 4" opacity="0.4" />
  <line x1="614" y1="204" x2="656" y2="244" stroke="currentColor" stroke-width="1" class={AMBER} stroke-dasharray="4 4" opacity="0.4" />
  <line x1="782" y1="204" x2="740" y2="244" stroke="currentColor" stroke-width="1" opacity="0.4" />
  <line x1="782" y1="204" x2="824" y2="244" stroke="currentColor" stroke-width="1" opacity="0.4" />

  <rect x="613" y="84" width="170" height="40" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.3" stroke-opacity="0.75" />
  <text x="698" y="100" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.root}</text>
  <text x="698" y="114" text-anchor="middle" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.rootSub}</text>

  <rect x="544" y="164" width="140" height="40" rx="7" fill="currentColor" class={AMBER} fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" />
  <text x="614" y="180" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.leftNode}</text>
  <text x="614" y="194" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.55" font-family="monospace">{T.leftNodeSub}</text>

  <rect x="712" y="164" width="140" height="40" rx="7" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="782" y="180" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" font-family="monospace">{T.rightNode}</text>
  <text x="782" y="194" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.55" font-family="monospace">{T.rightNodeSub}</text>

  <text x="614" y="324" text-anchor="middle" font-size="7" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.pruned}</text>

  {#each LEAVES as leaf}
    <rect
      x={leaf.cx - 37}
      y="244"
      width="74"
      height="66"
      rx="6"
      fill="currentColor"
      class={leaf.hot ? AMBER : leaf.pruned ? AMBER : undefined}
      fill-opacity={leaf.hot ? 0.12 : leaf.pruned ? 0.02 : 0.03}
      stroke="currentColor"
      stroke-width={leaf.hot ? 1.4 : leaf.pruned ? 0.9 : 0.9}
      stroke-opacity={leaf.pruned ? 0.45 : 0.45}
      stroke-dasharray={leaf.pruned ? '3 3' : undefined}
    />
    <text x={leaf.cx} y="260" text-anchor="middle" font-size="6.5" font-weight="700" fill="currentColor" class={leaf.hot ? AMBER : MUTED} font-family="monospace">{T.leaf}</text>
    <rect x={leaf.cx - 15} y="266" width="30" height="20" fill="none" stroke="currentColor" stroke-width="0.9" opacity={leaf.pruned ? 0.35 : 0.6} class={leaf.hot ? AMBER : undefined} />
    <path d={`M ${leaf.cx - 9} 282 L ${leaf.cx} 270 L ${leaf.cx + 9} 282 Z`} fill="currentColor" opacity={leaf.pruned ? 0.2 : 0.5} class={leaf.hot ? AMBER : undefined} />
    <text x={leaf.cx} y="302" text-anchor="middle" font-size="7" font-weight="700" fill="currentColor" class={leaf.hot ? AMBER : leaf.pruned ? AMBER : MUTED} font-family="monospace">{leaf.status}</text>
  {/each}

  <text x="528" y="344" font-size="8" letter-spacing="0.6" font-weight="700" fill="currentColor" font-family="monospace">{T.cost}</text>

  <text x="528" y="362" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.brute}</text>
  <rect x="528" y="368" width="330" height="12" rx="2" fill="currentColor" opacity="0.16" />
  <text x="528" y="390" font-size="6.5" fill="currentColor" opacity="0.4" font-family="monospace">1.000.000</text>

  <text x="528" y="406" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.bvhCost}</text>
  <rect x="528" y="412" width="30" height="12" rx="2" fill="currentColor" class={AMBER} opacity="0.6" />
  <text x="566" y="422" font-size="6.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.costTag}</text>

  <text x="528" y="448" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.costNote1}</text>
  <text x="528" y="462" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.costNote2}</text>
  <text x="528" y="484" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.pruneNote}</text>
  <text x="528" y="496" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.pruneNote2}</text>
</svg>
