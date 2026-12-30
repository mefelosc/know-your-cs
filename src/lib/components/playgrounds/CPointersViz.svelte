<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const LAST = 5;

  $: T =
    locale === 'pt'
      ? {
          title: 'Ponteiros em C, passo a passo',
          subtitle: 'memória · endereços · sizeof',
          step: 'Passo',
          of: 'de',
          prev: 'Anterior',
          next: 'Próximo',
          reset: 'Zerar',
          codeLabel: 'código c',
          memLabel: 'memória do processo · frame main',
          size: 'sizeof(int) = 4 B',
          bytes4: '4 B',
          bytes8: '8 B',
          stack: 'pilha',
          idle: 'Pressione Próximo para executar a primeira linha.',
          legend: 'âmbar: ponteiro ativo / valor alterado',
          lines: 'linhas executadas',
          undef: '?',
          arith: 'arr + 1 = 0x1010 + 1 × 4 = 0x1014',
          arithHint: 'arr + i = 0x1010 + i × 4',
          pPoints: 'p aponta para x',
          note: 'endereços ilustrativos na pilha; p ocupa 8 bytes porque o ponteiro é de 64 bits.'
        }
      : {
          title: 'C pointers, step by step',
          subtitle: 'memory · addresses · sizeof',
          step: 'Step',
          of: 'of',
          prev: 'Previous',
          next: 'Next',
          reset: 'Reset',
          codeLabel: 'c code',
          memLabel: 'process memory · main frame',
          size: 'sizeof(int) = 4 B',
          bytes4: '4 B',
          bytes8: '8 B',
          stack: 'stack',
          idle: 'Press Next to execute the first line.',
          legend: 'amber: active pointer / changed value',
          lines: 'executed lines',
          undef: '?',
          arith: 'arr + 1 = 0x1010 + 1 × 4 = 0x1014',
          arithHint: 'arr + i = 0x1010 + i × 4',
          pPoints: 'p points to x',
          note: 'illustrative addresses on the stack; p takes 8 bytes because the pointer is 64-bit.'
        };

  $: NOTES =
    locale === 'pt'
      ? [
          'int x = 10 reserva 4 bytes em 0x1000 e grava o valor 10.',
          '&x é o endereço de x (0x1000); p guarda esse endereço, não o valor 10.',
          '*p desreferencia: segue a seta até 0x1000 e escreve 25 no próprio x.',
          'int arr[3] aloca 12 bytes contíguos: 0x1010, 0x1014 e 0x1018.',
          'arr + 1 anda 1 × sizeof(int) = 4 bytes; *(arr + 1) escreve 99 em arr[1].'
        ]
      : [
          'int x = 10 reserves 4 bytes at 0x1000 and stores the value 10.',
          '&x is the address of x (0x1000); p stores that address, not the value 10.',
          '*p dereferences: follow the arrow to 0x1000 and write 25 into x itself.',
          'int arr[3] allocates 12 contiguous bytes: 0x1010, 0x1014 and 0x1018.',
          'arr + 1 moves 1 × sizeof(int) = 4 bytes; *(arr + 1) writes 99 into arr[1].'
        ];

  const CODE = [
    'int x = 10;',
    'int *p = &x;',
    '*p = 25;',
    'int arr[3] = {4, 8, 12};',
    '*(arr + 1) = 99;'
  ];

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  let step = 0;

  function go(delta: number) {
    step = Math.min(LAST, Math.max(0, step + delta));
  }

  function reset() {
    step = 0;
  }

  function hex4(value: number): string {
    return `0x${value.toString(16).toUpperCase().padStart(4, '0')}`;
  }

  $: xValue = step >= 3 ? 25 : step >= 1 ? 10 : null;
  $: hasP = step >= 2;
  $: arr = step >= 5 ? [4, 99, 12] : step >= 4 ? [4, 8, 12] : null;
  $: activeLine = step === 0 ? -1 : step - 1;
  $: note = step === 0 ? T.idle : NOTES[step - 1];
  $: svgAria =
    locale === 'pt'
      ? `Mapa de memória: x = ${xValue ?? 'indefinido'} em 0x1000; p = ${
          hasP ? '0x1000 apontando para x' : 'indefinido'
        } em 0x1004; arr = ${arr ? arr.join(', ') : 'não declarado'} em 0x1010, 0x1014 e 0x1018.`
      : `Memory map: x = ${xValue ?? 'undefined'} at 0x1000; p = ${
          hasP ? '0x1000 pointing to x' : 'undefined'
        } at 0x1004; arr = ${arr ? arr.join(', ') : 'not declared'} at 0x1010, 0x1014 and 0x1018.`;
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <p class="mono text-xs tabular-nums text-stone-500 dark:text-stone-400">{T.step} {step} {T.of} {LAST}</p>
  </div>

  <div class="grid gap-3 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
    <div>
      <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
        <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.codeLabel}</p>
        <p class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.stack} · x86-64</p>
      </div>
      <div class="rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-100/50 dark:bg-stone-900/40 p-1.5">
        {#each CODE as line, i}
          <div
            class="mono flex items-baseline gap-2 rounded-md border-l-2 px-2 py-1 text-[0.6875rem] leading-relaxed motion-safe:transition-colors {i === activeLine
              ? 'border-amber-600 bg-amber-500/10 text-stone-900 dark:text-stone-100'
              : i < step
                ? 'border-transparent text-stone-600 dark:text-stone-300'
                : 'border-transparent text-stone-400 dark:text-stone-500'}"
          >
            <span class="w-3 shrink-0 text-right text-[0.5625rem] tabular-nums opacity-50">{i + 1}</span>
            <code class="whitespace-pre">{line}</code>
          </div>
        {/each}
      </div>
      <p class="mono mt-2 text-[0.5625rem] leading-relaxed text-stone-400 dark:text-stone-500">{T.note}</p>
    </div>

    <div>
      <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
        <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.memLabel}</p>
        <p class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.size}</p>
      </div>

      <svg viewBox="0 0 520 320" class="w-full h-auto" role="img" aria-label={svgAria}>
        <title>{T.title}</title>
        <defs>
          <marker id="cpy-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
          </marker>
          <marker id="cpy-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
          </marker>
        </defs>

        <!-- x -->
        <text x="150" y="46" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">0x1000</text>
        <rect
          x="150"
          y="54"
          width="110"
          height="40"
          rx="8"
          fill="none"
          stroke="currentColor"
          stroke-width={step >= 3 ? 2 : 1.5}
          class={hasP || step >= 3 ? AMBER : ''}
        />
        <text x="138" y="72" text-anchor="end" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">x</text>
        <text x="138" y="85" text-anchor="end" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">int</text>
        <text x="205" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" class={step >= 3 ? AMBER : ''} font-family="monospace">
          {xValue === null ? T.undef : xValue}
        </text>
        <text x="250" y="89" text-anchor="end" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">{T.bytes4}</text>

        <!-- p -->
        <text x="150" y="124" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">0x1004</text>
        <rect
          x="150"
          y="132"
          width="110"
          height="40"
          rx="8"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-dasharray={hasP ? 'none' : '4 4'}
          opacity={hasP ? 1 : 0.45}
        />
        <text x="138" y="150" text-anchor="end" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">p</text>
        <text x="138" y="163" text-anchor="end" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">int *</text>
        <text x="205" y="157" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" class={hasP ? AMBER : ''} font-family="monospace">
          {hasP ? '0x1000' : T.undef}
        </text>
        <text x="250" y="166" text-anchor="end" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">{T.bytes8}</text>

        <!-- seta p -> &x -->
        {#if hasP}
          <path d="M 262 152 L 292 152 L 292 74 L 268 74" fill="none" stroke="currentColor" stroke-width="2" class={AMBER} marker-end="url(#cpy-amber)" />
          <text x="300" y="108" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">p → &amp;x</text>
          <text x="300" y="121" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">0x1000</text>
          <text x="300" y="140" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.pPoints}</text>
        {/if}

        <!-- arr -->
        <text x="150" y="214" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">0x1010</text>
        <text x="228" y="214" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">0x1014</text>
        <text x="306" y="214" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">0x1018</text>

        {#each [0, 1, 2] as index}
          <rect
            x={150 + index * 78}
            y="222"
            width="70"
            height="40"
            rx="8"
            fill="none"
            stroke="currentColor"
            stroke-width={step >= 5 && index === 1 ? 2 : 1.5}
            stroke-dasharray={arr ? 'none' : '4 4'}
            opacity={arr ? 1 : 0.4}
            class={step >= 5 && index === 1 ? AMBER : ''}
          />
          <text
            x={185 + index * 78}
            y="248"
            text-anchor="middle"
            font-size="13"
            font-weight="700"
            fill="currentColor"
            class={step >= 5 && index === 1 ? AMBER : ''}
            font-family="monospace"
          >{arr ? arr[index] : T.undef}</text>
          <text x={215 + index * 78} y="256" text-anchor="end" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">{T.bytes4}</text>
        {/each}

        <text x="150" y="280" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">arr[0]</text>
        <text x="228" y="280" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">arr[1]</text>
        <text x="306" y="280" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">arr[2]</text>
        <text x="138" y="280" text-anchor="end" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">arr</text>

        <text x="150" y="306" font-size="9" font-weight="700" fill="currentColor" class={step >= 5 ? AMBER : MUTED} font-family="monospace">
          {step >= 5 ? T.arith : step >= 4 ? T.arithHint : ' '}
        </text>
      </svg>
    </div>
  </div>

  <p class="mt-2 min-h-[34px] text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-300" aria-live="polite">{note}</p>

  <div class="mono mt-2 flex flex-wrap items-center gap-2 text-xs">
    <button
      type="button"
      on:click={() => go(-1)}
      disabled={step <= 0}
      class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
    >{T.prev}</button>
    <button
      type="button"
      on:click={() => go(1)}
      disabled={step >= LAST}
      class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
    >{T.next}</button>
    <button
      type="button"
      on:click={reset}
      disabled={step === 0}
      class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
    >{T.reset}</button>
    <span class="ml-auto text-stone-400 dark:text-stone-500">{step}/{LAST} {T.lines}</span>
  </div>

  <p class="mono mt-2 flex items-center gap-1.5 text-[0.625rem] text-stone-500 dark:text-stone-400">
    <span class="inline-block h-2 w-2 rounded-full bg-amber-600 dark:bg-amber-400"></span>
    {T.legend}
  </p>
</div>
