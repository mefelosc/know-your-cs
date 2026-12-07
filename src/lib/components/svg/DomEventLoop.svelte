<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'event loop & render pipeline · browser',
          meta: '60 FPS · 16,7 MS POR FRAME',
          render: '1 · RENDER PIPELINE · DO DOM AOS PIXELS',
          renderRight: '16,7 ms por frame',
          dom: 'DOM TREE',
          domSub: 'html › body › div',
          domSub2: 'nós + atributos',
          domSub3: 'parse do HTML',
          cssom: 'CSSOM',
          cssomSub: 'body { … }',
          cssomSub2: 'regras por seletor',
          cssomSub3: 'cascata + herança',
          renderTree: 'RENDER TREE',
          renderTreeSub: 'DOM × CSSOM',
          renderTreeSub2: 'só nós visíveis',
          renderTreeSub3: 'cada nó = 1 box',
          renderTreeSub4: 'display:none fica fora',
          layout: 'LAYOUT',
          layoutSub: 'reflow',
          layoutSub2: 'x · y · largura',
          layoutSub3: 'altura de cada box',
          layoutSub4: 'árvore de caixas',
          paint: 'PAINT',
          paintSub: 'pixels',
          paintSub2: 'camadas',
          paintSub3: 'rasterização',
          paintSub4: 'GPU acelera',
          composite: 'COMPOSITE',
          compositeSub: 'camadas',
          compositeSub2: 'prontas',
          compositeSub3: '→ tela',
          renderNote: 'DOM + CSSOM são recalculados só quando o estilo muda; layout e paint rodam a cada frame que precisa atualizar.',
          loop: '2 · EVENT LOOP · UMA THREAD, UMA PILHA',
          loopRight: 'microtasks antes do render',
          stack: 'CALL STACK',
          stackMain: 'main()',
          stackClick: 'onClick()',
          stackState: 'setState()',
          stackRender: 'render()',
          stackNote: 'LIFO · 1 tarefa por vez',
          webApis: 'WEB APIs',
          webApisSub1: 'setTimeout · fetch',
          webApisSub2: 'DOM events · timers',
          webApisSub3: 'I/O assíncrono',
          micro: 'MICROTASK QUEUE',
          microSub1: 'Promise.then()',
          microSub2: 'await · queueMicrotask',
          task: 'TASK QUEUE',
          taskSub1: 'setTimeout(fn)',
          taskSub2: 'click · message',
          loopLabel: 'event loop · pega a próxima tarefa quando a pilha esvazia',
          budget: 'FRAME BUDGET · 60 FPS',
          budgetBig: '16,7 ms',
          budgetSub: '≈ 60 quadros por segundo',
          segJs: 'JS 6',
          segCss: 'CSS 2',
          segLayout: 'layout 3',
          segPaint: 'paint 4',
          segIdle: 'idle',
          tick0: '0 ms',
          tickEnd: '16,7 ms',
          callout1: '16,7 ms = orçamento do frame',
          callout2: 'estourou? o frame é perdido → jank',
          budgetNote: 'microtasks drenam antes de pintar.',
          footer: 'a pilha executa uma coisa por vez; o render só acontece entre tarefas — por isso uma tarefa longa trava a tela.',
          aria: 'Fluxo do navegador em dois painéis. No primeiro, a árvore DOM e a árvore CSSOM convergem para a render tree, que passa por layout, paint e composite até a tela. No segundo, o event loop mostra a call stack com main, onClick, setState e render; as Web APIs entregam callbacks para a microtask queue, que drena antes do render, e para a task queue; à direita, uma barra âmbar marca o orçamento de 16,7 ms de cada frame a 60 fps'
        }
      : {
          title: 'event loop & render pipeline · browser',
          meta: '60 FPS · 16.7 MS PER FRAME',
          render: '1 · RENDER PIPELINE · DOM TO PIXELS',
          renderRight: '16.7 ms per frame',
          dom: 'DOM TREE',
          domSub: 'html › body › div',
          domSub2: 'nodes + attributes',
          domSub3: 'HTML parsing',
          cssom: 'CSSOM',
          cssomSub: 'body { … }',
          cssomSub2: 'rules per selector',
          cssomSub3: 'cascade + inheritance',
          renderTree: 'RENDER TREE',
          renderTreeSub: 'DOM × CSSOM',
          renderTreeSub2: 'visible nodes only',
          renderTreeSub3: 'each node = 1 box',
          renderTreeSub4: 'display:none is left out',
          layout: 'LAYOUT',
          layoutSub: 'reflow',
          layoutSub2: 'x · y · width',
          layoutSub3: 'height of each box',
          layoutSub4: 'box tree',
          paint: 'PAINT',
          paintSub: 'pixels',
          paintSub2: 'layers',
          paintSub3: 'rasterization',
          paintSub4: 'GPU speeds it up',
          composite: 'COMPOSITE',
          compositeSub: 'finished',
          compositeSub2: 'layers',
          compositeSub3: '→ screen',
          renderNote: 'DOM + CSSOM are recomputed only when style changes; layout and paint run on every frame that needs an update.',
          loop: '2 · EVENT LOOP · ONE THREAD, ONE STACK',
          loopRight: 'microtasks before render',
          stack: 'CALL STACK',
          stackMain: 'main()',
          stackClick: 'onClick()',
          stackState: 'setState()',
          stackRender: 'render()',
          stackNote: 'LIFO · one task at a time',
          webApis: 'WEB APIs',
          webApisSub1: 'setTimeout · fetch',
          webApisSub2: 'DOM events · timers',
          webApisSub3: 'async I/O',
          micro: 'MICROTASK QUEUE',
          microSub1: 'Promise.then()',
          microSub2: 'await · queueMicrotask',
          task: 'TASK QUEUE',
          taskSub1: 'setTimeout(fn)',
          taskSub2: 'click · message',
          loopLabel: 'event loop · takes the next task when the stack is empty',
          budget: 'FRAME BUDGET · 60 FPS',
          budgetBig: '16.7 ms',
          budgetSub: '≈ 60 frames per second',
          segJs: 'JS 6',
          segCss: 'CSS 2',
          segLayout: 'layout 3',
          segPaint: 'paint 4',
          segIdle: 'idle',
          tick0: '0 ms',
          tickEnd: '16.7 ms',
          callout1: '16.7 ms = the frame budget',
          callout2: 'overran? the frame is lost → jank',
          budgetNote: 'microtasks drain before paint.',
          footer: 'the stack runs one thing at a time; render only happens between tasks — that is why a long task freezes the screen.',
          aria: 'Browser flow in two panels. In the first, the DOM tree and the CSSOM tree merge into the render tree, which goes through layout, paint and composite to the screen. In the second, the event loop shows the call stack holding main, onClick, setState and render; Web APIs hand callbacks to the microtask queue, which drains before rendering, and to the task queue; on the right, an amber bar marks the 16.7 ms budget of each frame at 60 fps'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const SEGMENTS = [
    { key: 'js', w: 90, x: 604, tone: 0.32 },
    { key: 'css', w: 30, x: 694, tone: 0.2 },
    { key: 'layout', w: 45, x: 724, tone: 0.26 },
    { key: 'paint', w: 60, x: 769, tone: 0.5 },
    { key: 'idle', w: 26, x: 829, tone: 0.06 }
  ];
</script>

<svg
  viewBox="0 0 900 620"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="dom-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="dom-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  <!-- painel 1: pipeline de render -->
  <rect x="16" y="46" width="868" height="250" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="68" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.render}</text>
  <text x="868" y="68" text-anchor="end" font-size="8" fill="currentColor" class={AMBER} font-family="monospace">{T.renderRight}</text>

  <rect x="32" y="88" width="156" height="78" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="110" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.dom}</text>
  <text x="110" y="129" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{T.domSub}</text>
  <text x="110" y="143" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.domSub2}</text>
  <text x="110" y="156" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.domSub3}</text>

  <rect x="32" y="190" width="156" height="78" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="110" y="214" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.cssom}</text>
  <text x="110" y="231" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{T.cssomSub}</text>
  <text x="110" y="245" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.cssomSub2}</text>
  <text x="110" y="258" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.cssomSub3}</text>

  <rect x="246" y="120" width="164" height="112" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4" stroke-opacity="0.7" />
  <text x="328" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.renderTree}</text>
  <text x="328" y="163" text-anchor="middle" font-size="8" fill="currentColor" class={AMBER} font-family="monospace">{T.renderTreeSub}</text>
  <text x="328" y="179" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.renderTreeSub2}</text>
  <text x="328" y="195" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.renderTreeSub3}</text>
  <text x="328" y="211" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.renderTreeSub4}</text>

  <rect x="452" y="120" width="144" height="112" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="524" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.layout}</text>
  <text x="524" y="163" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{T.layoutSub}</text>
  <text x="524" y="179" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.layoutSub2}</text>
  <text x="524" y="195" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.layoutSub3}</text>
  <text x="524" y="211" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.layoutSub4}</text>

  <rect x="616" y="120" width="140" height="112" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="686" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.paint}</text>
  <text x="686" y="163" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.paintSub}</text>
  <text x="686" y="179" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.paintSub2}</text>
  <text x="686" y="195" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.paintSub3}</text>
  <text x="686" y="211" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.paintSub4}</text>

  <rect x="788" y="120" width="88" height="112" rx="9" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.4" stroke-dasharray="4 3" />
  <text x="832" y="146" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" font-family="monospace">{T.composite}</text>
  <text x="832" y="164" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.compositeSub}</text>
  <text x="832" y="178" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.compositeSub2}</text>
  <text x="832" y="194" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.compositeSub3}</text>

  <line x1="188" y1="127" x2="246" y2="156" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#dom-arrow)" />
  <line x1="188" y1="229" x2="246" y2="198" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#dom-arrow)" />
  <line x1="410" y1="176" x2="452" y2="176" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#dom-arrow)" />
  <line x1="596" y1="176" x2="616" y2="176" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#dom-arrow)" />
  <line x1="756" y1="176" x2="788" y2="176" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#dom-arrow)" />

  <text x="32" y="282" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.renderNote}</text>

  <!-- painel 2: event loop -->
  <rect x="16" y="312" width="868" height="294" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="334" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.loop}</text>
  <text x="868" y="334" text-anchor="end" font-size="8" fill="currentColor" class={AMBER} font-family="monospace">{T.loopRight}</text>

  <rect x="40" y="352" width="150" height="186" rx="9" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.4" />
  <text x="115" y="374" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="0.5" fill="currentColor" font-family="monospace">{T.stack}</text>
  <rect x="50" y="386" width="130" height="30" rx="5" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4" />
  <text x="115" y="405" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.7" font-family="monospace">{T.stackMain}</text>
  <rect x="50" y="420" width="130" height="30" rx="5" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4" />
  <text x="115" y="439" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.7" font-family="monospace">{T.stackClick}</text>
  <rect x="50" y="454" width="130" height="30" rx="5" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4" />
  <text x="115" y="473" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.7" font-family="monospace">{T.stackState}</text>
  <rect x="50" y="488" width="130" height="30" rx="5" fill="currentColor" class={AMBER} fill-opacity="0.1" stroke="currentColor" stroke-width="1.3" />
  <text x="115" y="507" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.stackRender}</text>
  <text x="115" y="528" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.stackNote}</text>

  <rect x="228" y="352" width="160" height="84" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <text x="308" y="374" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="0.5" fill="currentColor" font-family="monospace">{T.webApis}</text>
  <text x="308" y="391" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.webApisSub1}</text>
  <text x="308" y="406" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.webApisSub2}</text>
  <text x="308" y="421" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.webApisSub3}</text>

  <rect x="228" y="462" width="160" height="72" rx="9" fill="currentColor" class={AMBER} fill-opacity="0.05" stroke="currentColor" stroke-width="1.3" />
  <text x="308" y="484" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.micro}</text>
  <text x="308" y="501" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.microSub1}</text>
  <text x="308" y="516" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.microSub2}</text>

  <rect x="414" y="462" width="160" height="72" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <text x="494" y="484" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.task}</text>
  <text x="494" y="501" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.taskSub1}</text>
  <text x="494" y="516" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.taskSub2}</text>

  <line x1="190" y1="370" x2="228" y2="370" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#dom-arrow)" />
  <path d="M 268 436 V 462" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#dom-arrow)" />
  <path d="M 308 436 V 448 H 494 V 462" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#dom-arrow)" />
  <line x1="228" y1="486" x2="190" y2="486" stroke="currentColor" stroke-width="1.3" class={AMBER} marker-end="url(#dom-amber)" />
  <path d="M 494 534 V 566 H 115 V 538" fill="none" stroke="currentColor" stroke-width="1.4" class={AMBER} marker-end="url(#dom-amber)" />
  <text x="330" y="580" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.loopLabel}</text>

  <!-- orçamento do frame -->
  <rect x="590" y="352" width="286" height="232" rx="9" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.4" />
  <text x="604" y="374" font-size="8.5" letter-spacing="0.6" font-weight="700" fill="currentColor" font-family="monospace">{T.budget}</text>
  <text x="604" y="404" font-size="20" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.budgetBig}</text>
  <text x="604" y="420" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.budgetSub}</text>

  {#each SEGMENTS as seg}
    <rect x={seg.x} y="436" width={seg.w} height="18" fill="currentColor" opacity={seg.tone} />
  {/each}
  <rect x="604" y="436" width="252" height="18" fill="none" stroke="currentColor" stroke-width="1.3" class={AMBER} />
  <text x="608" y="468" font-size="6.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.segJs}</text>
  <text x="698" y="468" font-size="6.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.segCss}</text>
  <text x="728" y="468" font-size="6.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.segLayout}</text>
  <text x="773" y="468" font-size="6.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.segPaint}</text>
  <text x="833" y="468" font-size="6.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.segIdle}</text>
  <text x="604" y="484" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.tick0}</text>
  <text x="856" y="484" text-anchor="end" font-size="7" fill="currentColor" class={AMBER} font-family="monospace">{T.tickEnd}</text>

  <rect x="604" y="496" width="252" height="44" rx="6" fill="currentColor" class={AMBER} fill-opacity="0.05" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" />
  <text x="614" y="514" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.callout1}</text>
  <text x="614" y="530" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.callout2}</text>
  <text x="604" y="560" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.budgetNote}</text>

  <text x="32" y="596" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.footer}</text>
</svg>
