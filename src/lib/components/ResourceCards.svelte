<script lang="ts">
  import type { Locale } from '$lib/i18n';

  type ResourceKind = 'video' | 'reading' | 'book';

  interface CardResource {
    kind: ResourceKind;
    title: string;
    url?: string;
    meta?: string;
    idx: number;
  }

  export let resources: CardResource[] = [];
  export let topicId: string = '';
  export let viewed: Record<string, true> = {};
  export let locale: Locale = 'pt';
  export let onToggle: (rid: string) => void = () => {};

  const KIND_META: Record<ResourceKind, { icon: string; pt: string; en: string; hintPt: string; hintEn: string }> = {
    video: { icon: '▶', pt: 'Vídeos', en: 'Videos', hintPt: 'Assista com atenção — cai na prova.', hintEn: 'Watch closely — it is on the exam.' },
    reading: { icon: '📄', pt: 'Leituras', en: 'Readings', hintPt: 'Leitura guiada, no seu ritmo.', hintEn: 'Guided reading, at your pace.' },
    book: { icon: '📕', pt: 'Livros', en: 'Books', hintPt: 'Aprofundamento de referência.', hintEn: 'Reference deep dive.' }
  };

  function rid(idx: number): string {
    return `${topicId}#${idx}`;
  }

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
            <article class="flex gap-3 rounded-2xl border p-4 transition-colors {isSeen ? 'border-stone-300 dark:border-stone-700 bg-stone-100/60 dark:bg-white/[0.03]' : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-transparent'}">
              <button
                on:click={() => onToggle(id)}
                aria-pressed={isSeen}
                title={isSeen ? (locale === 'pt' ? 'Desmarcar' : 'Unmark') : (locale === 'pt' ? 'Marcar como visto' : 'Mark as seen')}
                class="mono mt-0.5 w-7 h-7 rounded-lg border flex items-center justify-center text-sm shrink-0 transition-colors {isSeen ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-400 dark:border-stone-600 text-transparent hover:border-stone-600'}"
              >✓</button>
              <div class="flex-1 min-w-0">
                <div class="mono w-8 h-8 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 flex items-center justify-center text-base mb-2">{meta.icon}</div>
                {#if r.url}
                  <a href={r.url} target="_blank" rel="noreferrer" class="text-[15px] font-semibold leading-snug hover:underline underline-offset-4 {isSeen ? 'text-stone-500' : ''}">{r.title} <span class="text-stone-400 font-normal">↗</span></a>
                {:else}
                  <p class="text-[15px] font-semibold leading-snug {isSeen ? 'text-stone-500' : ''}">{r.title}</p>
                {/if}
                {#if r.meta}<p class="text-[13px] text-stone-500 mt-1">{r.meta}</p>{/if}
              </div>
            </article>
          {/each}
        </div>
      </section>
    {/if}
  {/each}
</div>
