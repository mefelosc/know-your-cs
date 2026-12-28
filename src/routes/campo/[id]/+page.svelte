<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { onDestroy, onMount } from 'svelte';
  import { locale, t, tt } from '$lib/i18n';
  import { progress, isBlockDone, fieldBreakdown } from '$lib/progress';
  import { getBlock, resourceCounts, loadFieldBooks, getOrderedBlocks, type FieldBooksFile } from '$lib/curriculum';
  import { formatMinutes, paceDays, remainingMinutes } from '$lib/tempo';
  import { FIELDS, LEGACY_FIELD_REDIRECTS, getField, fieldLabel } from '$lib/fields';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import FieldTrailer from '$lib/components/FieldTrailer.svelte';
  import FieldProjectGuide from '$lib/components/FieldProjectGuide.svelte';
  import { guidedFieldProject, fieldProjects } from '$lib/projetos';
  import { coverFit } from '$lib/media';
  import { openLightbox } from '$lib/lightbox';
  import { blockLock, fieldLock, nextOpenBlock, isOnDemandField, isOnDemandBlock } from '$lib/unlock';
  import { devBypass } from '$lib/devMode';
  import { freeNav } from '$lib/freeNav';
  import { trilhaOf } from '$lib/trilhas';

  $: fieldId = $page.params.id ?? '';
  $: legacy = LEGACY_FIELD_REDIRECTS[fieldId];
  $: legacyDest = legacy ? `/campo/${legacy.to}` : '';
  $: field = getField(fieldId);
  $: idx = FIELDS.findIndex((s) => s.id === fieldId);
  $: counts = resourceCounts($locale);
  $: bd = field ? fieldBreakdown($progress, counts, field.blockIds) : { full: 0, done: 0, total: 0 };
  $: pct = bd.total ? Math.round((bd.done / bd.total) * 100) : 0;

  // Estimador de ritmo do campo: blocos restantes → minutos (leitura + quiz).
  $: quizCounts = Object.fromEntries(getOrderedBlocks($locale).map((e) => [e.block.id, e.block.nq]));
  $: fieldRemaining = field ? field.blockIds.filter((bid) => !isBlockDone($progress, bid, counts[bid] ?? 0)) : [];
  $: fieldMinutesLeft = field ? remainingMinutes(fieldRemaining, $locale, quizCounts) : 0;
  $: fieldDays25 = paceDays(fieldMinutesLeft, 25);
  $: lbl = field ? fieldLabel(field, $locale) : { num: '', title: '' };
  $: guidedProject = field ? guidedFieldProject(field.id, $locale) : null;
  $: quickProjectIdeas = field ? fieldProjects(field.id, $locale) : [];

  // A porta: campo fechado não abre na cara (salvo Navegação livre em ⚙ ou DEV).
  let mounted = false;
  onMount(() => {
    mounted = true;
    if (legacyDest) void goto(legacyDest, { replaceState: true });
  });
  $: unlockedAll = $freeNav || $devBypass;
  $: lock = field ? fieldLock($progress, counts, field.id, unlockedAll) : { open: true, missing: [] };
  $: blocked = mounted && !lock.open;
  $: onDemand = field ? isOnDemandField(field.id) : false;

  // Próximo passo da jornada (pode ser de outro campo: ao fechar este, a
  // estrada aponta para onde continuar).
  $: nextId = nextOpenBlock($progress, counts, unlockedAll);
  $: nextStop = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: nextField = FIELDS.find((s) => s.blockIds.includes(nextId ?? ''));
  // Próximo campo da lista (mesmo travado): o rodapé do campo mostra a parada
  // seguinte do mapa, com cadeado quando não dá para abrir.
  $: linearNext = idx >= 0 ? FIELDS[idx + 1] ?? null : null;
  $: linearNextOpen = linearNext ? fieldLock($progress, counts, linearNext.id, unlockedAll).open : false;

  // Trilha do campo: concluídos recolhidos, o passo atual em cartaz, o resto
  // fechado. Em campos sob demanda (c1 Matemática) e na Caixa de Ferramentas
  // do Campo 0, os blocos abrem livremente.
  $: blockRows = field
    ? field.blockIds.map((bid, i) => {
        const b = getBlock($locale, bid)?.block;
        const doneBlock = isBlockDone($progress, bid, counts[bid] ?? 0);
        const toolkit = isOnDemandBlock(bid);
        const state = doneBlock
          ? ('done' as const)
          : blockLock($progress, counts, bid, unlockedAll).open
            ? ('now' as const)
            : ('locked' as const);
        return { bid, i, b, state, toolkit, pos: trilhaOf(bid) };
      })
    : [];
  $: doneRows = blockRows.filter((r) => r.state === 'done');
  $: nowRow =
    blockRows.find((r) => r.state === 'now' && !r.toolkit) ??
    blockRows.find((r) => r.state === 'now');
  $: toolkitRows = blockRows.filter((r) => r.state === 'now' && r.toolkit && r.bid !== nowRow?.bid);
  $: otherOpenRows = nowRow
    ? blockRows.filter((r) => r.state === 'now' && !r.toolkit && r.bid !== nowRow.bid)
    : [];
  $: lockedRows = blockRows.filter((r) => r.state === 'locked');
  $: stateById = new Map(blockRows.map((r) => [r.bid, r.state] as const));

  // Livros do campo (2026-12-11): arquivo único deduplicado por campo.
  let booksFile: FieldBooksFile | null = null;
  onMount(() => {
    loadFieldBooks()
      .then((f) => (booksFile = f))
      .catch(() => (booksFile = null));
  });
  $: fieldBooks = field && booksFile ? (booksFile[field.id]?.[$locale] ?? []) : [];

  $: coverContain = field ? coverFit(field.cover) === 'contain' : false;
  $: docTitle = field ? `${field[$locale].name} · Know Your CS` : `${$locale === 'pt' ? 'Jornada' : 'Journey'} · Know Your CS`;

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
  {:else if field}
    <meta name="description" content={field[$locale].tagline} />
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
  <div class="max-w-4xl mx-auto px-4 pb-16">
    <a href="/campos" class="inline-block mt-3 text-[13px] text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100">{$t('back_chapters')}</a>

    <!-- CABEÇALHO COMPACTO: posição, nome, promessa, progresso. Sem billboard grande. -->
    <header class="mt-2">
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p class="mono text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200 tabular-nums">
          {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num} · {idx + 1}/{FIELDS.length}
        </p>
        {#if bd.done === bd.total && bd.total > 0}
          <span class="mono rounded-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]">✓ {tt($locale, 'mastered_label')}</span>
        {:else if bd.done > 0}
          <span class="mono rounded-full border border-amber-500/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-700 dark:text-amber-200 tabular-nums">{bd.done}/{bd.total} · {pct}%</span>
        {/if}
      </div>
      <h1 class="serif mt-1.5 text-3xl sm:text-[2.75rem] leading-[1.05] font-bold">{lbl.title}</h1>
      <p class="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-stone-600 dark:text-stone-400">{field[$locale].tagline}</p>
      {#if bd.done > 0}
        <div class="mt-3 max-w-xs"><ProgressBar value={pct} /></div>
      {/if}
      {#if field && fieldRemaining.length > 0 && fieldDays25 > 0}
        <p class="mono mt-2 text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
          {$locale === 'pt'
            ? `Faltam ${fieldRemaining.length} blocos · ≈ ${formatMinutes(fieldMinutesLeft)} (leitura + quiz) · a 25 min/dia ≈ ${fieldDays25} dias`
            : `${fieldRemaining.length} blocks left · ≈ ${formatMinutes(fieldMinutesLeft)} (reading + quiz) · at 25 min/day ≈ ${fieldDays25} days`}
        </p>
      {/if}
      <!-- ESPINHA: o campo inteiro num relance (feito · agora · travado). -->
      {#if blockRows.length > 1}
        <div class="mt-3 flex flex-wrap gap-1" role="img" aria-label={`${bd.done}/${bd.total} ${$locale === 'pt' ? 'blocos concluídos' : 'blocks done'}`}>
          {#each blockRows as row (row.bid)}
            <span
              class="h-2 rounded-full transition-colors {row.state === 'done'
                ? 'w-5 bg-stone-900 dark:bg-stone-100'
                : row.state === 'now'
                  ? 'w-9 bg-amber-500'
                  : 'w-5 bg-stone-200 dark:bg-stone-800'}"
              title={`${row.i + 1}. ${row.b?.title ?? row.bid}`}
            ></span>
          {/each}
        </div>
      {/if}
    </header>

    {#if blocked}
      <!-- CAMPO FECHADO: a razão e o caminho de volta ao passo atual. -->
      <div class="mt-6 rounded-2xl border border-stone-300 dark:border-stone-700 px-5 py-8 text-center">
        <p class="text-2xl" aria-hidden="true">🔒</p>
        <p class="mt-2 font-bold">{$locale === 'pt' ? 'Este campo ainda não abriu.' : 'This field is not open yet.'}</p>
        <p class="mx-auto mt-1 max-w-md text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
          {$locale === 'pt' ? 'Conclua primeiro' : 'First complete'}
          {lock.missing.map((m) => fieldLabel(m, $locale).title).join(', ')}.
        </p>
        {#if nextId && nextStop}
          <a
            href={`/bloco/${nextId}`}
            class="mt-5 inline-block rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity"
          >
            {$locale === 'pt' ? 'Ir para o seu passo' : 'Go to your step'} · {nextStop.title} →
          </a>
        {/if}
      </div>

      <FieldTrailer {field} locale={$locale} />
    {:else}
      <!-- O PASSO ATUAL, sozinho: o resto do campo está recolhido abaixo. -->
      {#if nowRow}
        {@const trail = nowRow.pos}
        <section class="mt-7" aria-label={$locale === 'pt' ? 'Próximo passo' : 'Next step'}>
          <div class="rounded-2xl border border-amber-500/45 bg-amber-500/[0.06] p-5 sm:p-6">
            <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p class="mono text-[10px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                {$locale === 'pt' ? 'Próximo passo' : 'Next step'} · {nowRow.i + 1}/{blockRows.length}
              </p>
              {#if trail}
                <p class="mono text-[10px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">{trail.trilha[$locale].name}</p>
              {/if}
            </div>
            <h2 class="serif mt-1.5 text-2xl sm:text-3xl font-bold leading-tight">{nowRow.b?.title ?? nowRow.bid}</h2>
            {#if nowRow.b?.why}
              <p class="mt-1.5 text-[14px] leading-relaxed text-stone-700 dark:text-stone-300">{nowRow.b.why}</p>
            {/if}
            <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={`/bloco/${nowRow.bid}`}
                class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity"
              >
                {bd.done > 0 ? ($locale === 'pt' ? 'Continuar este bloco' : 'Continue this block') : ($locale === 'pt' ? 'Começar este bloco' : 'Start this block')} →
              </a>
              <span class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
                {counts[nowRow.bid] ?? 0} {$locale === 'pt' ? 'recursos' : 'resources'} · {nowRow.b?.nq ?? 0} quiz
              </span>
            </div>
          </div>
        </section>
      {:else if bd.done === bd.total && bd.total > 0}
        <section class="mt-7 rounded-2xl border-2 border-stone-900 dark:border-stone-100 p-5 text-center">
          <p class="font-bold">✓ {tt($locale, 'mastered_label')} · {field[$locale].name}</p>
          <p class="mt-1 text-xs text-stone-600 dark:text-stone-400">{bd.total}/{bd.total} · 100%</p>
          {#if nextId && nextStop}
            <a href={`/bloco/${nextId}`} class="mt-4 inline-block rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity">
              {$locale === 'pt' ? 'Continuar' : 'Continue'} · {nextStop.title} →
            </a>
          {/if}
        </section>
      {/if}

      <div class="mt-4 flex flex-wrap gap-2">
        <a
          href={`/simulado/${field.id}`}
          class="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold transition-colors hover:bg-stone-100/70 dark:border-stone-700 dark:hover:bg-white/5"
        >
          {$locale === 'pt' ? 'Simulado do campo' : 'Field mock exam'} →
        </a>
        {#if bd.total > 0 && bd.done === bd.total}
          <a
            href={`/certificado/${field.id}`}
            class="rounded-xl border border-amber-500/50 bg-amber-500/[0.06] px-4 py-2 text-sm font-semibold transition-colors hover:bg-amber-500/[0.12]"
          >
            🏆 {$locale === 'pt' ? 'Certificado do campo' : 'Field certificate'}
          </a>
        {/if}
      </div>

      <!-- Trailer documental abaixo do passo principal (nunca bloqueia o CTA acima da dobra). -->
      <FieldTrailer {field} locale={$locale} />

      <!-- CAIXA DE FERRAMENTAS DO CAMPO 0 (D8-A: abertos sob demanda desde o dia 1, não bloqueiam Campo 1). -->
      {#if toolkitRows.length}
        <details open class="mt-3 rounded-2xl border border-amber-500/35 bg-amber-500/[0.04]">
          <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[13.5px] font-semibold hover:bg-amber-500/[0.08] transition-colors">
            <span class="grid h-6 w-6 place-items-center rounded-lg border border-amber-500/50 text-[11px] text-amber-800 dark:text-amber-200" aria-hidden="true">∞</span>
            {$locale === 'pt'
              ? `Caixa de ferramentas · ${toolkitRows.length} blocos abertos sob demanda`
              : `Toolkit · ${toolkitRows.length} blocks open on demand`}
            <span class="mono ml-auto text-[11px] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'opcional p/ avançar' : 'optional to unlock next'} ▸</span>
          </summary>
          <p class="px-4 pb-2 text-[12.5px] leading-relaxed text-stone-600 dark:text-stone-400">
            {$locale === 'pt'
              ? 'Consulte estes guias quando precisar. Concluir os 3 blocos essenciais já libera o Campo 1 (Contar e calcular).'
              : 'Open these guides whenever needed. Finishing the 3 core blocks already unlocks Field 1 (Counting and calculating).'}
          </p>
          <ol class="px-2 pb-2">
            {#each toolkitRows as row (row.bid)}
              <li>
                <a href={`/bloco/${row.bid}`} class="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-stone-100/70 dark:hover:bg-white/5 transition-colors">
                  <span class="mono w-7 shrink-0 text-[11px] tabular-nums text-amber-700 dark:text-amber-200">{String(row.i + 1).padStart(2, '0')}</span>
                  <span class="min-w-0 flex-1 truncate text-[14px] font-medium">{row.b?.title ?? row.bid}</span>
                  <span aria-hidden="true" class="text-stone-400">→</span>
                </a>
              </li>
            {/each}
          </ol>
        </details>
      {/if}

      <!-- OUTROS ABERTOS (prateleira sob demanda, ex.: Matemática, ou navegação livre). -->
      {#if otherOpenRows.length}
        <details open class="mt-2.5 rounded-2xl border border-stone-200 dark:border-stone-800">
          <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[13.5px] font-semibold hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors">
            <span class="grid h-6 w-6 place-items-center rounded-lg border border-stone-300 dark:border-stone-700 text-[11px]" aria-hidden="true">▶</span>
            {otherOpenRows.length} {$locale === 'pt' ? 'outros blocos abertos neste campo' : 'other open blocks in this field'}
            <span class="mono ml-auto text-[11px] text-stone-500 dark:text-stone-400">{onDemand ? ($locale === 'pt' ? 'sob demanda' : 'on demand') : ($locale === 'pt' ? 'abertos' : 'open')} ▸</span>
          </summary>
          <ol class="px-2 pb-2">
            {#each otherOpenRows as row (row.bid)}
              <li>
                <a href={`/bloco/${row.bid}`} class="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-stone-100/70 dark:hover:bg-white/5 transition-colors">
                  <span class="mono w-7 shrink-0 text-[11px] tabular-nums text-stone-500 dark:text-stone-400">{String(row.i + 1).padStart(2, '0')}</span>
                  <span class="min-w-0 flex-1 truncate text-[14px] font-medium">{row.b?.title ?? row.bid}</span>
                  <span aria-hidden="true" class="text-stone-400">→</span>
                </a>
              </li>
            {/each}
          </ol>
        </details>
      {/if}

      <!-- CONCLUÍDOS, recolhidos: revisão, não tarefa. -->
      {#if doneRows.length}
        <details class="mt-4 rounded-2xl border border-stone-200 dark:border-stone-800">
          <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[13.5px] font-semibold hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors">
            <span class="grid h-6 w-6 place-items-center rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-[11px]" aria-hidden="true">✓</span>
            {doneRows.length} {$locale === 'pt' ? 'concluídos neste campo' : 'completed in this field'}
            <span class="mono ml-auto text-[11px] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'rever' : 'revisit'} ▸</span>
          </summary>
          <ol class="px-2 pb-2">
            {#each doneRows as row (row.bid)}
              <li>
                <a href={`/bloco/${row.bid}`} class="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-stone-100/70 dark:hover:bg-white/5 transition-colors">
                  <span class="mono w-7 shrink-0 text-[11px] tabular-nums text-stone-500 dark:text-stone-400">{String(row.i + 1).padStart(2, '0')}</span>
                  <span class="min-w-0 flex-1 truncate text-[14px] font-medium text-stone-600 dark:text-stone-400">{row.b?.title ?? row.bid}</span>
                  <span aria-hidden="true" class="text-stone-400">→</span>
                </a>
              </li>
            {/each}
          </ol>
        </details>
      {/if}

      <!-- RESTANTE TRAVADO: mapa do que vem depois, sem clique. -->
      {#if lockedRows.length}
        <details class="mt-2.5 rounded-2xl border border-stone-200 dark:border-stone-800">
          <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[13.5px] font-semibold text-stone-600 dark:text-stone-400 hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors">
            <span class="grid h-6 w-6 place-items-center rounded-lg border border-stone-300 dark:border-stone-700 text-[11px]" aria-hidden="true">🔒</span>
            {lockedRows.length} {$locale === 'pt' ? 'blocos travados até concluir seu passo' : 'blocks locked until you finish your step'}
            <span class="mono ml-auto text-[11px] text-stone-400 dark:text-stone-500">{$locale === 'pt' ? 'ver o mapa' : 'see the map'} ▸</span>
          </summary>
          <ol class="px-2 pb-2">
            {#each lockedRows as row (row.bid)}
              <li class="flex items-center gap-3 px-2 py-2.5 opacity-55">
                <span class="mono w-7 shrink-0 text-[11px] tabular-nums text-stone-500 dark:text-stone-400">{String(row.i + 1).padStart(2, '0')}</span>
                <span class="min-w-0 flex-1 truncate text-[14px] font-medium">{row.b?.title ?? row.bid}</span>
                <span class="mono text-[10.5px] text-stone-400 dark:text-stone-500">🔒</span>
              </li>
            {/each}
          </ol>
        </details>
      {/if}

      <!-- CAPA E CRÉDITO: referência do tema, sem ocupar o topo. -->
      <details class="mt-2.5 rounded-2xl border border-stone-200 dark:border-stone-800">
        <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[13.5px] font-semibold text-stone-600 dark:text-stone-400 hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors">
          <span aria-hidden="true">🖼</span>
          {$locale === 'pt' ? 'A imagem deste campo' : 'This field’s image'}
          <span class="mono ml-auto text-[11px] text-stone-400 dark:text-stone-500">▸</span>
        </summary>
        <figure class="px-4 pb-4">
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
            class="group relative block w-full overflow-hidden rounded-xl cursor-zoom-in {coverContain ? 'bg-stone-100/80 dark:bg-stone-900/70 p-3' : 'bg-stone-200 dark:bg-stone-800'}"
          >
            <img
              src={field.cover.src}
              alt={field.cover.alt[$locale]}
              style={coverContain ? undefined : `object-position: ${field.cover.pos ?? '50% 50%'}`}
              class="w-full {coverContain ? 'object-contain max-h-[300px]' : 'aspect-[21/9] object-cover max-h-[280px] transition-transform duration-300 group-hover:scale-[1.02]'}"
            />
          </button>
          <figcaption class="mt-2 text-[12px] leading-relaxed text-stone-600 dark:text-stone-400">
            {field.cover.caption[$locale]}
            <span class="opacity-80">
              · {#if field.cover.creditUrl}
              <a href={field.cover.creditUrl} target="_blank" rel="noreferrer" class="underline underline-offset-2 hover:text-stone-900 dark:hover:text-white">{field.cover.credit}</a>
            {:else}
              {field.cover.credit}
            {/if}
            </span>
          </figcaption>
        </figure>
      </details>

      <!-- PROJETO PRÁTICO DO CAMPO: roteiro guiado com testes marcáveis. -->
      {#if guidedProject}
        <details class="mt-2.5 rounded-2xl border border-stone-200 dark:border-stone-800">
          <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[13.5px] font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors">
            <span aria-hidden="true">🛠</span>
            {$locale === 'pt' ? 'Projeto prático do campo' : 'Field hands-on project'} · {guidedProject.title}
            <span class="mono ml-auto text-[11px] text-stone-400 dark:text-stone-500">▸</span>
          </summary>
          <div class="px-3 pb-3 pt-1">
            <FieldProjectGuide
              fieldId={field.id}
              guided={guidedProject}
              quickIdeas={quickProjectIdeas}
              locale={$locale}
              compact
            />
          </div>
        </details>
      {/if}

      <!-- LIVROS DO CAMPO: referência, recolhida. -->
      {#if fieldBooks.length}
        <details class="mt-2.5 rounded-2xl border border-stone-200 dark:border-stone-800">
          <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[13.5px] font-semibold text-stone-600 dark:text-stone-400 hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors">
            <span aria-hidden="true">📚</span>
            {$locale === 'pt' ? 'Livros do campo' : 'Field books'} · {fieldBooks.length}
            <span class="mono ml-auto text-[11px] text-stone-400 dark:text-stone-500">▸</span>
          </summary>
          <div class="px-4 pb-4 grid gap-3 sm:grid-cols-2">
            {#each fieldBooks as book (book.title + book.author)}
              <article class="rounded-xl border border-stone-200 bg-[#faf6ee] p-3.5 dark:border-stone-800 dark:bg-stone-900/40">
                <h3 class="serif text-[16px] font-bold leading-snug">{book.title}</h3>
                {#if book.author}
                  <p class="mono mt-0.5 text-[10.5px] uppercase tracking-[0.14em] text-amber-700 dark:text-amber-200">{book.author}</p>
                {/if}
                {#if book.refs[0]?.desc}
                  <p class="mt-1.5 text-[12.5px] leading-relaxed text-stone-600 line-clamp-2 dark:text-stone-400">{book.refs[0].desc}</p>
                {/if}
                <div class="mt-2 flex flex-wrap gap-1.5">
                  {#each book.refs as ref (ref.blockId + ref.chapter)}
                    {@const bt = getBlock($locale, ref.blockId)?.block.title ?? ref.blockId}
                    {#if stateById.get(ref.blockId) === 'locked'}
                      <span
                        title={$locale === 'pt' ? 'Abre junto com o bloco na trilha' : 'Opens with the block in the path'}
                        class="max-w-full rounded-full border border-dashed border-stone-300 px-2.5 py-1 text-[11px] font-semibold leading-snug break-words text-stone-500 dark:border-stone-700 dark:text-stone-400"
                      >
                        🔒 {ref.chapter ? `${ref.chapter} · ` : ''}{bt}
                      </span>
                    {:else}
                      <a
                        href="/bloco/{ref.blockId}"
                        class="max-w-full rounded-full border border-stone-300 px-2.5 py-1 text-[11px] font-semibold leading-snug break-words transition-colors hover:border-stone-500 dark:border-stone-700"
                      >
                        {ref.chapter ? `${ref.chapter} · ` : ''}{bt} →
                      </a>
                    {/if}
                  {/each}
                </div>
              </article>
            {/each}
          </div>
        </details>
      {/if}
    {/if}

    <!-- NAVEGAÇÃO ENTRE CAMPOS: só avança para onde já pode ir. -->
    <nav class="border-t border-stone-200 dark:border-stone-800 mt-8 pt-3 flex items-center justify-between gap-3 text-[13px]">
      <a href="/campos" class="font-semibold hover:underline underline-offset-4">{$t('back_chapters')}</a>
      <span class="mono text-xs text-stone-600 dark:text-stone-400 tabular-nums">{bd.done}/{bd.total}</span>
      <span>
        {#if nextField && nextField.id !== field.id && nextId}
          <a href={`/campo/${nextField.id}`} class="font-semibold hover:underline underline-offset-4">{fieldLabel(nextField, $locale).title} →</a>
        {:else if linearNext}
          {#if linearNextOpen}
            <a href={`/campo/${linearNext.id}`} class="font-semibold hover:underline underline-offset-4">{fieldLabel(linearNext, $locale).title} →</a>
          {:else}
            <span class="text-stone-400 dark:text-stone-500" title={$locale === 'pt' ? 'Conclua os campos anteriores para abrir' : 'Complete the previous fields to unlock'}>🔒 {$locale === 'pt' ? 'Campo' : 'Field'} {fieldLabel(linearNext, $locale).num} · {fieldLabel(linearNext, $locale).title}</span>
          {/if}
        {:else}
          <span class="text-stone-600 dark:text-stone-400">{$t('level_final')}</span>
        {/if}
      </span>
    </nav>
  </div>
{/if}

<svelte:window on:load={() => legacyDest && location.replace(legacyDest)} />
