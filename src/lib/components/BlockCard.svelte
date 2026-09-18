<script lang="ts">
  /**
   * Cartão de bloco da vitrine do campo (cadeia horizontal).
   * Resolve sozinho capa, conclusão, cadeado e "sua vez" a partir do bid.
   */
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { isBlockOpen } from '$lib/fields';
  import { reviewUnlock } from '$lib/unlock';

  export let bid: string;
  /** Posição 0-based dentro da matéria. */
  export let index: number;
  /** Total de blocos da matéria. */
  export let total: number;
  export let firstTodo: string | undefined = undefined;
  /** Largura: a fileira fixa `w-72 sm:w-80`; a cadeia é fluida no mobile. */
  export let klass = 'w-72 sm:w-80 shrink-0';

  $: counts = resourceCounts($locale);
  $: block = getBlock($locale, bid)?.block;
  $: blockDone = isBlockDone($progress, bid, counts[bid] ?? 0);
  $: isOpen = $reviewUnlock || blockDone || isBlockOpen($progress, counts, bid);
  $: isNow = isOpen && !blockDone && bid === firstTodo;
</script>

{#if block}
  <svelte:element
    this={isOpen ? 'a' : 'div'}
    href={isOpen ? `/bloco/${bid}` : undefined}
    title={isOpen ? block.title : $t('unlock_hint')}
    data-bid={bid}
    class="group relative overflow-hidden rounded-2xl border-2 transition-all duration-200 {klass} {blockDone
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
        {blockDone ? '✓' : isNow ? '▶' : isOpen ? String(index + 1).padStart(2, '0') : '🔒'}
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
        {$locale === 'pt' ? 'Bloco' : 'Block'} {index + 1}/{total}{isNow ? ` · ${$t('continue_here')}` : ''}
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
