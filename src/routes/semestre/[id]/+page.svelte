<script lang="ts">
  import { page } from '$app/stores';
  import { locale, t } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { getTopic, resourceCounts } from '$lib/curriculum';
  import { SEMESTERS, getSemester, semesterScore, isSemesterOpen, isSemesterDone, isTopicOpen } from '$lib/semesters';
  import { reviewUnlock } from '$lib/unlock';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';

  $: semId = $page.params.id ?? '';
  $: sem = getSemester(semId);
  $: idx = SEMESTERS.findIndex((s) => s.id === semId);
  $: counts = resourceCounts($locale);
  $: open = sem ? ($reviewUnlock || isSemesterOpen($progress, counts, sem.id)) : false;
  $: sc = sem ? semesterScore($progress, counts, sem.id) : { done: 0, total: 0 };
  $: prev = idx > 0 ? SEMESTERS[idx - 1] : null;
  $: next = idx >= 0 && idx < SEMESTERS.length - 1 ? SEMESTERS[idx + 1] : null;
  $: nextOpen = sem ? next && isSemesterDone($progress, counts, sem.id) : false;
  $: firstTodo = sem?.topicIds.find((id) => !isTopicDone($progress, id, counts[id] ?? 0));

  const OFFSETS = [0, -56, 56, -32, 32, 0];
  $: docTitle = sem ? `${sem[$locale].name} · know-your-cs` : 'Roadmap · know-your-cs';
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
        <!-- TEMPORÁRIO revisão: remover com unlock.ts -->
        <p class="mt-4 flex justify-center"><ReviewUnlock /></p>
      </div>
    {:else}
      <a href="/capitulos" class="inline-block mt-6 text-[13px] text-stone-500 hover:text-stone-900 dark:hover:text-stone-100">{$t('back_chapters')}</a>
      <header class="pt-3 pb-2 text-center">
        <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 tabular-nums">
          {$t('chapter_word')} {idx + 1} · {sc.done}/{sc.total} · {sc.total ? Math.round((sc.done / sc.total) * 100) : 0}%
        </p>
        <h1 class="serif text-3xl sm:text-4xl mt-2">{sem[$locale].name}</h1>
        <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-2 max-w-xl mx-auto">{sem[$locale].tagline}</p>
        <p class="mono mt-3 text-xs text-stone-500 dark:text-stone-400">
          {$t('suggested_load')}: {sc.total} {$t('topics')} · Ritual: {$t('ritual_full')}
        </p>
      </header>

      <ol class="mt-4 grid">
        {#each sem.topicIds as tid, i}
          {@const topic = getTopic($locale, tid)?.topic}
          {@const done = isTopicDone($progress, tid, counts[tid] ?? 0)}
          {@const open = $reviewUnlock || done || isTopicOpen($progress, counts, tid)}
          {@const isNow = open && !done && tid === firstTodo}
          {#if topic}
            <li class="flex justify-center items-center min-h-[88px]">
              <span
                class="flex items-center gap-3 {open ? '' : 'opacity-60'}"
                style="transform: translateX({OFFSETS[i % OFFSETS.length]}px); {i % 2 ? 'flex-direction: row-reverse; text-align: right;' : ''}"
                title={open ? '' : $t('unlock_hint')}
              >
                {#if open}
                <a
                  href="/topic/{tid}"
                  class="w-14 h-14 rounded-full border-[3px] grid place-items-center text-lg font-bold transition-transform
                    {done
                    ? 'bg-stone-900 border-stone-900 text-white dark:bg-stone-100 dark:border-stone-100 dark:text-stone-900'
                    : isNow
                      ? 'border-stone-900 dark:border-stone-100 scale-110 bg-white dark:bg-stone-950'
                      : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 text-stone-400'}"
                  aria-label={topic.title}
                >
                  {done ? '✓' : isNow ? '▶' : open ? '·' : '🔒'}
                </a>
                {:else}
                <span
                  class="w-14 h-14 rounded-full border-[3px] border-stone-300 dark:border-stone-700 grid place-items-center text-lg text-stone-400 bg-white dark:bg-stone-950"
                  aria-label={topic.title}
                >🔒</span>
                {/if}
                {#if open}
                <a href="/topic/{tid}" class="block rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/40 px-3 py-1.5 max-w-[250px] hover:border-stone-400 dark:hover:border-stone-600 transition-colors">
                  <span class="block font-bold text-sm leading-snug">{topic.title}</span>
                  <span class="block text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">{$t('ritual_line')}</span>
                </a>
                {:else}
                <span class="block rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-1.5 max-w-[250px]">
                  <span class="block font-bold text-sm leading-snug">{topic.title}</span>
                  <span class="block text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">{$t('locked')}</span>
                </span>
                {/if}
              </span>
            </li>
          {/if}
        {/each}
      </ol>

      <div class="text-center my-4">
        <div class="inline-block rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/40 px-5 py-3 max-w-xl">
          <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{$t('milestone_label')}</p>
          <p class="serif italic text-[15px] mt-1">{sem[$locale].milestone}</p>
          {#if sc.done === sc.total && sc.total > 0}
            <p class="text-sm font-bold mt-2">✓ {$t('review_done')}</p>
          {/if}
        </div>
      </div>

      <div class="mt-2 max-w-md mx-auto"><ProgressBar value={sc.total ? Math.round((sc.done / sc.total) * 100) : 0} /></div>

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
