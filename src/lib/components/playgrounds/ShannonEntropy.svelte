<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  let p = 50; // % cara

  $: q = p / 100;
  $: h = q <= 0 || q >= 1 ? 0 : -(q * Math.log2(q) + (1 - q) * Math.log2(1 - q));
  $: h4 = 2; // dado justo de 4 faces: sempre 2 bits

  $: T =
    locale === 'pt'
      ? {
          coin: 'Moeda viciada: % de cara',
          entropy: 'entropia',
          bit: 'bit',
          note: 'Meio a meio = surpresa máxima (1 bit). Certeza = zero surpresa.',
          die: 'Dado justo de 4 faces: sempre 2 bits, não importa o resto.'
        }
      : {
          coin: 'Biased coin: % heads',
          entropy: 'entropy',
          bit: 'bit',
          note: 'Fifty-fifty = max surprise (1 bit). Certainty = zero surprise.',
          die: 'Fair 4-sided die: always 2 bits, whatever else.'
        };
</script>

<label class="mono block text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1.5" for="shannon-p">{T.coin}</label>
<div class="flex items-center gap-3">
  <input
    id="shannon-p"
    type="range"
    min="0"
    max="100"
    step="1"
    bind:value={p}
    class="flex-1 accent-stone-900 dark:accent-stone-100"
  />
  <span class="mono text-sm font-bold tabular-nums w-12 text-right">{p}%</span>
</div>
<div class="rounded-xl bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800 px-4 py-3 mt-3">
  <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">H = −p·log₂p − (1−p)·log₂(1−p)</p>
  <div class="flex items-end gap-3 mt-2">
    <div class="flex-1 h-24 rounded-lg bg-stone-200 dark:bg-stone-800 overflow-hidden flex items-end">
      <div class="w-full bg-stone-700 dark:bg-stone-300 transition-all" style="height: {h * 100}%"></div>
    </div>
    <p class="mono text-3xl font-bold tabular-nums">{h.toFixed(2)}<span class="text-sm font-normal text-stone-500 dark:text-stone-400"> {T.bit}</span></p>
  </div>
</div>
<p class="text-[0.8125rem] text-stone-600 dark:text-stone-400 mt-3 leading-relaxed">{T.note}</p>
<p class="mono text-[0.6875rem] text-stone-500 dark:text-stone-400 tabular-nums mt-2">{T.die} (H = {h4.toFixed(2)} {T.bit})</p>
