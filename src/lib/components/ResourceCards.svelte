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
    video: { icon: '📹', pt: 'Vídeos', en: 'Videos', hintPt: 'Assista com atenção — cai na prova.', hintEn: 'Watch closely — it is on the exam.' },
    reading: { icon: '🌐', pt: 'Leituras', en: 'Readings', hintPt: 'Leitura guiada, no seu ritmo.', hintEn: 'Guided reading, at your pace.' },
    book: { icon: '📖', pt: 'Livros', en: 'Books', hintPt: 'Aprofundamento de referência.', hintEn: 'Reference deep dive.' }
  };

  function rid(idx: number): string {
    return `${blockId}#${idx}`;
  }

  /** Iniciais da capa tipográfica: duas primeiras palavras com peso do título
   *  (padrão de lombada) — «OSSU — por que…» vira OS, «Code» vira CO. */
  function iniciais(t: string): string {
    const palavra = (t ?? '')
      .split(/[\s—–:|]+/)
      .filter((w) => w.length > 2 && !/^(the|por|que|para|com|dos|das)$/i.test(w))[0];
    return (palavra?.slice(0, 2) ?? '·').toUpperCase();
  }

  // favicons que falham voltam para as iniciais
  let favErr: Record<string, boolean> = {};

  // Rótulo do toggle: expressão DIRETA no template (nunca via função:
  // o Svelte 5 não reavalia chamadas que escondem estado — mesmo bug do quiz)
  // pt: Desmarcar / Marcar como visto · en: Unmark / Mark as seen

  $: groups = (['video', 'reading', 'book'] as ResourceKind[])
    .map((kind) => ({ kind, items: resources.filter((r) => r.kind === kind) }))
    .filter((g) => g.items.length > 0);
</script>

<!-- Colunas lado a lado: cada tipo é uma coluna com os seus cards embaixo.
     auto-fit + minmax deixa 3 colunas quando cabe e 1 no celular, sem buraco
     quando um tipo não existe no bloco. -->
<div class="grid gap-x-5 gap-y-6" style="grid-template-columns: repeat(auto-fit, minmax(210px, 1fr))">
  {#each groups as g}
    {#if g.items.length}
      {@const meta = KIND_META[g.kind]}
      {@const seenCount = g.items.filter((r) => viewed[rid(r.idx)]).length}
      <section class="min-w-0">
        <div class="flex items-baseline gap-2 mb-1">
          <h3 class="font-bold text-[15px]"><span class="mr-1.5">{meta.icon}</span>{locale === 'pt' ? meta.pt : meta.en}</h3>
          <span class="mono text-[11px] text-stone-500 tabular-nums">{seenCount}/{g.items.length}</span>
        </div>
        <p class="text-[13px] text-stone-500 mb-3">{locale === 'pt' ? meta.hintPt : meta.hintEn}</p>
        <div class="flex flex-col gap-3">
          {#each g.items as r}
            {@const id = rid(r.idx)}
            {@const isSeen = !!viewed[id]}
            {@const visual = r.thumb ?? (r.url ? youtubeThumb(r.url) : null)}
            {@const favicon = !visual && r.url ? faviconFor(r.url) : null}
            {@const label =
              isSeen ? (locale === 'pt' ? 'Desmarcar' : 'Unmark') : (locale === 'pt' ? 'Marcar como visto' : 'Mark as seen')}
            <article
              class="w-full flex flex-col overflow-hidden rounded-2xl ring-1 transition-all hover:shadow-md {isSeen
                ? 'ring-stone-300 dark:ring-stone-700 bg-stone-100/60 dark:bg-white/[0.03]'
                : 'ring-stone-900/10 dark:ring-white/10 bg-[#faf6ee] dark:bg-transparent glass shadow-sm'}"
            >
              <div class="relative aspect-video overflow-hidden {visual ? 'bg-stone-900' : 'capa-tip'}">
                {#if visual}
                  <img src={visual} alt="" loading="lazy" class="w-full h-full object-cover {isSeen ? 'opacity-60' : ''}" />
                {:else if favicon && !favErr[id]}
                  <img
                    src={favicon}
                    alt=""
                    loading="lazy"
                    class="absolute inset-0 m-auto w-11 h-11 rounded-lg {isSeen ? 'opacity-60' : ''}"
                    on:error={() => (favErr[id] = true)}
                  />
                {:else}
                  <span class="absolute inset-0 grid place-items-center mono text-[26px] font-bold tracking-tight {isSeen ? 'opacity-30' : 'opacity-50'}">
                    {iniciais(r.title)}
                  </span>
                {/if}
                {#if r.kind === 'video'}
                  <span class="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span class="w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center text-sm">▶</span>
                  </span>
                {/if}
                <button
                  on:click={() => onToggle(id)}
                  aria-pressed={isSeen}
                  title={label}
                  aria-label={label}
                  class="mono absolute top-2 right-2 w-7 h-7 rounded-lg border flex items-center justify-center text-sm transition-colors {isSeen
                    ? 'bg-stone-100 text-stone-900 border-stone-100'
                    : 'bg-black/50 text-transparent border-white/65 hover:border-white'}"
                >✓</button>
              </div>
              <div class="p-3 flex-1 flex flex-col">
                {#if r.url}
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    title={r.desc}
                    class="text-[13.5px] font-semibold leading-snug line-clamp-2 hover:underline underline-offset-4 {isSeen ? 'text-stone-500' : ''}"
                  >{r.title} <span class="text-stone-500 dark:text-stone-400 font-normal">↗</span></a>
                {:else}
                  <p title={r.desc} class="text-[13.5px] font-semibold leading-snug line-clamp-2 {isSeen ? 'text-stone-500' : ''}">{r.title}</p>
                {/if}
                {#if r.desc}
                  <p class="text-[11.5px] text-stone-500 dark:text-stone-400 mt-1.5 leading-snug line-clamp-1">{r.desc}</p>
                {/if}
                {#if r.meta}
                  <p class="mono text-[10px] uppercase tracking-[0.12em] text-stone-500 dark:text-stone-400 mt-auto pt-2">{r.meta}</p>
                {/if}
              </div>
            </article>
          {/each}
        </div>
      </section>
    {/if}
  {/each}
</div>
