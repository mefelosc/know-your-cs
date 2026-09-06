<script lang="ts">
  import { onMount } from 'svelte';
  import { lightbox, closeLightbox } from '$lib/lightbox';
  import { locale } from '$lib/i18n';

  function onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') closeLightbox();
  }

  function onBackdrop(e: MouseEvent): void {
    if (e.target === e.currentTarget) closeLightbox();
  }

  onMount(() => {
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  // trava o scroll do fundo enquanto o modal está aberto
  $: if (typeof document !== 'undefined') {
    document.body.style.overflow = $lightbox ? 'hidden' : '';
  }
</script>

{#if $lightbox}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 p-4 sm:p-8"
    role="dialog"
    aria-modal="true"
    aria-label={$lightbox.alt}
    on:click={onBackdrop}
    on:keydown={(e) => e.key === 'Enter' && closeLightbox()}
    tabindex="-1"
  >
    <figure class="max-w-5xl w-full">
      <div class="relative">
        <button
          type="button"
          on:click={closeLightbox}
          aria-label={$locale === 'pt' ? 'Fechar' : 'Close'}
          class="block w-full cursor-zoom-out"
        >
          <img
            src={$lightbox.src}
            alt={$lightbox.alt}
            class="mx-auto max-h-[82vh] w-auto max-w-full rounded-xl object-contain bg-stone-900"
          />
        </button>
        <button
          type="button"
          on:click={closeLightbox}
          aria-label={$locale === 'pt' ? 'Fechar' : 'Close'}
          class="mono absolute -top-2 -right-2 w-9 h-9 rounded-full bg-white text-stone-900 text-base font-bold shadow-lg hover:bg-stone-200 transition-colors"
        >✕</button>
      </div>
      {#if $lightbox.caption || $lightbox.credit}
        <figcaption class="mt-3 text-center text-[13px] text-stone-300">
          {$lightbox.caption ?? ''}
          {#if $lightbox.credit}
            <span class="opacity-80">
              ·
              {#if $lightbox.creditUrl}
                <a href={$lightbox.creditUrl} target="_blank" rel="noreferrer" class="underline underline-offset-2">{$lightbox.credit}</a>
              {:else}
                {$lightbox.credit}
              {/if}
            </span>
          {/if}
        </figcaption>
      {/if}
    </figure>
  </div>
{/if}
