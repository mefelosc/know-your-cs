<script lang="ts">
  /**
   * Cadeia única do campo: TODAS as matérias costuradas num scroll
   * horizontal só, com um cartão-estação ("espaço chave") abrindo cada
   * matéria e uma espinha de posição (matéria atual + progresso do campo).
   * Piloto no c0; os demais campos seguem no TrilhaRail até o dono aprovar.
   * No celular (<sm) a cadeia vira pilha vertical por matéria.
   */
  import { onMount } from 'svelte';
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { isBlockOpen } from '$lib/fields';
  import { reviewUnlock } from '$lib/unlock';
  import { dragscroll } from '$lib/dragscroll';
  import { activeSegment, chainBlockCount } from '$lib/chain';
  import ProgressBar from './ProgressBar.svelte';
  import type { ChainSegment } from '$lib/chain';

  export let items: ChainSegment[] = [];
  export let firstTodo: string | undefined = undefined;
  export let fieldDone = 0;
  export let fieldTotal = 0;

  $: counts = resourceCounts($locale);
  $: total = chainBlockCount(items);
  $: fieldPct = fieldTotal ? Math.round((fieldDone / fieldTotal) * 100) : 0;

  let railEl: HTMLElement | null = null;
  let stationEls: HTMLElement[] = [];
  let scrollLeft = 0;

  /** Estações visíveis (trilhas com ao menos um bloco). */
  $: stations = items.filter((s) => s.trilha.blockIds.length > 0);
  $: offsets = stationEls.map((el) => el?.offsetLeft ?? 0);
  $: active = activeSegment(offsets, scrollLeft);
  $: activeSeg = active >= 0 ? stations[Math.min(active, stations.length - 1)] : stations[0];
  $: activeName = activeSeg ? activeSeg.trilha[$locale].name : '';

  function sync() {
    if (!railEl) return;
    scrollLeft = Math.round(railEl.scrollLeft);
    stationEls = Array.from(railEl.querySelectorAll<HTMLElement>('[data-station]'));
  }

  function nudge(dir: 1 | -1) {
    railEl?.scrollBy({ left: dir * railEl.clientWidth * 0.8, behavior: 'smooth' });
  }

  function onRailKeys(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nudge(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nudge(1);
    }
  }

  function scrollToBid(bid: string) {
    if (!railEl) return;
    const card = railEl.querySelector<HTMLElement>(`[data-bid="${bid}"]`);
    if (!card) return;
    railEl.scrollTo({ left: card.offsetLeft - railEl.clientWidth / 2 + card.clientWidth / 2, behavior: 'auto' });
  }

  onMount(() => {
    sync();
    // Nasce posicionada em "sua vez" (só onde há scroll horizontal).
    if (firstTodo && window.matchMedia('(min-width: 640px)').matches) scrollToBid(firstTodo);
  });
</script>

{#if stations.length > 0}
  <!-- ESPINHA DE POSIÇÃO: progresso do campo + matéria atual (sinalização de onde está) -->
  <div class="mt-6 rounded-2xl border border-stone-200 dark:border-stone-800 px-4 py-3">
    <div class="flex items-baseline justify-between gap-3">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">
        {$t('chain_current')}: <strong class="text-stone-900 dark:text-stone-100">{activeName}</strong>
      </p>
      <p class="mono shrink-0 text-[11px] text-stone-500 tabular-nums">{fieldDone}/{fieldTotal} · {fieldPct}%</p>
    </div>
    <div class="mt-2"><ProgressBar value={fieldPct} /></div>
  </div>

  <div
    bind:this={railEl}
    role="slider"
    aria-label={$t('trilhas_title')}
    aria-orientation="horizontal"
    aria-valuemin={0}
    aria-valuemax={total}
    aria-valuenow={fieldDone}
    tabindex="0"
    on:keydown={onRailKeys}
    on:scroll={sync}
    use:dragscroll
    class="mt-4 flex flex-col gap-8 sm:flex-row sm:items-stretch sm:gap-4 sm:overflow-x-auto sm:pb-2 sm:px-1 sm:cursor-grab sm:active:cursor-grabbing sm:select-none"
  >
    {#each stations as seg, si (seg.trilha.id)}
      <!-- ESPAÇO CHAVE: cartão-estação que abre a matéria -->
      <div
        id={`chain-${seg.trilha.id}`}
        data-station={seg.trilha.id}
        class="scroll-mt-20 flex flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-stone-900 p-5 text-stone-50 dark:bg-stone-100 dark:text-stone-900 sm:w-60 sm:shrink-0"
      >
        <div>
          <p class="mono text-[11px] uppercase tracking-[0.2em] opacity-60 tabular-nums">
            {$t('trilha_label')} {si + 1}/{stations.length}
          </p>
          <p class="serif mt-1 text-xl font-bold leading-tight">{seg.trilha[$locale].name}</p>
          <p class="mt-1 text-[13px] leading-snug opacity-70">{seg.trilha[$locale].tagline}</p>
        </div>
        <div>
          <p class="mono text-[11px] opacity-70 tabular-nums">{seg.done}/{seg.total} · {Math.round((seg.done / seg.total) * 100)}%</p>
          <div class="mt-1.5 opacity-90"><ProgressBar value={Math.round((seg.done / seg.total) * 100)} /></div>
        </div>
      </div>

      {#each seg.trilha.blockIds as bid, i}
        {@const block = getBlock($locale, bid)?.block}
        {@const blockDone = isBlockDone($progress, bid, counts[bid] ?? 0)}
        {@const isOpen = $reviewUnlock || blockDone || isBlockOpen($progress, counts, bid)}
        {@const isNow = isOpen && !blockDone && bid === firstTodo}
        {#if block}
          <svelte:element
            this={isOpen ? 'a' : 'div'}
            href={isOpen ? `/bloco/${bid}` : undefined}
            title={isOpen ? block.title : $t('unlock_hint')}
            data-bid={bid}
            class="group relative overflow-hidden rounded-2xl border-2 transition-all duration-200 sm:w-72 sm:shrink-0 {blockDone
              ? 'border-stone-200 dark:border-stone-800 bg-stone-100/50 dark:bg-white/[0.02]'
              : isNow
                ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-900/40 glass shadow-lg'
                : isOpen
                  ? 'border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass hover:border-stone-400 dark:hover:border-stone-600 hover:-translate-y-1 hover:shadow-xl'
                  : 'border-stone-200 dark:border-stone-800 opacity-80 hover:opacity-100'}"
          >
            <div class="relative aspect-video overflow-hidden bg-stone-200 dark:bg-stone-800">
              {#if block.cover?.src}
                <img
                  src={block.cover.src}
                  alt=""
                  draggable="false"
                  loading="lazy"
                  class="h-full w-full object-cover pointer-events-none transition-all duration-300 {isOpen ? 'group-hover:scale-105' : 'grayscale group-hover:grayscale-0 group-hover:scale-105'} {isNow ? 'animate-soft-pulse' : ''}"
                />
              {/if}
              <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent pointer-events-none"></div>
              <span class="absolute left-3 top-3 min-w-9 h-9 px-2 rounded-xl grid place-items-center font-bold text-sm {blockDone
                ? 'bg-stone-50 text-stone-950'
                : isNow
                  ? 'bg-stone-50 text-stone-950'
                  : 'bg-stone-950/70 text-stone-50 border border-stone-50/30'}">
                {blockDone ? '✓' : isNow ? '▶' : isOpen ? String(i + 1).padStart(2, '0') : '🔒'}
              </span>
              {#if isNow}
                <span class="mono absolute right-3 top-3 rounded-full bg-stone-50/95 text-stone-950 text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1">
                  {$t('continue_cta')}
                </span>
              {/if}
              {#if isOpen && !blockDone}
                <span class="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <span class="w-12 h-12 rounded-full bg-stone-50 text-stone-950 grid place-items-center font-bold text-lg">▶</span>
                </span>
              {/if}
              <span class="mono absolute left-3 bottom-2.5 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums">
                {$locale === 'pt' ? 'Bloco' : 'Block'} {i + 1}/{seg.total}{isNow ? ` · ${$t('continue_here')}` : ''}
              </span>
            </div>
            <div class="p-4">
              <p class="font-bold text-[15px] leading-snug line-clamp-2 {blockDone ? 'opacity-70' : ''}">{block.title}</p>
              <p class="mt-1 text-[13px] text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-2">{block.why}</p>
              <p class="mono mt-2.5 flex items-center gap-3 text-[11px] text-stone-500 tabular-nums">
                <span>{counts[bid] ?? 0} {$locale === 'pt' ? 'recursos' : 'resources'}</span>
                <span>{block.nq} quiz</span>
                <span class="ml-auto font-bold text-sm">{blockDone ? '✓' : isNow ? '▶' : isOpen ? '→' : '🔒'}</span>
              </p>
            </div>
          </svelte:element>
        {/if}
      {/each}
    {/each}
  </div>

  <div class="mt-2 hidden items-center gap-2 px-1 sm:flex">
    <button
      type="button"
      on:click={() => nudge(-1)}
      aria-label="‹"
      class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
    >‹</button>
    <button
      type="button"
      on:click={() => nudge(1)}
      aria-label="›"
      class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
    >›</button>
    <p class="mono ml-1 text-[11px] text-stone-400 dark:text-stone-600 tabular-nums">{$t('drag_explore')}</p>
  </div>
{/if}
