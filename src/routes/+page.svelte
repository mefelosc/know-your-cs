<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts, getBlock } from '$lib/curriculum';
  import { FIELDS, fieldOrder, fieldLabel, isBlockOpen, blockField } from '$lib/fields';
  import { browser } from '$app/environment';
  import { onDestroy, tick } from 'svelte';
  import Typewriter from '$lib/components/Typewriter.svelte';
  import FieldMarquee from '$lib/components/FieldMarquee.svelte';

  let showStartModal = false;
  let modalEl: HTMLElement | null = null;
  let startTriggerEl: HTMLButtonElement | null = null;

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: firstId = allIds[0] ?? 'por-que-computar';
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: nextId = allIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: nextPos = nextId ? blockField(nextId) : null;
  $: nextField = nextPos?.field;
  $: nextOpen = nextId ? isBlockOpen($progress, counts, nextId) : false;
  $: startHref = nextId && nextOpen ? `/bloco/${nextId}` : '/campos';
  $: nextMeta = nextField && nextPos
    ? `${fieldLabel(nextField, $locale).title} · ${nextPos.blockIdx + 1}/${nextField.blockIds.length}`
    : '';
  $: words =
    $locale === 'pt'
      ? ['fluência.', 'maestria.', 'autonomia.', 'certeza.', 'clareza.']
      : ['fluency.', 'mastery.', 'autonomy.', 'certainty.', 'clarity.'];

  // Vitrine: capa do primeiro bloco como cartaz + laço contínuo dos 27 campos.
  $: heroCover = getBlock($locale, 'historia-da-computacao')?.block.cover?.src;

  async function openStartModal() {
    showStartModal = true;
    await tick();
    modalEl?.querySelector<HTMLElement>('a,button')?.focus();
  }

  function onModalKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      closeStartModal();
      return;
    }
    if (e.key !== 'Tab' || !modalEl) return;
    const focusables = Array.from(modalEl.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
    if (!focusables.length) return;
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

  async function closeStartModal() {
    if (!showStartModal) return;
    showStartModal = false;
    await tick();
    startTriggerEl?.focus();
  }

  $: if (browser) document.body.style.overflow = showStartModal ? 'hidden' : '';
  onDestroy(() => {
    if (browser) document.body.style.overflow = '';
  });
</script>

<svelte:head>
  <title>Know Your CS · Atlas da Computação</title>
</svelte:head>

<svelte:window on:keydown={(e) => { if (e.key === 'Escape') closeStartModal(); }} />

<!-- TESTE vitrine: billboard + fileira (reverte com git se não colar) -->
<div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4">
  <header class="pt-6 sm:pt-10">
    <div class="billboard-in relative overflow-hidden rounded-3xl bg-stone-950 text-stone-50 min-h-[420px] sm:min-h-[480px] flex">
      {#if heroCover}
        <img src={heroCover} alt="" aria-hidden="true" class="absolute inset-0 h-full w-full object-cover opacity-[0.62]" />
      {/if}
      <div class="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/42 to-stone-950/5"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-stone-950/62 via-transparent to-transparent"></div>

      <div class="relative mt-auto w-full p-6 sm:p-10">
        <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70">{$locale === 'pt' ? 'Know Your CS · Atlas da Computação' : 'Know Your CS · Atlas of Computing'}</p>
        <h1 class="serif text-4xl sm:text-6xl leading-[1.02] mt-2 font-bold max-w-5xl">
          {$t('circuit_title_a')}<br />{$t('circuit_title_b')}
          <Typewriter {words} />
        </h1>
        <p class="mt-3 text-sm sm:text-base opacity-80 leading-relaxed max-w-2xl">{$t('circuit_lede')}</p>
        <div class="mt-5 flex flex-wrap items-center gap-3">
          {#if nextId && nextBlock && nextOpen}
            <a
              href={startHref}
              class="rounded-xl bg-stone-50 text-stone-950 font-bold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
            >
              {doneCount > 0 ? `${$t('continue_cta')} · ${nextBlock.title}` : $t('start_circuit')}
            </a>
          {:else}
            <a
              href="/campos"
              class="rounded-xl bg-stone-50 text-stone-950 font-bold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
            >
              {$t('start_circuit')}
            </a>
          {/if}
          <button
            bind:this={startTriggerEl}
            type="button"
            on:click={openStartModal}
            class="rounded-xl border border-stone-50/40 font-bold text-sm px-6 py-3 hover:bg-stone-50/10 transition-colors cursor-pointer"
          >
            {$t('how_it_works_short')}
          </button>
          <span class="mono text-[11px] uppercase tracking-[0.15em] opacity-70 tabular-nums">
            {FIELDS.length} {$locale === 'pt' ? 'campos' : 'fields'} · {allIds.length} {$t('topics')} · {doneCount}/{allIds.length}
          </span>
        </div>
      </div>
    </div>
  </header>

  <!-- PRÓXIMO PASSO: o que fazer agora, com dados reais de progresso -->
  <section class="mt-4" aria-label={doneCount > 0 ? $t('continue_where') : $t('next_step')}>
    <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 px-4 py-3 sm:px-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div class="min-w-0 flex-1">
          <p class="mono text-[10px] uppercase tracking-[0.16em] text-stone-600 dark:text-stone-400 sm:text-[11px] sm:tracking-[0.2em]">
            {doneCount > 0 ? $t('continue_where') : $t('next_step')}
          </p>
          {#if nextBlock && nextMeta}
            <p class="font-semibold text-[15px] leading-snug mt-0.5 line-clamp-2">{nextBlock.title}</p>
            <p class="text-xs text-stone-600 dark:text-stone-400 mt-0.5">{nextMeta} · {doneCount}/{allIds.length} {$t('topics')}</p>
          {:else}
            <p class="font-semibold text-[15px] leading-snug mt-0.5">{$t('journey_complete')}</p>
          {/if}
        </div>
        <div class="flex items-center gap-2 shrink-0">
          {#if nextId && nextBlock && nextOpen}
            <a href={startHref} class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-4 py-2.5 hover:opacity-90 transition-opacity">
              {$t('continue_cta')} →
            </a>
          {/if}
          <a href="/campos" class="rounded-xl border border-stone-300 dark:border-stone-700 font-semibold text-sm px-4 py-2.5 hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors">
            {$t('see_plan')}
          </a>
        </div>
      </div>
      <p class="mt-2 text-[11px] leading-relaxed text-stone-600 dark:text-stone-400">{$t('parallel_note')}</p>
    </div>
  </section>

  <!-- VITRINE: os 27 campos em laço contínuo, capa + número + nome (pedido 2026-09-10) -->
  <section class="mt-8" aria-label={$locale === 'pt' ? 'Visão geral' : 'Overview'}>
    <h2 class="font-bold text-lg sm:text-xl px-1">{$locale === 'pt' ? 'Visão geral' : 'Overview'}</h2>
    <div class="mt-3">
      <FieldMarquee />
    </div>
  </section>

  <!-- Breve história (mantida do layout anterior) -->
  <section class="mt-8 mb-10">
    <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-4 sm:p-5">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 mb-2">{$t('brief_kicker')}</p>
      <div class="grid gap-2 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <p>{$t('brief_p1')}</p>
        <p>{$t('brief_p2')}</p>
        <p>{$t('brief_p3')}</p>
      </div>
      <a
        href={`/bloco/${firstId}`}
        class="inline-block mt-3 text-sm font-semibold underline underline-offset-4 hover:opacity-80"
      >
        {$t('first_lesson')}
      </a>
    </div>
  </section>
</div>

{#if showStartModal}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="start-modal-title" tabindex="-1" on:keydown={onModalKey}>
    <button type="button" aria-label={$t('start_modal_back')} class="absolute inset-0 bg-black/50 cursor-default" on:click={closeStartModal}></button>
    <div bind:this={modalEl} class="relative rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 shadow-xl p-6 sm:p-7 max-w-md">
      <h2 id="start-modal-title" class="serif text-xl font-bold">{$t('start_modal_title')}</h2>
      <p class="text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">{$t('start_modal_body')}</p>
      <div class="mt-4 grid gap-2.5 text-left">
        <div>
          <p class="font-semibold text-sm">{$t('how_1_t')}</p>
          <p class="text-[13px] text-stone-600 dark:text-stone-300 leading-relaxed">{$t('how_1_d')}</p>
        </div>
        <div>
          <p class="font-semibold text-sm">{$t('how_2_t')}</p>
          <p class="text-[13px] text-stone-600 dark:text-stone-300 leading-relaxed">{$t('how_2_d')}</p>
        </div>
        <div>
          <p class="font-semibold text-sm">{$t('how_3_t')}</p>
          <p class="text-[13px] text-stone-600 dark:text-stone-300 leading-relaxed">{$t('how_3_d')}</p>
        </div>
      </div>
      <div class="mt-5 flex flex-wrap gap-2 justify-center">
        <a
          href={startHref}
          class="inline-block rounded-lg bg-stone-950 text-stone-50 dark:bg-stone-50 dark:text-stone-950 font-semibold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
        >
          {$t('start_modal_go')}
        </a>
        <button
          type="button"
          on:click={closeStartModal}
          class="inline-block rounded-lg ring-1 ring-stone-900/15 dark:ring-white/15 font-semibold text-sm px-6 py-3 hover:opacity-80 transition-opacity cursor-pointer"
        >
          {$t('start_modal_back')}
        </button>
      </div>
    </div>
  </div>
{/if}
