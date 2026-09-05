<script lang="ts">
  import { onDestroy } from 'svelte';

  export let locale: 'pt' | 'en' = 'pt';

  interface TraceStep {
    arr: number[];
    comps: number;
    swaps: number;
  }

  const START = [5, 2, 8, 1, 9, 3, 7, 4];

  function bubble(a0: number[]): TraceStep[] {
    const a = [...a0];
    const out: TraceStep[] = [{ arr: [...a], comps: 0, swaps: 0 }];
    let comps = 0;
    let swaps = 0;
    for (let n = a.length; n > 1; n--) {
      for (let i = 0; i < n - 1; i++) {
        comps++;
        if (a[i] > a[i + 1]) {
          [a[i], a[i + 1]] = [a[i + 1], a[i]];
          swaps++;
        }
        out.push({ arr: [...a], comps, swaps });
      }
    }
    return out;
  }

  function selection(a0: number[]): TraceStep[] {
    const a = [...a0];
    const out: TraceStep[] = [{ arr: [...a], comps: 0, swaps: 0 }];
    let comps = 0;
    let swaps = 0;
    for (let i = 0; i < a.length - 1; i++) {
      let m = i;
      for (let j = i + 1; j < a.length; j++) {
        comps++;
        if (a[j] < a[m]) m = j;
        out.push({ arr: [...a], comps, swaps });
      }
      if (m !== i) {
        [a[i], a[m]] = [a[m], a[i]];
        swaps++;
      }
      out.push({ arr: [...a], comps, swaps });
    }
    return out;
  }

  function insertion(a0: number[]): TraceStep[] {
    const a = [...a0];
    const out: TraceStep[] = [{ arr: [...a], comps: 0, swaps: 0 }];
    let comps = 0;
    let swaps = 0;
    for (let i = 1; i < a.length; i++) {
      const key = a[i];
      let j = i - 1;
      while (j >= 0) {
        comps++;
        if (a[j] <= key) break;
        a[j + 1] = a[j];
        swaps++;
        j--;
        out.push({ arr: [...a], comps, swaps });
      }
      a[j + 1] = key;
      out.push({ arr: [...a], comps, swaps });
    }
    return out;
  }

  const ALGOS = [
    { id: 'bubble', name: 'Bubble', trace: bubble(START) },
    { id: 'selection', name: 'Selection', trace: selection(START) },
    { id: 'insertion', name: 'Insertion', trace: insertion(START) }
  ];
  const maxSteps = Math.max(...ALGOS.map((a) => a.trace.length - 1));

  let step = 0;
  let playing = false;
  let speed = 2;
  let timer: ReturnType<typeof setInterval> | null = null;
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  function stateAt(algo: (typeof ALGOS)[number]): TraceStep {
    return algo.trace[Math.min(step, algo.trace.length - 1)];
  }

  function stop() {
    playing = false;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function playPause() {
    if (reduceMotion) return;
    if (playing) {
      stop();
      return;
    }
    if (step >= maxSteps) step = 0;
    playing = true;
    timer = setInterval(() => {
      step += 1;
      if (step >= maxSteps) stop();
    }, Math.round(600 / speed));
  }

  function reset() {
    stop();
    step = 0;
  }

  onDestroy(stop);

  const T =
    locale === 'pt'
      ? { step: 'Passo', play: 'Rodar', pause: 'Pausar', reset: 'Zerar', speed: 'Vel.', comp: 'comparações', swaps: 'trocas' }
      : { step: 'Step', play: 'Run', pause: 'Pause', reset: 'Reset', speed: 'Speed', comp: 'comparisons', swaps: 'swaps' };
</script>

<div class="grid gap-4 sm:grid-cols-3">
  {#each ALGOS as algo}
    {@const st = stateAt(algo)}
    <div>
      <p class="mono text-xs font-bold mb-2">{algo.name}</p>
      <div class="flex items-end gap-1 h-28 rounded-lg bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800 px-2 py-2">
        {#each st.arr as v}
          <div class="flex-1 rounded bg-stone-700 dark:bg-stone-300" style="height: {(v / 9) * 100}%"></div>
        {/each}
      </div>
      <p class="mono text-[11px] text-stone-500 dark:text-stone-400 tabular-nums mt-1.5">
        {st.comps} {T.comp} · {st.swaps} {T.swaps}
      </p>
    </div>
  {/each}
</div>
<div class="mono flex items-center gap-2 mt-4 text-xs">
  <button on:click={() => step < maxSteps && (step += 1)} disabled={step >= maxSteps} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 disabled:opacity-30 transition-colors">{T.step}</button>
  {#if !reduceMotion}
    <button on:click={playPause} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{playing ? T.pause : T.play}</button>
    <label class="flex items-center gap-1.5 text-stone-500 dark:text-stone-400">
      {T.speed}
      <select bind:value={speed} class="rounded-lg border border-stone-300 dark:border-stone-700 bg-transparent px-2 py-2">
        <option value={1}>1×</option>
        <option value={2}>2×</option>
        <option value={4}>4×</option>
      </select>
    </label>
  {/if}
  <button on:click={reset} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.reset}</button>
  <span class="ml-auto tabular-nums text-stone-500 dark:text-stone-400">{step}/{maxSteps}</span>
</div>
