<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  interface Item {
    w: number;
    v: number;
  }

  const ITEMS: Item[] = [
    { w: 2, v: 3 },
    { w: 3, v: 4 },
    { w: 4, v: 5 }
  ];
  const CAP = 5;

  // dp[i][w] = melhor valor com os i primeiros itens e capacidade w
  const ROWS = ITEMS.length + 1;
  const COLS = CAP + 1;
  const table: number[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  for (let i = 1; i < ROWS; i++) {
    for (let w = 0; w < COLS; w++) {
      const skip = table[i - 1][w];
      const take = ITEMS[i - 1].w <= w ? table[i - 1][w - ITEMS[i - 1].w] + ITEMS[i - 1].v : -1;
      table[i][w] = Math.max(skip, take);
    }
  }
  const ORDER: [number, number][] = [];
  for (let i = 1; i < ROWS; i++) for (let w = 0; w < COLS; w++) ORDER.push([i, w]);

  let step = 0;

  function advance() {
    if (step < ORDER.length) step += 1;
  }

  function reset() {
    step = 0;
  }

  $: filled = new Set(ORDER.slice(0, step).map(([i, w]) => `${i}-${w}`));
  $: cur = step < ORDER.length ? ORDER[step] : null;

  $: T =
    locale === 'pt'
      ? { step: 'Preencher próxima', reset: 'Zerar', items: 'itens (peso, valor)', cap: 'capacidade 5' }
      : { step: 'Fill next', reset: 'Reset', items: 'items (weight, value)', cap: 'capacity 5' };
</script>

<p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-2">{T.items}: {ITEMS.map((it) => `(${it.w},${it.v})`).join(' ')} · {T.cap}</p>
<div class="rounded-xl border border-stone-200 dark:border-stone-800 overflow-x-auto">
  <table class="w-full text-sm mono tabular-nums">
    <thead>
      <tr class="border-b border-stone-200 dark:border-stone-800">
        <th class="px-3 py-2 text-left font-medium text-stone-500 dark:text-stone-400">i\w</th>
        {#each Array(COLS) as _, w}<th class="px-2 py-2 font-medium text-stone-500 dark:text-stone-400">{w}</th>{/each}
      </tr>
    </thead>
    <tbody>
      {#each Array(ROWS) as _, i}
        <tr class="border-b border-stone-100 dark:border-stone-800/60 last:border-0">
          <td class="px-3 py-1.5 font-bold">{i}</td>
          {#each Array(COLS) as _, w}
            {@const shown = filled.has(`${i}-${w}`)}
            {@const isCur = cur !== null && cur[0] === i && cur[1] === w}
            <td class="text-center px-2 py-1.5 {isCur ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold rounded' : ''}">
              {shown || isCur ? table[i][w] : '·'}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
<div class="mono mt-3 text-xs">
  <button on:click={advance} disabled={step >= ORDER.length} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 disabled:opacity-30 transition-colors">{T.step}</button>
  <button on:click={reset} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors ml-2">{T.reset}</button>
  <span class="ml-2 tabular-nums text-stone-500 dark:text-stone-400">{step}/{ORDER.length}</span>
</div>
