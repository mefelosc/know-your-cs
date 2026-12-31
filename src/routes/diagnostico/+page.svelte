<script lang="ts">
  import { goto } from '$app/navigation';
  import { locale } from '$lib/i18n';
  import { getField, fieldLabel } from '$lib/fields';
  import { setFreeNav } from '$lib/freeNav';
  import { renderInline } from '$lib/richtext';
  import { DEFAULT_OG_IMAGE, canonicalUrl } from '$lib/site';

  const DIAG_CANONICAL = canonicalUrl('/diagnostico');
  import {
    DIAGNOSTIC_QUESTIONS,
    diagnosticResult,
    saveDiagnosticAnswers,
    resetDiagnostic,
    scoreDiagnostic
  } from '$lib/diagnostic';

  $: pt = $locale === 'pt';

  let stepIdx = 0;
  let draftAnswers: Record<string, number> = {};
  let taking = false;

  $: saved = $diagnosticResult;
  $: showReport = !taking && saved !== null;
  $: report = saved ? scoreDiagnostic(saved.answers) : null;
  $: currentQ = DIAGNOSTIC_QUESTIONS[stepIdx];
  $: progressPct = Math.round(((stepIdx + 1) / DIAGNOSTIC_QUESTIONS.length) * 100);

  function startFresh() {
    draftAnswers = {};
    stepIdx = 0;
    taking = true;
  }

  function pickOption(choice: number) {
    if (!currentQ) return;
    draftAnswers = { ...draftAnswers, [currentQ.id]: choice };
    if (stepIdx < DIAGNOSTIC_QUESTIONS.length - 1) {
      stepIdx += 1;
    } else {
      saveDiagnosticAnswers(draftAnswers);
      taking = false;
    }
  }

  function openRecommendedField(fieldId: string) {
    setFreeNav(true);
    goto(`/campo/${fieldId}`);
  }

  function clearAndRestart() {
    resetDiagnostic();
    startFresh();
  }
</script>

<svelte:head>
  <title>{pt ? 'Diagnóstico de lacunas · Know Your CS' : 'Gap diagnostic · Know Your CS'}</title>
  <link rel="canonical" href={DIAG_CANONICAL} />
  <meta
    name="description"
    content={pt
      ? 'Diagnóstico rápido de 15 questões em 5 pilares para mapear suas lacunas em Ciência da Computação.'
      : 'Quick 15-question diagnostic across 5 pillars to map your Computer Science gaps.'}
  />
  <meta property="og:title" content={pt ? 'Diagnóstico de lacunas · Know Your CS' : 'Gap diagnostic · Know Your CS'} />
  <meta
    property="og:description"
    content={pt
      ? 'Diagnóstico rápido de 15 questões em 5 pilares para mapear suas lacunas em Ciência da Computação.'
      : 'Quick 15-question diagnostic across 5 pillars to map your Computer Science gaps.'}
  />
  <meta property="og:url" content={DIAG_CANONICAL} />
  <meta property="og:image" content={DEFAULT_OG_IMAGE} />
  <meta name="twitter:title" content={pt ? 'Diagnóstico de lacunas · Know Your CS' : 'Gap diagnostic · Know Your CS'} />
  <meta
    name="twitter:description"
    content={pt
      ? 'Diagnóstico rápido de 15 questões em 5 pilares para mapear suas lacunas em Ciência da Computação.'
      : 'Quick 15-question diagnostic across 5 pillars to map your Computer Science gaps.'}
  />
  <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
</svelte:head>

<div class="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:pt-12">
  {#if !taking && !showReport}
    <!-- Abertura limpa: 2 caminhos claros (iniciante vs profissional com lacunas) -->
    <p class="mono text-[0.6875rem] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">
      {pt ? 'Mapa rápido de lacunas · 15 questões · ~4 min' : 'Quick gap map · 15 questions · ~4 min'}
    </p>
    <h1 class="serif mt-2.5 text-4xl sm:text-5xl leading-[1.03]">
      {pt ? 'Descubra exatamente onde estão seus buracos em CC.' : 'Find out exactly where your CS gaps are.'}
    </h1>
    <p class="mt-4 max-w-2xl text-[0.96875rem] leading-relaxed text-stone-600 dark:text-stone-300">
      {pt
        ? 'Se você já programa ou faz faculdade e quer ir direto ao que falta, responda 15 perguntas técnicas reais sobre os 5 pilares da computação. Sem chute: tem botão "Não sei" em todas.'
        : 'If you already code or study CS and want to go straight to what is missing, answer 15 real technical questions across the 5 pillars of computing. No guessing: every question has an "I don’t know" button.'}
    </p>

    <div class="mt-7 rounded-2xl border border-stone-200 bg-[#faf6ee]/80 p-5 dark:border-stone-800 dark:bg-stone-900/45">
      <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
        {pt ? 'O que o diagnóstico faz (e o que não faz)' : 'What this diagnostic does (and does not do)'}
      </p>
      <ul class="mt-2.5 list-disc space-y-1.5 pl-5 text-[0.875rem] leading-relaxed text-stone-700 dark:text-stone-300">
        <li>{pt ? 'Avalia 5 pilares reais: Hardware/C, Algoritmos/Teoria, Sistemas/SO/SQL/Segurança, Engenharia/Distribuídos e IA/Fronteira.' : 'Tests 5 real pillars: Hardware/C, Algorithms/Theory, Systems/OS/SQL/Security, Engineering/Distributed and AI/Frontier.'}</li>
        <li>{pt ? 'Monta sua lista prioritária de campos e oferece 1 clique para ligar Navegação livre e pular direto para as lacunas.' : 'Builds your priority list of fields and offers 1 click to turn on Free navigation and jump straight to your gaps.'}</li>
        <li>{pt ? 'Não falsifica seu % de domínio no atlas: cada bloco continua marcando concluído só com 100% no quiz próprio.' : 'Never fakes your mastery %: each block still counts as completed only with 100% on its own quiz.'}</li>
      </ul>
    </div>

    <div class="mt-7 flex flex-wrap items-center gap-3">
      <button
        type="button"
        on:click={startFresh}
        class="rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
      >
        {pt ? 'Começar diagnóstico (15 questões)' : 'Start diagnostic (15 questions)'} →
      </button>
      <a
        href="/bloco/por-que-computar"
        class="rounded-xl border border-stone-300 px-5 py-3.5 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-100/70 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-white/5"
      >
        {pt ? 'Prefiro começar do zero absoluto' : 'I prefer starting from absolute zero'}
      </a>
    </div>

  {:else if taking && currentQ}
    <!-- Fluxo da questão atual -->
    <div class="flex items-center justify-between gap-3">
      <p class="mono text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200 tabular-nums">
        {pt ? 'Questão' : 'Question'} {stepIdx + 1} / {DIAGNOSTIC_QUESTIONS.length}
      </p>
      <button
        type="button"
        on:click={() => (taking = false)}
        class="text-xs font-medium text-stone-500 underline underline-offset-4 hover:text-stone-900 dark:hover:text-stone-100"
      >{pt ? 'Sair' : 'Exit'}</button>
    </div>

    <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
      <div class="h-full rounded-full bg-stone-900 transition-all duration-200 dark:bg-stone-100" style="width: {progressPct}%"></div>
    </div>

    <div class="mt-6 rounded-3xl border border-stone-200 bg-[#faf6ee]/80 p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900/45">
      <h1 class="serif text-2xl sm:text-[1.85rem] leading-snug text-stone-950 dark:text-stone-50">
        {@html renderInline(currentQ.question[$locale])}
      </h1>

      <div class="mt-6 grid gap-2.5">
        {#each currentQ.options[$locale] as opt, oi}
          <button
            type="button"
            on:click={() => pickOption(oi)}
            class="flex items-start gap-3 rounded-xl border border-stone-200 bg-white/90 px-4 py-3.5 text-left text-[0.90625rem] leading-snug transition-colors hover:border-stone-500 hover:bg-stone-100/70 dark:border-stone-800 dark:bg-stone-950/70 dark:hover:border-stone-500 dark:hover:bg-white/[0.04]"
          >
            <span class="mono mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border border-stone-300 text-[0.625rem] font-bold text-stone-600 dark:border-stone-700 dark:text-stone-400">
              {String.fromCharCode(65 + oi)}
            </span>
            <span>{@html renderInline(opt)}</span>
          </button>
        {/each}
      </div>

      <div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4 dark:border-stone-800">
        <button
          type="button"
          on:click={() => (stepIdx = Math.max(0, stepIdx - 1))}
          disabled={stepIdx === 0}
          class="text-xs font-semibold text-stone-600 disabled:opacity-30 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white"
        >← {pt ? 'Anterior' : 'Previous'}</button>
        <button
          type="button"
          on:click={() => pickOption(-1)}
          class="rounded-lg border border-dashed border-stone-400 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-200/50 dark:border-stone-600 dark:text-stone-300 dark:hover:bg-white/5"
        >
          {pt ? 'Não sei / prefiro não chutar →' : 'I don’t know / skip without guessing →'}
        </button>
      </div>
    </div>

  {:else if report && saved}
    <!-- Resultado do mapa de lacunas -->
    <div class="flex flex-wrap items-baseline justify-between gap-3">
      <div>
        <p class="mono text-[0.6875rem] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">
          {pt ? 'Seu mapa de lacunas' : 'Your gap map'} · {report.totalCorrect}/{report.totalQuestions}
        </p>
        <h1 class="serif mt-1.5 text-4xl sm:text-5xl leading-[1.03]">
          {#if report.recommendedFieldIds.length === 0}
            {pt ? 'Base muito sólida nos 5 pilares.' : 'Very solid base across all 5 pillars.'}
          {:else}
            {pt ? 'Onde focar primeiro.' : 'Where to focus first.'}
          {/if}
        </h1>
      </div>
      <button
        type="button"
        on:click={clearAndRestart}
        class="rounded-xl border border-stone-300 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-white/5"
      >↺ {pt ? 'Refazer diagnóstico' : 'Retake diagnostic'}</button>
    </div>

    <!-- 5 pilares -->
    <section class="mt-7 grid gap-3 sm:grid-cols-5" aria-label={pt ? 'Resultado por pilar' : 'Results by pillar'}>
      {#each report.pillars as ps (ps.pillar.id)}
        {@const pct = Math.round((ps.correct / ps.total) * 100)}
        <div class="rounded-2xl border p-4 {ps.status === 'gap'
          ? 'border-amber-600/50 bg-amber-500/[0.08]'
          : ps.status === 'partial'
            ? 'border-stone-300 bg-[#faf6ee]/80 dark:border-stone-700 dark:bg-stone-900/50'
            : 'border-stone-300 bg-[#faf6ee] dark:border-stone-700 dark:bg-stone-900/60'}">
          <p class="mono text-[0.625rem] font-bold uppercase tracking-[0.14em] {ps.status === 'gap'
            ? 'text-amber-800 dark:text-amber-200'
            : ps.status === 'solid'
              ? 'text-stone-900 dark:text-stone-100'
              : 'text-stone-600 dark:text-stone-400'}">
            {ps.status === 'solid'
              ? (pt ? 'Base firme' : 'Solid')
              : ps.status === 'partial'
                ? (pt ? 'Lacuna pontual' : 'Minor gap')
                : (pt ? 'Prioridade' : 'Priority')}
          </p>
          <p class="mt-1 text-[0.84375rem] font-bold leading-snug">{ps.pillar.name[$locale]}</p>
          <p class="mono mt-2 text-lg font-bold tabular-nums">{ps.correct}/{ps.total}</p>
          <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
            <div class="h-full rounded-full {ps.status === 'solid' ? 'bg-stone-900 dark:bg-stone-100' : 'bg-amber-600 dark:bg-amber-400'}" style="width: {pct}%"></div>
          </div>
        </div>
      {/each}
    </section>

    <!-- Plano de ataque aos campos recomendados -->
    {#if report.recommendedFieldIds.length > 0}
      <section class="mt-9">
        <h2 class="serif text-2xl font-bold">
          {pt ? 'Campos recomendados para fechar suas lacunas' : 'Recommended fields to close your gaps'}
        </h2>
        <p class="mt-1 text-[0.84375rem] text-stone-600 dark:text-stone-400">
          {pt
            ? 'Clicar em um campo liga automaticamente a Navegação livre para você ir direto ao tema, sem perder a trilha completa.'
            : 'Opening a field automatically enables Free navigation so you can jump straight in without losing the full path.'}
        </p>
        <ol class="mt-4 grid gap-3 sm:grid-cols-2">
          {#each report.recommendedFieldIds as fid, i (fid)}
            {@const field = getField(fid)}
            {#if field}
              {@const lbl = fieldLabel(field, $locale)}
              <li class="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#faf6ee]/80 p-4 dark:border-stone-800 dark:bg-stone-900/45">
                <div>
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-200">
                    {pt ? `Prioridade ${i + 1}` : `Priority ${i + 1}`} · {pt ? 'Campo' : 'Field'} {lbl.num}
                  </p>
                  <p class="serif mt-1 text-xl font-bold leading-snug">{lbl.title}</p>
                  <p class="mt-1 text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">{field[$locale].tagline}</p>
                </div>
                <button
                  type="button"
                  on:click={() => openRecommendedField(field.id)}
                  class="mt-4 inline-flex items-center justify-center rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
                >
                  {pt ? 'Ir direto para este campo' : 'Jump straight to this field'} →
                </button>
              </li>
            {/if}
          {/each}
        </ol>
      </section>
    {:else}
      <div class="mt-8 rounded-2xl border border-stone-300 bg-[#faf6ee] p-5 dark:border-stone-700 dark:bg-stone-900/50">
        <p class="text-[0.90625rem] leading-relaxed text-stone-800 dark:text-stone-200">
          {pt
            ? 'Você acertou as 15 questões! Você pode ligar a Navegação livre em ⚙ e escolher qualquer campo avançado, ou explorar os 32 projetos práticos e as seções "Quer ir mais fundo?".'
            : 'You got all 15 questions right! You can turn on Free navigation in ⚙ and jump to any advanced field, or tackle the 32 guided capstone projects and "Want to go deeper?" sections.'}
        </p>
        <a href="/campos" class="mt-4 inline-flex rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-white dark:bg-stone-100 dark:text-stone-900">
          {pt ? 'Explorar os 32 campos →' : 'Explore all 32 fields →'}
        </a>
      </div>
    {/if}

    <!-- Gabarito comentado das questões erradas/puladas -->
    <details class="mt-8 rounded-2xl border border-stone-200 dark:border-stone-800" open={report.totalCorrect < report.totalQuestions}>
      <summary class="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-[0.84375rem] font-semibold text-stone-700 dark:text-stone-300">
        <span>{pt ? 'Revisar explicações das 15 questões' : 'Review explanations for all 15 questions'}</span>
        <span class="mono text-[0.6875rem] opacity-60">▸</span>
      </summary>
      <div class="grid gap-2.5 border-t border-stone-200 p-4 dark:border-stone-800">
        {#each DIAGNOSTIC_QUESTIONS as q, qi (q.id)}
          {@const ans = saved.answers[q.id]}
          {@const right = ans === q.correctIndex}
          <div class="rounded-xl border px-4 py-3 text-[0.8125rem] {right
            ? 'border-stone-200 dark:border-stone-800'
            : 'border-amber-500/45 bg-amber-500/[0.06]'}">
            <p class="font-semibold leading-snug">
              <span class="mr-1.5 {right ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-800 dark:text-amber-300'}">{right ? '✓' : '○'}</span>
              {qi + 1}. {@html renderInline(q.question[$locale])}
            </p>
            <p class="mt-1 text-stone-600 dark:text-stone-400">
              <strong>{pt ? 'Resposta certa:' : 'Correct answer:'}</strong> {@html renderInline(q.options[$locale][q.correctIndex])}
            </p>
            <p class="mt-1 leading-relaxed text-stone-600 dark:text-stone-400">{@html renderInline(q.explanation[$locale])}</p>
          </div>
        {/each}
      </div>
    </details>
  {/if}
</div>
