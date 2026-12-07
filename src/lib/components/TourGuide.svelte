<script lang="ts">
  /**
   * Tour guiado de primeira visita (4 passos).
   *
   * - Abre sozinho apenas em `/` ou `/campos`, para navegador sem progresso e
   *   sem `kyc-tour-seen-v1` (regra pura em `$lib/tour.ts`).
   * - Nunca por cima da busca (Ctrl+K) ou do lightbox.
   * - O botão "Tour" do cabeçalho abre a qualquer momento, em qualquer página.
   * - Esc/backdrop/✕/Pular gravam a marca; foco preso no modal, setas trocam
   *   de passo, Tab circula, e o fundo não rola.
   */
  import { browser } from '$app/environment';
  import { page } from '$app/stores';
  import { onDestroy, tick } from 'svelte';
  import { locale, t, tt } from '$lib/i18n';
  import {
    TOUR_STEPS,
    closeTour,
    markTourSeen,
    openTour,
    shouldAutoOpenTour,
    tourOpen
  } from '$lib/tour';
  import { searchPaletteOpen } from '$lib/search';
  import { lightbox } from '$lib/lightbox';

  const steps = [
    { title: 'tour_step1_t', body: 'tour_step1_d' },
    { title: 'tour_step2_t', body: 'tour_step2_d' },
    { title: 'tour_step3_t', body: 'tour_step3_d' },
    { title: 'tour_step4_t', body: 'tour_step4_d' }
  ] as const;

  let step = 0;
  let dialogEl: HTMLElement | null = null;
  let titleEl: HTMLElement | null = null;
  let previousFocus: HTMLElement | null = null;
  let wasOpen = false;
  let autoChecked = false;
  let lastPath = '';

  $: isLast = step === TOUR_STEPS - 1;
  $: current = steps[step] ?? steps[0];
  $: percent = ((step + 1) / TOUR_STEPS) * 100;

  function eligiblePath(pathname: string): boolean {
    return pathname === '/' || pathname === '/campos';
  }

  async function focusTitle() {
    await tick();
    titleEl?.focus();
  }

  /**
   * Primeira visita: tenta abrir uma única vez, na primeira página elegível.
   * Se o usuário cair direto num bloco compartilhado, nunca interrompe; se
   * depois navegar para a Home, aí sim o tour aparece.
   */
  $: if (browser && $page.url.pathname !== lastPath) {
    lastPath = $page.url.pathname;
    if (!autoChecked && !$tourOpen && eligiblePath(lastPath) && !$lightbox && !$searchPaletteOpen) {
      if (shouldAutoOpenTour()) {
        autoChecked = true;
        step = 0;
        openTour();
      } else {
        // Já tem progresso ou já viu o tour: não fica reavaliando a cada rota.
        autoChecked = true;
      }
    }
  }

  // Abaixo do modal: libera o scroll e devolve o foco ao gatilho. Quando o tour
  // sai da frente da busca/lightbox, não devolve o scroll (quem manda agora é o
  // outro modal).
  $: if (browser) {
    if ($tourOpen) document.body.style.overflow = 'hidden';
    else if (!$lightbox && !$searchPaletteOpen) document.body.style.overflow = '';
  }

  $: if (browser) {
    if ($tourOpen && !wasOpen) {
      wasOpen = true;
      previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      focusTitle();
    } else if (!$tourOpen && wasOpen) {
      wasOpen = false;
      if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) {
        previousFocus.focus();
      }
    }
  }

  // Busca e lightbox têm prioridade: se algum abrir, o tour sai da frente.
  $: if (browser && $tourOpen && ($lightbox || $searchPaletteOpen)) closeTour();

  onDestroy(() => {
    if (browser) document.body.style.overflow = '';
  });

  function dismiss() {
    markTourSeen();
    closeTour();
  }

  async function goTo(next: number) {
    step = Math.max(0, Math.min(TOUR_STEPS - 1, next));
    await focusTitle();
  }

  function onDialogKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault();
      dismiss();
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (!isLast) goTo(step + 1);
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (step > 0) goTo(step - 1);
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
    const active = document.activeElement as HTMLElement | null;
    if (!active || !focusables.includes(active)) {
      e.preventDefault();
      (e.shiftKey ? focusables[focusables.length - 1] : focusables[0]).focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
</script>

{#if $tourOpen}
  <div class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4">
    <button
      type="button"
      tabindex="-1"
      aria-label={$t('tour_close')}
      class="absolute inset-0 bg-stone-950/55 cursor-default"
      on:click={dismiss}
    ></button>

    <div
      bind:this={dialogEl}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-title"
      aria-describedby="tour-desc"
      tabindex="-1"
      data-tour-dialog
      class="relative w-full max-w-lg max-h-[88dvh] overflow-y-auto rounded-3xl border border-stone-200 dark:border-stone-700 bg-[#faf6ee] dark:bg-stone-900 glass shadow-2xl p-5 sm:p-6 outline-none"
      on:keydown={onDialogKey}
    >
      <div class="flex items-start justify-between gap-3">
        <p class="mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">
          {$t('tour_kicker')} · <span class="tabular-nums">{step + 1}/{TOUR_STEPS}</span>
        </p>
        <button
          type="button"
          on:click={dismiss}
          aria-label={$t('tour_close')}
          title={$t('tour_close')}
          class="mono -mt-1 -mr-1 w-8 h-8 shrink-0 rounded-full text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-white/10 transition-colors"
        >✕</button>
      </div>

      <div
        class="mt-2 h-1 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden"
        role="progressbar"
        aria-label={$t('tour_progress')}
        aria-valuemin="1"
        aria-valuemax={TOUR_STEPS}
        aria-valuenow={step + 1}
        aria-valuetext={`${step + 1} / ${TOUR_STEPS}`}
      >
        <div
          class="h-full rounded-full bg-stone-900 dark:bg-stone-100 transition-[width] duration-200"
          style="width: {percent}%"
        ></div>
      </div>

      <div aria-live="polite">
        <h2
          id="tour-title"
          bind:this={titleEl}
          tabindex="-1"
          class="serif text-xl sm:text-2xl font-bold leading-tight mt-4 outline-none"
        >
          {tt($locale, current.title)}
        </h2>
        <p
          id="tour-desc"
          class="text-sm sm:text-[15px] leading-relaxed text-stone-700 dark:text-stone-300 mt-2"
        >
          {tt($locale, current.body)}
        </p>
      </div>

      {#if isLast}
        <div class="mt-5 grid gap-2 sm:grid-cols-2">
          <a
            href="/bloco/por-que-computar"
            on:click={dismiss}
            class="inline-flex items-center justify-center rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-4 py-3 hover:opacity-90 transition-opacity"
          >
            {$t('tour_start_c0')}
          </a>
          <a
            href="/campos"
            on:click={dismiss}
            class="inline-flex items-center justify-center rounded-xl border border-stone-300 dark:border-stone-700 font-semibold text-sm px-4 py-3 hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors"
          >
            {$t('tour_explore')}
          </a>
        </div>
      {/if}

      <div class="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          on:click={dismiss}
          class="mono rounded-lg px-2.5 py-2 text-[11px] uppercase tracking-[0.14em] text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100 transition-colors"
        >
          {$t('tour_skip')}
        </button>
        <span class="flex-1"></span>
        {#if step > 0}
          <button
            type="button"
            on:click={() => goTo(step - 1)}
            class="rounded-lg border border-stone-300 dark:border-stone-700 px-3.5 py-2 text-sm font-semibold hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors"
          >
            ← {$t('tour_back')}
          </button>
        {/if}
        {#if !isLast}
          <button
            type="button"
            on:click={() => goTo(step + 1)}
            class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 px-4 py-2 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            {$t('tour_next')} →
          </button>
        {/if}
      </div>

      <p class="mono mt-2 text-[10px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-500">
        Esc · ← →
      </p>
    </div>
  </div>
{/if}
