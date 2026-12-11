<script lang="ts">
  import { page } from '$app/stores';
  import { onDestroy, onMount } from 'svelte';
  import { locale, t, tt } from '$lib/i18n';
  import { progress, isBlockDone, isBlockFull, isBlockPartial, fieldBreakdown } from '$lib/progress';
  import { getBlock, resourceCounts, loadFieldBooks, type FieldBooksFile } from '$lib/curriculum';
  import { FIELDS, LEGACY_FIELD_REDIRECTS, getField, fieldScore, fieldLabel, isFieldDone, unlockDependencies } from '$lib/fields';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import { fieldTrilhasProgress } from '$lib/trilhas';
  import BlockPreviewDrawer from '$lib/components/BlockPreviewDrawer.svelte';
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
  $: sc = field ? fieldScore($progress, counts, field.id) : { done: 0, total: 0 };
  $: bd = field ? fieldBreakdown($progress, counts, field.blockIds) : { full: 0, partial: 0, done: 0, total: 0 };
  $: pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0;
  $: prev = idx > 0 ? FIELDS[idx - 1] : null;
  $: next = idx >= 0 && idx < FIELDS.length - 1 ? FIELDS[idx + 1] : null;
  $: firstTodo = field?.blockIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));

  // Livros do campo (2026-12-11): arquivo único deduplicado por campo, buscado
  // uma vez ao abrir a página (sem repetir o mesmo livro em cada bloco).
  let booksFile: FieldBooksFile | null = null;
  onMount(() => {
    loadFieldBooks()
      .then((f) => (booksFile = f))
      .catch(() => (booksFile = null));
  });
  $: fieldBooks = field && booksFile ? (booksFile[field.id]?.[$locale] ?? []) : [];

  // Prévia do bloco em overlay (inspiração facul.dev): a linha abre o material
  // sem sair da lista; a aula completa continua a um clique no título/seta.
  let previewId: string | null = null;

  // Trilhas do campo em seções verticais (uma por trilha, blocos em lista).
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

  <div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4">
      <a href="/campos" class="inline-block mt-1 text-[13px] text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100">{$t('back_chapters')}</a>

      <!-- BRIEFING DO CAMPO: capa como fundo do título (billboard, como na home) -->
      <header class="mt-2">
        <div class="relative overflow-hidden rounded-3xl bg-stone-950 text-stone-50 min-h-[130px] sm:min-h-[180px] flex">
          <img
            src={field.cover.src}
            alt={field.cover.alt[$locale]}
            style={coverContain ? undefined : `object-position: {field.cover.pos ?? '50% 50%'}`}
            class="absolute inset-0 h-full w-full {coverContain
              ? 'object-contain p-5 opacity-90 sm:p-8'
              : 'object-cover opacity-[0.62] transition-opacity duration-500'}"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/42 to-stone-950/5"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-stone-950/62 via-transparent to-transparent"></div>

          <div class="relative mt-auto w-full p-4 sm:p-6">
            <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70 tabular-nums">
              {$t('briefing_kicker')} · {idx + 1}/{FIELDS.length} · {bd.done}/{bd.total} · {pct}%{#if bd.partial > 0}{' · '}◐ {bd.partial}{/if}{#if bd.total > 0 && bd.full === bd.total}{' · '}✓ {tt($locale, 'mastered_label')}{/if}
            </p>
            <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-60 mt-1.5">
              {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
            </p>
            <h1 class="serif text-2xl sm:text-4xl mt-1 font-bold tracking-tight">{lbl.title}</h1>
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
            class="mono absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1.5 text-[11px] text-white backdrop-blur transition-opacity hover:bg-black/75"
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
      <section class="mt-3 rounded-2xl border border-stone-200 dark:border-stone-800 px-3 py-2.5" aria-label={$t('ladder_field_title')}>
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
                    <span aria-hidden="true">{chip.state?.done ? '✓' : chip.state?.partial ? '◐' : '○'}</span>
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
                    <span aria-hidden="true">{chip.state?.done ? '✓' : chip.state?.partial ? '◐' : '○'}</span>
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

      {#each trilhas as item (item.trilha.id)}
        <section class="mt-10" aria-label={item.trilha[$locale].name}>
          <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 class="serif text-xl font-bold leading-tight sm:text-2xl">{item.trilha[$locale].name}</h2>
            <p class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
              {#if item.done > 0}
                {item.done} {$locale === 'pt' ? 'de' : 'of'} {item.total} {$locale === 'pt' ? 'concluídos' : 'done'} · {Math.round((item.done / item.total) * 100)}%
              {:else}
                {item.total} {$t('topics')}
              {/if}
            </p>
          </div>
          <p class="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-stone-600 dark:text-stone-400">{item.trilha[$locale].tagline}</p>
          {#if item.done > 0}
            <div class="mt-2 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
              <div class="h-full rounded-full bg-amber-500 transition-all duration-300" style="width: {Math.round((item.done / item.total) * 100)}%"></div>
            </div>
          {/if}
          <ol class="mt-3 divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-800 dark:border-stone-800">
            {#each item.trilha.blockIds as bid, bi (bid)}
              {@const b = getBlock($locale, bid)?.block}
              {@const bFull = isBlockFull($progress, bid, counts[bid] ?? 0)}
              {@const bPartial = !bFull && isBlockPartial($progress, bid, counts[bid] ?? 0)}
              {@const bDone = bFull || bPartial}
              {@const isNow = !bDone && bid === firstTodo}
              {#if b}
                <li class="flex items-center gap-1.5">
                  <a
                    href="/bloco/{bid}"
                    class="group flex min-w-0 flex-1 items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-stone-100/70 dark:hover:bg-white/5 sm:gap-4 sm:px-3 {isNow ? 'bg-amber-500/[0.07]' : ''}"
                  >
                    <span class="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold tabular-nums {bDone
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : isNow
                        ? 'bg-amber-500 text-stone-950'
                        : 'border border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-300'}">
                      {bFull ? '✓' : bPartial ? '◐' : isNow ? '▶' : String(bi + 1).padStart(2, '0')}
                    </span>
                    <span class="min-w-0 flex-1">
                      <span class="block truncate text-[15px] font-semibold leading-snug group-hover:underline underline-offset-4 {bFull ? 'text-stone-500 line-through decoration-stone-400 dark:text-stone-400' : ''}">{b.title}</span>
                      <span class="mt-0.5 block truncate text-[12.5px] leading-snug text-stone-600 dark:text-stone-400">{b.why}</span>
                    </span>
                    {#if isNow}
                      <span class="mono shrink-0 rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-950">{$locale === 'pt' ? 'Sua vez' : 'Your turn'}</span>
                    {/if}
                    <span class="mono hidden shrink-0 text-[11px] tabular-nums text-stone-500 sm:block dark:text-stone-400">{counts[bid] ?? 0} {$locale === 'pt' ? 'recursos' : 'resources'} · {b.nq} quiz</span>
                    <span aria-hidden="true" class="shrink-0 font-semibold text-amber-700 dark:text-amber-200">→</span>
                  </a>
                  <button
                    type="button"
                    on:click={() => (previewId = bid)}
                    aria-label={`${$locale === 'pt' ? 'Materiais' : 'Materials'}: ${b.title}`}
                    title={$locale === 'pt' ? 'Ver materiais do bloco' : 'See block materials'}
                    class="shrink-0 rounded-full border border-stone-300 px-2.5 py-1.5 text-[11px] font-semibold transition-colors hover:border-stone-500 dark:border-stone-700"
                  >
                    📋<span class="hidden sm:inline"> {$locale === 'pt' ? 'Materiais' : 'Materials'}</span>
                  </button>
                </li>
              {/if}
            {/each}
          </ol>
        </section>
      {/each}

      {#if fieldBooks.length}
        <section class="mt-10" aria-label={$locale === 'pt' ? 'Livros do campo' : 'Field books'}>
          <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 class="serif text-2xl font-bold">{$locale === 'pt' ? 'Livros do campo' : 'Field books'}</h2>
            <p class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
              {fieldBooks.length} {$locale === 'pt' ? 'títulos' : 'titles'}
            </p>
          </div>
          <p class="mt-1 max-w-2xl text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
            {$locale === 'pt'
              ? 'As referências deste tema, sem repetir o mesmo livro a cada bloco. Cada capítulo aponta o bloco onde ele entra.'
              : 'This field’s references, without repeating the same book in every block. Each chapter points to the block where it appears.'}
          </p>
          <div class="mt-4 grid gap-4 sm:grid-cols-2">
            {#each fieldBooks as book (book.title + book.author)}
              <article class="rounded-2xl border border-stone-200 bg-[#faf6ee] glass p-4 shadow-sm dark:border-stone-800 dark:bg-stone-900/40">
                <h3 class="serif text-[17px] font-bold leading-snug">{book.title}</h3>
                {#if book.author}
                  <p class="mono mt-1 text-[11px] uppercase tracking-[0.14em] text-amber-700 dark:text-amber-200">{book.author}</p>
                {/if}
                {#if book.refs[0]?.desc}
                  <p class="mt-2 text-[13px] leading-relaxed text-stone-600 line-clamp-2 dark:text-stone-400">{book.refs[0].desc}</p>
                {/if}
                <div class="mt-3 flex flex-wrap gap-1.5">
                  {#each book.refs as ref (ref.blockId + ref.chapter)}
                    {@const bt = getBlock($locale, ref.blockId)?.block.title ?? ref.blockId}
                    <a
                      href="/bloco/{ref.blockId}"
                      class="max-w-full rounded-full border border-stone-300 px-2.5 py-1 text-[11.5px] font-semibold leading-snug break-words transition-colors hover:border-stone-500 dark:border-stone-700"
                    >
                      {ref.chapter ? `${ref.chapter} · ` : ''}{bt} →
                    </a>
                  {/each}
                </div>
              </article>
            {/each}
          </div>
        </section>
      {/if}

      {#if bd.done === bd.total && bd.total > 0}
        <div class="mt-4 rounded-2xl border-2 {bd.partial > 0 ? 'border-amber-500/60' : 'border-stone-900 dark:border-stone-100'} p-5 text-center">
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
            <a href="/campo/{next.id}" class="font-semibold hover:underline underline-offset-4">{next[$locale].name} →</a>
          {:else}
            <span class="text-stone-600 dark:text-stone-400">{$t('level_final')}</span>
          {/if}
        </span>
      </nav>

      <BlockPreviewDrawer
        blockId={previewId ?? ''}
        open={previewId !== null}
        locale={$locale}
        on:close={() => (previewId = null)}
      />
  </div>
{/if}

<svelte:window on:load={() => legacyDest && location.replace(legacyDest)} />
