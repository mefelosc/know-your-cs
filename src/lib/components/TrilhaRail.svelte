<script lang="ts">
  /**
   * Fileira da trilha: uma faixa horizontal de capas (estilo catálogo), com
   * arrasto, setas, teclado, progresso da trilha e o marcador "sua vez".
   * Extraída da página do campo para o campo poder ter VÁRIAS trilhas.
   */
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { isBlockOpen } from '$lib/fields';
  import { reviewUnlock } from '$lib/unlock';
  import { dragscroll } from '$lib/dragscroll';
  import ProgressBar from './ProgressBar.svelte';
  import type { Trilha } from '$lib/trilhas';

  export let trilha: Trilha;
  export let done: number;
  export let total: number;
  export let firstTodo: string | undefined = undefined;
  /** Ordem da trilha no campo: só para escalonar a animação de entrada. */
  export let order = 0;

  $: counts = resourceCounts($locale);
  $: pct = total ? Math.round((done / total) * 100) : 0;
  $: name = trilha[$locale].name;
  $: tagline = trilha[$locale].tagline;

  let railEl: HTMLElement | null = null;
  let railPos = 0;
  let railMax = 1;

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

  function syncRail() {
    if (!railEl) return;
    railMax = Math.max(1, railEl.scrollWidth - railEl.clientWidth);
    railPos = Math.round(railEl.scrollLeft);
  }
</script>

<section class="rail-in mt-6" style="animation-delay: {Math.min(order, 8) * 70}ms">
  <div class="flex items-end justify-between gap-3 px-1">
    <div class="min-w-0">
      <h3 class="font-bold text-base sm:text-lg leading-tight">{name}</h3>
      <p class="text-[13px] text-stone-600 dark:text-stone-400 leading-snug">{tagline}</p>
    </div>
    <div class="flex items-center gap-3 shrink-0">
      <span class="mono text-[11px] text-stone-500 tabular-nums">{done}/{total} · {pct}%</span>
      <div class="hidden sm:flex items-center gap-2">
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
      </div>
    </div>
  </div>
  <div class="mt-2 max-w-[13rem] px-1"><ProgressBar value={pct} /></div>

  <div
    bind:this={railEl}
    role="slider"
    aria-label={name}
    aria-orientation="horizontal"
    aria-valuemin={0}
    aria-valuemax={railMax}
    aria-valuenow={Math.min(railPos, railMax)}
    aria-valuetext={`${total} ${$t('topics')}`}
    tabindex="0"
    on:keydown={onRailKeys}
    on:scroll={syncRail}
    use:dragscroll
    class="rail rail-fade mt-2 flex gap-4 overflow-x-auto pb-2 px-1 cursor-grab active:cursor-grabbing select-none"
  >
    {#each trilha.blockIds as bid, i}
      {@const block = getBlock($locale, bid)?.block}
      {@const blockDone = isBlockDone($progress, bid, counts[bid] ?? 0)}
      {@const isOpen = $reviewUnlock || blockDone || isBlockOpen($progress, counts, bid)}
      {@const isNow = isOpen && !blockDone && bid === firstTodo}
      {#if block}
        <svelte:element
          this={isOpen ? 'a' : 'div'}
          href={isOpen ? `/bloco/${bid}` : undefined}
          title={isOpen ? block.title : $t('unlock_hint')}
          class="group relative w-72 sm:w-80 shrink-0 overflow-hidden rounded-2xl border-2 transition-all duration-200 {blockDone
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
              {$locale === 'pt' ? 'Bloco' : 'Block'} {i + 1}/{total}{isNow ? ` · ${$t('continue_here')}` : ''}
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
  </div>
</section>
