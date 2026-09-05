<script lang="ts">
  import { onDestroy } from 'svelte';

  export let locale: 'pt' | 'en' = 'pt';

  const MAX = 12;

  let live = 2; // blocos alcançáveis
  let garbage = 0; // inalcançáveis (vazamento)
  let gc = false;
  let iter = 0;
  let oom = false;
  let timer: ReturnType<typeof setInterval> | null = null;
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function sweep() {
    if (gc) garbage = 0;
  }

  function cycle() {
    if (oom) return;
    iter += 1;
    garbage += 1; // cada iteração abandona 1 bloco
    sweep();
    if (live + garbage > MAX) oom = true;
  }

  function toggleAuto() {
    if (reduceMotion) return;
    if (timer) {
      stop();
      return;
    }
    timer = setInterval(() => {
      cycle();
      if (oom) stop();
    }, 700);
  }

  function reset() {
    stop();
    live = 2;
    garbage = 0;
    iter = 0;
    oom = false;
  }

  onDestroy(stop);

  const T =
    locale === 'pt'
      ? { gc: 'GC ligado', iter: 'Iterar', auto: 'Auto', reset: 'Zerar', live: 'vivos', leak: 'vazados', oom: 'OOM! heap estourou.' }
      : { gc: 'GC on', iter: 'Iterate', auto: 'Auto', reset: 'Reset', live: 'live', leak: 'leaked', oom: 'OOM! heap burst.' };
</script>

<label class="mono flex items-center gap-2 text-xs font-bold mb-3 cursor-pointer">
  <input type="checkbox" bind:checked={gc} on:change={sweep} class="w-4 h-4 accent-stone-900 dark:accent-stone-100" />
  {T.gc}
</label>
<div class="flex flex-wrap gap-1.5 min-h-[52px] rounded-xl bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800 p-2" role="img" aria-label="heap">
  {#each Array(live) as _}
    <span class="mono w-8 h-8 rounded-lg bg-stone-700 dark:bg-stone-300"></span>
  {/each}
  {#each Array(Math.min(garbage, MAX)) as _}
    <span class="mono w-8 h-8 rounded-lg bg-red-700/70 dark:bg-red-500/70"></span>
  {/each}
</div>
<div class="mono flex flex-wrap items-center gap-2 mt-3 text-xs">
  <button on:click={cycle} disabled={oom} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 disabled:opacity-30 transition-colors">{T.iter}</button>
  {#if !reduceMotion}
    <button on:click={toggleAuto} aria-pressed={timer !== null} class="rounded-lg border px-4 py-2 font-bold {timer ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 hover:border-stone-500'} transition-colors">{T.auto}</button>
  {/if}
  <button on:click={reset} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.reset}</button>
  <span class="tabular-nums text-stone-500 dark:text-stone-400 ml-auto">iter {iter} · {live} {T.live} · {garbage} {T.leak}</span>
</div>
{#if oom}
  <p class="mt-2 text-sm font-bold text-red-700 dark:text-red-300">✗ {T.oom}</p>
{/if}
