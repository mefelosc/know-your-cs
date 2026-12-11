<script lang="ts">
  /**
   * Prévia do bloco em overlay (inspiração facul.dev, 2026-12-11): clicar num
   * bloco da página do campo abre este painel lateral com o material da aula
   * (vídeos/leituras com "visto" sincronizado ao progresso), o estado do quiz
   * e atalhos — sem sair da lista. Ir além do facul.dev: daqui dá pra abrir a
   * aula, os Cartões ou o Quiz direto (deep-link ?tab=), e os "vistos" marcados
   * aqui valem para a regra de conclusão do bloco.
   */
  import { createEventDispatcher } from 'svelte';
  import { browser } from '$app/environment';
  import { locale as localeStore } from '$lib/i18n';
  import { progress, isBlockFull, isBlockPartial, toggleViewed } from '$lib/progress';
  import { gamification, applyActivity, todayLocal } from '$lib/gamification';
  import { getBlock, loadTopic, payloadFor, resourceCounts } from '$lib/curriculum';
  import { blockField } from '$lib/fields';
  import { isYoutubeUrl } from '$lib/media';
  import { keyTermCards } from '$lib/flashcards';

  export let blockId: string = '';
  export let open: boolean = false;
  export let locale: string = $localeStore;

  const dispatch = createEventDispatcher<{ close: void }>();
  $: pt = locale === 'pt';

  let bundle: Awaited<ReturnType<typeof loadTopic>> | null = null;
  let loadedFor = '';
  $: if (open && blockId && blockId !== loadedFor) {
    loadedFor = blockId;
    bundle = null;
    loadTopic(blockId)
      .then((b) => {
        if (blockId === loadedFor) bundle = b;
      })
      .catch(() => {
        if (blockId === loadedFor) bundle = null;
      });
  }

  $: payload = bundle ? payloadFor(bundle, locale as 'pt' | 'en') : null;
  $: counts = resourceCounts(locale as 'pt' | 'en');
  $: resCount = counts[blockId] ?? 0;
  $: pos = blockId ? blockField(blockId) : null;
  $: entry = blockId ? getBlock(locale as 'pt' | 'en', blockId) : undefined;
  $: blk = entry?.block;
  $: best = blockId ? ($progress.quizBest[blockId] ?? 0) : 0;
  $: full = blk ? isBlockFull($progress, blockId, resCount) : false;
  $: partial = blk ? !full && isBlockPartial($progress, blockId, resCount) : false;
  $: cardsCount = payload ? keyTermCards(payload.content).length : 0;
  $: materials = payload
    ? [
        ...payload.videos.map((v, i) => ({
          title: v.title,
          url: v.url ?? '',
          meta: v.meta ?? '',
          desc: v.desc ?? '',
          isVideo: isYoutubeUrl(v.url ?? ''),
          idx: i
        })),
        ...payload.readings.map((r, i) => ({
          title: r.title,
          url: r.url ?? '',
          meta: r.meta ?? '',
          desc: r.desc ?? '',
          isVideo: false,
          idx: payload!.videos.length + i
        }))
      ]
    : [];

  function rid(idx: number): string {
    return `${blockId}#${idx}`;
  }
  function toggleSeen(idx: number) {
    const id = rid(idx);
    const willMark = !$progress.viewed[id];
    toggleViewed(id);
    if (willMark) {
      gamification.update((g) => applyActivity(g, { type: 'view', rid: id }, todayLocal()));
    }
  }
  $: seenCount = materials.filter((m) => $progress.viewed[rid(m.idx)]).length;

  // Esc fecha; fundo e ✕ também. Ao abrir, trava o scroll do fundo.
  function onKey(e: KeyboardEvent) {
    if (open && e.key === 'Escape') dispatch('close');
  }
  $: if (browser) document.body.style.overflow = open ? 'hidden' : '';
</script>

<svelte:window on:keydown={onKey} />

{#if open}
  <div class="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={blk?.title ?? ''}>
    <button
      type="button"
      aria-label={pt ? 'Fechar' : 'Close'}
      class="absolute inset-0 h-full w-full cursor-default bg-black/50"
      on:click={() => dispatch('close')}
    ></button>
    <aside
      class="drawer-in absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-[#faf6ee] p-5 shadow-2xl dark:bg-stone-900 sm:p-6"
    >
      <div class="flex items-start justify-between gap-3">
        <p class="mono text-[10px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
          {pos ? `${pos.field[locale as 'pt' | 'en'].name} · ${pos.blockIdx + 1}/${pos.field.blockIds.length}` : ''}
        </p>
        <button
          type="button"
          on:click={() => dispatch('close')}
          aria-label={pt ? 'Fechar' : 'Close'}
          class="mono grid h-8 w-8 shrink-0 place-items-center rounded-full border border-stone-300 text-sm transition-colors hover:bg-stone-200/60 dark:border-stone-700 dark:hover:bg-white/5"
        >
          ✕
        </button>
      </div>

      {#if blk}
        <h2 class="serif mt-2 text-2xl font-bold leading-tight">{blk.title}</h2>
        <p class="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{blk.why}</p>
        <p class="mono mt-3 text-[11px] tabular-nums text-stone-600 dark:text-stone-400">
          {full
            ? `✓ ${pt ? 'Concluído (quiz 100%)' : 'Done (quiz 100%)'}`
            : partial
              ? `◐ ${pt ? 'Parcial' : 'Partial'} · quiz ${best}%`
              : best > 0
                ? `quiz ${best}%`
                : pt
                  ? 'Ainda não concluído'
                  : 'Not done yet'}
          · {seenCount}/{resCount} {pt ? 'vistos' : 'seen'}
          {#if cardsCount}· 🃏 {cardsCount} {pt ? 'cartões' : 'cards'}{/if}
        </p>
      {/if}

      {#if !bundle}
        <div class="mt-6 animate-pulse space-y-3" aria-hidden="true">
          <div class="h-4 w-3/4 rounded bg-stone-200 dark:bg-stone-800"></div>
          <div class="h-4 w-full rounded bg-stone-200 dark:bg-stone-800"></div>
          <div class="h-4 w-5/6 rounded bg-stone-200 dark:bg-stone-800"></div>
        </div>
      {:else if payload}
        <h3 class="mt-6 text-[13px] font-bold uppercase tracking-[0.08em]">
          {pt ? 'Material deste bloco' : 'Material in this block'}
        </h3>
        <ul class="mt-2 space-y-2">
          {#each materials as m (m.idx)}
            {@const seen = !!$progress.viewed[rid(m.idx)]}
            <li class="rounded-2xl border border-stone-200 bg-white/60 p-3.5 dark:border-stone-800 dark:bg-white/[0.03]">
              <div class="flex items-start gap-2.5">
                <label class="mt-0.5 flex shrink-0 cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={seen}
                    on:change={() => toggleSeen(m.idx)}
                    class="h-4 w-4 accent-stone-900 dark:accent-stone-100"
                    aria-label={`${pt ? 'Marcar como visto' : 'Mark as seen'}: ${m.title}`}
                  />
                </label>
                <div class="min-w-0 flex-1">
                  {#if m.url}
                    <a href={m.url} target="_blank" rel="noreferrer" class="text-sm font-semibold leading-snug underline-offset-4 hover:underline">
                      {m.isVideo ? '🎬' : '🌐'} {m.title}
                    </a>
                  {:else}
                    <p class="text-sm font-semibold leading-snug">{m.title}</p>
                  {/if}
                  {#if m.desc}
                    <p class="mt-0.5 text-[12.5px] leading-snug text-stone-600 dark:text-stone-400 line-clamp-2">{m.desc}</p>
                  {/if}
                  {#if m.meta}
                    <p class="mono mt-1 text-[10px] uppercase tracking-[0.12em] text-stone-500 dark:text-stone-400">{m.meta}</p>
                  {/if}
                </div>
              </div>
            </li>
          {/each}
        </ul>
      {/if}

      <div class="mt-6 flex flex-col gap-2">
        <a
          href="/bloco/{blockId}"
          class="rounded-xl bg-stone-900 px-4 py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
        >
          {pt ? 'Abrir aula completa' : 'Open full lesson'} →
        </a>
        <div class="flex gap-2">
          {#if cardsCount > 0}
            <a
              href="/bloco/{blockId}?tab=cards"
              class="flex-1 rounded-xl border border-stone-300 px-3 py-2.5 text-center text-sm font-semibold transition-colors hover:bg-stone-200/60 dark:border-stone-700 dark:hover:bg-white/5"
            >
              🃏 {pt ? 'Cartões' : 'Flashcards'} ({cardsCount}) →
            </a>
          {/if}
          <a
            href="/bloco/{blockId}?tab=quiz"
            class="flex-1 rounded-xl border border-stone-300 px-3 py-2.5 text-center text-sm font-semibold transition-colors hover:bg-stone-200/60 dark:border-stone-700 dark:hover:bg-white/5"
          >
            {pt ? 'Quiz' : 'Quiz'} →
          </a>
        </div>
      </div>
    </aside>
  </div>
{/if}

<style>
  @keyframes drawerIn {
    from {
      opacity: 0;
      transform: translateX(18px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  .drawer-in {
    animation: drawerIn 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @media (prefers-reduced-motion: reduce) {
    .drawer-in {
      animation: none;
    }
  }
</style>
