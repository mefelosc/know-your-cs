<script lang="ts">
  import { locale } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { getOrderedTopics, resourceCounts, LEVELS, type LevelId } from '$lib/curriculum';
  import { seededShuffle } from '$lib/quiz';
  import { gamification, grantBadge, pushToast, todayLocal } from '$lib/gamification';
  import QuizPlayer from '$lib/components/QuizPlayer.svelte';
  import type { QuizQuestion } from '$lib/types';

  export let data: { level: LevelId };

  $: meta = LEVELS.find((l) => l.id === data.level)!;
  $: ordered = getOrderedTopics($locale).filter((o) => meta.areaIds.includes(o.area.id));
  $: counts = resourceCounts($locale);
  $: tids = ordered.map((o) => o.topic.id);
  $: doneCount = tids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
  $: open = tids.length > 0 && doneCount === tids.length;
  $: today = todayLocal();
  $: pool = ordered.flatMap((o) => o.topic.quiz);
  $: picked = seededShuffle(pool, `${data.level}:${today}`).slice(0, 25) as QuizQuestion[];
  let finished100 = false;

  function onFinish(e: CustomEvent<{ score: number }>) {
    if (e.detail.score < 100) return;
    finished100 = true;
    gamification.update((g) => {
      const next = grantBadge(g, `${data.level}-done`);
      if (next !== g) pushToast([`${data.level}-done`]);
      return next;
    });
  }
</script>

<div class="max-w-3xl mx-auto px-4 pt-10 pb-8">
  <a href="/" class="mono text-xs text-stone-500 dark:text-stone-400 hover:underline underline-offset-4">← know-your-cs</a>
  <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mt-4 mb-1">
    {$locale === 'pt' ? 'Quiz final' : 'Final quiz'}
  </p>
  <h1 class="serif text-4xl font-bold">{meta[$locale].name}</h1>
  <p class="text-stone-600 dark:text-stone-400 mt-2">{picked.length} {$locale === 'pt' ? 'questões sorteadas do nível' : 'questions drawn from the level'}</p>

  {#if !open}
    <p class="mt-4 rounded-xl border border-stone-200 dark:border-stone-800 p-4 text-sm">
      {$locale === 'pt' ? `Conclua os ${tids.length} tópicos do nível para abrir.` : `Complete the level's ${tids.length} topics to open.`}
      ({doneCount}/{tids.length})
    </p>
  {:else if finished100}
    <p class="mt-4 rounded-xl border border-stone-200 dark:border-stone-800 p-4 text-sm font-semibold">
      ✓ 100% — {$locale === 'pt' ? 'nível dominado. Badge registrado.' : 'level mastered. Badge recorded.'}
    </p>
  {:else}
    <div class="mt-4 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6">
      {#key `${data.level}-${today}`}
        <QuizPlayer questions={picked} on:finish={onFinish} />
      {/key}
    </div>
  {/if}
</div>
