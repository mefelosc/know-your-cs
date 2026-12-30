<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';

  interface StepState {
    pc: string;
    instr: string;
    notePt: string;
    noteEn: string;
    ra: string;
    sp: string;
    a0: string;
    t0: string;
    stack: { addr: string; label: string; val: string; active?: boolean }[];
  }

  const STEPS: StepState[] = [
    {
      pc: '0x1000',
      instr: 'LI a0, 7',
      notePt: 'main prepara o argumento (7) em a0 antes de chamar dobro(x).',
      noteEn: 'main puts the argument (7) into a0 before calling double_val(x).',
      ra: '0x0800',
      sp: '0xFFF0',
      a0: '7',
      t0: '0',
      stack: [{ addr: '0xFFF0', label: 'main frame', val: '0x0800' }]
    },
    {
      pc: '0x1004',
      instr: 'JAL ra, dobro',
      notePt: 'JAL salta para dobro (0x2000) e grava o endereço de retorno 0x1008 em ra (não na pilha!).',
      noteEn: 'JAL jumps to double_val (0x2000) and stores return address 0x1008 in ra (not on the stack!).',
      ra: '0x1008',
      sp: '0xFFF0',
      a0: '7',
      t0: '0',
      stack: [{ addr: '0xFFF0', label: 'main frame', val: '0x0800' }]
    },
    {
      pc: '0x2000',
      instr: 'ADDI sp, sp, -16',
      notePt: 'Prólogo: a pilha cresce para baixo (sp diminui 16 bytes) para abrir o frame da função.',
      noteEn: 'Prologue: the stack grows downward (sp decreases by 16 bytes) to allocate the function frame.',
      ra: '0x1008',
      sp: '0xFFE0',
      a0: '7',
      t0: '0',
      stack: [
        { addr: '0xFFF0', label: 'main frame', val: '0x0800' },
        { addr: '0xFFE8', label: 'slot ra', val: '---', active: true },
        { addr: '0xFFE0', label: 'slot local', val: '---', active: true }
      ]
    },
    {
      pc: '0x2004',
      instr: 'SD ra, 8(sp)',
      notePt: 'Como a função pode fazer subchamadas, salva ra na pilha para não perdê-lo.',
      noteEn: 'Because the function may call others, it saves ra onto the stack so it is not overwritten.',
      ra: '0x1008',
      sp: '0xFFE0',
      a0: '7',
      t0: '0',
      stack: [
        { addr: '0xFFF0', label: 'main frame', val: '0x0800' },
        { addr: '0xFFE8', label: 'ra salvo', val: '0x1008', active: true },
        { addr: '0xFFE0', label: 'slot local', val: '---' }
      ]
    },
    {
      pc: '0x2008',
      instr: 'ADD a0, a0, a0',
      notePt: 'Corpo executa: dobra a0 (7 + 7 = 14) e deixa o resultado no próprio a0 (convenção de retorno).',
      noteEn: 'Body runs: doubles a0 (7 + 7 = 14) and places the return value right in a0.',
      ra: '0x1008',
      sp: '0xFFE0',
      a0: '14',
      t0: '14',
      stack: [
        { addr: '0xFFF0', label: 'main frame', val: '0x0800' },
        { addr: '0xFFE8', label: 'ra salvo', val: '0x1008' },
        { addr: '0xFFE0', label: 'slot local', val: '14', active: true }
      ]
    },
    {
      pc: '0x200C',
      instr: 'LD ra, 8(sp) ; ADDI sp, sp, 16',
      notePt: 'Epílogo: restaura ra da pilha e devolve os 16 bytes subindo sp de volta para 0xFFF0.',
      noteEn: 'Epilogue: restores ra from the stack and reclaims 16 bytes by moving sp back up to 0xFFF0.',
      ra: '0x1008',
      sp: '0xFFF0',
      a0: '14',
      t0: '14',
      stack: [{ addr: '0xFFF0', label: 'main frame', val: '0x0800', active: true }]
    },
    {
      pc: '0x1008',
      instr: 'RET (jalr x0, ra, 0)',
      notePt: 'CPU salta de volta para 0x1008 (o valor de ra). main continua com o retorno 14 em a0.',
      noteEn: 'CPU jumps back to 0x1008 (the value in ra). main resumes with return value 14 in a0.',
      ra: '0x1008',
      sp: '0xFFF0',
      a0: '14',
      t0: '14',
      stack: [{ addr: '0xFFF0', label: 'main frame', val: '0x0800' }]
    }
  ];

  let idx = 0;
  $: cur = STEPS[idx];
</script>

<div class="space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2">
    <div class="flex items-center gap-1.5">
      <button
        type="button"
        on:click={() => (idx = Math.max(0, idx - 1))}
        disabled={idx === 0}
        class="mono rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold disabled:opacity-35 hover:border-stone-500 dark:border-stone-700"
      >← {pt ? 'Anterior' : 'Prev'}</button>
      <button
        type="button"
        on:click={() => (idx = Math.min(STEPS.length - 1, idx + 1))}
        disabled={idx === STEPS.length - 1}
        class="mono rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-35 hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
      >{pt ? 'Próxima instrução' : 'Next instruction'} →</button>
      <button
        type="button"
        on:click={() => (idx = 0)}
        class="mono rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs text-stone-600 hover:border-stone-500 dark:border-stone-700 dark:text-stone-400"
      >↺</button>
    </div>
    <span class="mono text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
      {pt ? 'Passo' : 'Step'} {idx + 1}/{STEPS.length} · PC={cur.pc}
    </span>
  </div>

  <div class="rounded-xl border border-amber-500/40 bg-amber-500/[0.06] px-4 py-3">
    <p class="mono text-[0.8125rem] font-bold text-stone-900 dark:text-stone-100">{cur.instr}</p>
    <p class="mt-1 text-[0.8125rem] text-stone-700 dark:text-stone-300">{pt ? cur.notePt : cur.noteEn}</p>
  </div>

  <div class="grid gap-3 sm:grid-cols-2">
    <div class="rounded-xl border border-stone-200 bg-white/80 p-3.5 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="mono text-[0.625rem] font-bold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
        {pt ? 'Registradores RISC-V' : 'RISC-V Registers'}
      </p>
      <dl class="mono mt-2.5 grid grid-cols-2 gap-2 text-xs">
        <div class="rounded-lg border border-stone-200 px-2.5 py-1.5 dark:border-stone-800">
          <dt class="text-[0.625rem] text-stone-500">ra (retorno)</dt>
          <dd class="font-bold text-amber-800 dark:text-amber-200">{cur.ra}</dd>
        </div>
        <div class="rounded-lg border border-stone-200 px-2.5 py-1.5 dark:border-stone-800">
          <dt class="text-[0.625rem] text-stone-500">sp (topo pilha)</dt>
          <dd class="font-bold text-stone-900 dark:text-stone-100">{cur.sp}</dd>
        </div>
        <div class="rounded-lg border border-stone-200 px-2.5 py-1.5 dark:border-stone-800">
          <dt class="text-[0.625rem] text-stone-500">a0 (arg/ret)</dt>
          <dd class="font-bold text-stone-900 dark:text-stone-100">{cur.a0}</dd>
        </div>
        <div class="rounded-lg border border-stone-200 px-2.5 py-1.5 dark:border-stone-800">
          <dt class="text-[0.625rem] text-stone-500">t0 (temp)</dt>
          <dd class="font-bold text-stone-700 dark:text-stone-300">{cur.t0}</dd>
        </div>
      </dl>
    </div>

    <div class="rounded-xl border border-stone-200 bg-white/80 p-3.5 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="mono text-[0.625rem] font-bold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
        {pt ? 'Pilha na RAM (cresce para baixo ↓)' : 'RAM Stack (grows downward ↓)'}
      </p>
      <ul class="mono mt-2.5 space-y-1.5 text-xs">
        {#each cur.stack as slot}
          <li class="flex items-center justify-between rounded-lg border px-2.5 py-1.5 {slot.active
            ? 'border-amber-500/60 bg-amber-500/10 text-stone-950 dark:text-stone-50'
            : 'border-stone-200 text-stone-700 dark:border-stone-800 dark:text-stone-300'}">
            <span class="text-[0.65625rem] opacity-75">{slot.addr}</span>
            <span class="font-semibold">{slot.label}</span>
            <span class="tabular-nums">{slot.val}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</div>
