<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';

  let batteryMah = 2000;
  let sleepUa = 20; // 20 µA deep sleep
  let activeMa = 80; // 80 mA radio TX
  let activeSec = 2; // seconds awake per cycle
  let cycleMin = 10; // cycle period in minutes

  $: cycleSec = cycleMin * 60;
  $: duty = activeSec / cycleSec;
  $: avgMa = activeMa * duty + (sleepUa / 1000) * (1 - duty);
  $: hours = batteryMah / avgMa;
  $: days = hours / 24;
  $: radioSharePct = Math.round(((activeMa * duty) / avgMa) * 100);
</script>

<div class="space-y-4">
  <div class="grid gap-3 sm:grid-cols-2">
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Bateria (mAh)' : 'Battery (mAh)'}</span>
        <strong>{batteryMah} mAh</strong>
      </span>
      <input type="range" min="500" max="5000" step="100" bind:value={batteryMah} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Rádio ativo por ciclo' : 'Radio active per cycle'}</span>
        <strong>{activeSec} s</strong>
      </span>
      <input type="range" min="1" max="30" step="1" bind:value={activeSec} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Intervalo entre envios' : 'Wake interval'}</span>
        <strong>{cycleMin} min</strong>
      </span>
      <input type="range" min="1" max="60" step="1" bind:value={cycleMin} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Corrente em deep sleep' : 'Deep sleep current'}</span>
        <strong>{sleepUa} µA</strong>
      </span>
      <input type="range" min="5" max="500" step="5" bind:value={sleepUa} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
  </div>

  <div class="mono grid grid-cols-3 gap-2 text-xs">
    <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">Duty cycle</p>
      <p class="mt-0.5 text-sm font-bold tabular-nums">{(duty * 100).toFixed(2)}%</p>
    </div>
    <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'Corrente média' : 'Average current'}</p>
      <p class="mt-0.5 text-sm font-bold tabular-nums">{avgMa.toFixed(3)} mA</p>
    </div>
    <div class="rounded-xl border border-amber-500/50 bg-amber-500/10 p-3">
      <p class="text-[0.625rem] uppercase text-amber-800 dark:text-amber-200">{pt ? 'Autonomia' : 'Battery life'}</p>
      <p class="mt-0.5 text-sm font-bold tabular-nums text-stone-900 dark:text-stone-100">{days.toFixed(0)} {pt ? 'dias' : 'days'}</p>
    </div>
  </div>

  <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
    <p class="mono text-[0.65625rem] text-stone-600 dark:text-stone-400">
      {pt
        ? `Rádio consome ${radioSharePct}% da energia total · Deep sleep consome ${100 - radioSharePct}%`
        : `Radio accounts for ${radioSharePct}% of total energy · Deep sleep accounts for ${100 - radioSharePct}%`}
    </p>
    <div class="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
      <div class="bg-amber-600 dark:bg-amber-400" style="width: {radioSharePct}%"></div>
    </div>
  </div>
</div>
