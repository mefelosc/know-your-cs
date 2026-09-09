<script lang="ts">
  import { page } from '$app/stores';
  import { browser } from '$app/environment';
  import { onMount, tick } from 'svelte';
  import { locale, tt } from '$lib/i18n';
  import { getTopic, getArea, getAreas, getOrderedTopics, resourceCounts, LEVELS } from '$lib/curriculum';
  import { SEMESTERS, topicChapter, isTopicOpen, isSemesterDone, phaseNeighbors } from '$lib/semesters';
  import { level, visibleBlocks, depthMeta } from '$lib/depth';
  import { reviewUnlock } from '$lib/unlock';
  import { orderForLearning, extractTocKind } from '$lib/article';
  import { progress, recordTopicScore, recordSelfCheck, toggleViewed, viewedCount, isTopicDone } from '$lib/progress';
  import {
    gamification,
    applyActivity,
    markTopicDone,
    syncBadges,
    pushToast,
    todayLocal
  } from '$lib/gamification';
  import { review, scheduleDone } from '$lib/review';
  import { celebratedPhases, celebrateOnce } from '$lib/celebration';
  import { get } from 'svelte/store';

  /** Contexto p/ badges derivados: conclusões atuais + tópicos por nível. */
  function badgeCtx() {
    const areas = getAreas($locale);
    const levelTopics = { intro: [] as string[], core: [] as string[], avancado: [] as string[] };
    const depths: Record<string, number> = {};
    for (const l of LEVELS) {
      for (const aid of l.areaIds) {
        const a = areas.find((x) => x.id === aid);
        if (a) levelTopics[l.id].push(...a.topics.map((t) => t.id));
      }
    }
    for (const a of areas) for (const t of a.topics) depths[t.id] = t.depth ?? 2;
    const completed = Object.values(levelTopics)
      .flat()
      .filter((id) => isTopicDone($progress, id, counts[id] ?? 0));
    return { completed, totalTopics: orderedAll.length, levelTopics, depths };
  }
  import QuizPlayer from '$lib/components/QuizPlayer.svelte';
  import ArticleBody from '$lib/components/ArticleBody.svelte';
  import ResourceCards from '$lib/components/ResourceCards.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';
  import { openLightbox } from '$lib/lightbox';

  let tab: 'learn' | 'quiz' = 'learn';
  let quizKey = 0;
  let showPhaseDone = false;

  $: id = $page.params.id ?? '';
  // SvelteKit reaproveita a página ao navegar entre tópicos:
  // volta sempre para o conteúdo, nunca cai direto no quiz do próximo tópico
  $: resetForTopic(id);
  function resetForTopic(_id: string) {
    tab = 'learn';
    quizKey += 1;
    showPhaseDone = false;
  }
  $: found = getTopic($locale, id);
  $: topic = found?.topic;
  $: area = found ? getArea($locale, found.area.id) : undefined;
  $: counts = resourceCounts($locale);
  $: resCount = topic ? counts[topic.id] ?? 0 : 0;
  $: seen = topic ? viewedCount($progress, topic.id, resCount) : 0;
  $: allSeen = resCount > 0 && seen >= resCount;
  $: quizOpen = allSeen;
  $: done = topic ? isTopicDone($progress, topic.id, resCount) : false;
  $: best = topic ? ($progress.quizBest[topic.id] ?? 0) : 0;
  $: self = topic ? $progress.selfCheck[topic.id] : undefined;
  // Wiki-v2: ordem canônica de leitura (etapas → história → atores → termos → vídeo → prática).
  $: orderedBlocks = topic ? orderForLearning(visibleBlocks(topic.content ?? [], $level)) : [];
  $: tocRaw = topic ? extractTocKind(orderedBlocks, $locale) : [];
  // Numera headings como Etapas no índice (timeline/atores/termos seguem sem número).
  $: toc = (() => {
    let n = 0;
    return tocRaw.map((e) => {
      if (e.kind === 'heading') {
        n += 1;
        return { ...e, etapa: n };
      }
      return { ...e, etapa: null as number | null };
    });
  })();
  $: orderedAll = getOrderedTopics($locale);
  // Navegação pelo trilho de fases (F0→F15), não pela ordem do JSON
  $: neighbors = topic ? phaseNeighbors(topic.id) : { prevId: null, nextId: null, index: -1, total: 0 };
  $: prevEntry = neighbors.prevId ? getTopic($locale, neighbors.prevId) : undefined;
  $: nextEntry = neighbors.nextId ? getTopic($locale, neighbors.nextId) : undefined;
  // Cadeado entre aulas: aula abre com 100% da anterior (capítulo aberto + anterior feita)
  $: lessonOpen = topic ? ($reviewUnlock || isTopicOpen($progress, counts, topic.id)) : false;
  $: nextOpen = nextEntry ? ($reviewUnlock || isTopicOpen($progress, counts, nextEntry.topic.id)) : false;
  // Fase da aula atual + próxima fase (resumo do popup de conclusão)
  $: phasePos = topic ? topicChapter(topic.id) : null;
  $: nextPhase = phasePos && phasePos.semIdx < SEMESTERS.length - 1 ? SEMESTERS[phasePos.semIdx + 1] : null;
  $: gatePrev = ((): { href: string; title: string } | null => {
    if (!topic) return null;
    const pos = topicChapter(topic.id);
    if (!pos) return { href: '/capitulos', title: 'capítulos' };
    if (pos.topicIdx > 0) {
      const pid = pos.sem.topicIds[pos.topicIdx - 1];
      return { href: `/topic/${pid}`, title: getTopic($locale, pid)?.topic.title ?? pid };
    }
    if (pos.semIdx > 0) {
      const ps = SEMESTERS[pos.semIdx - 1];
      return { href: `/semestre/${ps.id}`, title: ps[$locale].name };
    }
    return { href: '/capitulos', title: 'capítulos' };
  })();

  // Barra de progresso de leitura + scrollspy do índice
  let scrollPct = 0;
  let activeId = '';
  let spy: IntersectionObserver | null = null;

  function onScroll() {
    if (!browser) return;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    scrollPct = max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0;
  }

  async function setupSpy() {
    if (!browser) return;
    spy?.disconnect();
    await tick();
    const els = document.querySelectorAll('article [id]');
    if (!els.length) return;
    spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) activeId = (e.target as HTMLElement).id;
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    els.forEach((el) => spy!.observe(el));
  }

  onMount(() => {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      spy?.disconnect();
    };
  });

  $: if (browser && tab === 'learn' && topic) {
    id;
    void setupSpy();
  }
  $: resources = topic
    ? [
        ...topic.videos.map((v, i) => ({ kind: 'video' as const, title: v.title, url: v.url, meta: v.meta, desc: v.desc, thumb: v.thumb, idx: i })),
        ...topic.readings.map((r, i) => ({ kind: 'reading' as const, title: r.title, url: r.url, meta: r.meta, desc: r.desc, thumb: r.thumb, idx: topic!.videos.length + i })),
        ...topic.books.map((b, i) => ({ kind: 'book' as const, title: `${b.title} — ${b.author}`, url: b.url, meta: b.chapter, desc: b.desc, idx: topic!.videos.length + topic!.readings.length + i }))
      ]
    : [];

  function onFinish(e: CustomEvent<{ score: number; correct: number; total: number; errors: number; results: boolean[] }>) {
    if (!topic) return;
    const prevBest = $progress.quizBest[topic.id] ?? 0;
    const prevAttempts = $gamification.quizAttempts[topic.id] ?? 0;
    recordTopicScore(topic.id, e.detail.score);
    const today = todayLocal();
    gamification.update((g) =>
      applyActivity(
        g,
        {
          type: 'quiz-pass',
          topicId: topic.id,
          attempts: prevAttempts + 1,
          clean: e.detail.errors === 0,
          firstTime: prevBest < 100 && e.detail.score >= 100
        },
        today
      )
    );
    // conclusão (quiz + vistos): carimba data/idioma, agenda revisão +3d e sincroniza badges
    if (e.detail.score >= 100 && allSeen) {
      gamification.update((g) => markTopicDone(g, topic.id, $locale, today));
      review.update((r) => scheduleDone(r, topic.id, today));
      gamification.update((g) => {
        const { state, fresh } = syncBadges(markTopicDone(g, topic.id, $locale, today), badgeCtx());
        if (fresh.length) pushToast(fresh);
        return state;
      });
      // fim de fase: última aula + fase 100% + ainda não celebrada → popup 1×
      if (!$reviewUnlock) {
        const pos = topicChapter(topic.id);
        if (pos && pos.topicIdx === pos.sem.topicIds.length - 1 && isSemesterDone(get(progress), counts, pos.sem.id)) {
          const { list, fresh } = celebrateOnce(get(celebratedPhases), pos.sem.id);
          if (fresh) {
            celebratedPhases.set(list);
            showPhaseDone = true;
          }
        }
      }
    }
  }

  function toggleSeen(rid: string) {
    const willMark = !$progress.viewed[rid];
    toggleViewed(rid);
    if (willMark) {
      gamification.update((g) => applyActivity(g, { type: 'view', rid }, todayLocal()));
    }
  }

  function doSelfCheck(v: 'yes' | 'maybe' | 'no') {
    if (!topic) return;
    recordSelfCheck(topic.id, v);
    gamification.update((g) => applyActivity(g, { type: 'selfcheck', topicId: topic.id }, todayLocal()));
  }

  function retry() {
    quizKey += 1;
  }
</script>

{#if !topic || !area || !found}
  <div class="max-w-3xl mx-auto px-4 py-16 text-center">
    <p class="text-stone-500">Topic not found.</p>
    <a href="/" class="text-sm font-semibold underline underline-offset-4">← home</a>
  </div>
{:else}
  {#if topic && !lessonOpen}
    <div class="max-w-3xl mx-auto px-4 py-16 text-center">
      <p class="text-4xl">🔒</p>
      <h1 class="serif text-3xl mt-3">{topic.title} {tt($locale, 'gate_locked')}</h1>
      <p class="text-stone-600 dark:text-stone-400 mt-3">
        {tt($locale, 'gate_body_a')}
        {#if gatePrev}<strong>{gatePrev.title}</strong>{/if}
        {tt($locale, 'lesson_gate_b')}
      </p>
      <p class="mt-6 flex flex-wrap gap-3 justify-center">
        {#if gatePrev}
          <a href={gatePrev.href} class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-3 hover:opacity-90 transition-opacity">
            ← {gatePrev.title}
          </a>
        {/if}
        <a href="/capitulos" class="rounded-lg border border-stone-300 dark:border-stone-700 font-semibold text-sm px-5 py-3 hover:opacity-80">
          {tt($locale, 'back_chapters')}
        </a>
      </p>
      <!-- TEMPORÁRIO revisão: remover com unlock.ts -->
      <p class="mt-4 flex justify-center"><ReviewUnlock /></p>
    </div>
  {:else}
  <article class="max-w-6xl mx-auto px-4 pt-10 pb-8">
    <!-- Progresso de leitura -->
    <div class="fixed top-0 left-0 h-[3px] z-30 bg-stone-900 dark:bg-stone-100 transition-[width] duration-100" style="width: {scrollPct}%"></div>
    <!-- Retranca estilo enciclopédia -->
    <div class="mono flex items-center gap-2 text-xs text-stone-500">
      <a href="/" class="hover:underline underline-offset-4">know-your-cs</a>
      <span>/</span>
      <a href="/area/{area.id}" class="hover:underline underline-offset-4">{area.title}</a>
      <span class="ml-auto tabular-nums">{$locale === 'pt' ? 'tópico' : 'topic'} {String(neighbors.index + 1).padStart(2, '0')}/{String(neighbors.total).padStart(2, '0')}</span>
    </div>

    <!-- Manchete moderna: capa 21:9 + cartão sobreposto -->
    {#if tab === 'learn' && topic.cover}
      <figure class="relative mt-4 overflow-hidden rounded-[2rem] ring-1 ring-stone-900/10 dark:ring-white/10 shadow-xl">
        <button
          type="button"
          on:click={() => topic?.cover && openLightbox({ src: topic.cover.src, alt: topic.cover.alt, caption: topic.cover.caption, credit: topic.cover.credit, creditUrl: topic.cover.creditUrl })}
          aria-label="{topic.cover.alt} — {$locale === 'pt' ? 'ampliar' : 'enlarge'}"
          class="group relative block w-full aspect-[21/9] overflow-hidden bg-stone-200 dark:bg-stone-800 cursor-zoom-in"
        >
          <img src={topic.cover.src} alt="" aria-hidden="true" loading="eager" class="absolute inset-0 h-full w-full object-cover blur-2xl scale-110 opacity-40" />
          <img src={topic.cover.src} alt={topic.cover.alt} loading="eager" class="absolute inset-0 h-full w-full object-contain" />
          <span class="mono absolute bottom-3 right-3 rounded-full bg-black/55 text-white text-[11px] px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur">⤢ {$locale === 'pt' ? 'ampliar' : 'enlarge'}</span>
        </button>
      </figure>
      {#if topic.cover.caption}
        <p class="mt-2 text-right text-[12px] text-stone-500">
          {topic.cover.caption}
          {#if topic.cover.credit}
            <span class="opacity-80">
              · {@html topic.cover.creditUrl ? `<a href="${topic.cover.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${topic.cover.credit}</a>` : topic.cover.credit}
            </span>
          {/if}
        </p>
      {/if}
    {/if}

    <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-xl px-6 py-6 sm:px-8 sm:py-7 mt-4">
      <h1 class="serif text-3xl sm:text-[2.75rem] font-bold leading-[1.05]">{topic.title}</h1>
      <p class="text-[17px] text-stone-600 dark:text-stone-400 leading-relaxed mt-3 max-w-3xl">{topic.why}</p>
      <div class="mono mt-5 flex items-center gap-2 flex-wrap text-[11px]">
        {#if topic.depth}<span title={depthMeta(topic.depth).pt} class="px-2.5 py-1 rounded-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold">{depthMeta(topic.depth).letter} · {depthMeta(topic.depth)[$locale]}</span>{/if}
        {#if done}<span class="px-2.5 py-1 rounded-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold">✓ {tt($locale, 'done_label')}</span>{/if}
        {#if best > 0}<span class="px-2.5 py-1 rounded-full ring-1 ring-stone-300 dark:ring-stone-700 tabular-nums text-stone-600 dark:text-stone-400">quiz {best}%</span>{/if}
        <span class="px-2.5 py-1 rounded-full ring-1 ring-stone-300 dark:ring-stone-700 tabular-nums text-stone-600 dark:text-stone-400">{seen}/{resCount} {tt($locale, 'seen_of')}</span>
        {#if self === 'yes'}<span class="px-2.5 py-1 rounded-full ring-1 ring-stone-300 dark:ring-stone-700 text-stone-600 dark:text-stone-400">✦ {tt($locale, 'can_explain')}</span>{/if}
        <span class="ml-auto flex gap-1 p-1 rounded-full bg-stone-100 dark:bg-stone-950 ring-1 ring-stone-200 dark:ring-stone-800">
          <button on:click={() => (tab = 'learn')} class="px-4 py-1.5 rounded-full text-xs font-semibold transition-colors {tab === 'learn' ? 'bg-white/80 dark:bg-stone-800 shadow-sm' : 'text-stone-500'}">{tt($locale, 'learn_tab')}</button>
          <button
            on:click={() => { if (quizOpen) tab = 'quiz'; }}
            disabled={!quizOpen}
            title={quizOpen ? '' : tt($locale, 'quiz_locked_hint')}
            class="px-4 py-1.5 rounded-full text-xs font-semibold transition-colors {tab === 'quiz' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-500'} disabled:opacity-40 disabled:cursor-not-allowed"
          >{tt($locale, 'quiz_tab')} · {topic.quiz.length}</button>
        </span>
      </div>
    </div>

    <!-- Guia de sequência (§4): pré-reqs explícitos + frase-ponte -->
    {#if (topic.requires?.length ?? 0) > 0}
      <div class="mt-4 rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5">
        <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500">🧭 {tt($locale, 'uses_from')} · {$locale === 'pt' ? 'traga na mochila' : 'pack it in'}</p>
        {#if topic.buildsOn}<p class="text-sm text-stone-600 dark:text-stone-400 mt-1.5">{topic.buildsOn}</p>{/if}
        <p class="flex flex-wrap gap-2 mt-2.5">
          {#each topic.requires ?? [] as rid}
            {@const req = getTopic($locale, rid)}
            {#if req}<a href="/topic/{rid}" class="text-xs font-semibold px-3 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors">{req.topic.title}</a>{/if}
          {/each}
        </p>
      </div>
    {/if}

    {#if tab === 'learn'}
      <div class="mt-6 grid gap-8 lg:grid-cols-[1fr_300px] lg:items-start">
        <!-- Coluna principal: verbete em etapas (medida contida: ~75ch p/ leitura).
             [&>*]:min-w-0 contém o "grid blowout": sem ele, o <pre> do snippet
             (min-content largo) estica a trilha do grid e todos os irmãos
             passam por baixo da sidebar. -->
        <div class="grid gap-6 min-w-0 max-w-[75ch] [&>*]:min-w-0">
          <div class="rounded-3xl ring-1 ring-dashed ring-stone-300 dark:ring-stone-700 px-5 py-4 bg-white/60 dark:bg-white/[0.02]">
            <p class="font-semibold text-[14px]">🧭 {tt($locale, 'how_read_t')}</p>
            <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">{tt($locale, 'how_read_d')}</p>
          </div>
          {#if topic.content?.length}
            <ArticleBody blocks={orderedBlocks} locale={$locale} />
          {/if}

          <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6">
            <div class="flex items-baseline gap-2 mb-4">
              <p class="font-bold text-base">📚 {tt($locale, 'go_deeper')}</p>
              <span class="mono text-[11px] text-stone-500 tabular-nums">{seen}/{resCount}</span>
            </div>
            <ResourceCards {resources} topicId={topic.id} viewed={$progress.viewed} locale={$locale} onToggle={toggleSeen} />
            {#if !allSeen}
              <p class="mono text-[11px] text-stone-500 mt-4 tabular-nums">{seen}/{resCount} {tt($locale, 'seen_of')} — {tt($locale, 'quiz_locked_hint')}</p>
            {/if}
          </div>

          <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6">
            <p class="font-semibold text-[15px]">🪞 {tt($locale, 'explain_check')}</p>
            <p class="text-[13px] text-stone-500 mt-1">{topic.explainPrompt}</p>
            <div class="flex gap-2 mt-3">
              <button on:click={() => doSelfCheck('yes')} class="flex-1 rounded-full text-sm font-semibold py-2.5 ring-1 transition-colors {self === 'yes' ? 'bg-stone-900 text-white ring-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:ring-stone-100' : 'ring-stone-300 dark:ring-stone-700 hover:ring-stone-500'}">{tt($locale, 'can_explain')}</button>
              <button on:click={() => doSelfCheck('maybe')} class="flex-1 rounded-full text-sm font-semibold py-2.5 ring-1 transition-colors {self === 'maybe' ? 'bg-stone-900 text-white ring-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:ring-stone-100' : 'ring-stone-300 dark:ring-stone-700 hover:ring-stone-500'}">{tt($locale, 'almost')}</button>
              <button on:click={() => doSelfCheck('no')} class="flex-1 rounded-full text-sm font-semibold py-2.5 ring-1 transition-colors {self === 'no' ? 'bg-stone-900 text-white ring-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:ring-stone-100' : 'ring-stone-300 dark:ring-stone-700 hover:ring-stone-500'}">{tt($locale, 'cannot')}</button>
            </div>
          </div>
        </div>

        <!-- Lateral: infobox + índice + prova -->
        <aside class="grid gap-4 lg:sticky lg:top-20 content-start">
          <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm overflow-hidden">
            <p class="serif font-bold text-base px-5 pt-4">{topic.title}</p>
            <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 px-5 mt-0.5 mb-3">{tt($locale, 'fact_sheet')}</p>
            <dl class="text-sm border-t border-stone-100 dark:border-white/5">
              <div class="flex justify-between gap-3 px-5 py-2.5 border-b border-stone-100 dark:border-white/5"><dt class="text-stone-500">{tt($locale, 'fact_area')}</dt><dd class="font-semibold text-right">{area.title}</dd></div>
              <div class="flex justify-between gap-3 px-5 py-2.5 border-b border-stone-100 dark:border-white/5"><dt class="text-stone-500">{tt($locale, 'fact_step')}</dt><dd class="mono font-semibold tabular-nums">{neighbors.index + 1}/{neighbors.total}</dd></div>
              <div class="flex justify-between gap-3 px-5 py-2.5 border-b border-stone-100 dark:border-white/5"><dt class="text-stone-500">{tt($locale, 'fact_resources')}</dt><dd class="mono font-semibold tabular-nums">{seen}/{resCount}</dd></div>
              <div class="flex justify-between gap-3 px-5 py-2.5"><dt class="text-stone-500">{tt($locale, 'fact_exam')}</dt><dd class="mono font-semibold tabular-nums">{topic.quiz.length} {tt($locale, 'fact_questions')}</dd></div>
            </dl>
          </div>
          {#if toc.length}
            <nav aria-label={tt($locale, 'toc_title')} class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5">
              <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-3">{tt($locale, 'toc_title')}</p>
              <ol class="space-y-1 text-sm">
                {#each toc as entry}
                  <li><a href="#{entry.id}" class="flex items-center gap-2 rounded-xl px-2.5 py-1.5 transition-colors {entry.id === activeId ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold' : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5'}"><span class="mono text-[11px] tabular-nums opacity-70">{entry.etapa !== null && entry.etapa !== undefined ? `E${entry.etapa}` : '·'}</span><span class="leading-snug">{entry.text}</span></a></li>
                {/each}
              </ol>
            </nav>
          {/if}
          <button on:click={() => { if (quizOpen) tab = 'quiz'; }} disabled={!quizOpen} class="rounded-3xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-sm py-4 shadow-lg disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity">
            {tt($locale, 'start_exam')} ({topic.quiz.length} {tt($locale, 'fact_questions')})
          </button>
          {#if !quizOpen}
            <p class="text-xs text-stone-500 dark:text-stone-400">{tt($locale, 'quiz_locked_hint')}</p>
          {/if}
        </aside>
      </div>

      <!-- Anterior / próximo tópico -->
      <nav class="mt-10 grid gap-3 sm:grid-cols-2">
        {#if prevEntry}
          <a href="/topic/{prevEntry.topic.id}" class="group rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 hover:shadow-md transition-shadow">
            <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500">← {$locale === 'pt' ? 'Anterior' : 'Previous'}</p>
            <p class="font-semibold text-[15px] mt-1 group-hover:underline underline-offset-4"><span class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums mr-2">{String(neighbors.index).padStart(2, '0')}</span>{prevEntry.topic.title}</p>
          </a>
        {:else}<span></span>{/if}
        {#if nextEntry}
          {#if nextOpen}
          <a href="/topic/{nextEntry.topic.id}" class="group rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 text-right hover:shadow-md transition-shadow">
            <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500">{$locale === 'pt' ? 'Próxima' : 'Next'} →</p>
            <p class="font-semibold text-[15px] mt-1 group-hover:underline underline-offset-4">{nextEntry.topic.title} <span class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums ml-2">{String(neighbors.index + 2).padStart(2, '0')}</span></p>
          </a>
          {:else}
          <span class="rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 p-5 text-right opacity-60" title={tt($locale, 'unlock_hint')}>
            <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500">🔒 {tt($locale, 'locked')}</p>
            <p class="font-semibold text-[15px] mt-1">{nextEntry.topic.title}</p>
          </span>
          {/if}
        {/if}
      </nav>
    {:else}
      <div class="mt-5 max-w-3xl">
        <div class="rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6 mb-4">
          <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500">{tt($locale, 'exam_title')} · {topic.quiz.length} {tt($locale, 'fact_questions')}</p>
          <p class="font-bold text-lg mt-1">{tt($locale, 'exam_sub')}</p>
        </div>
        <div class="rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-8">
          {#key quizKey}
            <QuizPlayer
              questions={topic.quiz}
              reviewLabel={$locale === 'pt' ? 'Revisar o conteúdo deste tópico' : 'Review this topic’s content'}
              on:finish={onFinish}
              on:review={() => (tab = 'learn')}
            >
              <div slot="actions" class="mt-5 flex gap-2 justify-center">
                <button on:click={retry} class="rounded-xl border border-stone-300 dark:border-stone-700 text-sm font-semibold px-5 py-2.5">{tt($locale, 'retry')}</button>
                {#if neighbors.nextId && nextOpen}
                  <a href="/topic/{neighbors.nextId}" class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-semibold px-5 py-2.5">{tt($locale, 'up_next')}: {nextEntry?.topic.title} →</a>
                {:else}
                  <a href="/" class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-semibold px-5 py-2.5">know-your-cs ✓</a>
                {/if}
              </div>
            </QuizPlayer>
          {/key}
        </div>
      </div>
    {/if}
  </article>
  {/if}
{/if}


<svelte:window on:keydown={(e) => { if (e.key === 'Escape') showPhaseDone = false; }} />

{#if showPhaseDone && phasePos}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={tt($locale, 'phase_done_t')}>
    <button type="button" aria-label={tt($locale, 'phase_done_close')} class="absolute inset-0 bg-black/50 cursor-default" on:click={() => (showPhaseDone = false)}></button>
    <div class="relative rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-xl p-6 sm:p-7 max-w-sm text-center">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">{phasePos.sem[$locale].name} · {phasePos.sem.topicIds.length} {tt($locale, 'topics')} · 100%</p>
      <h2 class="serif text-2xl font-bold mt-1.5">{nextPhase ? tt($locale, 'phase_done_t') : tt($locale, 'phase_done_all_t')}</h2>
      <p class="text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">{nextPhase ? tt($locale, 'phase_done_d') : tt($locale, 'phase_done_all_d')}</p>
      <div class="mt-5 grid gap-2">
        {#if nextPhase}
          <a
            href="/semestre/{nextPhase.id}"
            class="inline-block rounded-lg bg-stone-950 text-stone-50 dark:bg-stone-50 dark:text-stone-950 font-semibold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
          >
            {tt($locale, 'phase_done_next')} {nextPhase[$locale].name} →
          </a>
        {/if}
        <a
          href="/capitulos"
          class="inline-block rounded-lg ring-1 ring-stone-900/15 dark:ring-white/15 font-semibold text-sm px-6 py-3 hover:opacity-80 transition-opacity"
        >
          {tt($locale, 'back_chapters')}
        </a>
        <button
          type="button"
          on:click={() => (showPhaseDone = false)}
          class="text-sm text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"
        >
          {tt($locale, 'phase_done_close')}
        </button>
      </div>
    </div>
  </div>
{/if}
