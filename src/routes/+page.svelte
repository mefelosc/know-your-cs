<script lang="ts">
  import { locale, t, type DictKey } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { SEMESTERS } from '$lib/semesters';
  import Typewriter from '$lib/components/Typewriter.svelte';

  $: counts = resourceCounts($locale);
  $: allIds = SEMESTERS.flatMap((s) => s.topicIds);
  $: doneCount = allIds.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
  $: words =
    $locale === 'pt'
      ? ['fluência.', 'maestria.', 'autonomia.', 'certeza.', 'clareza.']
      : ['fluency.', 'mastery.', 'autonomy.', 'certainty.', 'clarity.'];

  const TIPS: { t: DictKey; d: DictKey }[] = [
    { t: 'tips_1_t', d: 'tips_1_d' },
    { t: 'tips_2_t', d: 'tips_2_d' },
    { t: 'tips_3_t', d: 'tips_3_d' },
    { t: 'tips_4_t', d: 'tips_4_d' }
  ];
</script>

<!-- HERO (roadmap) -->
<section class="max-w-4xl mx-auto px-4 pt-12 pb-4 sm:pt-16">
  <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{$t('roadmap_kicker')}</p>
  <h1 class="serif text-4xl sm:text-6xl leading-[1.05] mt-3">
    {$t('roadmap_title_a')}<br />{$t('roadmap_title_b')}
    <Typewriter {words} />
  </h1>
  <p class="mt-5 text-stone-600 dark:text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">{$t('roadmap_lede')}</p>
</section>

<!-- BREVE HISTÓRIA + CTA -->
<section class="max-w-4xl mx-auto px-4 py-8 grid gap-4 md:grid-cols-[1fr_280px] md:items-start">
  <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/40 p-5 sm:p-6">
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-3">{$t('brief_kicker')}</p>
    <div class="grid gap-3 text-[15px] text-stone-700 dark:text-stone-300 leading-relaxed">
      <p>{$t('brief_p1')}</p>
      <p>{$t('brief_p2')}</p>
      <p>{$t('brief_p3')}</p>
    </div>
    <a href="/historia" class="inline-block mt-4 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
      {$t('read_full_history')}
    </a>
  </div>
  <aside class="md:sticky md:top-20 rounded-2xl bg-stone-950 text-stone-50 dark:bg-white dark:text-stone-950 p-5 sm:p-6 text-center">
    <p class="mono text-[11px] uppercase tracking-[0.2em] opacity-70 tabular-nums">7 {$locale === 'pt' ? 'capítulos' : 'chapters'} · {allIds.length} {$t('topics')}</p>
    <h2 class="serif text-2xl mt-2">{$locale === 'pt' ? 'Pronto para começar?' : 'Ready to start?'}</h2>
    <p class="text-[13px] opacity-80 mt-2 leading-relaxed">{$t('chapters_sub')}</p>
    <a
      href="/capitulos"
      class="inline-block mt-4 rounded-lg bg-stone-50 text-stone-950 dark:bg-stone-950 dark:text-stone-50 font-semibold text-sm px-6 py-3.5 hover:opacity-90 transition-opacity"
    >
      {$t('start_roadmap')}
    </a>
    <p class="mono text-xs opacity-70 tabular-nums mt-3">{doneCount}/{allIds.length} · {allIds.length ? Math.round((doneCount / allIds.length) * 100) : 0}%</p>
  </aside>
</section>

<!-- DICAS DE ESTUDO -->
<section class="max-w-4xl mx-auto px-4 py-6" id="dicas">
  <h2 class="serif text-3xl font-bold">{$t('tips_title')}</h2>
  <p class="text-sm text-stone-500 mt-1 mb-4">{$t('tips_sub')}</p>
  <div class="grid sm:grid-cols-2 gap-3">
    {#each TIPS as tip, i}
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
        <p class="mono text-xs text-stone-500 dark:text-stone-400 mb-1">0{i + 1}</p>
        <h3 class="font-semibold text-sm mb-1">{$t(tip.t)}</h3>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 leading-relaxed">{$t(tip.d)}</p>
      </div>
    {/each}
  </div>
</section>
