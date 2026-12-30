<script lang="ts">
  import { onMount } from 'svelte';

  export let locale: 'pt' | 'en' = 'pt';

  type Dir = 'L' | 'R';
  type Rule = { state: string; read: string; write: string; dir: Dir; next: string };
  type ProgId = 'inc' | 'flip' | 'parity';
  type Program = { input: string; start: 'first' | 'last'; rules: Rule[] };

  const PROGRAMS: Record<ProgId, Program> = {
    inc: {
      input: '1011',
      start: 'last',
      rules: [
        { state: 'q0', read: '1', write: '0', dir: 'L', next: 'q0' },
        { state: 'q0', read: '0', write: '1', dir: 'L', next: 'qHALT' },
        { state: 'q0', read: '_', write: '1', dir: 'L', next: 'qHALT' }
      ]
    },
    flip: {
      input: '1010',
      start: 'first',
      rules: [
        { state: 'q0', read: '0', write: '1', dir: 'R', next: 'q0' },
        { state: 'q0', read: '1', write: '0', dir: 'R', next: 'q0' },
        { state: 'q0', read: '_', write: '_', dir: 'R', next: 'qHALT' }
      ]
    },
    parity: {
      input: '1011',
      start: 'first',
      rules: [
        { state: 'q0', read: '0', write: '0', dir: 'R', next: 'q0' },
        { state: 'q0', read: '1', write: '1', dir: 'R', next: 'q1' },
        { state: 'q1', read: '0', write: '0', dir: 'R', next: 'q1' },
        { state: 'q1', read: '1', write: '1', dir: 'R', next: 'q0' },
        { state: 'q0', read: '_', write: '0', dir: 'R', next: 'qHALT' },
        { state: 'q1', read: '_', write: '1', dir: 'R', next: 'qHALT' }
      ]
    }
  };

  function initialTape(program: Program): { cells: string[]; head: number } {
    const cells = ['_', '_', ...program.input.split(''), '_', '_', '_'];
    const head = program.start === 'last' ? 1 + program.input.length : 2;
    return { cells, head };
  }

  function tapeValue(cells: string[]): number {
    const bits = cells.filter((cell) => cell === '0' || cell === '1').join('');
    return bits.length > 0 ? parseInt(bits, 2) : 0;
  }

  let prog: ProgId = 'inc';
  const initial = initialTape(PROGRAMS[prog]);
  let tape = initial.cells;
  let head = initial.head;
  let state = 'q0';
  let steps = 0;
  let playing = false;
  let timer: ReturnType<typeof setInterval> | null = null;
  let reduceMotion = false;

  $: T =
    locale === 'pt'
      ? {
          title: 'Simulador de máquina de Turing',
          programs: 'programas',
          inc: 'Incremento binário (+1)',
          flip: 'Inversor de bits (0↔1)',
          parity: 'Paridade de 1s',
          incSub: 'anda à esquerda enquanto há 1 e vira o primeiro 0 em 1.',
          flipSub: 'troca 0 por 1 e 1 por 0 até o primeiro branco.',
          paritySub: 'conta 1s módulo 2 e escreve o resultado no branco final.',
          step: 'Passo',
          run: 'Executar',
          pause: 'Pausar',
          reset: 'Reset',
          state: 'estado',
          head: 'cabeçote',
          reads: 'lê',
          steps: 'passos',
          halted: 'parou em qHALT',
          active: 'regra ativa',
          table: 'transições δ(q, s) → (q′, s′, L/R)',
          colState: 'estado',
          colRead: 'lê',
          colWrite: 'escreve',
          colMove: 'move',
          colNext: 'próximo',
          tapeLabel: 'fita · _ = branco',
          resultInc: 'valor final',
          resultTape: 'fita final',
          resultParity: 'resultado',
          even: 'par (número par de 1s)',
          odd: 'ímpar (número ímpar de 1s)',
          motionOff: 'movimento reduzido: execução automática desligada, use Passo.',
          note: 'o cabeçote nunca anda sozinho: cada passo aplica exatamente uma regra da tabela.'
        }
      : {
          title: 'Turing machine simulator',
          programs: 'programs',
          inc: 'Binary increment (+1)',
          flip: 'Bit flipper (0↔1)',
          parity: 'Parity of 1s',
          incSub: 'walk left while the bit is 1 and turn the first 0 into 1.',
          flipSub: 'swap 0 for 1 and 1 for 0 until the first blank.',
          paritySub: 'count 1s modulo 2 and write the answer on the final blank.',
          step: 'Step',
          run: 'Run',
          pause: 'Pause',
          reset: 'Reset',
          state: 'state',
          head: 'head',
          reads: 'reads',
          steps: 'steps',
          halted: 'halted at qHALT',
          active: 'active rule',
          table: 'transitions δ(q, s) → (q′, s′, L/R)',
          colState: 'state',
          colRead: 'read',
          colWrite: 'write',
          colMove: 'move',
          colNext: 'next',
          tapeLabel: 'tape · _ = blank',
          resultInc: 'final value',
          resultTape: 'final tape',
          resultParity: 'result',
          even: 'even (even number of 1s)',
          odd: 'odd (odd number of 1s)',
          motionOff: 'reduced motion: auto-run is off, use Step.',
          note: 'the head never moves by itself: each step applies exactly one rule from the table.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';

  const PROGRAM_ORDER: ProgId[] = ['inc', 'flip', 'parity'];

  $: rules = PROGRAMS[prog].rules;
  $: activeRule = rules.find((rule) => rule.state === state && rule.read === tape[head]) ?? null;
  $: halted = state === 'qHALT';
  $: finalValue = prog === 'inc' && halted ? tapeValue(tape) : null;
  $: parityAnswer = prog === 'parity' && halted ? (tape[head - 1] === '1' ? T.odd : T.even) : null;
  $: tapeBits = prog === 'flip' && halted ? tape.filter((cell) => cell === '0' || cell === '1').join('') : null;
  $: status = halted
    ? `${T.halted} · ${steps} ${T.steps}`
    : `${T.state} ${state} · ${T.head} ${head} · ${T.reads} ${tape[head] ?? '_'} · ${steps} ${T.steps}`;
  $: programSub = prog === 'inc' ? T.incSub : prog === 'flip' ? T.flipSub : T.paritySub;

  function stop() {
    playing = false;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function step() {
    if (state === 'qHALT') return;
    const rule = PROGRAMS[prog].rules.find((item) => item.state === state && item.read === tape[head]);
    if (!rule) {
      state = 'qHALT';
      stop();
      return;
    }
    const cells = [...tape];
    cells[head] = rule.write;
    let nextHead = head;
    if (rule.dir === 'L') nextHead -= 1;
    else nextHead += 1;
    if (nextHead < 0) {
      cells.unshift('_');
      nextHead = 0;
    }
    if (nextHead >= cells.length) cells.push('_');
    tape = cells;
    head = nextHead;
    state = rule.next;
    steps += 1;
    if (state === 'qHALT') stop();
  }

  function resetTape(id: ProgId) {
    stop();
    const fresh = initialTape(PROGRAMS[id]);
    tape = fresh.cells;
    head = fresh.head;
    state = 'q0';
    steps = 0;
  }

  function choose(id: ProgId) {
    prog = id;
    resetTape(id);
  }

  function toggle() {
    if (reduceMotion) return;
    if (playing) {
      stop();
      return;
    }
    if (state === 'qHALT') resetTape(prog);
    playing = true;
    timer = setInterval(step, 700);
  }

  onMount(() => {
    reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return stop;
  });
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <p class="mono text-xs tabular-nums text-stone-500 dark:text-stone-400">
      {T.steps}: <strong class={AMBER}>{steps}</strong>
    </p>
  </div>

  <div>
    <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.programs}</p>
    <div class="flex flex-wrap gap-1.5" role="group" aria-label={T.programs}>
      {#each PROGRAM_ORDER as id}
        <button
          type="button"
          aria-pressed={prog === id}
          on:click={() => choose(id)}
          class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-bold motion-safe:transition-colors {prog === id ? 'border-stone-500 bg-stone-100 dark:bg-stone-100/10 text-stone-900 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
        >{id === 'inc' ? T.inc : id === 'flip' ? T.flip : T.parity}</button>
      {/each}
    </div>
    <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{programSub}</p>
  </div>

  <div class="mt-3 flex items-baseline justify-between gap-2">
    <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.tapeLabel}</p>
    <p class="mono text-[0.625rem] tabular-nums text-stone-400 dark:text-stone-500">{T.state}: <strong class={halted ? AMBER : 'text-stone-600 dark:text-stone-300'}>{state}</strong></p>
  </div>

  <div class="mt-1 flex gap-1 overflow-x-auto rounded-lg border border-stone-200 bg-stone-100/60 px-2 py-2 dark:border-stone-800 dark:bg-stone-100/[0.02]" aria-hidden="true">
    {#each tape as cell, i}
      <div class="flex shrink-0 flex-col items-center gap-1">
        <span class="mono h-3 text-[0.625rem] leading-none {i === head ? AMBER : 'opacity-0'}">▼</span>
        <span class="mono flex h-11 w-11 items-center justify-center rounded-md border text-lg font-bold tabular-nums motion-safe:transition-colors {i === head ? 'border-amber-600 bg-amber-500/15 text-amber-700 dark:border-amber-400 dark:text-amber-300' : 'border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-300'}">{cell}</span>
        <span class="mono text-[0.5rem] tabular-nums {i === head ? AMBER : 'text-stone-400 dark:text-stone-500'}">{i}</span>
      </div>
    {/each}
  </div>

  <p class="mono mt-2 min-h-[18px] text-[0.6875rem] text-stone-600 dark:text-stone-300" aria-live="polite">{status}</p>

  {#if halted}
    <p class="mono mt-1 text-[0.6875rem] font-bold {AMBER}">
      {#if finalValue !== null}
        {T.resultInc}: {finalValue}
      {:else if parityAnswer !== null}
        {T.resultParity}: {parityAnswer}
      {:else if tapeBits !== null}
        {T.resultTape}: {tapeBits}
      {:else}
        {T.halted}
      {/if}
    </p>
  {/if}

  <div class="mono mt-3 flex flex-wrap items-center gap-2 text-xs">
    <button
      type="button"
      on:click={step}
      disabled={halted}
      class="rounded-lg border border-stone-300 px-3 py-1.5 font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors dark:border-stone-700"
    >{T.step}</button>
    <button
      type="button"
      on:click={toggle}
      disabled={reduceMotion || halted}
      title={reduceMotion ? T.motionOff : undefined}
      class="rounded-lg border border-stone-300 px-3 py-1.5 font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors dark:border-stone-700"
    >{playing ? T.pause : T.run}</button>
    <button
      type="button"
      on:click={() => resetTape(prog)}
      class="rounded-lg border border-stone-300 px-3 py-1.5 font-bold hover:border-stone-500 motion-safe:transition-colors dark:border-stone-700"
    >{T.reset}</button>
    <span class="ml-auto tabular-nums text-stone-400 dark:text-stone-500">{T.head} {head} · {T.reads} {tape[head] ?? '_'}</span>
  </div>

  {#if reduceMotion}
    <p class="mono mt-2 text-[0.625rem] text-stone-400 dark:text-stone-500">{T.motionOff}</p>
  {/if}

  <div class="mt-3">
    <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.table}</p>
    <div class="overflow-x-auto">
      <table class="w-full mono text-[0.6875rem] tabular-nums">
        <thead>
          <tr class="text-[0.5625rem] uppercase tracking-widest text-stone-400 dark:text-stone-500 text-left">
            <th class="py-1 pr-2 font-medium">{T.colState}</th>
            <th class="py-1 pr-2 font-medium">{T.colRead}</th>
            <th class="py-1 pr-2 font-medium">{T.colWrite}</th>
            <th class="py-1 pr-2 font-medium">{T.colMove}</th>
            <th class="py-1 pr-2 font-medium">{T.colNext}</th>
          </tr>
        </thead>
        <tbody>
          {#each rules as rule}
            {@const isActive = rule === activeRule}
            <tr class={isActive ? 'bg-amber-50 dark:bg-amber-400/10' : ''}>
              <td class="py-1 pr-2 font-bold {isActive ? 'text-amber-700 dark:text-amber-300' : 'text-stone-600 dark:text-stone-300'}">{rule.state}</td>
              <td class="py-1 pr-2 {isActive ? 'text-amber-700 dark:text-amber-300' : ''}">{rule.read}</td>
              <td class="py-1 pr-2 {isActive ? 'text-amber-700 dark:text-amber-300' : ''}">{rule.write}</td>
              <td class="py-1 pr-2 {isActive ? 'text-amber-700 dark:text-amber-300' : ''}">{rule.dir === 'L' ? '← L' : '→ R'}</td>
              <td class="py-1 pr-2 font-bold {isActive ? 'text-amber-700 dark:text-amber-300' : ''}">{rule.next}{isActive ? ` · ${T.active}` : ''}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>

  <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note}</p>
</div>
