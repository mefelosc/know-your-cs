<script lang="ts">
  import { locale, t, type DictKey } from '$lib/i18n';
  import { progress, globalScore, isTopicDone } from '$lib/progress';
  import { getOrderedTopics, orderedTopicIds, resourceCounts, LEVELS, areasByLevel } from '$lib/curriculum';
  import {
    gamification,
    applyActivity,
    todayLocal
  } from '$lib/gamification';
  import { review, dueTopics, pickReviewQuestions, gradeReview } from '$lib/review';
  import QuizPlayer from '$lib/components/QuizPlayer.svelte';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import { reveal } from '$lib/reveal';

  $: ordered = getOrderedTopics($locale);
  $: ids = orderedTopicIds($locale);
  $: counts = resourceCounts($locale);
  $: gScore = globalScore($progress, ids, counts);
  $: doneCount = ids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
  $: nextTopic = ordered.find((o) => !isTopicDone($progress, o.topic.id, counts[o.topic.id] ?? 0));
  $: allComplete = doneCount === ids.length && ids.length > 0;
  $: today = todayLocal();
  $: dueIds = dueTopics($review, today);
  let reviewed = false;
  $: quizzesByTopic = Object.fromEntries(ordered.map((o) => [o.topic.id, o.topic.quiz]));
  $: picks = pickReviewQuestions(quizzesByTopic, dueIds, today);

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
  <div class="max-w-5xl mx-auto px-4 pt-20 pb-16 sm:pt-28 sm:pb-24 grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
    <div>
      <p class="mono text-[11px] uppercase tracking-[0.25em] text-stone-300 mb-5">{$t('hero_badge')} · {ids.length} {$t('topics')}</p>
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
          <a href="/curriculo" class="rounded-lg border border-white/30 font-semibold text-sm px-5 py-3.5 hover:border-white/70 hover:bg-white/5 transition-colors">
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
    <figure class="overflow-hidden rounded-2xl border border-white/15 bg-white/5">
      <div class="bg-black px-4 py-8 flex items-center justify-center">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/e/e6/Conways_game_of_life_breeder_animation.gif"
          alt={$locale === 'pt' ? 'Jogo da Vida: padrão breeder crescendo em loop' : 'Game of Life: breeder pattern growing on loop'}
          loading="eager"
          decoding="async"
          class="w-full max-w-[420px] h-auto"
        />
      </div>
      <figcaption class="px-4 py-2.5 text-[13px] text-stone-400">
        {$locale === 'pt'
          ? 'Computação emergindo em loop: Jogo da Vida (Conway, 1970).'
          : 'Computation emerging on loop: Game of Life (Conway, 1970).'}
        <span class="opacity-80">
          · <a href="https://commons.wikimedia.org/wiki/File:Conways_game_of_life_breeder_animation.gif" target="_blank" rel="noreferrer" class="underline underline-offset-2">Via Wikimedia Commons</a>
        </span>
      </figcaption>
    </figure>
  </div>
</section>

<!-- O QUE É CIÊNCIA DA COMPUTAÇÃO (resumo da Britannica) -->
<section class="max-w-4xl mx-auto px-4 py-10">
  <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-2">{$locale === 'pt' ? 'O que é isso, afinal' : 'What is this, anyway'}</p>
  <h2 class="serif text-3xl font-bold leading-tight">{$locale === 'pt' ? 'Ciência da computação' : 'Computer science'}</h2>
  <p class="text-lg text-stone-700 dark:text-stone-300 mt-3 leading-relaxed max-w-3xl">
    {$locale === 'pt'
      ? 'O estudo dos computadores e da computação: fundamentos, hardware, software — e o uso de tudo isso para processar informação.'
      : 'The study of computers and computing: foundations, hardware, software — and using all of it to process information.'}
  </p>
  <ol use:reveal class="reveal mt-8 grid grid-cols-3 lg:grid-cols-6 gap-x-3 gap-y-5">
    {#each [
      { y: '1936', t: $locale === 'pt' ? 'Máquina de Turing' : 'Turing machine' },
      { y: '1945', t: $locale === 'pt' ? 'Programa armazenado' : 'Stored program' },
      { y: '1947', t: $locale === 'pt' ? 'Transistor' : 'Transistor' },
      { y: '1969', t: 'ARPANET' },
      { y: '1991', t: $locale === 'pt' ? 'Web' : 'Web' },
      { y: $locale === 'pt' ? 'Hoje' : 'Today', t: $locale === 'pt' ? 'IA' : 'AI' }
    ] as e}
      <li class="border-t-2 border-stone-900 dark:border-stone-100 pt-2.5">
        <p class="mono text-xl font-bold tabular-nums">{e.y}</p>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-0.5 leading-snug">{e.t}</p>
      </li>
    {/each}
  </ol>
  <div use:reveal class="reveal grid sm:grid-cols-3 gap-3 mt-6">
    <figure class="group overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800">
      <div class="overflow-hidden">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg"
          alt={$locale === 'pt' ? 'Alan Turing em 1951' : 'Alan Turing in 1951'}
          loading="lazy"
          decoding="async"
          class="w-full h-56 object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <figcaption class="px-4 py-2.5 text-[13px] text-stone-500 bg-stone-100/70 dark:bg-white/[0.03]">
        {$locale === 'pt' ? '1936: a máquina teórica.' : '1936: the theoretical machine.'}
        <span class="opacity-80">
          · <a href="https://commons.wikimedia.org/wiki/File:Alan_Turing_(1951).jpg" target="_blank" rel="noreferrer" class="underline underline-offset-2">Commons</a>
        </span>
      </figcaption>
    </figure>
    <figure class="group overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800">
      <div class="overflow-hidden">
        <img
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/ENIAC_Penn1.jpg/960px-ENIAC_Penn1.jpg"
          alt={$locale === 'pt' ? 'Computador ENIAC na Universidade da Pensilvânia' : 'ENIAC computer at the University of Pennsylvania'}
          loading="lazy"
          decoding="async"
          class="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <figcaption class="px-4 py-2.5 text-[13px] text-stone-500 bg-stone-100/70 dark:bg-white/[0.03]">
        {$locale === 'pt' ? '1945: uma sala para computar.' : '1945: a room that computes.'}
        <span class="opacity-80">
          · <a href="https://commons.wikimedia.org/wiki/File:ENIAC_Penn1.jpg" target="_blank" rel="noreferrer" class="underline underline-offset-2">Commons</a>
        </span>
      </figcaption>
    </figure>
    <figure class="group overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800">
      <div class="overflow-hidden">
        <img
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2019-08-04_Altair_8800_Computer.jpg/960px-2019-08-04_Altair_8800_Computer.jpg"
          alt={$locale === 'pt' ? 'Computador Altair 8800' : 'Altair 8800 computer'}
          loading="lazy"
          decoding="async"
          class="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <figcaption class="px-4 py-2.5 text-[13px] text-stone-500 bg-stone-100/70 dark:bg-white/[0.03]">
        {$locale === 'pt' ? '1975: o computador na mesa.' : '1975: the computer on the desk.'}
        <span class="opacity-80">
          · <a href="https://commons.wikimedia.org/wiki/File:2019-08-04_Altair_8800_Computer.jpg" target="_blank" rel="noreferrer" class="underline underline-offset-2">Commons</a>
        </span>
      </figcaption>
    </figure>
  </div>
  <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-6 leading-relaxed max-w-3xl">
    {$locale === 'pt'
      ? 'O mapa abaixo cobre esse território em 3 níveis: a ordem é sugestão, e cada tópico termina num quiz que exige 100%.'
      : 'The map below covers this territory in 3 levels: order is a suggestion, and each topic ends in a quiz requiring 100%.'}
  </p>
  <a href="/curriculo" class="inline-block mt-4 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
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

<!-- CURRÍCULO (resumo — a experiência completa mora em /curriculo) -->
<section class="max-w-4xl mx-auto px-4 py-6">
  <h2 class="serif text-3xl font-bold">{$t('path_title')}</h2>
  <p class="text-sm text-stone-500 mt-1 mb-6">{$t('cur_teaser_sub')}</p>
  <div class="grid gap-3">
    {#each LEVELS as level, li}
      {@const levelAreas = areasByLevel($locale, level.id)}
      {@const levelTids = levelAreas.flatMap((a) => a.topics.map((t) => t.id))}
      {@const levelDone = levelTids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length}
      {@const meta = level[$locale]}
      <a href="/curriculo" class="group rounded-xl border border-stone-200 dark:border-stone-800 p-4 hover:border-stone-400 dark:hover:border-stone-600 transition-colors">
        <div class="flex items-baseline gap-3 flex-wrap">
          <span class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">{String(li + 1).padStart(2, '0')}</span>
          <span class="font-bold text-base group-hover:underline underline-offset-4">{meta.name}</span>
          <span class="mono ml-auto text-xs text-stone-500 tabular-nums">{levelDone}/{levelTids.length} {$t('topics')}</span>
        </div>
        <div class="mt-2 max-w-md"><ProgressBar value={levelTids.length ? Math.round((levelDone / levelTids.length) * 100) : 0} /></div>
      </a>
    {/each}
  </div>
  <a href="/curriculo" class="inline-block mt-5 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-3 hover:opacity-90 transition-opacity">
    {$t('cur_open')} →
  </a>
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
