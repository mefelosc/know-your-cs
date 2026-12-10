<script lang="ts">
  import { locale, t, tt } from '$lib/i18n';
  import { progress, isBlockDone, fieldBreakdown } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { partLabel, partsInBlocks } from '$lib/layers';
  import {
    FIELDS,
    isFieldOpen,
    isFieldDone,
    isBlockOpen,
    fieldOrder,
    fieldLabel,
    unlockDependencies
  } from '$lib/fields';
  import { filterFieldsByStatus, type FieldFilter } from '$lib/ladder';
  import { isHighlightedInLens, type MapLens } from '$lib/mapLenses';
  import { unlockAll } from '$lib/unlock';
  import { onDestroy, onMount } from 'svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';
  import LiveFieldMap from '$lib/components/LiveFieldMap.svelte';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneAll = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: nextId = allIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));
  $: nextOpen = nextId ? $unlockAll || isBlockOpen($progress, counts, nextId) : false;
  $: nextField = FIELDS.find((s) => s.blockIds.includes(nextId ?? ''));
  $: heroBlock = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: doneFields = FIELDS.filter((s) => isFieldDone($progress, counts, s.id)).length;
  $: breakdowns = new Map(
    FIELDS.map((s) => [s.id, fieldBreakdown($progress, counts, s.blockIds)] as const)
  );

  let filter: FieldFilter = 'all';
  let viewMode: 'map' | 'gallery' = 'map';
  let lens: MapLens = 'all';
  let part: number | null = null;

  $: partsPresent = partsInBlocks(FIELDS);
  $: visibleParts = part === null ? partsPresent : partsPresent.filter((p) => p === part);

  $: partStats = partsPresent.map((p) => {
    const fields = FIELDS.filter((f) => f.part === p);
    let done = 0;
    let total = 0;
    for (const f of fields) {
      const bd = breakdowns.get(f.id) ?? { full: 0, partial: 0, done: 0, total: 0 };
      done += bd.done;
      total += bd.total;
    }
    return {
      p,
      name: partLabel(p, $locale).split('· ')[1] ?? partLabel(p, $locale),
      fields: fields.length,
      fieldsDone: fields.filter((f) => isFieldDone($progress, counts, f.id)).length,
      done,
      total,
      pct: total ? Math.round((done / total) * 100) : 0
    };
  });

  $: statusFilteredIds = new Set(
    filterFieldsByStatus(FIELDS, filter, $progress, counts, $unlockAll).map((s) => s.id)
  );
  $: filterCounts = {
    all: FIELDS.length,
    open: filterFieldsByStatus(FIELDS, 'open', $progress, counts, $unlockAll).length,
    done: filterFieldsByStatus(FIELDS, 'done', $progress, counts, $unlockAll).length,
    locked: filterFieldsByStatus(FIELDS, 'locked', $progress, counts, $unlockAll).length
  };
  $: statusFilters = [
    { id: 'all' as const, label: $t('filter_all'), n: filterCounts.all },
    { id: 'open' as const, label: $t('filter_open'), n: filterCounts.open },
    { id: 'done' as const, label: $t('filter_done'), n: filterCounts.done },
    { id: 'locked' as const, label: $locale === 'pt' ? 'Bloqueados' : 'Locked', n: filterCounts.locked }
  ];

  $: lensOptions = [
    { id: 'all' as MapLens, label: $locale === 'pt' ? 'Tudo' : 'All' },
    { id: 'trunk' as MapLens, label: $locale === 'pt' ? 'Tronco' : 'Trunk' },
    { id: 'branches' as MapLens, label: $locale === 'pt' ? 'Ramos' : 'Branches' },
    { id: 'math' as MapLens, label: $locale === 'pt' ? 'Matemática' : 'Mathematics' }
  ];

  // Galeria: campos por Parte já filtrados por status + lente (nada de função
  // que lê estado escondido no template).
  $: galleryParts = visibleParts.map((p) => {
    const fieldsInPart = FIELDS.filter((f) => f.part === p);
    const stat = partStats.find((s) => s.p === p);
    return {
      p,
      name: stat?.name ?? partLabel(p, $locale),
      stat,
      cover: fieldsInPart[0]?.cover.src ?? '',
      coverAlt: fieldsInPart[0]?.cover.alt[$locale] ?? '',
      fields: fieldsInPart.filter(
        (f) => statusFilteredIds.has(f.id) && isHighlightedInLens(f.id, lens)
      )
    };
  });
  $: galleryEmpty = galleryParts.every((g) => g.fields.length === 0);

  // Nome das dependências de cada campo (cadeado legível na galeria).
  $: depNames = new Map(
    FIELDS.map((f) => {
      const deps = unlockDependencies(f.id);
      return [f.id, deps.map((d) => d[$locale].name).join(' · ')] as const;
    })
  );

  onMount(() => {
    const m = /^#part-(\d)$/.exec(window.location.hash);
    if (m) {
      const p = Number(m[1]);
      if (partsPresent.includes(p)) {
        part = p;
        viewMode = 'gallery';
      }
    }
  });

  $: if (typeof document !== 'undefined') document.documentElement.classList.add('kyc-campos');
  onDestroy(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('kyc-campos');
  });
</script>

<svelte:head>
  <title>Jornada · Know Your CS</title>
</svelte:head>

<div class="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
  <!-- Barra de ação compacta: sem cartão de hero, o mapa respira -->
  <header class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b py-3.5" style="border-color: var(--f-border);">
    <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 min-w-0">
      <h1 class="f-display text-xl sm:text-2xl font-bold tracking-tight m-0">{$locale === 'pt' ? 'Jornada' : 'Journey'}</h1>
      <p class="mono text-[11.5px] tabular-nums m-0" style="color: var(--f-muted);">
        {doneFields}/32 {$locale === 'pt' ? 'campos' : 'fields'} · {doneAll}/{allIds.length} {$locale === 'pt' ? 'blocos' : 'blocks'}
      </p>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      {#if nextId && heroBlock && nextOpen}
        <a href="/bloco/{nextId}" class="f-btn f-btn-primary !min-h-[36px] !px-4 !py-1.5 !text-[13.5px]">
          {doneAll > 0 ? ($locale === 'pt' ? 'Continuar' : 'Continue') : $locale === 'pt' ? 'Começar' : 'Start'} · {heroBlock.title} →
        </a>
      {:else if nextField}
        <a href="/campo/{nextField.id}" class="f-btn f-btn-primary !min-h-[36px] !px-4 !py-1.5 !text-[13.5px]">
          {$locale === 'pt' ? 'Continuar' : 'Continue'} · {nextField[$locale].name} →
        </a>
      {/if}
      <ReviewUnlock />
    </div>
  </header>

  <!-- Barra única de ferramentas: modo × lente × status -->
  <div class="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
    <div class="f-segmented" role="group" aria-label={$locale === 'pt' ? 'Modo de exibição' : 'Display mode'}>
      <button type="button" class="f-seg-btn" aria-pressed={viewMode === 'map'} on:click={() => (viewMode = 'map')}>
        {$locale === 'pt' ? 'Mapa Vivo' : 'Live Map'}
      </button>
      <button type="button" class="f-seg-btn" aria-pressed={viewMode === 'gallery'} on:click={() => (viewMode = 'gallery')}>
        {$locale === 'pt' ? 'Galeria das 7 Partes' : 'Gallery of the 7 Parts'}
      </button>
    </div>

    <div class="f-segmented" role="group" aria-label={$locale === 'pt' ? 'Lente do mapa' : 'Map lens'}>
      {#each lensOptions as opt (opt.id)}
        <button
          type="button"
          class="f-seg-btn"
          aria-pressed={lens === opt.id}
          on:click={() => (lens = opt.id)}
        >{opt.label}</button>
      {/each}
    </div>

    <div class="f-segmented" role="group" aria-label={$t('filter_label')}>
      {#each statusFilters as f (f.id)}
        <button
          type="button"
          class="f-seg-btn tabular-nums"
          aria-pressed={filter === f.id}
          on:click={() => (filter = f.id)}
        >{f.label} <span class="opacity-70">{f.n}</span></button>
      {/each}
    </div>

    {#if viewMode === 'gallery' && partsPresent.length > 1}
      <div class="f-segmented" role="group" aria-label={$t('v3_part_filter')}>
        <button type="button" class="f-seg-btn" aria-pressed={part === null} on:click={() => (part = null)}>
          {$t('v3_part_all')}
        </button>
        {#each partsPresent as pn (pn)}
          <button
            type="button"
            class="f-seg-btn tabular-nums"
            aria-pressed={part === pn}
            on:click={() => (part = pn)}
          >{String(pn).padStart(2, '0')}</button>
        {/each}
      </div>
    {/if}
  </div>

  {#if viewMode === 'map'}
    <section aria-label={$locale === 'pt' ? 'Mapa Vivo da Jornada' : 'Live Journey Map'}>
      <LiveFieldMap statusFilter={filter} {lens} />
      {#each partsPresent as pn (pn)}
        <span id="part-{pn}" class="sr-only" aria-hidden="true"></span>
      {/each}
    </section>
  {:else}
    <section aria-label={$locale === 'pt' ? 'Galeria das 7 Partes' : 'Gallery of the 7 Parts'} class="pb-10">
      {#if galleryEmpty}
        <div class="rounded-[20px] border border-dashed px-4 py-10 text-center" style="border-color: var(--f-border-strong);">
          <p class="text-sm m-0" style="color: var(--f-muted);">{$t('filter_empty')}</p>
          <button
            type="button"
            on:click={() => {
              filter = 'all';
              lens = 'all';
              part = null;
            }}
            class="f-btn f-btn-secondary mt-4 !min-h-[36px]"
          >{$t('filter_clear')}</button>
        </div>
      {/if}

      {#each galleryParts as gp (gp.p)}
        {#if gp.fields.length}
          <article id="part-{gp.p}" class="mt-8 first:mt-2">
            <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span class="f-display text-3xl sm:text-4xl font-bold leading-none tabular-nums" style="color: var(--f-accent);">{String(gp.p).padStart(2, '0')}</span>
              <h2 class="f-display text-xl sm:text-2xl font-bold m-0">
                {$locale === 'pt' ? 'Parte' : 'Part'} {gp.p} — {gp.name}
              </h2>
              {#if gp.stat}
                <span class="mono text-[11px] tabular-nums" style="color: var(--f-muted);">
                  {gp.stat.fieldsDone}/{gp.stat.fields} {$t('parts_map_fields')} · {gp.stat.done}/{gp.stat.total} {$t('topics')} · {gp.stat.pct}%
                </span>
              {/if}
            </div>

            {#if gp.cover}
              <img src={gp.cover} alt={gp.coverAlt} loading="lazy" class="mt-4 block w-full aspect-[21/9] sm:aspect-[16/5] object-cover rounded-[20px] border" style="border-color: var(--f-border);" />
            {/if}

            <div class="mt-5 grid gap-4 sm:grid-cols-2">
              {#each gp.fields as f (f.id)}
                {@const bd = breakdowns.get(f.id) ?? { full: 0, partial: 0, done: 0, total: 0 }}
                {@const open = $unlockAll || isFieldOpen($progress, counts, f.id)}
                {@const done = bd.total > 0 && bd.done === bd.total}
                {@const full = bd.total > 0 && bd.full === bd.total}
                {@const pct = bd.total ? Math.round((bd.done / bd.total) * 100) : 0}
                {@const lbl = fieldLabel(f, $locale)}
                <a
                  href={`/campo/${f.id}`}
                  class="group block overflow-hidden rounded-[20px] border hover:no-underline"
                  style="background: var(--f-surface); border-color: var(--f-border);"
                  title={open ? f[$locale].name : `${tt($locale, 'locked')} · ${tt($locale, 'unlock_with')} ${depNames.get(f.id) ?? ''}`}
                >
                  <div class="relative aspect-[16/9] max-h-44 overflow-hidden" style="background: var(--f-surface-alt);">
                    <img
                      src={f.cover.src}
                      alt=""
                      loading="lazy"
                      class="h-full w-full object-cover {open ? 'transition-transform duration-300 group-hover:scale-[1.03]' : 'grayscale'}"
                    />
                    <span class="mono absolute right-2.5 top-2.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] border" style="background: var(--f-surface); color: var(--f-ink); border-color: var(--f-border);">
                      {full ? '✓ ' : ''}{full ? $t('mastered_label') : done ? $t('done_label') : !open ? `🔒 ${$t('locked')}` : bd.done > 0 ? $t('field_status_progress') : $t('field_status_open')}
                    </span>
                  </div>
                  <div class="p-4 sm:p-5">
                    <p class="mono text-[10px] uppercase tracking-[0.16em] m-0" style="color: var(--f-muted);">
                      {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num} · {bd.done}/{bd.total} {$t('topics')}
                    </p>
                    <p class="f-display text-[17px] font-bold leading-snug mt-1.5 mb-0 line-clamp-1">{f[$locale].name}</p>
                    <p class="text-[13px] leading-relaxed mt-1.5 mb-0 line-clamp-2" style="color: var(--f-muted);">{f[$locale].tagline}</p>
                    <div class="mt-3 h-1.5 rounded-full overflow-hidden" style="background: var(--f-surface-alt); border: 1px solid var(--f-border);" aria-hidden="true">
                      <div class="h-full rounded-full transition-all duration-300" style="width: {pct}%; background: {bd.partial > 0 && !full ? 'var(--f-margin)' : 'var(--f-accent)'};"></div>
                    </div>
                    {#if !open}
                      <p class="mono mt-2.5 text-[11px] leading-relaxed m-0" style="color: var(--f-muted);">
                        🔒 {tt($locale, 'unlock_with')} {depNames.get(f.id) ?? ''}
                      </p>
                    {/if}
                  </div>
                </a>
              {/each}
            </div>
          </article>
        {/if}
      {/each}
    </section>
  {/if}
</div>
