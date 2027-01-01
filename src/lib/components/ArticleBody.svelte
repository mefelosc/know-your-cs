<script lang="ts">
  import type { ContentBlock } from '$lib/types';
  import { renderInline as rt } from '$lib/richtext';
  import { openLightbox } from '$lib/lightbox';
  import { orderForLearning, stepNumbersOrdered, focusOfBlock, anchorIds, splitTryBefore } from '$lib/article';
  import type { MarginaliaNote } from '$lib/marginalia';
  import { marginaliaKindLabel } from '$lib/marginalia';
  import { tt } from '$lib/i18n';
  import InlineSvg from './InlineSvg.svelte';
  import PlaygroundHost from './PlaygroundHost.svelte';
  import CodeBlock from './CodeBlock.svelte';

  export let blocks: ContentBlock[] = [];
  export let locale: 'pt' | 'en' = 'pt';
  /** O lede sobe para a capa do bloco (page.svelte); aqui só a linha "N passos". */
  export let hideLede = false;
  /** O mapa inicial (`overview`) sobe para a abertura (page.svelte) para não duplicar. */
  export let hideOverview = false;
  /** No modo Essencial, deepDive é movido para a gaveta única "Aprofundar mais". */
  export let hideDeepDive = false;
  /** Notas da Margem Viva (exibidas via ícone visível de dica no heading da etapa). */
  export let marginaliaNotes: MarginaliaNote[] = [];
  /** Modo foco: seção 1-based a exibir (Etapas + extras separados); `null` mostra tudo. */
  export let focusStep: number | null = null;

  let openMarginTips: Record<number, boolean> = {};
  let lastMarginaliaRef: MarginaliaNote[] = marginaliaNotes;
  $: if (marginaliaNotes !== lastMarginaliaRef) {
    lastMarginaliaRef = marginaliaNotes;
    openMarginTips = {};
  }
  function toggleMarginTip(stepNum: number) {
    openMarginTips = { ...openMarginTips, [stepNum]: !openMarginTips[stepNum] };
  }
  $: notesByStep = (() => {
    const map: Record<number, MarginaliaNote[]> = {};
    for (const note of marginaliaNotes) {
      const k = note.stepIndex;
      if (!map[k]) map[k] = [];
      map[k].push(note);
    }
    return map;
  })();

  // Ordem canônica wiki-v2 (derivada direta da prop — reativa sem esconder estado).
  $: ordered = orderForLearning(blocks);
  $: etapas = stepNumbersOrdered(ordered);

  // Âncoras: vêm do mesmo helper que monta o índice (article.ts), então
  // corpo e índice nunca divergem — inclui vídeo e callout.
  $: ids = anchorIds(ordered, locale);
  $: focusOf = focusStep !== null ? focusOfBlock(ordered, locale) : [];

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

  /** Diagramas transparentes (SVG/PNG de gráfico) precisam de placa clara no dark mode
   *  para que eixos e rótulos em tinta preta não fiquem invisíveis sobre pedra escura. */
  function isLightDiagram(src: string): boolean {
    return /\.svg(?:\.png)?(?:[?#]|$)/i.test(src) || /diagram|graph|chart|plot|curve|complexity|tree|fsm|automaton|circuit|schematic/i.test(src);
  }

  // Fachada leve click-to-play para vídeos YouTube (evita carregar iframe pesado e caixa preta vazia).
  let loadedVideos: Record<string, boolean> = {};
  function playVideo(ytId: string) {
    loadedVideos = { ...loadedVideos, [ytId]: true };
  }
</script>

<div class="kyc-reader text-[1.0625rem] leading-[1.78] text-stone-700 dark:text-stone-300">
  {#each ordered as b, i}
    {@const etapa = etapas[i]}
    {#if focusStep !== null && focusOf[i] !== focusStep}
      <!-- fora do foco -->
    {:else if b.type === 'lede'}
      {#if !hideLede}
        <p class="text-xl leading-relaxed text-stone-800 dark:text-stone-200 font-medium">{@html rt(b.text)}</p>
      {/if}
      {#if !hideLede && totalSteps > 0}
        <p class="mono mt-3 text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 tabular-nums">
          {etapaWord}s · {totalSteps} {locale === 'pt' ? 'passos' : 'steps'} · {locale === 'pt' ? 'leia em ordem' : 'read in order'}
        </p>
      {/if}
    {:else if b.type === 'overview'}
      {#if !hideOverview && b.items.length}
        <section class="my-6 rounded-2xl border border-stone-200 bg-[#faf6ee]/80 p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900/40">
          <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
            {b.title ?? (locale === 'pt' ? 'Neste bloco' : 'In this block')}
          </p>
          <ol class="mt-3 grid gap-2 sm:grid-cols-2">
            {#each b.items as item, oi}
              <li class="flex items-baseline gap-2.5 text-[0.84375rem] leading-snug text-stone-700 dark:text-stone-300">
                <span class="mono shrink-0 text-[0.6875rem] font-bold tabular-nums text-amber-700 dark:text-amber-200">
                  {item.value ?? String(oi + 1).padStart(2, '0')}
                </span>
                <span>{@html rt(item.label)}</span>
              </li>
            {/each}
          </ol>
        </section>
      {/if}
    {:else if b.type === 'heading'}
      {@const stepTips = etapa !== null ? (notesByStep[etapa] ?? []) : []}
      <h2 id={ids[i]} class="scroll-mt-36 mt-16 border-t border-stone-200 pt-9 first:mt-10 first:border-t-0 first:pt-0 dark:border-stone-800 flex items-start gap-4">
        <span class="serif shrink-0 text-[2.35rem] leading-none font-bold tabular-nums text-amber-700 dark:text-amber-200" aria-hidden="true">{etapa}</span>
        <span class="min-w-0 flex-1">
          <span class="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span class="mono text-[0.65625rem] uppercase tracking-[0.24em] text-stone-500 dark:text-stone-400 tabular-nums">{etapaWord} {etapa}</span>
            {#if etapa !== null && stepTips.length}
              {@const stepNum = etapa}
              <button
                type="button"
                on:click={() => toggleMarginTip(stepNum)}
                aria-expanded={!!openMarginTips[stepNum]}
                title={tt(locale, 'margin_tip_disclaimer')}
                class="mono inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] transition-colors {openMarginTips[stepNum]
                  ? 'border-amber-600 bg-amber-500/20 text-amber-900 dark:text-amber-100'
                  : 'border-amber-500/50 bg-amber-500/[0.06] text-amber-800 hover:bg-amber-500/15 dark:text-amber-200'}"
              >
                <span aria-hidden="true">✎</span>
                <span>{tt(locale, 'margin_tip_label')} · {stepTips.map((n) => n.marker).join(', ')}</span>
              </button>
            {/if}
          </span>
          <span class="serif block text-[1.75rem] sm:text-[2rem] leading-[1.15] font-bold mt-1">{@html rt(semPrefixo(b.text))}
            <a href="#{ids[i]}" aria-label={locale === 'pt' ? 'Link para esta seção' : 'Link to this section'} class="ml-2 align-middle text-xs font-normal text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 no-underline">#</a>
          </span>
        </span>
      </h2>
      {#if etapa !== null && stepTips.length && openMarginTips[etapa]}
        <aside
          aria-label={tt(locale, 'margin_tip_label')}
          class="mt-4 space-y-2.5 rounded-2xl border border-amber-500/40 border-l-4 border-l-amber-600 bg-amber-500/[0.06] px-4 py-3.5 text-[0.875rem] leading-relaxed dark:border-amber-400/30 dark:border-l-amber-400 dark:bg-amber-500/[0.07]"
        >
          {#each stepTips as note (note.marker)}
            <div>
              <p class="mono flex flex-wrap items-center gap-2 text-[0.65625rem] uppercase tracking-[0.14em] text-amber-800 dark:text-amber-200">
                <span class="font-bold">{note.marker}</span>
                <span>· {marginaliaKindLabel(note.kind, locale)}</span>
              </p>
              <p class="mt-0.5 font-semibold text-stone-900 dark:text-stone-100">{note.title}</p>
              <p class="mt-0.5 text-stone-700 dark:text-stone-300">{note.body}</p>
            </div>
          {/each}
          <p class="pt-1 text-[0.71875rem] italic text-stone-500 dark:text-stone-400">{tt(locale, 'margin_tip_disclaimer')}</p>
        </aside>
      {/if}
    {:else if b.type === 'paragraph'}
      {@const tryPrompt = splitTryBefore(b.text)}
      {#if tryPrompt}
        <aside
          aria-label={tryPrompt.label}
          class="my-5 rounded-r-xl border-l-2 border-stone-400 bg-stone-100/70 px-4 py-3 text-[0.96875rem] leading-[1.7] text-stone-800 dark:border-stone-500 dark:bg-stone-900/60 dark:text-stone-200"
        >
          <p class="mono mb-1 text-[0.65625rem] font-bold uppercase tracking-[0.18em] text-stone-600 dark:text-stone-400">
            {tryPrompt.label}
          </p>
          <p class="text-pretty">{@html rt(tryPrompt.body)}</p>
        </aside>
      {:else}
        <p class="mt-4 text-pretty">{@html rt(b.text)}</p>
      {/if}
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
      <!-- Figura em destaque: inteira, centralizada, com placa clara para diagramas transparentes no dark mode -->
      {@const lightPlate = isLightDiagram(b.src)}
      <figure class="my-8 mx-auto max-w-[35rem] overflow-hidden rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 shadow-lg bg-stone-100 dark:bg-stone-900/40">
        <button
          type="button"
          on:click={() => openLightbox({ src: b.src, alt: b.alt, caption: plainCaption(b.caption), credit: b.credit, creditUrl: b.creditUrl, lightPlate })}
          aria-label="{b.alt}, {locale === 'pt' ? 'ampliar' : 'enlarge'}"
          class="block w-full cursor-zoom-in {lightPlate ? 'bg-[#faf6ee] p-3' : 'bg-stone-100 dark:bg-stone-900'}"
        >
          <img src={b.src} alt={b.alt} loading="lazy" class="w-full max-h-[23.75rem] object-contain" />
        </button>
        <figcaption class="px-5 py-3 text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400 border-t border-stone-100 dark:border-white/5">
          {@html rt(b.caption)}
          {#if b.credit}
            <span class="opacity-80">
              ·
              {#if b.creditUrl && /^https:\/\//.test(b.creditUrl)}
                <a href={b.creditUrl} target="_blank" rel="noreferrer" class="underline underline-offset-2">{b.credit}</a>
              {:else}
                {b.credit}
              {/if}
            </span>
          {/if}
        </figcaption>
      </figure>
    {:else if b.type === 'video'}
      <figure id={ids[i]} class="mt-8 clear-both scroll-mt-28 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 sm:p-5">
        <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 mb-1.5">{locale === 'pt' ? 'Assista para fixar' : 'Watch to lock it in'}</p>
        <div class="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 aspect-video bg-stone-900 relative">
          {#if loadedVideos[b.youtubeId]}
            <iframe
              class="w-full h-full"
              src="https://www.youtube-nocookie.com/embed/{b.youtubeId}?autoplay=1"
              title={b.title}
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
              allowfullscreen
            ></iframe>
          {:else}
            <button
              type="button"
              on:click={() => playVideo(b.youtubeId)}
              aria-label="{locale === 'pt' ? 'Reproduzir vídeo' : 'Play video'}: {b.title}"
              class="group relative block w-full h-full text-left cursor-pointer"
            >
              <img
                src="https://i.ytimg.com/vi/{b.youtubeId}/hqdefault.jpg"
                alt={b.title}
                loading="lazy"
                class="w-full h-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
              />
              <span class="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent" aria-hidden="true"></span>
              <span class="absolute inset-0 grid place-items-center" aria-hidden="true">
                <span class="grid h-14 w-14 place-items-center rounded-full bg-stone-950/85 text-stone-50 ring-1 ring-white/25 shadow-xl transition-transform group-hover:scale-105">
                  <svg viewBox="0 0 24 24" class="h-6 w-6 translate-x-0.5 fill-current"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </span>
              <span class="mono absolute bottom-3 left-3 right-3 truncate text-[0.6875rem] text-stone-100/95">
                {b.title}
              </span>
            </button>
          {/if}
        </div>
        <figcaption class="pt-2 text-[0.8125rem] text-stone-600 dark:text-stone-400">
          🎬 <a class="underline underline-offset-2" href="https://www.youtube.com/watch?v={b.youtubeId}" target="_blank" rel="noreferrer">{b.title}</a>
        </figcaption>
      </figure>
    {:else if b.type === 'callout'}
      <aside id={ids[i]} class="mt-6 clear-both scroll-mt-28 rounded-2xl border border-stone-300 border-l-4 border-l-amber-500/60 dark:border-stone-700 bg-amber-500/[0.06] dark:bg-white/[0.03] px-5 py-4">
        {#if b.title}<p class="mono text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200 mb-1.5">{b.title}</p>{/if}
        <p class="text-[0.9375rem] text-stone-700 dark:text-stone-300">{@html rt(b.text)}</p>
      </aside>
    {:else if b.type === 'code'}
      <div class="mt-4 clear-both"><CodeBlock code={b.code} language={b.language} {locale} /></div>
    {:else if b.type === 'timeline'}
      <section id={ids[i]} class="mt-12 clear-both scroll-mt-36 border-y border-stone-200 py-8 dark:border-stone-800">
        <h2 class="serif text-2xl font-bold">{@html rt(b.title ?? (locale === 'pt' ? 'Linha do tempo' : 'Timeline'))}</h2>
        <p class="text-[0.8125rem] text-stone-600 dark:text-stone-400 mt-1 mb-5">{locale === 'pt' ? 'Por que esta história importa: cada data explica uma decisão que você vai repetir no teclado.' : 'Why this history matters: each date explains a decision you will repeat at the keyboard.'}</p>
        <ol class="relative ml-2 border-l border-stone-300 dark:border-stone-700 space-y-6">
          {#each b.items as item}
            <li class="relative pl-5">
              <span class="absolute -left-[6px] top-1 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-amber-500/15 dark:bg-amber-400"></span>
              <p class="mono text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-200 tabular-nums">{item.year}</p>
              <p class="font-semibold text-[0.9375rem] mt-1 leading-snug">{@html rt(item.title)}</p>
              <p class="text-sm text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">{@html rt(item.text)}</p>
            </li>
          {/each}
        </ol>
      </section>
    {:else if b.type === 'figures'}
      <section id={ids[i]} class="mt-8 clear-both scroll-mt-28 rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6">
        <h2 class="serif text-xl font-bold mb-1">{@html rt(b.title ?? (locale === 'pt' ? 'Atores' : 'People'))}</h2>
        <p class="text-[0.8125rem] text-stone-600 dark:text-stone-400 mb-4">{locale === 'pt' ? 'Quem abriu caminho, e o que levar de cada um para o seu código.' : 'Who blazed the trail, and what to take from each for your code.'}</p>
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
                <p class="font-bold text-sm leading-snug">{@html rt(item.name)}{#if item.years} <span class="mono font-normal text-[0.6875rem] text-stone-600 dark:text-stone-400 tabular-nums">· {item.years}</span>{/if}</p>
                <p class="mono text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-200 mt-1">{@html rt(item.role)}</p>
                <p class="text-[0.8125rem] text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed">{@html rt(item.text)}</p>
                {#if item.credit}
                  <p class="text-[0.6875rem] text-stone-600 dark:text-stone-400 mt-1.5">
                    {#if item.creditUrl && /^https:\/\//.test(item.creditUrl)}
                      <a href={item.creditUrl} target="_blank" rel="noreferrer" class="underline underline-offset-2">{item.credit}</a>
                    {:else}
                      {item.credit}
                    {/if}
                  </p>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      </section>
    {:else if b.type === 'keyTerms'}
      <section class="mt-12 clear-both scroll-mt-24 border-t border-stone-200 pt-8 dark:border-stone-800">
        <h2 class="serif text-2xl font-bold mb-1">{@html rt(b.title ?? (locale === 'pt' ? 'Conceitos-chave' : 'Key concepts'))}</h2>
        <p class="text-[0.8125rem] text-stone-600 dark:text-stone-400 mb-4">{locale === 'pt' ? 'Vocabulário para recuperar sem voltar ao texto.' : 'Vocabulary to retrieve without returning to the text.'}</p>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {#each b.items as item}
            <div class="min-w-0 border-l-2 border-l-amber-500/60 pl-4 py-1.5">
              <p class="mono text-xs font-bold uppercase tracking-[0.12em] text-stone-700 dark:text-stone-200">{@html rt(item.term)}</p>
              <p class="mt-1.5 text-[0.875rem] leading-relaxed text-stone-600 dark:text-stone-400">{@html rt(item.text)}</p>
            </div>
          {/each}
        </div>
      </section>
    {:else if b.type === 'links'}
      <section class="mt-6 clear-both rounded-2xl border border-stone-200 dark:border-stone-800 p-4 sm:p-5">
        <h2 class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 mb-2">{@html rt(b.title ?? (locale === 'pt' ? 'Referências' : 'References'))}</h2>
        <ul class="space-y-1.5 text-[0.875rem] text-stone-700 dark:text-stone-300">
          {#each b.items as item}
            <li><a class="underline underline-offset-2 hover:text-stone-950 dark:hover:text-white" href={item.url} target="_blank" rel="noreferrer">{@html rt(item.title)}</a></li>
          {/each}
        </ul>
      </section>
    {:else if b.type === 'svg'}
      <div class="mt-4 clear-both"><InlineSvg id={b.id} alt={b.alt} caption={b.caption} {locale} /></div>
    {:else if b.type === 'interactive'}
      <div class="mt-4 clear-both"><PlaygroundHost id={b.id} title={b.title} caption={b.caption} /></div>
    {:else if b.type === 'table'}
      <figure class="my-7 clear-both">
        {#if b.title}
          <p class="mono mb-2 text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-200">
            {@html rt(b.title)}
          </p>
        {/if}
        <div class="overflow-x-auto rounded-2xl border border-stone-200 bg-white/70 dark:border-stone-800 dark:bg-stone-900/35">
          <table class="w-full border-collapse text-left text-[0.84375rem] leading-relaxed">
            <thead>
              <tr class="border-b border-stone-200 bg-[#faf6ee] dark:border-stone-800 dark:bg-stone-900/80">
                {#each b.headers as head}
                  <th scope="col" class="mono px-3.5 py-2.5 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-stone-700 dark:text-stone-200">
                    {@html rt(head)}
                  </th>
                {/each}
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200/80 dark:divide-stone-800/80">
              {#each b.rows as row}
                <tr class="hover:bg-stone-100/50 dark:hover:bg-white/[0.02] transition-colors">
                  {#each row as cell, ci}
                    <td class="px-3.5 py-2.5 align-top text-stone-700 dark:text-stone-300 {ci === 0 ? 'font-medium text-stone-900 dark:text-stone-100' : ''}">
                      {@html rt(cell)}
                    </td>
                  {/each}
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
        {#if b.caption}
          <figcaption class="mt-2 text-[0.78125rem] text-stone-600 dark:text-stone-400">
            {@html rt(b.caption)}
          </figcaption>
        {/if}
      </figure>
    {:else if b.type === 'deepDive'}
      {#if !hideDeepDive}
        <details class="my-7 clear-both rounded-2xl border border-stone-300/80 bg-[#faf6ee]/70 dark:border-stone-700 dark:bg-stone-900/40">
          <summary class="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-3.5 hover:bg-stone-100/60 dark:hover:bg-white/[0.03] transition-colors rounded-2xl">
            <span class="min-w-0 flex-1">
              <span class="mono block text-[0.65625rem] font-bold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
                {locale === 'pt' ? 'Quer ir mais fundo?' : 'Want to go deeper?'}
              </span>
              <span class="mt-0.5 block font-semibold text-[0.9375rem] leading-snug text-stone-900 dark:text-stone-100">
                {@html rt(b.title)}
              </span>
              {#if b.summary}
                <span class="mt-0.5 block text-[0.8125rem] leading-snug text-stone-600 dark:text-stone-400">
                  {@html rt(b.summary)}
                </span>
              {/if}
            </span>
            <span class="mono mt-1 shrink-0 text-xs text-stone-500 dark:text-stone-400" aria-hidden="true">▸</span>
          </summary>
          <div class="border-t border-stone-200/80 px-4 pb-4 pt-3 text-[0.9375rem] leading-[1.72] text-stone-700 dark:border-stone-800 dark:text-stone-300">
            {#each b.paragraphs as para, pi}
              <p class="{pi > 0 ? 'mt-3.5' : ''} text-pretty">{@html rt(para)}</p>
            {/each}
            {#if b.code}
              <div class="mt-4"><CodeBlock code={b.code.code} language={b.code.language} {locale} /></div>
            {/if}
          </div>
        </details>
      {/if}
    {/if}
  {/each}
  <div class="clear-both"></div>
</div>
