<script lang="ts">
  import { page } from '$app/stores';
  import { locale, tt } from '$lib/i18n';
  import { getTopic, getArea, orderedTopicIds, resourceCounts } from '$lib/curriculum';
  import { progress, recordTopicScore, recordSelfCheck, toggleViewed, viewedCount, isTopicUnlocked, isTopicDone } from '$lib/progress';
  import QuizPlayer from '$lib/components/QuizPlayer.svelte';
  import ArticleBody from '$lib/components/ArticleBody.svelte';

  let tab: 'learn' | 'quiz' = 'learn';
  let quizKey = 0;

  $: id = $page.params.id ?? '';
  // SvelteKit reaproveita a página ao navegar entre tópicos:
  // volta sempre para o conteúdo, nunca cai direto no quiz da próxima etapa
  $: resetForTopic(id);
  function resetForTopic(_id: string) {
    tab = 'learn';
    quizKey += 1;
  }
  $: found = getTopic($locale, id);
  $: topic = found?.topic;
  $: area = found ? getArea($locale, found.area.id) : undefined;
  $: ids = orderedTopicIds($locale);
  $: counts = resourceCounts($locale);
  $: resCount = topic ? counts[topic.id] ?? 0 : 0;
  $: seen = topic ? viewedCount($progress, topic.id, resCount) : 0;
  $: allSeen = resCount > 0 && seen >= resCount;
  $: unlocked = topic ? isTopicUnlocked($progress, ids, counts, topic.id) : false;
  $: done = topic ? isTopicDone($progress, topic.id, resCount) : false;
  $: best = topic ? ($progress.quizBest[topic.id] ?? 0) : 0;
  $: self = topic ? $progress.selfCheck[topic.id] : undefined;
  $: resources = topic
    ? [
        ...topic.videos.map((v, i) => ({ kind: 'video' as const, title: v.title, url: v.url, meta: v.meta, idx: i })),
        ...topic.readings.map((r, i) => ({ kind: 'reading' as const, title: r.title, url: r.url, meta: undefined, idx: topic!.videos.length + i })),
        ...topic.books.map((b, i) => ({ kind: 'book' as const, title: `${b.title} — ${b.author}`, url: b.url, meta: b.chapter, idx: topic!.videos.length + topic!.readings.length + i }))
      ]
    : [];

  function onFinish(e: CustomEvent<{ score: number }>) {
    if (topic) recordTopicScore(topic.id, e.detail.score);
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
{:else if !unlocked && found.prev}
  <div class="max-w-2xl mx-auto px-4 pt-16 pb-8 text-center">
    <p class="mono text-4xl">🔒</p>
    <h1 class="text-2xl font-bold tracking-tight mt-4">{topic.title}</h1>
    <p class="mono text-xs text-stone-500 mt-2 tabular-nums">{$locale === 'pt' ? 'etapa' : 'step'} {String(found.index + 1).padStart(2, '0')}/{String(found.total).padStart(2, '0')}</p>
    <p class="text-sm text-stone-600 dark:text-stone-400 mt-3">{tt($locale, 'locked_hint')}</p>
    <a href="/topic/{found.prev.topicId}" class="inline-block mt-5 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-3">
      ← {found.prev.title}
    </a>
  </div>
{:else}
  <div class="max-w-3xl mx-auto px-4 pt-10 pb-8">
    <div class="mono flex items-center gap-2 text-xs text-stone-500">
      <a href="/" class="hover:underline underline-offset-4">know-your-cs</a>
      <span>/</span>
      <a href="/area/{area.id}" class="hover:underline underline-offset-4">{area.title}</a>
      <span class="ml-auto tabular-nums">{$locale === 'pt' ? 'etapa' : 'step'} {String(found.index + 1).padStart(2, '0')}/{String(found.total).padStart(2, '0')}</span>
    </div>

    <h1 class="text-3xl font-bold tracking-tight mt-3">{topic.title}</h1>
    <div class="mono mt-3 flex items-center gap-2 flex-wrap text-[11px]">
      {#if done}<span class="px-2 py-0.5 rounded border border-stone-900 dark:border-stone-100 font-bold">✓ {tt($locale, 'done_label')}</span>{/if}
      {#if best > 0}<span class="px-2 py-0.5 rounded border border-stone-300 dark:border-stone-700 tabular-nums text-stone-600 dark:text-stone-400">quiz {best}%</span>{/if}
      <span class="px-2 py-0.5 rounded border border-stone-300 dark:border-stone-700 tabular-nums text-stone-600 dark:text-stone-400">{seen}/{resCount} {tt($locale, 'seen_of')}</span>
      {#if self === 'yes'}<span class="px-2 py-0.5 rounded border border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400">✦ {tt($locale, 'can_explain')}</span>{/if}
    </div>

    <div class="mt-5 flex gap-1 p-1 rounded-lg bg-stone-200/60 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 w-fit">
      <button on:click={() => (tab = 'learn')} class="px-5 py-2 rounded-md text-sm font-semibold transition-colors {tab === 'learn' ? 'bg-white dark:bg-stone-950 shadow-sm' : 'text-stone-500'}">{tt($locale, 'learn_tab')}</button>
      <button
        on:click={() => { if (allSeen) tab = 'quiz'; }}
        disabled={!allSeen}
        title={allSeen ? '' : tt($locale, 'quiz_locked_hint')}
        class="px-5 py-2 rounded-md text-sm font-semibold transition-colors {tab === 'quiz' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-500'} disabled:opacity-40 disabled:cursor-not-allowed"
      >{tt($locale, 'quiz_tab')} · {topic.quiz.length} {#if !allSeen}🔒{/if}</button>
    </div>

    {#if tab === 'learn'}
      <div class="mt-5 grid gap-3">
        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-5">
          <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-1.5">{tt($locale, 'why_matters')}</p>
          <p class="text-[15px] leading-relaxed">{topic.why}</p>
        </div>

        {#if topic.content?.length}
          <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-5 sm:p-7">
            <ArticleBody blocks={topic.content} />
          </div>
        {/if}

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-5">
          <p class="font-bold text-sm mb-3">📚 {tt($locale, 'go_deeper')}</p>
          {#each [['video', tt($locale, 'video')], ['reading', tt($locale, 'reading')], ['book', tt($locale, 'book')]] as [kind, label]}
            <p class="font-semibold text-sm mt-4 first:mt-0 mb-2">{label}</p>
            {#each resources.filter((r) => r.kind === kind) as r}
              {@const rid = `${topic.id}#${r.idx}`}
              {@const isSeen = !!$progress.viewed[rid]}
              <div class="flex items-start gap-3 rounded-lg border px-4 py-3 mb-2 {isSeen ? 'border-stone-300 dark:border-stone-700 bg-stone-100/60 dark:bg-white/[0.03]' : 'border-stone-200 dark:border-stone-800'}">
                <button
                  on:click={() => toggleViewed(rid)}
                  aria-pressed={isSeen}
                  title={isSeen ? tt($locale, 'mark_unseen') : tt($locale, 'mark_seen')}
                  class="mono mt-0.5 w-5 h-5 rounded border flex items-center justify-center text-xs shrink-0 {isSeen ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-400 dark:border-stone-600 text-transparent'}"
                >✓</button>
                <div class="flex-1 min-w-0">
                  {#if r.url}
                    <a href={r.url} target="_blank" rel="noreferrer" class="text-sm font-medium hover:underline underline-offset-4 {isSeen ? 'text-stone-500' : ''}">{r.title} <span class="text-stone-400">↗</span></a>
                  {:else}
                    <p class="text-sm font-medium {isSeen ? 'text-stone-500' : ''}">{r.title}</p>
                  {/if}
                  {#if r.meta}<p class="text-xs text-stone-500 mt-0.5">{r.meta}</p>{/if}
                </div>
              </div>
            {/each}
          {/each}
          {#if !allSeen}
            <p class="mono text-[11px] text-stone-500 mt-3 tabular-nums">{seen}/{resCount} {tt($locale, 'seen_of')} — {tt($locale, 'quiz_locked_hint')}</p>
          {/if}
        </div>

        <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-5">
          <p class="font-semibold text-sm">🪞 {tt($locale, 'explain_check')}</p>
          <p class="text-[13px] text-stone-500 mt-1">{topic.explainPrompt}</p>
          <div class="flex gap-2 mt-3">
            <button on:click={() => recordSelfCheck(topic.id, 'yes')} class="flex-1 rounded-lg text-sm font-semibold py-2.5 border transition-colors {self === 'yes' ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 hover:border-stone-500'}">{tt($locale, 'can_explain')}</button>
            <button on:click={() => recordSelfCheck(topic.id, 'maybe')} class="flex-1 rounded-lg text-sm font-semibold py-2.5 border transition-colors {self === 'maybe' ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 hover:border-stone-500'}">{tt($locale, 'almost')}</button>
            <button on:click={() => recordSelfCheck(topic.id, 'no')} class="flex-1 rounded-lg text-sm font-semibold py-2.5 border transition-colors {self === 'no' ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 hover:border-stone-500'}">{tt($locale, 'cannot')}</button>
          </div>
        </div>

        <button on:click={() => { if (allSeen) tab = 'quiz'; }} disabled={!allSeen} class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm py-3.5 disabled:opacity-40 disabled:cursor-not-allowed">
          {$locale === 'pt' ? 'Fazer o quiz (exige 100%) →' : 'Take the quiz (requires 100%) →'}
        </button>
      </div>
    {:else}
      <div class="mt-5 rounded-xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6">
        {#key quizKey}
          <QuizPlayer
            questions={topic.quiz}
            reviewLabel={$locale === 'pt' ? 'Revisar o conteúdo deste tópico' : 'Review this topic’s content'}
            on:finish={onFinish}
            on:review={() => (tab = 'learn')}
          >
            <div slot="actions" class="mt-4 flex gap-2 justify-center">
              <button on:click={retry} class="rounded-lg border border-stone-300 dark:border-stone-700 text-sm font-semibold px-5 py-2.5">{tt($locale, 'retry')}</button>
              {#if found.next}
                <a href="/topic/{found.next.topicId}" class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-semibold px-5 py-2.5">{tt($locale, 'up_next')}: {found.next.title} →</a>
              {:else}
                <a href="/" class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-semibold px-5 py-2.5">know-your-cs ✓</a>
              {/if}
            </div>
          </QuizPlayer>
        {/key}
      </div>
    {/if}
  </div>
{/if}
