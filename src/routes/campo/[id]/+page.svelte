<script lang="ts">
  import { page } from '$app/stores';
  import { onDestroy } from 'svelte';
  import { locale, t, tt } from '$lib/i18n';
  import { progress, isBlockDone, fieldBreakdown } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { FIELDS, LEGACY_FIELD_REDIRECTS, getField, fieldScore, fieldLabel, isFieldOpen, isFieldDone, isBlockOpen, unlockDependencies } from '$lib/fields';
  import { unlockAll } from '$lib/unlock';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';
  import FieldChain from '$lib/components/FieldChain.svelte';
  import { fieldTrilhasProgress } from '$lib/trilhas';
  import { fieldGraphLinks } from '$lib/ladder';
  import { coverFit } from '$lib/media';
  import { openLightbox } from '$lib/lightbox';

  $: fieldId = $page.params.id ?? '';
  // Campo aposentado na v3 (c0/c4/c4b): página de redirect estático, não 404.
  $: legacy = LEGACY_FIELD_REDIRECTS[fieldId];
  $: legacyDest = legacy ? `/campo/${legacy.to}` : '';
  $: field = getField(fieldId);
  $: idx = FIELDS.findIndex((s) => s.id === fieldId);
  $: counts = resourceCounts($locale);
  $: open = field ? ($unlockAll || isFieldOpen($progress, counts, field.id)) : false;
  $: sc = field ? fieldScore($progress, counts, field.id) : { done: 0, total: 0 };
  $: bd = field ? fieldBreakdown($progress, counts, field.blockIds) : { full: 0, partial: 0, done: 0, total: 0 };
  $: pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0;
  $: prev = idx > 0 ? FIELDS[idx - 1] : null;
  $: next = idx >= 0 && idx < FIELDS.length - 1 ? FIELDS[idx + 1] : null;
  // Dependências reais do cadeado (unlockAfter). Mostra as que ainda faltam;
  // se todas já estão prontas, mostra a lista configurada mesmo assim.
  $: gateDeps = field ? unlockDependencies(field.id) : [];
  $: blockingDeps = gateDeps.filter((d) => !isFieldDone($progress, counts, d.id));
  $: shownDeps = blockingDeps.length ? blockingDeps : gateDeps;
  $: mainDep = shownDeps[0] ?? prev;
  $: nextOpen = next ? ($unlockAll || isFieldOpen($progress, counts, next.id)) : false;
  $: firstTodo = field?.blockIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));

  // Trilhas do campo costuradas na cadeia horizontal única (FieldChain).
  $: trilhas = field ? fieldTrilhasProgress($progress, counts, field.id) : [];

  // Escada do campo: vem depois de / trilhas em ordem / destrava a seguir.
  // `fieldStates` reage a progresso e idioma; os chips só consomem o mapa.
  $: fieldStates = new Map(
    FIELDS.map((f) => {
      const bdF = fieldBreakdown($progress, counts, f.blockIds);
      return [
        f.id,
        {
          done: bdF.total > 0 && bdF.done === bdF.total,
          partial: bdF.partial > 0,
          open: $unlockAll || isFieldOpen($progress, counts, f.id)
        }
      ] as const;
    })
  );
  $: graph = field ? fieldGraphLinks(field.id) : { prereqFields: [], unlocksFields: [], parallelFromStart: false };
  $: gateChips = graph.prereqFields.map((f) => ({ f, state: fieldStates.get(f.id) }));
  $: unlockChips = graph.unlocksFields.map((f) => ({ f, state: fieldStates.get(f.id) }));

  // B3: capa-diagrama do campo (ex.: bloco-diagrama da Apollo, Huffman) inteira na moldura; foto recorta em `cover`.
  $: coverContain = field ? coverFit(field.cover) === 'contain' : false;

  $: docTitle = field ? `${field[$locale].name} · Know Your CS` : 'Jornada · Know Your CS';
  $: lbl = field ? fieldLabel(field, $locale) : { num: '', title: '' };

  // Campo cabe na viewport como o quiz: marca o html para o rodapé encostar.
  $: if (typeof document !== 'undefined') document.documentElement.classList.add('kyc-campo');
  onDestroy(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('kyc-campo');
  });
</script>

<svelte:head>
  <title>{legacy ? ($locale === 'pt' ? 'Mudamos de endereço · Know Your CS' : 'We moved · Know Your CS') : docTitle}</title>
  {#if legacy}
    <meta http-equiv="refresh" content="0;url={legacyDest}" />
    <link rel="canonical" href={legacyDest} />
  {/if}
</svelte:head>

{#if legacy}
  <div class="max-w-xl mx-auto px-4 py-16 text-center">
    <p class="text-sm text-stone-500">301 · {$locale === 'pt' ? 'este campo mudou de endereço' : 'this field moved'}</p>
    <h1 class="serif text-2xl sm:text-3xl mt-3 font-bold">{legacyDest}</h1>
    <p class="mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">{legacy.why[$locale]}</p>
    <p class="mt-5">
      <a href={legacyDest} class="font-semibold underline underline-offset-4">{legacyDest} →</a>
    </p>
  </div>
{:else if field}

  <div class="max-w-[1180px] mx-auto px-4" style="background: var(--f-bg, #ffffff); color: var(--f-ink, #1d1d1f); font-family: var(--f-font-sans, 'DM Sans', system-ui, sans-serif);">
    {#if !open}
      <div class="mt-10 rounded-2xl border-2 border-dashed border-stone-300 dark:border-stone-700 p-8 sm:p-12 text-center">
        <p class="text-4xl">🔒</p>
        <h1 class="serif text-3xl sm:text-4xl mt-3">{field[$locale].name} {$t('gate_locked')}</h1>
        <p class="text-stone-600 dark:text-stone-400 mt-3 max-w-xl mx-auto">
          {$t('gate_body_a')}
          {#if shownDeps.length}
            {#each shownDeps as dep, i}<strong>{dep[$locale].name}</strong>{#if i < shownDeps.length - 1} · {/if}{/each}
          {:else if prev}
            <strong>{prev[$locale].name}</strong>
          {/if}
          {$t('gate_body_b')}
        </p>
        {#if gateDeps.length}
          <div class="mt-5">
            <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{$t('gate_unlock_after')}</p>
            <p class="mt-2 flex flex-wrap gap-2 justify-center">
              {#each gateDeps as dep}
                <a
                  href="/campo/{dep.id}"
                  class="rounded-full border border-stone-300 dark:border-stone-700 text-xs font-semibold px-3 py-1.5 hover:border-stone-500 transition-colors"
                >
                  ← {dep[$locale].name}
                </a>
              {/each}
            </p>
          </div>
        {/if}
        <p class="mt-6 flex flex-wrap gap-3 justify-center">
          {#if mainDep}
            <a
              href="/campo/{mainDep.id}"
              class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-3 hover:opacity-90 transition-opacity"
            >
              ← {mainDep[$locale].name}
            </a>
          {/if}
          <a href="/campos" class="rounded-lg border border-stone-300 dark:border-stone-700 font-semibold text-sm px-5 py-3 hover:opacity-80">
            {$t('back_chapters')}
          </a>
        </p>
        <p class="mt-4 flex justify-center"><ReviewUnlock /></p>
      </div>
    {:else}
      <a href="/campos" class="inline-block mt-1 text-[13px] text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100">{$t('back_chapters')}</a>

      <!-- BRIEFING DO CAMPO: capa como fundo do título (billboard, como na home) -->
      <header class="mt-3">
        <div>
          <img
            src={field.cover.src}
            alt={field.cover.alt[$locale]}
            style="border: 1px solid var(--f-border, #d2d2d7); {coverContain ? '' : `object-position: {field.cover.pos ?? '50% 50%'};`}"
            class="block w-full rounded-2xl {coverContain
              ? 'max-h-[340px] object-contain p-5 sm:p-8'
              : 'aspect-video max-h-[340px] object-cover'}"
          />

          <div class="mt-5 w-full">
            <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70 tabular-nums">
              {$t('briefing_kicker')} · {idx + 1}/{FIELDS.length} · {bd.done}/{bd.total} · {pct}%{#if bd.partial > 0}{' · '}◐ {bd.partial}{/if}{#if bd.total > 0 && bd.full === bd.total}{' · '}✓ {tt($locale, 'mastered_label')}{/if}
            </p>
            <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-60 mt-1.5">
              {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
            </p>
            <h1 class="serif text-3xl sm:text-[2.6rem] mt-1 font-bold tracking-tight leading-[1.08]" style="font-family: var(--f-font-display, 'Bricolage Grotesque', sans-serif); color: var(--f-ink, #1d1d1f);">{lbl.title}</h1>
            <p class="hidden sm:block text-sm opacity-80 mt-1 max-w-2xl leading-relaxed line-clamp-2">{field[$locale].tagline}</p>
            <p class="hidden sm:block mono text-[11px] opacity-60 mt-1 tabular-nums">{field[$locale].milestone}</p>
            <div class="mt-2 max-w-md"><ProgressBar value={pct} /></div>
          </div>

          <button
            type="button"
            on:click={() =>
              field &&
              openLightbox({
                src: field.cover.src,
                alt: field.cover.alt[$locale],
                caption: field.cover.caption[$locale],
                credit: field.cover.credit,
                creditUrl: field.cover.creditUrl
              })}
            aria-label="{field.cover.alt[$locale]}, {$t('cover_enlarge')}"
            title={coverContain ? $t('cover_diagram') : $t('cover_enlarge')}
            class="mono mt-3 inline-block rounded-full px-3 py-1.5 text-[11px] transition-opacity hover:opacity-80"
            style="border: 1px solid var(--f-border, #d2d2d7); color: var(--f-muted, #6e6e73); background: var(--f-surface, #ffffff);"
          >
            ⤢ {$t('cover_enlarge')}
          </button>
        </div>
      </header>

      <!-- Legenda/crédito da capa fora do hero: em 390px cobria título e progresso. -->
      <p class="mt-1.5 px-1 text-[12px] leading-relaxed text-stone-600 dark:text-stone-300">
        {field.cover.caption[$locale]}
        <span class="opacity-80">
          · {#if field.cover.creditUrl}
          <a href={field.cover.creditUrl} target="_blank" rel="noreferrer" class="underline underline-offset-2 hover:text-stone-900 dark:hover:text-white">{field.cover.credit}</a>
        {:else}
          {field.cover.credit}
        {/if}
        </span>
      </p>

      <!-- ESCADA DESTE CAMPO: a ordem antes dos cartões. Vem depois de →
           trilhas em ordem → destrava a seguir. Tudo derivado de FIELDS. -->
      <section class="mt-5 rounded-2xl px-5 py-4" style="border: 1px solid var(--f-border, #d2d2d7); background: var(--f-surface, #ffffff);" aria-label={$t('ladder_field_title')}>
        <div class="flex items-baseline justify-between gap-2">
          <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{$t('ladder_field_title')}</p>
          <a href="/campos" class="mono shrink-0 text-[11px] text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100">{$t('ladder_all_fields')} →</a>
        </div>
        <div class="mt-2 grid gap-3 lg:grid-cols-3">
          <div class="min-w-0">
            <p class="text-[11px] font-semibold text-stone-700 dark:text-stone-300">{$t('ladder_before')}</p>
            {#if gateChips.length}
              <div class="mt-1 flex flex-wrap gap-1.5">
                {#each gateChips as chip (chip.f.id)}
                  <a
                    href={`/campo/${chip.f.id}`}
                    title={chip.f[$locale].name}
                    class="max-w-full rounded-full border border-stone-300 px-2.5 py-1 text-[11px] font-semibold leading-snug break-words hover:border-stone-500 dark:border-stone-700"
                  >
                    <span aria-hidden="true">{chip.state?.done ? '✓' : chip.state?.partial ? '◐' : chip.state?.open ? '○' : '🔒'}</span>
                    {chip.f[$locale].name}
                  </a>
                {/each}
              </div>
            {:else}
              <p class="mt-1 text-[12px] leading-snug text-stone-600 dark:text-stone-400">{field.papel === 'rampa' ? $t('ladder_starts_here') : $t('chain_parallel')}</p>
            {/if}
          </div>
          <div class="min-w-0">
            <p class="text-[11px] font-semibold text-stone-700 dark:text-stone-300">{$t('ladder_tracks')}</p>
            {#if trilhas.length}
              <ol class="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-[12px] leading-snug">
                {#each trilhas as track, ti (track.trilha.id)}
                  <li>
                    <a href={`/bloco/${track.trilha.blockIds[0]}`} class="hover:underline underline-offset-2">
                      <span class="mono mr-1 text-[10px] text-stone-500 dark:text-stone-400 tabular-nums">{ti + 1}.</span>{track.trilha[$locale].name}
                    </a>
                    {#if ti < trilhas.length - 1}<span class="ml-1 text-stone-400 dark:text-stone-500" aria-hidden="true">→</span>{/if}
                  </li>
                {/each}
              </ol>
            {:else}
              <p class="mt-1 text-[12px] text-stone-600 dark:text-stone-400">—</p>
            {/if}
          </div>
          <div class="min-w-0">
            <p class="text-[11px] font-semibold text-stone-700 dark:text-stone-300">{$t('ladder_after')}</p>
            {#if unlockChips.length}
              <div class="mt-1 flex flex-wrap gap-1.5">
                {#each unlockChips as chip (chip.f.id)}
                  <a
                    href={`/campo/${chip.f.id}`}
                    title={chip.f[$locale].name}
                    class="max-w-full rounded-full border border-stone-300 px-2.5 py-1 text-[11px] font-semibold leading-snug break-words hover:border-stone-500 dark:border-stone-700"
                  >
                    <span aria-hidden="true">{chip.state?.done ? '✓' : chip.state?.partial ? '◐' : chip.state?.open ? '○' : '🔒'}</span>
                    {chip.f[$locale].name}
                  </a>
                {/each}
              </div>
            {:else}
              <p class="mt-1 text-[12px] leading-snug text-stone-600 dark:text-stone-400">{field.papel === 'final' ? $t('ladder_final_step') : $t('ladder_no_unlocks')}</p>
            {/if}
          </div>
        </div>
      </section>

      <FieldChain items={trilhas} {firstTodo} fieldDone={bd.done} fieldTotal={bd.total} fieldPartial={bd.partial} />

      {#if bd.done === bd.total && bd.total > 0}
        <div class="mt-4 rounded-2xl p-5 text-center" style="border: 2px solid var(--f-border-strong, #a1a1a6); background: var(--f-surface, #ffffff);">
          {#if bd.partial > 0}
            <p class="font-bold text-amber-700 dark:text-amber-200">◐ {$t('field_complete_partial')} {bd.partial} {$t('partial_blocks')}</p>
            <p class="mt-1 text-xs text-stone-600 dark:text-stone-400">{field[$locale].name} · {bd.done}/{bd.total} · 100%</p>
          {:else}
            <p class="font-bold">✓ {$t('mastered_label')} · {field[$locale].name}</p>
            <p class="mt-1 text-xs text-stone-600 dark:text-stone-400">{bd.total}/{bd.total} · 100%</p>
          {/if}
        </div>
      {/if}

      <nav class="border-t border-stone-200 dark:border-stone-800 mt-1 pt-2 pb-1 flex items-center justify-between gap-3 text-sm">
        <span>{#if prev}<a href="/campo/{prev.id}" class="font-semibold hover:underline underline-offset-4">← {prev[$locale].name}</a>{:else}<a href="/campos" class="hover:underline underline-offset-4">{$t('back_chapters')}</a>{/if}</span>
        <span class="mono text-xs text-stone-600 dark:text-stone-400 tabular-nums">{sc.done}/{sc.total}</span>
        <span>
          {#if next}
            {#if nextOpen}
              <a href="/campo/{next.id}" class="font-semibold hover:underline underline-offset-4">{next[$locale].name} →</a>
            {:else}
              <span class="text-stone-600 dark:text-stone-400" title={$t('unlock_hint')}>🔒 {next[$locale].name}</span>
            {/if}
          {:else}
            <span class="text-stone-600 dark:text-stone-400">{$t('level_final')}</span>
          {/if}
        </span>
      </nav>
    {/if}
  </div>
{/if}

<svelte:window on:load={() => legacyDest && location.replace(legacyDest)} />
