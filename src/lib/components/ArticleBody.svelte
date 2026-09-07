<script lang="ts">
  import type { ContentBlock } from '$lib/types';
  import { renderInline as rt } from '$lib/richtext';
  import { openLightbox } from '$lib/lightbox';
  import InlineSvg from './InlineSvg.svelte';
  import PlaygroundHost from './PlaygroundHost.svelte';

  export let blocks: ContentBlock[] = [];
  export let locale: 'pt' | 'en' = 'pt';

  function slugify(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/[\s_]+/g, '-')
      .slice(0, 60);
  }

  // IDs de âncora estáveis, na mesma ordem do extractToc (heading/timeline/keyTerms/figures)
  function anchorIds(bs: ContentBlock[]): (string | null)[] {
    const seen = new Map<string, number>();
    return bs.map((b) => {
      if (b.type !== 'heading' && b.type !== 'timeline' && b.type !== 'keyTerms' && b.type !== 'figures') return null;
      const label =
        b.type === 'heading'
          ? b.text
          : (b.title ?? (b.type === 'timeline' ? 'Linha do tempo' : b.type === 'figures' ? 'Atores' : 'Conceitos-chave'));
      let base = slugify(label) || 'secao';
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      return n === 0 ? base : `${base}-${n + 1}`;
    });
  }

  $: ids = anchorIds(blocks);

  // flip-cards keyTerms: estado por bloco+termo
  let flippedTerms: Record<string, boolean> = {};

  // modo teste keyTerms: esconde respostas + conta revelados por bloco
  let quizMode: Record<number, boolean> = {};
  $: revealedByBlock = Object.fromEntries(
    blocks.map((b, i) => [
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
</script>

<div class="space-y-7 text-[16px] leading-relaxed">
  {#each blocks as b, i}
    {#if b.type === 'lede'}
      <p class="text-xl leading-relaxed text-stone-800 dark:text-stone-200 font-medium">{@html rt(b.text)}</p>
    {:else if b.type === 'heading'}
      <h2 id={ids[i]} class="serif text-2xl font-bold mt-4 pt-7 border-t border-stone-200 dark:border-stone-800 scroll-mt-24 flex items-baseline gap-2">
        {@html rt(b.text)}
        <a href="#{ids[i]}" aria-label="link" class="text-xs font-normal text-stone-500 dark:text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 no-underline">#</a>
      </h2>
    {:else if b.type === 'paragraph'}
      <p class="text-stone-700 dark:text-stone-300">{@html rt(b.text)}</p>
    {:else if b.type === 'list'}
      {#if b.ordered}
        <ol class="list-decimal ml-6 space-y-1.5 text-stone-700 dark:text-stone-300">
          {#each b.items as item}<li>{@html rt(item)}</li>{/each}
        </ol>
      {:else}
        <ul class="list-disc ml-6 space-y-1.5 text-stone-700 dark:text-stone-300">
          {#each b.items as item}<li>{@html rt(item)}</li>{/each}
        </ul>
      {/if}
    {:else if b.type === 'image'}
      <figure class="rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 max-w-[560px] mx-auto">
        <button
          type="button"
          on:click={() => openLightbox({ src: b.src, alt: b.alt, caption: plainCaption(b.caption), credit: b.credit, creditUrl: b.creditUrl })}
          aria-label="{b.alt} — {locale === 'pt' ? 'ampliar' : 'enlarge'}"
          class="block w-full cursor-zoom-in bg-stone-100 dark:bg-stone-900"
        >
          <img src={b.src} alt={b.alt} loading="lazy" class="w-full max-h-[360px] object-contain" />
        </button>
        <figcaption class="px-4 py-2.5 text-[13px] text-stone-500 bg-stone-100/70 dark:bg-white/[0.03]">
          {@html rt(b.caption)}
          {#if b.credit}
            <span class="opacity-80">
              · {@html b.creditUrl ? `<a href="${b.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${b.credit}</a>` : b.credit}
            </span>
          {/if}
        </figcaption>
      </figure>
    {:else if b.type === 'video'}
      <figure>
        <div class="rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 aspect-video bg-stone-900">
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
      <aside class="rounded-2xl border border-stone-300 dark:border-stone-700 bg-stone-100/70 dark:bg-white/[0.03] px-5 py-4">
        {#if b.title}<p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-1">{b.title}</p>{/if}
        <p class="text-[15px] text-stone-700 dark:text-stone-300">{@html rt(b.text)}</p>
      </aside>
    {:else if b.type === 'code'}
      <pre class="mono rounded-2xl bg-stone-900 text-stone-100 dark:bg-black dark:border dark:border-stone-800 px-5 py-4 text-[13px] leading-relaxed overflow-x-auto tabular-nums">{b.code}</pre>
    {:else if b.type === 'timeline'}
      <section id={ids[i]} class="scroll-mt-24 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6">
        <h2 class="serif text-xl font-bold mb-4">{@html rt(b.title ?? (locale === 'pt' ? 'Linha do tempo' : 'Timeline'))}</h2>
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
      <section id={ids[i]} class="scroll-mt-24 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6">
        <h2 class="serif text-xl font-bold mb-1">{@html rt(b.title ?? (locale === 'pt' ? 'Conceitos-chave' : 'Key concepts'))}</h2>
        <p class="text-[13px] text-stone-500 mb-4">
          {quizMode[i]
            ? locale === 'pt'
              ? 'Modo teste: vire cada carta e confira — sem olhar a resposta antes.'
              : 'Quiz mode: flip each card and check yourself — no peeking.'
            : locale === 'pt'
              ? 'O vocabulário mínimo para dizer que domina o tema.'
              : 'The minimum vocabulary to claim mastery.'}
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
      <section id={ids[i]} class="scroll-mt-24 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6">
        <h2 class="serif text-xl font-bold mb-1">{@html rt(b.title ?? (locale === 'pt' ? 'Atores' : 'People'))}</h2>
        <p class="text-[13px] text-stone-500 mb-4">{locale === 'pt' ? 'Quem fez — pessoas e empresas por trás de cada salto.' : 'Who did it — people and companies behind each leap.'}</p>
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
      <InlineSvg id={b.id} alt={b.alt} caption={b.caption} />
    {:else if b.type === 'interactive'}
      <PlaygroundHost id={b.id} title={b.title} caption={b.caption} />
    {:else if b.type === 'overview'}
      <section class="rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6">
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
    {/if}
  {/each}
</div>
