<script lang="ts">
  import type { ContentBlock } from '$lib/types';
  import { renderInline as rt } from '$lib/richtext';
  import { openLightbox } from '$lib/lightbox';
  import { orderForLearning, stepNumbersOrdered, slugify } from '$lib/article';
  import InlineSvg from './InlineSvg.svelte';
  import PlaygroundHost from './PlaygroundHost.svelte';

  export let blocks: ContentBlock[] = [];
  export let locale: 'pt' | 'en' = 'pt';

  // Ordem canônica wiki-v2 (derivada direta da prop — reativa sem esconder estado).
  $: ordered = orderForLearning(blocks);
  $: etapas = stepNumbersOrdered(ordered);

  // IDs de âncora estáveis, na mesma ordem do extractTocKind (heading/timeline/keyTerms/figures).
  $: ids = (() => {
    const seen = new Map<string, number>();
    return ordered.map((b) => {
      if (b.type !== 'heading' && b.type !== 'timeline' && b.type !== 'keyTerms' && b.type !== 'figures') return null;
      const label =
        b.type === 'heading'
          ? b.text
          : (b.title ?? (b.type === 'timeline' ? 'Linha do tempo' : b.type === 'figures' ? 'Atores' : 'Conceitos-chave'));
      const base = slugify(label) || 'secao';
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      return n === 0 ? base : `${base}-${n + 1}`;
    });
  })();

  $: totalSteps = etapas.filter((n) => n !== null).length;

  // flip-cards keyTerms: estado por bloco+termo
  let flippedTerms: Record<string, boolean> = {};

  // modo teste keyTerms: esconde respostas + conta revelados por bloco
  let quizMode: Record<number, boolean> = {};
  $: revealedByBlock = Object.fromEntries(
    ordered.map((b, i) => [
      i,
      b.type === 'keyTerms' ? b.items.filter((_, ki) => flippedTerms[`${i}-${ki}`] ?? false).length : 0
    ])
  );

  function toggleQuizMode(i: number, n: number): void {
    const on = !(quizMode[i] ?? false);
    quizMode[i] = on;
    if (on) for (let k = 0; k < n; k++) flippedTerms[`${i}-${k}`] = false;
  }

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
</script>

<div class="text-[16px] leading-relaxed">
  {#each ordered as b, i}
    {@const etapa = etapas[i]}
    {#if b.type === 'lede'}
      <p class="dropcap text-xl leading-relaxed text-stone-800 dark:text-stone-200 font-medium">{@html rt(b.text)}</p>
      {#if totalSteps > 0}
        <p class="mono mt-3 text-[11px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">
          {etapaWord}s · {totalSteps} {locale === 'pt' ? 'passos' : 'steps'} · {locale === 'pt' ? 'leia em ordem' : 'read in order'}
        </p>
      {/if}
    {:else if b.type === 'overview'}
      <section class="mt-6 rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 shadow-sm p-5 sm:p-6">
        <h2 class="serif text-xl font-bold mb-1">{b.title ?? (locale === 'pt' ? 'Mapa do tópico' : 'Topic map')}</h2>
        <p class="text-[13px] text-stone-500 dark:text-stone-400 mb-4">{locale === 'pt' ? 'O essencial antes de começar.' : 'The essentials before you start.'}</p>
        <div class="grid gap-2 sm:grid-cols-2">
          {#each b.items as item}
            <div class="rounded-xl bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800 px-4 py-3 flex items-center gap-3">
              {#if item.kind === 'image' && item.src}
                <img src={item.src} alt={item.alt ?? item.label} loading="lazy" class="w-10 h-10 rounded-lg object-cover shrink-0" />
              {:else}
                <span class="mono text-[11px] font-bold text-stone-500 dark:text-stone-400 tabular-nums shrink-0">{item.value ?? '•'}</span>
              {/if}
              <span class="text-sm">{item.label}</span>
            </div>
          {/each}
        </div>
      </section>
    {:else if b.type === 'heading'}
      <h2 id={ids[i]} class="scroll-mt-24 mt-8 flex items-start gap-3">
        <span class="mono mt-1 shrink-0 w-9 h-9 rounded-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 grid place-items-center text-sm font-bold tabular-nums" aria-hidden="true">{etapa}</span>
        <span class="min-w-0">
          <span class="mono block text-[11px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">{etapaWord} {etapa} · {locale === 'pt' ? 'só usa o que já passou' : 'only uses what came before'}</span>
          <span class="serif block text-2xl font-bold mt-0.5">{@html rt(b.text)}
            <a href="#{ids[i]}" aria-label="link" class="ml-2 text-xs font-normal text-stone-500 dark:text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 no-underline">#</a>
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
      <figure class="my-8 mx-auto max-w-[560px] overflow-hidden rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 shadow-lg bg-white dark:bg-stone-900/40">
        <button
          type="button"
          on:click={() => openLightbox({ src: b.src, alt: b.alt, caption: plainCaption(b.caption), credit: b.credit, creditUrl: b.creditUrl })}
          aria-label="{b.alt} — {locale === 'pt' ? 'ampliar' : 'enlarge'}"
          class="block w-full cursor-zoom-in bg-stone-100 dark:bg-stone-900"
        >
          <img src={b.src} alt={b.alt} loading="lazy" class="w-full max-h-[380px] object-contain" />
        </button>
        <figcaption class="px-5 py-3 text-[13px] leading-relaxed text-stone-500 border-t border-stone-100 dark:border-white/5">
          {@html rt(b.caption)}
          {#if b.credit}
            <span class="opacity-80">
              · {@html b.creditUrl ? `<a href="${b.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${b.credit}</a>` : b.credit}
            </span>
          {/if}
        </figcaption>
      </figure>
    {:else if b.type === 'video'}
      <figure class="mt-8 clear-both rounded-2xl border border-stone-200 dark:border-stone-800 p-4 sm:p-5">
        <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-1">{locale === 'pt' ? 'Assista para fixar' : 'Watch to lock it in'}</p>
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
        <figcaption class="pt-1.5 text-[13px] text-stone-500">
          🎬 <a class="underline underline-offset-2" href="https://www.youtube.com/watch?v={b.youtubeId}" target="_blank" rel="noreferrer">{b.title}</a>
        </figcaption>
      </figure>
    {:else if b.type === 'callout'}
      <aside class="mt-6 clear-both rounded-2xl border border-stone-300 dark:border-stone-700 bg-stone-100/70 dark:bg-white/[0.03] px-5 py-4">
        {#if b.title}<p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-1">{b.title}</p>{/if}
        <p class="text-[15px] text-stone-700 dark:text-stone-300">{@html rt(b.text)}</p>
      </aside>
    {:else if b.type === 'code'}
      <pre class="mono mt-4 rounded-2xl bg-stone-900 text-stone-100 dark:bg-black dark:border dark:border-stone-800 px-5 py-4 text-[13px] leading-relaxed overflow-x-auto tabular-nums clear-both">{b.code}</pre>
    {:else if b.type === 'timeline'}
      <section id={ids[i]} class="mt-8 clear-both scroll-mt-24 rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 shadow-sm p-5 sm:p-6">
        <h2 class="serif text-xl font-bold">{@html rt(b.title ?? (locale === 'pt' ? 'Linha do tempo' : 'Timeline'))}</h2>
        <p class="text-[13px] text-stone-500 mt-1 mb-4">{locale === 'pt' ? 'Por que esta história importa: cada data explica uma decisão que você vai repetir no teclado.' : 'Why this history matters: each date explains a decision you will repeat at the keyboard.'}</p>
        <ol class="relative ml-2 border-l border-stone-300 dark:border-stone-700 space-y-5">
          {#each b.items as item}
            <li class="pl-5 relative">
              <span class="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-stone-900 dark:bg-stone-100"></span>
              <p class="mono text-[11px] uppercase tracking-[0.15em] text-stone-500">{item.year}</p>
              <p class="font-semibold text-[15px] mt-0.5">{@html rt(item.title)}</p>
              <p class="text-sm text-stone-600 dark:text-stone-400 mt-0.5">{@html rt(item.text)}</p>
            </li>
          {/each}
        </ol>
      </section>
    {:else if b.type === 'keyTerms'}
      <section id={ids[i]} class="mt-8 clear-both scroll-mt-24 rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 shadow-sm p-5 sm:p-6">
        <h2 class="serif text-xl font-bold mb-1">{@html rt(b.title ?? (locale === 'pt' ? 'Conceitos-chave' : 'Key concepts'))}</h2>
        <p class="text-[13px] text-stone-500 mb-4">
          {quizMode[i]
            ? locale === 'pt'
              ? 'Modo teste: vire cada carta e confira — sem olhar a resposta antes.'
              : 'Quiz mode: flip each card and check yourself — no peeking.'
            : locale === 'pt'
              ? 'Se você explicar estes termos com suas palavras, pode avançar.'
              : 'If you can explain these terms in your own words, you may move on.'}
        </p>
        <div class="flex items-center gap-2 mb-4">
          <button
            type="button"
            on:click={() => toggleQuizMode(i, b.items.length)}
            aria-pressed={quizMode[i] ?? false}
            class="mono text-[11px] uppercase tracking-[0.15em] rounded-full border border-stone-300 dark:border-stone-700 px-3 py-1.5 hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors"
          >{quizMode[i] ? (locale === 'pt' ? 'Sair do teste' : 'Exit quiz') : (locale === 'pt' ? 'Testar-me' : 'Quiz me')}</button>
          {#if quizMode[i]}
            <span class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400" aria-live="polite">{revealedByBlock[i] ?? 0}/{b.items.length}</span>
          {/if}
        </div>
        <dl class="grid gap-3 sm:grid-cols-2">
          {#each b.items as item, ki}
            {@const fkey = `${i}-${ki}`}
            {@const flipped = flippedTerms[fkey] ?? false}
            <button
              type="button"
              on:click={() => (flippedTerms[fkey] = !flipped)}
              aria-pressed={flipped}
              aria-label={item.term}
              class="flip rounded-xl bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800 px-4 py-3 text-left hover:border-stone-400 dark:hover:border-stone-600 transition-colors min-h-[88px]"
            >
              <span class="flip-inner block">
                <span class="flip-face flip-front block">
                  <span class="font-bold text-sm">{@html rt(item.term)}</span>
                  <span class="mono block text-[11px] text-stone-500 dark:text-stone-400 mt-1">↻ {locale === 'pt' ? 'virar' : 'flip'}</span>
                </span>
                <span class="flip-face flip-back block text-[13px] text-stone-600 dark:text-stone-400 leading-relaxed">{@html rt(item.definition)}</span>
              </span>
            </button>
          {/each}
        </dl>
      </section>
    {:else if b.type === 'figures'}
      <section id={ids[i]} class="mt-8 clear-both scroll-mt-24 rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 shadow-sm p-5 sm:p-6">
        <h2 class="serif text-xl font-bold mb-1">{@html rt(b.title ?? (locale === 'pt' ? 'Atores' : 'People'))}</h2>
        <p class="text-[13px] text-stone-500 mb-4">{locale === 'pt' ? 'Quem abriu caminho — e o que roubar de cada um para o seu código.' : 'Who blazed the trail — and what to steal from each for your code.'}</p>
        <div class="grid gap-3 sm:grid-cols-2">
          {#each b.items as item}
            <div class="rounded-xl border border-stone-200 dark:border-stone-800 overflow-hidden">
              {#if item.src}
                <button
                  type="button"
                  on:click={() => openLightbox({ src: item.src ?? '', alt: item.alt ?? item.name })}
                  aria-label="{item.alt ?? item.name} — {locale === 'pt' ? 'ampliar' : 'enlarge'}"
                  class="block w-full cursor-zoom-in"
                >
                  <img src={item.src} alt={item.alt ?? item.name} loading="lazy" class="w-full aspect-[16/10] object-cover object-top bg-stone-200 dark:bg-stone-800" />
                </button>
              {/if}
              <div class="px-4 py-3">
                <p class="font-bold text-sm">{@html rt(item.name)}{#if item.years} <span class="mono font-normal text-[11px] text-stone-500 tabular-nums">· {item.years}</span>{/if}</p>
                <p class="mono text-[11px] uppercase tracking-[0.15em] text-stone-500 mt-0.5">{@html rt(item.role)}</p>
                <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed">{@html rt(item.text)}</p>
                {#if item.credit}
                  <p class="text-[11px] text-stone-500 dark:text-stone-400 mt-1.5">
                    {@html item.creditUrl ? `<a href="${item.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${item.credit}</a>` : item.credit}
                  </p>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      </section>
    {:else if b.type === 'svg'}
      <div class="mt-4 clear-both"><InlineSvg id={b.id} alt={b.alt} caption={b.caption} /></div>
    {:else if b.type === 'interactive'}
      <div class="mt-4 clear-both"><PlaygroundHost id={b.id} title={b.title} caption={b.caption} /></div>
    {/if}
  {/each}
  <div class="clear-both"></div>
</div>
