<script lang="ts">
  /**
   * Materiais recomendados do bloco como LISTA ORDENADA de estudo (híbrido
   * facul.dev × nosso verbete, 2026-12-11): número, checkbox de visto
   * (sincronizado ao progresso — índice global do recurso), título com
   * descrição e meta; concluído ganha riscado. Sem grade de capas: a aula
   * teórica manda, a lista é o caminho de aprofundamento.
   * (Livros saíram daqui: vivem por campo — ver field-books.json.)
   */
  import { tt, type DictKey, type Locale } from '$lib/i18n';
  import {
    youtubeThumb,
    faviconFor,
    resourceHost,
    resourceVisualKind,
    resourceInitials,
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
  export let compact = false;

  const KIND_META: Record<ResourceKind, { icon: string; pt: string; en: string; hintPt: string; hintEn: string }> = {
    video: { icon: '📹', pt: 'Vídeos', en: 'Videos', hintPt: 'Aprofundamento curado para consolidar o bloco.', hintEn: 'Curated deep dive to lock in the block.' },
    reading: { icon: '🌐', pt: 'Websites', en: 'Websites', hintPt: 'Leitura guiada, no seu ritmo.', hintEn: 'Guided reading, at your pace.' },
    book: { icon: '📖', pt: 'Livros', en: 'Books', hintPt: 'Aprofundamento de referência.', hintEn: 'Reference deep dive.' }
  };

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

  let favErr: Record<string, boolean> = {};
  let visited: Record<string, true> = {};

  function markVisited(id: string) {
    if (!visited[id]) visited = { ...visited, [id]: true };
  }

  $: groups = (['video', 'reading', 'book'] as ResourceKind[])
    .map((kind) => ({ kind, items: resources.filter((r) => r.kind === kind) }))
    .filter((g) => g.items.length > 0);
  $: seenTotal = resources.filter((r) => viewed[rid(r.idx)]).length;
  $: pct = resources.length ? Math.round((seenTotal / resources.length) * 100) : 0;
</script>

{#if resources.length}
  <div>
    {#if !compact && seenTotal > 0}
      <div class="mb-4 flex items-center gap-3">
        <div class="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
          <div class="h-full rounded-full bg-amber-500 transition-all duration-300" style="width: {pct}%"></div>
        </div>
        <p class="mono shrink-0 text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
          {seenTotal} {locale === 'pt' ? 'de' : 'of'} {resources.length} {locale === 'pt' ? 'materiais vistos' : 'materials seen'}
        </p>
      </div>
    {/if}

    {#each groups as g (g.kind)}
      {@const meta = KIND_META[g.kind]}
      {@const seenCount = g.items.filter((r) => viewed[rid(r.idx)]).length}
      <section class="{compact ? 'mt-0' : 'mt-5 first:mt-0'} min-w-0">
        {#if !compact}
          <div class="flex items-baseline gap-2">
            <h3 class="text-[0.9375rem] font-bold"><span class="mr-1.5">{meta.icon}</span>{locale === 'pt' ? meta.pt : meta.en}</h3>
            <span class="mono text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">{seenCount}/{g.items.length}</span>
          </div>
          <p class="mt-0.5 text-[0.8125rem] text-stone-600 dark:text-stone-400">{locale === 'pt' ? meta.hintPt : meta.hintEn}</p>
        {/if}
        <ol class="{compact ? 'mt-0' : 'mt-2'} divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-800 dark:border-stone-800">
          {#each g.items as r (r.idx)}
            {@const id = rid(r.idx)}
            {@const isSeen = !!viewed[id]}
            {@const visual = r.thumb ?? (r.url ? youtubeThumb(r.url) : null)}
            {@const host = resourceHost(r.url)}
            {@const visualKind = resourceVisualKind(r.kind, r.url, r.title)}
            {@const favicon = r.url && !visual ? faviconFor(r.url) : null}
            {@const checkLabel = isSeen
              ? locale === 'pt'
                ? 'Desmarcar como visto'
                : 'Unmark as seen'
              : locale === 'pt'
                ? 'Marcar como visto'
                : 'Mark as seen'}
            <li class="flex items-start gap-3 px-1 py-3">
              <input
                type="checkbox"
                checked={isSeen}
                on:change={() => onToggle(id)}
                aria-label={`${checkLabel}: ${r.title}`}
                class="mt-1 h-[18px] w-[18px] shrink-0 accent-stone-900 dark:accent-stone-100"
              />
              <span class="mono mt-0.5 w-6 shrink-0 text-[0.6875rem] tabular-nums text-stone-400 dark:text-stone-500">{r.idx + 1}.</span>
              {#if visual}
                <img
                  src={visual}
                  alt=""
                  loading="lazy"
                  class="hidden h-14 w-24 shrink-0 rounded-lg object-cover sm:block {isSeen ? 'opacity-50' : ''}"
                />
              {:else if r.kind === 'reading'}
                <span class="hidden h-10 w-10 shrink-0 place-items-center rounded-lg border border-stone-200 bg-stone-100/80 sm:grid dark:border-stone-800 dark:bg-stone-900/70" aria-hidden="true">
                  {#if favicon && !favErr[id]}
                    <img src={favicon} alt="" loading="lazy" width="16" height="16" class="h-4 w-4 object-contain" on:error={() => (favErr[id] = true)} />
                  {:else}
                    <span class="serif text-sm font-bold text-stone-500 dark:text-stone-400">{resourceInitials(r.title)}</span>
                  {/if}
                </span>
              {/if}
              <div class="min-w-0 flex-1">
                <p class="flex flex-wrap items-center gap-1.5">
                  {#if r.idx === 0}
                    <span class="mono inline-flex items-center gap-1 rounded-full bg-amber-500 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-stone-950">
                      {locale === 'pt' ? 'Comece por aqui' : 'Start here'}
                    </span>
                  {/if}
                  <span class="mono inline-flex items-center gap-1 rounded-full bg-stone-200/80 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                    {VISUAL_ICON[visualKind]} {tt(locale, VISUAL_LABEL[visualKind])}
                  </span>
                  {#if host}
                    <span class="mono text-[0.625rem] uppercase tracking-[0.12em] text-stone-500 dark:text-stone-400">{host}</span>
                  {/if}
                  {#if visited[id] && !isSeen}
                    <button
                      type="button"
                      on:click={() => onToggle(id)}
                      class="mono ml-auto inline-flex items-center gap-1 rounded-full border border-emerald-600/50 bg-emerald-50 px-2.5 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.1em] text-emerald-800 transition-colors hover:bg-emerald-600 hover:text-white dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-200"
                    >
                      ✓ {locale === 'pt' ? 'Marcar visto' : 'Mark seen'}
                    </button>
                  {/if}
                </p>
                {#if r.url}
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    title={r.desc}
                    on:click={() => markVisited(id)}
                    class="mt-1 block text-[0.875rem] font-semibold leading-snug hover:underline underline-offset-4 {isSeen ? 'text-stone-500 line-through decoration-stone-400 dark:text-stone-400' : ''}"
                  >
                    {r.title} <span aria-hidden="true" class="font-normal text-stone-400">↗</span>
                  </a>
                {:else}
                  <p class="mt-1 text-[0.875rem] font-semibold leading-snug {isSeen ? 'text-stone-500 line-through decoration-stone-400 dark:text-stone-400' : ''}">{r.title}</p>
                {/if}
                {#if r.desc}
                  <p class="mt-0.5 text-[0.78125rem] leading-snug text-stone-600 line-clamp-2 dark:text-stone-400">{r.desc}</p>
                {/if}
                {#if r.meta}
                  <p class="mono mt-1 text-[0.625rem] uppercase tracking-[0.12em] text-stone-500 leading-snug dark:text-stone-400">{r.meta}</p>
                {/if}
              </div>
            </li>
          {/each}
        </ol>
      </section>
    {/each}
  </div>
{/if}
