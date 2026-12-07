<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'relógios vetoriais · ordem causal',
          p1: 'P1',
          p1Sub: 'processo 1',
          p2: 'P2',
          p2Sub: 'processo 2',
          p3: 'P3',
          p3Sub: 'processo 3',
          time: 'tempo ↓',
          causal: 'a → b',
          concurrent: 'c ‖ d',
          concurrentSub: 'concorrentes',
          inc: '+1',
          note1: 'cada processo incrementa a própria posição a cada evento.',
          note2: 'ao receber uma mensagem, faça o max por componente e incremente a própria.',
          note3: 'a → b porque [1,0,0] ≤ [1,1,0]; c ‖ d porque nenhum caminho liga os dois.'
        }
      : {
          title: 'vector clocks · causal order',
          p1: 'P1',
          p1Sub: 'process 1',
          p2: 'P2',
          p2Sub: 'process 2',
          p3: 'P3',
          p3Sub: 'process 3',
          time: 'time ↓',
          causal: 'a → b',
          concurrent: 'c ‖ d',
          concurrentSub: 'concurrent',
          inc: '+1',
          note1: 'each process increments its own position on every event.',
          note2: 'on receive, take the component-wise max and increment your own position.',
          note3: 'a → b because [1,0,0] ≤ [1,1,0]; c ‖ d because no path links the two.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 900 560"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Diagrama espaço-tempo com três processos. P1 envia m1 com relógio [1,0,0] para P2, que recebe como [1,1,0] e depois evolui para [1,2,0]; o evento a causa b, destacado em âmbar. P3 tem eventos concorrentes c e d, marcados com o símbolo de paralelo, porque nenhuma mensagem conecta as duas linhas do tempo'
    : 'Space-time diagram with three processes. P1 sends m1 with clock [1,0,0] to P2, which receives it as [1,1,0] and later advances to [1,2,0]; event a causes b, highlighted in amber. P3 has concurrent events c and d, marked with the parallel symbol, because no message connects the two timelines'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="vc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="vc-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.causal} · CAUSAL</text>

  <!-- cabeçalhos -->
  <rect x="75" y="52" width="150" height="40" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.2" />
  <text x="150" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.p1}</text>
  <text x="150" y="84" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.p1Sub}</text>

  <rect x="375" y="52" width="150" height="40" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.2" />
  <text x="450" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.p2}</text>
  <text x="450" y="84" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.p2Sub}</text>

  <rect x="675" y="52" width="150" height="40" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.2" />
  <text x="750" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.p3}</text>
  <text x="750" y="84" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.p3Sub}</text>

  <line x1="150" y1="100" x2="150" y2="480" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />
  <line x1="450" y1="100" x2="450" y2="480" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />
  <line x1="750" y1="100" x2="750" y2="480" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />
  <text x="44" y="116" font-size="8" fill="currentColor" opacity="0.4" font-family="monospace">{T.time}</text>

  <!-- mensagens -->
  <line x1="154" y1="140" x2="444" y2="220" stroke="currentColor" stroke-width="1.4" class={AMBER} marker-end="url(#vc-amber)" />
  <text x="300" y="150" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.causal}</text>
  <text x="300" y="174" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">m1</text>

  <line x1="446" y1="360" x2="154" y2="440" stroke="currentColor" stroke-width="1.2" opacity="0.65" marker-end="url(#vc-arrow)" />
  <text x="300" y="394" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">m2</text>

  <!-- P1 -->
  <text x="150" y="126" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">a</text>
  <circle cx="150" cy="140" r="4.5" fill="currentColor" class={AMBER} />
  <rect x="74" y="128" width="68" height="24" rx="5" fill="currentColor" class={AMBER} opacity="0.08" />
  <rect x="74" y="128" width="68" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="1.1" class={AMBER} />
  <text x="108" y="144" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">[1,0,0]</text>

  <text x="150" y="246" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">e</text>
  <circle cx="150" cy="260" r="4.5" fill="currentColor" opacity="0.7" />
  <rect x="74" y="248" width="68" height="24" rx="5" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1" />
  <text x="108" y="264" text-anchor="middle" font-size="8" fill="currentColor" font-family="monospace">[2,0,0]</text>

  <text x="150" y="426" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">r</text>
  <circle cx="150" cy="440" r="4.5" fill="currentColor" opacity="0.7" />
  <rect x="74" y="428" width="68" height="24" rx="5" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1" />
  <text x="108" y="444" text-anchor="middle" font-size="8" fill="currentColor" font-family="monospace">[3,3,0]</text>

  <!-- P2 -->
  <text x="450" y="206" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">b</text>
  <circle cx="450" cy="220" r="4.5" fill="currentColor" class={AMBER} />
  <rect x="466" y="208" width="68" height="24" rx="5" fill="currentColor" class={AMBER} opacity="0.08" />
  <rect x="466" y="208" width="68" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="1.1" class={AMBER} />
  <text x="500" y="224" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">[1,1,0]</text>

  <line x1="500" y1="232" x2="500" y2="284" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2" class={AMBER} opacity="0.7" marker-end="url(#vc-amber)" />
  <text x="508" y="264" font-size="7" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.inc}</text>

  <text x="450" y="286" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">d</text>
  <circle cx="450" cy="300" r="4.5" fill="currentColor" class={AMBER} />
  <rect x="466" y="288" width="68" height="24" rx="5" fill="currentColor" class={AMBER} opacity="0.08" />
  <rect x="466" y="288" width="68" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="1.1" class={AMBER} />
  <text x="500" y="304" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">[1,2,0]</text>

  <text x="450" y="346" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">s</text>
  <circle cx="450" cy="360" r="4.5" fill="currentColor" opacity="0.7" />
  <rect x="466" y="348" width="68" height="24" rx="5" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1" />
  <text x="500" y="364" text-anchor="middle" font-size="8" fill="currentColor" font-family="monospace">[1,3,0]</text>

  <!-- P3 -->
  <text x="750" y="186" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">c</text>
  <circle cx="750" cy="200" r="4.5" fill="currentColor" opacity="0.7" />
  <rect x="662" y="188" width="68" height="24" rx="5" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1" />
  <text x="696" y="204" text-anchor="middle" font-size="8" fill="currentColor" font-family="monospace">[0,0,1]</text>

  <text x="750" y="326" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">f</text>
  <circle cx="750" cy="340" r="4.5" fill="currentColor" opacity="0.7" />
  <rect x="662" y="328" width="68" height="24" rx="5" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1" />
  <text x="696" y="344" text-anchor="middle" font-size="8" fill="currentColor" font-family="monospace">[0,0,2]</text>

  <!-- concorrência -->
  <text x="600" y="248" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.concurrent}</text>
  <text x="600" y="264" text-anchor="middle" font-size="7.5" fill="currentColor" class={AMBER} opacity="0.75" font-family="monospace">{T.concurrentSub}</text>

  <!-- notas -->
  <text x="450" y="510" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="450" y="528" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>
  <text x="450" y="546" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note3}</text>
</svg>
