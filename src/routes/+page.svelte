<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts, getBlock } from '$lib/curriculum';
  import { FIELDS } from '$lib/fields';
  import Typewriter from '$lib/components/Typewriter.svelte';
  import FieldMarquee from '$lib/components/FieldMarquee.svelte';

  let showStartModal = false;

  $: counts = resourceCounts($locale);
  $: allIds = FIELDS.flatMap((s) => s.blockIds);
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: words =
    $locale === 'pt'
      ? ['fluência.', 'maestria.', 'autonomia.', 'certeza.', 'clareza.']
      : ['fluency.', 'mastery.', 'autonomy.', 'certainty.', 'clarity.'];

  // Vitrine: capa do primeiro bloco como cartaz + laço contínuo dos 17 campos.
  $: heroCover = getBlock($locale, 'historia-da-computacao')?.block.cover?.src;
</script>

<svelte:head>
  <title>Know Your CS — Atlas da Computação</title>
</svelte:head>

<svelte:window on:keydown={(e) => { if (e.key === 'Escape') showStartModal = false; }} />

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
        <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70">{$locale === 'pt' ? 'Know Your CS — Atlas da Computação' : 'Know Your CS — Atlas of Computing'}</p>
        <h1 class="serif text-4xl sm:text-6xl leading-[1.02] mt-2 font-bold max-w-5xl">
          {$t('circuit_title_a')}<br />{$t('circuit_title_b')}
          <Typewriter {words} />
        </h1>
        <p class="mt-3 text-sm sm:text-base opacity-80 leading-relaxed max-w-2xl">{$t('circuit_lede')}</p>
        <div class="mt-5 flex flex-wrap items-center gap-3">
          <a
            href="/campos"
            class="rounded-xl bg-stone-50 text-stone-950 font-bold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
          >
            {$t('start_circuit')}
          </a>
          <button
            type="button"
            on:click={() => (showStartModal = true)}
            class="rounded-xl border border-stone-50/40 font-bold text-sm px-6 py-3 hover:bg-stone-50/10 transition-colors cursor-pointer"
          >
            {$t('read_full_history')}
          </button>
          <span class="mono text-[11px] uppercase tracking-[0.15em] opacity-70 tabular-nums">
            {FIELDS.length} {$locale === 'pt' ? 'campos' : 'fields'} · {allIds.length} {$t('topics')} · {doneCount}/{allIds.length}
          </span>
        </div>
      </div>
    </div>
  </header>

  <!-- VITRINE: os 17 campos em laço contínuo, capa + número + nome (pedido 2026-09-10) -->
  <section class="mt-8" aria-label={$locale === 'pt' ? 'Visão geral' : 'Overview'}>
    <h2 class="font-bold text-lg sm:text-xl px-1">{$locale === 'pt' ? 'Visão geral' : 'Overview'}</h2>
    <div class="mt-3">
      <FieldMarquee />
    </div>
  </section>

  <!-- Breve história (mantida do layout anterior) -->
  <section class="mt-8 mb-10">
    <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-4 sm:p-5">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-2">{$t('brief_kicker')}</p>
      <div class="grid gap-2 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <p>{$t('brief_p1')}</p>
        <p>{$t('brief_p2')}</p>
        <p>{$t('brief_p3')}</p>
      </div>
      <button
        type="button"
        on:click={() => (showStartModal = true)}
        class="inline-block mt-3 text-sm font-semibold underline underline-offset-4 hover:opacity-80 cursor-pointer"
      >
        {$t('read_full_history')}
      </button>
    </div>
  </section>
</div>

{#if showStartModal}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={$t('start_modal_title')}>
    <button type="button" aria-label={$t('start_modal_back')} class="absolute inset-0 bg-black/50 cursor-default" on:click={() => (showStartModal = false)}></button>
    <div class="relative rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-xl p-6 sm:p-7 max-w-sm text-center">
      <h2 class="serif text-xl font-bold">{$t('start_modal_title')}</h2>
      <p class="text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">{$t('start_modal_body')}</p>
      <div class="mt-5 flex gap-2 justify-center">
        <a
          href="/bloco/historia-da-computacao"
          class="inline-block rounded-lg bg-stone-950 text-stone-50 dark:bg-stone-50 dark:text-stone-950 font-semibold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
        >
          {$t('start_modal_go')}
        </a>
        <button
          type="button"
          on:click={() => (showStartModal = false)}
          class="inline-block rounded-lg ring-1 ring-stone-900/15 dark:ring-white/15 font-semibold text-sm px-6 py-3 hover:opacity-80 transition-opacity cursor-pointer"
        >
          {$t('start_modal_back')}
        </button>
      </div>
    </div>
  </div>
{/if}
