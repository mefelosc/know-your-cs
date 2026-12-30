<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Key = 'one' | 'log' | 'n' | 'nlogn' | 'sq' | 'exp';

  interface GrowthClass {
    key: Key;
    label: string;
    fn: (n: number) => number;
    tone: 'stone' | 'amber';
  }

  const CLASSES: GrowthClass[] = [
    { key: 'one', label: '1', fn: () => 1, tone: 'stone' },
    { key: 'log', label: 'log₂ n', fn: (n) => Math.log2(n), tone: 'stone' },
    { key: 'n', label: 'n', fn: (n) => n, tone: 'stone' },
    { key: 'nlogn', label: 'n log₂ n', fn: (n) => n * Math.log2(n), tone: 'amber' },
    { key: 'sq', label: 'n²', fn: (n) => n * n, tone: 'amber' },
    { key: 'exp', label: '2ⁿ', fn: (n) => 2 ** n, tone: 'amber' }
  ];

  let n = 20;
  let logScale = false;
  let selected: Record<Key, boolean> = { one: true, log: true, n: true, nlogn: true, sq: true, exp: true };

  $: T =
    locale === 'pt'
      ? {
          title: 'Explorador de crescimento',
          n: 'tamanho da entrada',
          ops: 'operações',
          time: 'tempo estimado a 10⁹ ops/s',
          linear: 'escala linear',
          log: 'escala log',
          note: 'com n pequeno a constante decide; com n grande a classe decide. Ligue e desligue 2ⁿ para ver o abismo.',
          empty: 'Escolha pelo menos uma classe.',
          preset: 'atalhos',
          dominant: 'classe que domina em n =',
          dominantNote: 'ela cresce mais rápido entre as ligadas'
        }
      : {
          title: 'Growth explorer',
          n: 'input size',
          ops: 'operations',
          time: 'estimated time at 10⁹ ops/s',
          linear: 'linear scale',
          log: 'log scale',
          note: 'for small n the constant decides; for large n the class decides. Toggle 2ⁿ on and off to see the gap.',
          empty: 'Pick at least one class.',
          preset: 'presets',
          dominant: 'class that dominates at n =',
          dominantNote: 'it grows fastest among the enabled ones'
        };

  function toggle(key: Key) {
    selected = { ...selected, [key]: !selected[key] };
  }

  const SUP: Record<string, string> = {
    '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
  };

  function sci(v: number): string {
    const exp = Math.floor(Math.log10(v));
    const mant = v / 10 ** exp;
    return `${mant.toFixed(1)} × 10${String(exp).split('').map((c) => SUP[c] ?? c).join('')}`;
  }

  function formatCount(v: number, loc: 'pt' | 'en' = locale): string {
    if (!Number.isFinite(v)) return '∞';
    if (v < 1000) return v < 10 ? v.toFixed(1).replace('.0', '') : Math.round(v).toLocaleString(loc === 'pt' ? 'pt-BR' : 'en-US');
    if (v < 1e6) return Math.round(v).toLocaleString(loc === 'pt' ? 'pt-BR' : 'en-US');
    return sci(v);
  }

  function formatTime(seconds: number, loc: 'pt' | 'en' = locale): string {
    const pt = loc === 'pt';
    if (seconds < 1e-6) return `${(seconds * 1e9).toFixed(1)} ns`;
    if (seconds < 1e-3) return `${(seconds * 1e6).toFixed(1)} µs`;
    if (seconds < 1) return `${(seconds * 1e3).toFixed(1)} ms`;
    if (seconds < 60) return `${seconds.toFixed(1)} s`;
    if (seconds < 3600) return `${(seconds / 60).toFixed(1)} ${pt ? 'min' : 'min'}`;
    if (seconds < 86400) return `${(seconds / 3600).toFixed(1)} h`;
    if (seconds < 31536000) return `${(seconds / 86400).toFixed(1)} ${pt ? 'dias' : 'days'}`;
    const years = seconds / 31536000;
    if (years < 1e6) return `${Math.round(years).toLocaleString(pt ? 'pt-BR' : 'en-US')} ${pt ? 'anos' : 'years'}`;
    return `${sci(years)} ${pt ? 'anos' : 'years'}`;
  }

  $: rows = CLASSES.filter((c) => selected[c.key]).map((c) => ({ ...c, value: c.fn(n) }));
  $: maxValue = Math.max(1, ...rows.map((r) => r.value));
  $: bars = rows.map((r) => {
    const raw = logScale ? Math.log10(1 + r.value) / Math.log10(1 + maxValue) : r.value / maxValue;
    return { ...r, pct: Math.max(2, raw * 100) };
  });
  $: powerLabel = n >= 64 ? formatCount(2 ** n) : `${Math.round(2 ** n).toLocaleString(locale === 'pt' ? 'pt-BR' : 'en-US')}`;
  $: dominant = rows.length ? rows.reduce((a, b) => (b.value > a.value ? b : a)) : null;
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <p class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">n = {n} · 2ⁿ = {powerLabel}</p>
  </div>

  <div class="flex items-center gap-1.5 mt-2">
    <span class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.preset}</span>
    {#each [10, 50, 100] as preset}
      <button
        type="button"
        on:click={() => (n = preset)}
        class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.625rem] font-bold hover:border-stone-500 transition-colors"
      >{preset}</button>
    {/each}
  </div>

  <label class="block mt-3">
    <span class="mono text-xs font-bold text-stone-600 dark:text-stone-300">{T.n}: <span class="tabular-nums">{n}</span></span>
    <input
      type="range"
      min="1"
      max="100"
      step="1"
      bind:value={n}
      aria-label={T.n}
      class="mt-1 w-full accent-amber-600 dark:accent-amber-400"
    />
  </label>

  <div class="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={T.title}>
    {#each CLASSES as c}
      <button
        type="button"
        aria-pressed={selected[c.key]}
        on:click={() => toggle(c.key)}
        class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-bold transition-colors {selected[c.key] ? (c.tone === 'amber' ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300 bg-amber-50 dark:bg-amber-400/10' : 'border-stone-500 bg-stone-100 dark:bg-white/10 text-stone-800 dark:text-stone-100') : 'border-stone-300 dark:border-stone-700 text-stone-400 dark:text-stone-500'}"
      >{c.label}</button>
    {/each}
  </div>

  <div class="mt-3 flex gap-1.5" role="group" aria-label={locale === 'pt' ? 'escala' : 'scale'}>
    <button
      type="button"
      aria-pressed={!logScale}
      on:click={() => (logScale = false)}
      class="mono flex-1 rounded-lg border px-3 py-1.5 text-[0.6875rem] font-bold transition-colors {!logScale ? 'border-stone-500 bg-stone-100 dark:bg-white/10' : 'border-stone-300 dark:border-stone-700 text-stone-500'}"
    >{T.linear}</button>
    <button
      type="button"
      aria-pressed={logScale}
      on:click={() => (logScale = true)}
      class="mono flex-1 rounded-lg border px-3 py-1.5 text-[0.6875rem] font-bold transition-colors {logScale ? 'border-stone-500 bg-stone-100 dark:bg-white/10' : 'border-stone-300 dark:border-stone-700 text-stone-500'}"
    >{T.log}</button>
  </div>

  {#if rows.length === 0}
    <p class="mt-4 text-[0.8125rem] text-stone-500 dark:text-stone-400">{T.empty}</p>
  {:else}
    <div class="mt-4 space-y-2">
      {#each bars as row}
        <div>
          <div class="flex items-baseline justify-between gap-2 mono text-[0.6875rem]">
            <span class="font-bold {row.tone === 'amber' ? 'text-amber-700 dark:text-amber-300' : 'text-stone-700 dark:text-stone-300'}">{row.label}</span>
            <span class="tabular-nums text-stone-600 dark:text-stone-400">{formatCount(row.value, locale)} {T.ops} · {formatTime(row.value / 1e9, locale)}</span>
          </div>
          <div class="mt-1 h-2 rounded-full bg-stone-100 dark:bg-white/5 overflow-hidden" aria-hidden="true">
            <div
              class="h-full rounded-full motion-safe:transition-[width] motion-safe:duration-300 motion-reduce:transition-none {row.tone === 'amber' ? 'bg-amber-600 dark:bg-amber-400' : 'bg-stone-600 dark:bg-stone-400'}"
              style:width="{row.pct}%"
            ></div>
          </div>
        </div>
      {/each}
    </div>
  {/if}

  {#if dominant}
    <p class="mt-3 text-[0.75rem] leading-relaxed text-stone-600 dark:text-stone-400">
      <span class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.dominant} {n}:</span>
      <strong class="text-amber-700 dark:text-amber-300">{dominant.label}</strong> — {T.dominantNote}.
    </p>
  {/if}

  <p class="mt-2 text-[0.75rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note}</p>
</div>
