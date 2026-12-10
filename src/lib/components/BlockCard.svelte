<script lang="ts">
  /**
   * Cartão de bloco da vitrine do campo (cadeia horizontal).
   * Resolve sozinho capa, conclusão, cadeado e "sua vez" a partir do bid.
   * Cartão bloqueado também é link: a página do bloco explica o gate e leva
   * ao bloco/campo que destrava (mapa sem cartão morto).
   */
  import { locale, t, tt } from '$lib/i18n';
  import { progress, isBlockFull, isBlockPartial } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { blockField, isBlockOpen, unlockDependencies } from '$lib/fields';
  import { unlockAll } from '$lib/unlock';
  import { coverFit } from '$lib/media';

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
  $: blockFull = isBlockFull($progress, bid, counts[bid] ?? 0);
  $: blockPartial = isBlockPartial($progress, bid, counts[bid] ?? 0);
  $: blockDone = blockFull || blockPartial;
  $: isOpen = $unlockAll || blockDone || isBlockOpen($progress, counts, bid);
  $: isNow = isOpen && !blockDone && bid === firstTodo;
  // B3 na miniatura: diagrama entra inteiro em moldura neutra; foto recorta.
  $: coverContain = block?.cover ? coverFit(block.cover) === 'contain' : false;
  $: pos = blockField(bid);
  $: prevId = pos && pos.blockIdx > 0 ? pos.field.blockIds[pos.blockIdx - 1] : null;
  $: depTitle =
    (prevId ? getBlock($locale, prevId)?.block.title ?? prevId : '') ||
    (pos ? unlockDependencies(pos.field.id).map((d) => d[$locale].name).join(' · ') : '');
</script>

{#if block}
  <a
    href={`/bloco/${bid}`}
    title={isOpen ? block.title : `${$t('locked')} · ${$t('unlock_with')} ${depTitle}`}
    aria-label={isOpen ? undefined : `${block.title} — ${$t('locked')}. ${$t('unlock_with')} ${depTitle}`}
    data-bid={bid}
    class="group relative overflow-hidden rounded-2xl border-2 transition-all duration-200 {klass} {blockFull
      ? 'border-stone-200 dark:border-stone-800 bg-stone-100/50 dark:bg-white/[0.02]'
      : blockPartial
        ? 'border-amber-500/60 bg-[#faf6ee] dark:bg-stone-900/40 glass hover:-translate-y-1 hover:shadow-xl'
        : isNow
          ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-900/40 glass shadow-lg'
          : isOpen
            ? 'border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass hover:border-stone-400 dark:hover:border-stone-600 hover:-translate-y-1 hover:shadow-xl'
            : 'border-stone-200 dark:border-stone-800 opacity-80 hover:opacity-100'}"
  >
    <div class="relative h-28 overflow-hidden {coverContain ? 'bg-stone-100/80 dark:bg-stone-900/70 p-2' : 'bg-stone-200 dark:bg-stone-800'}">
      {#if block.cover?.src}
        <img
          src={block.cover.src}
          alt=""
          draggable="false"
          loading="lazy"
          class="h-full w-full pointer-events-none transition-all duration-300 {coverContain ? 'object-contain' : `object-cover ${isOpen ? 'group-hover:scale-105' : 'grayscale group-hover:grayscale-0 group-hover:scale-105'}`}"
        />
      {/if}
      {#if !coverContain}
        <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent pointer-events-none"></div>
      {/if}
      <span class="absolute left-3 top-3 min-w-9 h-9 px-2 rounded-xl grid place-items-center font-bold text-sm {blockDone
        ? 'bg-stone-50 text-stone-950'
        : isNow
          ? 'bg-stone-50 text-stone-950'
          : 'bg-stone-950/70 text-stone-50 border border-stone-50/30'}">
        {blockFull ? '✓' : blockPartial ? '◐' : isNow ? '▶' : isOpen ? String(index + 1).padStart(2, '0') : '🔒'}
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
      <span class="mono absolute left-3 bottom-2.5 rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] tabular-nums {coverContain ? 'bg-stone-50/85 text-stone-700 ring-1 ring-stone-900/10 dark:bg-stone-950/60 dark:text-stone-200 dark:ring-white/10' : 'text-stone-100'}">
        {$locale === 'pt' ? 'Bloco' : 'Block'} {index + 1}/{total}{isNow ? ` · ${$t('continue_here')}` : ''}
      </span>
    </div>
    <div class="p-4">
      <p class="font-bold text-[15px] leading-snug line-clamp-2 {blockDone ? 'opacity-70' : ''}">{block.title}</p>
      {#if !isOpen}
        <p class="mono mt-1 text-[11px] leading-relaxed text-stone-600 dark:text-stone-300">
          🔒 {$t('unlock_with')} {depTitle}
        </p>
      {:else if blockPartial}
        <p class="mono mt-1 text-[11px] leading-relaxed text-amber-700 dark:text-amber-200">
          ◐ {tt($locale, 'partial_label')} · {tt($locale, 'passed_partial')}
        </p>
      {:else}
        <p class="mt-0.5 text-xs text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-2">{block.why}</p>
      {/if}
      <p class="mono mt-2 flex items-center gap-3 text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">
        <span>{counts[bid] ?? 0} {$locale === 'pt' ? 'recursos' : 'resources'}</span>
        <span>{block.nq} quiz</span>
        <span class="ml-auto font-bold text-sm">{blockFull ? '✓' : blockPartial ? '◐' : isNow ? '▶' : isOpen ? '→' : '🔒'}</span>
      </p>
    </div>
  </a>
{/if}
