<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'pilha de chamadas risc-v',
          high: 'alto',
          low: 'baixo',
          caller: 'frame do chamador · main',
          callee: 'frame da chamada · soma',
          args: 'argumentos · valor de retorno',
          ra: 'ra · volta para o chamador',
          fpSaved: 's0/fp salvo',
          locals: 'variáveis locais',
          raSaved: 'ra salvo · retorno a main',
          fpSavedCallee: 's0/fp salvo do chamador',
          localsCallee: 'locais: a, b, soma',
          temps: 'temporários',
          call: 'jal soma',
          ret: 'ret',
          fp: 's0/fp',
          sp: 'sp',
          note: 'ao chamar, a função empilha ra e s0 e reserva as locais; sp anda para baixo.',
          note2: 'no retorno, sp volta ao valor anterior e o frame da chamada deixa de existir.'
        }
      : {
          title: 'risc-v call stack',
          high: 'high',
          low: 'low',
          caller: 'caller frame · main',
          callee: 'callee frame · soma',
          args: 'arguments · return value',
          ra: 'ra · back to the caller',
          fpSaved: 'saved s0/fp',
          locals: 'local variables',
          raSaved: 'saved ra · return to main',
          fpSavedCallee: 'caller s0/fp saved',
          localsCallee: 'locals: a, b, sum',
          temps: 'temporaries',
          call: 'jal soma',
          ret: 'ret',
          fp: 's0/fp',
          sp: 'sp',
          note: 'on a call, the function pushes ra and s0 and reserves its locals; sp moves down.',
          note2: 'on return, sp goes back to its previous value and the callee frame is gone.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';

  const CALLER_ROWS = [
    { y: 96, label: T.args },
    { y: 130, label: T.ra },
    { y: 164, label: T.fpSaved },
    { y: 198, label: T.locals }
  ];
  const CALLEE_ROWS = [
    { y: 278, label: T.raSaved },
    { y: 312, label: T.fpSavedCallee },
    { y: 346, label: T.localsCallee },
    { y: 380, label: T.temps }
  ];
</script>

<svg
  viewBox="0 0 660 520"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Pilha de chamadas RISC-V com o frame do chamador main em endereços maiores e o frame da função soma abaixo, mostrando ra, s0/fp, variáveis locais, o ponteiro sp no topo e a pilha crescendo para endereços menores'
    : 'RISC-V call stack with the main caller frame at higher addresses and the soma callee frame below, showing ra, s0/fp, local variables, the sp pointer at the top, and the stack growing toward lower addresses'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="cfr-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="cfr-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="636" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">RV64 · sp ↓</text>

  <!-- eixo de endereços -->
  <line x1="46" y1="64" x2="46" y2="424" stroke="currentColor" stroke-width="1" opacity="0.22" marker-end="url(#cfr-arrow)" />
  <text x="40" y="68" text-anchor="end" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.high}</text>
  <text x="40" y="428" text-anchor="end" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.low}</text>

  <!-- frame do chamador -->
  <rect x="130" y="64" width="390" height="168" rx="10" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="144" y="86" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.caller}</text>
  <text x="506" y="86" text-anchor="end" font-size="8" fill="currentColor" opacity="0.35" font-family="monospace">0x7fff_ff00</text>

  {#each CALLER_ROWS as row}
    <line x1="130" y1={row.y} x2="520" y2={row.y} stroke="currentColor" stroke-width="1" opacity="0.14" />
    <text x="144" y={row.y + 22} font-size="9.5" fill="currentColor" opacity="0.75" font-family="monospace">{row.label}</text>
  {/each}

  <!-- frame da chamada -->
  <rect x="130" y="246" width="390" height="168" rx="10" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="144" y="268" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.callee}</text>
  <text x="506" y="268" text-anchor="end" font-size="8" fill="currentColor" opacity="0.35" font-family="monospace">0x7fff_fe00</text>

  {#each CALLEE_ROWS as row}
    <line x1="130" y1={row.y} x2="520" y2={row.y} stroke="currentColor" stroke-width="1" opacity="0.14" />
    <text x="144" y={row.y + 22} font-size="9.5" fill="currentColor" opacity="0.75" font-family="monospace">{row.label}</text>
  {/each}

  <text x="506" y="410" text-anchor="end" font-size="8" fill="currentColor" opacity="0.35" font-family="monospace">0x7fff_fd00</text>

  <!-- fp e sp -->
  <text x="100" y="250" text-anchor="end" font-size="9" font-weight="700" fill="currentColor" opacity="0.75" font-family="monospace">{T.fp}</text>
  <line x1="104" y1="246" x2="126" y2="246" stroke="currentColor" stroke-width="1.6" opacity="0.75" marker-end="url(#cfr-arrow)" />

  <text x="100" y="418" text-anchor="end" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.sp}</text>
  <line x1="104" y1="414" x2="126" y2="414" stroke="currentColor" stroke-width="1.8" class={AMBER} marker-end="url(#cfr-amber)" />

  <!-- chamada: jal soma -->
  <path d="M 520 150 L 566 150 L 566 258 L 524 258" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} marker-end="url(#cfr-amber)" />
  <text x="574" y="208" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.call}</text>

  <!-- retorno -->
  <path d="M 520 350 L 632 350 L 632 110 L 524 110" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.5" marker-end="url(#cfr-arrow)" />
  <text x="612" y="342" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.ret}</text>

  <text x="330" y="462" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note}</text>
  <text x="330" y="480" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note2}</text>
</svg>
