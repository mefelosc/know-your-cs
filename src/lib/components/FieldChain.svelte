<script lang="ts">
  /**
   * Cadeia única do campo: TODAS as matérias costuradas num scroll
   * horizontal só, com um cartão-estação ("espaço chave") abrindo cada
   * matéria e uma espinha de posição (matéria atual + progresso do campo).
   * No celular (<sm) a cadeia vira pilha vertical por matéria.
   */
  import { onMount } from 'svelte';
  import { locale, t } from '$lib/i18n';
  import { dragscroll } from '$lib/dragscroll';
  import { activeSegment } from '$lib/chain';
  import ProgressBar from './ProgressBar.svelte';
  import BlockCard from './BlockCard.svelte';
  import type { ChainSegment } from '$lib/chain';

  export let items: ChainSegment[] = [];
  export let firstTodo: string | undefined = undefined;
  export let fieldDone = 0;
  export let fieldTotal = 0;
  /** Blocos concluídos pela regra parcial (80% após 3 tentativas). */
  export let fieldPartial = 0;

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

  function scrollToBid(bid: string) {
    if (!railEl) return;
    const card = railEl.querySelector<HTMLElement>(`[data-bid="${bid}"]`);
    if (!card) return;
    // Rect relativo ao rail (offsetLeft da página não desconta o padding/scroll
    // do trilho e passava do ponto no mobile).
    const railRect = railEl.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    let target = railEl.scrollLeft + cardRect.left - railRect.left - 4;
    // Desktop: centraliza o cartão atual. Mobile: alinha à esquerda, senão o
    // cartão anterior entra cortado e parece defeito de renderização.
    if (railEl.clientWidth >= 640 && cardRect.width < railEl.clientWidth) {
      target -= (railEl.clientWidth - cardRect.width) / 2;
    }
    railEl.scrollTo({ left: Math.max(0, target), behavior: 'auto' });
  }

  onMount(() => {
    sync();
    // Nasce posicionada em "sua vez".
    if (firstTodo) scrollToBid(firstTodo);
  });
</script>

{#if stations.length > 0}
  <!-- ESPINHA DE POSIÇÃO: progresso do campo + matéria atual (sinalização de onde está) -->
  <div class="mt-2 rounded-2xl border border-stone-200 dark:border-stone-800 px-3 py-2">
    <div class="flex items-baseline justify-between gap-3">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 tabular-nums">
        {$t('chain_current')}: <strong class="text-stone-900 dark:text-stone-100">{activeName}</strong>
      </p>
      <p class="mono shrink-0 text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">
        {fieldDone}/{fieldTotal} · {fieldPct}%{#if fieldPartial > 0}{' · '}◐ {fieldPartial}{/if}
      </p>
    </div>
    <div class="mt-2"><ProgressBar value={fieldPct} /></div>
    {#if fieldPartial > 0}
      <p class="mono mt-1 text-[10px] uppercase tracking-[0.14em] text-amber-700 dark:text-amber-200">
        ◐ {fieldPartial} {$t('partial_label')}
      </p>
    {/if}
  </div>

  <div
    bind:this={railEl}
    role="region"
    aria-label={$t('trilhas_title')}
    on:scroll={sync}
    use:dragscroll
    class="rail mt-1 flex gap-3 overflow-x-auto pb-2 px-1 cursor-grab active:cursor-grabbing select-none sm:gap-4"
  >
    {#each stations as seg, si (seg.trilha.id)}
      <!-- ESPAÇO CHAVE: cartão-estação que abre a matéria -->
      <div
        id={`chain-${seg.trilha.id}`}
        data-station={seg.trilha.id}
        class="scroll-mt-20 flex w-52 shrink-0 flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-stone-900 p-4 text-stone-50 dark:bg-stone-100 dark:text-stone-900 sm:w-60"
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

      {#each seg.trilha.blockIds as bid, i (bid)}
        <BlockCard {bid} index={i} total={seg.total} {firstTodo} klass="w-64 shrink-0 sm:w-72" />
      {/each}
    {/each}
  </div>

  <div class="mt-2 flex items-center gap-2 px-1">
    <button
      type="button"
      on:click={() => nudge(-1)}
      aria-label={$t('scroll_left')}
      class="w-11 h-11 sm:w-9 sm:h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
    >‹</button>
    <button
      type="button"
      on:click={() => nudge(1)}
      aria-label={$t('scroll_right')}
      class="w-11 h-11 sm:w-9 sm:h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
    >›</button>
    <p class="mono ml-1 text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">{$t('drag_explore')}</p>
  </div>
{/if}
