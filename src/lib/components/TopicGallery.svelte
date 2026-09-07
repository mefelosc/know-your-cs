<script lang="ts">
  import type { GalleryItem } from '$lib/article';
  import { openLightbox } from '$lib/lightbox';
  import type { Locale } from '$lib/i18n';

  export let items: GalleryItem[] = [];
  export let locale: Locale = 'pt';

  function open(g: GalleryItem) {
    openLightbox({ src: g.src, alt: g.alt, caption: g.caption, credit: g.credit, creditUrl: g.creditUrl });
  }
</script>

{#if items.length}
  <section aria-label={locale === 'pt' ? 'Galeria de imagens' : 'Image gallery'} class="mt-5 rounded-2xl border border-stone-200 dark:border-stone-800 p-3 sm:p-4">
    <div class="flex items-baseline gap-2 px-1 mb-2.5">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
        {locale === 'pt' ? 'Galeria' : 'Gallery'} · <span class="tabular-nums">{items.length}</span>
      </p>
      <p class="text-[11px] text-stone-500 ml-auto hidden sm:block">
        {locale === 'pt' ? 'Toque para ampliar · tudo com fonte verificada' : 'Tap to enlarge · all sources verified'}
      </p>
    </div>
    <div class="flex gap-2.5 overflow-x-auto pb-1 snap-x">
      {#each items as g, i}
        <button
          type="button"
          on:click={() => open(g)}
          aria-label="{g.alt} — {locale === 'pt' ? 'ampliar' : 'enlarge'}"
          title={g.caption ?? g.alt}
          class="snap-start shrink-0 w-36 sm:w-44 text-left rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 hover:border-stone-400 dark:hover:border-stone-600 transition-colors cursor-zoom-in"
        >
          <span class="block h-20 sm:h-24 overflow-hidden bg-stone-200 dark:bg-stone-800">
            <img src={g.src} alt={g.alt} loading="lazy" class="w-full h-full object-cover" />
          </span>
          <span class="mono block px-2 py-1.5 text-[10px] uppercase tracking-[0.12em] text-stone-500 tabular-nums">
            {String(i + 1).padStart(2, '0')} · {g.kind === 'cover' ? (locale === 'pt' ? 'capa' : 'cover') : g.kind === 'figure' ? (locale === 'pt' ? 'quem fez' : 'who') : (locale === 'pt' ? 'figura' : 'figure')}
          </span>
        </button>
      {/each}
    </div>
  </section>
{/if}
