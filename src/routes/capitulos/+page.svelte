<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { SEMESTERS, semesterScore, isSemesterOpen, isSemesterDone, phaseOrder } from '$lib/semesters';
  import { reviewUnlock } from '$lib/unlock';
  import { reveal } from '$lib/reveal';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';

  $: counts = resourceCounts($locale);
  $: allIds = phaseOrder();
  $: doneAll = allIds.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
  $: pctAll = allIds.length ? Math.round((doneAll / allIds.length) * 100) : 0;
  $: nextId = allIds.find((id) => !isTopicDone($progress, id, counts[id] ?? 0));
  $: nextSem = SEMESTERS.find((s) => s.topicIds.includes(nextId ?? ''));
  $: donePhases = SEMESTERS.filter((s) => isSemesterDone($progress, counts, s.id)).length;
</script>

<svelte:head>
  <title>Circuito · know-your-cs</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4">
  <!-- CIRCUITO: hero próprio, nada a ver com a home -->
  <header class="pt-10 pb-2">
    <div class="rounded-3xl bg-stone-950 text-stone-50 dark:bg-[#faf6ee] dark:text-stone-950 p-6 sm:p-8 relative overflow-hidden">
      <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70">{$t('exp_kicker')}</p>
      <h1 class="serif text-3xl sm:text-5xl leading-[1.05] mt-2 font-bold">
        {$t('exp_title_a')}<br />{$t('exp_title_b')}
      </h1>
      <p class="mt-3 text-sm sm:text-base opacity-80 leading-relaxed max-w-2xl">{$t('exp_lede')}</p>
      <div class="mt-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <div class="flex items-center gap-2">
            {#each SEMESTERS as s, i}
              {@const done = isSemesterDone($progress, counts, s.id)}
              {@const isNext = nextSem?.id === s.id}
              <span
                title={s[$locale].name}
                class="h-2 flex-1 rounded-full {done ? 'bg-stone-50 dark:bg-stone-950' : isNext ? 'bg-stone-50/40 dark:bg-stone-950/40 animate-soft-pulse' : 'bg-stone-50/20 dark:bg-stone-950/20'}"
              ></span>
            {/each}
          </div>
          <p class="mono mt-2 text-[11px] uppercase tracking-[0.15em] opacity-70 tabular-nums">
            {donePhases}/{SEMESTERS.length} {$locale === 'pt' ? 'fases' : 'phases'} · {doneAll}/{allIds.length} · {pctAll}%
          </p>
        </div>
        {#if nextSem}
          <a
            href="/semestre/{nextSem.id}"
            class="rounded-xl bg-stone-50 text-stone-950 dark:bg-stone-950 dark:text-stone-50 font-bold text-sm px-5 py-3 text-center hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            {$t('exp_next')}: {nextSem[$locale].name} →
          </a>
        {/if}
      </div>
    </div>
  </header>

  <section class="mt-6 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 sm:p-5">
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500">{$t('exp_how_t')}</p>
    <div class="mt-2 grid gap-2 sm:grid-cols-3 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
      <p><strong class="text-stone-900 dark:text-stone-100">01 · {$t('ritual_line')}</strong><br />{$t('exp_ritual')}</p>
      <p><strong class="text-stone-900 dark:text-stone-100">02 · 100%</strong><br />{$t('chapters_sub')}</p>
      <p><strong class="text-stone-900 dark:text-stone-100">03 · ∑</strong><br />{$t('exp_parallel')}</p>
    </div>
  </section>

  <div class="mt-5 mb-5"><ReviewUnlock /></div>

  <ol use:reveal class="reveal grid gap-3">
    {#each SEMESTERS as sem, i}
      {@const sc = semesterScore($progress, counts, sem.id)}
      {@const open = $reviewUnlock || isSemesterOpen($progress, counts, sem.id)}
      {@const full = sc.done === sc.total && sc.total > 0}
      {@const isNext = nextSem?.id === sem.id}
      {@const meta = sem[$locale]}
      {@const pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0}
      {#if open}
        <li>
          <a
            href="/semestre/{sem.id}"
            class="group grid grid-cols-[52px_1fr_auto] gap-4 items-center rounded-2xl border-2 p-4 sm:p-5 transition-colors {full ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-900/40 glass' : isNext ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-900/40 glass' : 'border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass hover:border-stone-400 dark:hover:border-stone-600'}"
          >
            <span class="flex flex-col items-center gap-1">
              <span class="w-12 h-12 rounded-2xl grid place-items-center font-bold tabular-nums text-lg {full ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : isNext ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 animate-soft-pulse' : 'border-2 border-stone-300 dark:border-stone-700 text-stone-500'}">
                {full ? '✓' : isNext ? '▶' : String(i).padStart(2, '0')}
              </span>
              <span class="mono text-[10px] text-stone-500 tabular-nums">F{i}</span>
            </span>
            <span class="min-w-0">
              <span class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">
                {full ? ($locale === 'pt' ? 'Fase concluída' : 'Phase complete') : isNext ? ($locale === 'pt' ? 'Próxima fase' : 'Next phase') : ($locale === 'pt' ? 'Fase' : 'Phase')} · {pct}%
              </span>
              <span class="block font-bold text-base sm:text-lg leading-snug mt-0.5 group-hover:underline underline-offset-4">{meta.name}</span>
              <span class="block text-[13px] text-stone-600 dark:text-stone-400 mt-0.5 leading-relaxed">{meta.tagline}</span>
              <span class="mono block text-[11px] text-stone-500 mt-1.5 italic">⌖ {meta.milestone}</span>
              <span class="block mt-2 max-w-sm"><ProgressBar value={pct} /></span>
            </span>
            <span class="text-right shrink-0">
              <span class="mono block font-bold text-sm tabular-nums">{sc.done}/{sc.total}</span>
              <span class="mono block text-[11px] text-stone-500 mt-1 group-hover:translate-x-0.5 transition-transform">{$t('exp_enter')}</span>
            </span>
          </a>
        </li>
      {:else}
        <li
          class="grid grid-cols-[52px_1fr_auto] gap-4 items-center rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-4 sm:p-5 opacity-60"
          title={$t('unlock_hint')}
        >
          <span class="flex flex-col items-center gap-1">
            <span class="w-12 h-12 rounded-2xl border-2 border-stone-300 dark:border-stone-700 grid place-items-center text-stone-400">🔒</span>
            <span class="mono text-[10px] text-stone-400 tabular-nums">F{i}</span>
          </span>
          <span class="min-w-0">
            <span class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500">{$t('locked')}</span>
            <span class="block font-bold text-base">{meta.name}</span>
            <span class="block text-[13px] text-stone-600 dark:text-stone-400 mt-0.5">{meta.tagline}</span>
          </span>
          <span class="mono font-bold text-sm">🔒</span>
        </li>
      {/if}
    {/each}
  </ol>

  <a href="/curriculo" class="inline-block mt-6 mb-2 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
    {$t('full_map')}
  </a>
</div>
