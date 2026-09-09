<script lang="ts">
  import type { Locale } from '$lib/i18n';
  import { youtubeThumb, faviconFor } from '$lib/media';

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
    video: { icon: '▶', pt: 'Vídeos', en: 'Videos', hintPt: 'Assista com atenção — cai na prova.', hintEn: 'Watch closely — it is on the exam.' },
    reading: { icon: '📄', pt: 'Leituras', en: 'Readings', hintPt: 'Leitura guiada, no seu ritmo.', hintEn: 'Guided reading, at your pace.' },
    book: { icon: '📕', pt: 'Livros', en: 'Books', hintPt: 'Aprofundamento de referência.', hintEn: 'Reference deep dive.' }
  };

  function rid(idx: number): string {
    return `${blockId}#${idx}`;
  }

  // favicons que falham voltam para o ícone do tipo
  let favErr: Record<string, boolean> = {};

  // Rótulo do toggle: expressão DIRETA no template (nunca via função:
  // o Svelte 5 não reavalia chamadas que escondem estado — mesmo bug do quiz)
  // pt: Desmarcar / Marcar como visto · en: Unmark / Mark as seen

  $: groups = (['video', 'reading', 'book'] as ResourceKind[]).map((kind) => ({
    kind,
    items: resources.filter((r) => r.kind === kind)
  }));
</script>

<div class="space-y-6">
  {#each groups as g}
    {#if g.items.length}
      {@const meta = KIND_META[g.kind]}
      {@const seenCount = g.items.filter((r) => viewed[rid(r.idx)]).length}
      <section>
        <div class="flex items-baseline gap-2 mb-1">
          <h3 class="font-bold text-[15px]"><span class="mr-1.5">{meta.icon}</span>{locale === 'pt' ? meta.pt : meta.en}</h3>
          <span class="mono text-[11px] text-stone-500 tabular-nums">{seenCount}/{g.items.length}</span>
        </div>
        <p class="text-[13px] text-stone-500 mb-3">{locale === 'pt' ? meta.hintPt : meta.hintEn}</p>
        <div class="grid gap-3 sm:grid-cols-2">
          {#each g.items as r}
            {@const id = rid(r.idx)}
            {@const isSeen = !!viewed[id]}
            {@const visual = r.thumb ?? (r.url ? youtubeThumb(r.url) : null)}
            {@const favicon = !visual && r.url ? faviconFor(r.url) : null}
            <article class="rounded-3xl ring-1 overflow-hidden transition-all flex flex-col hover:shadow-md {isSeen ? 'ring-stone-300 dark:ring-stone-700 bg-stone-100/60 dark:bg-white/[0.03]' : 'ring-stone-900/10 dark:ring-white/10 bg-[#faf6ee] dark:bg-transparent glass shadow-sm'}">
              {#if visual}
                {@const thumbLabel =
                  isSeen ? (locale === 'pt' ? 'Desmarcar' : 'Unmark') : (locale === 'pt' ? 'Marcar como visto' : 'Mark as seen')}
                <a href={r.url} target="_blank" rel="noreferrer" class="relative block aspect-video bg-stone-900 group">
                  <img src={visual} alt="" loading="lazy" class="w-full h-full object-cover {isSeen ? 'opacity-60' : ''}" />
                  {#if r.kind === 'video'}
                    <span class="absolute inset-0 flex items-center justify-center">
                      <span class="w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center text-lg group-hover:scale-110 transition-transform">▶</span>
                    </span>
                  {/if}
                  <button
                    on:click|preventDefault={() => onToggle(id)}
                    aria-pressed={isSeen}
                    title={thumbLabel}
                    aria-label={thumbLabel}
                    class="mono absolute top-2 right-2 w-7 h-7 rounded-lg border flex items-center justify-center text-sm transition-colors {isSeen ? 'bg-stone-100 text-stone-900 border-stone-100' : 'bg-black/60 text-transparent border-white/60 hover:border-white'}"
                  >✓</button>
                </a>
              {:else if favicon && !favErr[id]}
                {@const favLabel =
                  isSeen ? (locale === 'pt' ? 'Desmarcar' : 'Unmark') : (locale === 'pt' ? 'Marcar como visto' : 'Mark as seen')}
                <div class="relative flex items-center justify-center aspect-video bg-stone-100/70 dark:bg-white/[0.03]">
                  <img src={favicon} alt="" loading="lazy" class="w-12 h-12" on:error={() => (favErr[id] = true)} />
                  <button
                    on:click={() => onToggle(id)}
                    aria-pressed={isSeen}
                    title={favLabel}
                    aria-label={favLabel}
                    class="mono absolute top-2 right-2 w-7 h-7 rounded-lg border flex items-center justify-center text-sm transition-colors {isSeen ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-400 dark:border-stone-600 text-transparent hover:border-stone-600'}"
                  >✓</button>
                </div>
              {/if}
              <div class="flex gap-3 p-4 flex-1">
                {#if !visual && !(favicon && !favErr[id])}
                  {@const plainLabel =
                    isSeen ? (locale === 'pt' ? 'Desmarcar' : 'Unmark') : (locale === 'pt' ? 'Marcar como visto' : 'Mark as seen')}
                  <button
                    on:click={() => onToggle(id)}
                    aria-pressed={isSeen}
                    title={plainLabel}
                    aria-label={plainLabel}
                    class="mono mt-0.5 w-7 h-7 rounded-lg border flex items-center justify-center text-sm shrink-0 transition-colors {isSeen ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-400 dark:border-stone-600 text-transparent hover:border-stone-600'}"
                  >✓</button>
                {/if}
                <div class="flex-1 min-w-0">
                  {#if !visual && !(favicon && !favErr[id])}
                    <div class="mono w-8 h-8 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 flex items-center justify-center text-base mb-2">{meta.icon}</div>
                  {/if}
                  {#if r.url}
                    <a href={r.url} target="_blank" rel="noreferrer" class="text-[15px] font-semibold leading-snug hover:underline underline-offset-4 {isSeen ? 'text-stone-500' : ''}">{r.title} <span class="text-stone-500 dark:text-stone-400 font-normal">↗</span></a>
                  {:else}
                    <p class="text-[15px] font-semibold leading-snug {isSeen ? 'text-stone-500' : ''}">{r.title}</p>
                  {/if}
                  {#if r.desc}<p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">{r.desc}</p>{/if}
                  {#if r.meta}<p class="mono text-[11px] uppercase tracking-[0.12em] text-stone-500 dark:text-stone-400 mt-2">{r.meta}</p>{/if}
                </div>
              </div>
            </article>
          {/each}
        </div>
      </section>
    {/if}
  {/each}
</div>
