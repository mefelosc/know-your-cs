<script lang="ts">
  import type { Locale } from '$lib/i18n';
  import { tt, type DictKey } from '$lib/i18n';
  import {
    youtubeThumb,
    faviconFor,
    resourceHost,
    resourceVisualKind,
    resourceInitials,
    splitBookTitle,
    videoChannel,
    videoDuration,
    type ResourceVisualKind
  } from '$lib/media';

  type ResourceKind = 'video' | 'reading' | 'book';

  interface CardResource {
    kind: ResourceKind;
    title: string;
    url?: string;
    meta?: string;
    desc?: string;
    thumb?: string;
    idx: number;
  }

  export let resources: CardResource[] = [];
  export let blockId: string = '';
  export let viewed: Record<string, true> = {};
  export let locale: Locale = 'pt';
  export let onToggle: (rid: string) => void = () => {};

  const KIND_META: Record<ResourceKind, { icon: string; pt: string; en: string; hintPt: string; hintEn: string }> = {
    video: { icon: '📹', pt: 'Vídeos', en: 'Videos', hintPt: 'Assista com atenção: cai na prova.', hintEn: 'Watch closely: it is on the exam.' },
    reading: { icon: '🌐', pt: 'Websites', en: 'Websites', hintPt: 'Leitura guiada, no seu ritmo.', hintEn: 'Guided reading, at your pace.' },
    book: { icon: '📖', pt: 'Livros', en: 'Books', hintPt: 'Aprofundamento de referência.', hintEn: 'Reference deep dive.' }
  };

  /** Selo do tipo visual detectado pelo domínio (media.ts) — chave i18n por código. */
  const VISUAL_LABEL: Record<ResourceVisualKind, DictKey> = {
    video: 'res_video',
    docs: 'res_docs',
    encyclopedia: 'res_encyclopedia',
    paper: 'res_paper',
    article: 'res_article',
    site: 'res_site',
    book: 'res_book_ref'
  };

  const VISUAL_ICON: Record<ResourceVisualKind, string> = {
    video: '▶',
    docs: '§',
    encyclopedia: '◈',
    paper: '❦',
    article: '¶',
    site: '🌐',
    book: '📖'
  };

  function rid(idx: number): string {
    return `${blockId}#${idx}`;
  }

  // favicons que falham voltam para o monograma emoldurado
  let favErr: Record<string, boolean> = {};

  // Só os tipos que têm item viram coluna (bloco sem livro = 2 colunas, sem buraco).
  $: groups = (['video', 'reading', 'book'] as ResourceKind[])
    .map((kind) => ({ kind, items: resources.filter((r) => r.kind === kind) }))
    .filter((g) => g.items.length > 0);

  /** Maior grupo = número de linhas da matriz (as colunas andam juntas, linha a linha). */
  $: linhas = groups.reduce((m, g) => Math.max(m, g.items.length), 0);
</script>

{#snippet card(r: CardResource)}
  {@const id = rid(r.idx)}
  {@const isSeen = !!viewed[id]}
  {@const visual = r.thumb ?? (r.url ? youtubeThumb(r.url) : null)}
  {@const label =
    isSeen ? (locale === 'pt' ? 'Desmarcar' : 'Unmark') : (locale === 'pt' ? 'Marcar como visto' : 'Mark as seen')}
  {@const host = resourceHost(r.url)}
  {@const visualKind = resourceVisualKind(r.kind, r.url, r.title)}
  {@const book = r.kind === 'book' ? splitBookTitle(r.title) : null}
  {@const channel = r.kind === 'video' ? videoChannel(r.meta) : ''}
  {@const duration = r.kind === 'video' ? videoDuration(r.meta) : null}
  {@const favicon = r.url && !visual ? faviconFor(r.url) : null}
  <article
    class="group h-full flex flex-col overflow-hidden rounded-2xl ring-1 transition-all hover:shadow-md {isSeen
      ? 'ring-stone-300 dark:ring-stone-700 bg-stone-100/60 dark:bg-white/[0.03]'
      : 'ring-stone-900/10 dark:ring-white/10 bg-[#faf6ee] dark:bg-transparent glass shadow-sm'}"
  >
    <div
      class="relative aspect-video overflow-hidden {visual
        ? 'bg-stone-900'
        : r.kind === 'book'
          ? 'bg-[#f1e7d0] dark:bg-stone-900'
          : r.kind === 'reading'
            ? 'bg-stone-100/80 dark:bg-stone-900/70 capa-tip'
            : 'bg-stone-900 capa-tip'}"
    >
      {#if r.kind === 'book' && !visual}
        <!-- Capa tipográfica editorial: lombada âmbar, título serifado, autor — edição de livraria, não 2 letras vazias. -->
        <div class="absolute inset-0 flex {isSeen ? 'opacity-60' : ''}">
          <span class="w-2.5 sm:w-3 shrink-0 bg-amber-500/80 dark:bg-amber-400/70" aria-hidden="true"></span>
          <span class="w-px shrink-0 bg-stone-900/15 dark:bg-white/10" aria-hidden="true"></span>
          <div class="relative min-w-0 flex-1 flex flex-col px-4 py-3 pr-12 sm:px-5">
            <p class="mono text-[10px] uppercase tracking-[0.16em] text-amber-700 dark:text-amber-200">
              📖 {tt(locale, 'res_book_ref')}
            </p>
            <p class="serif mt-1 font-bold text-[16px] sm:text-[17px] leading-[1.15] line-clamp-3">
              {book?.bookTitle ?? r.title}
            </p>
            {#if book?.author}
              <p class="mt-1 text-[11px] uppercase tracking-[0.14em] text-stone-600 dark:text-stone-300 line-clamp-1">
                {book.author}
              </p>
            {/if}
            <span class="mt-auto h-px w-10 bg-amber-500/70" aria-hidden="true"></span>
            <span
              class="serif pointer-events-none absolute -bottom-2 right-3 text-[52px] font-bold leading-none text-stone-900/[0.07] dark:text-stone-100/[0.07]"
              aria-hidden="true">{resourceInitials(book?.bookTitle ?? r.title)}</span
            >
          </div>
        </div>
        {#if r.url}
          <a href={r.url} target="_blank" rel="noreferrer" aria-label={r.title} class="absolute inset-0 block"></a>
        {/if}
      {:else if r.kind === 'reading' && !visual}
        <!-- Leitura: cabeçalho editorial de site/artigo — faixa âmbar fina, pílula com favicon
             nítido em 16×16 + host em mono, título serifado e marca d'água de inicial. Nunca
             amplia favicon 16px numa caixa grande (borrão); sem favicon, monograma na pílula. -->
        <div class="absolute inset-0 flex flex-col {isSeen ? 'opacity-60' : ''}">
          <span class="h-1.5 shrink-0 bg-amber-500/70 dark:bg-amber-400/60" aria-hidden="true"></span>
          <div class="relative flex min-h-0 flex-1 flex-col px-4 py-3 pr-12">
            <p class="flex min-w-0 items-center gap-1.5">
              <span class="mono inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full bg-white/70 px-2 py-0.5 ring-1 ring-stone-900/10 dark:bg-stone-800/80 dark:ring-white/15">
                {#if favicon && !favErr[id]}
                  <img
                    src={favicon}
                    alt=""
                    loading="lazy"
                    class="h-4 w-4 shrink-0 object-contain"
                    width="16"
                    height="16"
                    on:error={() => (favErr[id] = true)}
                  />
                {:else}
                  <span class="serif shrink-0 text-[11px] font-bold leading-none text-stone-700 dark:text-stone-200" aria-hidden="true">{resourceInitials(r.title)}</span>
                {/if}
                {#if host}
                  <span class="truncate text-[10px] uppercase tracking-[0.16em] text-stone-600 dark:text-stone-300">{host}</span>
                {/if}
              </span>
              <span class="shrink-0 text-[12px] text-stone-500 opacity-0 transition-opacity group-hover:opacity-100 dark:text-stone-400" aria-hidden="true">↗</span>
            </p>
            <p class="serif mt-1.5 font-bold text-[16px] sm:text-[17px] leading-[1.15] line-clamp-3">
              {r.title}
            </p>
            <span
              class="serif pointer-events-none absolute -bottom-2 right-3 text-[52px] font-bold leading-none text-stone-900/[0.07] dark:text-stone-100/[0.07]"
              aria-hidden="true">{resourceInitials(r.title)}</span
            >
          </div>
        </div>
        {#if r.url}
          <a href={r.url} target="_blank" rel="noreferrer" aria-label={r.title} class="absolute inset-0 block"></a>
        {/if}
      {:else if visual}
        {#if r.url}
          <a href={r.url} target="_blank" rel="noreferrer" aria-label={r.title} class="absolute inset-0 block">
            <img src={visual} alt="" loading="lazy" class="h-full w-full object-cover {isSeen ? 'opacity-60' : ''}" />
          </a>
        {:else}
          <img src={visual} alt="" loading="lazy" class="h-full w-full object-cover {isSeen ? 'opacity-60' : ''}" />
        {/if}
      {:else}
        <span class="absolute inset-0 grid place-items-center mono text-[26px] font-bold tracking-tight {isSeen ? 'opacity-30' : 'opacity-50'}">
          {resourceInitials(r.title)}
        </span>
      {/if}

      {#if r.kind === 'video'}
        <!-- Play discreto no canto + canal/duração em chips que não tampam a thumbnail. -->
        <span class="pointer-events-none absolute inset-x-2 bottom-2 flex items-end justify-between gap-2">
          <span class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-black/55 text-[11px] text-white backdrop-blur-sm">▶</span>
          <span class="flex min-w-0 items-center gap-1">
            {#if channel}
              <span class="mono max-w-[10rem] truncate rounded-full bg-black/55 px-2 py-1 text-[10px] uppercase tracking-[0.1em] text-white/95 backdrop-blur-sm">{channel}</span>
            {/if}
            {#if duration}
              <span class="mono shrink-0 rounded-full bg-black/55 px-2 py-1 text-[10px] tabular-nums text-white/95 backdrop-blur-sm">{duration}</span>
            {/if}
          </span>
        </span>
      {/if}

      <button
        on:click={() => onToggle(id)}
        aria-pressed={isSeen}
        title={label}
        aria-label={label}
        class="mono absolute top-1.5 right-1.5 z-10 w-11 h-11 sm:w-8 sm:h-8 rounded-lg border flex items-center justify-center text-sm transition-colors {isSeen
          ? 'bg-stone-50 text-stone-950 border-stone-50'
          : 'bg-black/65 text-white/95 border-white/75 hover:border-white hover:bg-black/80'}"
      >✓</button>
    </div>

    <div class="p-3 flex-1 flex flex-col min-w-0">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="mono inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-700 ring-1 ring-amber-500/40 dark:text-amber-200">
          {VISUAL_ICON[visualKind]} {tt(locale, VISUAL_LABEL[visualKind])}
        </span>
        {#if host && r.kind === 'reading'}
          <span class="mono max-w-[11rem] truncate rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-stone-600 ring-1 ring-stone-300 dark:text-stone-400 dark:ring-stone-700" title="{tt(locale, 'res_source')}: {host}">
            {host}
          </span>
        {/if}
      </div>

      {#if r.kind === 'book' && book}
        <!-- Capa já mostra título + autor; o corpo abre com o capítulo (`meta`), sem repetir o autor. -->
        <p class="mt-2 text-[13.5px] font-semibold leading-snug line-clamp-2 {isSeen ? 'text-stone-600 dark:text-stone-400' : ''}">{r.meta ?? book.bookTitle}</p>
      {:else if r.url}
        <a
          href={r.url}
          target="_blank"
          rel="noreferrer"
          title={r.desc}
          class="mt-2 text-[13.5px] font-semibold leading-snug line-clamp-2 hover:underline underline-offset-4 {isSeen ? 'text-stone-600 dark:text-stone-400' : ''}"
        >{r.title} <span class="text-stone-500 dark:text-stone-400 font-normal">↗</span></a>
      {:else}
        <p title={r.desc} class="mt-2 text-[13.5px] font-semibold leading-snug line-clamp-2 {isSeen ? 'text-stone-600 dark:text-stone-400' : ''}">{r.title}</p>
      {/if}

      {#if r.desc}
        <p class="text-[11.5px] text-stone-600 dark:text-stone-400 mt-1.5 leading-snug line-clamp-2">{r.desc}</p>
      {/if}
      {#if r.meta && r.kind !== 'book'}
        <p class="mono text-[10px] uppercase tracking-[0.12em] text-stone-600 dark:text-stone-400 mt-auto pt-2 leading-snug">{r.meta}</p>
      {/if}
    </div>
  </article>
{/snippet}

<!-- Mobile/tablet: uma coluna no celular, duas seções a partir de 640px.
     Cada tipo ganha sua própria seção para o agrupamento não virar três colunas
     de 92px (o bug do 390). -->
{#if groups.length}
  <div class="grid gap-5 lg:hidden min-w-0">
    {#each groups as g}
      {@const meta = KIND_META[g.kind]}
      {@const seenCount = g.items.filter((r) => viewed[rid(r.idx)]).length}
      <section class="min-w-0">
        <div class="flex items-baseline gap-2 mb-1">
          <h3 class="font-bold text-[15px]"><span class="mr-1.5">{meta.icon}</span>{locale === 'pt' ? meta.pt : meta.en}</h3>
          <span class="mono text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">{seenCount}/{g.items.length}</span>
        </div>
        <p class="text-[13px] text-stone-600 dark:text-stone-400">{locale === 'pt' ? meta.hintPt : meta.hintEn}</p>
        <div class="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {#each g.items as r}{@render card(r)}{/each}
        </div>
      </section>
    {/each}
  </div>

  <!-- Desktop: matriz de colunas por tipo, itens alinhados linha a linha. -->
  <div class="hidden lg:grid gap-x-5 gap-y-3" style="grid-template-columns: repeat({groups.length}, minmax(0, 1fr))">
    {#each groups as g}
      {@const meta = KIND_META[g.kind]}
      {@const seenCount = g.items.filter((r) => viewed[rid(r.idx)]).length}
      <section class="min-w-0">
        <div class="flex items-baseline gap-2 mb-1">
          <h3 class="font-bold text-[15px]"><span class="mr-1.5">{meta.icon}</span>{locale === 'pt' ? meta.pt : meta.en}</h3>
          <span class="mono text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">{seenCount}/{g.items.length}</span>
        </div>
        <p class="text-[13px] text-stone-600 dark:text-stone-400">{locale === 'pt' ? meta.hintPt : meta.hintEn}</p>
      </section>
    {/each}
    {#each Array.from({ length: linhas }) as _, i}
      {#each groups as g}
        {#if g.items[i]}
          {@render card(g.items[i])}
        {:else}
          <div aria-hidden="true"></div>
        {/if}
      {/each}
    {/each}
  </div>
{/if}
