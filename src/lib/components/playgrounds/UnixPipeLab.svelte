<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';

  const RAW_LOG = [
    '200 GET /index.html',
    '500 POST /checkout',
    '200 GET /app.js',
    '500 POST /checkout',
    '404 GET /old-page',
    '500 GET /api/orders',
    '500 POST /checkout',
    '404 GET /old-page'
  ];

  let useGrep = true;
  let useCut = true;
  let useSort = true;
  let useUniq = true;

  $: step1 = useGrep ? RAW_LOG.filter((l) => !l.startsWith('200')) : RAW_LOG;
  $: step2 = useCut ? step1.map((l) => l.split(' ')[0] + ' ' + l.split(' ')[2]) : step1;
  $: step3 = useSort ? [...step2].sort() : step2;
  $: step4 = useUniq
    ? (() => {
        const out: string[] = [];
        for (const line of step3) {
          if (out.length && out[out.length - 1].endsWith(` ${line}`)) {
            const parts = out[out.length - 1].trim().split(' ');
            const n = Number(parts[0]) + 1;
            out[out.length - 1] = `${String(n).padStart(3, ' ')} ${line}`;
          } else {
            out.push(`  1 ${line}`);
          }
        }
        return out;
      })()
    : step3;

  $: cmd = [
    'cat access.log',
    useGrep ? "grep -v '^200'" : null,
    useCut ? "awk '{print $1, $3}'" : null,
    useSort ? 'sort' : null,
    useUniq ? 'uniq -c' : null
  ]
    .filter(Boolean)
    .join(' | ');
</script>

<div class="space-y-4">
  <p class="text-[0.8125rem] text-stone-600 dark:text-stone-400">
    {pt
      ? 'Ligue e desligue cada filtro do pipe Unix. Repare o que acontece com `uniq -c` se você desligar o `sort` antes dele.'
      : 'Toggle each Unix pipe stage. Watch what happens to `uniq -c` if you turn off `sort` right before it.'}
  </p>

  <div class="flex flex-wrap gap-2">
    <button
      type="button"
      on:click={() => (useGrep = !useGrep)}
      aria-pressed={useGrep}
      class="mono rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors {useGrep
        ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
        : 'border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-400'}"
    >grep -v '^200'</button>
    <button
      type="button"
      on:click={() => (useCut = !useCut)}
      aria-pressed={useCut}
      class="mono rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors {useCut
        ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
        : 'border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-400'}"
    >awk status+rota</button>
    <button
      type="button"
      on:click={() => (useSort = !useSort)}
      aria-pressed={useSort}
      class="mono rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors {useSort
        ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
        : 'border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-400'}"
    >sort</button>
    <button
      type="button"
      on:click={() => (useUniq = !useUniq)}
      aria-pressed={useUniq}
      class="mono rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors {useUniq
        ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
        : 'border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-400'}"
    >uniq -c</button>
  </div>

  <pre class="mono overflow-x-auto rounded-xl bg-stone-950 px-3.5 py-2.5 text-xs text-amber-200">$ {cmd}</pre>

  <div class="grid gap-3 sm:grid-cols-2">
    <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="mono text-[0.625rem] font-bold uppercase tracking-[0.16em] text-stone-500">stdin (access.log · {RAW_LOG.length})</p>
      <pre class="mono mt-2 overflow-x-auto text-[0.71875rem] leading-relaxed text-stone-600 dark:text-stone-400">{RAW_LOG.join('\n')}</pre>
    </div>
    <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="mono text-[0.625rem] font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-200">stdout ({step4.length} {pt ? 'linhas' : 'lines'})</p>
      <pre class="mono mt-2 overflow-x-auto text-[0.71875rem] leading-relaxed text-stone-900 dark:text-stone-100">{step4.join('\n')}</pre>
    </div>
  </div>

  {#if useUniq && !useSort}
    <p class="text-[0.78125rem] font-medium text-amber-800 dark:text-amber-300">
      {pt
        ? 'Pegadinha clássica: sem `sort`, `uniq -c` só agrupa linhas vizinhas e conta `/checkout` separado!'
        : 'Classic trap: without `sort`, `uniq -c` only merges adjacent lines and splits `/checkout` counts!'}
    </p>
  {/if}
</div>
