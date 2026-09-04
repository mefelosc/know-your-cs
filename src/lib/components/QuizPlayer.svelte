<script lang="ts">
  import type { QuizQuestion } from '$lib/types';
  import { locale, tt } from '$lib/i18n';
  import { createEventDispatcher } from 'svelte';

  export let questions: QuizQuestion[];
  export let compact = false;

  const dispatch = createEventDispatcher<{ finish: { score: number; correct: number; total: number } }>();

  let idx = 0;
  let selected: number | null = null;
  let checked = false;
  let correctCount = 0;
  let finished = false;
  let answers: boolean[] = [];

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
    const ok = selected === q.correctIndex;
    answers = [...answers, ok];
    if (ok) correctCount += 1;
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
    answers = [];
  }

  $: finalScore = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
</script>

{#if questions.length === 0}
  <p class="text-slate-400 text-sm">—</p>
{:else if !finished}
  <div>
    <div class="flex items-center gap-3 mb-4">
      <div class="h-2 flex-1 rounded-full bg-white/10 overflow-hidden">
        <div class="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all" style="width: {progressPct}%"></div>
      </div>
      <span class="text-xs text-slate-400 tabular-nums">{idx + 1}/{questions.length}</span>
    </div>

    <h3 class="text-lg font-semibold text-white leading-snug mb-4">{q.question}</h3>

    <div class="grid gap-2.5">
      {#each q.options as opt, i}
        {@const isSel = selected === i}
        {@const showRight = checked && i === q.correctIndex}
        {@const showWrong = checked && isSel && i !== q.correctIndex}
        <button
          on:click={() => choose(i)}
          disabled={checked}
          class="text-left rounded-xl border px-4 py-3 text-sm transition-all disabled:cursor-default
            {showRight ? 'border-emerald-400 bg-emerald-400/10 text-emerald-100' : ''}
            {showWrong ? 'border-rose-400 bg-rose-400/10 text-rose-100' : ''}
            {!checked && isSel ? 'border-cyan-300 bg-cyan-300/10 text-white' : ''}
            {!checked && !isSel ? 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/25 hover:bg-white/[0.06]' : ''}"
        >
          <span class="inline-flex items-center gap-3">
            <span class="w-6 h-6 rounded-lg border border-white/15 flex items-center justify-center text-xs font-bold shrink-0
              {showRight ? 'bg-emerald-400 text-slate-950 border-emerald-400' : ''} {showWrong ? 'bg-rose-400 text-slate-950 border-rose-400' : ''}">
              {String.fromCharCode(65 + i)}
            </span>
            {opt}
          </span>
        </button>
      {/each}
    </div>

    {#if checked}
      <div class="animate-pop-in mt-4 rounded-xl border px-4 py-3 text-sm {isCorrect ? 'border-emerald-400/40 bg-emerald-400/10' : 'border-rose-400/40 bg-rose-400/10'}">
        <p class="font-semibold {isCorrect ? 'text-emerald-300' : 'text-rose-300'} mb-1">
          {isCorrect ? ($locale === 'pt' ? '✅ Correto!' : '✅ Correct!') : ($locale === 'pt' ? '❌ Quase — veja o porquê:' : '❌ Not quite — here is why:')}
        </p>
        <p class="text-slate-300 leading-relaxed">{q.explanation}</p>
      </div>
    {/if}

    <div class="mt-4 flex gap-2">
      {#if !checked}
        <button
          on:click={check}
          disabled={selected === null}
          class="flex-1 rounded-xl bg-cyan-400 text-slate-950 font-bold text-sm py-3 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-cyan-300 transition-colors"
        >{tt($locale, 'check_answer')}</button>
      {:else}
        <button
          on:click={next}
          class="flex-1 rounded-xl bg-white text-slate-950 font-bold text-sm py-3 hover:bg-slate-200 transition-colors"
        >{idx + 1 >= questions.length ? tt($locale, 'finish') : tt($locale, 'next')}</button>
      {/if}
    </div>
  </div>
{:else}
  <div class="text-center py-6">
    <div class="text-5xl mb-3">{finalScore >= 70 ? '🎉' : '📚'}</div>
    <p class="text-2xl font-extrabold text-white tabular-nums">{finalScore}%</p>
    <p class="text-sm text-slate-400 mt-1">{correctCount}/{questions.length} {$locale === 'pt' ? 'corretas' : 'correct'}</p>
    <p class="text-sm mt-3 font-medium {finalScore >= 70 ? 'text-emerald-300' : 'text-amber-300'}">
      {finalScore >= 70 ? tt($locale, 'passed') : tt($locale, 'failed')}
    </p>
    <slot name="actions" />
  </div>
{/if}
