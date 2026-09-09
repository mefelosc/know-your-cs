<script lang="ts">
  import { page } from '$app/stores';
  import { locale, t } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { getTopic, resourceCounts } from '$lib/curriculum';
  import { SEMESTERS, getSemester, semesterScore, isSemesterOpen, isSemesterDone, isTopicOpen } from '$lib/semesters';
  import { reviewUnlock } from '$lib/unlock';
  import { depthMeta } from '$lib/depth';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';

  $: semId = $page.params.id ?? '';
  $: sem = getSemester(semId);
  $: idx = SEMESTERS.findIndex((s) => s.id === semId);
  $: counts = resourceCounts($locale);
  $: open = sem ? ($reviewUnlock || isSemesterOpen($progress, counts, sem.id)) : false;
  $: sc = sem ? semesterScore($progress, counts, sem.id) : { done: 0, total: 0 };
  $: pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0;
  $: prev = idx > 0 ? SEMESTERS[idx - 1] : null;
  $: next = idx >= 0 && idx < SEMESTERS.length - 1 ? SEMESTERS[idx + 1] : null;
  $: nextOpen = sem ? next && isSemesterDone($progress, counts, sem.id) : false;
  $: firstTodo = sem?.topicIds.find((id) => !isTopicDone($progress, id, counts[id] ?? 0));
  $: bossId = sem?.topicIds[sem.topicIds.length - 1];
  $: boss = bossId ? getTopic($locale, bossId)?.topic : undefined;

  $: docTitle = sem ? `${sem[$locale].name} · know-your-cs` : 'Circuito · know-your-cs';
</script>

<svelte:head>
  <title>{docTitle}</title>
</svelte:head>

{#if sem}

  <div class="max-w-4xl mx-auto px-4">
    {#if !open && prev}
      <div class="mt-10 rounded-2xl border-2 border-dashed border-stone-300 dark:border-stone-700 p-8 sm:p-12 text-center">
        <p class="text-4xl">🔒</p>
        <h1 class="serif text-3xl sm:text-4xl mt-3">{sem[$locale].name} {$t('gate_locked')}</h1>
        <p class="text-stone-600 dark:text-stone-400 mt-3 max-w-xl mx-auto">
          {$t('gate_body_a')}
          <strong>{prev[$locale].name}</strong>
          {$t('gate_body_b')}
        </p>
        <p class="mt-6 flex flex-wrap gap-3 justify-center">
          <a
            href="/semestre/{prev.id}"
            class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-3 hover:opacity-90 transition-opacity"
          >
            ← {prev[$locale].name}
          </a>
          <a href="/capitulos" class="rounded-lg border border-stone-300 dark:border-stone-700 font-semibold text-sm px-5 py-3 hover:opacity-80">
            {$t('back_chapters')}
          </a>
        </p>
        <p class="mt-4 flex justify-center"><ReviewUnlock /></p>
      </div>
    {:else}
      <a href="/capitulos" class="inline-block mt-6 text-[13px] text-stone-500 hover:text-stone-900 dark:hover:text-stone-100">{$t('back_chapters')}</a>

      <!-- BRIEFING DA MISSÃO -->
      <header class="mt-2 rounded-3xl bg-stone-950 text-stone-50 dark:bg-[#faf6ee] dark:text-stone-950 p-6 sm:p-8">
        <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70 tabular-nums">
          {$t('briefing_kicker')} · {$t('chapter_word')} {idx + 1}/16 · {sc.done}/{sc.total} · {pct}%
        </p>
        <h1 class="serif text-3xl sm:text-4xl mt-2 font-bold">{sem[$locale].name}</h1>
        <p class="text-[15px] opacity-80 mt-2 max-w-xl leading-relaxed">{sem[$locale].tagline}</p>
        <div class="mt-4 max-w-md"><ProgressBar value={pct} /></div>
        <div class="mt-4 grid gap-2 sm:grid-cols-2 text-[13px] leading-relaxed">
          <p class="rounded-xl bg-white/10 dark:bg-stone-950/10 px-4 py-3">
            <span class="mono block text-[10px] uppercase tracking-[0.2em] opacity-70 mb-1">⌖ {$t('milestone_label')}</span>
            <span class="serif italic">{sem[$locale].milestone}</span>
          </p>
          {#if boss}
            <p class="rounded-xl bg-white/10 dark:bg-stone-950/10 px-4 py-3">
              <span class="mono block text-[10px] uppercase tracking-[0.2em] opacity-70 mb-1">★ {$t('boss_label')}</span>
              <span class="font-bold">{boss.title}</span>
              <span class="block opacity-70 text-[12px] mt-0.5">{$t('exp_boss')} · {boss.quiz.length} {$t('fact_questions')}</span>
            </p>
          {/if}
        </div>
        <p class="mono mt-4 text-[11px] opacity-70">
          {$t('suggested_load')}: {sc.total} {$t('topics')} · {$t('exp_ritual')}
        </p>
      </header>

      <!-- TRILHA -->
      <ol class="mt-6 relative ml-3 sm:ml-6 border-l-2 border-stone-200 dark:border-stone-800 space-y-3 pb-2">
        {#each sem.topicIds as tid, i}
          {@const topic = getTopic($locale, tid)?.topic}
          {@const done = isTopicDone($progress, tid, counts[tid] ?? 0)}
          {@const isOpen = $reviewUnlock || done || isTopicOpen($progress, counts, tid)}
          {@const isNow = isOpen && !done && tid === firstTodo}
          {@const isBoss = i === sem.topicIds.length - 1}
          {#if topic}
            <li class="pl-6 sm:pl-8 relative">
              <span
                class="absolute -left-[19px] top-4 w-9 h-9 rounded-full grid place-items-center text-sm font-bold border-2
                  {done
                  ? 'bg-stone-900 border-stone-900 text-white dark:bg-stone-100 dark:border-stone-100 dark:text-stone-900'
                  : isNow
                    ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-950 glass animate-soft-pulse'
                    : isOpen
                      ? 'border-stone-300 dark:border-stone-700 bg-[#faf6ee] dark:bg-stone-950 glass text-stone-400'
                      : 'border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 text-stone-400'}"
                aria-hidden="true"
              >
                {done ? '✓' : isNow ? '▶' : isOpen ? String(i + 1).padStart(2, '0') : '🔒'}
              </span>
              {#if isOpen}
                <a
                  href="/topic/{tid}"
                  class="block rounded-2xl border-2 p-4 transition-colors {isNow ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-900/40' : done ? 'border-stone-200 dark:border-stone-800 bg-stone-100/50 dark:bg-white/[0.02]' : 'border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass hover:border-stone-400 dark:hover:border-stone-600'}"
                >
                  <span class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">
                    {$locale === 'pt' ? 'Aula' : 'Lesson'} {i + 1}/{sem.topicIds.length}{isBoss ? ` · ★ ${$t('boss_label')}` : ''}{isNow ? ` · ${$locale === 'pt' ? 'sua vez' : 'your turn'}` : ''}
                  </span>
                  <span class="block font-bold text-[15px] sm:text-base leading-snug mt-0.5">{topic.title}</span>
                  <span class="block text-[13px] text-stone-600 dark:text-stone-400 mt-1 leading-relaxed line-clamp-2">{topic.why}</span>
                  <span class="mono flex flex-wrap gap-x-3 gap-y-1 mt-2 text-[11px] text-stone-500 tabular-nums">
                    <span>{counts[tid] ?? 0} {$locale === 'pt' ? 'recursos' : 'resources'}</span>
                    <span>{topic.quiz.length} quiz</span>
                    {#if topic.depth}<span title={depthMeta(topic.depth).pt}>{depthMeta(topic.depth).letter} · {depthMeta(topic.depth)[$locale]}</span>{/if}
                    <span class="ml-auto font-bold">{done ? '✓' : isNow ? '▶' : '→'}</span>
                  </span>
                </a>
              {:else}
                <span class="block rounded-2xl border border-stone-200 dark:border-stone-800 p-4 opacity-60" title={$t('unlock_hint')}>
                  <span class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">{$locale === 'pt' ? 'Aula' : 'Lesson'} {i + 1}/{sem.topicIds.length} · {$t('locked')}</span>
                  <span class="block font-bold text-[15px] mt-0.5">{topic.title}</span>
                </span>
              {/if}
            </li>
          {/if}
        {/each}
      </ol>

      {#if sc.done === sc.total && sc.total > 0}
        <div class="mt-4 rounded-2xl border-2 border-stone-900 dark:border-stone-100 p-5 text-center">
          <p class="font-bold">✓ {$t('review_done')} — {sem[$locale].name}</p>
          <p class="mono mt-1 text-[11px] uppercase tracking-[0.15em] text-stone-500 italic">⌖ {sem[$locale].milestone}</p>
        </div>
      {/if}

      <div class="mt-4 max-w-md mx-auto"><ProgressBar value={pct} /></div>

      <nav class="border-t border-stone-200 dark:border-stone-800 mt-6 pt-4 pb-2 flex items-center justify-between gap-3 text-sm">
        <span>{#if prev}<a href="/semestre/{prev.id}" class="font-semibold hover:underline underline-offset-4">← {prev[$locale].name}</a>{:else}<a href="/capitulos" class="hover:underline underline-offset-4">{$t('back_chapters')}</a>{/if}</span>
        <span class="mono text-xs text-stone-500 tabular-nums">{sc.done}/{sc.total}</span>
        <span>
          {#if next}
            {#if nextOpen}
              <a href="/semestre/{next.id}" class="font-semibold hover:underline underline-offset-4">{next[$locale].name} →</a>
            {:else}
              <span class="text-stone-400" title={$t('unlock_hint')}>🔒 {next[$locale].name}</span>
            {/if}
          {:else}
            <span class="text-stone-500">{$t('level_final')}</span>
          {/if}
        </span>
      </nav>
    {/if}
  </div>
{/if}
