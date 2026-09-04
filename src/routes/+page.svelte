<script lang="ts">
  import { locale, t, tt } from '$lib/i18n';
  import { progress, areaScore, globalScore, markStartedFromZero } from '$lib/progress';
  import { getAreas } from '$lib/curriculum';
  import { RANKS, getRank } from '$lib/ranks';
  import RankBadge from '$lib/components/RankBadge.svelte';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import { goto } from '$app/navigation';

  $: areas = getAreas($locale);
  $: areaStats = areas.map((a) => {
    const ids = a.topics.map((t) => t.id);
    const score = areaScore($progress, a.id, ids);
    const done = ids.filter((id) => ($progress.quizBest[id] ?? 0) >= 70).length;
    return { area: a, score, done, total: ids.length };
  });
  $: gScore = globalScore($progress, areas.map((a) => ({ id: a.id, topicIds: a.topics.map((t) => t.id) })));
  $: gRank = getRank(gScore);
  $: hasStarted = Object.keys($progress.quizBest).length > 0 || $progress.diagnosticDone;

  function startZero() {
    markStartedFromZero();
    const first = areas[0];
    if (first) goto(`/area/${first.id}`);
  }
</script>

<!-- HERO -->
<section class="relative overflow-hidden">
  <div class="absolute inset-0 bg-gradient-to-b from-violet-600/20 via-transparent to-transparent pointer-events-none"></div>
  <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none"></div>
  <div class="max-w-6xl mx-auto px-4 pt-14 pb-10 relative">
    <p class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-cyan-300 border border-cyan-300/25 bg-cyan-300/10 rounded-full px-3 py-1.5 mb-5">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
      {$t('hero_badge')}
    </p>
    <h1 class="text-4xl sm:text-6xl font-black tracking-tight leading-[1.05] max-w-3xl">
      {$t('hero_title_a')}<br />
      <span class="bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">{$t('hero_title_b')}</span>
    </h1>
    <p class="mt-5 text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">{$t('hero_sub')}</p>

    <div class="mt-7 flex flex-wrap gap-3">
      <a href="/diagnostic" class="rounded-xl bg-cyan-400 text-slate-950 font-extrabold text-sm px-6 py-3.5 hover:bg-cyan-300 hover:-translate-y-0.5 transition-all shadow-lg shadow-cyan-500/20">
        ⚡ {$t('cta_diagnostic')}
      </a>
      {#if hasStarted}
        <a href="/area/{areas[0]?.id}" class="rounded-xl bg-white/10 border border-white/15 font-bold text-sm px-6 py-3.5 hover:bg-white/15 transition-all">
          {$t('cta_continue')} →
        </a>
      {:else}
        <button on:click={startZero} class="rounded-xl bg-white/10 border border-white/15 font-bold text-sm px-6 py-3.5 hover:bg-white/15 transition-all">
          {$t('cta_zero')} →
        </button>
      {/if}
    </div>

    {#if hasStarted}
      <div class="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 max-w-2xl flex items-center gap-4">
        <div class="flex-1">
          <p class="text-xs uppercase tracking-widest text-slate-500 font-bold mb-1.5">{$t('global_rank')}</p>
          <div class="flex items-center gap-3 flex-wrap">
            <RankBadge score={gScore} size="lg" />
            <span class="text-xs text-slate-500">{$locale === 'pt' ? gRank.description_pt : gRank.description_en}</span>
          </div>
          <div class="mt-3"><ProgressBar value={gScore} color={gRank.color} /></div>
        </div>
      </div>
    {/if}
  </div>
</section>

<!-- HOW -->
<section class="max-w-6xl mx-auto px-4 py-8">
  <div class="grid sm:grid-cols-3 gap-3">
    <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-white/20 transition-colors">
      <div class="text-2xl mb-2">🎯</div>
      <h3 class="font-bold text-[15px] mb-1.5">{$t('how_1_t')}</h3>
      <p class="text-sm text-slate-400 leading-relaxed">{$t('how_1_d')}</p>
    </div>
    <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-white/20 transition-colors">
      <div class="text-2xl mb-2">🏅</div>
      <h3 class="font-bold text-[15px] mb-1.5">{$t('how_2_t')}</h3>
      <p class="text-sm text-slate-400 leading-relaxed">{$t('how_2_d')}</p>
    </div>
    <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-white/20 transition-colors">
      <div class="text-2xl mb-2">🔁</div>
      <h3 class="font-bold text-[15px] mb-1.5">{$t('how_3_t')}</h3>
      <p class="text-sm text-slate-400 leading-relaxed">{$t('how_3_d')}</p>
    </div>
  </div>
</section>

<!-- RANKS -->
<section class="max-w-6xl mx-auto px-4 py-6">
  <h2 class="text-xl font-extrabold tracking-tight mb-1">{$t('ranks_title')}</h2>
  <p class="text-sm text-slate-500 mb-4">{$t('per_area')} · 0–100%</p>
  <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
    {#each RANKS as r}
      <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:-translate-y-0.5 transition-transform" style="border-top: 2px solid {r.color}">
        <p class="font-extrabold text-sm" style="color: {r.color}">{$locale === 'pt' ? r.pt : r.en}</p>
        <p class="text-[11px] text-slate-500 tabular-nums mt-0.5">{r.min}–{r.max}%</p>
        <p class="text-xs text-slate-400 mt-2 leading-relaxed">{$locale === 'pt' ? r.description_pt : r.description_en}</p>
      </div>
    {/each}
  </div>
</section>

<!-- TRACKS -->
<section class="max-w-6xl mx-auto px-4 py-8" id="trilhas">
  <h2 class="text-xl font-extrabold tracking-tight">{$t('tracks_title')}</h2>
  <p class="text-sm text-slate-500 mt-1 mb-5">{$t('tracks_sub')}</p>
  <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
    {#each areaStats as { area, score, done, total }}
      <a href="/area/{area.id}" class="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-cyan-300/40 hover:bg-white/[0.05] hover:-translate-y-0.5 transition-all">
        <div class="flex items-start justify-between gap-2 mb-3">
          <span class="text-3xl">{area.icon}</span>
          <RankBadge {score} size="sm" />
        </div>
        <h3 class="font-bold text-[15px] leading-tight group-hover:text-cyan-200 transition-colors">{area.title}</h3>
        <p class="text-xs text-slate-500 mt-1">{area.tagline}</p>
        <div class="mt-3"><ProgressBar value={score} /></div>
        <div class="mt-2.5 flex items-center justify-between text-xs">
          <span class="text-slate-500 tabular-nums">{done}/{total} · {area.topics.reduce((n, t) => n + t.quiz.length, 0)} {$t('questions')}</span>
          <span class="font-bold text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity">{$t('start_area')} →</span>
        </div>
      </a>
    {/each}
  </div>
</section>
