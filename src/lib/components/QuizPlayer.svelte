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
    type AnswerRecord
  } from '$lib/quiz';
  import { createEventDispatcher, onMount, onDestroy } from 'svelte';
  import CodeBlock from './CodeBlock.svelte';

  export let questions: QuizQuestion[];
  export let reviewLabel = 'Revisar o conteúdo';
  /** Texto do topo do resultado; vazio usa "Quiz do bloco". */
  export let kicker = '';
  /** Rótulo do botão de saída do resultado; vazio usa "Voltar ao conteúdo". */
  export let resultBackLabel = '';
  /** Revisão espaçada: troca as mensagens de aprovação/erro para o contexto certo. */
  export let reviewMode = false;
  /** O bloco já estava dominado (100%) antes desta rodada. */
  export let alreadyFull = false;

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
  let checked = false;
  let correctCount = 0;
  let finished = false;
  let answers: (AnswerRecord | null)[] = questions.map(() => null);
  let startedAt = Date.now();
  let finishedAt: number | null = null;
  // Cronômetro ao vivo: `now` é o estado reativo que o template lê (Date.now()
  // direto no template não re-renderiza — bug clássico).
  let now = Date.now();
  let ticker: ReturnType<typeof setInterval> | null = null;

  // Feedback + avanço automático (2026-12-25): ao responder, abre o texto
  // "acertou/errou + porquê" e um anel de 3 s ao lado; ao zerar, vai para a
  // próxima questão. O botão Próxima (ou Enter) pula a espera; no último,
  // o próximo passo é o resultado da prova.
  const REVEAL_MS = 3000;
  const RING_RADIUS = 18;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
  let revealRemaining = 0;
  let revealTimer: ReturnType<typeof setInterval> | null = null;
  /** Com prefers-reduced-motion o avanço automático desliga: o aluno decide o ritmo. */
  let reduceMotion = false;

  function startTicker() {
    if (ticker) return;
    ticker = setInterval(() => {
      if (!finished) now = Date.now();
    }, 1000);
  }

  function stopReveal() {
    if (revealTimer) clearInterval(revealTimer);
    revealTimer = null;
    revealRemaining = 0;
  }

  function startRevealCountdown() {
    stopReveal();
    if (reduceMotion) {
      revealRemaining = REVEAL_MS;
      return;
    }
    const startedAt = Date.now();
    revealRemaining = REVEAL_MS;
    revealTimer = setInterval(() => {
      revealRemaining = Math.max(0, REVEAL_MS - (Date.now() - startedAt));
      if (revealRemaining <= 0) {
        stopReveal();
        next();
      }
    }, 40);
  }

  onMount(() => {
    reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    startTicker();
  });
  onDestroy(() => {
    if (ticker) clearInterval(ticker);
    ticker = null;
    stopReveal();
  });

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
  $: progressPct = questions.length ? Math.round(((idx + 1) / questions.length) * 100) : 0;
  $: section = quizSection(idx, questions.length, $locale);
  $: rights = q && kind === 'match' ? shuffledRights(q) : [];
  $: elapsedSec = Math.max(0, Math.round(((finishedAt ?? now) - startedAt) / 1000));
  $: elapsedLabel = `${String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:${String(elapsedSec % 60).padStart(2, '0')}`;
  $: countdownRatio = checked ? Math.max(0, Math.min(1, revealRemaining / REVEAL_MS)) : 0;
  $: ringOffset = RING_CIRCUMFERENCE * (1 - countdownRatio);
  $: countdownSecs = Math.max(0, Math.ceil(revealRemaining / 1000));

  function resetQuestion(nq: QuizQuestion | undefined) {
    selected = null;
    checked = false;
    matchSel = {};
    if (nq && (nq.kind ?? 'multiple') === 'ordering') order = initialOrder(nq);
    else order = [];
  }

  function choose(i: number) {
    if (checked || finished) return;
    selected = i;
    // Múltipla escolha, visual e editing respondem ao clicar na opção: o
    // feedback e o anel de 3 s abrem na hora (ordering/match usam Verificar).
    if (kind !== 'ordering' && kind !== 'match') check(i);
  }

  function moveItem(i: number, dir: -1 | 1) {
    if (checked || finished) return;
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    order = order.map((s, k) => (k === i ? order[j] : k === j ? order[i] : s));
  }

  $: record = checked
    ? gradeAnswer(q, kind === 'ordering' ? [...order] : kind === 'match' ? { ...matchSel } : selected)
    : null;
  $: isCorrect = record?.ok ?? false;

  function check(sel: number | null = selected) {
    if (checked || finished || !q) return;
    if (kind === 'ordering' || kind === 'match') {
      if (!canCheckVal) return;
    } else if (sel === null) {
      return;
    }
    checked = true;
    const response =
      kind === 'ordering' ? [...order] : kind === 'match' ? { ...matchSel } : sel;
    const rec = gradeAnswer(q, response);
    answers[idx] = rec;
    if (rec.ok) correctCount += 1;
    startRevealCountdown();
  }

  // Teclado no quiz: 1–4/A–D escolhe, Enter confere → avança (botão focado usa o clique nativo).
  function onQuizKey(e: KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey || finished) return;
    const t = e.target as HTMLElement | null;
    if (t?.closest('input, textarea, select, [contenteditable]')) return;
    if (kind !== 'multiple') return;
    const n = e.key >= '1' && e.key <= '4' ? Number(e.key) - 1 : 'abcd'.indexOf(e.key.toLowerCase());
    const opts = q.options ?? [];
    if (!checked && n >= 0 && n < opts.length) {
      choose(n);
      return;
    }
    if (e.key === 'Enter' && t?.tagName !== 'BUTTON') {
      e.preventDefault();
      if (!checked && canCheckVal) check();
      else if (checked) next();
    }
  }

  function next() {
    stopReveal();
    if (idx + 1 >= questions.length) {
      finished = true;
      finishedAt = Date.now();
      now = finishedAt;
      if (ticker) {
        clearInterval(ticker);
        ticker = null;
      }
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
    stopReveal();
    idx = 0;
    correctCount = 0;
    finished = false;
    answers = questions.map(() => null);
    startedAt = Date.now();
    now = startedAt;
    finishedAt = null;
    resetQuestion(questions[0]);
    startTicker();
  }

  // {#key} externo remonta por tópico; next/restart reconfiguram por questão

  $: finalScore = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
  $: passed = finalScore >= PASS_SCORE;
</script>

<svelte:window on:keydown={onQuizKey} />

{#if questions.length === 0}
  <p class="text-sm text-stone-600 dark:text-stone-400">—</p>
{:else if !finished}
  <div>
    <div class="flex items-center gap-2.5 mb-1.5">
      <div class="h-1 flex-1 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
        <div class="h-full rounded-full bg-stone-900 dark:bg-stone-100 transition-all" style="width: {progressPct}%"></div>
      </div>
      <span class="mono text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">{idx + 1}/{questions.length}</span>
      <span class="mono text-[11px] text-stone-600 dark:text-stone-400 tabular-nums" aria-label={tt($locale, 'elapsed_time')}>⏱ {elapsedLabel}</span>
      <span class="mono hidden sm:inline text-[10px] uppercase tracking-[0.14em] text-stone-600 dark:text-stone-400 ring-1 ring-stone-300 dark:ring-stone-700 rounded-full px-2 py-0.5 whitespace-nowrap">{$locale === 'pt' ? '100% para domínio pleno' : '100% for full mastery'}</span>
    </div>
    <p class="mono text-[10.5px] uppercase tracking-[0.18em] text-stone-600 dark:text-stone-400 mb-1">{section}</p>

    <h3 class="text-[16px] sm:text-lg font-semibold leading-snug mb-2">{q.question}</h3>

    {#if kind === 'visual' && q.image}
      <figure class="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 max-w-[460px] mb-2">
        <img src={q.image.src} alt={q.image.alt} loading="lazy" class="w-full max-h-[150px] sm:max-h-[200px] object-cover object-top" />
        {#if q.image.credit}
          <figcaption class="px-3 py-1 text-[10.5px] text-stone-600 dark:text-stone-400">
            {@html q.image.creditUrl ? `<a href="${q.image.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${q.image.credit}</a>` : q.image.credit}
          </figcaption>
        {/if}
      </figure>
    {/if}

    {#if kind === 'editing' && q.code}
      <div class="mb-2">
        <CodeBlock code={q.code} language={q.language} locale={$locale} />
      </div>
    {/if}

    {#if kind === 'ordering'}
      <ol class="grid gap-1.5">
        {#each order as item, i}
          <li class="flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-[14px] {checked ? 'border-stone-200 dark:border-stone-800 opacity-80' : 'border-stone-200 dark:border-stone-800 bg-transparent'}">
            <span class="mono text-[11px] text-stone-600 dark:text-stone-400 tabular-nums w-5">{i + 1}.</span>
            <span class="flex-1 min-w-0">{item}</span>
            {#if !checked}
              <span class="flex gap-1 shrink-0">
                <button on:click={() => moveItem(i, -1)} disabled={i === 0} aria-label={tt($locale, 'move_up')} class="mono w-8 h-8 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-stone-500 disabled:opacity-30 transition-colors">↑</button>
                <button on:click={() => moveItem(i, 1)} disabled={i === order.length - 1} aria-label={tt($locale, 'move_down')} class="mono w-8 h-8 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-stone-500 disabled:opacity-30 transition-colors">↓</button>
              </span>
            {/if}
          </li>
        {/each}
      </ol>
      {#if !checked}
        <p class="mono text-[10.5px] text-stone-600 dark:text-stone-400 mt-1">{$locale === 'pt' ? 'Ordene com ↑ ↓' : 'Order with ↑ ↓'}</p>
      {/if}
    {:else if kind === 'match'}
      <div class="grid gap-1.5">
        {#each q.pairs ?? [] as p}
          <label class="flex min-w-0 flex-col gap-1.5 rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2 text-[14px] sm:flex-row sm:items-center sm:gap-2 {checked ? 'opacity-80' : ''}">
            <span class="min-w-0 flex-1 font-medium">{p.left}</span>
            <span class="hidden sm:inline text-stone-600 dark:text-stone-400">=</span>
            <select
              bind:value={matchSel[p.id]}
              disabled={checked}
              aria-label={p.left}
              class="w-full min-w-0 max-w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-transparent px-2 py-1 text-[13px] sm:w-auto sm:flex-1"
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
      <div class="grid gap-1.5 sm:grid-cols-2">
        {#each q.options ?? [] as opt, i}
          {@const isSel = selected === i}
          {@const showRight = checked && i === q.correctIndex}
          {@const showWrong = checked && isSel && i !== q.correctIndex}
          <button
            on:click={() => choose(i)}
            disabled={checked}
            class="text-left rounded-xl border px-3 py-2 text-[14px] transition-colors disabled:cursor-default
              {showRight ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-stone-950' : ''}
              {showWrong ? 'border-red-600 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950 dark:text-red-200' : ''}
              {!checked && isSel ? 'border-stone-900 bg-stone-100 dark:border-stone-100 dark:bg-stone-800' : ''}
              {!checked && !isSel ? 'border-stone-200 bg-transparent hover:border-stone-400 dark:border-stone-800 dark:hover:border-stone-600' : ''}"
          >
            <span class="inline-flex items-center gap-2">
              <span class="mono w-5 h-5 rounded border border-current flex items-center justify-center text-[10px] font-bold shrink-0 opacity-70">
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
            </span>
          </button>
        {/each}
      </div>
    {/if}

    {#if checked && record}
      <div class="animate-pop-in mt-2.5 flex items-center gap-2.5">
        <div
          class="min-w-0 flex-1 rounded-xl border px-3 py-2 text-[12.5px] {record.ok ? 'border-emerald-600/50 bg-emerald-50 dark:bg-emerald-950/40' : 'border-red-600/50 bg-red-50 dark:bg-red-950/40'}"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <p class="font-semibold mb-0.5 {record.ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">
            {record.ok
              ? ($locale === 'pt' ? '✓ Você acertou. Por quê:' : '✓ You got it right. Why:')
              : ($locale === 'pt' ? '✗ Você errou. Por quê:' : '✗ You missed it. Why:')}
          </p>
          <p class="leading-snug text-stone-700 dark:text-stone-300">{q.explanation}</p>
          {#if !record.ok}
            <button on:click={() => dispatch('review')} class="mt-1.5 rounded-lg border border-red-600/40 dark:border-red-500/40 text-red-800 dark:text-red-200 text-[12px] font-semibold px-3 py-1.5 hover:bg-red-600/10 transition-colors">
              📖 {reviewLabel}
            </button>
          {/if}
        </div>
        {#if !reduceMotion}
          <div
            class="relative grid h-10 w-10 shrink-0 place-items-center"
            role="timer"
            aria-label={$locale === 'pt' ? `Próxima questão em ${countdownSecs} s` : `Next question in ${countdownSecs} s`}
          >
            <svg viewBox="0 0 44 44" class="h-10 w-10 -rotate-90" aria-hidden="true">
              <circle cx="22" cy="22" r={RING_RADIUS} fill="none" stroke-width="3.5" class="stroke-stone-200 dark:stroke-stone-700" />
              <circle
                cx="22"
                cy="22"
                r={RING_RADIUS}
                fill="none"
                stroke-width="3.5"
                stroke-linecap="round"
                class={record.ok ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-red-600 dark:stroke-red-400'}
                stroke-dasharray={RING_CIRCUMFERENCE}
                stroke-dashoffset={ringOffset}
              />
            </svg>
            <span class="mono absolute text-[11px] font-bold tabular-nums text-stone-700 dark:text-stone-200" aria-hidden="true">{countdownSecs}</span>
          </div>
        {/if}
      </div>
    {/if}

    <div class="mt-2.5 flex gap-2">
      {#if !checked && (kind === 'ordering' || kind === 'match')}
        <button
          on:click={() => check()}
          disabled={!canCheckVal}
          class="flex-1 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm py-2.5 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >{tt($locale, 'check_answer')}</button>
      {:else if checked}
        <button
          on:click={next}
          class="flex-1 rounded-xl border border-stone-900 dark:border-stone-100 font-semibold text-sm py-2.5 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
        >{idx + 1 >= questions.length ? tt($locale, 'finish') : tt($locale, 'next')}</button>
      {/if}
    </div>
    {#if kind === 'multiple'}
      <p class="mono mt-1.5 text-center text-[10px] uppercase tracking-[0.16em] text-stone-400 dark:text-stone-500">
        1–4 / A–D {$locale === 'pt' ? 'responde' : 'answers'} · {#if reduceMotion}{$locale === 'pt' ? 'Próxima pelo botão/Enter' : 'Next via button/Enter'}{:else}{$locale === 'pt' ? 'avança em 3 s' : 'advances in 3 s'}{/if}
      </p>
    {/if}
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
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{kicker || ($locale === 'pt' ? 'Quiz do bloco' : 'Block quiz')}</p>
    <p class="mono text-5xl font-bold tabular-nums mt-2" role="status" aria-live="polite">{finalScore}%</p>
    <p class="text-sm text-stone-600 dark:text-stone-400 mt-1 tabular-nums">{correctCount}/{questions.length} {$locale === 'pt' ? 'corretas' : 'correct'} · ⏱ {elapsedLabel}</p>
    <p class="text-sm mt-3 font-medium {passed || alreadyFull ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">
      {passed
        ? (reviewMode ? tt($locale, 'review_done') : tt($locale, 'passed'))
        : alreadyFull
          ? tt($locale, 'already_mastered')
          : (reviewMode ? tt($locale, 'review_retry') : tt($locale, 'failed'))}
    </p>
    <div class="mt-4 flex flex-wrap gap-2 justify-center">
      <button
        type="button"
        on:click={() => dispatch('review')}
        class="rounded-xl border border-stone-300 dark:border-stone-700 text-sm font-semibold px-4 py-2.5 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
      >
        {resultBackLabel || tt($locale, 'back_to_content')}
      </button>
    </div>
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
            <p class="text-stone-600 dark:text-stone-400">{$locale === 'pt' ? 'Sua resposta:' : 'Your answer:'} <strong class={rec?.ok === false ? 'text-red-700 dark:text-red-300' : 'text-emerald-700 dark:text-emerald-300'}>{rec?.userText ?? '—'}</strong></p>
            {#if rec && !rec.ok}
              <p class="text-stone-600 dark:text-stone-400">{$locale === 'pt' ? 'Correta:' : 'Correct:'} <strong class="text-emerald-700 dark:text-emerald-300">{rec.correctText}</strong></p>
            {/if}
            <p class="text-stone-600 dark:text-stone-400 leading-relaxed">{rq.explanation}</p>
          </div>
        </details>
      {/each}
    </div>
  </div>
{/if}
