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
  let picks: ReviewPick[] = [];
  let contexts: (QuestionContext | null)[] = [];
  let totalDueAtLoad = 0;
  let graded: { right: number; total: number; remaining: number } | null = null;

  async function loadPicks() {
    if (!mounted) return;
    const loc = $locale;
    const key = `${loc}:${nonce}`;
    loadKey = key;
    const today = todayLocal();
    const currentReview = get(review);
    const allDue = dueBlocks(currentReview, today);
    totalDueAtLoad = allDue.length;
    const due = allDue.slice(0, 6);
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
    picks = pickReviewQuestions(quizzes, due, `${today}:${loc}:${nonce}`);
    contexts = picks.map((p) => {
      const entry = getBlock(loc, p.blockId);
      const field = FIELDS.find((f) => f.blockIds.includes(p.blockId));
      const iv = previewNextIntervals(currentReview, p.blockId);
      const intervalHint =
        loc === 'pt'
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

  $: if (mounted && `${$locale}:${nonce}` !== loadKey) {
    void loadPicks();
  }

  function onFinish(e: CustomEvent<{ results: boolean[] }>) {
    const today = todayLocal();
    const outcomes = picks.map((pick, i) => ({ blockId: pick.blockId, ok: e.detail.results[i] ?? false }));
    const right = outcomes.filter((o) => o.ok).length;
    review.update((r) => outcomes.reduce((acc, o) => gradeReview(acc, o.blockId, o.ok, today), r));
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

  function nextBatch() {
    graded = null;
    nonce += 1;
  }

  function backHome() {
    goto('/');
  }
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Revisão de hoje' : 'Today’s review'} · Know Your CS</title>
</svelte:head>

<div class="max-w-3xl mx-auto px-4 pb-10 pt-5 sm:pt-7">
  <header class="mb-4">
    <p class="mono text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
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
    <p class="mt-1 max-w-xl text-[13px] leading-snug text-stone-600 dark:text-stone-400">
      {$locale === 'pt'
        ? 'Lote curto de até três questões para manter o que você já dominou vivo na memória, sem peso de fila acumulada.'
        : 'A light round of up to three questions to keep mastered blocks fresh, without the stress of a due backlog.'}
    </p>
  </header>

  {#if !mounted || loading}
    <p class="mt-6 text-[14px] text-stone-500 dark:text-stone-400" aria-live="polite">
      {$locale === 'pt' ? 'Buscando as revisões de hoje…' : 'Loading today’s reviews…'}
    </p>
  {:else if !picks.length}
    <div class="rounded-2xl border border-stone-200 px-5 py-7 text-center dark:border-stone-800">
      <p class="font-bold">{$locale === 'pt' ? 'Nada vencido hoje.' : 'Nothing due today.'}</p>
      <p class="mx-auto mt-1 max-w-md text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? 'Blocos concluídos entram na revisão 3 dias depois. Volte aqui quando houver algo vencido ou siga a Jornada.'
          : 'Completed blocks enter review 3 days later. Come back when something is due or keep moving on the Journey.'}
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
      <p class="mb-2 text-[12.5px] text-stone-600 dark:text-stone-400" role="status">
        {graded.right}/{graded.total} {$locale === 'pt' ? 'certas · próximo intervalo atualizado' : 'right · next interval updated'}
        {#if graded.remaining > 0}
          · {$locale === 'pt' ? `${graded.remaining} ainda na fila` : `${graded.remaining} still queued`}
        {/if}
      </p>
    {/if}
    <div class="rounded-2xl border border-stone-200 p-3 dark:border-stone-800 sm:p-4">
      {#key `${loadKey}:${picks.map((p) => p.blockId).join(',')}`}
        <QuizPlayer
          questions={picks.map((p) => p.question)}
          {contexts}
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
                  ? `Fazer mais ${Math.min(3, graded.remaining)} questões`
                  : `Do ${Math.min(3, graded.remaining)} more questions`} →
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
