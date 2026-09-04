<script lang="ts">
  import { page } from '$app/stores';
  import { locale, t, tt } from '$lib/i18n';
  import { getTopic, getArea } from '$lib/curriculum';
  import { progress, recordTopicScore, recordSelfCheck } from '$lib/progress';
  import QuizPlayer from '$lib/components/QuizPlayer.svelte';
  import RankBadge from '$lib/components/RankBadge.svelte';

  let tab: 'learn' | 'quiz' = 'learn';
  let quizKey = 0;
  let lastScore: number | null = null;

  $: id = $page.params.id;
  $: found = getTopic($locale, id);
  $: topic = found?.topic;
  $: area = found ? getArea($locale, found.area.id) : undefined;
  $: best = topic ? ($progress.quizBest[topic.id] ?? 0) : 0;
  $: self = topic ? $progress.selfCheck[topic.id] : undefined;

  function onFinish(e: CustomEvent<{ score: number }>) {
    if (!topic) return;
    lastScore = e.detail.score;
    recordTopicScore(topic.id, e.detail.score);
  }

  function retry() {
    quizKey += 1;
    lastScore = null;
  }

  function setSelf(v: 'yes' | 'maybe' | 'no') {
    if (topic) recordSelfCheck(topic.id, v);
  }
</script>

{#if !topic || !area}
  <div class="max-w-3xl mx-auto px-4 py-16 text-center">
    <p class="text-slate-400">Topic not found.</p>
    <a href="/" class="text-cyan-300 text-sm font-bold">← home</a>
  </div>
{:else}
  <div class="max-w-3xl mx-auto px-4 pt-10 pb-8">
    <div class="flex items-center gap-2 text-xs font-bold">
      <a href="/" class="text-slate-500 hover:text-slate-300">know-your-cs</a>
      <span class="text-slate-700">/</span>
      <a href="/area/{area.id}" class="text-slate-500 hover:text-slate-300">{area.title}</a>
    </div>

    <h1 class="text-3xl font-black tracking-tight mt-3">{topic.title}</h1>
    <div class="mt-3 flex items-center gap-2 flex-wrap">
      {#if best > 0}<RankBadge score={best} size="sm" />{/if}
      {#if self === 'yes'}<span class="text-[11px] font-bold px-2 py-0.5 rounded-full border border-violet-400/40 text-violet-300">✦ {tt($locale, 'can_explain')}</span>{/if}
    </div>

    <div class="mt-5 flex gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 w-fit">
      <button on:click={() => (tab = 'learn')} class="px-5 py-2 rounded-lg text-sm font-bold transition-all {tab === 'learn' ? 'bg-white text-slate-950' : 'text-slate-400 hover:text-white'}">{tt($locale, 'learn_tab')}</button>
      <button on:click={() => (tab = 'quiz')} class="px-5 py-2 rounded-lg text-sm font-bold transition-all {tab === 'quiz' ? 'bg-cyan-400 text-slate-950' : 'text-slate-400 hover:text-white'}">{tt($locale, 'quiz_tab')} · {topic.quiz.length}</button>
    </div>

    {#if tab === 'learn'}
      <div class="mt-5 grid gap-3">
        <div class="rounded-2xl border border-violet-400/25 bg-violet-400/[0.06] p-5">
          <p class="text-[11px] font-bold uppercase tracking-widest text-violet-300 mb-1.5">{tt($locale, 'why_matters')}</p>
          <p class="text-[15px] text-slate-200 leading-relaxed">{topic.why}</p>
        </div>

        <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p class="font-bold text-sm mb-3">🎬 {tt($locale, 'video')}</p>
          {#each topic.videos as v}
            <a href={v.url} target="_blank" rel="noreferrer" class="block rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 mb-2 hover:border-cyan-300/40 hover:bg-white/[0.05] transition-all group">
              <span class="text-sm font-semibold text-slate-100 group-hover:text-cyan-200">{v.title} <span class="text-cyan-400">↗</span></span>
              {#if v.meta}<span class="block text-xs text-slate-500 mt-0.5">{v.meta}</span>{/if}
            </a>
          {/each}
          <p class="font-bold text-sm mt-5 mb-3">📖 {tt($locale, 'reading')}</p>
          {#each topic.readings as r}
            <a href={r.url} target="_blank" rel="noreferrer" class="block rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 mb-2 hover:border-cyan-300/40 hover:bg-white/[0.05] transition-all group">
              <span class="text-sm font-semibold text-slate-100 group-hover:text-cyan-200">{r.title} <span class="text-cyan-400">↗</span></span>
            </a>
          {/each}
          <p class="font-bold text-sm mt-5 mb-3">📚 {tt($locale, 'book')}</p>
          {#each topic.books as b}
            <div class="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
              <p class="text-sm font-semibold text-slate-100">{b.title}</p>
              <p class="text-xs text-slate-500 mt-0.5">{b.author} · {b.chapter}</p>
              {#if b.url}<a href={b.url} target="_blank" rel="noreferrer" class="text-xs font-bold text-cyan-300 hover:text-cyan-200">{$locale === 'pt' ? 'Acessar material →' : 'Open material →'}</a>{/if}
            </div>
          {/each}
        </div>

        <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p class="font-bold text-sm">🪞 {tt($locale, 'explain_check')}</p>
          <p class="text-[13px] text-slate-500 mt-1 mb-1">{topic.explainPrompt}</p>
          <p class="text-xs text-slate-600 mb-3">{tt($locale, 'explain_prompt')}</p>
          <div class="flex gap-2">
            <button on:click={() => setSelf('yes')} class="flex-1 rounded-xl text-sm font-bold py-2.5 border transition-all {self === 'yes' ? 'bg-emerald-400 text-slate-950 border-emerald-400' : 'border-white/15 text-slate-300 hover:border-emerald-300/50'}">{tt($locale, 'can_explain')}</button>
            <button on:click={() => setSelf('maybe')} class="flex-1 rounded-xl text-sm font-bold py-2.5 border transition-all {self === 'maybe' ? 'bg-amber-300 text-slate-950 border-amber-300' : 'border-white/15 text-slate-300 hover:border-amber-200/50'}">{tt($locale, 'almost')}</button>
            <button on:click={() => setSelf('no')} class="flex-1 rounded-xl text-sm font-bold py-2.5 border transition-all {self === 'no' ? 'bg-white text-slate-950 border-white' : 'border-white/15 text-slate-300 hover:border-white/40'}">{tt($locale, 'cannot')}</button>
          </div>
        </div>

        <button on:click={() => (tab = 'quiz')} class="rounded-xl bg-cyan-400 text-slate-950 font-extrabold text-sm py-3.5 hover:bg-cyan-300 transition-colors">
          {$locale === 'pt' ? 'Fazer o quiz agora →' : 'Take the quiz now →'}
        </button>
      </div>
    {:else}
      <div class="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        {#key quizKey}
          <QuizPlayer questions={topic.quiz} on:finish={onFinish}>
            <div slot="actions" class="mt-4 flex gap-2 justify-center">
              <button on:click={retry} class="rounded-xl border border-white/15 text-sm font-bold px-5 py-2.5 hover:bg-white/5">{tt($locale, 'retry')}</button>
              <a href="/area/{area.id}" class="rounded-xl bg-white text-slate-950 text-sm font-bold px-5 py-2.5 hover:bg-slate-200">{tt($locale, 'back_area')}</a>
            </div>
          </QuizPlayer>
        {/key}
        {#if lastScore !== null && lastScore < 70}
          <button on:click={retry} class="mt-2 w-full text-xs font-bold text-slate-500 hover:text-slate-300">{tt($locale, 'retry')} ↺</button>
        {/if}
      </div>
    {/if}
  </div>
{/if}
