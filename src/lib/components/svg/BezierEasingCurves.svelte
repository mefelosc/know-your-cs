<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'bézier · curvas de easing',
          meta: 'CUBIC-BEZIER(x1, y1, x2, y2)',
          bezier: '1 · BÉZIER CÚBICA · 4 PONTOS DE CONTROLE',
          time: 'tempo →',
          progress: 'progresso',
          formula: 'B(t) = (1−t)³·P0 + 3(1−t)²t·P1 + 3(1−t)t²·P2 + t³·P3',
          css: 'CSS: cubic-bezier(0.40, 0, 0.62, 1)',
          bezierNote: 'as alças puxam a curva; sem P1 e P2 ela vira reta.',
          profiles: '2 · TRÊS PERFIS DE EASING',
          linear: 'LINEAR',
          linearSub: 'cubic-bezier(0, 0, 1, 1)',
          linear1: 'velocidade constante:',
          linear2: 'mecânico, sem alma.',
          linear3: 'bom para progresso.',
          ease: 'EASE-IN-OUT',
          easeSub: 'cubic-bezier(0.42, 0, 0.58, 1)',
          ease1: 'acelera e freia:',
          ease2: 'movimento natural.',
          ease3: 'padrão de UI.',
          over: 'OVERSHOOT',
          overSub: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          over1: 'passa do alvo e volta:',
          over2: 'elástico, com energia.',
          over3: 'use com moderação.',
          note: 'easing é uma função do tempo: entra 0, sai 1.',
          foot: 'a mesma curva serve para CSS, jogos e animação de UI: o que muda é só a duração.',
          aria: 'Curvas de Bézier em dois painéis. À esquerda, uma curva cúbica em âmbar sobe de P0 na origem até P3 no topo, com os pontos de controle P1 e P2 ligados por alças tangentes tracejadas e a fórmula completa. À direita, três mini-gráficos de easing: linear em diagonal, ease-in-out em âmbar com forma de S, e overshoot, que ultrapassa a linha de destino e volta. Cada perfil traz seu cubic-bezier'
        }
      : {
          title: 'bézier · easing curves',
          meta: 'CUBIC-BEZIER(x1, y1, x2, y2)',
          bezier: '1 · CUBIC BÉZIER · 4 CONTROL POINTS',
          time: 'time →',
          progress: 'progress',
          formula: 'B(t) = (1−t)³·P0 + 3(1−t)²t·P1 + 3(1−t)t²·P2 + t³·P3',
          css: 'CSS: cubic-bezier(0.40, 0, 0.62, 1)',
          bezierNote: 'the handles pull the curve; without P1 and P2 it becomes a straight line.',
          profiles: '2 · THREE EASING PROFILES',
          linear: 'LINEAR',
          linearSub: 'cubic-bezier(0, 0, 1, 1)',
          linear1: 'constant speed:',
          linear2: 'mechanical, lifeless.',
          linear3: 'fine for progress.',
          ease: 'EASE-IN-OUT',
          easeSub: 'cubic-bezier(0.42, 0, 0.58, 1)',
          ease1: 'accelerates and brakes:',
          ease2: 'natural motion.',
          ease3: 'the UI default.',
          over: 'OVERSHOOT',
          overSub: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          over1: 'goes past the target and back:',
          over2: 'springy, with energy.',
          over3: 'use sparingly.',
          note: 'easing is a function of time: in goes 0, out comes 1.',
          foot: 'the same curve works for CSS, games and UI animation: only the duration changes.',
          aria: 'Bézier curves in two panels. On the left, an amber cubic curve rises from P0 at the origin to P3 at the top, with control points P1 and P2 connected by dashed tangent handles and the full formula. On the right, three easing mini charts: linear on a diagonal, ease-in-out in amber with an S shape, and overshoot, which goes past the target line and comes back. Each profile shows its cubic-bezier'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const GRID_X = [145.5, 227, 308.5];
  const GRID_Y = [340.5, 259, 177.5];
</script>

<svg
  viewBox="0 0 900 620"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  <!-- bezier -->
  <rect x="16" y="46" width="436" height="482" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="68" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.bezier}</text>

  {#each GRID_X as gx}
    <line x1={gx} y1="96" x2={gx} y2="422" stroke="currentColor" stroke-width="0.7" opacity="0.06" />
  {/each}
  {#each GRID_Y as gy}
    <line x1="64" y1={gy} x2="390" y2={gy} stroke="currentColor" stroke-width="0.7" opacity="0.06" />
  {/each}

  <line x1="64" y1="422" x2="390" y2="422" stroke="currentColor" stroke-width="1" opacity="0.3" />
  <line x1="64" y1="96" x2="64" y2="422" stroke="currentColor" stroke-width="1" opacity="0.3" />

  <line x1="84" y1="404" x2="198" y2="404" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.35" />
  <line x1="198" y1="404" x2="262" y2="112" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.35" />
  <line x1="262" y1="112" x2="372" y2="112" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.35" />

  <path d="M 84 404 C 198 404, 262 112, 372 112" fill="none" stroke="currentColor" stroke-width="2.4" class={AMBER} />

  <circle cx="84" cy="404" r="4" fill="currentColor" opacity="0.75" />
  <circle cx="198" cy="404" r="5" fill="currentColor" class={AMBER} fill-opacity="0.25" stroke="currentColor" stroke-width="1.4" />
  <circle cx="262" cy="112" r="5" fill="currentColor" class={AMBER} fill-opacity="0.25" stroke="currentColor" stroke-width="1.4" />
  <circle cx="372" cy="112" r="4" fill="currentColor" opacity="0.75" />

  <text x="78" y="392" text-anchor="end" font-size="7.5" font-weight="700" fill="currentColor" font-family="monospace">P0</text>
  <text x="198" y="390" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">P1</text>
  <text x="262" y="130" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">P2</text>
  <text x="378" y="106" font-size="7.5" font-weight="700" fill="currentColor" font-family="monospace">P3</text>

  <text x="64" y="438" text-anchor="middle" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">0</text>
  <text x="390" y="438" text-anchor="middle" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">1</text>
  <text x="227" y="454" text-anchor="middle" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.time}</text>
  <text x="46" y="259" text-anchor="middle" font-size="7" fill="currentColor" class={MUTED} font-family="monospace" transform="rotate(-90 46 259)">{T.progress}</text>

  <text x="32" y="478" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.formula}</text>
  <text x="32" y="496" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.css}</text>
  <text x="32" y="514" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.bezierNote}</text>

  <!-- perfis -->
  <rect x="468" y="46" width="416" height="482" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="484" y="68" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.profiles}</text>

  <!-- linear -->
  <line x1="490" y1="202" x2="600" y2="202" stroke="currentColor" stroke-width="0.8" opacity="0.25" />
  <line x1="490" y1="92" x2="600" y2="92" stroke="currentColor" stroke-width="0.8" stroke-dasharray="4 3" opacity="0.3" />
  <line x1="490" y1="202" x2="490" y2="92" stroke="currentColor" stroke-width="0.8" opacity="0.2" />
  <text x="484" y="96" text-anchor="end" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">1</text>
  <text x="484" y="206" text-anchor="end" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">0</text>
  <path d="M 494 198 L 596 96" fill="none" stroke="currentColor" stroke-width="2" opacity="0.8" />
  <text x="622" y="116" font-size="9" font-weight="700" letter-spacing="0.5" fill="currentColor" font-family="monospace">{T.linear}</text>
  <text x="622" y="132" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.linearSub}</text>
  <text x="622" y="152" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.linear1}</text>
  <text x="622" y="166" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.linear2}</text>
  <text x="622" y="180" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">{T.linear3}</text>

  <!-- ease-in-out -->
  <line x1="490" y1="348" x2="600" y2="348" stroke="currentColor" stroke-width="0.8" opacity="0.25" />
  <line x1="490" y1="238" x2="600" y2="238" stroke="currentColor" stroke-width="0.8" stroke-dasharray="4 3" opacity="0.3" />
  <line x1="490" y1="348" x2="490" y2="238" stroke="currentColor" stroke-width="0.8" opacity="0.2" />
  <path d="M 494 344 C 540 344, 550 242, 596 242" fill="none" stroke="currentColor" stroke-width="2.2" class={AMBER} />
  <text x="622" y="262" font-size="9" font-weight="700" letter-spacing="0.5" fill="currentColor" class={AMBER} font-family="monospace">{T.ease}</text>
  <text x="622" y="278" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.easeSub}</text>
  <text x="622" y="298" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.ease1}</text>
  <text x="622" y="312" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.ease2}</text>
  <text x="622" y="326" font-size="7" fill="currentColor" class={AMBER} font-family="monospace">{T.ease3}</text>

  <!-- overshoot -->
  <line x1="490" y1="494" x2="600" y2="494" stroke="currentColor" stroke-width="0.8" opacity="0.25" />
  <line x1="490" y1="384" x2="600" y2="384" stroke="currentColor" stroke-width="0.8" stroke-dasharray="4 3" opacity="0.3" />
  <line x1="490" y1="494" x2="490" y2="384" stroke="currentColor" stroke-width="0.8" opacity="0.2" />
  <path d="M 494 490 C 530 482, 544 366, 574 372 C 590 376, 592 384, 596 384" fill="none" stroke="currentColor" stroke-width="2" opacity="0.8" />
  <text x="622" y="408" font-size="9" font-weight="700" letter-spacing="0.5" fill="currentColor" font-family="monospace">{T.over}</text>
  <text x="622" y="424" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.overSub}</text>
  <text x="622" y="444" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.over1}</text>
  <text x="622" y="458" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.over2}</text>
  <text x="622" y="472" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">{T.over3}</text>

  <text x="484" y="516" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note}</text>

  <text x="32" y="556" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.foot}</text>
</svg>
