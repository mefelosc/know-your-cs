<script lang="ts">
  import { page } from '$app/stores';
  import { locale, t } from '$lib/i18n';
  import { getArea } from '$lib/curriculum';
  import { progress, areaScore, isTopicDone } from '$lib/progress';
  import { getRank } from '$lib/ranks';
  import RankBadge from '$lib/components/RankBadge.svelte';
  import ProgressBar from '$lib/components/ProgressBar.svelte';

  $: id = $page.params.id;
  $: area = getArea($locale, id);
  $: topicIds = area?.topics.map((t) => t.id) ?? [];
  $: score = area ? areaScore($progress, area.id, topicIds) : 0;
  $: rank = getRank(score);
</script>

{#if !area}
  <div class="max-w-3xl mx-auto px-4 py-16 text-center">
    <p class="text-slate-400">Area not found.</p>
    <a href="/" class="text-cyan-300 text-sm font-bold">← home</a>
  </div>
{:else}
  <div class="max-w-4xl mx-auto px-4 pt-10 pb-8">
    <a href="/" class="text-xs font-bold text-slate-500 hover:text-slate-300 transition-colors">← know-your-cs</a>
    <div class="mt-3 flex items-start gap-4">
      <span class="text-5xl">{area.icon}</span>
      <div class="flex-1">
        <h1 class="text-3xl font-black tracking-tight">{area.title}</h1>
        <p class="text-slate-400 text-sm mt-1">{area.tagline}</p>
      </div>
      <RankBadge {score} size="lg" />
    </div>
    <p class="text-slate-400 text-[15px] leading-relaxed mt-4 max-w-2xl">{area.description}</p>
    <div class="mt-4 max-w-2xl">
      <ProgressBar value={score} color={rank.color} />
      <p class="text-xs text-slate-500 mt-1.5">{$locale === 'pt' ? rank.description_pt : rank.description_en}</p>
    </div>

    <div class="mt-8 grid gap-3">
      {#each area.topics as topic, i}
        {@const best = $progress.quizBest[topic.id] ?? 0}
        {@const done = best >= 70}
        {@const self = $progress.selfCheck[topic.id]}
        <a
          href="/topic/{topic.id}"
          class="group rounded-2xl border p-5 transition-all hover:-translate-y-0.5 {done ? 'border-emerald-400/30 bg-emerald-400/[0.04] hover:border-emerald-300/50' : 'border-white/10 bg-white/[0.03] hover:border-white/25'}"
        >
          <div class="flex items-start gap-4">
            <span class="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0 {done ? 'bg-emerald-400 text-slate-950' : 'bg-white/10 text-slate-300'}">
              {done ? '✓' : i + 1}
            </span>
            <div class="flex-1 min-w-0">
              <h3 class="font-bold text-[15px] group-hover:text-cyan-200 transition-colors">{topic.title}</h3>
              <p class="text-[13px] text-slate-500 mt-0.5 line-clamp-2">{topic.why}</p>
              <div class="mt-2.5 flex items-center gap-2 flex-wrap text-[11px]">
                <span class="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400 tabular-nums">{topic.quiz.length} quiz</span>
                <span class="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400">{topic.videos.length} vídeo · {topic.readings.length} leitura · {topic.books.length} livro</span>
                {#if best > 0}<span class="px-2 py-0.5 rounded-full border tabular-nums {done ? 'border-emerald-400/40 text-emerald-300' : 'border-amber-300/40 text-amber-300'}">{best}%</span>{/if}
                {#if self === 'yes'}<span class="px-2 py-0.5 rounded-full border border-violet-400/40 text-violet-300">{$locale === 'pt' ? 'sei explicar' : 'can explain'}</span>{/if}
              </div>
            </div>
            <span class="text-slate-600 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all">→</span>
          </div>
        </a>
      {/each}
    </div>
  </div>
{/if}
