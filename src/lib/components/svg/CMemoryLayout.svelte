<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'mapa de memória de um processo c',
          high: 'alto',
          low: 'baixo',
          stack: 'Stack',
          stackSub: 'quadro do main · cresce para baixo',
          ra: 'ra · endereço de retorno',
          fp: 's0/fp · frame pointer salvo',
          locals: 'buffer[16] · variáveis locais',
          free: 'espaço livre',
          freeSub: 'o heap sobe e a pilha desce até se encontrarem',
          heap: 'Heap',
          heapSub: 'malloc / free · cresce para cima',
          data: '.data / .bss',
          dataSub: 'globais e estáticas (bss nasce zerado)',
          rodata: '.rodata',
          rodataSub: 'literais e constantes',
          text: '.text',
          textSub: 'instruções · leitura e execução',
          note: 'cada segmento tem permissões próprias; o ponteiro na pilha aponta para o bloco alocado no heap.'
        }
      : {
          title: 'memory map of a c process',
          high: 'high',
          low: 'low',
          stack: 'Stack',
          stackSub: 'main frame · grows downward',
          ra: 'ra · return address',
          fp: 's0/fp · saved frame pointer',
          locals: 'buffer[16] · local variables',
          free: 'free space',
          freeSub: 'heap climbs, stack descends until they meet',
          heap: 'Heap',
          heapSub: 'malloc / free · grows upward',
          data: '.data / .bss',
          dataSub: 'globals and statics (bss starts zeroed)',
          rodata: '.rodata',
          rodataSub: 'literals and constants',
          text: '.text',
          textSub: 'instructions · read and execute',
          note: 'each segment has its own permissions; the pointer on the stack points at the block allocated on the heap.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 660 600"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Mapa vertical da memória de um processo C: pilha no alto crescendo para baixo, espaço livre, heap crescendo para cima, dados, read-only e texto nas posições baixas, com um ponteiro int na pilha apontando para um bloco no heap'
    : 'Vertical memory map of a C process: stack at the top growing down, free space, heap growing up, data, read-only, and text at low addresses, with an int pointer on the stack pointing to a block on the heap'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="cml-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="cml-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="636" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">x86-64 · linux</text>

  <!-- eixo de endereços -->
  <line x1="72" y1="66" x2="72" y2="546" stroke="currentColor" stroke-width="1" opacity="0.25" marker-end="url(#cml-arrow)" />
  <text x="64" y="70" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.high}</text>
  <text x="64" y="550" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.low}</text>

  <!-- pilha (endereços altos, cresce para baixo) -->
  <rect x="120" y="64" width="340" height="146" rx="10" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="134" y="86" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.stack}</text>
  <text x="446" y="86" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.stackSub}</text>

  <line x1="120" y1="100" x2="460" y2="100" stroke="currentColor" stroke-width="1" opacity="0.12" />
  <line x1="120" y1="126" x2="460" y2="126" stroke="currentColor" stroke-width="1" opacity="0.12" />
  <line x1="120" y1="152" x2="460" y2="152" stroke="currentColor" stroke-width="1" opacity="0.12" />
  <line x1="120" y1="178" x2="460" y2="178" stroke="currentColor" stroke-width="1" opacity="0.12" />

  <text x="134" y="118" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">{T.ra}</text>
  <text x="134" y="144" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">{T.fp}</text>
  <text x="134" y="170" font-size="10" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">int *p</text>
  <text x="446" y="170" text-anchor="end" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">0x0060_2a40</text>
  <text x="134" y="196" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">{T.locals}</text>

  <!-- sp aponta para o topo da pilha (limite inferior) -->
  <text x="110" y="210" text-anchor="end" font-size="9" font-weight="700" fill="currentColor" opacity="0.7" font-family="monospace">sp</text>
  <line x1="112" y1="206" x2="118" y2="206" stroke="currentColor" stroke-width="1.6" opacity="0.7" marker-end="url(#cml-arrow)" />

  <!-- espaço livre -->
  <rect x="120" y="222" width="340" height="72" rx="10" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.38" />
  <text x="290" y="254" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.55" font-family="monospace">{T.free}</text>
  <text x="290" y="272" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.freeSub}</text>

  <!-- heap (cresce para cima) -->
  <rect x="120" y="306" width="340" height="90" rx="10" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="134" y="330" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.heap}</text>
  <text x="134" y="346" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.heapSub}</text>
  <line x1="438" y1="360" x2="438" y2="318" stroke="currentColor" stroke-width="1.4" opacity="0.35" marker-end="url(#cml-arrow)" />

  <rect x="196" y="358" width="150" height="30" rx="7" fill="currentColor" class={AMBER} opacity="0.1" />
  <rect x="196" y="358" width="150" height="30" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" class={AMBER} />
  <text x="271" y="378" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">32 B · malloc</text>

  <!-- ponteiro da pilha para o heap -->
  <path d="M 460 165 L 560 165 L 560 373 L 352 373" fill="none" stroke="currentColor" stroke-width="2" class={AMBER} marker-end="url(#cml-amber)" />
  <text x="470" y="158" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">p →</text>

  <!-- dados globais -->
  <rect x="120" y="404" width="340" height="54" rx="10" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="134" y="426" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.data}</text>
  <text x="134" y="442" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.dataSub}</text>

  <!-- .rodata -->
  <rect x="120" y="466" width="340" height="42" rx="10" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="134" y="486" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.rodata}</text>
  <text x="134" y="500" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.rodataSub}</text>

  <!-- .text -->
  <rect x="120" y="514" width="340" height="42" rx="10" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="134" y="534" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.text}</text>
  <text x="134" y="548" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.textSub}</text>

  <text x="330" y="584" text-anchor="middle" font-size="9" fill="currentColor" class={MUTED} font-family="monospace">{T.note}</text>
</svg>
