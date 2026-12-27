<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone, fieldBreakdown } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { partLabel, partsInBlocks } from '$lib/layers';
  import {
    FIELDS,
    isFieldDone,
    fieldOrder,
    fieldLabel,
    type FieldMeta
  } from '$lib/fields';
  import { fieldLock, isOnDemandField, nextOpenBlock } from '$lib/unlock';
  import { devBypass, devUnlocked } from '$lib/devMode';
  import FieldPreviewModal from '$lib/components/FieldPreviewModal.svelte';
  import { onDestroy, onMount } from 'svelte';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneAll = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: doneFields = FIELDS.filter((s) => isFieldDone($progress, counts, s.id)).length;
  $: nextId = nextOpenBlock($progress, counts);
  $: nextField = FIELDS.find((s) => s.blockIds.includes(nextId ?? ''));
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: nextFieldLbl = nextField ? fieldLabel(nextField, $locale) : null;

  /**
   * A JORNADA (2026-12-27): visual editorial sereno em dois planos.
   * 1. Spotlight horizontal do passo atual (capa do campo + 1 CTA).
   * 2. Filtro limpo por Parte (00–06) + grade de pôsteres 16:10.
   *    Campos abertos entram direto; campos travados abrem o modal de prévia
   *    (sem quebrar o cadeado). Em modo dev com bypass ativo, todos abrem.
   */
  $: rows = FIELDS.map((f) => {
    const bd = fieldBreakdown($progress, counts, f.blockIds);
    const done = bd.total > 0 && bd.done === bd.total;
    const lock = fieldLock($progress, counts, f.id);
    const unlocked = done || lock.open || $devBypass;
    return {
      f,
      bd,
      done,
      lock,
      unlocked,
      onDemand: isOnDemandField(f.id),
      hasProgress: bd.done > 0,
      isNext: nextField?.id === f.id,
      pct: bd.total ? Math.round((bd.done / bd.total) * 100) : 0
    };
  });

  $: parts = partsInBlocks(FIELDS).map((p) => {
    const fields = rows.filter((r) => r.f.part === p);
    const doneBlocks = fields.reduce((n, r) => n + r.bd.done, 0);
    const totalBlocks = fields.reduce((n, r) => n + r.bd.total, 0);
    const fullLabel = partLabel(p, $locale);
    const shortTitle = fullLabel.split('· ')[1] ?? fullLabel;
    return {
      p,
      shortTitle,
      fields,
      doneBlocks,
      totalBlocks,
      isCurrent: nextField?.part === p,
      isComplete: totalBlocks > 0 && doneBlocks === totalBlocks,
      pct: totalBlocks ? Math.round((doneBlocks / totalBlocks) * 100) : 0
    };
  });

  let activePart: number | 'all' = 'all';
  let previewField: FieldMeta | null = null;

  $: visibleParts = activePart === 'all' ? parts : parts.filter((part) => part.p === activePart);

  onMount(() => {
    const m = /^#part-(\d)$/.exec(window.location.hash);
    if (m) {
      const num = Number(m[1]);
      if (parts.some((p) => p.p === num)) activePart = num;
    }
  });

  $: if (typeof document !== 'undefined') document.documentElement.classList.add('kyc-campos');
  onDestroy(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('kyc-campos');
  });
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Jornada · Know Your CS' : 'Journey · Know Your CS'}</title>
</svelte:head>

<div class="max-w-6xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 pb-20">
  {#if $devUnlocked && $devBypass}
    <div class="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-[12.5px]">
      <p class="mono text-amber-800 dark:text-amber-200">
        DEV · {$locale === 'pt' ? 'Bypass ativo: todos os 32 campos e 393 blocos estão destravados nesta sessão.' : 'Bypass active: all 32 fields and 393 blocks are unlocked in this session.'}
      </p>
      <a href="/dev" class="mono font-semibold underline underline-offset-4 text-amber-900 dark:text-amber-100">
        {$locale === 'pt' ? 'Abrir Atlas Dev →' : 'Open Atlas Dev →'}
      </a>
    </div>
  {/if}

  <!-- PLANO 1: SPOTLIGHT DO PASSO ATUAL -->
  <section class="pt-7 sm:pt-10" aria-label={$locale === 'pt' ? 'Passo atual da Jornada' : 'Current step of the Journey'}>
    {#if nextId && nextBlock && nextField && nextFieldLbl}
      <div class="grid overflow-hidden rounded-3xl border border-stone-200/90 bg-[#faf6ee] dark:border-stone-800 dark:bg-stone-900/50 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div class="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="mono text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200 tabular-nums">
                {$locale === 'pt' ? 'Parte' : 'Part'} {String(nextField.part).padStart(2, '0')} · {$locale === 'pt' ? 'Campo' : 'Field'} {nextFieldLbl.num}
              </p>
              {#if doneAll > 0}
                <a
                  href="/progresso"
                  class="text-[12.5px] font-semibold text-stone-600 underline underline-offset-4 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-white"
                >
                  {$t('nav_progress')} →
                </a>
              {/if}
            </div>

            <h1 class="serif mt-3 text-[2.35rem] sm:text-[3.2rem] leading-[1.02] tracking-[-0.015em] text-stone-950 dark:text-stone-50">
              {nextBlock.title}
            </h1>

            <p class="mt-3 max-w-xl text-[14.5px] leading-relaxed text-stone-600 dark:text-stone-400">
              {nextBlock.why || nextField[$locale].tagline}
            </p>
          </div>

          <div class="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={`/bloco/${nextId}`}
              class="group inline-flex items-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
            >
              <span>{doneAll > 0 ? ($locale === 'pt' ? 'Continuar jornada' : 'Continue journey') : ($locale === 'pt' ? 'Começar jornada' : 'Start journey')}</span>
              <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href={`/campo/${nextField.id}`}
              class="text-[13.5px] font-semibold text-stone-700 underline underline-offset-4 transition-colors hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
            >
              {nextFieldLbl.title}
            </a>
          </div>
        </div>

        <div class="relative min-h-[190px] sm:min-h-[240px] lg:min-h-full overflow-hidden bg-stone-900">
          <img
            src={nextField.cover.src}
            alt={nextField.cover.alt[$locale]}
            class="h-full w-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-stone-950/55 via-transparent to-stone-950/10 lg:bg-gradient-to-r lg:from-[#faf6ee] lg:via-transparent lg:to-transparent lg:w-1/3 dark:lg:from-[#161412]"></div>
        </div>
      </div>
    {:else}
      <div class="rounded-3xl border border-stone-900/80 bg-[#faf6ee] p-7 sm:p-10 dark:border-stone-100/80 dark:bg-stone-900/50">
        <p class="mono text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
          ✓ {$locale === 'pt' ? 'Jornada concluída' : 'Journey complete'} · {doneFields}/{FIELDS.length}
        </p>
        <h1 class="serif mt-2 text-4xl sm:text-5xl leading-[1.04]">
          {$locale === 'pt' ? 'Você percorreu o atlas inteiro.' : 'You walked the entire atlas.'}
        </h1>
        <p class="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-stone-600 dark:text-stone-400">
          {$locale === 'pt'
            ? 'Todos os campos estão abertos abaixo para revisar no seu ritmo.'
            : 'Every field is open below for you to revisit at your own pace.'}
        </p>
        <div class="mt-6 flex flex-wrap items-center gap-4">
          <a
            href="/certificado"
            class="inline-flex items-center rounded-xl bg-stone-900 px-6 py-3 text-sm font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
          >
            🏆 {$locale === 'pt' ? 'Ver certificado da Jornada →' : 'See Journey certificate →'}
          </a>
          <a
            href="/progresso"
            class="text-sm font-semibold text-stone-700 underline underline-offset-4 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
          >
            {$t('nav_progress')} →
          </a>
        </div>
      </div>
    {/if}
  </section>

  <!-- PLANO 2: NAVEGAÇÃO LIMPA DAS 7 PARTES -->
  <nav
    class="mt-10 sm:mt-14 flex items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible [scrollbar-width:none]"
    aria-label={$locale === 'pt' ? 'Filtrar por parte da Jornada' : 'Filter by part of the Journey'}
  >
    <button
      type="button"
      on:click={() => (activePart = 'all')}
      aria-pressed={activePart === 'all'}
      class="shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors {activePart === 'all'
        ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950'
        : 'border border-stone-200 text-stone-600 hover:border-stone-400 hover:text-stone-950 dark:border-stone-800 dark:text-stone-400 dark:hover:border-stone-600 dark:hover:text-white'}"
    >
      {$locale === 'pt' ? 'Todo o mapa' : 'Full map'}
    </button>

    {#each parts as part (part.p)}
      <button
        type="button"
        on:click={() => (activePart = part.p)}
        aria-pressed={activePart === part.p}
        class="inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors {activePart === part.p
          ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950'
          : 'border border-stone-200 text-stone-600 hover:border-stone-400 hover:text-stone-950 dark:border-stone-800 dark:text-stone-400 dark:hover:border-stone-600 dark:hover:text-white'}"
      >
        <span class="mono text-[10.5px] opacity-70 tabular-nums">{String(part.p).padStart(2, '0')}</span>
        <span>{part.shortTitle}</span>
        {#if part.isComplete}
          <span class="text-[11px]" aria-hidden="true">✓</span>
        {:else if part.isCurrent}
          <span class="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true"></span>
        {/if}
      </button>
    {/each}
  </nav>

  <!-- GRADE EDITORIAL DE PÔSTERES POR PARTE -->
  <div class="mt-8 space-y-14 sm:space-y-16">
    {#each visibleParts as part (part.p)}
      <section id="part-{part.p}" aria-labelledby="part-heading-{part.p}">
        <div class="flex items-baseline gap-3.5 sm:gap-4">
          <span
            class="serif text-3xl sm:text-[2.4rem] leading-none tabular-nums text-amber-700/90 dark:text-amber-200/90"
            aria-hidden="true"
          >{String(part.p).padStart(2, '0')}</span>
          <h2 id="part-heading-{part.p}" class="text-[17px] sm:text-[19px] font-semibold tracking-[-0.01em] text-stone-900 dark:text-stone-100">
            {part.shortTitle}
          </h2>
          <span class="h-px flex-1 bg-stone-200 dark:bg-stone-800" aria-hidden="true"></span>
          {#if part.doneBlocks > 0}
            <span class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
              {part.doneBlocks}/{part.totalBlocks}
            </span>
          {/if}
        </div>

        <ol class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {#each part.fields as row (row.f.id)}
            {@const lbl = fieldLabel(row.f, $locale)}
            {#if row.unlocked}
              <li>
                <a
                  href={`/campo/${row.f.id}`}
                  class="group flex h-full flex-col overflow-hidden rounded-2xl border bg-[#faf6ee] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:bg-stone-900/50 {row.isNext
                    ? 'border-amber-500/70 ring-1 ring-amber-500/25'
                    : 'border-stone-200/90 hover:border-stone-400 dark:border-stone-800 dark:hover:border-stone-600'}"
                >
                  <div class="relative aspect-[16/10] w-full overflow-hidden bg-stone-900">
                    <img
                      src={row.f.cover.src}
                      alt=""
                      loading="lazy"
                      class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <div class="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-stone-950/15"></div>

                    {#if row.isNext}
                      <span class="mono absolute right-3 top-3 rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-950 shadow-sm">
                        {$locale === 'pt' ? 'Sua vez' : 'Up next'}
                      </span>
                    {:else if row.done}
                      <span class="mono absolute right-3 top-3 rounded-full bg-stone-950/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-100 backdrop-blur-sm">
                        ✓ {$locale === 'pt' ? 'Feito' : 'Done'}
                      </span>
                    {:else if row.onDemand}
                      <span class="mono absolute right-3 top-3 rounded-full bg-stone-950/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-stone-100 backdrop-blur-sm">
                        {$locale === 'pt' ? 'Sob demanda' : 'On demand'}
                      </span>
                    {:else if !row.lock.open && $devBypass}
                      <span class="mono absolute right-3 top-3 rounded-full bg-amber-500/90 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-stone-950">
                        DEV
                      </span>
                    {/if}

                    {#if row.hasProgress}
                      <div class="absolute inset-x-0 bottom-0 h-[3px] bg-stone-950/40" aria-hidden="true">
                        <div class="h-full bg-amber-400" style="width: {row.pct}%"></div>
                      </div>
                    {/if}
                  </div>

                  <div class="flex flex-1 flex-col px-4 py-3.5">
                    <div class="flex items-baseline justify-between gap-2">
                      <span class="mono text-[10.5px] uppercase tracking-[0.18em] text-amber-800/80 dark:text-amber-200/80 tabular-nums">
                        {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
                      </span>
                      {#if row.hasProgress}
                        <span class="mono text-[10.5px] tabular-nums text-stone-500 dark:text-stone-400">
                          {row.bd.done}/{row.bd.total}
                        </span>
                      {/if}
                    </div>

                    <h3 class="serif mt-1 text-[1.45rem] leading-[1.12] text-stone-950 transition-colors group-hover:text-amber-800 dark:text-stone-50 dark:group-hover:text-amber-200">
                      {lbl.title}
                    </h3>

                    <p class="mt-1.5 line-clamp-2 text-[13px] leading-snug text-stone-600 dark:text-stone-400">
                      {row.f[$locale].tagline}
                    </p>
                  </div>
                </a>
              </li>
            {:else}
              {@const missing = row.lock.missing.map((m) => fieldLabel(m, $locale))}
              <li>
                <button
                  type="button"
                  on:click={() => (previewField = row.f)}
                  class="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-stone-200/75 bg-[#faf6ee]/65 text-left transition-all duration-200 hover:border-stone-400/80 hover:bg-[#faf6ee] dark:border-stone-800/80 dark:bg-stone-900/30 dark:hover:border-stone-700 dark:hover:bg-stone-900/50"
                  title={$locale === 'pt'
                    ? `Abre após concluir: ${missing.map((m) => m.title).join(', ')} — clique para espiar`
                    : `Unlocks after: ${missing.map((m) => m.title).join(', ')} — click to preview`}
                >
                  <div class="relative aspect-[16/10] w-full overflow-hidden bg-stone-800">
                    <img
                      src={row.f.cover.src}
                      alt=""
                      loading="lazy"
                      class="h-full w-full object-cover grayscale-[78%] brightness-[0.82] transition-all duration-300 group-hover:grayscale-[45%] group-hover:brightness-95"
                    />
                    <div class="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-stone-950/15 to-transparent"></div>
                    <span
                      class="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-stone-950/65 text-[11px] text-stone-200 backdrop-blur-sm"
                      aria-hidden="true"
                    >🔒</span>
                  </div>

                  <div class="flex flex-1 flex-col px-4 py-3.5">
                    <span class="mono text-[10.5px] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400 tabular-nums">
                      {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
                    </span>

                    <h3 class="serif mt-1 text-[1.45rem] leading-[1.12] text-stone-700 transition-colors group-hover:text-stone-950 dark:text-stone-300 dark:group-hover:text-stone-50">
                      {lbl.title}
                    </h3>

                    <p class="mt-1.5 text-[12.5px] leading-snug text-stone-500 dark:text-stone-400">
                      {$locale === 'pt' ? 'Abre após' : 'Unlocks after'} {missing.map((m) => `${$locale === 'pt' ? 'Campo' : 'Field'} ${m.num}`).join(' + ')}
                    </p>
                  </div>
                </button>
              </li>
            {/if}
          {/each}
        </ol>
      </section>
    {/each}
  </div>
</div>

<FieldPreviewModal field={previewField} onClose={() => (previewField = null)} />
