<script lang="ts">
  import { onMount } from 'svelte';
  import { get } from 'svelte/store';
  import { goto } from '$app/navigation';
  import { locale } from '$lib/i18n';
  import {
    review,
    dueBlocks,
    pickReviewQuestions,
    gradeReview,
    previewNextIntervals,
    type ReviewPick
  } from '$lib/review';
  import { gamification, applyActivity, todayLocal } from '$lib/gamification';
  import { loadTopic, payloadFor, getBlock } from '$lib/curriculum';
  import { FIELDS } from '$lib/fields';
  import type { QuizQuestion } from '$lib/types';
  import QuizPlayer, { type QuestionContext } from '$lib/components/QuizPlayer.svelte';

  let mounted = false;
  let loading = false;
  let loadKey = '';
  let nonce = 0;
  let batchSize: 3 | 5 | 10 = 3;
  let picks: ReviewPick[] = [];
  let contexts: (QuestionContext | null)[] = [];
  let totalDueAtLoad = 0;
  let graded: { right: number; total: number; remaining: number } | null = null;
  let passedPicks: { blockId: string; title: string; questionId: string }[] = [];
  let guessedBlocks: Record<string, boolean> = {};
  let reviewBeforeGrade: Record<string, import('$lib/review').ReviewEntry> = {};

  async function loadPicks() {
    if (!mounted) return;
    const loc = $locale;
    const key = `${loc}:${nonce}:${batchSize}`;
    loadKey = key;
    const today = todayLocal();
    const currentReview = get(review);
    const allDue = dueBlocks(currentReview, today);
    totalDueAtLoad = allDue.length;
    const due = allDue.slice(0, Math.max(batchSize * 2, 12));
    if (!due.length) {
      picks = [];
      contexts = [];
      loading = false;
      return;
    }
    loading = true;
    const quizzes: Record<string, QuizQuestion[]> = {};
    await Promise.all(
      due.map(async (bid) => {
        try {
          const bundle = await loadTopic(bid);
          const payload = payloadFor(bundle, loc);
          quizzes[bid] = payload?.quiz ?? [];
        } catch {
          quizzes[bid] = [];
        }
      })
    );
    if (loadKey !== key) return;
    picks = pickReviewQuestions(quizzes, due, `${today}:${loc}:${nonce}:${batchSize}`, {
      max: batchSize,
      reviewState: currentReview
    });
    contexts = picks.map((p) => {
      const entry = getBlock(loc, p.blockId);
      const field = FIELDS.find((f) => f.blockIds.includes(p.blockId));
      const iv = previewNextIntervals(currentReview, p.blockId);
      const intervalHint = iv.willGraduate
        ? loc === 'pt'
          ? `Acertou → consolida (sai da fila) · Errou → +${iv.failDays}d`
          : `Right → graduates (leaves queue) · Wrong → +${iv.failDays}d`
        : loc === 'pt'
          ? `Acertou → +${iv.okDays}d · Errou → +${iv.failDays}d`
          : `Right → +${iv.okDays}d · Wrong → +${iv.failDays}d`;
      return {
        blockId: p.blockId,
        title: entry?.block.title ?? p.blockId,
        fieldName: field ? field[loc].name : undefined,
        intervalHint
      };
    });
    loading = false;
  }

  onMount(() => {
    mounted = true;
  });

  $: if (mounted && `${$locale}:${nonce}:${batchSize}` !== loadKey) {
    void loadPicks();
  }

  function setBatch(size: 3 | 5 | 10) {
    if (batchSize === size) return;
    graded = null;
    batchSize = size;
  }

  function onFinish(e: CustomEvent<{ results: boolean[] }>) {
    const today = todayLocal();
    const outcomes = picks.map((pick, i) => ({
      blockId: pick.blockId,
      title: contexts[i]?.title ?? pick.blockId,
      questionId: pick.question.id,
      ok: e.detail.results[i] ?? false
    }));
    const right = outcomes.filter((o) => o.ok).length;
    reviewBeforeGrade = structuredClone(get(review));
    passedPicks = outcomes
      .filter((o) => o.ok)
      .map(({ blockId, title, questionId }) => ({ blockId, title, questionId }));
    guessedBlocks = {};
    review.update((r) =>
      outcomes.reduce((acc, o) => gradeReview(acc, o.blockId, o.ok, today, { questionId: o.questionId }), r)
    );
    if (right > 0) {
      gamification.update((g) => {
        let next = g;
        for (let i = 0; i < right; i++) next = applyActivity(next, { type: 'review-ok' }, today);
        return next;
      });
    }
    const remaining = dueBlocks(get(review), today).length;
    graded = { right, total: picks.length, remaining };
  }

  function toggleGuessed(blockId: string, questionId: string) {
    const today = todayLocal();
    const nextVal = !guessedBlocks[blockId];
    guessedBlocks = { ...guessedBlocks, [blockId]: nextVal };
    const baseEntry = reviewBeforeGrade[blockId];
    review.update((r) => {
      const restored = baseEntry ? { ...r, [blockId]: baseEntry } : r;
      return gradeReview(restored, blockId, true, today, { guessed: nextVal, questionId });
    });
  }

  function nextBatch() {
    graded = null;
    passedPicks = [];
    guessedBlocks = {};
    nonce += 1;
  }

  function backHome() {
    goto('/');
  }
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Revisão de hoje' : 'Today’s review'} · Know Your CS</title>
  <meta name="robots" content="noindex" />
  <meta
    name="description"
    content={$locale === 'pt'
      ? 'Revisão espaçada dos blocos concluídos no Know Your CS, priorizando questões que você errou antes.'
      : 'Spaced review of completed blocks in Know Your CS, prioritizing questions you missed before.'}
  />
</svelte:head>

<div class="max-w-6xl mx-auto px-4 pb-10 pt-5 sm:pt-7">
  <header class="mb-4">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
      {$locale === 'pt' ? 'Revisão espaçada' : 'Spaced review'}
      {#if picks.length}
        · {picks.length} {$locale === 'pt' ? (picks.length === 1 ? 'questão' : 'questões') : (picks.length === 1 ? 'question' : 'questions')}
        {#if totalDueAtLoad > picks.length}
          · {$locale === 'pt' ? `rodada leve (${totalDueAtLoad - picks.length} na fila)` : `light round (${totalDueAtLoad - picks.length} queued)`}
        {/if}
      {/if}
    </p>
    <h1 class="serif mt-1 text-2xl sm:text-3xl font-bold leading-tight">
      {$locale === 'pt' ? 'Revisão de hoje' : 'Today’s review'}
    </h1>
    <div class="mt-2 flex flex-wrap items-center justify-between gap-3">
      <p class="max-w-xl text-[0.8125rem] leading-snug text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? 'Prioriza questões que você errou antes; avançar nos pré-requisitos alivia a fila automaticamente.'
          : 'Prioritizes questions you missed before; advancing through prerequisites automatically eases the queue.'}
      </p>
      <div class="inline-flex items-center gap-1 rounded-lg border border-stone-300 p-0.5 dark:border-stone-700" role="group" aria-label={$locale === 'pt' ? 'Tamanho do lote' : 'Batch size'}>
        {#each ([3, 5, 10] as const) as sz}
          <button
            type="button"
            on:click={() => setBatch(sz)}
            aria-pressed={batchSize === sz}
            class="mono rounded-md px-2 py-1 text-[0.6875rem] font-bold tabular-nums transition-colors {batchSize === sz
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
              : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'}"
          >{sz}</button>
        {/each}
      </div>
    </div>
  </header>

  {#if !mounted || loading}
    <p class="mt-6 text-[0.875rem] text-stone-500 dark:text-stone-400" aria-live="polite">
      {$locale === 'pt' ? 'Buscando as revisões de hoje…' : 'Loading today’s reviews…'}
    </p>
  {:else if !picks.length}
    <div class="rounded-2xl border border-stone-200 px-5 py-7 text-center dark:border-stone-800">
      <p class="font-bold">{$locale === 'pt' ? 'Nada vencido hoje.' : 'Nothing due today.'}</p>
      <p class="mx-auto mt-1 max-w-md text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? 'Blocos concluídos entram na revisão (5 dias de 1ª, 2 dias após erro) e consolidam após 4 revisões limpas. Siga a Jornada!'
          : 'Completed blocks enter review (5 days on first try, 2 days after an error) and graduate after 4 clean reviews. Keep going!'}
      </p>
      <div class="mt-4 flex flex-wrap justify-center gap-2">
        <a
          href="/campos"
          class="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
        >
          {$locale === 'pt' ? 'Ir para a Jornada' : 'Go to the Journey'} →
        </a>
        <button
          type="button"
          on:click={backHome}
          class="rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-white/5"
        >
          ← {$locale === 'pt' ? 'Início' : 'Home'}
        </button>
      </div>
    </div>
  {:else}
    {#if graded}
      <p class="mb-2 text-[0.78125rem] text-stone-600 dark:text-stone-400" role="status">
        {graded.right}/{graded.total} {$locale === 'pt' ? 'certas · próximo intervalo atualizado' : 'right · next interval updated'}
        {#if graded.remaining > 0}
          · {$locale === 'pt' ? `${graded.remaining} ainda na fila` : `${graded.remaining} still queued`}
        {/if}
      </p>
      {#if passedPicks.length}
        <div class="mb-3 rounded-xl border border-stone-200 bg-stone-50/80 px-3.5 py-2.5 dark:border-stone-800 dark:bg-stone-900/40">
          <p class="text-[0.75rem] font-medium text-stone-700 dark:text-stone-300">
            {$locale === 'pt'
              ? 'Acertou alguma no chute ou na dúvida? Marque abaixo para revisar de novo em +2 dias:'
              : 'Guessed or felt unsure on any correct answer? Mark below to review again in +2 days:'}
          </p>
          <div class="mt-2 flex flex-wrap gap-1.5">
            {#each passedPicks as pp (pp.blockId)}
              <button
                type="button"
                on:click={() => toggleGuessed(pp.blockId, pp.questionId)}
                aria-pressed={!!guessedBlocks[pp.blockId]}
                class="rounded-full border px-2.5 py-1 text-[0.71875rem] font-medium transition-colors {guessedBlocks[pp.blockId]
                  ? 'border-amber-600 bg-amber-500/15 text-amber-900 dark:border-amber-400 dark:text-amber-200'
                  : 'border-stone-300 text-stone-600 hover:border-stone-500 dark:border-stone-700 dark:text-stone-300'}"
              >
                {guessedBlocks[pp.blockId]
                  ? ($locale === 'pt' ? `↺ ${pp.title} (+2d)` : `↺ ${pp.title} (+2d)`)
                  : ($locale === 'pt' ? `✓ ${pp.title} · firme` : `✓ ${pp.title} · solid`)}
              </button>
            {/each}
          </div>
        </div>
      {/if}
    {/if}
    <div class="overflow-hidden rounded-3xl border border-stone-200 bg-stone-50/50 dark:border-stone-800 dark:bg-stone-950/60">
      {#key `${loadKey}:${picks.map((p) => p.blockId).join(',')}`}
        <QuizPlayer
          questions={picks.map((p) => p.question)}
          {contexts}
          seedPrefix={`${todayLocal()}:${nonce}:${batchSize}`}
          kicker={$locale === 'pt' ? 'Revisão de hoje' : 'Today’s review'}
          resultBackLabel={$locale === 'pt' ? 'Voltar ao início' : 'Back home'}
          reviewMode={true}
          reviewLabel={$locale === 'pt' ? 'Voltar ao início' : 'Back home'}
          on:finish={onFinish}
          on:review={backHome}
        >
          <div slot="actions" class="mt-3 flex flex-wrap justify-center gap-2">
            {#if graded && graded.remaining > 0}
              <button
                type="button"
                on:click={nextBatch}
                class="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
              >
                {$locale === 'pt'
                  ? `Fazer mais ${Math.min(batchSize, graded.remaining)} questões`
                  : `Do ${Math.min(batchSize, graded.remaining)} more questions`} →
              </button>
            {/if}
            <a
              href="/progresso"
              class="rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-white/5"
            >
              {$locale === 'pt' ? 'Ver meu progresso' : 'View my progress'}
            </a>
          </div>
        </QuizPlayer>
      {/key}
    </div>
  {/if}
</div>
