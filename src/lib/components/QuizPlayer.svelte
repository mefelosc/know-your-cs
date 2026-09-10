<script lang="ts">
  import type { QuizQuestion } from '$lib/types';
  import { locale, tt } from '$lib/i18n';
  import { PASS_SCORE } from '$lib/progress';
  import { quizSection } from '$lib/article';
  import {
    initialOrder,
    shuffledRights,
    gradeAnswer,
    canCheckAnswer,
    hintLevel2,
    type AnswerRecord
  } from '$lib/quiz';
  import { createEventDispatcher } from 'svelte';

  export let questions: QuizQuestion[];
  export let reviewLabel = 'Revisar o conteúdo';

  const dispatch = createEventDispatcher<{
    finish: { score: number; correct: number; total: number; errors: number; results: boolean[] };
    review: void;
  }>();

  type Kind = NonNullable<QuizQuestion['kind']>;

  let idx = 0;
  let selected: number | null = null;
  let order: string[] =
    questions[0] && (questions[0].kind ?? 'multiple') === 'ordering' ? initialOrder(questions[0]) : [];
  let matchSel: Record<string, string> = {};
  let hintLevel = 0;
  let checked = false;
  let correctCount = 0;
  let finished = false;
  let answers: (AnswerRecord | null)[] = questions.map(() => null);
  let startedAt = Date.now();
  let finishedAt: number | null = null;

  // reinicia se o tópico trocar (key muda fora, mas garante estado limpo)
  $: if (questions) {
    // não reseta no meio da prova; o {#key} externo cuida da troca
  }

  $: q = questions[idx];
  $: kind = (q?.kind ?? 'multiple') as Kind;
  $: matchIds = (q?.pairs ?? []).map((p) => p.id);
  // $: com referências DIRETAS (nunca chamada de função no template:
  // o Svelte 5 não reavalia `disabled={!canCheck()}` — bug 2026-09-05)
  $: canCheckVal = canCheckAnswer(kind, order.length, matchIds, matchSel, selected);
  $: progressPct = questions.length ? Math.round((idx / questions.length) * 100) : 0;
  $: section = quizSection(idx, questions.length, $locale);
  $: rights = q && kind === 'match' ? shuffledRights(q) : [];
  $: hint2 = q ? hintLevel2(q.explanation) : '';

  function resetQuestion(nq: QuizQuestion | undefined) {
    selected = null;
    checked = false;
    hintLevel = 0;
    matchSel = {};
    if (nq && (nq.kind ?? 'multiple') === 'ordering') order = initialOrder(nq);
    else order = [];
  }

  function choose(i: number) {
    if (checked || finished) return;
    selected = i;
  }

  function moveItem(i: number, dir: -1 | 1) {
    if (checked || finished) return;
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    order = order.map((s, k) => (k === i ? order[j] : k === j ? order[i] : s));
  }

  function currentResponse(): number | string[] | Record<string, string> | null {
    if (kind === 'ordering') return [...order];
    if (kind === 'match') return { ...matchSel };
    return selected;
  }

  $: record = checked
    ? gradeAnswer(q, kind === 'ordering' ? [...order] : kind === 'match' ? { ...matchSel } : selected)
    : null;
  $: isCorrect = record?.ok ?? false;

  function check() {
    if (!canCheckVal || !q) return;
    checked = true;
    const rec = gradeAnswer(q, currentResponse());
    answers[idx] = rec;
    if (rec.ok) correctCount += 1;
  }

  function next() {
    if (idx + 1 >= questions.length) {
      finished = true;
      finishedAt = Date.now();
      const score = Math.round((correctCount / questions.length) * 100);
      dispatch('finish', {
        score,
        correct: correctCount,
        total: questions.length,
        errors: questions.length - correctCount,
        results: answers.map((a) => a?.ok ?? false)
      });
    } else {
      idx += 1;
      resetQuestion(questions[idx]);
    }
  }

  export function restart() {
    idx = 0;
    correctCount = 0;
    finished = false;
    answers = questions.map(() => null);
    startedAt = Date.now();
    finishedAt = null;
    resetQuestion(questions[0]);
  }

  // {#key} externo remonta por tópico; next/restart reconfiguram por questão

  $: finalScore = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
  $: passed = finalScore >= PASS_SCORE;
  $: elapsedSec = Math.max(0, Math.round(((finishedAt ?? Date.now()) - startedAt) / 1000));
  $: elapsedLabel = `${String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:${String(elapsedSec % 60).padStart(2, '0')}`;
</script>

{#if questions.length === 0}
  <p class="text-sm text-stone-500">—</p>
{:else if !finished}
  <div>
    <div class="flex items-center gap-3 mb-2">
      <div class="h-1.5 flex-1 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
        <div class="h-full rounded-full bg-stone-900 dark:bg-stone-100 transition-all" style="width: {progressPct}%"></div>
      </div>
      <span class="mono text-xs text-stone-500 tabular-nums">{idx + 1}/{questions.length}</span>
      <span class="mono text-[10px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 ring-1 ring-stone-300 dark:ring-stone-700 rounded-full px-2 py-0.5 whitespace-nowrap">{$locale === 'pt' ? '100% para passar' : '100% to pass'}</span>
    </div>
    <p class="mono text-[11px] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400 mb-3">{section}</p>

    <h3 class="text-xl font-semibold leading-snug mb-4">{q.question}</h3>

    {#if kind === 'visual' && q.image}
      <figure class="rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 max-w-[560px] mb-4">
        <img src={q.image.src} alt={q.image.alt} loading="lazy" class="w-full max-h-[320px] object-cover object-top" />
        {#if q.image.credit}
          <figcaption class="px-4 py-2 text-[11px] text-stone-500 dark:text-stone-400">
            {@html q.image.creditUrl ? `<a href="${q.image.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${q.image.credit}</a>` : q.image.credit}
          </figcaption>
        {/if}
      </figure>
    {/if}

    {#if kind === 'editing' && q.code}
      <pre class="mono rounded-2xl bg-stone-900 text-stone-100 dark:bg-black dark:border dark:border-stone-800 px-5 py-4 text-[13px] leading-relaxed overflow-x-auto tabular-nums mb-4">{q.code}</pre>
    {/if}

    {#if kind === 'ordering'}
      <ol class="grid gap-2">
        {#each order as item, i}
          <li class="flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[15px] {checked ? 'border-stone-200 dark:border-stone-800 opacity-80' : 'border-stone-200 dark:border-stone-800 bg-transparent'}">
            <span class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums w-6">{i + 1}.</span>
            <span class="flex-1">{item}</span>
            {#if !checked}
              <span class="flex gap-1">
                <button on:click={() => moveItem(i, -1)} disabled={i === 0} aria-label="↑" class="mono w-8 h-8 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-stone-500 disabled:opacity-30 transition-colors">↑</button>
                <button on:click={() => moveItem(i, 1)} disabled={i === order.length - 1} aria-label="↓" class="mono w-8 h-8 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-stone-500 disabled:opacity-30 transition-colors">↓</button>
              </span>
            {/if}
          </li>
        {/each}
      </ol>
      {#if !checked}
        <p class="mono text-[11px] text-stone-500 dark:text-stone-400 mt-2">{$locale === 'pt' ? 'Ordene com ↑ ↓' : 'Order with ↑ ↓'}</p>
      {/if}
    {:else if kind === 'match'}
      <div class="grid gap-2">
        {#each q.pairs ?? [] as p}
          <label class="flex items-center gap-3 rounded-xl border border-stone-200 dark:border-stone-800 px-4 py-3 text-[15px] {checked ? 'opacity-80' : ''}">
            <span class="flex-1 font-medium">{p.left}</span>
            <span class="text-stone-400">=</span>
            <select
              bind:value={matchSel[p.id]}
              disabled={checked}
              aria-label={p.left}
              class="flex-1 min-w-0 rounded-lg border border-stone-300 dark:border-stone-700 bg-transparent px-2 py-2 text-sm"
            >
              <option value="">···</option>
              {#each rights as r}
                <option value={r.right}>{r.right}</option>
              {/each}
            </select>
          </label>
        {/each}
      </div>
    {:else}
      <div class="grid gap-2">
        {#each q.options as opt, i}
          {@const isSel = selected === i}
          {@const showRight = checked && i === q.correctIndex}
          {@const showWrong = checked && isSel && i !== q.correctIndex}
          <button
            on:click={() => choose(i)}
            disabled={checked}
            class="text-left rounded-xl border px-4 py-3.5 text-[15px] transition-colors disabled:cursor-default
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
    {/if}

    {#if !checked && (q.hint || q.explanation)}
      <button
        on:click={() => (hintLevel = q.hint && hintLevel === 0 ? 1 : 2)}
        class="mt-3 text-[13px] font-semibold text-stone-500 dark:text-stone-400 hover:underline underline-offset-4"
      >💡 {$locale === 'pt' ? 'Dica' : 'Hint'}{hintLevel > 0 ? ` ${hintLevel}/2` : ''}</button>
    {/if}
    {#if hintLevel === 1 && q.hint}
      <p class="mt-2 rounded-xl border border-dashed border-stone-300 dark:border-stone-700 px-4 py-3 text-sm text-stone-600 dark:text-stone-400">💡 {q.hint}</p>
    {/if}
    {#if hintLevel === 2}
      <p class="mt-2 rounded-xl border border-dashed border-stone-300 dark:border-stone-700 px-4 py-3 text-sm text-stone-600 dark:text-stone-400">💡💡 {hint2}</p>
    {/if}

    {#if checked && record}
      <div class="animate-pop-in mt-4 rounded-xl border px-4 py-3 text-sm {record.ok ? 'border-emerald-600/50 bg-emerald-50 dark:bg-emerald-950/40' : 'border-red-600/50 bg-red-50 dark:bg-red-950/40'}">
        <p class="font-semibold mb-1 {record.ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">
          {record.ok ? ($locale === 'pt' ? '✓ Certo.' : '✓ Correct.') : ($locale === 'pt' ? '✗ Quase. Por quê:' : '✗ Almost. Why:')}
        </p>
        <p class="leading-relaxed text-stone-600 dark:text-stone-400">{q.explanation}</p>
        {#if !record.ok}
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
          disabled={!canCheckVal}
          class="flex-1 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm py-3.5 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >{tt($locale, 'check_answer')}</button>
      {:else}
        <button
          on:click={next}
          class="flex-1 rounded-xl border border-stone-900 dark:border-stone-100 font-semibold text-sm py-3.5 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
        >{idx + 1 >= questions.length ? tt($locale, 'finish') : tt($locale, 'next')}</button>
      {/if}
    </div>
  </div>
{:else}
  <!-- Certificação do tópico (estilo freeCodeCamp): nota + tempo + revisão -->
  <div class="text-center py-4 relative overflow-hidden">
    {#if passed}
      <div class="confetti pointer-events-none absolute inset-0" aria-hidden="true">
        {#each Array(24) as _, i}
          <span
            class="confetti-bit absolute rounded-[2px] bg-stone-700 dark:bg-stone-300"
            style="left: {(i * 41) % 100}%; width: 6px; height: {6 + ((i * 7) % 8)}px; animation-delay: {((i * 53) % 600) / 1000}s;"
          ></span>
        {/each}
      </div>
    {/if}
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Quiz do bloco' : 'Block quiz'}</p>
    <p class="mono text-5xl font-bold tabular-nums mt-2">{finalScore}%</p>
    <p class="text-sm text-stone-500 mt-1 tabular-nums">{correctCount}/{questions.length} {$locale === 'pt' ? 'corretas' : 'correct'} · ⏱ {elapsedLabel}</p>
    <p class="text-sm mt-3 font-medium {passed ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">
      {passed ? tt($locale, 'passed') : tt($locale, 'failed')}
    </p>
    <slot name="actions" />
  </div>
  <div class="mt-4 border-t border-stone-200 dark:border-stone-800 pt-4">
    <p class="font-bold text-sm mb-3">{$locale === 'pt' ? 'Revisão da prova' : 'Exam review'}</p>
    <div class="grid gap-2 text-left">
      {#each questions as rq, ri}
        {@const rec = answers[ri]}
        <details class="rounded-xl border {rec?.ok === false ? 'border-red-600/40 dark:border-red-500/40' : 'border-stone-200 dark:border-stone-800'} px-4 py-3">
          <summary class="text-sm font-medium cursor-pointer leading-snug">
            <span class="mr-1.5">{rec?.ok === false ? '✗' : '✓'}</span>{ri + 1}. {rq.question}
          </summary>
          <div class="mt-2 text-[13px] space-y-1">
            <p class="text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Sua resposta:' : 'Your answer:'} <strong class={rec?.ok === false ? 'text-red-700 dark:text-red-300' : 'text-emerald-700 dark:text-emerald-300'}>{rec?.userText ?? '—'}</strong></p>
            {#if rec && !rec.ok}
              <p class="text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Correta:' : 'Correct:'} <strong class="text-emerald-700 dark:text-emerald-300">{rec.correctText}</strong></p>
            {/if}
            <p class="text-stone-600 dark:text-stone-400 leading-relaxed">{rq.explanation}</p>
          </div>
        </details>
      {/each}
    </div>
  </div>
{/if}
