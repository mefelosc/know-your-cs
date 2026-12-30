<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';

  const PROGRAMS: Record<string, { labelPt: string; labelEn: string; tokens: string[] }> = {
    basic: { labelPt: '(3 + 4) × 2', labelEn: '(3 + 4) × 2', tokens: ['3', '4', '+', '2', '*'] },
    nested: { labelPt: '(10 − 2) × (3 + 1)', labelEn: '(10 − 2) × (3 + 1)', tokens: ['10', '2', '-', '3', '1', '+', '*'] },
    div: { labelPt: '(20 + 4) ÷ 6', labelEn: '(20 + 4) ÷ 6', tokens: ['20', '4', '+', '6', '/'] }
  };

  let progKey: keyof typeof PROGRAMS = 'basic';
  let step = 0;

  $: tokens = PROGRAMS[progKey].tokens;
  $: trace = (() => {
    const snaps: { token: string; stack: number[]; opPt: string; opEn: string }[] = [];
    const st: number[] = [];
    for (const tk of tokens) {
      if (['+', '-', '*', '/'].includes(tk)) {
        const b = st.pop() ?? 0;
        const a = st.pop() ?? 0;
        const res = tk === '+' ? a + b : tk === '-' ? a - b : tk === '*' ? a * b : Math.round((a / b) * 100) / 100;
        st.push(res);
        snaps.push({
          token: tk,
          stack: [...st],
          opPt: `POP ${b}, POP ${a} → calcula ${a} ${tk} ${b} = ${res} → PUSH ${res}`,
          opEn: `POP ${b}, POP ${a} → compute ${a} ${tk} ${b} = ${res} → PUSH ${res}`
        });
      } else {
        const v = Number(tk);
        st.push(v);
        snaps.push({
          token: tk,
          stack: [...st],
          opPt: `PUSH ${v} no topo da pilha`,
          opEn: `PUSH ${v} onto the top of the stack`
        });
      }
    }
    return snaps;
  })();

  $: clampedStep = Math.min(step, trace.length);
  $: currentStack = clampedStep === 0 ? [] : trace[clampedStep - 1].stack;
  $: currentNote =
    clampedStep === 0
      ? pt
        ? 'Pilha vazia. Avance para ler o primeiro token em notação pós-fixa (RPN).'
        : 'Empty stack. Step forward to read the first postfix (RPN) token.'
      : pt
        ? trace[clampedStep - 1].opPt
        : trace[clampedStep - 1].opEn;

  function chooseProg(k: keyof typeof PROGRAMS) {
    progKey = k;
    step = 0;
  }
</script>

<div class="space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2">
    <div class="flex flex-wrap gap-1.5">
      {#each Object.entries(PROGRAMS) as [k, p]}
        <button
          type="button"
          on:click={() => chooseProg(k)}
          class="mono rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors {progKey === k
            ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
            : 'border-stone-300 text-stone-700 hover:border-stone-500 dark:border-stone-700 dark:text-stone-300'}"
        >{pt ? p.labelPt : p.labelEn}</button>
      {/each}
    </div>
    <div class="flex items-center gap-1.5">
      <button
        type="button"
        on:click={() => (step = Math.max(0, clampedStep - 1))}
        disabled={clampedStep === 0}
        class="mono rounded-lg border border-stone-300 px-2.5 py-1 text-xs font-semibold disabled:opacity-35 dark:border-stone-700"
      >←</button>
      <button
        type="button"
        on:click={() => (step = Math.min(trace.length, clampedStep + 1))}
        disabled={clampedStep >= trace.length}
        class="mono rounded-lg bg-stone-900 px-3 py-1 text-xs font-semibold text-white disabled:opacity-35 dark:bg-stone-100 dark:text-stone-900"
      >{pt ? 'Executar token' : 'Step token'} →</button>
    </div>
  </div>

  <div class="flex flex-wrap gap-1.5">
    {#each tokens as tk, i}
      <span class="mono rounded-lg border px-2.5 py-1 text-xs font-bold tabular-nums {i === clampedStep - 1
        ? 'border-amber-600 bg-amber-500/20 text-amber-900 dark:border-amber-400 dark:text-amber-200'
        : i < clampedStep - 1
          ? 'border-stone-200 text-stone-400 line-through dark:border-stone-800'
          : 'border-stone-300 text-stone-700 dark:border-stone-700 dark:text-stone-300'}">{tk}</span>
    {/each}
  </div>

  <p class="rounded-xl border border-stone-200 bg-white/80 px-3.5 py-2.5 text-[0.8125rem] text-stone-700 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-300">
    {currentNote}
  </p>

  <div class="rounded-xl border border-stone-200 bg-white/80 p-3.5 dark:border-stone-800 dark:bg-stone-950/60">
    <p class="mono text-[0.625rem] font-bold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
      {pt ? 'Pilha de operandos (topo à direita)' : 'Operand stack (top on the right)'}
    </p>
    <div class="mt-2.5 flex min-h-[40px] flex-wrap items-center gap-2">
      {#if currentStack.length === 0}
        <span class="mono text-xs text-stone-400">{pt ? '[ vazia ]' : '[ empty ]'}</span>
      {:else}
        {#each currentStack as val, vi}
          <span class="mono rounded-lg border px-3 py-1.5 text-sm font-bold tabular-nums {vi === currentStack.length - 1
            ? 'border-amber-600 bg-amber-500/15 text-amber-900 dark:border-amber-400 dark:text-amber-200'
            : 'border-stone-300 text-stone-800 dark:border-stone-700 dark:text-stone-200'}">{val}</span>
        {/each}
      {/if}
    </div>
  </div>
</div>
