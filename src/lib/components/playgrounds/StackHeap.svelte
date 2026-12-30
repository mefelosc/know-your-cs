<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  interface Frame {
    name: string;
    vars: string[];
  }
  interface Block {
    id: string;
    state: 'ok' | 'freed' | 'dangling' | 'double';
  }

  // roteiro: malloc A, malloc B, free A (pendurado!), double-free A (erro), GC varre
  const STEPS: { frames: Frame[]; heap: Block[]; note: [string, string] }[] = [
    {
      frames: [{ name: 'main', vars: [] }],
      heap: [],
      note: ['Início: pilha com main, heap vazio.', 'Start: stack holds main, heap empty.']
    },
    {
      frames: [{ name: 'main', vars: ['A = malloc()'] }],
      heap: [{ id: 'A', state: 'ok' }],
      note: ['malloc A: bloco reservado no heap, ponteiro na pilha.', 'malloc A: heap block reserved, pointer on stack.']
    },
    {
      frames: [{ name: 'main', vars: ['A = malloc()', 'B = malloc()'] }],
      heap: [
        { id: 'A', state: 'ok' },
        { id: 'B', state: 'ok' }
      ],
      note: ['malloc B: dois vivos, dois ponteiros.', 'malloc B: two live, two pointers.']
    },
    {
      frames: [{ name: 'main', vars: ['A = ✝ (free)', 'B = malloc()'] }],
      heap: [
        { id: 'A', state: 'freed' },
        { id: 'B', state: 'ok' }
      ],
      note: ['free(A): bloco livre, mas o ponteiro continua apontando, pendurado.', 'free(A): block freed, pointer still points, dangling.']
    },
    {
      frames: [{ name: 'main', vars: ['A = ✝ (free)', 'B = malloc()'] }],
      heap: [
        { id: 'A', state: 'double' },
        { id: 'B', state: 'ok' }
      ],
      note: ['free(A) de novo: DOUBLE-FREE: corrupção na certa.', 'free(A) again: DOUBLE-FREE: certain corruption.']
    },
    {
      frames: [{ name: 'main', vars: ['B = malloc()'] }],
      heap: [{ id: 'B', state: 'ok' }],
      note: ['GC: varre o inalcançável. Sem GC, o vazamento cresce até OOM.', 'GC sweeps the unreachable. Without it, leaks grow to OOM.']
    }
  ];

  let step = 0;
  $: s = STEPS[step];

  $: T =
    locale === 'pt'
      ? { step: 'Passo', reset: 'Zerar', stack: 'pilha (frames)', heap: 'heap (blocos)' }
      : { step: 'Step', reset: 'Reset', stack: 'stack (frames)', heap: 'heap (blocks)' };

  function blockClass(st: Block['state']): string {
    if (st === 'ok') return 'bg-stone-700 dark:bg-stone-300 text-white dark:text-stone-950 border-transparent';
    if (st === 'freed') return 'border-dashed border-stone-400 dark:border-stone-600 text-stone-400';
    return 'bg-red-700 text-white border-red-700 dark:bg-red-500 dark:text-stone-950 dark:border-red-500';
  }
</script>

<div class="grid sm:grid-cols-2 gap-3">
  <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-2">{T.stack}</p>
    <div class="grid gap-1.5">
      {#each s.frames as f}
        <div class="rounded-lg bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800 px-3 py-2">
          <p class="mono text-xs font-bold">{f.name}()</p>
          {#each f.vars as v}<p class="mono text-xs tabular-nums text-stone-600 dark:text-stone-400">{v}</p>{/each}
        </div>
      {/each}
    </div>
  </div>
  <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-2">{T.heap}</p>
    <div class="flex flex-wrap gap-1.5 min-h-[76px]">
      {#each s.heap as b}
        <span class="mono rounded-lg border px-3 py-2 text-sm font-bold {blockClass(b.state)}">{b.id}</span>
      {/each}
      {#if !s.heap.length}<span class="mono text-xs text-stone-400 py-2">∅</span>{/if}
    </div>
  </div>
</div>
<p class="text-[0.8125rem] text-stone-600 dark:text-stone-400 mt-3 leading-relaxed">{locale === 'pt' ? s.note[0] : s.note[1]}</p>
<div class="mono mt-3 text-xs">
  <button on:click={() => step < STEPS.length - 1 && (step += 1)} disabled={step >= STEPS.length - 1} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 disabled:opacity-30 transition-colors">{T.step}</button>
  <button on:click={() => (step = 0)} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors ml-2">{T.reset}</button>
  <span class="ml-2 tabular-nums text-stone-500 dark:text-stone-400">{step}/{STEPS.length - 1}</span>
</div>
