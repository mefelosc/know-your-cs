<script lang="ts">
  import type { Locale } from '$lib/i18n';
  import { locale } from '$lib/i18n';
  import { PLAYGROUND_REGISTRY } from './playgrounds/playgroundRegistry';

  export let id: string = '';
  export let title: string = '';
  export let caption: string | undefined = undefined;

  $: component = PLAYGROUND_REGISTRY[id] ?? null;
  $: lang = $locale as Locale;
</script>

<div class="rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6 bg-[#faf6ee] dark:bg-transparent glass">
  <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1">
    {lang === 'pt' ? 'Interativo' : 'Interactive'}
  </p>
  <p class="font-bold text-[0.9375rem] mb-4">{title}</p>
  {#if component}
    <svelte:component this={component} locale={lang} />
  {:else}
    <p class="mono text-xs text-stone-500 dark:text-stone-400">{lang === 'pt' ? 'simulação' : 'simulation'}: {id}</p>
  {/if}
  {#if caption}
    <p class="text-[0.8125rem] text-stone-500 dark:text-stone-400 mt-3 leading-relaxed">{caption}</p>
  {/if}
</div>
