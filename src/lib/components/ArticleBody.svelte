<script lang="ts">
  import type { ContentBlock } from '$lib/types';
  import { renderInline as rt } from '$lib/richtext';
  import { openLightbox } from '$lib/lightbox';
  import { orderForLearning, stepNumbersOrdered, anchorIds } from '$lib/article';
  import InlineSvg from './InlineSvg.svelte';
  import PlaygroundHost from './PlaygroundHost.svelte';
  import CodeBlock from './CodeBlock.svelte';
  import {
    fundamentals,
    toggleFundamental,
    isFundamentalDone,
    fundamentalsProgress
  } from '$lib/fundamentals';

  export let blocks: ContentBlock[] = [];
  export let locale: 'pt' | 'en' = 'pt';
  /** Bloco dono do verbete; com ele, o Mapa do bloco vira checklist marcável. */
  export let blockId: string = '';
  /** O lede sobe para a capa do bloco (page.svelte); aqui só a linha "N passos". */
  export let hideLede = false;

  // Ordem canônica wiki-v2 (derivada direta da prop — reativa sem esconder estado).
  $: ordered = orderForLearning(blocks);
  $: etapas = stepNumbersOrdered(ordered);

  // Âncoras: vêm do mesmo helper que monta o índice (article.ts), então
  // corpo e índice nunca divergem — inclui vídeo e callout.
  $: ids = anchorIds(ordered, locale);

  $: totalSteps = etapas.filter((n) => n !== null).length;

  /** legenda em texto puro p/ o modal (tira as tags do richtext). */
  function plainCaption(s: string): string {
    return rt(s)
      .replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"');
  }

  $: etapaWord = locale === 'pt' ? 'Etapa' : 'Step';

  /** O dado guarda "Etapa N — Título" (convenção do lint), mas a UI já numera
   *  o heading com um selo. Removemos o prefixo redundante na exibição. */
  function semPrefixo(s: string): string {
    return (s ?? '').replace(/^\s*(Etapa|Step)\s*\d+\s*[—–-]\s*/i, '');
  }
</script>

<div class="text-base sm:text-[1.05rem] leading-[1.7]">
  {#each ordered as b, i}
    {@const etapa = etapas[i]}
    {#if b.type === 'lede'}
      {#if !hideLede}
        <p class="text-xl leading-relaxed text-stone-800 dark:text-stone-200 font-medium">{@html rt(b.text)}</p>
      {/if}
      {#if totalSteps > 0}
        <p class="mono mt-3 text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 tabular-nums">
          {etapaWord}s · {totalSteps} {locale === 'pt' ? 'passos' : 'steps'} · {locale === 'pt' ? 'leia em ordem' : 'read in order'}
        </p>
      {/if}
    {:else if b.type === 'overview'}
      {@const fundProgress = blockId ? fundamentalsProgress($fundamentals, blockId, b.items.length) : null}
      <section class="mt-6 rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6 border-l-4 border-l-amber-500/60">
        <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 class="serif text-xl font-bold">{b.title ?? (locale === 'pt' ? 'Mapa do bloco' : 'Block map')}</h2>
          {#if fundProgress}
            <p class="flex items-center gap-2.5">
              <span class="mono text-[11px] tabular-nums text-stone-600 dark:text-stone-400">
                {fundProgress.done} {locale === 'pt' ? 'de' : 'of'} {fundProgress.total} {locale === 'pt' ? 'fundamentos' : 'fundamentals'}
              </span>
              {#if fundProgress.done > 0 && !fundProgress.complete}
                {@const fu = b.items.findIndex((_, idx) => !isFundamentalDone($fundamentals, blockId, idx))}
                {#if fu >= 0}
                  <button
                    type="button"
                    on:click={() => document.getElementById(`fund-${fu}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                    class="text-[12px] font-semibold underline underline-offset-4 hover:opacity-80"
                  >
                    {locale === 'pt' ? 'Continuar de onde parei ↓' : 'Continue where I left off ↓'}
                  </button>
                {/if}
              {/if}
            </p>
          {/if}
        </div>
        <p class="mt-1 text-[13px] text-stone-600 dark:text-stone-400">
          {locale === 'pt' ? 'O essencial antes de começar.' : 'The essentials before you start.'}
          {#if blockId}<span class="opacity-80"> {locale === 'pt' ? 'Marque o que já dominou.' : 'Tick off what you have mastered.'}</span>{/if}
        </p>
        {#if fundProgress && fundProgress.done > 0}
          <div class="mt-3 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
            <div class="h-full rounded-full bg-amber-500 transition-all duration-300" style="width: {Math.round((fundProgress.done / fundProgress.total) * 100)}%"></div>
          </div>
        {/if}
        <ol class="mt-4 divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-800 dark:border-stone-800">
          {#each b.items as item, oi (oi)}
            {@const checked = blockId ? isFundamentalDone($fundamentals, blockId, oi) : false}
            <li>
              {#if blockId}
                <label id={`fund-${oi}`} class="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-stone-100/70 dark:hover:bg-white/5">
                  <input
                    type="checkbox"
                    checked={checked}
                    on:change={() => fundamentals.update((s) => toggleFundamental(s, blockId, oi))}
                    class="h-[18px] w-[18px] shrink-0 accent-stone-900 dark:accent-stone-100"
                    aria-label={`${item.label.replace(/<[^>]+>/g, '')}`}
                  />
                  {#if item.kind === 'image' && item.src}
                    <img src={item.src} alt={item.alt ?? item.label} loading="lazy" class="w-10 h-10 shrink-0 rounded-lg object-cover" />
                  {:else}
                    <span class="mono shrink-0 rounded-md bg-stone-900 px-2 py-1 text-[11px] font-bold tabular-nums text-stone-50 dark:bg-stone-100 dark:text-stone-900">{item.value ?? '•'}</span>
                  {/if}
                  <span class="min-w-0 text-sm font-medium leading-snug {checked ? 'text-stone-500 line-through decoration-stone-400 dark:text-stone-400' : ''}">{@html rt(item.label)}</span>
                </label>
              {:else}
                <div class="flex items-center gap-3 px-2 py-3">
                  {#if item.kind === 'image' && item.src}
                    <img src={item.src} alt={item.alt ?? item.label} loading="lazy" class="w-10 h-10 shrink-0 rounded-lg object-cover" />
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
    {:else if b.type === 'heading'}
      <h2 id={ids[i]} class="scroll-mt-28 mt-8 flex items-start gap-3">
        <span class="mono mt-1 shrink-0 w-9 h-9 rounded-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 grid place-items-center text-sm font-bold tabular-nums" aria-hidden="true">{etapa}</span>
        <span class="min-w-0">
          <span class="mono block text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 tabular-nums">{etapaWord} {etapa}</span>
          <span class="serif block text-2xl font-bold mt-0.5">{@html rt(semPrefixo(b.text))}
            <a href="#{ids[i]}" aria-label={locale === 'pt' ? 'Link para esta seção' : 'Link to this section'} class="ml-2 text-xs font-normal text-stone-600 dark:text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 no-underline">#</a>
          </span>
        </span>
      </h2>
    {:else if b.type === 'paragraph'}
      <p class="mt-3 text-stone-700 dark:text-stone-300 overflow-hidden">{@html rt(b.text)}</p>
    {:else if b.type === 'list'}
      {#if b.ordered}
        <ol class="mt-3 list-decimal ml-6 space-y-1.5 text-stone-700 dark:text-stone-300">
          {#each b.items as item}<li>{@html rt(item)}</li>{/each}
        </ol>
      {:else}
        <ul class="mt-3 list-disc ml-6 space-y-1.5 text-stone-700 dark:text-stone-300">
          {#each b.items as item}<li>{@html rt(item)}</li>{/each}
        </ul>
      {/if}
    {:else if b.type === 'image'}
      <!-- Figura em destaque: inteira, centralizada, sem float (que quebrava o texto) -->
      <figure class="my-8 mx-auto max-w-[560px] overflow-hidden rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 shadow-lg bg-stone-100 dark:bg-stone-900/40">
        <button
          type="button"
          on:click={() => openLightbox({ src: b.src, alt: b.alt, caption: plainCaption(b.caption), credit: b.credit, creditUrl: b.creditUrl })}
          aria-label="{b.alt}, {locale === 'pt' ? 'ampliar' : 'enlarge'}"
          class="block w-full cursor-zoom-in bg-stone-100 dark:bg-stone-900"
        >
          <img src={b.src} alt={b.alt} loading="lazy" class="w-full max-h-[380px] object-contain" />
        </button>
        <figcaption class="px-5 py-3 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400 border-t border-stone-100 dark:border-white/5">
          {@html rt(b.caption)}
          {#if b.credit}
            <span class="opacity-80">
              · {@html b.creditUrl ? `<a href="${b.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${b.credit}</a>` : b.credit}
            </span>
          {/if}
        </figcaption>
      </figure>
    {:else if b.type === 'video'}
      <figure id={ids[i]} class="mt-8 clear-both scroll-mt-28 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 sm:p-5">
        <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 mb-1">{locale === 'pt' ? 'Assista para fixar' : 'Watch to lock it in'}</p>
        <div class="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 aspect-video bg-stone-900">
          <iframe
            class="w-full h-full"
            src="https://www.youtube-nocookie.com/embed/{b.youtubeId}"
            title={b.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <figcaption class="pt-1.5 text-[13px] text-stone-600 dark:text-stone-400">
          🎬 <a class="underline underline-offset-2" href="https://www.youtube.com/watch?v={b.youtubeId}" target="_blank" rel="noreferrer">{b.title}</a>
        </figcaption>
      </figure>
    {:else if b.type === 'callout'}
      <aside id={ids[i]} class="mt-6 clear-both scroll-mt-28 rounded-2xl border border-stone-300 border-l-4 border-l-amber-500/60 dark:border-stone-700 bg-amber-500/[0.06] dark:bg-white/[0.03] px-5 py-4">
        {#if b.title}<p class="mono text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200 mb-1.5">{b.title}</p>{/if}
        <p class="text-[15px] text-stone-700 dark:text-stone-300">{@html rt(b.text)}</p>
      </aside>
    {:else if b.type === 'code'}
      <div class="mt-4 clear-both"><CodeBlock code={b.code} language={b.language} {locale} /></div>
    {:else if b.type === 'timeline'}
      <section id={ids[i]} class="mt-8 clear-both scroll-mt-28 rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6">
        <h2 class="serif text-xl font-bold">{@html rt(b.title ?? (locale === 'pt' ? 'Linha do tempo' : 'Timeline'))}</h2>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1 mb-5">{locale === 'pt' ? 'Por que esta história importa: cada data explica uma decisão que você vai repetir no teclado.' : 'Why this history matters: each date explains a decision you will repeat at the keyboard.'}</p>
        <ol class="relative ml-2 border-l border-stone-300 dark:border-stone-700 space-y-6">
          {#each b.items as item}
            <li class="relative pl-5">
              <span class="absolute -left-[6px] top-1 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-amber-500/15 dark:bg-amber-400"></span>
              <p class="mono text-[11px] font-bold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-200 tabular-nums">{item.year}</p>
              <p class="font-semibold text-[15px] mt-1 leading-snug">{@html rt(item.title)}</p>
              <p class="text-sm text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">{@html rt(item.text)}</p>
            </li>
          {/each}
        </ol>
      </section>
    {:else if b.type === 'figures'}
      <section id={ids[i]} class="mt-8 clear-both scroll-mt-28 rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6">
        <h2 class="serif text-xl font-bold mb-1">{@html rt(b.title ?? (locale === 'pt' ? 'Atores' : 'People'))}</h2>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 mb-4">{locale === 'pt' ? 'Quem abriu caminho, e o que roubar de cada um para o seu código.' : 'Who blazed the trail, and what to steal from each for your code.'}</p>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {#each b.items as item}
            <div class="min-w-0 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-white/[0.02] ring-1 ring-stone-900/5 dark:ring-white/5 overflow-hidden">
              {#if item.src}
                <button
                  type="button"
                  on:click={() => openLightbox({ src: item.src ?? '', alt: item.alt ?? item.name })}
                  aria-label="{item.alt ?? item.name}, {locale === 'pt' ? 'ampliar' : 'enlarge'}"
                  class="block w-full cursor-zoom-in bg-stone-100/80 dark:bg-stone-900/60 p-2"
                >
                  <img src={item.src} alt={item.alt ?? item.name} loading="lazy" class="w-full aspect-[16/10] object-contain" />
                </button>
              {/if}
              <div class="px-4 py-3.5">
                <p class="font-bold text-sm leading-snug">{@html rt(item.name)}{#if item.years} <span class="mono font-normal text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">· {item.years}</span>{/if}</p>
                <p class="mono text-[11px] font-bold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-200 mt-1">{@html rt(item.role)}</p>
                <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed">{@html rt(item.text)}</p>
                {#if item.credit}
                  <p class="text-[11px] text-stone-600 dark:text-stone-400 mt-1.5">
                    {@html item.creditUrl ? `<a href="${item.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${item.credit}</a>` : item.credit}
                  </p>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      </section>
    {:else if b.type === 'keyTerms'}
      <section class="mt-8 clear-both scroll-mt-24 rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6">
        <h2 class="serif text-xl font-bold mb-1">{@html rt(b.title ?? (locale === 'pt' ? 'Conceitos-chave' : 'Key concepts'))}</h2>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 mb-4">{locale === 'pt' ? 'Vocabulário para recuperar sem voltar ao texto.' : 'Vocabulary to retrieve without returning to the text.'}</p>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {#each b.items as item}
            <div class="min-w-0 rounded-xl border border-stone-200 border-l-2 border-l-amber-500/50 dark:border-stone-800 bg-stone-50/60 dark:bg-white/[0.02] px-4 py-3.5">
              <p class="mono text-xs font-bold uppercase tracking-[0.12em] text-stone-700 dark:text-stone-200">{@html rt(item.term)}</p>
              <p class="mt-1.5 text-[14px] leading-relaxed text-stone-600 dark:text-stone-400">{@html rt(item.text)}</p>
            </div>
          {/each}
        </div>
      </section>
    {:else if b.type === 'links'}
      <section class="mt-6 clear-both rounded-2xl border border-stone-200 dark:border-stone-800 p-4 sm:p-5">
        <h2 class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 mb-2">{@html rt(b.title ?? (locale === 'pt' ? 'Referências' : 'References'))}</h2>
        <ul class="space-y-1.5 text-[14px] text-stone-700 dark:text-stone-300">
          {#each b.items as item}
            <li><a class="underline underline-offset-2 hover:text-stone-950 dark:hover:text-white" href={item.url} target="_blank" rel="noreferrer">{@html rt(item.title)}</a></li>
          {/each}
        </ul>
      </section>
    {:else if b.type === 'svg'}
      <div class="mt-4 clear-both"><InlineSvg id={b.id} alt={b.alt} caption={b.caption} {locale} /></div>
    {:else if b.type === 'interactive'}
      <div class="mt-4 clear-both"><PlaygroundHost id={b.id} title={b.title} caption={b.caption} /></div>
    {/if}
  {/each}
  <div class="clear-both"></div>
</div>
