<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const ARR = [2, 5, 9, 14, 21, 33, 55, 89];

  let target = 21;
  let lo = 0;
  let hi = ARR.length - 1;
  let mid: number | null = null;
  let comps = 0;
  let done: 'found' | 'missing' | null = null;

  function reset(t: number) {
    target = t;
    lo = 0;
    hi = ARR.length - 1;
    mid = null;
    comps = 0;
    done = null;
  }

  function step() {
    if (done) return;
    if (lo > hi) {
      done = 'missing';
      return;
    }
    mid = Math.floor((lo + hi) / 2);
    comps += 1;
    if (ARR[mid] === target) done = 'found';
    else if (ARR[mid] < target) lo = mid + 1;
    else hi = mid - 1;
    if (!done && lo > hi) done = 'missing';
  }

  const T =
    locale === 'pt'
      ? { target: 'Alvo', step: 'Passo', reset: 'Zerar', comp: 'comparações', found: 'achou!', missing: 'não existe' }
      : { target: 'Target', step: 'Step', reset: 'Reset', comp: 'comparisons', found: 'found!', missing: 'absent' };
</script>

<div class="flex flex-wrap gap-1.5 mb-3" role="group" aria-label={T.target}>
  {#each ARR as v}
    <button
      on:click={() => reset(v)}
      aria-pressed={target === v}
      class="mono rounded-lg border px-2.5 py-1.5 text-sm font-bold tabular-nums transition-colors {target === v ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 hover:border-stone-500'}"
    >{v}</button>
  {/each}
</div>
<div class="flex items-end gap-1 h-28 rounded-lg bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800 px-2 py-2">
  {#each ARR as v, i}
    {@const out = i < lo || i > hi}
    {@const isMid = mid === i && !done}
    <div
      class="flex-1 rounded transition-all {(done === 'found' && v === target) || isMid ? 'bg-stone-900 dark:bg-stone-100' : out ? 'bg-stone-200 dark:bg-stone-800' : 'bg-stone-500 dark:bg-stone-400'}"
      style="height: {(v / 89) * 100}%"
      title={`${v}`}
    ></div>
  {/each}
</div>
<div class="mono flex items-center gap-2 mt-3 text-xs">
  <button on:click={step} disabled={!!done} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 disabled:opacity-30 transition-colors">{T.step}</button>
  <button on:click={() => reset(target)} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.reset}</button>
  <span class="tabular-nums text-stone-500 dark:text-stone-400">[{lo}, {hi}] · {comps} {T.comp}</span>
  {#if done}
    <span class="ml-auto font-bold {done === 'found' ? '' : 'text-stone-500 dark:text-stone-400'}">
      {target} {done === 'found' ? T.found : T.missing}
    </span>
  {/if}
</div>
