<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts, getBlock } from '$lib/curriculum';
  import { FIELDS, isBlockOpen } from '$lib/fields';
  import { reviewUnlock } from '$lib/unlock';
  import { dragscroll } from '$lib/dragscroll';
  import Typewriter from '$lib/components/Typewriter.svelte';

  let showStartModal = false;

  $: counts = resourceCounts($locale);
  $: allIds = FIELDS.flatMap((s) => s.blockIds);
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: words =
    $locale === 'pt'
      ? ['fluência.', 'maestria.', 'autonomia.', 'certeza.', 'clareza.']
      : ['fluency.', 'mastery.', 'autonomy.', 'certainty.', 'clarity.'];

  // Vitrine: capa do primeiro bloco como cartaz + fileira "comece do zero".
  $: heroCover = getBlock($locale, 'historia-da-computacao')?.block.cover?.src;
  $: firstBlocks = allIds.slice(0, 8);

  function nudge(el: HTMLElement | null, dir: 1 | -1) {
    el?.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  }

  let railStart: HTMLElement | null = null;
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

  <!-- FILEIRA: comece do zero -->
  <section class="mt-8" aria-label={$locale === 'pt' ? 'Comece do zero' : 'Start from zero'}>
    <div class="flex items-center justify-between gap-2 px-1">
      <h2 class="font-bold text-lg sm:text-xl">{$locale === 'pt' ? 'Comece do zero' : 'Start from zero'}</h2>
      <div class="hidden sm:flex items-center gap-2">
        <button
          type="button"
          on:click={() => nudge(railStart, -1)}
          aria-label="‹"
          class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
        >‹</button>
        <button
          type="button"
          on:click={() => nudge(railStart, 1)}
          aria-label="›"
          class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
        >›</button>
      </div>
    </div>
    <div bind:this={railStart} use:dragscroll class="rail mt-3 flex gap-3 overflow-x-auto pb-2 px-1 cursor-grab active:cursor-grabbing select-none">
      {#each firstBlocks as bid, i}
        {@const b = getBlock($locale, bid)?.block}
        {@const open = $reviewUnlock || isBlockDone($progress, bid, counts[bid] ?? 0) || isBlockOpen($progress, counts, bid)}
        {@const done = isBlockDone($progress, bid, counts[bid] ?? 0)}
        {#if b}
          <svelte:element
            this={open ? 'a' : 'div'}
            href={open ? `/bloco/${bid}` : undefined}
            class="group relative w-60 sm:w-72 shrink-0 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass transition-transform duration-200 {open
              ? 'hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl'
              : 'opacity-75'}"
          >
            <div class="relative aspect-video overflow-hidden bg-stone-200 dark:bg-stone-800">
              {#if b.cover?.src}
                <img
                  src={b.cover.src}
                  alt=""
                  loading="lazy"
                  class="h-full w-full object-cover {open ? 'transition-transform duration-300 group-hover:scale-105' : 'grayscale'}"
                />
              {/if}
              <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
              {#if open}
                <span class="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span class="w-12 h-12 rounded-full bg-stone-50 text-stone-950 grid place-items-center font-bold text-lg">▶</span>
                </span>
              {:else}
                <span class="absolute left-2.5 top-2 w-8 h-8 rounded-lg grid place-items-center text-sm bg-stone-950/70 text-stone-50 border border-stone-50/30">🔒</span>
              {/if}
              <span class="mono absolute left-2.5 bottom-2 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums">
                {$locale === 'pt' ? 'Bloco' : 'Block'} {String(i + 1).padStart(2, '0')}{done ? ' · ✓' : ''}
              </span>
            </div>
            <div class="p-3">
              <p class="font-bold text-sm leading-snug truncate">{b.title}</p>
            </div>
          </svelte:element>
        {/if}
      {/each}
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
