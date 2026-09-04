<script lang="ts">
  import type { QuizQuestion } from '$lib/types';
  import { locale, tt } from '$lib/i18n';
  import { PASS_SCORE } from '$lib/progress';
  import { createEventDispatcher } from 'svelte';

  export let questions: QuizQuestion[];
  export let reviewLabel = 'Revisar o conteúdo';

  const dispatch = createEventDispatcher<{
    finish: { score: number; correct: number; total: number };
    review: void;
  }>();

  let idx = 0;
  let selected: number | null = null;
  let checked = false;
  let correctCount = 0;
  let finished = false;

  $: q = questions[idx];
  $: progressPct = questions.length ? Math.round((idx / questions.length) * 100) : 0;
  $: isCorrect = checked && selected === q?.correctIndex;

  function choose(i: number) {
    if (checked || finished) return;
    selected = i;
  }

  function check() {
    if (selected === null || !q) return;
    checked = true;
    if (selected === q.correctIndex) correctCount += 1;
  }

  function next() {
    if (idx + 1 >= questions.length) {
      finished = true;
      const score = Math.round((correctCount / questions.length) * 100);
      dispatch('finish', { score, correct: correctCount, total: questions.length });
    } else {
      idx += 1;
      selected = null;
      checked = false;
    }
  }

  export function restart() {
    idx = 0;
    selected = null;
    checked = false;
    correctCount = 0;
    finished = false;
  }

  $: finalScore = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
  $: passed = finalScore >= PASS_SCORE;
</script>

{#if questions.length === 0}
  <p class="text-sm text-stone-500">—</p>
{:else if !finished}
  <div>
    <div class="flex items-center gap-3 mb-4">
      <div class="h-1.5 flex-1 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
        <div class="h-full rounded-full bg-stone-900 dark:bg-stone-100 transition-all" style="width: {progressPct}%"></div>
      </div>
      <span class="mono text-xs text-stone-500 tabular-nums">{idx + 1}/{questions.length}</span>
    </div>

    <h3 class="text-lg font-semibold leading-snug mb-4">{q.question}</h3>

    <div class="grid gap-2">
      {#each q.options as opt, i}
        {@const isSel = selected === i}
        {@const showRight = checked && i === q.correctIndex}
        {@const showWrong = checked && isSel && i !== q.correctIndex}
        <button
          on:click={() => choose(i)}
          disabled={checked}
          class="text-left rounded-lg border px-4 py-3 text-sm transition-colors disabled:cursor-default
            {showRight ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-stone-950' : ''}
            {showWrong ? 'border-red-600 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950 dark:text-red-200' : ''}
            {!checked && isSel ? 'border-stone-900 bg-stone-100 dark:border-stone-100 dark:bg-stone-800' : ''}
            {!checked && !isSel ? 'border-stone-200 bg-transparent hover:border-stone-400 dark:border-stone-800 dark:hover:border-stone-600' : ''}"
        >
          <span class="inline-flex items-center gap-3">
            <span class="mono w-6 h-6 rounded border border-current flex items-center justify-center text-xs font-bold shrink-0 opacity-70">
              {String.fromCharCode(65 + i)}
            </span>
            {opt}
          </span>
        </button>
      {/each}
    </div>

    {#if checked}
      <div class="animate-pop-in mt-4 rounded-lg border px-4 py-3 text-sm {isCorrect ? 'border-emerald-600/50 bg-emerald-50 dark:bg-emerald-950/40' : 'border-red-600/50 bg-red-50 dark:bg-red-950/40'}">
        <p class="font-semibold mb-1 {isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">
          {isCorrect ? ($locale === 'pt' ? '✓ Correto.' : '✓ Correct.') : ($locale === 'pt' ? '✗ Incorreto. Porquê:' : '✗ Incorrect. Why:')}
        </p>
        <p class="leading-relaxed text-stone-600 dark:text-stone-400">{q.explanation}</p>
        {#if !isCorrect}
          <button on:click={() => dispatch('review')} class="mt-2.5 rounded-lg border border-red-600/40 dark:border-red-500/40 text-red-800 dark:text-red-200 text-[13px] font-semibold px-3.5 py-2 hover:bg-red-600/10 transition-colors">
            📖 {reviewLabel}
          </button>
        {/if}
      </div>
    {/if}

    <div class="mt-4 flex gap-2">
      {#if !checked}
        <button
          on:click={check}
          disabled={selected === null}
          class="flex-1 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm py-3 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >{tt($locale, 'check_answer')}</button>
      {:else}
        <button
          on:click={next}
          class="flex-1 rounded-lg border border-stone-900 dark:border-stone-100 font-semibold text-sm py-3 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
        >{idx + 1 >= questions.length ? tt($locale, 'finish') : tt($locale, 'next')}</button>
      {/if}
    </div>
  </div>
{:else}
  <div class="text-center py-6">
    <p class="mono text-4xl font-bold tabular-nums">{finalScore}%</p>
    <p class="text-sm text-stone-500 mt-1 tabular-nums">{correctCount}/{questions.length} {$locale === 'pt' ? 'corretas' : 'correct'}</p>
    <p class="text-sm mt-3 font-medium {passed ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">
      {passed ? tt($locale, 'passed') : tt($locale, 'failed')}
    </p>
    <slot name="actions" />
  </div>
{/if}
