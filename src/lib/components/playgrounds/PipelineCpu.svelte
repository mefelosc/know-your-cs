<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const STAGES = ['IF', 'ID', 'EX', 'MEM', 'WB'];
  const INSTRS = ['I1', 'I2', 'I3'];
  // ciclo -> estágio de cada instrução (-1 = ainda não entrou / 5 = saiu)
  const FLOW: number[][] = [
    [0, -1, -1],
    [1, 0, -1],
    [2, 1, 0],
    [3, 2, 1],
    [4, 3, 2],
    [5, 4, 3],
    [5, 5, 4],
    [5, 5, 5]
  ];

  let cycle = 0;
  const maxCycle = FLOW.length - 1;

  function step() {
    if (cycle < maxCycle) cycle += 1;
  }

  function reset() {
    cycle = 0;
  }

  $: T =
    locale === 'pt'
      ? { step: 'Ciclo +1', reset: 'Zerar', done: 'estágios por instrução', note: 'Encher e esvaziar custa: bolhas nas pontas.' }
      : { step: 'Cycle +1', reset: 'Reset', done: 'stages per instruction', note: 'Filling and draining costs: bubbles at the edges.' };
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 overflow-hidden">
  <table class="w-full text-sm">
    <thead>
      <tr class="mono text-[0.6875rem] uppercase tracking-widest text-stone-500 dark:text-stone-400 border-b border-stone-200 dark:border-stone-800">
        <th class="text-left font-medium px-4 py-2">t</th>
        {#each INSTRS as ins}
          <th class="font-medium px-2 py-2">{ins}</th>
        {/each}
      </tr>
    </thead>
    <tbody class="mono tabular-nums">
      {#each FLOW as flow, c}
        {@const active = c === cycle}
        {@const past = c < cycle}
        <tr class="border-b border-stone-100 dark:border-stone-800/60 last:border-0 {active ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : ''} {past ? '' : 'opacity-45'}">
          <td class="px-4 py-1.5">{c + 1}</td>
          {#each flow as st}
            <td class="text-center px-2 py-1.5">{st < 0 || st > 4 ? '·' : STAGES[st]}</td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
<div class="mono flex items-center gap-2 mt-3 text-xs">
  <button on:click={step} disabled={cycle >= maxCycle} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 disabled:opacity-30 transition-colors">{T.step}</button>
  <button on:click={reset} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.reset}</button>
  <span class="tabular-nums text-stone-500 dark:text-stone-400">3 {T.done}</span>
</div>
<p class="text-[0.8125rem] text-stone-500 dark:text-stone-400 mt-2">{T.note}</p>
