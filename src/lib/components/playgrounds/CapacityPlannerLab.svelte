<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';

  let writesPerMonthM = 100; // milhões/mês
  let readWriteRatio = 10;
  let payloadBytes = 500;
  let latencyMs = 20;

  $: writeQps = (writesPerMonthM * 1_000_000) / (30 * 86400);
  $: readQps = writeQps * readWriteRatio;
  $: peakReadQps = readQps * 3;
  $: storage5yTb = (writesPerMonthM * 1_000_000 * 12 * 5 * payloadBytes) / 1e12;
  $: concurrencyL = Math.ceil(peakReadQps * (latencyMs / 1000));
  $: hotCacheGb = (readQps * 86400 * 0.2 * payloadBytes) / 1e9;

  $: stage =
    writeQps > 5000
      ? pt
        ? 'Fase 3: Particionamento (Sharding) + Cache + Fila — escrita saturou um único primary.'
        : 'Phase 3: Sharding + Cache + Queue — writes saturated a single primary.'
      : peakReadQps > 2000
        ? pt
          ? 'Fase 2: 1 Primary + Réplica de leitura + Cache Redis (80/20) — leitura puxa a carga.'
          : 'Phase 2: 1 Primary + Read Replica + Redis Cache (80/20) — reads dominate the load.'
        : pt
          ? 'Fase 1: 1 App + 1 PostgreSQL com índice certo — sem Kafka, sem sharding no dia 1.'
          : 'Phase 1: 1 App + 1 PostgreSQL with proper indexes — no Kafka, no sharding on day 1.';
</script>

<div class="space-y-4">
  <div class="grid gap-3 sm:grid-cols-2">
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Escritas por mês' : 'Writes per month'}</span>
        <strong>{writesPerMonthM}M</strong>
      </span>
      <input type="range" min="10" max="2000" step="10" bind:value={writesPerMonthM} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Razão leitura : escrita' : 'Read : write ratio'}</span>
        <strong>{readWriteRatio}:1</strong>
      </span>
      <input type="range" min="1" max="50" step="1" bind:value={readWriteRatio} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Tamanho por registro' : 'Bytes per record'}</span>
        <strong>{payloadBytes} B</strong>
      </span>
      <input type="range" min="100" max="4000" step="100" bind:value={payloadBytes} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
    <label class="block text-xs">
      <span class="mono flex justify-between text-stone-600 dark:text-stone-400">
        <span>{pt ? 'Latência média (W)' : 'Average latency (W)'}</span>
        <strong>{latencyMs} ms</strong>
      </span>
      <input type="range" min="5" max="400" step="5" bind:value={latencyMs} class="mt-1 w-full accent-stone-900 dark:accent-stone-100" />
    </label>
  </div>

  <div class="mono grid grid-cols-2 gap-2 sm:grid-cols-4 text-xs">
    <div class="rounded-xl border border-stone-200 bg-white/80 p-2.5 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'Escrita / Leitura pico' : 'Write / Peak Read'}</p>
      <p class="mt-0.5 font-bold tabular-nums">{writeQps.toFixed(0)} / {peakReadQps.toFixed(0)} qps</p>
    </div>
    <div class="rounded-xl border border-stone-200 bg-white/80 p-2.5 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'Disco (5 anos)' : 'Storage (5 yr)'}</p>
      <p class="mt-0.5 font-bold tabular-nums">{storage5yTb.toFixed(2)} TB</p>
    </div>
    <div class="rounded-xl border border-stone-200 bg-white/80 p-2.5 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'Lei de Little (L=λW)' : 'Little’s Law (L=λW)'}</p>
      <p class="mt-0.5 font-bold tabular-nums text-amber-800 dark:text-amber-200">{concurrencyL} {pt ? 'conexões' : 'conns'}</p>
    </div>
    <div class="rounded-xl border border-stone-200 bg-white/80 p-2.5 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'Cache quente (20%)' : 'Hot cache (20%)'}</p>
      <p class="mt-0.5 font-bold tabular-nums">{hotCacheGb.toFixed(1)} GB</p>
    </div>
  </div>

  <p class="rounded-xl border border-amber-500/40 bg-amber-500/[0.07] px-3.5 py-2.5 text-[0.8125rem] font-medium text-stone-800 dark:text-stone-200">
    {stage}
  </p>
</div>
