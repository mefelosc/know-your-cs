<script lang="ts">
  import { onDestroy, onMount, tick } from 'svelte';
  import { browser } from '$app/environment';
  import { lightbox, closeLightbox, lockBodyScroll, unlockBodyScroll } from '$lib/lightbox';
  import { locale } from '$lib/i18n';

  let dialogEl: HTMLDivElement | null = null;
  let closeBtn: HTMLButtonElement | null = null;
  let opener: HTMLElement | null = null;

  function onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      closeLightbox();
      return;
    }
    if (e.key !== 'Tab' || !dialogEl) return;
    const focusables = Array.from(
      dialogEl.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) {
      e.preventDefault();
      dialogEl.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || active === dialogEl)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function onBackdrop(e: MouseEvent): void {
    if (e.target === e.currentTarget) closeLightbox();
  }

  function onDialogKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') closeLightbox();
  }

  // Foco preso no modal: guarda quem abriu, foca o fechar e devolve no fim.
  $: if (browser) {
    if ($lightbox && !opener) {
      opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      void tick().then(() => closeBtn?.focus());
    } else if (!$lightbox && opener) {
      opener.focus?.();
      opener = null;
    }
  }

  onMount(() => {
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  // trava o scroll do fundo com contagem de referências enquanto o modal está aberto
  let scrollLocked = false;
  $: if (browser) {
    if ($lightbox && !scrollLocked) {
      scrollLocked = true;
      lockBodyScroll();
    } else if (!$lightbox && scrollLocked) {
      scrollLocked = false;
      unlockBodyScroll();
    }
  }
  onDestroy(() => {
    if (browser && scrollLocked) {
      scrollLocked = false;
      unlockBodyScroll();
    }
  });
  $: useLightPlate = $lightbox
    ? ($lightbox.lightPlate ?? /\.svg(?:\.png)?(?:[?#]|$)/i.test($lightbox.src))
    : false;
</script>

{#if $lightbox}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 p-4 sm:p-8"
    role="dialog"
    aria-modal="true"
    aria-label={$lightbox.alt}
    on:click={onBackdrop}
    on:keydown={onDialogKey}
    bind:this={dialogEl}
    tabindex="-1"
  >
    <figure class="max-w-5xl w-full">
      <div class="relative">
        <img
          src={$lightbox.src}
          alt={$lightbox.alt}
          class="mx-auto max-h-[82vh] w-auto max-w-full rounded-xl object-contain {useLightPlate ? 'bg-[#faf6ee] p-3' : 'bg-stone-900'}"
        />
        <button
          type="button"
          bind:this={closeBtn}
          on:click={closeLightbox}
          aria-label={$locale === 'pt' ? 'Fechar' : 'Close'}
          class="mono absolute -top-2 -right-2 w-9 h-9 rounded-full bg-white text-stone-900 text-base font-bold shadow-lg hover:bg-stone-200 transition-colors"
        >✕</button>
      </div>
      {#if $lightbox.caption || $lightbox.credit}
        <figcaption class="mt-3 text-center text-[0.8125rem] text-stone-300">
          {$lightbox.caption ?? ''}
          {#if $lightbox.credit}
            <span class="opacity-80">
              ·
              {#if $lightbox.creditUrl}
                <a href={$lightbox.creditUrl} target="_blank" rel="noreferrer" class="underline underline-offset-2" on:click|stopPropagation>{$lightbox.credit}</a>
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
