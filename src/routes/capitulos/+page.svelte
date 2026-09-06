<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { SEMESTERS, semesterScore, isSemesterOpen } from '$lib/semesters';
  import { reviewUnlock } from '$lib/unlock';
  import { reveal } from '$lib/reveal';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import Typewriter from '$lib/components/Typewriter.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';

  $: counts = resourceCounts($locale);
  $: words =
    $locale === 'pt'
      ? ['fluência.', 'maestria.', 'autonomia.', 'certeza.', 'clareza.']
      : ['fluency.', 'mastery.', 'autonomy.', 'certainty.', 'clarity.'];
</script>

<svelte:head>
  <title>Roadmap · know-your-cs</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4">
  <header class="pt-10 pb-2 text-center">
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{$t('roadmap_kicker')}</p>
    <h1 class="serif text-4xl sm:text-5xl leading-tight mt-2">
      {$t('roadmap_title_a')}<br />{$t('roadmap_title_b')}
      <Typewriter {words} />
    </h1>
    <p class="text-base text-stone-600 dark:text-stone-300 mt-4 leading-relaxed max-w-2xl mx-auto">{$t('roadmap_lede')}</p>
  </header>

  <h2 class="serif text-2xl font-bold mt-10">{$t('chapters_title')}</h2>
  <p class="text-sm text-stone-500 dark:text-stone-400 mt-1 mb-5">{$t('chapters_sub')}</p>
  <!-- TEMPORÁRIO revisão: remover com unlock.ts -->
  <div class="mb-5"><ReviewUnlock /></div>

  <ol use:reveal class="reveal grid gap-3">
    {#each SEMESTERS as sem, i}
      {@const sc = semesterScore($progress, counts, sem.id)}
      {@const open = $reviewUnlock || isSemesterOpen($progress, counts, sem.id)}
      {@const full = sc.done === sc.total && sc.total > 0}
      {@const meta = sem[$locale]}
      {#if open}
        <li>
          <a
            href="/semestre/{sem.id}"
            class="grid grid-cols-[44px_1fr_auto] gap-3 items-center rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/40 p-4 hover:border-stone-400 dark:hover:border-stone-600 transition-colors"
          >
            <span class="w-11 h-11 rounded-full border-2 border-stone-900 dark:border-stone-100 grid place-items-center font-bold tabular-nums">
              {full ? '✓' : i + 1}
            </span>
            <span>
              <span class="block font-bold text-base">{meta.name}</span>
              <span class="block text-[13px] text-stone-600 dark:text-stone-400 mt-0.5">{meta.tagline}</span>
              <span class="block mt-2 max-w-xs"><ProgressBar value={sc.total ? Math.round((sc.done / sc.total) * 100) : 0} /></span>
            </span>
            <span class="font-bold text-sm tabular-nums whitespace-nowrap">
              {full ? `✓ ${sc.done}/${sc.total}` : `${sc.done}/${sc.total} →`}
            </span>
          </a>
        </li>
      {:else}
        <li
          class="grid grid-cols-[44px_1fr_auto] gap-3 items-center rounded-2xl border border-stone-200 dark:border-stone-800 p-4 opacity-60"
          title={$t('unlock_hint')}
        >
          <span class="w-11 h-11 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center text-stone-400">🔒</span>
          <span>
            <span class="block font-bold text-base">{meta.name}</span>
            <span class="block text-[13px] text-stone-600 dark:text-stone-400 mt-0.5">{meta.tagline}</span>
          </span>
          <span class="font-bold text-sm">{$t('locked')}</span>
        </li>
      {/if}
    {/each}
  </ol>

  <a href="/curriculo" class="inline-block mt-6 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
    {$t('full_map')}
  </a>
</div>
