<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { getHistory } from '$lib/history';
  import { openLightbox } from '$lib/lightbox';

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

  <figure class="relative mt-6 overflow-hidden rounded-[2rem] ring-1 ring-stone-900/10 dark:ring-white/10 shadow-xl">
    <button
      type="button"
      on:click={() => openLightbox({ src: h.cover.src, alt: h.cover.alt, caption: h.cover.caption, credit: h.cover.credit, creditUrl: h.cover.creditUrl })}
      aria-label="{h.cover.alt} — {$locale === 'pt' ? 'ampliar' : 'enlarge'}"
      class="group relative block w-full aspect-[21/9] overflow-hidden bg-stone-200 dark:bg-stone-800 cursor-zoom-in"
    >
      <img src={h.cover.src} alt="" aria-hidden="true" loading="eager" class="absolute inset-0 h-full w-full object-cover blur-2xl scale-110 opacity-40" />
      <img src={h.cover.src} alt={h.cover.alt} loading="eager" class="absolute inset-0 h-full w-full object-contain" />
      <span class="mono absolute bottom-3 right-3 rounded-full bg-black/55 text-white text-[11px] px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur">⤢ {$locale === 'pt' ? 'ampliar' : 'enlarge'}</span>
    </button>
  </figure>
  <p class="mt-2 text-right text-[12px] text-stone-500">
    {h.cover.caption}
    <span class="opacity-80">
      · <a href={h.cover.creditUrl} target="_blank" rel="noreferrer" class="underline underline-offset-2">{h.cover.credit}</a>
    </span>
  </p>

  <article class="mt-6">
    {#each h.sections as s}
      <section class="mt-10">
        <p class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">{s.year}</p>
        <h2 class="serif text-2xl font-bold mt-1">{s.title}</h2>
        {#each s.text.split('\n\n') as para, i}
          <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-3 leading-relaxed">{para}</p>
          {#if i === 0 && s.image}
            <figure class="my-8 mx-auto max-w-[560px] overflow-hidden rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 shadow-lg bg-white dark:bg-stone-900/40">
              <button
                type="button"
                on:click={() => s.image && openLightbox({ src: s.image.src, alt: s.image.alt, caption: s.image.caption, credit: s.image.credit, creditUrl: s.image.creditUrl })}
                aria-label="{s.image.alt} — {$locale === 'pt' ? 'ampliar' : 'enlarge'}"
                class="block w-full cursor-zoom-in bg-stone-100 dark:bg-stone-900"
              >
                <img src={s.image.src} alt={s.image.alt} loading="lazy" class="w-full max-h-[380px] object-contain" />
              </button>
              <figcaption class="px-5 py-3 text-[13px] leading-relaxed text-stone-500 border-t border-stone-100 dark:border-white/5">
                {s.image.caption}
                <span class="opacity-80">
                  · <a href={s.image.creditUrl} target="_blank" rel="noreferrer" class="underline underline-offset-2">{s.image.credit}</a>
                </span>
              </figcaption>
            </figure>
          {/if}
        {/each}
        {#if s.videos}
          {#each s.videos as v}
            <figure class="mt-8 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 sm:p-5">
              <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-1">{$locale === 'pt' ? 'Assista para fixar' : 'Watch to lock it in'}</p>
              <div class="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 aspect-video bg-stone-900">
                <iframe
                  class="w-full h-full"
                  src="https://www.youtube-nocookie.com/embed/{v.youtubeId}"
                  title={v.title}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; picture-in-picture"
                  allowfullscreen
                ></iframe>
              </div>
              <figcaption class="pt-1.5 text-[13px] text-stone-500">
                🎬 <a class="underline underline-offset-2" href="https://www.youtube.com/watch?v={v.youtubeId}" target="_blank" rel="noreferrer">{v.title}</a>
              </figcaption>
            </figure>
          {/each}
        {/if}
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
