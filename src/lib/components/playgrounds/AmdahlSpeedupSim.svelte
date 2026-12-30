<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const CORE_COUNTS = [1, 2, 4, 8, 16, 32, 64];
  let parallelPct = 85;
  let selectedCores = 16;

  $: p = parallelPct / 100;
  $: serial = 1 - p;
  $: amdahl = 1 / (serial + p / selectedCores);
  $: ceiling = serial > 0 ? 1 / serial : Infinity;
  $: gustafson = serial + p * selectedCores;
  $: efficiency = (amdahl / selectedCores) * 100;
  $: bars = CORE_COUNTS.map((n) => ({
    n,
    s: 1 / (serial + p / n)
  }));
  $: maxBar = Math.max(1, ...bars.map((b) => b.s));

  $: T =
    locale === 'pt'
      ? {
          kicker: 'Lei de Amdahl vs. Gustafson · teto de speedup em CPU multicore',
          parLabel: 'Fração paralelizável (p)',
          coresLabel: 'Núcleos de CPU (N)',
          amdahl: 'Amdahl (carga fixa)',
          ceiling: 'Teto (N → ∞)',
          gustafson: 'Gustafson (carga cresce)',
          eff: 'Eficiência S(N)/N'
        }
      : {
          kicker: "Amdahl's vs. Gustafson's law · multicore CPU speedup ceiling",
          parLabel: 'Parallel fraction (p)',
          coresLabel: 'CPU cores (N)',
          amdahl: 'Amdahl (fixed workload)',
          ceiling: 'Ceiling (N → ∞)',
          gustafson: 'Gustafson (scaled workload)',
          eff: 'Efficiency S(N)/N'
        };
</script>

<p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-3">{T.kicker}</p>

<div class="grid sm:grid-cols-2 gap-3 mb-4 mono text-xs">
  <label class="block">
    <span class="text-stone-600 dark:text-stone-300">{T.parLabel}: <strong>{parallelPct}%</strong> ({locale === 'pt' ? 'serial' : 'serial'}: {100 - parallelPct}%)</span>
    <input type="range" min="10" max="99" step="1" bind:value={parallelPct} class="w-full mt-1 accent-amber-600" />
  </label>
  <div>
    <span class="text-stone-600 dark:text-stone-300 block mb-1">{T.coresLabel}: <strong>{selectedCores}</strong></span>
    <div class="flex flex-wrap gap-1">
      {#each CORE_COUNTS as n}
        <button
          type="button"
          on:click={() => (selectedCores = n)}
          aria-pressed={selectedCores === n}
          class="rounded-md border px-2 py-1 text-[0.6875rem] font-bold tabular-nums transition-colors {selectedCores === n
            ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
            : 'border-stone-300 dark:border-stone-700 hover:border-stone-500'}"
        >
          {n}
        </button>
      {/each}
    </div>
  </div>
</div>

<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 mono">
  <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-2.5">
    <p class="text-[0.625rem] text-stone-500 dark:text-stone-400">{T.amdahl}</p>
    <p class="text-lg font-bold tabular-nums text-amber-700 dark:text-amber-300">{amdahl.toFixed(2)}×</p>
  </div>
  <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-2.5">
    <p class="text-[0.625rem] text-stone-500 dark:text-stone-400">{T.ceiling}</p>
    <p class="text-lg font-bold tabular-nums">{ceiling.toFixed(2)}×</p>
  </div>
  <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-2.5">
    <p class="text-[0.625rem] text-stone-500 dark:text-stone-400">{T.gustafson}</p>
    <p class="text-lg font-bold tabular-nums">{gustafson.toFixed(2)}×</p>
  </div>
  <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-2.5">
    <p class="text-[0.625rem] text-stone-500 dark:text-stone-400">{T.eff}</p>
    <p class="text-lg font-bold tabular-nums">{efficiency.toFixed(1)}%</p>
  </div>
</div>

<div class="space-y-1.5 mono text-[0.6875rem] tabular-nums" role="img" aria-label="Amdahl speedup bars">
  {#each bars as b}
    <div class="flex items-center gap-2">
      <span class="w-10 text-right text-stone-500 dark:text-stone-400">{b.n}c</span>
      <div class="flex-1 h-4 rounded bg-stone-200/70 dark:bg-stone-800 overflow-hidden">
        <div
          class="h-full rounded transition-all {b.n === selectedCores ? 'bg-amber-600 dark:bg-amber-400' : 'bg-stone-800 dark:bg-stone-300'}"
          style="width: {Math.max(4, (b.s / maxBar) * 100)}%"
        ></div>
      </div>
      <span class="w-14 text-stone-600 dark:text-stone-300">{b.s.toFixed(2)}×</span>
    </div>
  {/each}
</div>
