<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, globalScore, isTopicDone, isTopicUnlocked, nextTopicId, reviewMode } from '$lib/progress';
  import { getAreas, getOrderedTopics, orderedTopicIds, resourceCounts } from '$lib/curriculum';
  import { RANKS, getRank } from '$lib/ranks';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import HeroPlayground from '$lib/components/HeroPlayground.svelte';

  $: areas = getAreas($locale);
  $: ordered = getOrderedTopics($locale);
  $: ids = orderedTopicIds($locale);
  $: counts = resourceCounts($locale);
  $: gScore = globalScore($progress, ids, counts);
  $: gRank = getRank(gScore);
  $: doneCount = ids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
  $: nextId = nextTopicId($progress, ids, counts);
  $: nextTopic = ordered.find((o) => o.topic.id === nextId);
  $: hasStarted = Object.keys($progress.quizBest).length > 0 || Object.keys($progress.viewed).length > 0;
  $: totalQuiz = ordered.reduce((n, o) => n + o.topic.quiz.length, 0);
</script>

<!-- HERO cinematográfico: timelapse do ábaco à IA -->
<section class="relative overflow-hidden bg-stone-950 text-stone-50">
  <div
    class="absolute inset-0 bg-cover bg-center"
    style="background-image: url('https://i.ytimg.com/vi/XvDZLjaCJuw/maxresdefault.jpg')"
  ></div>
  <iframe
    class="hero-video absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
    style="width: 100vw; height: 56.25vw; min-height: 100%; min-width: 177.78vh;"
    src="https://www.youtube-nocookie.com/embed/XvDZLjaCJuw?autoplay=1&mute=1&loop=1&playlist=XvDZLjaCJuw&controls=0&rel=0&modestbranding=1&playsinline=1"
    title="UNIX: Making Computers Easier To Use — AT&T Archives (1982)"
    loading="lazy"
    allow="autoplay; encrypted-media; picture-in-picture"
  ></iframe>
  <div class="absolute inset-0 bg-gradient-to-b from-stone-950/85 via-stone-950/70 to-stone-950"></div>
  <div class="relative max-w-5xl mx-auto px-4 pt-20 pb-16 sm:pt-28 sm:pb-24">
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-stone-300 mb-5">{$t('hero_badge')}</p>
    <h1 class="serif text-5xl sm:text-7xl font-bold leading-[1.02] max-w-3xl">
      {$t('hero_title_a')}<br />{$t('hero_title_b')}
    </h1>
    <p class="mt-5 text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">{$t('hero_sub')}</p>

    <div class="mt-8 flex flex-wrap items-center gap-3">
      {#if nextTopic}
        <a href="/topic/{nextTopic.topic.id}" class="group rounded-lg bg-stone-50 text-stone-950 font-semibold text-[15px] pl-6 pr-5 py-3.5 hover:bg-white transition-colors inline-flex items-center gap-2">
          {hasStarted ? `${$t('cta_continue')}: ${nextTopic.topic.title}` : $t('cta_start')}
          <span class="group-hover:translate-x-1 transition-transform">→</span>
        </a>
        <a href="#jornada" class="rounded-lg border border-white/30 font-semibold text-sm px-5 py-3.5 hover:border-white/70 hover:bg-white/5 transition-colors">
          {$locale === 'pt' ? 'Ver a jornada ↓' : 'See the journey ↓'}
        </a>
      {:else}
        <span class="rounded-lg border border-white/30 font-semibold text-sm px-5 py-3.5">{$t('all_done')}</span>
      {/if}
    </div>
    <div class="mono mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs text-stone-300 tabular-nums">
      <span><strong class="text-stone-50 text-base">{ids.length}</strong> {$locale === 'pt' ? 'etapas' : 'steps'}</span>
      <span><strong class="text-stone-50 text-base">{totalQuiz}</strong> {$locale === 'pt' ? 'questões' : 'questions'}</span>
      <span><strong class="text-stone-50 text-base">100%</strong> {$locale === 'pt' ? 'para passar' : 'to pass'}</span>
    </div>
    <div class="mt-6 max-w-xl"><ProgressBar value={gScore} /></div>
    <p class="text-xs text-stone-400 mt-2">{doneCount}/{ids.length} {$locale === 'pt' ? 'etapas' : 'steps'} · {$locale === 'pt' ? gRank.description_pt : gRank.description_en}</p>
  </div>
</section>

<!-- PRIMEIRO BYTE: experimente sem instalar nada -->
<section class="max-w-4xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-2 md:items-center">
  <div>
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-2">{$locale === 'pt' ? 'Experimente agora' : 'Try it now'}</p>
    <h2 class="serif text-3xl font-bold leading-tight">{$locale === 'pt' ? 'Seu primeiro byte, aqui mesmo' : 'Your first byte, right here'}</h2>
    <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
      {$locale === 'pt'
        ? 'Toque nos bits e veja o número mudar: texto, foto e música são isso — 0s e 1s. A etapa 03 conta o resto.'
        : 'Tap the bits and watch the number change: text, photos and music are just that — 0s and 1s. Step 03 tells the rest.'}
    </p>
    <a href="/topic/bits-bytes" class="inline-block mt-4 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
      {$locale === 'pt' ? 'Ir para Bits e bytes →' : 'Go to Bits and bytes →'}
    </a>
  </div>
  <HeroPlayground locale={$locale} />
</section>

<!-- COMO FUNCIONA -->
<section class="max-w-4xl mx-auto px-4 py-6">
  <div class="grid sm:grid-cols-3 gap-px rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-200 dark:bg-stone-800">
    {#each [1, 2, 3] as n}
      <div class="bg-stone-50 dark:bg-stone-950 p-5">
        <p class="mono text-xs text-stone-400 mb-2">0{n}</p>
        <h3 class="font-semibold text-sm mb-1">{$t(n === 1 ? 'how_1_t' : n === 2 ? 'how_2_t' : 'how_3_t')}</h3>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 leading-relaxed">{$t(n === 1 ? 'how_1_d' : n === 2 ? 'how_2_d' : 'how_3_d')}</p>
      </div>
    {/each}
  </div>
</section>

<!-- JORNADA -->
<section class="max-w-4xl mx-auto px-4 py-6" id="jornada">
  <h2 class="text-lg font-bold tracking-tight">{$t('path_title')}</h2>
  <p class="mono text-xs text-stone-500 mt-0.5 mb-5">{$t('path_sub')}</p>
  <ol class="relative border-l border-stone-200 dark:border-stone-800 ml-2 space-y-1">
    {#each ordered as o}
      {@const done = isTopicDone($progress, o.topic.id, counts[o.topic.id] ?? 0)}
      {@const unlocked = $reviewMode || isTopicUnlocked($progress, ids, counts, o.topic.id)}
      {@const isNext = o.topic.id === nextId}
      <li class="relative pl-8 py-2">
        <span class="absolute -left-[7px] top-3 w-3.5 h-3.5 rounded-full border-2 {done ? 'bg-stone-900 border-stone-900 dark:bg-stone-100 dark:border-stone-100' : isNext ? 'border-stone-900 dark:border-stone-100 animate-soft-pulse bg-transparent' : unlocked ? 'border-stone-400 dark:border-stone-600 bg-transparent' : 'border-stone-300 dark:border-stone-800 bg-stone-200 dark:bg-stone-900'}"></span>
        {#if unlocked}
          <a href="/topic/{o.topic.id}" class="group flex items-baseline gap-3 flex-wrap">
            <span class="mono text-xs text-stone-400 tabular-nums">{String(o.index + 1).padStart(2, '0')}</span>
            <span class="text-[15px] font-medium {done ? 'text-stone-500 line-through decoration-stone-300 dark:decoration-stone-700' : 'group-hover:underline underline-offset-4'}">{o.topic.title}</span>
            <span class="mono text-[11px] text-stone-400">{o.area.title}</span>
            {#if done}<span class="mono text-[11px] text-stone-500">✓</span>{/if}
            {#if isNext}<span class="mono text-[11px] font-bold">← {$t('current_label')}</span>{/if}
          </a>
        {:else}
          <div class="flex items-baseline gap-3 flex-wrap opacity-45">
            <span class="mono text-xs text-stone-400 tabular-nums">{String(o.index + 1).padStart(2, '0')}</span>
            <span class="text-[15px]">{o.topic.title}</span>
            <span class="mono text-[11px]">🔒 {$t('locked')}</span>
          </div>
        {/if}
      </li>
    {/each}
  </ol>
</section>

<!-- ÁREAS -->
<section class="max-w-4xl mx-auto px-4 py-6" id="areas">
  <h2 class="text-lg font-bold tracking-tight">{$t('tracks_title')}</h2>
  <p class="text-[13px] text-stone-500 mt-0.5 mb-4">{$t('tracks_sub')}</p>
  <div class="grid sm:grid-cols-2 gap-3">
    {#each areas as area, ai}
      {@const tids = area.topics.map((t) => t.id)}
      {@const done = tids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length}
      {@const firstUnlocked = $reviewMode || isTopicUnlocked($progress, ids, counts, tids[0])}
      <a href="/area/{area.id}" class="rounded-xl border border-stone-200 dark:border-stone-800 p-4 hover:border-stone-400 dark:hover:border-stone-600 transition-colors {firstUnlocked ? '' : 'opacity-60'}">
        <div class="flex items-baseline gap-2.5">
          <span class="mono text-xs text-stone-400">{String(ai + 1).padStart(2, '0')}</span>
          <h3 class="font-semibold text-[15px]">{area.title}</h3>
          <span class="mono ml-auto text-xs text-stone-500 tabular-nums">{done}/{tids.length}</span>
        </div>
        <p class="text-xs text-stone-500 mt-1 ml-8">{area.tagline}</p>
        <div class="mt-3 ml-8"><ProgressBar value={tids.length ? Math.round((done / tids.length) * 100) : 0} /></div>
      </a>
    {/each}
  </div>
</section>

<!-- RANKS -->
<section class="max-w-4xl mx-auto px-4 py-6">
  <h2 class="text-lg font-bold tracking-tight mb-3">{$t('ranks_title')}</h2>
  <div class="rounded-xl border border-stone-200 dark:border-stone-800 divide-y divide-stone-200 dark:divide-stone-800">
    {#each RANKS as r, i}
      <div class="flex items-baseline gap-3 px-4 py-2.5 text-sm">
        <span class="mono text-xs text-stone-400 tabular-nums w-8">{String(i + 1).padStart(2, '0')}</span>
        <span class="font-medium w-32">{$locale === 'pt' ? r.pt : r.en}</span>
        <span class="mono text-xs text-stone-500 tabular-nums">{r.min}–{r.max}%</span>
        <span class="text-[13px] text-stone-500 hidden sm:inline">{$locale === 'pt' ? r.description_pt : r.description_en}</span>
      </div>
    {/each}
  </div>
</section>
