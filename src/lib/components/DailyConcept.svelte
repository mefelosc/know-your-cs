<script lang="ts">
  import { onMount } from 'svelte';
  import { loadTopic, payloadFor } from '$lib/curriculum';
    import { todayLocal } from '$lib/gamification';
  import type { QuizQuestion } from '$lib/types';
  import {
    DAILY_MAX_TRIES,
    DAILY_STORAGE_KEY,
    answerDaily,
    freshDailyState,
    parseDailyState,
    pickDailyBlock,
    pickDailyQuestion,
    type DailyItem,
    type DailyState
  } from '$lib/daily';

  /** Blocos elegíveis (concluídos + próximo passo), já com título localizado. */
  export let items: DailyItem[] = [];
  export let locale: 'pt' | 'en' = 'pt';

  $: pt = locale === 'pt';

  let ready = false;
  let blockId = '';
  let blockTitle = '';
  let question: QuizQuestion | null = null;
  let state: DailyState | null = null;

  function loadState(date: string, qid: string): DailyState {
    try {
      const parsed = parseDailyState(JSON.parse(localStorage.getItem(DAILY_STORAGE_KEY) ?? 'null'));
      if (parsed && parsed.date === date && parsed.qid === qid) return parsed;
    } catch {
      // storage indisponível: sessão sem persistência, sem problema
    }
    return freshDailyState(date, qid);
  }

  function save() {
    if (!state) return;
    try {
      localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  }

  onMount(async () => {
    const date = todayLocal();
    const bid = pickDailyBlock(items.map((i) => i.blockId), date);
    if (!bid) return;
    blockId = bid;
    blockTitle = items.find((i) => i.blockId === bid)?.title ?? bid;
    try {
      const bundle = await loadTopic(bid);
      const payload = payloadFor(bundle, locale);
      if (!payload) return;
      const q = pickDailyQuestion(payload.quiz, date, bid);
      if (!q) return;
      question = q;
      state = loadState(date, q.id);
      ready = true;
    } catch {
      // payload falhou: o card simplesmente não aparece hoje
    }
  });

  function choose(idx: number) {
    if (!state || !question || state.done) return;
    state = answerDaily(state, idx, question.correctIndex);
    save();
  }

  $: triesLeft = state ? Math.max(0, DAILY_MAX_TRIES - state.wrongPicks.length) : DAILY_MAX_TRIES;
</script>

{#if ready && question && state}
  <section class="mt-10 max-w-3xl" aria-label={pt ? 'Conceito de hoje' : 'Concept of the day'}>
    <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-stone-900 px-5 py-4">
      <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">
          {pt ? 'Conceito de hoje' : 'Concept of the day'}
        </p>
        <p class="text-[12px] text-stone-500 dark:text-stone-400">{blockTitle}</p>
      </div>

      <p class="mt-2.5 text-[15px] font-semibold leading-snug">{question.question}</p>

      <div class="mt-3 grid gap-2 sm:grid-cols-2">
        {#each question.options as opt, i}
          {@const wrong = state.wrongPicks.includes(i)}
          {@const isCorrect = i === question.correctIndex}
          <button
            type="button"
            disabled={state.done || wrong}
            on:click={() => choose(i)}
            class="rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors {state.done && isCorrect
              ? 'border-emerald-600/60 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
              : wrong
                ? 'border-red-500/50 text-red-700 line-through dark:text-red-300'
                : 'border-stone-300 dark:border-stone-700 hover:border-stone-500 dark:hover:border-stone-400'}"
          >
            {opt}
          </button>
        {/each}
      </div>

      <div aria-live="polite">
        {#if state.done && state.correct}
          <p class="mt-3 text-[13px] text-emerald-800 dark:text-emerald-200">
            {pt ? 'Acertou. É assim que a memória fica.' : 'Got it. That is how memory sticks.'}
          </p>
        {:else if state.done}
          <p class="mt-3 text-[13px] text-stone-600 dark:text-stone-400">
            {pt ? 'Eram 3 tentativas — a correta está marcada acima.' : 'Three tries used — the correct one is marked above.'}
          </p>
        {:else if state.wrongPicks.length}
          <p class="mt-3 text-[13px] text-stone-600 dark:text-stone-400">
            {pt ? `Não foi essa. Restam ${triesLeft} ${triesLeft === 1 ? 'tentativa' : 'tentativas'}.` : `Not that one. ${triesLeft} ${triesLeft === 1 ? 'try' : 'tries'} left.`}
          </p>
        {:else}
          <p class="mt-3 text-[12px] text-stone-500 dark:text-stone-400">
            {pt ? 'Três tentativas. Sem pressa — isto não mexe no seu progresso.' : 'Three tries. No rush — this does not affect your progress.'}
          </p>
        {/if}

        {#if state.done}
          <p class="mt-2 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">{question.explanation}</p>
          <p class="mt-2.5">
            <a href={`/bloco/${blockId}`} class="text-[13px] font-semibold underline underline-offset-4 hover:opacity-80">
              {pt ? 'Estudar o bloco' : 'Study the block'} →
            </a>
          </p>
        {/if}
      </div>
    </div>
  </section>
{/if}
