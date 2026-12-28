<script context="module" lang="ts">
  export interface QuestionContext {
    blockId: string;
    title: string;
    fieldName?: string;
    intervalHint?: string;
  }
</script>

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
    prepareAttemptQuestions,
    quizAutoAdvance,
    type AnswerRecord
  } from '$lib/quiz';
  import { createEventDispatcher, onMount, onDestroy } from 'svelte';
  import CodeBlock from './CodeBlock.svelte';
  import { renderInline } from '$lib/richtext';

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
  /** Contexto opcional por questão (usado em /revisao para mostrar bloco/campo e previsão). */
  export let contexts: (QuestionContext | null)[] = [];
  /** Número da tentativa (0 = 1ª tentativa; >=1 embaralha ordem das questões e alternativas A–D). */
  export let attempt = 0;
  /** Prefixo estável para seed de embaralhamento (ex.: blockId ou data). */
  export let seedPrefix = '';
  /** Quando true (ex.: /revisao ou simulado), embaralha alternativas mesmo na tentativa 0. */
  export let shuffleOptionsOnFirst = false;

  const dispatch = createEventDispatcher<{
    finish: {
      score: number;
      correct: number;
      total: number;
      errors: number;
      results: boolean[];
      missedQids: string[];
    };
    review: void;
  }>();

  type Kind = NonNullable<QuizQuestion['kind']>;

  // Em retries (attempt >= 1), ordem das questões e alternativas A–D são embaralhadas
  // (D1-A: impede decoreba espacial "Q4 é C"). No reviewMode a ordem das questões
  // segue `contexts`, embaralhando só as opções.
  $: activeQuestions = reviewMode
    ? prepareAttemptQuestions(questions, 0, seedPrefix || 'rev', true)
    : prepareAttemptQuestions(questions, attempt, seedPrefix || 'quiz', shuffleOptionsOnFirst);

  let idx = 0;
  let selected: number | null = null;
  let order: string[] = [];
  let matchSel: Record<string, string> = {};
  let checked = false;
  let correctCount = 0;
  let finished = false;
  let answers: (AnswerRecord | null)[] = [];
  let startedAt = Date.now();
  let finishedAt: number | null = null;
  let reviewFilter: 'all' | 'errors' = 'all';
  /** Em tentativas reprovadas do quiz do bloco, gabarito exato fica oculto até o aluno optar por ver. */
  let revealedAnswers: Record<string, boolean> = {};
  function revealAnswer(qid: string) {
    revealedAnswers = { ...revealedAnswers, [qid]: true };
  }
  // Cronômetro ao vivo: `now` é o estado reativo que o template lê (Date.now()
  // direto no template não re-renderiza — bug clássico).
  let now = Date.now();
  let ticker: ReturnType<typeof setInterval> | null = null;

  // Inicializa `answers` e `order` sempre que `activeQuestions` mudar.
  let initSig = '';
  $: {
    const sig = `${attempt}:${activeQuestions.map((x) => x.id).join(',')}`;
    if (sig !== initSig) {
      initSig = sig;
      answers = activeQuestions.map(() => null);
      order =
        activeQuestions[0] && (activeQuestions[0].kind ?? 'multiple') === 'ordering'
          ? initialOrder(activeQuestions[0], attempt)
          : [];
    }
  }

  // Correção ativa de erro (2026-12-27):
  // - Resposta ERRADA nunca avança sozinha: pausa para o estudante ler a explicação causal
  //   e seguir no seu ritmo (Enter ou botão).
  // - Resposta CERTA abre anel suave de 3,5 s com pausa/retomada em 1 clique.
  const REVEAL_MS = 3500;
  const RING_RADIUS = 18;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
  let revealRemaining = 0;
  let revealPaused = false;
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
    revealPaused = false;
  }

  function runRevealTimer(initialMs: number) {
    if (revealTimer) clearInterval(revealTimer);
    const startWall = Date.now();
    revealRemaining = initialMs;
    revealTimer = setInterval(() => {
      revealRemaining = Math.max(0, initialMs - (Date.now() - startWall));
      if (revealRemaining <= 0) {
        stopReveal();
        next();
      }
    }, 40);
  }

  function startRevealCountdown() {
    stopReveal();
    // D1-A: auto-avanço fica desligado por padrão (só roda se aluno ligar em ⚙)
    // para que acertos no chute nunca escondam a explicação causal.
    if (reduceMotion || !$quizAutoAdvance) {
      revealRemaining = 0;
      return;
    }
    revealPaused = false;
    runRevealTimer(REVEAL_MS);
  }

  function toggleRevealPause() {
    if (!checked || !isCorrect || reduceMotion || !$quizAutoAdvance) return;
    if (revealPaused) {
      revealPaused = false;
      runRevealTimer(Math.max(600, revealRemaining));
    } else {
      revealPaused = true;
      if (revealTimer) clearInterval(revealTimer);
      revealTimer = null;
    }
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

  $: q = activeQuestions[idx];
  $: ctx = contexts[idx] ?? null;
  $: kind = (q?.kind ?? 'multiple') as Kind;
  $: isFourOption = kind === 'multiple' || kind === 'visual' || kind === 'editing';
  $: matchIds = (q?.pairs ?? []).map((p) => p.id);
  // $: com referências DIRETAS (nunca chamada de função no template:
  // o Svelte 5 não reavalia `disabled={!canCheck()}` — bug 2026-09-05)
  $: canCheckVal = canCheckAnswer(kind, order.length, matchIds, matchSel, selected);
  $: section = (() => {
    if (!q) return '';
    const explicit = (q as QuizQuestion & { section?: string }).section;
    if (explicit) return explicit;
    if (attempt >= 1) {
      const origIdx = questions.findIndex((item) => item.id === q.id);
      if (origIdx >= 0) return quizSection(origIdx, questions.length, $locale);
    }
    return quizSection(idx, activeQuestions.length, $locale);
  })();
  $: rights = q && kind === 'match' ? shuffledRights(q, attempt) : [];
  $: elapsedSec = Math.max(0, Math.round(((finishedAt ?? now) - startedAt) / 1000));
  $: elapsedLabel = `${String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:${String(elapsedSec % 60).padStart(2, '0')}`;
  $: countdownRatio = checked && isCorrect ? Math.max(0, Math.min(1, revealRemaining / REVEAL_MS)) : 0;
  $: ringOffset = RING_CIRCUMFERENCE * (1 - countdownRatio);
  $: countdownSecs = Math.max(0, Math.ceil(revealRemaining / 1000));
  $: showCountdown = checked && isCorrect && $quizAutoAdvance && !reduceMotion && (revealTimer !== null || revealPaused);

  function resetQuestion(nq: QuizQuestion | undefined) {
    selected = null;
    checked = false;
    matchSel = {};
    if (nq && (nq.kind ?? 'multiple') === 'ordering') order = initialOrder(nq, attempt);
    else order = [];
  }

  function choose(i: number) {
    if (checked || finished) return;
    selected = i;
    // Múltipla escolha, visual e editing respondem ao clicar na opção
    // (ordering e match usam Verificar).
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
    answers = answers.map((a, i) => (i === idx ? rec : a));
    if (rec.ok) {
      correctCount += 1;
      startRevealCountdown();
    } else {
      // Correção ativa: nunca rouba a explicação do erro da tela.
      stopReveal();
    }
  }

  // Teclado no quiz: 1–4/A–D escolhe em multiple/visual/editing; Enter confere/avança;
  // Espaço pausa/retoma o avanço automático quando acertou.
  function onQuizKey(e: KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey || finished || !q) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable]')) return;
    if (!checked && isFourOption) {
      const n = e.key >= '1' && e.key <= '4' ? Number(e.key) - 1 : 'abcd'.indexOf(e.key.toLowerCase());
      const opts = q.options ?? [];
      if (n >= 0 && n < opts.length) {
        choose(n);
        return;
      }
    }
    if (e.key === ' ' && checked && isCorrect && $quizAutoAdvance && !reduceMotion && target?.tagName !== 'BUTTON') {
      e.preventDefault();
      toggleRevealPause();
      return;
    }
    if (e.key === 'Enter' && target?.tagName !== 'BUTTON' && target?.tagName !== 'A') {
      e.preventDefault();
      if (!checked && canCheckVal) check();
      else if (checked) next();
    }
  }

  function next() {
    stopReveal();
    if (idx + 1 >= activeQuestions.length) {
      finished = true;
      finishedAt = Date.now();
      now = finishedAt;
      reviewFilter = 'all';
      if (ticker) {
        clearInterval(ticker);
        ticker = null;
      }
      const score = Math.round((correctCount / activeQuestions.length) * 100);
      const results = answers.map((a) => a?.ok ?? false);
      const missedQids = activeQuestions
        .filter((_, i) => !results[i])
        .map((item) => item.id);
      dispatch('finish', {
        score,
        correct: correctCount,
        total: activeQuestions.length,
        errors: activeQuestions.length - correctCount,
        results,
        missedQids
      });
    } else {
      idx += 1;
      resetQuestion(activeQuestions[idx]);
    }
  }

  export function restart() {
    stopReveal();
    idx = 0;
    correctCount = 0;
    finished = false;
    reviewFilter = 'all';
    revealedAnswers = {};
    answers = activeQuestions.map(() => null);
    startedAt = Date.now();
    now = startedAt;
    finishedAt = null;
    resetQuestion(activeQuestions[0]);
    startTicker();
  }

  $: finalScore = activeQuestions.length ? Math.round((correctCount / activeQuestions.length) * 100) : 0;
  $: errorCount = activeQuestions.length - correctCount;
  $: passed = finalScore >= PASS_SCORE;
  $: reviewRows = activeQuestions
    .map((rq, ri) => ({ rq, ri, rec: answers[ri], ctx: contexts[ri] ?? null }))
    .filter((row) => (reviewFilter === 'errors' ? row.rec?.ok === false : true));
</script>

<svelte:window on:keydown={onQuizKey} />

{#if activeQuestions.length === 0}
  <p class="text-sm text-stone-600 dark:text-stone-400">—</p>
{:else if !finished}
  <div>
    <!-- Progresso segmentado por questão: acerto, erro, atual e pendente -->
    <div class="flex items-center gap-2.5 mb-2">
      <div class="flex flex-1 items-center gap-1" aria-hidden="true">
        {#each activeQuestions as _, i}
          {@const ans = answers[i]}
          <span
            class="h-1.5 flex-1 rounded-full transition-colors duration-200
              {ans?.ok === true ? 'bg-emerald-600 dark:bg-emerald-500' : ''}
              {ans?.ok === false ? 'bg-red-600 dark:bg-red-500' : ''}
              {!ans && i === idx ? 'bg-amber-500' : ''}
              {!ans && i !== idx ? 'bg-stone-200 dark:bg-stone-800' : ''}"
          ></span>
        {/each}
      </div>
      <span class="mono text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">{idx + 1}/{activeQuestions.length}</span>
      <span class="mono text-[11px] text-stone-600 dark:text-stone-400 tabular-nums" aria-label={tt($locale, 'elapsed_time')}>⏱ {elapsedLabel}</span>
      {#if !reviewMode}
        <span class="mono hidden sm:inline text-[10px] uppercase tracking-[0.14em] text-stone-600 dark:text-stone-400 ring-1 ring-stone-300 dark:ring-stone-700 rounded-full px-2 py-0.5 whitespace-nowrap">
          {$locale === 'pt' ? '100% para domínio pleno' : '100% for full mastery'}
        </span>
      {/if}
    </div>

    {#if ctx}
      <div class="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200/80 bg-stone-100/60 px-3 py-1.5 dark:border-stone-800 dark:bg-white/[0.03]">
        <p class="mono min-w-0 truncate text-[10.5px] text-stone-600 dark:text-stone-400">
          {#if ctx.fieldName}<span>{ctx.fieldName} · </span>{/if}
          <a href={`/bloco/${ctx.blockId}`} class="font-semibold text-stone-800 underline underline-offset-2 hover:opacity-80 dark:text-stone-200">{ctx.title}</a>
        </p>
        {#if ctx.intervalHint}
          <span class="mono shrink-0 text-[10px] uppercase tracking-[0.12em] text-amber-700 dark:text-amber-200">{ctx.intervalHint}</span>
        {/if}
      </div>
    {:else}
      <p class="mono text-[10.5px] uppercase tracking-[0.18em] text-stone-600 dark:text-stone-400 mb-1">{section}</p>
    {/if}

    <h3 class="text-[16px] sm:text-lg font-semibold leading-snug mb-2.5">{@html renderInline(q.question)}</h3>

    {#if kind === 'visual' && q.image}
      <figure class="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 max-w-[460px] mb-2.5">
        <img src={q.image.src} alt={q.image.alt} loading="lazy" class="w-full max-h-[150px] sm:max-h-[200px] object-cover object-top" />
        {#if q.image.credit}
          <figcaption class="px-3 py-1 text-[10.5px] text-stone-600 dark:text-stone-400">
            {#if q.image.creditUrl && /^https:\/\//.test(q.image.creditUrl)}
              <a href={q.image.creditUrl} target="_blank" rel="noreferrer" class="underline underline-offset-2">{q.image.credit}</a>
            {:else}
              {q.image.credit}
            {/if}
          </figcaption>
        {/if}
      </figure>
    {/if}

    {#if kind === 'editing' && q.code}
      <div class="mb-2.5">
        <CodeBlock code={q.code} language={q.language} locale={$locale} />
      </div>
    {/if}

    {#if kind === 'ordering'}
      <ol class="grid gap-1.5">
        {#each order as item, i}
          <li class="flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-[14px] {checked ? 'border-stone-200 dark:border-stone-800 opacity-80' : 'border-stone-200 dark:border-stone-800 bg-transparent'}">
            <span class="mono text-[11px] text-stone-600 dark:text-stone-400 tabular-nums w-5">{i + 1}.</span>
            <span class="flex-1 min-w-0">{@html renderInline(item)}</span>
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
            <span class="min-w-0 flex-1 font-medium">{@html renderInline(p.left)}</span>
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
          {@const showRight = checked && i === q.correctIndex && (isCorrect || reviewMode)}
          {@const showWrong = checked && isSel && i !== q.correctIndex}
          <button
            on:click={() => choose(i)}
            disabled={checked}
            class="text-left rounded-xl border px-3 py-2.5 text-[14px] transition-colors disabled:cursor-default
              {showRight ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-stone-950' : ''}
              {showWrong ? 'border-red-600 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950 dark:text-red-200' : ''}
              {!checked && isSel ? 'border-stone-900 bg-stone-100 dark:border-stone-100 dark:bg-stone-800' : ''}
              {!checked && !isSel ? 'border-stone-200 bg-transparent hover:border-stone-400 dark:border-stone-800 dark:hover:border-stone-600' : ''}"
          >
            <span class="inline-flex items-start gap-2">
              <span class="mono mt-0.5 w-5 h-5 rounded border border-current flex items-center justify-center text-[10px] font-bold shrink-0 opacity-70">
                {String.fromCharCode(65 + i)}
              </span>
              <span>{@html renderInline(opt)}</span>
            </span>
          </button>
        {/each}
      </div>
    {/if}

    {#if checked && record}
      <div class="animate-pop-in mt-3 flex items-start gap-2.5">
        <div
          class="min-w-0 flex-1 rounded-xl border px-3.5 py-2.5 text-[13px] {record.ok ? 'border-emerald-600/50 bg-emerald-50 dark:bg-emerald-950/40' : 'border-red-600/50 bg-red-50 dark:bg-red-950/40'}"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 mb-0.5">
            <p class="font-semibold {record.ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">
              {record.ok
                ? ($locale === 'pt' ? '✓ Você acertou. Por quê:' : '✓ You got it right. Why:')
                : ($locale === 'pt' ? '✗ Você errou. Leia o porquê antes de seguir:' : '✗ You missed it. Read why before continuing:')}
            </p>
            {#if showCountdown}
              <button
                type="button"
                on:click={toggleRevealPause}
                class="mono rounded-full border border-emerald-700/30 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-emerald-800 hover:bg-emerald-600/10 dark:border-emerald-400/30 dark:text-emerald-200"
              >
                {revealPaused
                  ? ($locale === 'pt' ? '▶ Retomar' : '▶ Resume')
                  : ($locale === 'pt' ? '⏸ Pausar' : '⏸ Pause')}
              </button>
            {/if}
          </div>
          <p class="leading-relaxed text-stone-700 dark:text-stone-300">{@html renderInline(q.explanation)}</p>
          {#if !record.ok}
            <div class="mt-2 flex flex-wrap gap-2">
              {#if ctx}
                <a
                  href={`/bloco/${ctx.blockId}`}
                  class="rounded-lg border border-red-600/40 dark:border-red-500/40 text-red-800 dark:text-red-200 text-[12px] font-semibold px-3 py-1.5 hover:bg-red-600/10 transition-colors"
                >
                  📖 {$locale === 'pt' ? `Reabrir ${ctx.title}` : `Reopen ${ctx.title}`} →
                </a>
              {:else}
                <button
                  type="button"
                  on:click={() => dispatch('review')}
                  class="rounded-lg border border-red-600/40 dark:border-red-500/40 text-red-800 dark:text-red-200 text-[12px] font-semibold px-3 py-1.5 hover:bg-red-600/10 transition-colors"
                >
                  📖 {reviewLabel}
                </button>
              {/if}
            </div>
          {/if}
        </div>
        {#if showCountdown}
          <button
            type="button"
            on:click={toggleRevealPause}
            class="relative grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-stone-200/50 dark:hover:bg-white/5 transition-colors"
            title={revealPaused ? ($locale === 'pt' ? 'Retomar avanço' : 'Resume countdown') : ($locale === 'pt' ? 'Pausar avanço' : 'Pause countdown')}
            aria-label={revealPaused
              ? ($locale === 'pt' ? 'Avanço pausado' : 'Auto-advance paused')
              : ($locale === 'pt' ? `Próxima questão em ${countdownSecs} s` : `Next question in ${countdownSecs} s`)}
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
                class="stroke-emerald-600 dark:stroke-emerald-400"
                stroke-dasharray={RING_CIRCUMFERENCE}
                stroke-dashoffset={ringOffset}
              />
            </svg>
            <span class="mono absolute text-[11px] font-bold tabular-nums text-stone-700 dark:text-stone-200" aria-hidden="true">
              {revealPaused ? '⏸' : countdownSecs}
            </span>
          </button>
        {/if}
      </div>
    {/if}

    <div class="mt-3 flex gap-2">
      {#if !checked && (kind === 'ordering' || kind === 'match')}
        <button
          on:click={() => check()}
          disabled={!canCheckVal}
          class="flex-1 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm py-2.5 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >{tt($locale, 'check_answer')}</button>
      {:else if checked}
        <button
          on:click={next}
          class="flex-1 rounded-xl {isCorrect ? 'border border-stone-900 dark:border-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800' : 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 hover:opacity-90'} font-semibold text-sm py-2.5 transition-all"
        >{idx + 1 >= activeQuestions.length ? tt($locale, 'finish') : tt($locale, 'next')} →</button>
      {/if}
    </div>
    {#if isFourOption}
      <p class="mono mt-1.5 text-center text-[10px] uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500">
        1–4 / A–D {$locale === 'pt' ? 'responde' : 'answers'} · {!$quizAutoAdvance || reduceMotion
          ? ($locale === 'pt' ? 'Enter avança no seu ritmo' : 'Enter advances at your pace')
          : ($locale === 'pt' ? 'erro pausa · acerto avança em 3,5 s (Espaço pausa)' : 'wrong pauses · right advances in 3.5 s (Space pauses)')}
      </p>
    {/if}
  </div>
{:else}
  <!-- Certificação do tópico: nota + tempo + revisão com erros expandidos -->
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
    <p class="text-sm text-stone-600 dark:text-stone-400 mt-1 tabular-nums">{correctCount}/{activeQuestions.length} {$locale === 'pt' ? 'corretas' : 'correct'} · ⏱ {elapsedLabel}</p>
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
    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
      <p class="font-bold text-sm">{$locale === 'pt' ? 'Revisão do quiz' : 'Quiz review'}</p>
      {#if errorCount > 0}
        <div class="inline-flex rounded-lg border border-stone-300 p-0.5 text-[11.5px] dark:border-stone-700" role="group" aria-label={$locale === 'pt' ? 'Filtrar revisão' : 'Filter review'}>
          <button
            type="button"
            on:click={() => (reviewFilter = 'errors')}
            aria-pressed={reviewFilter === 'errors'}
            class="rounded-md px-2.5 py-1 font-semibold transition-colors {reviewFilter === 'errors' ? 'bg-red-600 text-white' : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'}"
          >
            {$locale === 'pt' ? `Só erros (${errorCount})` : `Errors only (${errorCount})`}
          </button>
          <button
            type="button"
            on:click={() => (reviewFilter = 'all')}
            aria-pressed={reviewFilter === 'all'}
            class="rounded-md px-2.5 py-1 font-semibold transition-colors {reviewFilter === 'all' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'}"
          >
            {$locale === 'pt' ? `Todas (${activeQuestions.length})` : `All (${activeQuestions.length})`}
          </button>
        </div>
      {/if}
    </div>
    <div class="grid gap-2 text-left">
      {#each reviewRows as { rq, ri, rec, ctx: rctx } (rq.id)}
        <details
          open={rec?.ok === false}
          class="rounded-xl border {rec?.ok === false ? 'border-red-600/40 bg-red-50/40 dark:border-red-500/40 dark:bg-red-950/20' : 'border-stone-200 dark:border-stone-800'} px-4 py-3"
        >
          <summary class="text-sm font-medium cursor-pointer leading-snug">
            <span class="mr-1.5 {rec?.ok === false ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}">{rec?.ok === false ? '✗' : '✓'}</span>{ri + 1}. {@html renderInline(rq.question)}
          </summary>
          <div class="mt-2 text-[13px] space-y-1">
            {#if rctx}
              <p class="mono text-[11px] text-stone-500 dark:text-stone-400">
                <a href={`/bloco/${rctx.blockId}`} class="underline underline-offset-2 hover:text-stone-900 dark:hover:text-stone-100">{rctx.title}</a>
                {#if rctx.fieldName} · {rctx.fieldName}{/if}
              </p>
            {/if}
            <p class="text-stone-600 dark:text-stone-400">{$locale === 'pt' ? 'Sua resposta:' : 'Your answer:'} <strong class={rec?.ok === false ? 'text-red-700 dark:text-red-300' : 'text-emerald-700 dark:text-emerald-300'}>{@html renderInline(rec?.userText ?? '—')}</strong></p>
            {#if rec && !rec.ok}
              {#if passed || reviewMode || revealedAnswers[rq.id]}
                <p class="text-stone-600 dark:text-stone-400">{$locale === 'pt' ? 'Correta:' : 'Correct:'} <strong class="text-emerald-700 dark:text-emerald-300">{@html renderInline(rec.correctText)}</strong></p>
              {:else}
                <p class="text-stone-600 dark:text-stone-400">
                  <button
                    type="button"
                    on:click={() => revealAnswer(rq.id)}
                    class="underline underline-offset-2 text-amber-800 dark:text-amber-300 hover:opacity-80 font-medium"
                  >
                    {$locale === 'pt' ? 'Ver resposta correta (só para conferência)' : 'Reveal correct answer (study check)'}
                  </button>
                </p>
              {/if}
            {/if}
            <p class="text-stone-600 dark:text-stone-400 leading-relaxed">{@html renderInline(rq.explanation)}</p>
          </div>
        </details>
      {/each}
    </div>
  </div>
{/if}
