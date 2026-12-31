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
  import { freeNav, setFreeNav } from '$lib/freeNav';
  import FieldPreviewModal from '$lib/components/FieldPreviewModal.svelte';
  import { onDestroy, onMount } from 'svelte';
  import { DEFAULT_OG_IMAGE, canonicalUrl } from '$lib/site';

  const CAMPOS_CANONICAL = canonicalUrl('/campos');

  $: counts = resourceCounts($locale);
  $: unlockedAll = $freeNav || $devBypass;
  $: allIds = fieldOrder();
  $: doneAll = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: doneFields = FIELDS.filter((s) => isFieldDone($progress, counts, s.id)).length;
  $: nextId = nextOpenBlock($progress, counts, unlockedAll);
  $: nextField = FIELDS.find((s) => s.blockIds.includes(nextId ?? ''));
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: nextFieldLbl = nextField ? fieldLabel(nextField, $locale) : null;

  /**
   * A JORNADA (2026-12-27): trilha editorial conectada e orientada.
   * 1. Spotlight do passo atual (o que fazer agora).
   * 2. Bússola das 7 Partes (abre focada na Parte atual para não perder o usuário,
   *    com opção de ver todas).
   * 3. Trilho vertical único ligando cada parada à próxima — linha sólida no que
   *    já abriu, nó âmbar no passo atual, linha tracejada nos próximos passos —
   *    tornando a progressão sequencial implícita e mantendo a tagline real de
   *    cada campo visível (sem repetir "Abre após Campo N" 30 vezes).
   */
  $: rows = FIELDS.map((f) => {
    const bd = fieldBreakdown($progress, counts, f.blockIds);
    const done = bd.total > 0 && bd.done === bd.total;
    const lock = fieldLock($progress, counts, f.id, unlockedAll);
    const normalLock = fieldLock($progress, counts, f.id, false);
    const unlocked = done || lock.open;
    return {
      f,
      bd,
      done,
      lock,
      normalLock,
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
      isComplete: totalBlocks > 0 && doneBlocks === totalBlocks
    };
  });

  // Foco padrão: a Parte onde o usuário está agora (evita parede de 32 cartões).
  let selectedPart: number | 'all' | null = null;
  let previewField: FieldMeta | null = null;

  $: activePart = selectedPart ?? nextField?.part ?? 0;
  $: visibleParts = activePart === 'all' ? parts : parts.filter((part) => part.p === activePart);
  $: activePartIndex = typeof activePart === 'number' ? parts.findIndex((p) => p.p === activePart) : -1;
  $: prevPartObj = activePartIndex > 0 ? parts[activePartIndex - 1] : null;
  $: nextPartObj = activePartIndex >= 0 && activePartIndex < parts.length - 1 ? parts[activePartIndex + 1] : null;

  function selectPart(p: number | 'all') {
    selectedPart = p;
  }

  function syncHash() {
    if (typeof window === 'undefined') return;
    const m = /^#part-(\d)$/.exec(window.location.hash);
    if (m) {
      const num = Number(m[1]);
      if (parts.some((p) => p.p === num)) selectedPart = num;
    }
  }

  onMount(() => {
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  });

  $: if (typeof document !== 'undefined') document.documentElement.classList.add('kyc-campos');
  onDestroy(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('kyc-campos');
  });
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Jornada · Know Your CS' : 'Journey · Know Your CS'}</title>
  <link rel="canonical" href={CAMPOS_CANONICAL} />
  <meta
    name="description"
    content={$locale === 'pt'
      ? 'A estrada completa dos 32 campos e 7 Partes da Ciência da Computação em ordem bottom-up, um passo por vez.'
      : 'The complete path across all 32 fields and 7 Parts of Computer Science in bottom-up order, one step at a time.'}
  />
  <meta property="og:title" content={$locale === 'pt' ? 'Jornada · Know Your CS' : 'Journey · Know Your CS'} />
  <meta
    property="og:description"
    content={$locale === 'pt'
      ? 'A estrada completa dos 32 campos e 7 Partes da Ciência da Computação em ordem bottom-up, um passo por vez.'
      : 'The complete path across all 32 fields and 7 Parts of Computer Science in bottom-up order, one step at a time.'}
  />
  <meta property="og:url" content={CAMPOS_CANONICAL} />
  <meta property="og:image" content={DEFAULT_OG_IMAGE} />
  <meta name="twitter:title" content={$locale === 'pt' ? 'Jornada · Know Your CS' : 'Journey · Know Your CS'} />
  <meta
    name="twitter:description"
    content={$locale === 'pt'
      ? 'A estrada completa dos 32 campos e 7 Partes da Ciência da Computação em ordem bottom-up, um passo por vez.'
      : 'The complete path across all 32 fields and 7 Parts of Computer Science in bottom-up order, one step at a time.'}
  />
  <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
</svelte:head>

<div class="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
  {#if $devUnlocked && $devBypass}
    <div class="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-[0.78125rem]">
      <p class="mono text-amber-800 dark:text-amber-200">
        DEV · {$locale === 'pt' ? 'Bypass ativo: todos os 32 campos e 393 blocos estão destravados.' : 'Bypass active: all 32 fields and 393 blocks are unlocked.'}
      </p>
      <a href="/dev" class="mono font-semibold underline underline-offset-4 text-amber-900 dark:text-amber-100">
        {$locale === 'pt' ? 'Abrir Atlas Dev →' : 'Open Atlas Dev →'}
      </a>
    </div>
  {:else if $freeNav}
    <div class="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-300 bg-[#faf6ee] px-4 py-2 text-[0.78125rem] dark:border-stone-700 dark:bg-stone-900/60">
      <p class="text-stone-700 dark:text-stone-300">
        <span class="mono font-semibold uppercase tracking-[0.12em] text-amber-700 dark:text-amber-200">
          {$locale === 'pt' ? 'Navegação livre' : 'Free navigation'}
        </span>
        · {$locale === 'pt' ? 'Todos os 32 campos estão abertos. Seu % real continua contando apenas blocos fechados com 100% no quiz.' : 'All 32 fields are unlocked. Your real % still counts only blocks completed with 100% on the quiz.'}
      </p>
      <button
        type="button"
        on:click={() => setFreeNav(false)}
        class="mono shrink-0 text-[0.6875rem] font-semibold underline underline-offset-4 text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
      >
        {$locale === 'pt' ? 'Voltar ao modo sequencial' : 'Back to sequential mode'}
      </button>
    </div>
  {/if}

  <!-- PLANO 1: ONDE VOCÊ ESTÁ AGORA -->
  <section class="pt-7 sm:pt-10" aria-label={$locale === 'pt' ? 'Passo atual da Jornada' : 'Current step of the Journey'}>
    {#if nextId && nextBlock && nextField && nextFieldLbl}
      <div class="grid overflow-hidden rounded-3xl border border-stone-200/90 bg-[#faf6ee] dark:border-stone-800 dark:bg-stone-900/50 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div class="flex flex-col justify-between p-6 sm:p-8 lg:p-9">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="mono text-[0.6875rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200 tabular-nums">
                {$locale === 'pt' ? 'Onde você está' : 'Where you are'} · <span class="whitespace-nowrap">{$locale === 'pt' ? 'Parte' : 'Part'} {String(nextField.part).padStart(2, '0')}</span> · <span class="whitespace-nowrap">{$locale === 'pt' ? 'Campo' : 'Field'} {nextFieldLbl.num}</span>
              </p>
              {#if doneAll > 0}
                <a
                  href="/progresso"
                  class="text-[0.78125rem] font-semibold text-stone-600 underline underline-offset-4 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-white"
                >
                  {$t('nav_progress')} →
                </a>
              {/if}
            </div>

            <h1 class="serif mt-3 text-[2.35rem] sm:text-[3.1rem] leading-[1.02] tracking-[-0.015em] text-stone-950 dark:text-stone-50">
              {nextBlock.title}
            </h1>

            <p class="mt-2.5 max-w-xl text-[0.90625rem] leading-relaxed text-stone-600 dark:text-stone-400">
              {nextBlock.why || nextField[$locale].tagline}
            </p>
          </div>

          <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={`/bloco/${nextId}`}
              class="group inline-flex items-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
            >
              <span>{doneAll > 0 ? ($locale === 'pt' ? 'Continuar jornada' : 'Continue journey') : ($locale === 'pt' ? 'Começar jornada' : 'Start journey')}</span>
              <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href={`/campo/${nextField.id}`}
              class="text-[0.84375rem] font-semibold text-stone-700 underline underline-offset-4 transition-colors hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
            >
              {nextFieldLbl.title}
            </a>
          </div>
        </div>

        <div class="relative min-h-[180px] sm:min-h-[220px] lg:min-h-full overflow-hidden bg-stone-900">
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
        <p class="mono text-[0.6875rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
          ✓ {$locale === 'pt' ? 'Jornada concluída' : 'Journey complete'} · {doneFields}/{FIELDS.length}
        </p>
        <h1 class="serif mt-2 text-4xl sm:text-5xl leading-[1.04]">
          {$locale === 'pt' ? 'Você percorreu o atlas inteiro.' : 'You walked the entire atlas.'}
        </h1>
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

  <!-- PLANO 2: EXPLICAÇÃO ÚNICA E BÚSSOLA DAS 7 PARTES -->
  <section class="mt-10 sm:mt-12" aria-label={$locale === 'pt' ? 'Capítulos da Jornada' : 'Journey chapters'}>
    <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
      <p class="text-[0.84375rem] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? 'Um caminho em ordem: cada campo abre assim que você conclui o anterior. Clique nos próximos para espiar.'
          : 'One path in order: each field opens as soon as you finish the previous one. Click upcoming stops to preview.'}
      </p>
      <button
        type="button"
        on:click={() => selectPart(activePart === 'all' ? (nextField?.part ?? 0) : 'all')}
        class="mono shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-stone-600 underline underline-offset-4 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-white"
      >
        {activePart === 'all'
          ? ($locale === 'pt' ? 'Focar na minha parte' : 'Focus on my part')
          : ($locale === 'pt' ? 'Ver todas as 7 partes' : 'View all 7 parts')}
      </button>
    </div>

    <!-- Bússola horizontal conectada (7 estações da Jornada) -->
    <div class="mt-4 overflow-x-auto pb-2 [scrollbar-width:none]">
      <ol class="relative flex min-w-max items-stretch gap-1.5 sm:grid sm:min-w-0 sm:grid-cols-7 sm:gap-2">
        {#each parts as part (part.p)}
          {@const selected = activePart === part.p}
          <li>
            <button
              type="button"
              on:click={() => selectPart(part.p)}
              aria-current={selected ? 'step' : undefined}
              class="group flex h-full w-32 sm:w-full flex-col justify-between rounded-2xl border px-3 py-2.5 text-left transition-all {selected
                ? 'border-stone-900 bg-stone-900 text-stone-50 shadow-sm dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
                : part.isCurrent
                  ? 'border-amber-500/55 bg-amber-500/[0.08] text-stone-900 hover:border-amber-500 dark:text-stone-100'
                  : 'border-stone-200/90 bg-[#faf6ee]/70 text-stone-600 hover:border-stone-400 hover:text-stone-950 dark:border-stone-800 dark:bg-stone-900/35 dark:text-stone-400 dark:hover:border-stone-600 dark:hover:text-stone-100'}"
            >
              <div class="flex items-center justify-between gap-1">
                <span class="mono text-[0.65625rem] font-bold tabular-nums {selected ? 'opacity-85' : part.isCurrent ? 'text-amber-700 dark:text-amber-200' : 'opacity-70'}">
                  {String(part.p).padStart(2, '0')}
                </span>
                {#if part.isComplete}
                  <span class="text-[0.6875rem]" aria-hidden="true">✓</span>
                {:else if part.isCurrent}
                  <span class="h-1.5 w-1.5 rounded-full {selected ? 'bg-amber-400 dark:bg-amber-600' : 'bg-amber-500'}" aria-hidden="true"></span>
                {/if}
              </div>
              <span class="mt-1.5 line-clamp-2 text-[0.75rem] font-semibold leading-tight">
                {part.shortTitle}
              </span>
            </button>
          </li>
        {/each}
      </ol>
    </div>
  </section>

  <!-- PLANO 3: TRILHA VERTICAL CONECTADA (CAMINHO SEQUENCIAL CLARO) -->
  <div class="mt-9 space-y-14">
    {#each visibleParts as part (part.p)}
      <section id="part-{part.p}" aria-labelledby="part-heading-{part.p}">
        <div class="flex items-baseline gap-3.5">
          <span
            class="serif text-3xl sm:text-[2.4rem] leading-none tabular-nums text-amber-700/90 dark:text-amber-200/90"
            aria-hidden="true"
          >{String(part.p).padStart(2, '0')}</span>
          <h2 id="part-heading-{part.p}" class="text-[1.125rem] sm:text-[1.25rem] font-semibold tracking-[-0.01em] text-stone-950 dark:text-stone-50">
            {part.shortTitle}
          </h2>
          <span class="h-px flex-1 bg-stone-200 dark:bg-stone-800" aria-hidden="true"></span>
          {#if part.doneBlocks > 0}
            <span class="mono text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
              {part.doneBlocks}/{part.totalBlocks}
            </span>
          {/if}
        </div>

        <ol class="mt-6">
          {#each part.fields as row, i (row.f.id)}
            {@const lbl = fieldLabel(row.f, $locale)}
            {@const isLast = i === part.fields.length - 1}
            {@const nextRowUnlocked = !isLast && part.fields[i + 1].unlocked}

            <li class="relative flex gap-4 sm:gap-6 pb-5 last:pb-0">
              <!-- Eixo visual do caminho (nó + conector vertical) -->
              <div class="relative flex w-8 sm:w-9 shrink-0 flex-col items-center">
                <!-- Nó da estação -->
                <span
                  aria-hidden="true"
                  class="relative z-10 mt-4 grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full mono text-[0.6875rem] font-bold tabular-nums transition-colors {row.done
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950'
                    : row.isNext
                      ? 'bg-amber-500 text-stone-950 ring-4 ring-amber-500/20'
                      : row.onDemand
                        ? 'border border-amber-500/60 bg-amber-500/10 text-amber-800 dark:text-amber-200'
                        : row.unlocked
                          ? 'border border-stone-400 bg-[#faf6ee] text-stone-800 dark:border-stone-500 dark:bg-stone-900 dark:text-stone-200'
                          : 'border border-stone-300 bg-stone-50 text-stone-400 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-500'}"
                >
                  {#if row.done}
                    ✓
                  {:else if row.onDemand}
                    ∞
                  {:else}
                    {lbl.num}
                  {/if}
                </span>

                <!-- Linha conectando ao próximo campo -->
                {#if !isLast}
                  <span
                    aria-hidden="true"
                    class="mt-1.5 w-0 flex-1 border-l-2 {row.done && nextRowUnlocked
                      ? 'border-solid border-stone-900/60 dark:border-stone-100/50'
                      : row.unlocked && nextRowUnlocked
                        ? 'border-solid border-amber-500/55'
                        : 'border-dashed border-stone-300 dark:border-stone-700'}"
                  ></span>
                {/if}
              </div>

              <!-- Cartão editorial da estação -->
              <div class="min-w-0 flex-1">
                {#if row.unlocked}
                  <a
                    href={`/campo/${row.f.id}`}
                    class="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border bg-[#faf6ee] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:bg-stone-900/50 {row.isNext
                      ? 'border-amber-500/70 ring-1 ring-amber-500/25'
                      : 'border-stone-200/90 hover:border-stone-400 dark:border-stone-800 dark:hover:border-stone-600'}"
                  >
                    <div class="relative aspect-[16/9] sm:aspect-auto sm:w-48 md:w-56 shrink-0 overflow-hidden bg-stone-900">
                      <img
                        src={row.f.cover.src}
                        alt=""
                        loading="lazy"
                        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                      <div class="absolute inset-0 bg-gradient-to-t from-stone-950/45 via-transparent to-transparent"></div>
                      {#if row.hasProgress}
                        <div class="absolute inset-x-0 bottom-0 h-[3px] bg-stone-950/40" aria-hidden="true">
                          <div class="h-full bg-amber-400" style="width: {row.pct}%"></div>
                        </div>
                      {/if}
                    </div>

                    <div class="flex min-w-0 flex-1 flex-col justify-center px-5 py-4">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                          <span class="mono text-[0.65625rem] uppercase tracking-[0.18em] text-amber-800/80 dark:text-amber-200/80 tabular-nums">
                            {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
                          </span>
                          {#if row.isNext}
                            <span class="mono rounded-full bg-amber-500 px-2 py-0.5 text-[0.59375rem] font-bold uppercase tracking-[0.12em] text-stone-950">
                              {$locale === 'pt' ? 'Agora' : 'Now'}
                            </span>
                          {:else if row.onDemand && !row.done}
                            <span class="mono rounded-full border border-stone-300/90 px-2 py-0.5 text-[0.59375rem] font-semibold uppercase tracking-[0.1em] text-stone-600 dark:border-stone-700 dark:text-stone-300">
                              {$locale === 'pt' ? 'Sempre aberta' : 'Always open'}
                            </span>
                          {:else if row.done}
                            <span class="mono text-[0.625rem] font-bold uppercase tracking-[0.12em] text-stone-500 dark:text-stone-400">
                              ✓ {$locale === 'pt' ? 'Concluído' : 'Done'}
                            </span>
                          {:else if !row.normalLock.open && $devBypass}
                            <span class="mono rounded-full bg-amber-500/80 px-2 py-0.5 text-[0.59375rem] font-bold uppercase tracking-[0.12em] text-stone-950">
                              DEV
                            </span>
                          {/if}
                        </div>

                        {#if row.hasProgress && !row.done}
                          <span class="mono text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
                            {row.bd.done}/{row.bd.total}
                          </span>
                        {/if}
                      </div>

                      <h3 class="serif mt-1 text-[1.6rem] sm:text-[1.75rem] leading-[1.1] text-stone-950 transition-colors group-hover:text-amber-800 dark:text-stone-50 dark:group-hover:text-amber-200">
                        {lbl.title}
                      </h3>

                      <p class="mt-1.5 line-clamp-2 text-[0.84375rem] leading-relaxed text-stone-600 dark:text-stone-400">
                        {row.f[$locale].tagline}
                      </p>
                    </div>

                    <div class="hidden sm:flex items-center pr-5 text-amber-700 dark:text-amber-200" aria-hidden="true">
                      <span class="text-lg transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </a>
                {:else}
                  <!-- Parada futura: mantém a tagline real e convida a espiar, sem texto repetitivo de bloqueio -->
                  <button
                    type="button"
                    on:click={() => (previewField = row.f)}
                    class="group flex w-full flex-col sm:flex-row overflow-hidden rounded-2xl border border-stone-200/70 bg-[#faf6ee]/45 text-left transition-all duration-200 hover:border-stone-400/80 hover:bg-[#faf6ee]/90 dark:border-stone-800/75 dark:bg-stone-900/25 dark:hover:border-stone-700 dark:hover:bg-stone-900/50"
                  >
                    <div class="relative aspect-[16/9] sm:aspect-auto sm:w-44 md:w-52 shrink-0 overflow-hidden bg-stone-800">
                      <img
                        src={row.f.cover.src}
                        alt=""
                        loading="lazy"
                        class="h-full w-full object-cover grayscale-[80%] opacity-70 transition-all duration-300 group-hover:grayscale-[35%] group-hover:opacity-95"
                      />
                      <div class="absolute inset-0 bg-stone-950/20"></div>
                    </div>

                    <div class="flex min-w-0 flex-1 flex-col justify-center px-5 py-4">
                      <span class="mono text-[0.65625rem] uppercase tracking-[0.18em] text-stone-400 dark:text-stone-500 tabular-nums">
                        {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
                      </span>

                      <h3 class="serif mt-1 text-[1.5rem] sm:text-[1.65rem] leading-[1.1] text-stone-700 transition-colors group-hover:text-stone-950 dark:text-stone-300 dark:group-hover:text-stone-50">
                        {lbl.title}
                      </h3>

                      <p class="mt-1.5 line-clamp-2 text-[0.8125rem] leading-relaxed text-stone-500 dark:text-stone-400">
                        {row.f[$locale].tagline}
                      </p>
                    </div>

                    <div class="hidden sm:flex items-center pr-5">
                      <span class="mono text-[0.65625rem] uppercase tracking-[0.14em] text-stone-400 opacity-0 transition-opacity group-hover:opacity-100 dark:text-stone-500">
                        {$locale === 'pt' ? 'Espiar' : 'Preview'}
                      </span>
                    </div>
                  </button>
                {/if}
              </div>
            </li>
          {/each}
        </ol>
      </section>
    {/each}
  </div>

  <!-- Navegação entre Partes quando focado em 1 capítulo -->
  {#if activePart !== 'all' && (prevPartObj || nextPartObj)}
    <nav class="mt-10 flex items-center justify-between gap-4 border-t border-stone-200 pt-5 dark:border-stone-800" aria-label={$locale === 'pt' ? 'Navegar entre partes' : 'Navigate between parts'}>
      <div>
        {#if prevPartObj}
          <button
            type="button"
            on:click={() => selectPart(prevPartObj.p)}
            class="text-[0.84375rem] font-semibold text-stone-600 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-white"
          >
            ← {String(prevPartObj.p).padStart(2, '0')} · {prevPartObj.shortTitle}
          </button>
        {/if}
      </div>
      <div>
        {#if nextPartObj}
          <button
            type="button"
            on:click={() => selectPart(nextPartObj.p)}
            class="text-[0.84375rem] font-semibold text-stone-800 transition-colors hover:text-amber-800 dark:text-stone-200 dark:hover:text-amber-200"
          >
            {String(nextPartObj.p).padStart(2, '0')} · {nextPartObj.shortTitle} →
          </button>
        {/if}
      </div>
    </nav>
  {/if}
</div>

<FieldPreviewModal field={previewField} onClose={() => (previewField = null)} />
