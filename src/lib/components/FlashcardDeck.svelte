<script lang="ts">
  /**
   * Deck de cartões do bloco (inspiração facul.dev, 2026-12-11): uma carta por
   * termo dos Conceitos-chave — clique/espaço vira, ←/→ navega, "Sei/Não sei"
   * gradua, e dá pra revisar só os que não soube ou ver todas com respostas.
   * Persistido localmente em `kyc-flashcards-v1`: as grades "Sei/Não sei" ficam
   * salvas por bloco no navegador. Sem XP: isto é ensaio, não prova.
   */
  import { locale as localeStore } from '$lib/i18n';
  import {
    gradeCounts,
    shuffleDeck,
    unknownCards,
    flashcardStore,
    setBlockFlashcardGrades,
    type Flashcard,
    type FlashGrades
  } from '$lib/flashcards';

  export let blockId: string = '';
  export let cards: Flashcard[] = [];
  export let locale: string = $localeStore;
  /** `false` quando o deck vive dentro do estudo: não rouba setas/espaço da página. */
  export let bindKeys = true;
  /** `false` no modo foco: liga Espaço/1/2 sem sequestrar ←/→ do trilho de etapas. */
  export let bindArrows = true;

  $: pt = locale === 'pt';

  let deck: Flashcard[] = cards;
  let grades: FlashGrades = {};
  let index = 0;
  let flipped = false;
  let reviewOnly = false;
  let finished = false;
  let showAll = false;
  let lastKey = '';

  // Trocar de bloco carrega as grades persistidas (se houver) e reinicia a navegação.
  $: {
    const key = `${blockId}:${cards.map((c) => c.term).join('|')}`;
    if (key !== lastKey) {
      lastKey = key;
      deck = cards;
      grades = blockId && $flashcardStore[blockId] ? { ...$flashcardStore[blockId] } : {};
      index = 0;
      flipped = false;
      reviewOnly = false;
      finished = false;
      showAll = false;
    }
  }

  $: visible = reviewOnly ? unknownCards(deck, grades) : deck;
  $: counts = gradeCounts(deck, grades);
  $: safeIndex = visible.length ? Math.min(index, visible.length - 1) : 0;
  $: current = visible[safeIndex] as Flashcard | undefined;
  $: unknowns = unknownCards(deck, grades);
  $: pct = deck.length ? Math.round(((counts.know + counts.dont) / deck.length) * 100) : 0;

  function flip() {
    flipped = !flipped;
  }
  function go(delta: number) {
    const next = safeIndex + delta;
    if (next < 0 || next >= visible.length) return;
    index = next;
    flipped = false;
  }
  function grade(g: 'know' | 'dont') {
    if (!current) return;
    grades = { ...grades, [current.term]: g };
    if (blockId) setBlockFlashcardGrades(blockId, grades);
    if (safeIndex < visible.length - 1) {
      index = safeIndex + 1;
      flipped = false;
    } else {
      finished = true;
    }
  }
  function shuffle() {
    deck = shuffleDeck(deck, Math.random);
    grades = {};
    if (blockId) setBlockFlashcardGrades(blockId, {});
    index = 0;
    flipped = false;
    reviewOnly = false;
    finished = false;
  }
  function restart() {
    deck = cards;
    grades = {};
    if (blockId) setBlockFlashcardGrades(blockId, {});
    index = 0;
    flipped = false;
    reviewOnly = false;
    finished = false;
  }
  function reviewUnknowns() {
    if (!unknowns.length) return;
    reviewOnly = true;
    index = 0;
    flipped = false;
    finished = false;
  }
  function onKey(e: KeyboardEvent) {
    const target = e.target as HTMLElement | null;
    if (!bindKeys || e.metaKey || e.ctrlKey || e.altKey) return;
    // Nunca roubar tecla de campo.
    if (target?.closest('input, textarea, select, [contenteditable]')) return;
    const onButton = target?.tagName === 'BUTTON';
    if (bindArrows && e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (bindArrows && e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    } else if ((e.key === ' ' || e.key === 'Enter') && !onButton && !finished) {
      e.preventDefault();
      flip();
    } else if (!finished && e.key === '1') {
      e.preventDefault();
      grade('dont');
    } else if (!finished && e.key === '2') {
      e.preventDefault();
      grade('know');
    }
  }
</script>

<svelte:window on:keydown={onKey} />

{#if cards.length === 0}
  <p class="rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 px-4 py-6 text-sm text-stone-600 dark:text-stone-400">
    {pt ? 'Sem cartões neste bloco — os Conceitos-chave aparecem no verbete.' : 'No cards in this block — the Key terms appear in the lesson.'}
  </p>
{:else}
  <section
    aria-label={pt ? 'Cartões de revisão' : 'Review flashcards'}
    class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6"
  >
    <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">
        {pt ? 'Cartões' : 'Flashcards'}
        {#if current && !finished}
          · {pt ? 'Cartão' : 'Card'} {safeIndex + 1} {pt ? 'de' : 'of'} {visible.length}
          {#if reviewOnly}· {pt ? 'só os que não soube' : 'unknowns only'}{/if}
        {/if}
      </p>
      <p class="mono text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
        ✓ {counts.know} · ◐ {counts.dont} · {deck.length}
      </p>
    </div>

    <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
      <div class="h-full rounded-full bg-amber-500 transition-all duration-300" style="width: {pct}%"></div>
    </div>

    {#if finished || !current}
      <div class="py-8 text-center">
        <p class="serif text-2xl font-bold">{pt ? 'Deck concluído' : 'Deck complete'}</p>
        <p class="mt-2 text-sm text-stone-600 dark:text-stone-400">
          ✓ {counts.know} {pt ? 'sei' : 'known'} · ◐ {counts.dont} {pt ? 'a revisar' : 'to review'}
        </p>
        <div class="mt-5 flex flex-wrap justify-center gap-2">
          {#if unknowns.length}
            <button
              type="button"
              on:click={reviewUnknowns}
              class="rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
            >
              {pt ? 'Revisar os que não soube' : 'Review my unknowns'} ({unknowns.length}) →
            </button>
          {/if}
          <button
            type="button"
            on:click={restart}
            class="rounded-xl border border-stone-300 dark:border-stone-700 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-stone-200/60 dark:hover:bg-white/5"
          >
            {pt ? 'Recomeçar o deck' : 'Restart deck'}
          </button>
        </div>
      </div>
    {:else}
      <button
        type="button"
        on:click={flip}
        aria-pressed={flipped}
        class="animate-pop-in mt-4 grid min-h-[210px] w-full place-items-center rounded-3xl border border-stone-200 bg-white/70 px-6 py-8 text-center shadow-sm transition-shadow hover:shadow-md dark:border-stone-800 dark:bg-white/[0.03]"
      >
        {#key current.term + safeIndex + String(flipped)}
          {#if !flipped}
            <span>
              <span class="mono block text-[0.625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">{pt ? 'Termo' : 'Term'}</span>
              <span class="serif mt-2 block text-3xl font-bold leading-tight">{current.term}</span>
              <span class="mt-4 block text-xs text-stone-500 dark:text-stone-400">
                {pt ? 'Clique ou pressione Espaço para virar' : 'Click or press Space to flip'}
              </span>
            </span>
          {:else}
            <span>
              <span class="mono block text-[0.625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">{current.term}</span>
              <span class="mx-auto mt-2 block max-w-md text-base leading-relaxed text-stone-700 dark:text-stone-300">{current.text}</span>
            </span>
          {/if}
        {/key}
      </button>

      <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          on:click={() => go(-1)}
          disabled={safeIndex === 0}
          class="rounded-full border border-stone-300 px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-stone-200/60 disabled:opacity-40 dark:border-stone-700 dark:hover:bg-white/5"
        >
          ← {pt ? 'Anterior' : 'Previous'}
        </button>
        <button
          type="button"
          on:click={() => grade('dont')}
          class="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold transition-colors hover:border-amber-500 hover:text-amber-700 dark:border-stone-700 dark:hover:text-amber-200"
        >
          ◐ {pt ? 'Não sei' : 'Not yet'}
        </button>
        <button
          type="button"
          on:click={() => grade('know')}
          class="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
        >
          ✓ {pt ? 'Sei' : 'I know it'}
        </button>
        <button
          type="button"
          on:click={() => go(1)}
          disabled={safeIndex >= visible.length - 1}
          class="rounded-full border border-stone-300 px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-stone-200/60 disabled:opacity-40 dark:border-stone-700 dark:hover:bg-white/5"
        >
          {pt ? 'Próxima' : 'Next'} →
        </button>
      </div>
    {/if}

    <div class="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <p class="mono text-[0.625rem] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
        {#if bindArrows}← → {pt ? 'navegar' : 'navigate'} · {/if}{pt ? 'espaço vira · 1 não sei · 2 sei' : 'space flips · 1 not yet · 2 know'}
      </p>
      <div class="flex flex-wrap items-center gap-2">
        {#if unknowns.length && !reviewOnly}
          <button type="button" on:click={reviewUnknowns} class="text-[0.78125rem] font-semibold underline underline-offset-4 hover:opacity-80">
            {pt ? 'Revisar os que não soube' : 'Review my unknowns'} ({unknowns.length})
          </button>
        {/if}
        <button
          type="button"
          on:click={shuffle}
          class="text-[0.78125rem] font-semibold underline underline-offset-4 hover:opacity-80"
        >
          🔀 {pt ? 'Embaralhar' : 'Shuffle'}
        </button>
        <button
          type="button"
          on:click={() => (showAll = !showAll)}
          aria-expanded={showAll}
          class="text-[0.78125rem] font-semibold underline underline-offset-4 hover:opacity-80"
        >
          {showAll ? (pt ? 'Ocultar todas' : 'Hide all') : pt ? 'Ver todas com respostas' : 'See every card with answers'}
        </button>
      </div>
    </div>

    {#if showAll}
      <dl class="mt-4 divide-y divide-stone-200 border-t border-stone-200 dark:divide-stone-800 dark:border-stone-800">
        {#each deck as card (card.term)}
          <div class="flex items-baseline gap-3 py-2.5">
            <dt class="serif w-36 shrink-0 font-bold leading-snug">{card.term}</dt>
            <dd class="min-w-0 flex-1 text-[0.84375rem] leading-relaxed text-stone-600 dark:text-stone-400">{card.text}</dd>
            <span class="mono shrink-0 text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400" aria-hidden="true">
              {grades[card.term] === 'know' ? '✓' : grades[card.term] === 'dont' ? '◐' : '○'}
            </span>
          </div>
        {/each}
      </dl>
    {/if}
  </section>
{/if}
