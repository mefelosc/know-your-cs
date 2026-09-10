<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { FIELDS, fieldScore, isFieldOpen, isFieldDone, fieldOrder } from '$lib/fields';
  import { reviewUnlock } from '$lib/unlock';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneAll = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: pctAll = allIds.length ? Math.round((doneAll / allIds.length) * 100) : 0;
  $: nextId = allIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));
  $: nextField = FIELDS.find((s) => s.blockIds.includes(nextId ?? ''));
  $: doneFields = FIELDS.filter((s) => isFieldDone($progress, counts, s.id)).length;

  // Holofote: navegação entre campos (padrão = fase atual).
  let sel: number | null = null;
  $: cur = sel ?? (nextField ? FIELDS.indexOf(nextField) : 0);
  function go(d: 1 | -1) {
    sel = (cur + d + FIELDS.length) % FIELDS.length;
  }
  function jump(i: number) {
    sel = i;
  }

  // Dados da fase em foco.
  $: field = FIELDS[cur];
  $: sc = fieldScore($progress, counts, field.id);
  $: open = $reviewUnlock || isFieldOpen($progress, counts, field.id);
  $: full = sc.done === sc.total && sc.total > 0;
  $: meta = field[$locale];
  $: pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0;
</script>

<svelte:head>
  <title>Jornada · know-your-cs</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4">
  <!-- CIRCUITO: hero próprio, nada a ver com a home -->
  <header class="pt-10 pb-2">
    <div class="rounded-3xl hero-dark text-stone-50 dark:bg-[#eef3f6] dark:text-stone-950 p-6 sm:p-8 relative overflow-hidden">
      <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70">{$locale === 'pt' ? 'Circuito' : 'Circuit'} · {FIELDS.length} {$locale === 'pt' ? 'campos' : 'fields'} · {allIds.length} {$t('topics')}</p>
      <h1 class="serif text-3xl sm:text-5xl leading-[1.05] mt-2 font-bold">
        {$t('exp_title_a')}<br />{$t('exp_title_b')}
      </h1>
      <p class="mt-3 text-sm sm:text-base opacity-80 leading-relaxed max-w-2xl">{$t('exp_lede')}</p>
      <div class="mt-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <div class="flex items-center gap-2">
            {#each FIELDS as s, i}
              {@const done = isFieldDone($progress, counts, s.id)}
              {@const isNext = nextField?.id === s.id}
              <span
                title={s[$locale].name}
                class="h-2 flex-1 rounded-full {done ? 'bg-stone-50 dark:bg-stone-950' : isNext ? 'bg-stone-50/40 dark:bg-stone-950/40 animate-soft-pulse' : 'bg-stone-50/20 dark:bg-stone-950/20'}"
              ></span>
            {/each}
          </div>
          <p class="mono mt-2 text-[11px] uppercase tracking-[0.15em] opacity-70 tabular-nums">
            {doneFields}/{FIELDS.length} {$locale === 'pt' ? 'campos' : 'fields'} · {doneAll}/{allIds.length} · {pctAll}%
          </p>
        </div>
        {#if nextField}
          <a
            href="/campo/{nextField.id}"
            class="rounded-xl bg-stone-50 text-stone-950 dark:bg-stone-950 dark:text-stone-50 font-bold text-sm px-5 py-3 text-center hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            {$t('exp_next')}: {nextField[$locale].name} →
          </a>
        {/if}
      </div>
    </div>
  </header>

  <div class="mt-5 mb-5"><ReviewUnlock /></div>

  <!-- HOLOFOTE: campo em foco no centro, vizinhas menores ao lado -->
  <div class="flex items-stretch justify-center gap-3">
    {#if cur > 0}
      {@const prev = FIELDS[cur - 1]}
      {@const prevDone = isFieldDone($progress, counts, prev.id)}
      <button
        type="button"
        on:click={() => jump(cur - 1)}
        aria-label={prev[$locale].name}
        class="hidden sm:flex w-36 shrink-0 flex-col gap-2 rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass p-4 text-left opacity-60 hover:opacity-100 hover:-translate-y-0.5 transition-all"
      >
        <span class="text-lg">{prevDone ? '✓' : '‹'}</span>
        <span class="mono text-[10px] text-stone-500">C{cur - 1}</span>
        <span class="font-bold text-xs leading-snug line-clamp-3">{prev[$locale].name}</span>
      </button>
    {:else}
      <div class="hidden sm:block w-36 shrink-0"></div>
    {/if}

    {#key cur}
      <article class="spot-in flex-1 max-w-xl rounded-3xl border-2 p-5 sm:p-7 {full || open ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-900/40 glass' : 'border-dashed border-stone-300 dark:border-stone-700'}">
        <div class="flex items-center gap-3">
          <span class="w-12 h-12 rounded-2xl grid place-items-center font-bold text-base shrink-0 {full || open ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'border-2 border-stone-300 dark:border-stone-700 text-stone-500'} {open && !full ? 'animate-soft-pulse' : ''}">
            {full ? '✓' : open ? '▶' : '🔒'}
          </span>
          <div class="min-w-0">
            <p class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">
              {$locale === 'pt' ? 'Campo' : 'Field'} {cur} · {cur + 1}/{FIELDS.length}
            </p>
            <h2 class="font-bold text-xl sm:text-2xl leading-tight">{meta.name}</h2>
          </div>
          <span class="mono ml-auto text-[10px] uppercase tracking-[0.15em] tabular-nums shrink-0 {full ? 'text-stone-900 dark:text-stone-100 font-bold' : 'text-stone-500'}">
            {full ? ($locale === 'pt' ? 'Fechada' : 'Closed') : `${sc.done}/${sc.total}`}
          </span>
        </div>
        <p class="mt-2 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">{meta.tagline}</p>
        <div class="mt-3"><ProgressBar value={pct} /></div>

        <ol class="mt-4 max-h-52 overflow-auto divide-y divide-stone-200 dark:divide-stone-800 rounded-xl border border-stone-200 dark:border-stone-800">
          {#each field.blockIds as bid, j}
            {@const block = getBlock($locale, bid)?.block}
            {@const tdone = isBlockDone($progress, bid, counts[bid] ?? 0)}
            <li>
              {#if open && block}
                <a href="/bloco/{bid}" class="flex items-center gap-2.5 px-3 py-2 text-[13px] hover:bg-stone-900/5 dark:hover:bg-stone-100/5 transition-colors">
                  <span class="mono text-[11px] tabular-nums w-6 shrink-0 {tdone ? 'text-stone-900 dark:text-stone-100 font-bold' : 'text-stone-400'}">{tdone ? '✓' : String(j + 1).padStart(2, '0')}</span>
                  <span class="truncate {tdone ? 'line-through opacity-60' : ''}">{block.title}</span>
                </a>
              {:else}
                <span class="flex items-center gap-2.5 px-3 py-2 text-[13px] opacity-70">
                  <span class="mono text-[11px] tabular-nums w-6 shrink-0 text-stone-400">{String(j + 1).padStart(2, '0')}</span>
                  <span class="truncate">{block?.title ?? bid}</span>
                </span>
              {/if}
            </li>
          {/each}
        </ol>

        <div class="mt-4">
          {#if open}
            <a
              href="/campo/{field.id}"
              class="block rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-sm px-5 py-3 text-center hover:opacity-90 transition-opacity"
            >
              {full ? ($locale === 'pt' ? 'Revisar campo →' : 'Review field →') : ($locale === 'pt' ? 'Abrir campo →' : 'Open field →')}
            </a>
          {:else}
            <p class="rounded-xl border border-dashed border-stone-300 dark:border-stone-700 text-sm text-stone-500 px-5 py-3 text-center">🔒 {$t('unlock_hint')}</p>
          {/if}
        </div>
      </article>
    {/key}

    {#if cur < FIELDS.length - 1}
      {@const nxt = FIELDS[cur + 1]}
      {@const nxtOpen = $reviewUnlock || isFieldOpen($progress, counts, nxt.id)}
      <button
        type="button"
        on:click={() => jump(cur + 1)}
        aria-label={nxt[$locale].name}
        class="hidden sm:flex w-36 shrink-0 flex-col gap-2 rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass p-4 text-left opacity-60 hover:opacity-100 hover:-translate-y-0.5 transition-all"
      >
        <span class="text-lg">{nxtOpen ? '›' : '🔒'}</span>
        <span class="mono text-[10px] text-stone-500">C{cur + 1}</span>
        <span class="font-bold text-xs leading-snug line-clamp-3">{nxt[$locale].name}</span>
      </button>
    {:else}
      <div class="hidden sm:block w-36 shrink-0"></div>
    {/if}
  </div>

  <div class="mt-4 flex items-center justify-center gap-3">
    <button
      type="button"
      on:click={() => go(-1)}
      aria-label={$locale === 'pt' ? 'Campo anterior' : 'Previous field'}
      class="w-10 h-10 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold text-lg hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
    >‹</button>
    <div class="flex items-center gap-1.5" role="tablist" aria-label={$locale === 'pt' ? 'Campos' : 'Fields'}>
      {#each FIELDS as s, i}
        {@const done = isFieldDone($progress, counts, s.id)}
        <button
          type="button"
          role="tab"
          aria-selected={i === cur}
          title={s[$locale].name}
          aria-label={s[$locale].name}
          on:click={() => jump(i)}
          class="h-2 rounded-full transition-all {i === cur ? 'w-6 bg-stone-900 dark:bg-stone-100' : done ? 'w-2 bg-stone-400 dark:bg-stone-500 hover:bg-stone-600' : 'w-2 bg-stone-300 dark:bg-stone-700 hover:bg-stone-500'}"
        ></button>
      {/each}
    </div>
    <button
      type="button"
      on:click={() => go(1)}
      aria-label={$locale === 'pt' ? 'Próximo campo' : 'Next field'}
      class="w-10 h-10 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold text-lg hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
    >›</button>
  </div>
</div>
