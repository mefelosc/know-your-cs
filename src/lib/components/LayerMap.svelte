<script lang="ts">
  /**
   * Movimento 4 — "↓ Desça um nível".
   *
   * Diz em que andar do prédio o bloco vive (camada, tipo, era, carimbo) e
   * revela, recolhido, os pré-requisitos reais da camada de baixo — os links
   * saem de `requires` + `layer` (`layers.ts`), nunca de uma lista paralela.
   */
  import { tt } from '$lib/i18n';
  import type { Locale } from '$lib/i18n';
  import { getOrderedBlocks } from '$lib/curriculum';
  import { LAYERS, asOfStatus, blocksBelow, kindLabel, layerMeta } from '$lib/layers';
  import type { BlockKind } from '$lib/types';

  export let blockId: string = '';
  export let layer: number | undefined = undefined;
  export let kind: BlockKind | undefined = undefined;
  export let era: string | undefined = undefined;
  export let asOf: string | undefined = undefined;
  export let requires: string[] = [];
  export let locale: Locale = 'pt';

  $: catalog = getOrderedBlocks(locale).map((entry) => entry.block);
  $: meta = layerMeta(layer);
  $: below = blocksBelow({ id: blockId, layer, requires }, catalog);
  /** Lista exibida: o andar de baixo quando existe; senão a base do mesmo andar. */
  $: listed = below.blocks.length ? below.blocks : below.sameLayer;
  $: listHint = below.blocks.length
    ? labels.downHint
    : below.sameLayer.length
      ? labels.same
      : requires.length
        ? ''
        : labels.noRequires;
  $: stamp = asOfStatus(asOf);
  $: kindText = kindLabel(kind, locale);

  $: labels = {
    title: tt(locale, 'v3_layer_title'),
    down: tt(locale, 'v3_layer_down'),
    downHint: tt(locale, 'v3_layer_down_hint'),
    downNone: tt(locale, 'v3_layer_down_none'),
    nearest: tt(locale, 'v3_layer_nearest'),
    same: tt(locale, 'v3_layer_same'),
    noRequires: tt(locale, 'v3_layer_no_requires'),
    kind: tt(locale, 'v3_layer_kind'),
    epoch: tt(locale, 'v3_era'),
    stamp: tt(locale, 'v3_asof'),
    fresh: tt(locale, 'v3_asof_fresh'),
    stale: tt(locale, 'v3_asof_stale'),
    future: tt(locale, 'v3_asof_future'),
    invalid: tt(locale, 'v3_asof_invalid'),
    layerOf: tt(locale, 'v3_layer_of')
  };

  $: stampLabel =
    stamp === 'fresco'
      ? labels.fresh
      : stamp === 'vencido'
        ? labels.stale
        : stamp === 'futuro'
          ? labels.future
          : stamp === 'invalido'
            ? labels.invalid
            : '';

  /** Escala visual: 8 traços, o do andar atual preenchido. */
  $: steps = LAYERS.map((entry) => entry.layer);
</script>

<section
  class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5"
  aria-labelledby="layer-title-{blockId}"
>
  <p class="mono text-[10px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{labels.title}</p>

  <div class="mt-2 flex flex-wrap items-center gap-1.5">
    {#if kindText}
      <span class="mono rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-2.5 py-1 text-[11px] font-semibold">
        <span class="text-stone-500 dark:text-stone-400">{labels.kind}:</span> {kindText}
      </span>
    {/if}
    {#if meta}
      <span class="mono rounded-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 px-2.5 py-1 text-[11px] font-bold tabular-nums">
        {labels.layerOf} {meta.layer} · {meta[locale].name}
      </span>
    {/if}
    {#if era}
      <span class="mono rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-2.5 py-1 text-[11px] tabular-nums">
        <span class="text-stone-500 dark:text-stone-400">{labels.epoch}:</span> {era}
      </span>
    {/if}
    {#if asOf}
      <span
        class="mono rounded-full px-2.5 py-1 text-[11px] tabular-nums ring-1 {stamp === 'fresco'
          ? 'ring-stone-300 dark:ring-stone-700'
          : 'ring-amber-500/60 text-amber-700 dark:text-amber-200'}"
        title={stampLabel}
      >
        {labels.stamp}: {asOf}{#if stampLabel} · {stampLabel}{/if}
      </span>
    {/if}
  </div>

  {#if meta}
    <p class="mt-2 text-[12px] leading-snug text-stone-600 dark:text-stone-400">{meta[locale].hint}</p>

    <div class="mt-3 flex items-center gap-1" aria-hidden="true">
      {#each steps as step (step)}
        <span
          class="h-1.5 flex-1 rounded-full {step === meta.layer
            ? 'bg-stone-900 dark:bg-stone-100'
            : step < meta.layer
              ? 'bg-stone-400 dark:bg-stone-600'
              : 'bg-stone-200 dark:bg-stone-800'}"
        ></span>
      {/each}
    </div>

    <details class="group mt-3 rounded-2xl ring-1 ring-stone-200 dark:ring-stone-800 px-3 py-2 open:shadow-sm">
      <summary class="mono cursor-pointer list-none text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100">
        <span class="inline-block transition-transform group-open:rotate-90" aria-hidden="true">›</span>
        {labels.down}
        {#if listed.length}<span class="tabular-nums opacity-70">({listed.length})</span>{/if}
      </summary>
      {#if listHint || (below.blocks.length && !below.direct)}
        <p class="mt-2 text-[12px] leading-snug text-stone-600 dark:text-stone-400">
          {below.blocks.length && !below.direct ? labels.nearest : listHint}
        </p>
      {/if}
      {#if listed.length}
        <ul class="mt-2 space-y-1.5">
          {#each listed as child (child.id)}
            <li>
              <a
                href={`/bloco/${child.id}`}
                class="flex items-start gap-2 rounded-xl px-2.5 py-1.5 text-[13px] font-semibold leading-snug hover:bg-stone-900/5 dark:hover:bg-stone-100/10 transition-colors"
              >
                <span class="mono shrink-0 text-[10px] tabular-nums text-stone-500 dark:text-stone-400" aria-hidden="true">
                  {child.layer ?? '·'}
                </span>
                <span class="min-w-0">{child.title}</span>
              </a>
            </li>
          {/each}
        </ul>
      {/if}
    </details>
  {/if}
</section>
