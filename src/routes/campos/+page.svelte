<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone, isBlockFull, isBlockPartial, fieldBreakdown } from '$lib/progress';
  import { getBlock, resourceCounts, LEVELS } from '$lib/curriculum';
  import { partLabel, partsInBlocks } from '$lib/layers';
  import {
    FIELDS,
    isFieldOpen,
    isFieldDone,
    isBlockOpen,
    fieldOrder,
    blockField,
    unlockDependencies
  } from '$lib/fields';
  import { filterFieldsByStatus, type FieldFilter } from '$lib/ladder';
  import { isHighlightedInLens, type MapLens } from '$lib/mapLenses';
  import LiveFieldMap from '$lib/components/LiveFieldMap.svelte';
  import { unlockAll } from '$lib/unlock';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';
  import { onDestroy, onMount } from 'svelte';
  import { coverFit } from '$lib/media';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneAll = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: nextId = allIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));
  $: nextOpen = nextId ? ($unlockAll || isBlockOpen($progress, counts, nextId)) : false;
  $: nextField = FIELDS.find((s) => s.blockIds.includes(nextId ?? ''));
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: doneFields = FIELDS.filter((s) => isFieldDone($progress, counts, s.id)).length;
  $: breakdowns = new Map(
    FIELDS.map((s) => [s.id, fieldBreakdown($progress, counts, s.blockIds)] as const)
  );

  // Filtros: status (chips) × Parte (select) × Lente (select). A lógica pura
  // continua sendo a mesma; o que mudou é a apresentação (uma toolbar só).
  // "Disponíveis agora" = abertos e ainda não concluídos; "Concluídos" = porta fechada.
  let filter: FieldFilter = 'all';
  let lens: MapLens = 'all';
  // Desenho anterior como padrão (grade); o Mapa Vivo é a view secundária.
  let viewMode: 'gallery' | 'map' = 'gallery';
  // Parte (0–6) é a divisão narrativa da v3 e mora no próprio campo (FieldMeta.part).
  let part: number | null = null;
  $: partsPresent = partsInBlocks(FIELDS);
  $: partFields = part === null ? null : new Set(FIELDS.filter((f) => f.part === part).map((f) => f.id));
  $: filteredIds = new Set(
    filterFieldsByStatus(FIELDS, filter, $progress, counts, $unlockAll)
      .map((s) => s.id)
      .filter((id) => partFields === null || partFields.has(id))
      .filter((id) => isHighlightedInLens(id, lens))
  );
  $: filterCounts = {
    all: FIELDS.length,
    open: filterFieldsByStatus(FIELDS, 'open', $progress, counts, $unlockAll).length,
    done: filterFieldsByStatus(FIELDS, 'done', $progress, counts, $unlockAll).length,
    locked: filterFieldsByStatus(FIELDS, 'locked', $progress, counts, $unlockAll).length
  };
  $: filters = [
    { id: 'all' as const, label: $t('filter_all'), n: filterCounts.all },
    { id: 'open' as const, label: $t('filter_open'), n: filterCounts.open },
    { id: 'done' as const, label: $t('filter_done'), n: filterCounts.done },
    { id: 'locked' as const, label: $locale === 'pt' ? 'Bloqueados' : 'Locked', n: filterCounts.locked }
  ];
  $: lensOptions = [
    { id: 'all' as MapLens, label: $locale === 'pt' ? 'Tudo' : 'All', n: FIELDS.length },
    { id: 'trunk' as MapLens, label: $locale === 'pt' ? 'Tronco' : 'Trunk', n: FIELDS.filter((f) => isHighlightedInLens(f.id, 'trunk')).length },
    { id: 'branches' as MapLens, label: $locale === 'pt' ? 'Ramos' : 'Branches', n: FIELDS.filter((f) => isHighlightedInLens(f.id, 'branches')).length },
    { id: 'math' as MapLens, label: $locale === 'pt' ? 'Matemática' : 'Mathematics', n: FIELDS.filter((f) => isHighlightedInLens(f.id, 'math')).length }
  ];
  $: partOptions = [
    { value: '', label: `${$t('v3_part_all')} (${FIELDS.length})` },
    ...partsPresent.map((p) => ({
      value: String(p),
      label: `${$locale === 'pt' ? 'Parte' : 'Part'} ${p} — ${partLabel(p, $locale).split('· ')[1] ?? ''} (${FIELDS.filter((f) => f.part === p).length})`
    }))
  ];

  function onPartChange(e: Event) {
    const v = (e.currentTarget as HTMLSelectElement).value;
    part = v === '' ? null : Number(v);
  }
  function onLensChange(e: Event) {
    lens = (e.currentTarget as HTMLSelectElement).value as MapLens;
  }
  function clearFilters() {
    filter = 'all';
    part = null;
    lens = 'all';
  }
  $: filtersActive = filter !== 'all' || part !== null || lens !== 'all';

  // Grade agrupada por nível (Intro/Core/Avançado): heading + tagline, sem
  // cartão-estação ocupando largura de trilho.
  $: levelSegs = LEVELS.map((level) => ({
    level,
    fields: level.fieldIds.flatMap((id) => {
      const f = FIELDS.find((s) => s.id === id);
      return f && filteredIds.has(f.id) ? [f] : [];
    })
  })).filter((s) => s.fields.length > 0);
  $: levelDone = levelSegs.map(
    (s) => s.fields.filter((f) => isFieldDone($progress, counts, f.id)).length
  );

  // "Rever": últimos blocos concluídos (só aparece depois do primeiro).
  $: doneRow = doneAll > 0
    ? allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).slice(-12)
    : [];

  function fieldCover(fid: string): string | undefined {
    const f = FIELDS.find((s) => s.id === fid);
    if (!f) return undefined;
    for (const bid of f.blockIds) {
      const src = getBlock($locale, bid)?.block.cover?.src;
      if (src) return src;
    }
    return undefined;
  }

  function fieldPos(bid: string): number {
    return blockField(bid)?.fieldIdx ?? 0;
  }

  onMount(() => {
    // Deep-link da home (Mapa das 7 Partes): /campos#part-N já abre filtrado.
    const m = /^#part-(\d)$/.exec(window.location.hash);
    if (m) {
      const p = Number(m[1]);
      if (partsPresent.includes(p)) part = p;
    }
  });

  // Vitrine compacta: marca o html para o rodapé enxuto (regra do app.css).
  $: if (typeof document !== 'undefined') document.documentElement.classList.add('kyc-campos');
  onDestroy(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('kyc-campos');
  });
</script>

<svelte:head>
  <title>Jornada · Know Your CS</title>
</svelte:head>

<div class="max-w-6xl 2xl:max-w-[1400px] mx-auto px-4 pb-14">
  <!-- Cabeçalho compacto: título, estado e o próximo passo. Nada empilhado. -->
  <header class="pt-8 sm:pt-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
    <div class="min-w-0">
      <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200 tabular-nums">
        {$locale === 'pt' ? 'Jornada' : 'Journey'} · {doneFields}/{FIELDS.length}
        {$locale === 'pt' ? 'campos' : 'fields'}{#if doneAll > 0} · {doneAll}/{allIds.length} {$t('topics')}{/if}
      </p>
      <h1 class="serif mt-1.5 text-4xl sm:text-5xl font-bold leading-[1.05]">{$locale === 'pt' ? 'Jornada' : 'Journey'}</h1>
      <p class="mt-2.5 max-w-xl text-[14px] leading-relaxed text-stone-600 dark:text-stone-400">{$t('parallel_note')}</p>
      <div class="mt-3"><ReviewUnlock /></div>
    </div>
    <div class="flex flex-wrap items-center gap-2 max-w-full">
      {#if nextId && nextBlock && nextOpen}
        <a
          href={`/bloco/${nextId}`}
          class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-4 py-2.5 hover:opacity-90 transition-opacity"
        >
          ▶ {doneAll > 0 ? ($locale === 'pt' ? 'Continuar' : 'Continue') : ($locale === 'pt' ? 'Começar' : 'Start')} · {nextBlock.title} →
        </a>
      {/if}
      {#if nextField}
        <a
          href={`/campo/${nextField.id}`}
          class="rounded-xl border border-stone-300 dark:border-stone-700 font-semibold text-sm px-4 py-2.5 hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors"
        >
          {nextField[$locale].name} →
        </a>
      {/if}
    </div>
  </header>

  <!-- Âncoras do deep-link da home (/campos#part-N): o filtro abre pela hash;
       os spans só dão alvo ao salto (o prerender exige o id existente). -->
  {#each partsPresent as pn (pn)}
    <span id="part-{pn}" class="sr-only" aria-hidden="true"></span>
  {/each}

  <!-- Toolbar única: status × Parte × Lente × vista -->
  <div class="mt-8 flex flex-col gap-3 border-y border-stone-200 dark:border-stone-800 py-3.5 xl:flex-row xl:items-center">
    <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label={$t('filter_label')}>
      {#each filters as f (f.id)}
        <button
          type="button"
          aria-pressed={filter === f.id}
          on:click={() => (filter = f.id)}
          class="rounded-full border px-3 py-1.5 text-[12.5px] font-semibold transition-colors {filter === f.id
            ? 'border-stone-900 bg-stone-900 text-stone-50 dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
            : 'border-stone-300 text-stone-700 hover:border-stone-500 dark:border-stone-700 dark:text-stone-300'}"
        >
          {f.label} <span class="tabular-nums opacity-70">{f.n}</span>
        </button>
      {/each}
    </div>
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2.5 xl:ml-auto">
      <label class="flex items-center gap-2">
        <span class="mono text-[10px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">{$t('v3_part_filter')}</span>
        <select
          value={part === null ? '' : String(part)}
          on:change={onPartChange}
          aria-label={$t('v3_part_filter')}
          class="rounded-xl border border-stone-300 dark:border-stone-700 bg-[#faf6ee] dark:bg-stone-900 px-2.5 py-2 text-[13px] font-semibold text-stone-800 dark:text-stone-100 max-w-[240px]"
        >
          {#each partOptions as o (o.value)}
            <option value={o.value}>{o.label}</option>
          {/each}
        </select>
      </label>
      <label class="flex items-center gap-2">
        <span class="mono text-[10px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Lente' : 'Lens'}</span>
        <select
          value={lens}
          on:change={onLensChange}
          aria-label={$locale === 'pt' ? 'Lente do mapa' : 'Map lens'}
          class="rounded-xl border border-stone-300 dark:border-stone-700 bg-[#faf6ee] dark:bg-stone-900 px-2.5 py-2 text-[13px] font-semibold text-stone-800 dark:text-stone-100"
        >
          {#each lensOptions as opt (opt.id)}
            <option value={opt.id}>{opt.label} ({opt.n})</option>
          {/each}
        </select>
      </label>
      <div class="flex items-center gap-1.5" role="group" aria-label={$locale === 'pt' ? 'Modo de exibição' : 'Display mode'}>
        <button
          type="button"
          aria-pressed={viewMode === 'gallery'}
          on:click={() => (viewMode = 'gallery')}
          class="rounded-full border px-3 py-1.5 text-[12.5px] font-semibold transition-colors {viewMode === 'gallery'
            ? 'border-stone-900 bg-stone-900 text-stone-50 dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
            : 'border-stone-300 text-stone-700 hover:border-stone-500 dark:border-stone-700 dark:text-stone-300'}"
        >{$locale === 'pt' ? 'Galeria' : 'Gallery'}</button>
        <button
          type="button"
          aria-pressed={viewMode === 'map'}
          on:click={() => (viewMode = 'map')}
          class="rounded-full border px-3 py-1.5 text-[12.5px] font-semibold transition-colors {viewMode === 'map'
            ? 'border-stone-900 bg-stone-900 text-stone-50 dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
            : 'border-stone-300 text-stone-700 hover:border-stone-500 dark:border-stone-700 dark:text-stone-300'}"
        >{$locale === 'pt' ? 'Mapa Vivo' : 'Live Map'}</button>
      </div>
    </div>
  </div>
  {#if filtersActive}
    <p class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-stone-600 dark:text-stone-400">
      <span class="tabular-nums">{filteredIds.size} {$locale === 'pt' ? 'de' : 'of'} {FIELDS.length} {$locale === 'pt' ? 'campos' : 'fields'}</span>
      <button type="button" on:click={clearFilters} class="font-semibold underline underline-offset-4 hover:opacity-80">
        {$t('filter_clear')}
      </button>
    </p>
  {/if}

  {#if levelSegs.length === 0}
    <div class="mt-6 rounded-2xl border border-dashed border-stone-300 px-4 py-10 text-center dark:border-stone-700">
      <p class="text-sm text-stone-600 dark:text-stone-400">{$t('filter_empty')}</p>
      <button
        type="button"
        on:click={clearFilters}
        class="mt-3 rounded-full border border-stone-300 px-4 py-1.5 text-xs font-semibold hover:border-stone-500 dark:border-stone-700"
      >
        {$t('filter_clear')}
      </button>
    </div>
  {:else if viewMode === 'map'}
    <div class="mt-6">
      <LiveFieldMap statusFilter={filter} {lens} />
    </div>
  {:else}
    {#each levelSegs as seg, si (seg.level.id)}
      <section class="mt-10" aria-label={seg.level[$locale].name}>
        <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 class="serif text-2xl font-bold leading-tight">
            {seg.level[$locale].name}
            <span class="mono ml-2 align-middle text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-200 tabular-nums">{si + 1}/{levelSegs.length}</span>
          </h2>
          <p class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
            {levelDone[si]}/{seg.fields.length} {$t('parts_map_fields')}{#if seg.fields.length && levelDone[si] > 0} · {Math.round((levelDone[si] / seg.fields.length) * 100)}%{/if}
          </p>
        </div>
        <p class="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-stone-600 dark:text-stone-400">{seg.level[$locale].tagline}</p>
        <div class="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {#each seg.fields as s (s.id)}
            {@const gi = FIELDS.indexOf(s)}
            {@const open = $unlockAll || isFieldOpen($progress, counts, s.id)}
            {@const bd = breakdowns.get(s.id) ?? { full: 0, partial: 0, done: 0, total: 0 }}
            {@const done = bd.total > 0 && bd.done === bd.total}
            {@const full = bd.total > 0 && bd.full === bd.total}
            {@const partial = bd.partial > 0}
            {@const isNext = !done && nextField?.id === s.id}
            {@const pct = bd.total ? Math.round((bd.done / bd.total) * 100) : 0}
            {@const cover = fieldCover(s.id)}
            {@const coverContain = coverFit({ src: cover }) === 'contain'}
            {@const statusLabel = full
              ? $t('mastered_label')
              : done
                ? $t('done_label')
                : !open
                  ? $t('locked')
                  : bd.done > 0
                    ? $t('field_status_progress')
                    : $t('field_status_open')}
            {@const meta = s[$locale]}
            {@const deps = unlockDependencies(s.id)}
            {@const depName = deps.length
              ? deps.map((d) => d[$locale].name).join(' · ')
              : gi > 0
                ? FIELDS[gi - 1][$locale].name
                : ''}
            <a
              href={`/campo/${s.id}`}
              title={open ? meta.name : `${$t('locked')} · ${$t('unlock_with')} ${depName}`}
              aria-label={open ? undefined : `${meta.name} — ${$t('locked')}. ${$t('unlock_with')} ${depName}`}
              class="group overflow-hidden rounded-2xl border bg-[#faf6ee] dark:bg-stone-900/40 glass transition-all duration-200 {full
                ? 'border-stone-900 dark:border-stone-100'
                : partial || done
                  ? 'border-amber-500/60'
                  : 'border-stone-200 dark:border-stone-800'} {isNext ? 'ring-2 ring-amber-500/70' : ''} {open
                ? 'hover:-translate-y-0.5 hover:shadow-lg'
                : 'opacity-80'}"
            >
              <div class="relative h-36 overflow-hidden {coverContain ? 'bg-stone-100/80 dark:bg-stone-900/70 p-2' : 'bg-stone-200 dark:bg-stone-800'}">
                {#if cover}
                  <img
                    src={cover}
                    alt=""
                    loading="lazy"
                    class="h-full w-full {coverContain ? 'object-contain' : `object-cover ${open ? 'transition-transform duration-300 group-hover:scale-105' : 'grayscale'}`}"
                  />
                {/if}
                {#if !coverContain}
                  <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/10 to-transparent"></div>
                {/if}
                <span class="mono absolute right-2.5 top-2 rounded-full bg-stone-950/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-50 backdrop-blur-sm">
                  {full ? '✓ ' : !open ? '🔒 ' : ''}{statusLabel}
                </span>
                <span class="absolute left-2.5 top-2 grid h-9 w-9 place-items-center rounded-xl text-sm font-bold {full || partial
                  ? 'bg-stone-50 text-stone-950'
                  : 'border border-stone-50/30 bg-stone-950/70 text-stone-50'}">
                  {full ? '✓' : partial ? '◐' : open || isNext ? `C${gi}` : '🔒'}
                </span>
                {#if isNext && open && !done}
                  <span class="mono absolute bottom-2.5 left-2.5 rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-950">
                    {$locale === 'pt' ? 'Sua vez' : 'Your turn'} →
                  </span>
                {/if}
              </div>
              <div class="p-4">
                <p class="text-[15px] font-bold leading-snug line-clamp-1">{meta.name}</p>
                <p class="mt-1 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400 line-clamp-2">{meta.tagline}</p>
                {#if !open}
                  <p class="mt-2 text-[12px] font-semibold text-stone-600 dark:text-stone-300">🔒 {$t('unlock_with')} {depName}</p>
                {/if}
                <div class="mt-3 flex items-center gap-2.5">
                  <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
                    <div class="h-full rounded-full transition-all duration-300 {partial ? 'bg-amber-500' : 'bg-stone-900 dark:bg-stone-100'}" style="width: {pct}%"></div>
                  </div>
                  <p class="mono shrink-0 text-[11px] tabular-nums text-stone-600 dark:text-stone-400">
                    {bd.done}/{bd.total}{#if pct > 0} · {pct}%{/if}{#if partial} · ◐ {bd.partial}{/if}
                  </p>
                </div>
              </div>
            </a>
          {/each}
        </div>
      </section>
    {/each}
  {/if}

  <!-- Rever: últimos blocos concluídos (só depois do primeiro), em grade -->
  {#if doneRow.length > 0}
    <section class="mt-12" aria-label={$locale === 'pt' ? 'Rever blocos' : 'Watch again'}>
      <h2 class="font-bold text-lg sm:text-xl">{$locale === 'pt' ? 'Rever blocos' : 'Watch again'}</h2>
      <div class="mt-3 flex flex-wrap gap-3">
        {#each doneRow as bid}
          {@const b = getBlock($locale, bid)?.block}
          {@const pos = fieldPos(bid)}
          {@const f = FIELDS[pos]}
          {@const bFull = isBlockFull($progress, bid, counts[bid] ?? 0)}
          {@const bPartial = isBlockPartial($progress, bid, counts[bid] ?? 0)}
          {#if b && f}
            <a
              href="/bloco/{bid}"
              class="group w-52 shrink-0 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div class="relative h-16 overflow-hidden bg-stone-200 dark:bg-stone-800">
                {#if b.cover?.src}
                  <img
                    src={b.cover.src}
                    alt=""
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                {/if}
                <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
                <span class="absolute left-2 top-2 grid h-7 w-7 place-items-center rounded-lg text-xs font-bold {bPartial
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-100'
                  : 'bg-stone-50 text-stone-950'}">{bFull ? '✓' : bPartial ? '◐' : '·'}</span>
                <span class="mono absolute bottom-2 left-2.5 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums">
                  C{pos} · {f[$locale].name}
                </span>
              </div>
              <div class="p-3">
                <p class="truncate text-sm font-bold leading-snug">{b.title}</p>
              </div>
            </a>
          {/if}
        {/each}
      </div>
    </section>
  {/if}
</div>
