<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';

  let voltage = 1.2; // Volts
  let resistance = 100; // Ohms
  let freqGhz = 3.0; // GHz (CMOS dynamic power P = C * V^2 * f)

  $: currentMa = (voltage / resistance) * 1000;
  $: resistorMw = voltage * currentMa;
  // Normalizado para 65W em 1.2V @ 3.0 GHz
  $: cmosWatts = 65 * ((voltage / 1.2) ** 2) * (freqGhz / 3.0);
  $: cmosPct = Math.min(100, Math.round((cmosWatts / 150) * 100));
</script>

<div class="space-y-4">
  <div class="grid gap-3 sm:grid-cols-3">
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Tensão (V)' : 'Voltage (V)'}</span>
        <strong>{voltage.toFixed(2)} V</strong>
      </span>
      <input type="range" min="0.6" max="1.8" step="0.05" bind:value={voltage} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Resistência (R)' : 'Resistance (R)'}</span>
        <strong>{resistance} Ω</strong>
      </span>
      <input type="range" min="20" max="500" step="10" bind:value={resistance} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Clock CPU (f)' : 'CPU clock (f)'}</span>
        <strong>{freqGhz.toFixed(1)} GHz</strong>
      </span>
      <input type="range" min="1.0" max="5.0" step="0.2" bind:value={freqGhz} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
  </div>

  <div class="mono grid grid-cols-3 gap-2 text-xs">
    <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'Lei de Ohm (I = V/R)' : 'Ohm’s Law (I = V/R)'}</p>
      <p class="mt-0.5 text-sm font-bold tabular-nums">{currentMa.toFixed(1)} mA</p>
    </div>
    <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'Calor no resistor' : 'Resistor heat'}</p>
      <p class="mt-0.5 text-sm font-bold tabular-nums">{resistorMw.toFixed(1)} mW</p>
    </div>
    <div class="rounded-xl border border-amber-500/50 bg-amber-500/10 p-3">
      <p class="text-[0.625rem] uppercase text-amber-800 dark:text-amber-200">CMOS (P ∝ V²·f)</p>
      <p class="mt-0.5 text-sm font-bold tabular-nums text-stone-900 dark:text-stone-100">{cmosWatts.toFixed(1)} W</p>
    </div>
  </div>

  <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
    <p class="text-[0.78125rem] text-stone-600 dark:text-stone-400">
      {pt
        ? 'Observe a parede de potência: dobrar o clock dobra os watts, mas subir a tensão de 0,9 V para 1,8 V multiplica o calor por 4× (V²).'
        : 'Watch the power wall: doubling clock doubles watts, but raising voltage from 0.9 V to 1.8 V quadruples heat (V²).'}
    </p>
    <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
      <div class="h-full rounded-full bg-amber-600 dark:bg-amber-400 transition-all" style="width: {cmosPct}%"></div>
    </div>
  </div>
</div>
