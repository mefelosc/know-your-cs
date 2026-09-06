<script lang="ts">
  import { locale, t, type DictKey } from '$lib/i18n';
  import { progress, globalScore, isTopicDone } from '$lib/progress';
  import { getOrderedTopics, orderedTopicIds, resourceCounts, LEVELS, areasByLevel } from '$lib/curriculum';
  import {
    gamification,
    applyActivity,
    levelForXp,
    last7Dots,
    todayLocal,
    BADGES,
    LEVELS_XP
  } from '$lib/gamification';
  import { review, dueTopics, pickReviewQuestions, gradeReview } from '$lib/review';
  import QuizPlayer from '$lib/components/QuizPlayer.svelte';
  import ProgressBar from '$lib/components/ProgressBar.svelte';

  $: ordered = getOrderedTopics($locale);
  $: ids = orderedTopicIds($locale);
  $: counts = resourceCounts($locale);
  $: gScore = globalScore($progress, ids, counts);
  $: doneCount = ids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
  $: nextTopic = ordered.find((o) => !isTopicDone($progress, o.topic.id, counts[o.topic.id] ?? 0));
  $: allComplete = doneCount === ids.length && ids.length > 0;
  $: lvl = levelForXp($gamification.xp);
  $: lvlNeed = [...LEVELS_XP].reverse().find((l) => $gamification.xp >= l.xp)?.xp ?? 0;
  $: lvlPct = lvl.nextAt ? Math.round((($gamification.xp - lvlNeed) / (lvl.nextAt - lvlNeed)) * 100) : 100;
  $: today = todayLocal();
  $: dots = last7Dots($gamification.streak, $gamification.lastActiveDay, today);
  $: dueIds = dueTopics($review, today);
  $: quizzesByTopic = Object.fromEntries(ordered.map((o) => [o.topic.id, o.topic.quiz]));
  $: picks = pickReviewQuestions(quizzesByTopic, dueIds, today);
  let reviewed = false;

  function onReviewFinish(e: CustomEvent<{ results: boolean[] }>) {
    const day = todayLocal();
    picks.forEach((p, i) => {
      const ok = e.detail.results[i] ?? false;
      review.update((r) => gradeReview(r, p.topicId, ok, day));
      if (ok) gamification.update((g) => applyActivity(g, { type: 'review-ok' }, day));
    });
    reviewed = true;
  }
  const TIPS: { t: DictKey; d: DictKey }[] = [
    { t: 'tips_1_t', d: 'tips_1_d' },
    { t: 'tips_2_t', d: 'tips_2_d' },
    { t: 'tips_3_t', d: 'tips_3_d' },
    { t: 'tips_4_t', d: 'tips_4_d' }
  ];
  $: hasStarted = Object.keys($progress.quizBest).length > 0 || Object.keys($progress.viewed).length > 0;
  $: totalQuiz = ordered.reduce((n, o) => n + o.topic.quiz.length, 0);
</script>

<!-- HERO -->
<section class="bg-stone-950 text-stone-50">
  <div class="max-w-5xl mx-auto px-4 pt-20 pb-16 sm:pt-28 sm:pb-24">
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-stone-300 mb-5">{$t('hero_badge')}</p>
    <h1 class="serif text-5xl sm:text-7xl font-bold leading-[1.02] max-w-3xl">
      {$t('hero_title_a')}<br />{$t('hero_title_b')}
    </h1>
    <p class="mt-5 text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">{$t('hero_sub')}</p>

    <div class="mt-8 flex flex-wrap items-center gap-3">
      {#if !allComplete && nextTopic}
        <a href="/topic/{nextTopic.topic.id}" class="group rounded-lg bg-stone-50 text-stone-950 font-semibold text-[15px] pl-6 pr-5 py-3.5 hover:bg-white transition-colors inline-flex items-center gap-2">
          {hasStarted ? `${$t('cta_continue')}: ${nextTopic.topic.title}` : $t('cta_start')}
          <span class="group-hover:translate-x-1 transition-transform">→</span>
        </a>
        <a href="#curriculo" class="rounded-lg border border-white/30 font-semibold text-sm px-5 py-3.5 hover:border-white/70 hover:bg-white/5 transition-colors">
          {$locale === 'pt' ? 'Ver o currículo ↓' : 'See the curriculum ↓'}
        </a>
      {:else}
        <span class="rounded-lg border border-white/30 font-semibold text-sm px-5 py-3.5">{$t('all_done')}</span>
      {/if}
    </div>
    <div class="mono mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs text-stone-300 tabular-nums">
      <span><strong class="text-stone-50 text-base">{ids.length}</strong> {$t('topics')}</span>
      <span><strong class="text-stone-50 text-base">{totalQuiz}</strong> {$locale === 'pt' ? 'questões' : 'questions'}</span>
      <span><strong class="text-stone-50 text-base">100%</strong> {$locale === 'pt' ? 'para passar' : 'to pass'}</span>
    </div>
    <div class="mt-6 max-w-xl"><ProgressBar value={gScore} /></div>
    <p class="text-xs text-stone-500 dark:text-stone-400 mt-2">{doneCount}/{ids.length} {$t('topics')} · {gScore}%</p>
  </div>
</section>

<!-- NÍVEL, SEQUÊNCIA E CONQUISTAS -->
<section class="max-w-4xl mx-auto px-4 py-6">
  <div class="grid sm:grid-cols-2 gap-3">
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1">{$t('level_title')}</p>
      <p class="font-bold text-base">Nv {lvl.level} · {$locale === 'pt' ? lvl.pt : lvl.en}</p>
      <p class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums mt-0.5">
        {$gamification.xp} XP{#if lvl.nextAt} · {lvl.nextAt - $gamification.xp} {$locale === 'pt' ? 'p/ Nv' : 'to Lv'} {lvl.level + 1}{/if}
      </p>
      <div class="mt-2"><ProgressBar value={lvlPct} /></div>
    </div>
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1">{$t('streak_title')}</p>
      <p class="font-bold text-base tabular-nums">🔥 {$gamification.streak}</p>
      <div class="flex gap-1.5 mt-2" aria-hidden="true">
        {#each dots as on}
          <span class="w-3 h-3 rounded-full {on ? 'bg-stone-900 dark:bg-stone-100' : 'bg-stone-200 dark:bg-stone-800'}"></span>
        {/each}
      </div>
    </div>
  </div>
  <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 mt-3">
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-2">{$t('badges_title')}</p>
    <div class="flex flex-wrap gap-2">
      {#each BADGES as b}
        {@const has = $gamification.badges.includes(b.id)}
        <span
          title={$locale === 'pt' ? b.pt : b.en}
          class="mono text-xs px-2.5 py-1.5 rounded-lg border tabular-nums {has ? 'border-stone-900 dark:border-stone-100 font-bold' : 'border-stone-200 dark:border-stone-800 opacity-40 grayscale'}"
        >{b.emoji} {$locale === 'pt' ? b.pt : b.en}</span>
      {/each}
    </div>
  </div>
</section>

<!-- O QUE É CIÊNCIA DA COMPUTAÇÃO (resumo da Britannica) -->
<section class="max-w-4xl mx-auto px-4 py-10">
  <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-2">{$locale === 'pt' ? 'O que é isso, afinal' : 'What is this, anyway'}</p>
  <h2 class="serif text-3xl font-bold leading-tight">{$locale === 'pt' ? 'Ciência da computação' : 'Computer science'}</h2>
  <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-3 leading-relaxed max-w-3xl">
    {$locale === 'pt'
      ? 'É o estudo dos computadores e da computação: os fundamentos teóricos e algorítmicos, o hardware e o software — e o uso de tudo isso para processar informação. Ela junta matemática, engenharia e lógica, e vai da formulação de algoritmos à inteligência artificial.'
      : 'It is the study of computers and computing: the theoretical and algorithmic foundations, hardware and software — and using all of it to process information. It joins mathematics, engineering and logic, running from algorithm design to artificial intelligence.'}
  </p>
  <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-3 leading-relaxed max-w-3xl">
    {$locale === 'pt'
      ? 'As raízes: a matemática deu a ideia de que toda informação vira sequências de 0s e 1s, mais o conceito de programa armazenado; a engenharia elétrica deu os circuitos, com a álgebra booleana transformando impulsos em computação. E o método experimental — hipótese, medição, refinamento — testa cada algoritmo, estrutura e arquitetura nova. O marco teórico é de 1936, quando Alan Turing descreveu sua máquina teórica e provou do que ela é capaz: nasceu o estudo do que pode (e não pode) ser computado.'
      : 'The roots: mathematics gave the idea that all information becomes sequences of 0s and 1s, plus the stored-program concept; electrical engineering gave circuits, with Boolean algebra turning impulses into computation. And the experimental method — hypothesis, measurement, refinement — tests every new algorithm, structure and architecture. The theoretical milestone dates to 1936, when Alan Turing described his theoretical machine and proved what it can do: the study of what can (and cannot) be computed was born.'}
  </p>
  <div class="grid sm:grid-cols-2 gap-3 mt-6">
    {#each [
      { t: $locale === 'pt' ? 'Fundamentos e matemática' : 'Foundations and math',
        d: $locale === 'pt' ? 'bits, lógica, probabilidade, cálculo: o alfabeto e a régua.' : 'bits, logic, probability, calculus: the alphabet and the ruler.' },
      { t: $locale === 'pt' ? 'Algoritmos e complexidade' : 'Algorithms and complexity',
        d: $locale === 'pt' ? 'ordenar, buscar, decidir — e medir o custo antes de rodar.' : 'sort, search, decide — and measure cost before running.' },
      { t: $locale === 'pt' ? 'Arquitetura, sistemas e redes' : 'Architecture, systems and networks',
        d: $locale === 'pt' ? 'do transistor ao datacenter, do processo ao pacote.' : 'from transistors to datacenters, processes to packets.' },
      { t: $locale === 'pt' ? 'Dados' : 'Data',
        d: $locale === 'pt' ? 'modelar, consultar e não perder nada no caminho.' : 'model, query and lose nothing along the way.' },
      { t: $locale === 'pt' ? 'Engenharia de software' : 'Software engineering',
        d: $locale === 'pt' ? 'Git, testes, APIs: código que dura e time que entrega.' : 'Git, tests, APIs: lasting code, shipping teams.' },
      { t: $locale === 'pt' ? 'Teoria' : 'Theory',
        d: $locale === 'pt' ? 'autômatos, compiladores e os limites do computável.' : 'automata, compilers and the limits of the computable.' },
      { t: $locale === 'pt' ? 'Fronteiras' : 'Frontiers',
        d: $locale === 'pt' ? 'segurança, IA, nuvem, frontend: para onde a área cresce.' : 'security, AI, cloud, frontend: where the field grows.' }
    ] as f}
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
        <h3 class="font-semibold text-sm mb-1">{f.t}</h3>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 leading-relaxed">{f.d}</p>
      </div>
    {/each}
  </div>
  <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-6 leading-relaxed max-w-3xl">
    {$locale === 'pt'
      ? 'E para que serve? Simular o clima e epidemias, renderizar jogos e filmes, entender texto e imagens com IA — computação aplicada a quase toda disciplina. Ela é uma de cinco irmãs (engenharia de computação, sistemas e tecnologia da informação, engenharia de software), reunidas sob o nome computação. O mapa abaixo cobre esse território em 3 níveis: a ordem é sugestão, e cada tópico termina num quiz que exige 100%.'
      : 'And what is it for? Simulating climates and epidemics, rendering games and films, understanding text and images with AI — computing applied to almost every discipline. It is one of five siblings (computer engineering, information systems and technology, software engineering), gathered under the name computing. The map below covers this territory in 3 levels: order is a suggestion, and each topic ends in a quiz requiring 100%.'}
  </p>
  <a href="#curriculo" class="inline-block mt-4 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
    {$locale === 'pt' ? 'Ver o currículo ↓' : 'See the curriculum ↓'}
  </a>
</section>

<!-- COMO FUNCIONA -->
<section class="max-w-4xl mx-auto px-4 py-6">
  <div class="grid sm:grid-cols-3 gap-px rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-200 dark:bg-stone-800">
    {#each [1, 2, 3] as n}
      <div class="bg-stone-50 dark:bg-stone-950 p-5">
        <p class="mono text-xs text-stone-500 dark:text-stone-400 mb-2">0{n}</p>
        <h3 class="font-semibold text-sm mb-1">{$t(n === 1 ? 'how_1_t' : n === 2 ? 'how_2_t' : 'how_3_t')}</h3>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 leading-relaxed">{$t(n === 1 ? 'how_1_d' : n === 2 ? 'how_2_d' : 'how_3_d')}</p>
      </div>
    {/each}
  </div>
</section>

<!-- CURRÍCULO -->
<section class="max-w-4xl mx-auto px-4 py-6" id="curriculo">
  <h2 class="serif text-3xl font-bold">{$t('path_title')}</h2>
  <p class="text-sm text-stone-500 mt-1 mb-6">{$t('path_sub')}</p>
  {#each LEVELS as level, li}
    {@const levelAreas = areasByLevel($locale, level.id)}
    {@const levelTids = levelAreas.flatMap((a) => a.topics.map((t) => t.id))}
    {@const levelDone = levelTids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length}
    {@const meta = level[$locale]}
    <div class="mb-8">
      <div class="flex items-baseline gap-3 flex-wrap">
        <span class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">{String(li + 1).padStart(2, '0')}</span>
        <h3 class="serif text-2xl font-bold">{meta.name}</h3>
        <span class="mono ml-auto text-xs text-stone-500 tabular-nums">{levelDone}/{levelTids.length} {$t('topics')}</span>
      </div>
      <p class="text-sm text-stone-600 dark:text-stone-400 mt-1 max-w-2xl">{meta.tagline}</p>
      <p class="mono text-[11px] text-stone-500 mt-1.5">✓ {meta.prereq}</p>
      <div class="mt-2 max-w-md"><ProgressBar value={levelTids.length ? Math.round((levelDone / levelTids.length) * 100) : 0} /></div>
      {#if levelDone === levelTids.length && levelTids.length > 0}
        <a href="/quiz/{level.id}" class="inline-block mt-3 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity">
          {$t('level_quiz')} →
        </a>
      {:else}
        <p class="mono text-[11px] text-stone-500 dark:text-stone-400 mt-3">{$t('level_quiz_req')}</p>
      {/if}
      <div class="grid sm:grid-cols-2 gap-3 mt-4">
        {#each levelAreas as area}
          {@const tids = area.topics.map((t) => t.id)}
          {@const done = tids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length}
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 hover:border-stone-400 dark:hover:border-stone-600 transition-colors">
            <div class="flex items-baseline gap-2.5">
              <span class="mono text-xs text-stone-500 dark:text-stone-400">{area.icon}</span>
              <a href="/area/{area.id}" class="font-semibold text-[15px] hover:underline underline-offset-4">{area.title}</a>
              <span class="mono ml-auto text-xs text-stone-500 tabular-nums">{done}/{tids.length}</span>
            </div>
            <p class="text-xs text-stone-500 mt-1 ml-8">{area.tagline}</p>
            <ol class="mt-2 ml-8 space-y-1">
              {#each area.topics as topic}
                {@const tDone = isTopicDone($progress, topic.id, counts[topic.id] ?? 0)}
                <li>
                  <a href="/topic/{topic.id}" class="text-[13px] hover:underline underline-offset-4 {tDone ? 'text-stone-500 dark:text-stone-400 line-through decoration-stone-300 dark:decoration-stone-700' : 'text-stone-600 dark:text-stone-400'}">
                    {#if tDone}<span class="mono text-[11px] mr-1">✓</span>{/if}{topic.title}
                  </a>
                </li>
              {/each}
            </ol>
            <div class="mt-3 ml-8"><ProgressBar value={tids.length ? Math.round((done / tids.length) * 100) : 0} /></div>
          </div>
        {/each}
      </div>
    </div>
  {/each}
</section>

<!-- REVISAR HOJE -->
<section class="max-w-4xl mx-auto px-4 py-6">
  <h2 class="serif text-3xl font-bold">{$t('review_title')}</h2>
  <p class="text-sm text-stone-500 dark:text-stone-400 mt-1 mb-4">{$t('review_sub')}</p>
  {#if !dueIds.length}
    <p class="text-sm text-stone-600 dark:text-stone-400 rounded-xl border border-stone-200 dark:border-stone-800 p-4">{$t('review_empty')}</p>
  {:else if reviewed}
    <p class="text-sm font-semibold rounded-xl border border-stone-200 dark:border-stone-800 p-4">✓ {$t('review_thanks')}</p>
  {:else}
    <div class="rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6">
      <QuizPlayer
        questions={picks.map((p) => p.question)}
        reviewLabel={$locale === 'pt' ? 'Voltar ao tópico' : 'Back to topic'}
        on:finish={onReviewFinish}
      />
    </div>
  {/if}
</section>

<!-- DICAS DE ESTUDO -->
<section class="max-w-4xl mx-auto px-4 py-6" id="dicas">
  <h2 class="serif text-3xl font-bold">{$t('tips_title')}</h2>
  <p class="text-sm text-stone-500 mt-1 mb-4">{$t('tips_sub')}</p>
  <div class="grid sm:grid-cols-2 gap-3">
    {#each TIPS as tip, i}
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
        <p class="mono text-xs text-stone-500 dark:text-stone-400 mb-1">0{i + 1}</p>
        <h3 class="font-semibold text-sm mb-1">{$t(tip.t)}</h3>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 leading-relaxed">{$t(tip.d)}</p>
      </div>
    {/each}
  </div>
</section>
