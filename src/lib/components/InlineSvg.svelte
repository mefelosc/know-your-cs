<script lang="ts">
  import { SVG_REGISTRY } from './svgRegistry';

  export let id: string = '';
  export let alt: string = '';
  export let caption: string | undefined = undefined;
  /** Repassado ao diagrama: os SVGs novos têm rótulos internos pt/en. */
  export let locale: 'pt' | 'en' = 'pt';

  $: component = SVG_REGISTRY[id] ?? null;
</script>

<figure class="rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 max-w-[38.75rem] mx-auto">
  {#if component}
    <div class="px-4 py-3 text-stone-700 dark:text-stone-300" role="img" aria-label={alt}>
      <svelte:component this={component} {locale} />
    </div>
  {:else}
    <div class="px-4 py-6 text-center">
      <p class="mono text-xs text-stone-500 dark:text-stone-400">{locale === 'pt' ? 'diagrama' : 'diagram'}: {id}</p>
    </div>
  {/if}
  {#if caption}
    <figcaption class="px-4 py-2.5 text-[0.8125rem] text-stone-500 dark:text-stone-400 bg-stone-100/70 dark:bg-white/[0.03]">
      {caption}
    </figcaption>
  {/if}
</figure>
