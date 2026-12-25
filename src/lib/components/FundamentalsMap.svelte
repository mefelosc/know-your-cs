<script lang="ts">
  /**
   * "O que você vai aprender": a checklist de fundamentos que abre o bloco
   * (inspiração facul.dev): o aluno marca cada item conforme domina, ao longo
   * da leitura. O progresso fica em `kyc-fundamentals-v1` e entra no backup;
   * marcar não conclui o bloco — a prova continua sendo o portão.
   */
  import type { OverviewItem } from '$lib/types';
  import { renderInline as rt } from '$lib/richtext';
  import {
    fundamentals,
    toggleFundamental,
    isFundamentalDone,
    fundamentalsProgress
  } from '$lib/fundamentals';

  export let items: OverviewItem[] = [];
  export let blockId = '';
  export let locale: 'pt' | 'en' = 'pt';

  $: progress = blockId ? fundamentalsProgress($fundamentals, blockId, items.length) : null;
</script>

<section
  class="mt-6 rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6 border-l-4 border-l-amber-500/60"
  aria-label={locale === 'pt' ? 'O que você vai aprender' : 'What you will learn'}
>
  <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
    <h2 class="serif text-xl font-bold">
      {locale === 'pt' ? 'O que você vai aprender' : 'What you will learn'}
    </h2>
    {#if progress}
      <p class="mono text-[11px] tabular-nums text-stone-600 dark:text-stone-400">
        {progress.done} {locale === 'pt' ? 'de' : 'of'} {progress.total}
        {locale === 'pt' ? 'marcados' : 'ticked'}
      </p>
    {/if}
  </div>
  <p class="mt-1 text-[13px] text-stone-600 dark:text-stone-400">
    {locale === 'pt'
      ? 'Marque conforme avança na leitura. O progresso fica salvo neste navegador.'
      : 'Tick as you read along. Progress is saved in this browser.'}
  </p>
  {#if progress && progress.total > 0}
    <div class="mt-3 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
      <div class="h-full rounded-full bg-amber-500 transition-all duration-300" style="width: {Math.round((progress.done / progress.total) * 100)}%"></div>
    </div>
  {/if}
  <ol class="mt-4 divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-800 dark:border-stone-800">
    {#each items as item, oi (oi)}
      {@const checked = blockId ? isFundamentalDone($fundamentals, blockId, oi) : false}
      <li>
        {#if blockId}
          <label class="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-stone-100/70 dark:hover:bg-white/5">
            <input
              type="checkbox"
              checked={checked}
              on:change={() => fundamentals.update((s) => toggleFundamental(s, blockId, oi))}
              class="h-[18px] w-[18px] shrink-0 accent-stone-900 dark:accent-stone-100"
            />
            {#if item.kind === 'image' && item.src}
              <img src={item.src} alt={item.alt ?? item.label} loading="lazy" class="h-10 w-10 shrink-0 rounded-lg object-cover" />
            {:else}
              <span class="mono shrink-0 rounded-md bg-stone-900 px-2 py-1 text-[11px] font-bold tabular-nums text-stone-50 dark:bg-stone-100 dark:text-stone-900">{item.value ?? '•'}</span>
            {/if}
            <span class="min-w-0 text-sm font-medium leading-snug {checked ? 'text-stone-500 line-through decoration-stone-400 dark:text-stone-400' : ''}">{@html rt(item.label)}</span>
          </label>
        {:else}
          <div class="flex items-center gap-3 px-2 py-3">
            {#if item.kind === 'image' && item.src}
              <img src={item.src} alt={item.alt ?? item.label} loading="lazy" class="h-10 w-10 shrink-0 rounded-lg object-cover" />
            {:else}
              <span class="mono shrink-0 rounded-md bg-stone-900 px-2 py-1 text-[11px] font-bold tabular-nums text-stone-50 dark:bg-stone-100 dark:text-stone-900">{item.value ?? '•'}</span>
            {/if}
            <span class="min-w-0 text-sm font-medium leading-snug">{@html rt(item.label)}</span>
          </div>
        {/if}
      </li>
    {/each}
  </ol>
</section>
