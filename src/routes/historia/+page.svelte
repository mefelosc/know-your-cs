<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { getHistory } from '$lib/history';

  $: h = getHistory($locale);
</script>

<svelte:head>
  <title>{h.title} · know-your-cs</title>
</svelte:head>

<div class="max-w-3xl mx-auto px-4">
  <header class="pt-10 pb-2">
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{h.kicker}</p>
    <h1 class="serif text-4xl sm:text-5xl font-bold leading-tight mt-2">{h.title}</h1>
    <p class="text-lg text-stone-600 dark:text-stone-300 mt-3 leading-relaxed">{h.lede}</p>
  </header>

  <article class="mt-6">
    {#each h.sections as s}
      <section class="mt-10">
        <p class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">{s.year}</p>
        <h2 class="serif text-2xl font-bold mt-1">{s.title}</h2>
        {#each s.text.split('\n\n') as para}
          <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-3 leading-relaxed">{para}</p>
        {/each}
      </section>
    {/each}
  </article>

  <div class="rounded-2xl bg-stone-950 text-stone-50 dark:bg-white dark:text-stone-950 p-6 sm:p-8 text-center mt-12">
    <p class="mono text-[11px] uppercase tracking-[0.2em] opacity-70">{$t('chapters_kicker')}</p>
    <h2 class="serif text-2xl sm:text-3xl mt-2">{$locale === 'pt' ? 'Agora percorra essa história por dentro.' : 'Now walk through this history from the inside.'}</h2>
    <a href="/capitulos" class="inline-block mt-5 rounded-lg bg-stone-50 text-stone-950 dark:bg-stone-950 dark:text-stone-50 font-semibold text-sm px-6 py-3.5 hover:opacity-90 transition-opacity">
      {$t('start_roadmap')}
    </a>
  </div>
</div>
