<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress } from '$lib/progress';
  import {
    gamification,
    todayLocal,
    last7Dots,
    levelForXp,
    BADGES
  } from '$lib/gamification';
  import { review } from '$lib/review';
  import { projectProgress } from '$lib/projectProgress';
  import { getBlock, getOrderedBlocks, resourceCounts } from '$lib/curriculum';
  import { FIELDS, fieldLabel } from '$lib/fields';
  import { formatMinutes, paceDays, remainingMinutes } from '$lib/tempo';
  import { buildProgressSnapshot } from '$lib/progressView';
  import { computeGoalTracks } from '$lib/goalTracks';
  import ProgressBar from '$lib/components/ProgressBar.svelte';

  $: today = todayLocal();
  $: snap = buildProgressSnapshot($progress, $gamification, $review, $projectProgress, $locale, today);
  $: nextBlock = snap.nextId ? getBlock($locale, snap.nextId)?.block : undefined;
  $: nextField = snap.nextId ? FIELDS.find((f) => f.blockIds.includes(snap.nextId!)) : undefined;

  $: counts = resourceCounts($locale);
  $: quizCounts = Object.fromEntries(getOrderedBlocks($locale).map((e) => [e.block.id, e.block.nq]));
  $: allIds = getOrderedBlocks($locale).map((e) => e.block.id);
  $: remainingIds = allIds.filter((id) => {
    const n = counts[id] ?? 0;
    const best = $progress.quizBest[id] ?? 0;
    if (best < 100) return true;
    for (let i = 0; i < n; i++) if (!$progress.viewed[`${id}#${i}`]) return true;
    return false;
  });
  $: studyMinutesLeft = remainingMinutes(remainingIds, $locale, quizCounts);
  $: paceDays25 = paceDays(studyMinutesLeft, 25);
  $: paceDays60 = paceDays(studyMinutesLeft, 60);

  $: xpLevel = levelForXp($gamification.xp);
  $: dots7 = last7Dots($gamification.streak, $gamification.lastActiveDay, today);
  $: earnedSet = new Set($gamification.badges);
  $: earnedBadges = BADGES.filter((b) => earnedSet.has(b.id));
  $: nextBadges = BADGES.filter((b) => !earnedSet.has(b.id)).slice(0, 4);
  $: goalTracks = computeGoalTracks($progress, counts);
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Meu progresso · Know Your CS' : 'My progress · Know Your CS'}</title>
</svelte:head>

<div class="max-w-5xl mx-auto px-4 pb-20">
  {#if snap.doneCount === 0}
    <!-- Porta de entrada: a página pessoal só ganha vida depois do 1º bloco concluído. -->
    <section class="mx-auto max-w-xl py-20 text-center">
      <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">
        {$t('nav_progress')}
      </p>
      <h1 class="serif mt-2 text-3xl sm:text-4xl font-bold leading-tight">
        {$locale === 'pt'
          ? 'Seu painel abre depois do primeiro bloco.'
          : 'Your guide opens after your first block.'}
      </h1>
      <p class="mt-3 text-[15px] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? 'Conclua 1 bloco (materiais vistos + 100% no quiz) para acompanhar aqui tudo o que você dominou, suas lacunas abertas, revisões e o mapa vivo das 8 camadas.'
          : 'Complete 1 block (all resources seen + 100% on the quiz) to track everything you have mastered, your open gaps, reviews and the live 8-layer map here.'}
      </p>
      <div class="mt-7 flex flex-wrap justify-center gap-3">
        <a
          href="/bloco/por-que-computar"
          class="rounded-xl bg-stone-900 px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
        >
          {$t('start_circuit')}
        </a>
        <a
          href="/campos"
          class="rounded-xl border border-stone-300 px-5 py-3 text-sm font-semibold transition-colors hover:bg-stone-100/70 dark:border-stone-700 dark:hover:bg-white/5"
        >
          {$locale === 'pt' ? 'Ver a Jornada' : 'See the Journey'}
        </a>
      </div>
    </section>
  {:else}
    <!-- CABEÇALHO + RESUMO DE RITMO -->
    <header class="pt-8 sm:pt-10">
      <div class="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200 tabular-nums">
            {$t('nav_progress')} · {$locale === 'pt' ? 'Nível' : 'Level'} {xpLevel.level} ({xpLevel[$locale]})
          </p>
          <h1 class="serif mt-1.5 text-4xl sm:text-5xl font-bold leading-[1.04]">
            {$locale === 'pt' ? 'Seu mapa até aqui.' : 'Your map so far.'}
          </h1>
        </div>
        <div class="flex items-center gap-4">
          <div class="text-right">
            <p class="mono text-[11px] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
              {$locale === 'pt' ? 'Últimos 7 dias' : 'Last 7 days'}
            </p>
            <div class="mt-1.5 flex items-center justify-end gap-1.5" role="img" aria-label="{$locale === 'pt' ? 'Atividade nos últimos 7 dias' : 'Activity over the last 7 days'}">
              {#each dots7 as active, i (i)}
                <span
                  class="h-2.5 w-2.5 rounded-full transition-colors {active
                    ? 'bg-amber-500'
                    : 'bg-stone-200 dark:bg-stone-800'}"
                ></span>
              {/each}
            </div>
          </div>
        </div>
      </div>

      <!-- 4 NÚMEROS DE VERDADE (compactos, sem poluição) -->
      <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-4 dark:border-stone-800 dark:bg-stone-900/50">
          <p class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
            {$locale === 'pt' ? 'Blocos dominados' : 'Blocks mastered'}
          </p>
          <p class="serif mt-1 text-2xl sm:text-3xl font-bold tabular-nums">
            {snap.doneCount}<span class="text-base font-normal text-stone-500">/{snap.totalCount}</span>
          </p>
          <div class="mt-2"><ProgressBar value={snap.globalPct} /></div>
        </div>

        <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-4 dark:border-stone-800 dark:bg-stone-900/50">
          <p class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
            {$locale === 'pt' ? 'Campos fechados' : 'Fields closed'}
          </p>
          <p class="serif mt-1 text-2xl sm:text-3xl font-bold tabular-nums">
            {snap.doneFieldsCount}<span class="text-base font-normal text-stone-500">/{snap.totalFieldsCount}</span>
          </p>
          <p class="mono mt-2 text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
            {snap.globalPct}% {$locale === 'pt' ? 'do atlas' : 'of the atlas'}
          </p>
        </div>

        <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-4 dark:border-stone-800 dark:bg-stone-900/50">
          <p class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
            XP · {$t('streak_title')}
          </p>
          <p class="serif mt-1 text-2xl sm:text-3xl font-bold tabular-nums">
            {$gamification.xp}
          </p>
          <p class="mono mt-2 text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
            {$gamification.streak > 0
              ? `🔥 ${$gamification.streak} ${$locale === 'pt' ? ($gamification.streak === 1 ? 'dia' : 'dias') : ($gamification.streak === 1 ? 'day' : 'days')}`
              : xpLevel.nextAt
                ? `${xpLevel.nextAt - $gamification.xp} XP → Nv ${xpLevel.level + 1}`
                : 'Nv max'}
          </p>
        </div>

        <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-4 dark:border-stone-800 dark:bg-stone-900/50">
          <p class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
            {$locale === 'pt' ? 'Falta pela frente' : 'Ahead of you'}
          </p>
          {#if remainingIds.length === 0}
            <p class="serif mt-1 text-2xl font-bold">100%</p>
            <p class="mono mt-2 text-[11px] text-amber-700 dark:text-amber-200">
              {$locale === 'pt' ? 'Atlas fechado ✓' : 'Atlas complete ✓'}
            </p>
          {:else}
            <p class="serif mt-1 text-2xl sm:text-3xl font-bold tabular-nums">
              ≈ {formatMinutes(studyMinutesLeft)}
            </p>
            <p class="mono mt-2 text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
              25m/d → ~{paceDays25}d · 1h/d → ~{paceDays60}d
            </p>
          {/if}
        </div>
      </div>

      <!-- AÇÃO IMEDIATA: PRÓXIMO PASSO + REVISÃO DE HOJE -->
      <div class="mt-4 grid gap-3 {snap.dueReviewIds.length ? 'md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]' : ''}">
        {#if snap.nextId && nextBlock}
          <div class="rounded-2xl border border-amber-500/45 bg-amber-500/[0.06] px-5 py-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            <div class="min-w-0 flex-1">
              <p class="mono text-[10px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                {$locale === 'pt' ? 'Próximo passo' : 'Next step'}
              </p>
              <p class="serif mt-1 text-xl font-bold leading-snug">{nextBlock.title}</p>
              {#if nextField}
                <p class="mt-0.5 text-[12.5px] text-stone-600 dark:text-stone-400">{nextField[$locale].name}</p>
              {/if}
            </div>
            <a
              href={`/bloco/${snap.nextId}`}
              class="shrink-0 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
            >
              {$t('continue_cta')} →
            </a>
          </div>
        {:else}
          <div class="rounded-2xl border-2 border-stone-900 px-5 py-4 flex flex-wrap items-center justify-between gap-4 dark:border-stone-100">
            <div>
              <p class="font-bold">✓ {$locale === 'pt' ? 'Jornada inteira concluída.' : 'Whole journey complete.'}</p>
              <p class="mt-0.5 text-[13px] text-stone-600 dark:text-stone-400">
                {$locale === 'pt' ? 'Emita seu certificado ou revise qualquer campo.' : 'Issue your certificate or revisit any field.'}
              </p>
            </div>
            <a
              href="/certificado"
              class="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
            >
              🏆 {$locale === 'pt' ? 'Certificado' : 'Certificate'}
            </a>
          </div>
        {/if}

        {#if snap.dueReviewIds.length}
          <div class="rounded-2xl border border-stone-300 bg-[#faf6ee] px-5 py-4 flex flex-wrap items-center gap-x-4 gap-y-3 dark:border-stone-700 dark:bg-stone-900/60">
            <div class="min-w-0 flex-1">
              <p class="mono text-[10px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                {$t('review_kicker')}
              </p>
              <p class="mt-1 text-[15px] font-bold leading-snug tabular-nums">
                {snap.dueReviewIds.length}
                {$locale === 'pt'
                  ? (snap.dueReviewIds.length === 1 ? 'bloco vencido' : 'blocos vencidos')
                  : (snap.dueReviewIds.length === 1 ? 'block due' : 'blocks due')}
              </p>
              <p class="mt-0.5 text-[12px] text-stone-600 dark:text-stone-400">
                {$locale === 'pt' ? '3 questões rápidas para fixar memória.' : '3 quick questions to keep memory sharp.'}
              </p>
            </div>
            <a
              href="/revisao"
              class="shrink-0 rounded-xl border border-stone-900 px-4 py-2 text-sm font-semibold transition-colors hover:bg-stone-900 hover:text-white dark:border-stone-100 dark:hover:bg-stone-100 dark:hover:text-stone-900"
            >
              {$locale === 'pt' ? 'Revisar' : 'Review'} →
            </a>
          </div>
        {/if}
      </div>
    </header>

    <!-- VISUALIZAÇÃO DO CONHECIMENTO: PILHA DE 8 CAMADAS + MAPA DOS 32 CAMPOS -->
    <section class="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]" aria-label={$locale === 'pt' ? 'Mapa do conhecimento' : 'Knowledge map'}>
      <!-- 1. Pilha arquitetural (0 Silício → 7 IA/Fronteira, exibida do topo ao chão como corte de prédio!) -->
      <div class="rounded-3xl border border-stone-200 bg-[#faf6ee] p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900/40">
        <p class="mono text-[10.5px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
          {$locale === 'pt' ? 'Corte vertical · 8 camadas' : 'Vertical stack · 8 layers'}
        </p>
        <h2 class="serif mt-1 text-2xl font-bold">
          {$locale === 'pt' ? 'Do silício à IA' : 'From silicon to AI'}
        </h2>
        <p class="mt-1 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
          {$locale === 'pt'
            ? 'Cada andar que você fecha mostra quanto da máquina você já entende por dentro.'
            : 'Each floor you fill shows how much of the machine you already understand from the inside.'}
        </p>
        <ol class="mt-5 space-y-3">
          {#each [...snap.layers].reverse() as layer (layer.layer)}
            <li>
              <div class="flex items-baseline justify-between gap-2 text-[13px]">
                <span class="font-semibold">
                  <span class="mono mr-1.5 text-[11px] text-amber-700 dark:text-amber-200 tabular-nums">L{layer.layer}</span>
                  {layer.name}
                </span>
                <span class="mono shrink-0 text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
                  {layer.done}/{layer.total} · {layer.pct}%
                </span>
              </div>
              <div class="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                <div
                  class="h-full rounded-full transition-all duration-300 {layer.pct === 100
                    ? 'bg-stone-900 dark:bg-stone-100'
                    : layer.pct > 0
                      ? 'bg-amber-500'
                      : 'bg-transparent'}"
                  style="width: {layer.pct}%"
                ></div>
              </div>
            </li>
          {/each}
        </ol>
      </div>

      <!-- 2. Mapa vivo dos 32 campos por Parte (0–6) -->
      <div class="rounded-3xl border border-stone-200 bg-[#faf6ee] p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900/40">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p class="mono text-[10.5px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
              {$locale === 'pt' ? 'Território do atlas' : 'Atlas territory'}
            </p>
            <h2 class="serif mt-1 text-2xl font-bold">
              {$locale === 'pt' ? '32 campos em 7 Partes' : '32 fields across 7 Parts'}
            </h2>
          </div>
          <a href="/campos" class="text-[12.5px] font-semibold underline underline-offset-4 text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white">
            {$locale === 'pt' ? 'Abrir Jornada →' : 'Open Journey →'}
          </a>
        </div>

        <div class="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-stone-500 dark:text-stone-400">
          <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-stone-900 dark:bg-stone-100"></span>{$locale === 'pt' ? 'Masterizado' : 'Mastered'}</span>
          <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-amber-500"></span>{$locale === 'pt' ? 'Em andamento' : 'In progress'}</span>
          <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm border border-stone-400 dark:border-stone-500"></span>{$locale === 'pt' ? 'Aberto' : 'Open'}</span>
          <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm border border-dashed border-stone-300 dark:border-stone-700"></span>{$locale === 'pt' ? 'Travado' : 'Locked'}</span>
        </div>

        <div class="mt-5 space-y-4">
          {#each snap.parts as part (part.part)}
            <div>
              <div class="flex items-baseline justify-between gap-2">
                <p class="text-[13px] font-semibold">
                  <span class="mono mr-1.5 text-[11px] text-amber-700 dark:text-amber-200 tabular-nums">P{part.part}</span>
                  {part.name}
                </p>
                <span class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
                  {part.doneBlocks}/{part.totalBlocks}
                </span>
              </div>
              <div class="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {#each part.fields as cell (cell.field.id)}
                  {#if cell.status === 'locked'}
                    <div
                      class="rounded-xl border border-dashed border-stone-300/90 px-2.5 py-2 opacity-55 dark:border-stone-700/80"
                      title={`${cell.num} · ${cell.title} (🔒)`}
                    >
                      <p class="mono text-[10px] tabular-nums text-stone-500 dark:text-stone-400">
                        C{cell.num} · 🔒
                      </p>
                      <p class="mt-0.5 truncate text-[12px] font-medium">{cell.title}</p>
                    </div>
                  {:else}
                    <a
                      href={`/campo/${cell.field.id}`}
                      class="block rounded-xl border px-2.5 py-2 transition-colors {cell.status === 'done'
                        ? 'border-stone-900 bg-stone-900 text-stone-50 hover:opacity-90 dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
                        : cell.status === 'active'
                          ? 'border-amber-500/60 bg-amber-500/[0.1] hover:bg-amber-500/[0.16]'
                          : 'border-stone-300 bg-white/70 hover:border-stone-500 dark:border-stone-700 dark:bg-stone-950/60 dark:hover:border-stone-500'}"
                      title={`${cell.num} · ${cell.title} (${cell.done}/${cell.total})`}
                    >
                      <div class="flex items-center justify-between gap-1">
                        <span class="mono text-[10px] tabular-nums {cell.status === 'done' ? 'opacity-75' : 'text-stone-500 dark:text-stone-400'}">
                          C{cell.num}{cell.onDemand ? ' · ∞' : ''}
                        </span>
                        <span class="mono text-[10px] font-bold tabular-nums">
                          {cell.status === 'done' ? '✓' : `${cell.done}/${cell.total}`}
                        </span>
                      </div>
                      <p class="mt-0.5 truncate text-[12px] font-semibold">{cell.title}</p>
                    </a>
                  {/if}
                {/each}
              </div>
            </div>
          {/each}
        </div>
      </div>
    </section>

    <!-- RADAR DE LACUNAS: ONDE FECHAR BURACOS -->
    <section class="mt-14" aria-label={$locale === 'pt' ? 'Radar de lacunas' : 'Gap radar'}>
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">
            {$locale === 'pt' ? 'Radar de lacunas' : 'Gap radar'}
          </p>
          <h2 class="serif mt-1 text-2xl sm:text-3xl font-bold">
            {$locale === 'pt' ? 'O que está aberto no seu caminho' : 'What is still open on your path'}
          </h2>
        </div>
        <span class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
          {snap.totalGapCount} {$locale === 'pt' ? (snap.totalGapCount === 1 ? 'item' : 'itens') : (snap.totalGapCount === 1 ? 'item' : 'items')}
        </span>
      </div>

      {#if snap.totalGapCount === 0}
        <div class="mt-4 rounded-2xl border border-stone-200 bg-[#faf6ee] px-5 py-6 text-[14px] text-stone-600 dark:border-stone-800 dark:bg-stone-900/40 dark:text-stone-400">
          ✓ {$locale === 'pt'
            ? 'Nenhuma lacuna aberta agora: sem blocos pela metade, sem revisões vencidas e sem matemática pendente. Só seguir para o próximo passo.'
            : 'No open gaps right now: no half-finished blocks, no overdue reviews and no pending math. Just move to the next step.'}
        </div>
      {:else}
        <div class="mt-5 grid items-start gap-4 md:grid-cols-2">
          <!-- 1. Blocos começados sem fechar -->
          {#if snap.inProgressGaps.length}
            <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-5 dark:border-stone-800 dark:bg-stone-900/40">
              <p class="mono text-[10.5px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                {$locale === 'pt' ? 'Começados e ainda abertos' : 'Started, not yet closed'} · {snap.inProgressGaps.length}
              </p>
              <ul class="mt-3 divide-y divide-stone-200 dark:divide-stone-800">
                {#each snap.inProgressGaps.slice(0, 6) as gap (gap.blockId)}
                  <li class="py-2.5 first:pt-0 last:pb-0">
                    <a href={`/bloco/${gap.blockId}`} class="group flex items-center justify-between gap-3">
                      <span class="min-w-0">
                        <span class="block truncate text-[14px] font-semibold group-hover:underline underline-offset-4">{gap.title}</span>
                        <span class="mono block text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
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

          <!-- 2. Matemática sob demanda pendente -->
          {#if snap.mathGaps.length}
            <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-5 dark:border-stone-800 dark:bg-stone-900/40">
              <p class="mono text-[10.5px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                {$locale === 'pt' ? 'Matemática chamada (aberta sob demanda)' : 'Math called (open on demand)'} · {snap.mathGaps.length}
              </p>
              <p class="mt-1 text-[12.5px] leading-snug text-stone-600 dark:text-stone-400">
                {$locale === 'pt'
                  ? 'Blocos de Matemática cobrados por temas que você já alcançou. Todos estão abertos agora.'
                  : 'Math blocks used by topics you already reached. All of them are open right now.'}
              </p>
              <ul class="mt-3 divide-y divide-stone-200 dark:divide-stone-800">
                {#each snap.mathGaps.slice(0, 6) as mg (mg.mathId)}
                  <li class="py-2.5 first:pt-0 last:pb-0">
                    <a href={`/bloco/${mg.mathId}`} class="group flex items-center justify-between gap-3">
                      <span class="min-w-0">
                        <span class="block truncate text-[14px] font-semibold group-hover:underline underline-offset-4">{mg.mathTitle}</span>
                        <span class="block truncate text-[11.5px] text-stone-500 dark:text-stone-400">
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

          <!-- 3. Caixas-pretas ainda fechadas (livro-razão) -->
          {#if snap.blackBoxGaps.length}
            <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-5 dark:border-stone-800 dark:bg-stone-900/40">
              <p class="mono text-[10.5px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                {$locale === 'pt' ? 'Caixas-pretas abertas no seu caminho' : 'Black boxes still open'} · {snap.blackBoxGaps.length}
              </p>
              <p class="mt-1 text-[12.5px] leading-snug text-stone-600 dark:text-stone-400">
                {$locale === 'pt'
                  ? 'Conceitos que você já usou de passagem e que o atlas vai abrir por dentro nos próximos campos.'
                  : 'Concepts you already used in passing that the atlas will open from the inside in upcoming fields.'}
              </p>
              <ul class="mt-3 divide-y divide-stone-200 dark:divide-stone-800">
                {#each snap.blackBoxGaps.slice(0, 6) as bb (bb.box.id)}
                  <li class="py-2.5 first:pt-0 last:pb-0">
                    <p class="text-[13.5px] font-semibold leading-snug">{bb.box.term[$locale]}</p>
                    <p class="mt-0.5 text-[11.5px] text-stone-500 dark:text-stone-400">
                      {$locale === 'pt' ? 'Abre por dentro em' : 'Opens inside at'}
                      <span class="font-medium text-stone-700 dark:text-stone-300">{bb.paidTitle}</span>
                      {#if bb.paidFieldLabel} · {bb.paidFieldLabel}{/if}
                    </p>
                  </li>
                {/each}
              </ul>
            </div>
          {/if}

          <!-- 4. Projetos práticos pendentes -->
          {#if snap.projectGaps.length}
            <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-5 dark:border-stone-800 dark:bg-stone-900/40">
              <p class="mono text-[10.5px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                {$locale === 'pt' ? 'Projetos de campos concluídos' : 'Projects in completed fields'} · {snap.projectGaps.length}
              </p>
              <ul class="mt-3 divide-y divide-stone-200 dark:divide-stone-800">
                {#each snap.projectGaps.slice(0, 6) as pg (pg.fieldId)}
                  <li class="py-2.5 first:pt-0 last:pb-0">
                    <a href={`/bloco/${pg.lastBlockId}#projetos`} class="group flex items-center justify-between gap-3">
                      <span class="min-w-0">
                        <span class="block truncate text-[14px] font-semibold group-hover:underline underline-offset-4">{pg.fieldTitle}</span>
                        <span class="mono block text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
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

    <!-- TRILHAS POR OBJETIVO (lentes sobre o mapa, sem quebrar o cadeado sequencial) -->
    <section class="mt-14" aria-label={$locale === 'pt' ? 'Trilhas por objetivo' : 'Goal tracks'}>
      <p class="mono text-[10.5px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
        {$locale === 'pt' ? 'Lentes do atlas' : 'Atlas lenses'}
      </p>
      <h2 class="serif mt-1 text-2xl sm:text-3xl font-bold">
        {$locale === 'pt' ? 'Trilhas por objetivo' : 'Tracks by goal'}
      </h2>
      <p class="mt-1 text-[13.5px] text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? 'Recortes do mapa para acompanhar sua evolução por foco de carreira, seguindo a ordem sequencial da Jornada.'
          : 'Subsets of the map to track your progress by career focus while following the sequential order of the Journey.'}
      </p>
      <div class="mt-5 grid gap-3 sm:grid-cols-2">
        {#each goalTracks as item (item.track.id)}
          {@const openBlock = item.nextOpenId ? getBlock($locale, item.nextOpenId)?.block : undefined}
          {@const pendingBlock = item.nextPendingId ? getBlock($locale, item.nextPendingId)?.block : undefined}
          <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-4 dark:border-stone-800 dark:bg-stone-900/40">
            <div class="flex items-baseline justify-between gap-2">
              <h3 class="font-bold text-[15px]">{item.track[$locale].name}</h3>
              <span class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
                {item.done}/{item.total} · {item.pct}%
              </span>
            </div>
            <p class="mt-1 text-[12.5px] leading-snug text-stone-600 dark:text-stone-400">
              {item.track[$locale].tagline}
            </p>
            <div class="mt-2.5"><ProgressBar value={item.pct} /></div>
            <div class="mt-3 text-[12px]">
              {#if item.done === item.total}
                <span class="mono text-[11px] font-semibold text-amber-700 dark:text-amber-200">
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
                <span class="mono text-[11px] text-stone-500 dark:text-stone-400">
                  🔒 {$locale === 'pt' ? 'Próximo marco:' : 'Next milestone:'} {pendingBlock.title}
                </span>
              {/if}
            </div>
          </div>
        {/each}
      </div>
    </section>

    <!-- CONQUISTADO: CAMPOS MASTERIZADOS, RECENTES E MEDALHAS -->
    <section class="mt-14 grid gap-6 md:grid-cols-2" aria-label={$locale === 'pt' ? 'Conquistas e histórico' : 'Achievements and history'}>
      <!-- Campos masterizados & certificados -->
      <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-5 dark:border-stone-800 dark:bg-stone-900/40">
        <p class="mono text-[10.5px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
          {$locale === 'pt' ? 'Masterizados' : 'Mastered'} · {snap.masteredFields.length}
        </p>
        {#if snap.masteredFields.length}
          <ul class="mt-3 divide-y divide-stone-200 dark:divide-stone-800">
            {#each snap.masteredFields as mf (mf.field.id)}
              <li class="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                <a href={`/campo/${mf.field.id}`} class="min-w-0 truncate text-[14px] font-semibold hover:underline underline-offset-4">
                  ✓ {$locale === 'pt' ? 'Campo' : 'Field'} {mf.num} — {mf.title}
                </a>
                <a
                  href={`/certificado/${mf.field.id}`}
                  class="mono shrink-0 rounded-full border border-amber-500/50 px-2.5 py-1 text-[10.5px] font-semibold text-amber-800 hover:bg-amber-500/10 dark:text-amber-200"
                >
                  🏆 {$locale === 'pt' ? 'Certificado' : 'Certificate'}
                </a>
              </li>
            {/each}
          </ul>
        {:else}
          <p class="mt-2.5 text-[13.5px] leading-relaxed text-stone-600 dark:text-stone-400">
            {$locale === 'pt'
              ? 'Feche todos os blocos de um campo para destravar seu primeiro certificado.'
              : 'Close every block in a field to unlock your first certificate.'}
          </p>
        {/if}

        {#if snap.recentDone.length}
          <div class="mt-6 border-t border-stone-200 pt-4 dark:border-stone-800">
            <p class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
              {$locale === 'pt' ? 'Últimos blocos concluídos' : 'Recently completed blocks'}
            </p>
            <ul class="mt-2 space-y-1.5">
              {#each snap.recentDone.slice(0, 5) as item (item.blockId)}
                <li class="flex items-baseline justify-between gap-2 text-[13px]">
                  <a href={`/bloco/${item.blockId}`} class="truncate font-medium hover:underline underline-offset-4">
                    ✓ {item.title}
                  </a>
                  <span class="mono shrink-0 text-[10.5px] tabular-nums text-stone-500 dark:text-stone-400">{item.date}</span>
                </li>
              {/each}
            </ul>
          </div>
        {/if}
      </div>

      <!-- Conquistas (badges) -->
      <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-5 dark:border-stone-800 dark:bg-stone-900/40">
        <p class="mono text-[10.5px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
          {$locale === 'pt' ? 'Conquistas' : 'Achievements'} · {earnedBadges.length}/{BADGES.length}
        </p>
        {#if earnedBadges.length}
          <div class="mt-3 flex flex-wrap gap-2">
            {#each earnedBadges as b (b.id)}
              <span class="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white/80 px-3 py-1.5 text-[12.5px] font-semibold dark:border-stone-700 dark:bg-stone-950/60">
                <span aria-hidden="true">{b.emoji}</span> {b[$locale]}
              </span>
            {/each}
          </div>
        {/if}
        {#if nextBadges.length}
          <p class="mono mt-5 text-[10px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
            {$locale === 'pt' ? 'Próximos marcos' : 'Upcoming milestones'}
          </p>
          <div class="mt-2 flex flex-wrap gap-2">
            {#each nextBadges as b (b.id)}
              <span class="inline-flex items-center gap-1.5 rounded-full border border-dashed border-stone-300 px-3 py-1 text-[12px] text-stone-500 opacity-75 dark:border-stone-700 dark:text-stone-400">
                <span aria-hidden="true">{b.emoji}</span> {b[$locale]}
              </span>
            {/each}
          </div>
        {/if}
      </div>
    </section>
  {/if}
</div>
