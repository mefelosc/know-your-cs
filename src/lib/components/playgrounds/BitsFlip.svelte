<script lang="ts">
  import { bitsToDecimal, decimalToBits } from '$lib/bits';

  export let locale: 'pt' | 'en' = 'pt';

  let bits: boolean[] = decimalToBits(65);

  $: value = bitsToDecimal(bits);

  function toggle(i: number) {
    bits = bits.map((b, j) => (j === i ? !b : b));
  }

  function preset(n: number) {
    bits = decimalToBits(n);
  }
</script>

<div class="grid grid-cols-8 gap-1.5" role="group" aria-label="byte">
  {#each bits as b, i}
    <button
      on:click={() => toggle(i)}
      aria-pressed={b}
      aria-label={locale === 'pt' ? `bit ${8 - i} de 8` : `bit ${8 - i} of 8`}
      class="mono aspect-square rounded-lg border text-lg font-bold tabular-nums transition-colors {b ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-400 hover:border-stone-500'}"
    >{b ? 1 : 0}</button>
  {/each}
</div>
<div class="mono grid grid-cols-3 gap-2 mt-4 text-center">
  <div class="rounded-lg bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800 px-2 py-2">
    <p class="text-[0.625rem] uppercase tracking-widest text-stone-500 dark:text-stone-400">dec</p>
    <p class="text-lg font-bold tabular-nums">{value}</p>
  </div>
  <div class="rounded-lg bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800 px-2 py-2">
    <p class="text-[0.625rem] uppercase tracking-widest text-stone-500 dark:text-stone-400">bin</p>
    <p class="text-lg font-bold tabular-nums">{bits.map((b) => (b ? '1' : '0')).join('').slice(0, 4)}<span class="opacity-40">{bits.map((b) => (b ? '1' : '0')).join('').slice(4)}</span></p>
  </div>
  <div class="rounded-lg bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800 px-2 py-2">
    <p class="text-[0.625rem] uppercase tracking-widest text-stone-500 dark:text-stone-400">char</p>
    <p class="text-lg font-bold tabular-nums">{value >= 32 && value <= 126 ? String.fromCharCode(value) : '·'}</p>
  </div>
</div>
<div class="flex gap-2 mt-3">
  <button on:click={() => preset(0)} class="mono flex-1 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-bold py-2 hover:border-stone-500 transition-colors">0</button>
  <button on:click={() => preset(65)} class="mono flex-1 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-bold py-2 hover:border-stone-500 transition-colors">65 · A</button>
  <button on:click={() => preset(255)} class="mono flex-1 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-bold py-2 hover:border-stone-500 transition-colors">255</button>
</div>
