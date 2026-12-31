<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import {
    gamification,
    todayLocal,
    last7Dots,
    BADGES
  } from '$lib/gamification';
  import { review } from '$lib/review';
  import { projectProgress } from '$lib/projectProgress';
  import { rebuildProgress } from '$lib/rebuildProgress';
  import { freeNav } from '$lib/freeNav';
  import { getBlock, getOrderedBlocks, resourceCounts } from '$lib/curriculum';
  import { FIELDS, fieldLabel, getField } from '$lib/fields';
  import { formatMinutes, paceDays, remainingMinutes } from '$lib/tempo';
  import { buildProgressSnapshot } from '$lib/progressView';
  import { computeGoalTracks } from '$lib/goalTracks';
  import { diagnosticResult, scoreDiagnostic } from '$lib/diagnostic';
  import { DEV_AVAILABLE, devUnlocked, devBypass, devMarkField, devMarkBlock } from '$lib/devMode';

  type TabId = 'overview' | 'focus' | 'achievements';
  let activeTab: TabId = 'overview';
  let expandedPart: number | null = null;

  $: today = todayLocal();
  $: unlockedAll = $freeNav || $devBypass;
  $: snap = buildProgressSnapshot(
    $progress,
    $gamification,
    $review,
    $projectProgress,
    $locale,
    today,
    $rebuildProgress,
    unlockedAll
  );
  $: nextBlock = snap.nextId ? getBlock($locale, snap.nextId)?.block : undefined;
  $: nextField = snap.nextId ? FIELDS.find((f) => f.blockIds.includes(snap.nextId!)) : undefined;
  $: nextFieldLbl = nextField ? fieldLabel(nextField, $locale) : null;

  $: counts = resourceCounts($locale);
  $: quizCounts = Object.fromEntries(getOrderedBlocks($locale).map((e) => [e.block.id, e.block.nq]));
  $: allIds = getOrderedBlocks($locale).map((e) => e.block.id);
  $: remainingIds = allIds.filter((id) => !isBlockDone($progress, id, counts[id] ?? 0));
  $: studyMinutesLeft = remainingMinutes(remainingIds, $locale, quizCounts);
  $: paceDays25 = paceDays(studyMinutesLeft, 25);

  $: dots7 = last7Dots($gamification.streak, $gamification.lastActiveDay, today);
  $: earnedSet = new Set($gamification.badges);
  $: earnedBadges = BADGES.filter((b) => earnedSet.has(b.id));
  $: nextBadges = BADGES.filter((b) => !earnedSet.has(b.id)).slice(0, 6);
  $: goalTracks = computeGoalTracks($progress, counts, unlockedAll);
  $: diagReport = $diagnosticResult ? scoreDiagnostic($diagnosticResult.answers) : null;

  // Anel SVG minimalista do domínio global (raio 44, circunferência ~276.46).
  const RING_R = 44;
  const RING_C = 2 * Math.PI * RING_R;
  $: ringOffset = RING_C * (1 - Math.max(0, Math.min(100, snap.globalPct)) / 100);

  // Parte aberta por padrão no território: a do próximo passo (ou Parte 0).
  $: activePartNum = expandedPart ?? nextField?.part ?? 0;

  function togglePartDetail(partNum: number) {
    expandedPart = activePartNum === partNum ? -1 : partNum;
  }

  function simulateSampleProgressDev() {
    devMarkField('aprender-a-aprender', counts, true);
    devMarkBlock('historia-da-computacao', counts, true);
  }
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Meu progresso · Know Your CS' : 'My progress · Know Your CS'}</title>
  <meta name="robots" content="noindex" />
  <meta
    name="description"
    content={$locale === 'pt'
      ? 'Acompanhe seu domínio nas 8 camadas, 7 Partes, lacunas abertas, trilhas por objetivo e certificados no Know Your CS.'
      : 'Track your mastery across the 8 layers, 7 Parts, open gaps, goal tracks and certificates in Know Your CS.'}
  />
</svelte:head>

<div class="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
  {#if snap.doneCount === 0}
    <!-- Porta de entrada calma: abre depois do 1º bloco concluído. -->
    <section class="mx-auto max-w-xl py-20 sm:py-28 text-center">
      <p class="mono text-[0.6875rem] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">
        {$t('nav_progress')}
      </p>
      <h1 class="serif mt-3 text-4xl sm:text-5xl leading-[1.04]">
        {$locale === 'pt'
          ? 'Seu caderno abre no primeiro bloco.'
          : 'Your notebook opens on block one.'}
      </h1>
      <p class="mt-3.5 text-[0.9375rem] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? 'Conclua o primeiro bloco (100% no quiz) para acompanhar aqui as 8 camadas acendendo, seu ritmo, os rebuilds feitos e as lacunas do caminho.'
          : 'Complete the first block (100% on the quiz) to track the 8 layers lighting up, your pace, solved rebuilds and any open gaps here.'}
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href="/bloco/por-que-computar"
          class="rounded-xl bg-stone-900 px-6 py-3 text-sm font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
        >
          {$t('start_circuit')}
        </a>
        <a
          href="/campos"
          class="rounded-xl border border-stone-300 px-5 py-3 text-sm font-semibold transition-colors hover:bg-stone-100/70 dark:border-stone-700 dark:hover:bg-white/5"
        >
          {$locale === 'pt' ? 'Ver a Jornada' : 'See the Journey'}
        </a>
        <a
          href="/diagnostico"
          class="rounded-xl border border-stone-300 px-5 py-3 text-sm font-semibold transition-colors hover:bg-stone-100/70 dark:border-stone-700 dark:hover:bg-white/5"
        >
          {$locale === 'pt' ? 'Mapear minhas lacunas (4 min)' : 'Map my gaps (4 min)'}
        </a>
      </div>
      {#if DEV_AVAILABLE && $devUnlocked}
        <button
          type="button"
          on:click={simulateSampleProgressDev}
          class="mono mt-8 inline-flex items-center gap-1.5 rounded-full border border-amber-500/50 bg-amber-500/10 px-3.5 py-1.5 text-[0.6875rem] font-semibold text-amber-900 hover:bg-amber-500/20 dark:text-amber-200"
        >
          DEV · {$locale === 'pt' ? 'Simular progresso de exemplo' : 'Seed sample progress'}
        </button>
      {/if}
    </section>
  {:else}
    <!-- PLANO 1: HERO PESSOAL UNIFICADO (1 painel calmo no lugar de 6 caixas) -->
    <header class="pt-7 sm:pt-10">
      <div class="grid overflow-hidden rounded-3xl border border-stone-200/90 bg-[#faf6ee] dark:border-stone-800 dark:bg-stone-900/50 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]">
        <!-- Esquerda: onde você está + 1 ação principal -->
        <div class="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
          <div>
            <p class="mono text-[0.6875rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200 tabular-nums">
              {$t('nav_progress')} · {snap.globalPct}% {$locale === 'pt' ? 'dominado' : 'mastered'}
            </p>
            <h1 class="serif mt-2.5 text-[2.5rem] sm:text-[3.3rem] leading-[1.01] tracking-[-0.015em] text-stone-950 dark:text-stone-50">
              {#if snap.nextId}
                {$locale === 'pt' ? 'Seu mapa até aqui.' : 'Your map so far.'}
              {:else}
                {$locale === 'pt' ? 'Atlas completo.' : 'Atlas complete.'}
              {/if}
            </h1>

            {#if snap.nextId && nextBlock}
              <p class="mt-3 max-w-xl text-[0.90625rem] leading-relaxed text-stone-600 dark:text-stone-400">
                <span class="font-semibold text-stone-800 dark:text-stone-200">{$locale === 'pt' ? 'Próximo passo:' : 'Up next:'}</span>
                {nextBlock.title}{#if nextFieldLbl}{' · '}<span class="text-stone-500 dark:text-stone-400">{nextFieldLbl.title}</span>{/if}
              </p>
            {:else}
              <p class="mt-3 max-w-xl text-[0.90625rem] leading-relaxed text-stone-600 dark:text-stone-400">
                {$locale === 'pt'
                  ? 'Todos os campos e blocos foram dominados. Emita seu certificado ou revise qualquer tema.'
                  : 'Every field and block has been mastered. Issue your certificate or revisit any topic.'}
              </p>
            {/if}
          </div>

          <div class="mt-7 flex flex-wrap items-center gap-3">
            {#if snap.nextId && nextBlock}
              <a
                href={`/bloco/${snap.nextId}`}
                class="group inline-flex items-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
              >
                <span>{$t('continue_cta')}</span>
                <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
            {:else}
              <a
                href="/certificado"
                class="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
              >
                🏆 {$locale === 'pt' ? 'Ver certificado →' : 'See certificate →'}
              </a>
            {/if}

            {#if snap.dueReviewIds.length}
              <a
                href="/revisao"
                class="inline-flex items-center gap-2 rounded-xl border border-amber-500/60 bg-amber-500/10 px-4 py-2.5 text-[0.8125rem] font-semibold text-amber-900 transition-colors hover:bg-amber-500/20 dark:text-amber-200"
              >
                <span aria-hidden="true">↻</span>
                <span>
                  {$locale === 'pt'
                    ? `Revisar hoje (${snap.dueReviewIds.length})`
                    : `Review today (${snap.dueReviewIds.length})`}
                </span>
              </a>
            {/if}

            <a
              href="/campos"
              class="ml-1 text-[0.8125rem] font-semibold text-stone-600 underline underline-offset-4 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-white"
            >
              {$locale === 'pt' ? 'Abrir Jornada' : 'Open Journey'}
            </a>
          </div>
        </div>

        <!-- Direita: anel minimalista + pulso de ritmo (sem sub-caixas) -->
        <div class="flex flex-col justify-center border-t border-stone-200/80 px-6 py-6 sm:px-8 lg:border-l lg:border-t-0 dark:border-stone-800">
          <div class="flex items-center gap-6">
            <!-- Anel de progresso -->
            <div class="relative h-24 w-24 shrink-0" role="img" aria-label="{snap.globalPct}% {$locale === 'pt' ? 'do atlas dominado' : 'of the atlas mastered'}">
              <svg viewBox="0 0 104 104" class="h-full w-full -rotate-90" aria-hidden="true">
                <circle
                  cx="52"
                  cy="52"
                  r={RING_R}
                  fill="none"
                  stroke-width="6"
                  class="stroke-stone-200 dark:stroke-stone-800"
                />
                <circle
                  cx="52"
                  cy="52"
                  r={RING_R}
                  fill="none"
                  stroke-width="6"
                  stroke-linecap="round"
                  stroke-dasharray={RING_C}
                  stroke-dashoffset={ringOffset}
                  class={snap.globalPct === 100 ? 'stroke-stone-900 dark:stroke-stone-100' : 'stroke-amber-500'}
                />
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span class="serif text-[1.75rem] leading-none tabular-nums text-stone-950 dark:text-stone-50">
                  {snap.globalPct}%
                </span>
              </div>
            </div>

            <!-- Números limpos -->
            <div class="min-w-0 flex-1 space-y-2.5">
              <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <div>
                  <span class="serif text-2xl tabular-nums text-stone-950 dark:text-stone-50">{snap.doneCount}</span>
                  <span class="mono ml-1 text-[0.6875rem] text-stone-500 dark:text-stone-400">/{snap.totalCount} {$t('topics')}</span>
                </div>
                <div>
                  <span class="serif text-2xl tabular-nums text-stone-950 dark:text-stone-50">{snap.doneFieldsCount}</span>
                  <span class="mono ml-1 text-[0.6875rem] text-stone-500 dark:text-stone-400">/{snap.totalFieldsCount} {$locale === 'pt' ? 'campos' : 'fields'}</span>
                </div>
              </div>

              <!-- 7 dias + streak + XP -->
              <div class="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
                <div class="flex items-center gap-1" role="img" aria-label="{$locale === 'pt' ? 'Últimos 7 dias' : 'Last 7 days'}">
                  {#each dots7 as active, i (i)}
                    <span
                      class="h-2 w-2 rounded-full {active ? 'bg-amber-500' : 'bg-stone-200 dark:bg-stone-800'}"
                    ></span>
                  {/each}
                </div>
                <span class="mono text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
                  {#if $gamification.streak > 0}🔥 {$gamification.streak}d · {/if}⚡ {$gamification.xp} XP{#if snap.completedRebuildsCount > 0} · ⌨ {snap.completedRebuildsCount} {$locale === 'pt' ? 'rebuilds' : 'rebuilds'}{/if}
                </span>
              </div>

              {#if remainingIds.length > 0 && paceDays25 > 0}
                <p class="mono text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
                  {$locale === 'pt'
                    ? `≈ ${formatMinutes(studyMinutesLeft)} (leitura + quiz) · ~${paceDays25}d a 25 min/dia`
                    : `≈ ${formatMinutes(studyMinutesLeft)} (reading + quiz) · ~${paceDays25}d at 25 min/day`}
                </p>
              {/if}
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- PLANO 2: 3 ABAS EDITORIAIS LIMPAS -->
    <nav
      class="mt-9 sm:mt-12 flex items-center gap-0.5 sm:gap-2 border-b border-stone-200 dark:border-stone-800 overflow-x-auto [scrollbar-width:none]"
      aria-label={$locale === 'pt' ? 'Seções do progresso' : 'Progress sections'}
    >
      <button
        type="button"
        on:click={() => (activeTab = 'overview')}
        aria-current={activeTab === 'overview' ? 'page' : undefined}
        class="relative shrink-0 px-2.5 sm:px-4 py-3 text-[0.8125rem] sm:text-[0.84375rem] font-semibold transition-colors {activeTab === 'overview'
          ? 'text-stone-950 dark:text-stone-50'
          : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'}"
      >
        {$locale === 'pt' ? 'Visão geral' : 'Overview'}
        {#if activeTab === 'overview'}
          <span class="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-stone-900 dark:bg-stone-100" aria-hidden="true"></span>
        {/if}
      </button>

      <button
        type="button"
        on:click={() => (activeTab = 'focus')}
        aria-current={activeTab === 'focus' ? 'page' : undefined}
        class="relative inline-flex shrink-0 items-center gap-1.5 px-2.5 sm:px-4 py-3 text-[0.8125rem] sm:text-[0.84375rem] font-semibold transition-colors {activeTab === 'focus'
          ? 'text-stone-950 dark:text-stone-50'
          : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'}"
      >
        <span>{$locale === 'pt' ? 'Lacunas e trilhas' : 'Gaps & tracks'}</span>
        {#if snap.totalGapCount > 0}
          <span class="mono rounded-full bg-amber-500/20 px-1.5 py-0.5 text-[0.625rem] font-bold tabular-nums text-amber-800 dark:text-amber-200">
            {snap.totalGapCount}
          </span>
        {/if}
        {#if activeTab === 'focus'}
          <span class="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-stone-900 dark:bg-stone-100" aria-hidden="true"></span>
        {/if}
      </button>

      <button
        type="button"
        on:click={() => (activeTab = 'achievements')}
        aria-current={activeTab === 'achievements' ? 'page' : undefined}
        class="relative inline-flex shrink-0 items-center gap-1.5 px-2.5 sm:px-4 py-3 text-[0.8125rem] sm:text-[0.84375rem] font-semibold transition-colors {activeTab === 'achievements'
          ? 'text-stone-950 dark:text-stone-50'
          : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'}"
      >
        <span>{$locale === 'pt' ? 'Conquistas' : 'Achievements'}</span>
        {#if snap.masteredFields.length + earnedBadges.length > 0}
          <span class="mono text-[0.65625rem] tabular-nums text-stone-400 dark:text-stone-500">
            {snap.masteredFields.length + earnedBadges.length}
          </span>
        {/if}
        {#if activeTab === 'achievements'}
          <span class="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-stone-900 dark:bg-stone-100" aria-hidden="true"></span>
        {/if}
      </button>
    </nav>

    <!-- ABA 1: VISÃO GERAL (8 CAMADAS + 7 PARTES EM LINHAS LIMPAS + RECENTES) -->
    {#if activeTab === 'overview'}
      <div class="mt-9 grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)]">
        <!-- Corte vertical das 8 camadas -->
        <section aria-label={$locale === 'pt' ? 'Corte vertical das 8 camadas' : 'Vertical stack of 8 layers'}>
          <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
            {$locale === 'pt' ? '8 camadas · corte do prédio' : '8 layers · building cross-section'}
          </p>
          <h2 class="serif mt-1 text-3xl leading-tight">
            {$locale === 'pt' ? 'Do silício à IA' : 'From silicon to AI'}
          </h2>

          <ol class="mt-5 space-y-2">
            {#each [...snap.layers].reverse() as layer (layer.layer)}
              <li class="relative overflow-hidden rounded-xl border border-stone-200/80 bg-[#faf6ee]/70 dark:border-stone-800 dark:bg-stone-900/35">
                {#if layer.pct > 0}
                  <div
                    class="pointer-events-none absolute inset-y-0 left-0 transition-all duration-300 {layer.pct === 100
                      ? 'bg-stone-900/[0.08] dark:bg-stone-100/[0.11]'
                      : 'bg-amber-500/[0.12]'}"
                    style="width: {layer.pct}%"
                    aria-hidden="true"
                  ></div>
                {/if}
                <div class="relative flex items-center justify-between gap-3 px-3.5 py-2.5">
                  <div class="flex min-w-0 items-baseline gap-2.5">
                    <span class="mono w-6 shrink-0 text-[0.6875rem] font-bold tabular-nums {layer.pct > 0 ? 'text-amber-700 dark:text-amber-200' : 'text-stone-400 dark:text-stone-500'}">
                      L{layer.layer}
                    </span>
                    <span class="truncate text-[0.84375rem] font-semibold {layer.pct > 0 ? 'text-stone-950 dark:text-stone-50' : 'text-stone-600 dark:text-stone-400'}">
                      {layer.name}
                    </span>
                  </div>
                  <span class="mono shrink-0 text-[0.6875rem] tabular-nums {layer.pct === 100 ? 'font-bold text-stone-900 dark:text-stone-100' : 'text-stone-500 dark:text-stone-400'}">
                    {layer.pct === 100 ? '✓ 100%' : `${layer.pct}%`}
                  </span>
                </div>
              </li>
            {/each}
          </ol>
        </section>

        <!-- Território das 7 Partes (limpo, sem 32 caixinhas tracejadas) + Recentes -->
        <section aria-label={$locale === 'pt' ? 'Território por Parte' : 'Territory by Part'}>
          <div class="flex items-baseline justify-between gap-2">
            <div>
              <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
                {$locale === 'pt' ? 'Território · 7 Partes' : 'Territory · 7 Parts'}
              </p>
              <h2 class="serif mt-1 text-3xl leading-tight">
                {$locale === 'pt' ? 'Os 32 campos' : 'All 32 fields'}
              </h2>
            </div>
            <span class="mono text-[0.6875rem] text-stone-400 dark:text-stone-500">
              {$locale === 'pt' ? 'clique numa parte' : 'click a part'}
            </span>
          </div>

          <div class="mt-5 divide-y divide-stone-200/80 border-y border-stone-200/80 dark:divide-stone-800 dark:border-stone-800">
            {#each snap.parts as part (part.part)}
              {@const isOpen = activePartNum === part.part}
              <div class="py-3.5">
                <button
                  type="button"
                  on:click={() => togglePartDetail(part.part)}
                  aria-expanded={isOpen}
                  class="group flex w-full items-center gap-3.5 text-left"
                >
                  <span class="serif w-7 shrink-0 text-2xl leading-none tabular-nums {part.doneBlocks > 0 ? 'text-amber-700 dark:text-amber-200' : 'text-stone-400 dark:text-stone-500'}">
                    {String(part.part).padStart(2, '0')}
                  </span>

                  <div class="min-w-0 flex-1">
                    <div class="flex items-baseline justify-between gap-2">
                      <span class="truncate text-[0.90625rem] font-semibold text-stone-900 group-hover:text-amber-800 dark:text-stone-100 dark:group-hover:text-amber-200">
                        {part.name}
                      </span>
                      <span class="mono shrink-0 text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
                        {part.doneBlocks}/{part.totalBlocks}
                      </span>
                    </div>

                    <!-- Barra segmentada: 1 segmento por campo (limpa, sem ruído) -->
                    <div class="mt-2 flex gap-1" aria-hidden="true">
                      {#each part.fields as cell (cell.field.id)}
                        <span
                          class="h-1.5 flex-1 rounded-full transition-colors {cell.status === 'done'
                            ? 'bg-stone-900 dark:bg-stone-100'
                            : cell.status === 'active'
                              ? 'bg-amber-500'
                              : cell.status === 'open'
                                ? 'bg-stone-400/70 dark:bg-stone-600'
                                : 'bg-stone-200 dark:bg-stone-800'}"
                          title={`${cell.num} · ${cell.title} (${cell.done}/${cell.total})`}
                        ></span>
                      {/each}
                    </div>
                  </div>
                </button>

                {#if isOpen}
                  <ul class="mt-3 ml-10.5 flex flex-wrap gap-1.5">
                    {#each part.fields as cell (cell.field.id)}
                      <li>
                        {#if cell.status === 'locked' && !unlockedAll}
                          <span class="inline-flex items-center gap-1.5 rounded-full border border-stone-200 px-2.5 py-1 text-[0.75rem] text-stone-400 dark:border-stone-800 dark:text-stone-500">
                            <span class="mono text-[0.625rem]">{cell.num}</span>
                            <span>{cell.title}</span>
                          </span>
                        {:else}
                          <a
                            href={`/campo/${cell.field.id}`}
                            class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.75rem] font-medium transition-colors {cell.status === 'done'
                              ? 'border-stone-900 bg-stone-900 text-stone-50 hover:opacity-90 dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
                              : cell.status === 'active'
                                ? 'border-amber-500/60 bg-amber-500/12 text-amber-950 hover:bg-amber-500/20 dark:text-amber-100'
                                : 'border-stone-300 bg-white/70 text-stone-800 hover:border-stone-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200'}"
                          >
                            <span class="mono text-[0.625rem] opacity-75">{cell.status === 'done' ? '✓' : cell.num}</span>
                            <span>{cell.title}</span>
                            {#if cell.done > 0 && cell.status !== 'done'}
                              <span class="mono text-[0.625rem] opacity-75">{cell.done}/{cell.total}</span>
                            {/if}
                          </a>
                        {/if}
                      </li>
                    {/each}
                  </ul>
                {/if}
              </div>
            {/each}
          </div>

          {#if snap.recentDone.length}
            <div class="mt-8">
              <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400">
                {$locale === 'pt' ? 'Concluídos recentemente' : 'Recently completed'}
              </p>
              <ul class="mt-3 divide-y divide-stone-200/70 dark:divide-stone-800/70">
                {#each snap.recentDone.slice(0, 4) as item (item.blockId)}
                  <li class="flex items-baseline justify-between gap-3 py-2 text-[0.84375rem]">
                    <a href={`/bloco/${item.blockId}`} class="truncate font-medium text-stone-800 hover:underline underline-offset-4 dark:text-stone-200">
                      ✓ {item.title}
                    </a>
                    <span class="mono shrink-0 text-[0.6875rem] tabular-nums text-stone-400 dark:text-stone-500">{item.date}</span>
                  </li>
                {/each}
              </ul>
            </div>
          {/if}
        </section>
      </div>

    <!-- ABA 2: LACUNAS E TRILHAS POR OBJETIVO -->
    {:else if activeTab === 'focus'}
      <div class="mt-9 space-y-14">
        <!-- Diagnóstico rápido de lacunas (5 pilares) -->
        <section
          class="rounded-2xl border border-stone-200/90 bg-[#faf6ee] p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900/40"
          aria-label={$locale === 'pt' ? 'Diagnóstico de lacunas' : 'Gap diagnostic'}
        >
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="min-w-0">
              <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                {$locale === 'pt' ? 'Diagnóstico de 5 pilares' : '5-pillar diagnostic'}
              </p>
              {#if diagReport}
                <h2 class="serif mt-1 text-2xl leading-tight">
                  {$locale === 'pt'
                    ? `Resultado salvo: ${diagReport.totalCorrect}/${diagReport.totalQuestions} acertos`
                    : `Saved result: ${diagReport.totalCorrect}/${diagReport.totalQuestions} correct`}
                </h2>
                {#if diagReport.recommendedFieldIds.length > 0}
                  <p class="mt-1 text-[0.8125rem] text-stone-600 dark:text-stone-400">
                    {$locale === 'pt' ? 'Prioridades apontadas:' : 'Top priorities:'}
                    {diagReport.recommendedFieldIds
                      .slice(0, 4)
                      .map((id) => {
                        const f = getField(id);
                        return f ? fieldLabel(f, $locale).title : id;
                      })
                      .join(' · ')}
                  </p>
                {:else}
                  <p class="mt-1 text-[0.8125rem] text-stone-600 dark:text-stone-400">
                    {$locale === 'pt' ? 'Nenhuma lacuna aberta nos 5 pilares testados.' : 'No open gaps across the 5 tested pillars.'}
                  </p>
                {/if}
              {:else}
                <h2 class="serif mt-1 text-2xl leading-tight">
                  {$locale === 'pt' ? 'Quer saber onde estão seus buracos em CC?' : 'Want to see where your CS gaps are?'}
                </h2>
                <p class="mt-1 text-[0.8125rem] text-stone-600 dark:text-stone-400">
                  {$locale === 'pt'
                    ? '15 perguntas técnicas rápidas sobre os 5 pilares para apontar por quais campos atacar.'
                    : '15 quick technical questions across 5 pillars to pinpoint which fields to tackle first.'}
                </p>
              {/if}
            </div>
            <a
              href="/diagnostico"
              class="shrink-0 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
            >
              {diagReport
                ? ($locale === 'pt' ? 'Ver mapa completo →' : 'See full map →')
                : ($locale === 'pt' ? 'Fazer diagnóstico (4 min) →' : 'Take diagnostic (4 min) →')}
            </a>
          </div>
        </section>

        <!-- Radar de lacunas -->
        <section aria-label={$locale === 'pt' ? 'Radar de lacunas' : 'Gap radar'}>
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
                {$locale === 'pt' ? 'Radar de lacunas' : 'Gap radar'}
              </p>
              <h2 class="serif mt-1 text-3xl leading-tight">
                {$locale === 'pt' ? 'O que está aberto no seu caminho' : 'What is still open on your path'}
              </h2>
            </div>
          </div>

          {#if snap.totalGapCount === 0}
            <p class="mt-5 rounded-2xl border border-stone-200/90 bg-[#faf6ee] px-5 py-5 text-[0.90625rem] text-stone-600 dark:border-stone-800 dark:bg-stone-900/40 dark:text-stone-400">
              ✓ {$locale === 'pt'
                ? 'Nenhuma lacuna aberta agora: sem blocos pela metade, sem revisões vencidas e sem matemática pendente.'
                : 'No open gaps right now: no half-finished blocks, no overdue reviews and no pending math.'}
            </p>
          {:else}
            <div class="mt-6 grid items-start gap-8 md:grid-cols-2">
              {#if snap.dueReviewIds.length}
                <div>
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                    {$locale === 'pt' ? 'Revisões vencidas hoje' : 'Reviews due today'} · {snap.dueReviewIds.length}
                  </p>
                  <div class="mt-3 rounded-2xl border border-amber-500/45 bg-amber-500/[0.07] p-4">
                    <p class="text-[0.875rem] font-semibold text-stone-900 dark:text-stone-100">
                      {$locale === 'pt'
                        ? `${snap.dueReviewIds.length} ${snap.dueReviewIds.length === 1 ? 'bloco pronto' : 'blocos prontos'} para revisão espaçada.`
                        : `${snap.dueReviewIds.length} ${snap.dueReviewIds.length === 1 ? 'block ready' : 'blocks ready'} for spaced review.`}
                    </p>
                    <p class="mt-1 text-[0.78125rem] leading-relaxed text-stone-600 dark:text-stone-400">
                      {$locale === 'pt'
                        ? 'Faça uma rodada curta para fixar os conceitos e priorizar questões erradas.'
                        : 'Take a short round to lock in concepts and revisit missed questions.'}
                    </p>
                    <a
                      href="/revisao"
                      class="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
                    >
                      <span>↻</span>
                      <span>
                        {$locale === 'pt'
                          ? `Abrir revisão (${snap.dueReviewIds.length})`
                          : `Open review (${snap.dueReviewIds.length})`} →
                      </span>
                    </a>
                  </div>
                </div>
              {/if}

              {#if snap.inProgressGaps.length}
                <div>
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                    {$locale === 'pt' ? 'Começados e abertos' : 'Started, still open'} · {snap.inProgressGaps.length}
                  </p>
                  <ul class="mt-3 divide-y divide-stone-200/80 border-t border-stone-200/80 dark:divide-stone-800 dark:border-stone-800">
                    {#each snap.inProgressGaps.slice(0, 6) as gap (gap.blockId)}
                      <li class="py-3">
                        <a href={`/bloco/${gap.blockId}`} class="group flex items-center justify-between gap-3">
                          <span class="min-w-0">
                            <span class="block truncate text-[0.875rem] font-semibold group-hover:underline underline-offset-4">{gap.title}</span>
                            <span class="mono block text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
                              {gap.fieldTitle} · {gap.seen}/{gap.totalResources} {$t('seen_of')} · quiz {gap.bestQuiz}%
                            </span>
                          </span>
                          <span aria-hidden="true" class="shrink-0 font-semibold text-amber-700 dark:text-amber-200">→</span>
                        </a>
                      </li>
                    {/each}
                  </ul>
                </div>
              {/if}

              {#if snap.mathGaps.length}
                <div>
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                    {$locale === 'pt' ? 'Matemática chamada (sob demanda)' : 'Math called (on demand)'} · {snap.mathGaps.length}
                  </p>
                  <ul class="mt-3 divide-y divide-stone-200/80 border-t border-stone-200/80 dark:divide-stone-800 dark:border-stone-800">
                    {#each snap.mathGaps.slice(0, 6) as mg (mg.mathId)}
                      <li class="py-3">
                        <a href={`/bloco/${mg.mathId}`} class="group flex items-center justify-between gap-3">
                          <span class="min-w-0">
                            <span class="block truncate text-[0.875rem] font-semibold group-hover:underline underline-offset-4">{mg.mathTitle}</span>
                            <span class="block truncate text-[0.75rem] text-stone-500 dark:text-stone-400">
                              {$locale === 'pt' ? 'Usada em' : 'Used in'}: {mg.calledByTitles.slice(0, 2).join(', ')}
                            </span>
                          </span>
                          <span aria-hidden="true" class="shrink-0 font-semibold text-amber-700 dark:text-amber-200">→</span>
                        </a>
                      </li>
                    {/each}
                  </ul>
                </div>
              {/if}

              {#if snap.blackBoxGaps.length}
                <div>
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                    {$locale === 'pt' ? 'Caixas-pretas abertas' : 'Open black boxes'} · {snap.blackBoxGaps.length}
                  </p>
                  <ul class="mt-3 divide-y divide-stone-200/80 border-t border-stone-200/80 dark:divide-stone-800 dark:border-stone-800">
                    {#each snap.blackBoxGaps.slice(0, 6) as bb (bb.box.id)}
                      <li class="py-3">
                        <p class="text-[0.875rem] font-semibold leading-snug">{bb.box.term[$locale]}</p>
                        <p class="mt-0.5 text-[0.75rem] text-stone-500 dark:text-stone-400">
                          {$locale === 'pt' ? 'Abre por dentro em' : 'Opens inside at'}
                          <span class="font-medium text-stone-700 dark:text-stone-300">{bb.paidTitle}</span>
                        </p>
                      </li>
                    {/each}
                  </ul>
                </div>
              {/if}

              {#if snap.projectGaps.length}
                <div>
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                    {$locale === 'pt' ? 'Projetos práticos pendentes' : 'Pending hands-on projects'} · {snap.projectGaps.length}
                  </p>
                  <ul class="mt-3 divide-y divide-stone-200/80 border-t border-stone-200/80 dark:divide-stone-800 dark:border-stone-800">
                    {#each snap.projectGaps.slice(0, 6) as pg (pg.fieldId)}
                      <li class="py-3">
                        <a href={`/bloco/${pg.lastBlockId}#projetos`} class="group flex items-center justify-between gap-3">
                          <span class="min-w-0">
                            <span class="block truncate text-[0.875rem] font-semibold group-hover:underline underline-offset-4">{pg.fieldTitle}</span>
                            <span class="mono block text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
                              {pg.done}/{pg.total} {$locale === 'pt' ? 'projetos marcados' : 'projects checked'}
                            </span>
                          </span>
                          <span aria-hidden="true" class="shrink-0 font-semibold text-amber-700 dark:text-amber-200">→</span>
                        </a>
                      </li>
                    {/each}
                  </ul>
                </div>
              {/if}
            </div>
          {/if}
        </section>

        <!-- Trilhas por objetivo -->
        <section class="border-t border-stone-200/80 pt-10 dark:border-stone-800" aria-label={$locale === 'pt' ? 'Trilhas por objetivo' : 'Goal tracks'}>
          <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
            {$locale === 'pt' ? 'Lentes de carreira' : 'Career lenses'}
          </p>
          <h2 class="serif mt-1 text-3xl leading-tight">
            {$locale === 'pt' ? 'Trilhas por objetivo' : 'Tracks by goal'}
          </h2>
          <p class="mt-1.5 max-w-2xl text-[0.84375rem] text-stone-600 dark:text-stone-400">
            {$locale === 'pt'
              ? 'Acompanhe seu avanço por foco de carreira seguindo a ordem sequencial da Jornada.'
              : 'Track your evolution by career focus while following the sequential order of the Journey.'}
          </p>

          <div class="mt-6 grid gap-4 sm:grid-cols-2">
            {#each goalTracks as item (item.track.id)}
              {@const openBlock = item.nextOpenId ? getBlock($locale, item.nextOpenId)?.block : undefined}
              {@const pendingBlock = item.nextPendingId ? getBlock($locale, item.nextPendingId)?.block : undefined}
              <div class="rounded-2xl border border-stone-200/90 bg-[#faf6ee] p-5 dark:border-stone-800 dark:bg-stone-900/40">
                <div class="flex items-baseline justify-between gap-3">
                  <h3 class="serif text-2xl leading-tight text-stone-950 dark:text-stone-50">{item.track[$locale].name}</h3>
                  <span class="mono text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
                    {item.pct}%
                  </span>
                </div>
                <p class="mt-1 text-[0.8125rem] leading-snug text-stone-600 dark:text-stone-400">
                  {item.track[$locale].tagline}
                </p>
                <div class="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
                  <div
                    class="h-full rounded-full {item.pct === 100 ? 'bg-stone-900 dark:bg-stone-100' : 'bg-amber-500'}"
                    style="width: {item.pct}%"
                  ></div>
                </div>
                <div class="mt-3.5 text-[0.78125rem]">
                  {#if item.done === item.total}
                    <span class="mono text-[0.6875rem] font-semibold text-amber-700 dark:text-amber-200">
                      ✓ {$locale === 'pt' ? 'Trilha concluída' : 'Track complete'}
                    </span>
                  {:else if openBlock && item.nextOpenId}
                    <a
                      href={`/bloco/${item.nextOpenId}`}
                      class="inline-flex items-center gap-1 font-semibold text-amber-800 hover:underline underline-offset-4 dark:text-amber-200"
                    >
                      {$locale === 'pt' ? 'Aberto agora:' : 'Open now:'} {openBlock.title} →
                    </a>
                  {:else if pendingBlock}
                    <span class="text-stone-500 dark:text-stone-400">
                      🔒 {$locale === 'pt' ? 'Próximo marco:' : 'Next milestone:'} {pendingBlock.title}
                    </span>
                  {/if}
                </div>
              </div>
            {/each}
          </div>
        </section>
      </div>

    <!-- ABA 3: CONQUISTAS E CERTIFICADOS -->
    {:else}
      <div class="mt-9 space-y-12">
        <!-- Campos masterizados e certificados -->
        <section aria-label={$locale === 'pt' ? 'Campos masterizados e certificados' : 'Mastered fields and certificates'}>
          <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
            {$locale === 'pt' ? 'Certificados' : 'Certificates'} · {snap.masteredFields.length}/{snap.totalFieldsCount}
          </p>
          <h2 class="serif mt-1 text-3xl leading-tight">
            {$locale === 'pt' ? 'Campos masterizados' : 'Mastered fields'}
          </h2>

          {#if snap.masteredFields.length}
            <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {#each snap.masteredFields as mf (mf.field.id)}
                <div class="group overflow-hidden rounded-2xl border border-stone-200/90 bg-[#faf6ee] dark:border-stone-800 dark:bg-stone-900/40">
                  <div class="relative aspect-[16/9] overflow-hidden bg-stone-900">
                    <img src={mf.field.cover.src} alt="" loading="lazy" class="h-full w-full object-cover" />
                    <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
                    <span class="mono absolute right-3 top-3 rounded-full bg-stone-950/80 px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-stone-100">
                      ✓ {$locale === 'pt' ? 'Campo' : 'Field'} {mf.num}
                    </span>
                  </div>
                  <div class="flex items-center justify-between gap-3 p-4">
                    <a href={`/campo/${mf.field.id}`} class="serif min-w-0 truncate text-xl leading-tight hover:underline underline-offset-4">
                      {mf.title}
                    </a>
                    <a
                      href={`/certificado/${mf.field.id}`}
                      class="mono shrink-0 rounded-full border border-amber-500/50 px-3 py-1 text-[0.65625rem] font-semibold text-amber-800 hover:bg-amber-500/15 dark:text-amber-200"
                    >
                      🏆 {$locale === 'pt' ? 'Certificado' : 'Certificate'}
                    </a>
                  </div>
                </div>
              {/each}
            </div>
          {:else}
            <p class="mt-4 max-w-xl text-[0.90625rem] leading-relaxed text-stone-600 dark:text-stone-400">
              {$locale === 'pt'
                ? 'Feche todos os blocos de um campo para destravar seu primeiro certificado.'
                : 'Complete every block in a field to unlock your first certificate.'}
            </p>
          {/if}
        </section>

        <!-- Medalhas -->
        <section class="border-t border-stone-200/80 pt-10 dark:border-stone-800" aria-label={$locale === 'pt' ? 'Medalhas' : 'Badges'}>
          <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
            {$locale === 'pt' ? 'Medalhas' : 'Badges'} · {earnedBadges.length}/{BADGES.length}
          </p>
          <h2 class="serif mt-1 text-3xl leading-tight">
            {$locale === 'pt' ? 'Marcos conquistados' : 'Earned milestones'}
          </h2>

          {#if earnedBadges.length}
            <div class="mt-5 flex flex-wrap gap-2.5">
              {#each earnedBadges as b (b.id)}
                <span class="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-[#faf6ee] px-3.5 py-2 text-[0.8125rem] font-semibold dark:border-stone-700 dark:bg-stone-900">
                  <span aria-hidden="true">{b.emoji}</span>
                  <span>{b[$locale]}</span>
                </span>
              {/each}
            </div>
          {/if}

          {#if nextBadges.length}
            <p class="mono mt-7 text-[0.65625rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
              {$locale === 'pt' ? 'Próximos marcos' : 'Upcoming milestones'}
            </p>
            <div class="mt-3 flex flex-wrap gap-2">
              {#each nextBadges as b (b.id)}
                <span class="inline-flex items-center gap-1.5 rounded-full border border-dashed border-stone-300 px-3 py-1.5 text-[0.78125rem] text-stone-500 opacity-75 dark:border-stone-700 dark:text-stone-400">
                  <span aria-hidden="true">{b.emoji}</span>
                  <span>{b[$locale]}</span>
                </span>
              {/each}
            </div>
          {/if}
        </section>
      </div>
    {/if}
  {/if}
</div>
