<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { SEMESTERS, phaseOrder } from '$lib/semesters';

  $: counts = resourceCounts($locale);
  $: allIds = phaseOrder();
  $: doneCount = allIds.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
  $: pct = allIds.length ? Math.round((doneCount / allIds.length) * 100) : 0;
  $: nextId = allIds.find((id) => !isTopicDone($progress, id, counts[id] ?? 0));
  $: nextPhase = SEMESTERS.find((s) => s.topicIds.includes(nextId ?? ''));
</script>

<!-- HOME: convite + método + história. O roadmap mora em /capitulos (expedição). -->
<div class="max-w-4xl mx-auto px-4 min-h-[calc(100dvh-61px)] flex flex-col justify-center py-8">
  <section>
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{$t('hero_badge')}</p>
    <h1 class="serif text-4xl sm:text-6xl leading-[1.02] mt-2 font-bold">
      {$t('hero_title_a')}<br />{$t('hero_title_b')}
    </h1>
    <p class="mt-4 text-stone-600 dark:text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">{$t('hero_sub')}</p>
    <div class="mt-5 flex flex-wrap items-center gap-3">
      {#if doneCount > 0 && nextId}
        <a
          href="/topic/{nextId}"
          class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-sm px-6 py-3.5 hover:opacity-90 transition-opacity"
        >
          {$t('cta_continue')} · {doneCount}/{allIds.length} ({pct}%) →
        </a>
        <a href="/capitulos" class="rounded-xl border border-stone-300 dark:border-stone-700 font-semibold text-sm px-6 py-3.5 hover:opacity-80">
          {$t('nav_path')}
        </a>
      {:else}
        <a
          href="/semestre/f0"
          class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-sm px-6 py-3.5 hover:opacity-90 transition-opacity"
        >
          {$t('cta_start')} →
        </a>
        <a href="/capitulos" class="rounded-xl border border-stone-300 dark:border-stone-700 font-semibold text-sm px-6 py-3.5 hover:opacity-80">
          {$t('nav_path')}
        </a>
      {/if}
    </div>
    {#if nextPhase}
      <p class="mono mt-3 text-[11px] uppercase tracking-[0.15em] text-stone-500 tabular-nums">
        {$locale === 'pt' ? 'Sua próxima parada' : 'Your next stop'}: {nextPhase[$locale].name}
      </p>
    {/if}
  </section>

  <section class="mt-8 grid gap-3 sm:grid-cols-3">
    <div class="rounded-3xl bg-white dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 shadow-sm p-4">
      <p class="font-bold text-sm">{$t('how_1_t')}</p>
      <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">{$t('how_1_d')}</p>
    </div>
    <div class="rounded-3xl bg-white dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 shadow-sm p-4">
      <p class="font-bold text-sm">{$t('how_2_t')}</p>
      <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">{$t('how_2_d')}</p>
    </div>
    <div class="rounded-3xl bg-white dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 shadow-sm p-4">
      <p class="font-bold text-sm">{$t('how_3_t')}</p>
      <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">{$t('how_3_d')}</p>
    </div>
  </section>

  <section class="mt-4 grid gap-4 md:grid-cols-[1fr_280px] md:items-stretch">
    <div class="rounded-3xl bg-white dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 shadow-sm p-4 sm:p-5">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-2">{$t('brief_kicker')}</p>
      <div class="grid gap-2 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <p>{$t('brief_p1')}</p>
        <p>{$t('brief_p2')}</p>
        <p>{$t('brief_p3')}</p>
      </div>
      <a href="/historia" class="inline-block mt-3 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
        {$t('read_full_history')}
      </a>
    </div>
    <aside class="rounded-2xl bg-stone-950 text-stone-50 dark:bg-white dark:text-stone-950 p-4 sm:p-5 text-center flex flex-col justify-center">
      <p class="mono text-[11px] uppercase tracking-[0.2em] opacity-70 tabular-nums">16 {$locale === 'pt' ? 'bases' : 'basecamps'} · {allIds.length} {$t('topics')}</p>
      <h2 class="serif text-xl mt-1.5">{$locale === 'pt' ? 'Pronto para marchar?' : 'Ready to march?'}</h2>
      <p class="text-[13px] opacity-80 mt-1.5 leading-relaxed">{$t('home_roadmap_d')}</p>
      <a
        href="/capitulos"
        class="inline-block mt-3 rounded-lg bg-stone-50 text-stone-950 dark:bg-stone-950 dark:text-stone-50 font-semibold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
      >
        {$t('home_roadmap_t')} →
      </a>
      <p class="mono text-xs opacity-70 tabular-nums mt-2.5">{doneCount}/{allIds.length} · {pct}%</p>
    </aside>
  </section>
</div>
