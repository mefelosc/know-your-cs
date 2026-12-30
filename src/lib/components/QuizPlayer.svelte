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
  /** Modo tela cheia imersivo (ex.: /bloco/[id]?tab=quiz). */
  export let immersive = false;
  /** Rótulo do botão de retorno na barra única do topo; quando vazio, exibe `kicker`. */
  export let backLabel = '';
  /** Título opcional do bloco exibido discretamente ao lado do retorno em telas largas. */
  export let blockTitle = '';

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
  $: compactQuestion = kind === 'editing' || kind === 'visual' || (q?.question?.length ?? 0) > 135;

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
  <p class="px-5 py-8 text-center text-sm text-stone-600 dark:text-stone-400">—</p>
{:else}
  <div class="flex w-full flex-col {immersive ? 'min-h-dvh flex-1' : ''}">
    <!-- Barra superior única: retorno + progresso segmentado + contagem/tempo -->
    <div class="border-b border-stone-200 dark:border-stone-800 {immersive ? 'bg-stone-50/95 dark:bg-stone-950/95' : 'bg-[#faf6ee]/60 dark:bg-stone-900/40'}">
      <div class="mx-auto flex w-full items-center gap-3 sm:gap-5 px-4 sm:px-6 lg:px-8 py-3 {immersive ? 'max-w-[84rem]' : ''}">
        <div class="flex min-w-0 items-center gap-2.5 shrink-0">
          {#if backLabel}
            <button
              type="button"
              on:click={() => dispatch('review')}
              class="mono inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[0.71875rem] font-semibold uppercase tracking-[0.08em] text-stone-600 transition-colors hover:bg-stone-200/60 hover:text-stone-950 dark:text-stone-400 dark:hover:bg-white/5 dark:hover:text-stone-100 whitespace-nowrap"
            >
              <span aria-hidden="true">←</span>
              <span>{backLabel}</span>
            </button>
            {#if blockTitle}
              <span class="hidden xl:inline max-w-[16rem] truncate text-[0.8125rem] text-stone-500 dark:text-stone-400">· {blockTitle}</span>
            {/if}
          {:else if kicker}
            <span class="mono hidden sm:inline text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 whitespace-nowrap">{kicker}</span>
          {/if}
        </div>

        <div class="mx-auto flex flex-1 max-w-[26rem] items-center gap-1.5" aria-hidden="true">
          {#each activeQuestions as _, i}
            {@const ans = answers[i]}
            <span
              class="h-1.5 flex-1 rounded-full transition-colors duration-200
                {ans?.ok === true ? 'bg-emerald-600 dark:bg-emerald-500' : ''}
                {ans?.ok === false ? 'bg-red-600 dark:bg-red-500' : ''}
                {!ans && !finished && i === idx ? 'bg-amber-500' : ''}
                {!ans && (finished || i !== idx) ? 'bg-stone-200 dark:bg-stone-800' : ''}"
            ></span>
          {/each}
        </div>

        <div class="mono flex shrink-0 items-center gap-2.5 sm:gap-3 text-[0.71875rem] text-stone-600 dark:text-stone-400 tabular-nums whitespace-nowrap">
          <span>{Math.min(idx + 1, activeQuestions.length)}/{activeQuestions.length}</span>
          <span aria-label={tt($locale, 'elapsed_time')}>⏱ {elapsedLabel}</span>
          {#if !reviewMode}
            <span class="hidden md:inline-flex items-center rounded-full border border-stone-300 px-2.5 py-0.5 text-[0.625rem] uppercase tracking-[0.12em] text-stone-600 dark:border-stone-700 dark:text-stone-400">
              {$locale === 'pt' ? '100% domínio' : '100% mastery'}
            </span>
          {/if}
        </div>
      </div>
    </div>

    {#if !finished}
      <!-- Palco da questão: coluna principal centralizada + drawer lateral ao responder -->
      <div class="mx-auto flex w-full flex-1 flex-col lg:flex-row min-h-0 {immersive ? 'max-w-[84rem]' : 'min-h-[30rem] lg:min-h-[34rem]'}">
        <div class="flex flex-1 flex-col items-center justify-center min-w-0 px-5 sm:px-8 lg:px-10 py-6 sm:py-8 lg:py-10">
          <div class="w-full max-w-[46rem] text-center">
            {#if ctx}
              <div class="mx-auto mb-3 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-stone-200/90 bg-stone-100/70 px-3.5 py-1 dark:border-stone-800 dark:bg-white/[0.03]">
                <p class="mono min-w-0 truncate text-[0.6875rem] text-stone-600 dark:text-stone-400">
                  {#if ctx.fieldName}<span>{ctx.fieldName} · </span>{/if}
                  <a href={`/bloco/${ctx.blockId}`} class="font-semibold text-stone-800 underline underline-offset-2 hover:opacity-80 dark:text-stone-200">{ctx.title}</a>
                </p>
                {#if ctx.intervalHint}
                  <span class="mono shrink-0 text-[0.625rem] uppercase tracking-[0.12em] text-amber-700 dark:text-amber-200">{ctx.intervalHint}</span>
                {/if}
              </div>
            {/if}

            <p class="mono text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">{section}</p>

            <h3 class="quiz-question serif mx-auto mt-2.5 max-w-[38rem] text-balance leading-[1.12] text-stone-950 dark:text-stone-50 {compactQuestion ? 'text-[1.45rem] sm:text-[1.75rem] lg:text-[2rem]' : 'text-[1.75rem] sm:text-[2.15rem] lg:text-[2.45rem]'}">{@html renderInline(q.question)}</h3>

            {#if kind === 'visual' && q.image}
              <figure class="mt-4 mx-auto max-w-[26rem] rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 text-left">
                <img src={q.image.src} alt={q.image.alt} loading="lazy" class="w-full max-h-[11rem] sm:max-h-[13rem] object-cover object-top" />
                {#if q.image.credit}
                  <figcaption class="px-3 py-1.5 text-[0.6875rem] text-stone-600 dark:text-stone-400">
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
              <div class="mt-4 mx-auto max-w-[40rem] text-left max-h-[14rem] overflow-y-auto rounded-xl">
                <CodeBlock code={q.code} language={q.language} locale={$locale} />
              </div>
            {/if}

            {#if kind === 'ordering'}
              <ol class="mt-6 mx-auto max-w-[40rem] grid gap-2 text-left">
                {#each order as item, i}
                  <li class="flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-[0.9375rem] {checked ? 'border-stone-200/80 dark:border-stone-800/80 opacity-85' : 'border-stone-200 bg-[#faf6ee]/75 dark:border-stone-800 dark:bg-stone-900/55'}">
                    <span class="mono w-5 shrink-0 text-[0.71875rem] font-bold text-amber-700 dark:text-amber-200 tabular-nums">{i + 1}.</span>
                    <span class="flex-1 min-w-0 leading-snug">{@html renderInline(item)}</span>
                    {#if !checked}
                      <span class="flex gap-1.5 shrink-0">
                        <button type="button" on:click={() => moveItem(i, -1)} disabled={i === 0} aria-label={tt($locale, 'move_up')} class="mono w-8 h-8 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-stone-500 disabled:opacity-30 transition-colors">↑</button>
                        <button type="button" on:click={() => moveItem(i, 1)} disabled={i === order.length - 1} aria-label={tt($locale, 'move_down')} class="mono w-8 h-8 rounded-lg border border-stone-300 dark:border-stone-700 hover:border-stone-500 disabled:opacity-30 transition-colors">↓</button>
                      </span>
                    {/if}
                  </li>
                {/each}
              </ol>
              {#if !checked}
                <div class="mt-5 flex flex-col items-center gap-2">
                  <button
                    type="button"
                    on:click={() => check()}
                    disabled={!canCheckVal}
                    class="w-full sm:w-auto sm:min-w-[14rem] rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950 font-bold text-[0.90625rem] px-6 py-3 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                  >{tt($locale, 'check_answer')}</button>
                  <p class="mono text-[0.6875rem] uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500">{$locale === 'pt' ? 'Ordene com ↑ ↓' : 'Order with ↑ ↓'}</p>
                </div>
              {/if}
            {:else if kind === 'match'}
              <div class="mt-6 mx-auto max-w-[40rem] grid gap-2 text-left">
                {#each q.pairs ?? [] as p}
                  <label class="flex min-w-0 flex-col gap-2 rounded-2xl border border-stone-200 bg-[#faf6ee]/75 px-4 py-3 text-[0.9375rem] sm:flex-row sm:items-center sm:gap-3 dark:border-stone-800 dark:bg-stone-900/55 {checked ? 'opacity-85' : ''}">
                    <span class="min-w-0 flex-1 font-medium leading-snug">{@html renderInline(p.left)}</span>
                    <span class="hidden sm:inline text-stone-500 dark:text-stone-400">=</span>
                    <select
                      bind:value={matchSel[p.id]}
                      disabled={checked}
                      aria-label={p.left}
                      class="w-full min-w-0 max-w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-stone-950/70 px-3 py-1.5 text-[0.875rem] sm:w-auto sm:flex-1"
                    >
                      <option value="">···</option>
                      {#each rights as r}
                        <option value={r.right}>{r.right}</option>
                      {/each}
                    </select>
                  </label>
                {/each}
              </div>
              {#if !checked}
                <div class="mt-5 flex justify-center">
                  <button
                    type="button"
                    on:click={() => check()}
                    disabled={!canCheckVal}
                    class="w-full sm:w-auto sm:min-w-[14rem] rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950 font-bold text-[0.90625rem] px-6 py-3 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                  >{tt($locale, 'check_answer')}</button>
                </div>
              {/if}
            {:else}
              <div class="mt-6 sm:mt-8 grid gap-3 sm:gap-3.5 lg:gap-4 sm:grid-cols-2 text-left">
                {#each q.options ?? [] as opt, i}
                  {@const isSel = selected === i}
                  {@const showRight = checked && i === q.correctIndex && (isCorrect || reviewMode)}
                  {@const showWrong = checked && isSel && i !== q.correctIndex}
                  {@const isMuted = checked && !showRight && !showWrong}
                  <button
                    type="button"
                    on:click={() => choose(i)}
                    disabled={checked}
                    class="rounded-2xl border p-4 sm:p-5 flex flex-col gap-2 text-left transition-all duration-150 disabled:cursor-default
                      {showRight ? 'border-emerald-600 bg-emerald-600/12 text-stone-950 dark:border-emerald-500 dark:bg-emerald-500/15 dark:text-stone-50' : ''}
                      {showWrong ? 'border-red-600 bg-red-500/10 text-stone-950 dark:border-red-500 dark:bg-red-500/15 dark:text-stone-50' : ''}
                      {isMuted ? 'border-stone-200/70 bg-transparent opacity-45 dark:border-stone-800/70' : ''}
                      {!checked && isSel ? 'border-stone-900 bg-stone-100 dark:border-stone-100 dark:bg-stone-800' : ''}
                      {!checked && !isSel ? 'border-stone-200 bg-[#faf6ee]/75 hover:border-stone-400 hover:bg-[#f1eadd]/80 hover:-translate-y-0.5 dark:border-stone-800 dark:bg-stone-900/55 dark:hover:border-stone-600 dark:hover:bg-stone-900' : ''}"
                  >
                    <span class="mono text-[0.6875rem] font-bold uppercase tracking-[0.14em]
                      {showRight ? 'text-emerald-700 dark:text-emerald-300' : ''}
                      {showWrong ? 'text-red-700 dark:text-red-300' : ''}
                      {!showRight && !showWrong ? 'text-amber-700 dark:text-amber-200' : ''}">
                      {showRight ? '✓ ' : showWrong ? '✗ ' : ''}{$locale === 'pt' ? 'Opção' : 'Option'} {String.fromCharCode(65 + i)}
                    </span>
                    <span class="text-[0.9375rem] sm:text-[0.96875rem] font-medium leading-[1.45]">{@html renderInline(opt)}</span>
                  </button>
                {/each}
              </div>
              {#if !checked}
                <p class="mono mt-6 text-center text-[0.6875rem] uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500">
                  1–4 / A–D {$locale === 'pt' ? 'responde' : 'answers'} · {!$quizAutoAdvance || reduceMotion
                    ? ($locale === 'pt' ? 'explicação abre ao lado sem empurrar a tela' : 'explanation opens beside without shifting')
                    : ($locale === 'pt' ? 'erro pausa · acerto avança em 3,5 s (Espaço pausa)' : 'wrong pauses · right advances in 3.5 s (Space pauses)')}
                </p>
              {/if}
            {/if}
          </div>
        </div>

        {#if checked && record}
          <aside
            role="status"
            aria-live="polite"
            aria-atomic="true"
            class="f-drawer-in flex w-full shrink-0 flex-col justify-between gap-6 p-5 sm:p-6 lg:w-[22rem] xl:w-[24rem] lg:p-7
              {immersive ? 'border-t lg:my-6 lg:mr-6 lg:rounded-3xl lg:border' : 'border-t lg:border-t-0 lg:border-l'}
              {record.ok
                ? 'border-emerald-600/35 bg-emerald-50/85 dark:border-emerald-500/30 dark:bg-emerald-950/35'
                : 'border-red-600/35 bg-red-50/85 dark:border-red-500/30 dark:bg-red-950/35'}"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <p class="mono text-[0.6875rem] font-bold uppercase tracking-[0.18em] {record.ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}">
                  {record.ok
                    ? ($locale === 'pt' ? '✓ Acertou' : '✓ Correct')
                    : ($locale === 'pt' ? '✗ Errou' : '✗ Missed')}
                </p>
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
                    <span class="mono absolute text-[0.6875rem] font-bold tabular-nums text-stone-700 dark:text-stone-200" aria-hidden="true">
                      {revealPaused ? '⏸' : countdownSecs}
                    </span>
                  </button>
                {/if}
              </div>

              <h4 class="serif mt-2 text-[1.75rem] lg:text-[2rem] leading-[1.08] text-stone-950 dark:text-stone-50">
                {record.ok
                  ? ($locale === 'pt' ? 'Mecanismo entendido.' : 'Mechanism understood.')
                  : ($locale === 'pt' ? 'Vale revisar este ponto.' : 'Worth revisiting this point.')}
              </h4>

              <p class="mt-3.5 text-[0.90625rem] leading-[1.68] text-stone-700 dark:text-stone-200">
                {@html renderInline(q.explanation)}
              </p>
            </div>

            <div class="grid gap-2.5">
              <button
                type="button"
                on:click={next}
                class="w-full rounded-xl bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950 font-bold text-[0.90625rem] px-5 py-3 hover:opacity-90 transition-opacity"
              >
                {idx + 1 >= activeQuestions.length ? tt($locale, 'finish') : ($locale === 'pt' ? 'Próxima questão' : 'Next question')} →
              </button>

              {#if !record.ok}
                {#if ctx}
                  <a
                    href={`/bloco/${ctx.blockId}`}
                    class="w-full rounded-xl border border-red-600/40 dark:border-red-500/40 text-red-800 dark:text-red-200 text-center text-[0.8125rem] font-semibold px-4 py-2.5 hover:bg-red-600/10 transition-colors"
                  >
                    📖 {$locale === 'pt' ? `Reabrir ${ctx.title}` : `Reopen ${ctx.title}`} →
                  </a>
                {:else}
                  <button
                    type="button"
                    on:click={() => dispatch('review')}
                    class="w-full rounded-xl border border-red-600/40 dark:border-red-500/40 text-red-800 dark:text-red-200 text-[0.8125rem] font-semibold px-4 py-2.5 hover:bg-red-600/10 transition-colors"
                  >
                    📖 {reviewLabel}
                  </button>
                {/if}
              {/if}

              {#if showCountdown}
                <button
                  type="button"
                  on:click={toggleRevealPause}
                  class="w-full rounded-xl border border-emerald-700/35 px-4 py-2 text-[0.75rem] font-semibold text-emerald-800 hover:bg-emerald-600/10 dark:border-emerald-400/30 dark:text-emerald-200 transition-colors"
                >
                  {revealPaused
                    ? ($locale === 'pt' ? '▶ Retomar avanço' : '▶ Resume auto-advance')
                    : ($locale === 'pt' ? '⏸ Pausar avanço' : '⏸ Pause auto-advance')}
                </button>
              {/if}

              <p class="mono text-center text-[0.65625rem] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                {showCountdown
                  ? ($locale === 'pt' ? 'Enter avança · Espaço pausa' : 'Enter advances · Space pauses')
                  : ($locale === 'pt' ? 'Enter avança' : 'Enter advances')}
              </p>
            </div>
          </aside>
        {/if}
      </div>
    {:else}
      <!-- Certificação do tópico: nota + tempo + revisão com erros expandidos -->
      <div class="mx-auto w-full max-w-[48rem] px-5 sm:px-8 py-8 sm:py-10">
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
          <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{kicker || ($locale === 'pt' ? 'Quiz do bloco' : 'Block quiz')}</p>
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
              <div class="inline-flex rounded-lg border border-stone-300 p-0.5 text-[0.71875rem] dark:border-stone-700" role="group" aria-label={$locale === 'pt' ? 'Filtrar revisão' : 'Filter review'}>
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
                <div class="mt-2 text-[0.8125rem] space-y-1">
                  {#if rctx}
                    <p class="mono text-[0.6875rem] text-stone-500 dark:text-stone-400">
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
      </div>
    {/if}
  </div>
{/if}

<style>
  .quiz-question :global(code) {
    font-size: 0.68em;
    vertical-align: 0.06em;
    padding: 0.08em 0.35em;
  }
  .quiz-question :global(.katex) {
    font-size: 0.82em;
  }
</style>
