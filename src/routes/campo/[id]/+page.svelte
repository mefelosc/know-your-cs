<script lang="ts">
  import { page } from '$app/stores';
  import { onDestroy } from 'svelte';
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { FIELDS, getField, fieldScore, fieldLabel, isFieldOpen, isFieldDone, isBlockOpen } from '$lib/fields';
  import { reviewUnlock } from '$lib/unlock';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';
  import { dragscroll } from '$lib/dragscroll';

  $: fieldId = $page.params.id ?? '';
  $: field = getField(fieldId);
  $: idx = FIELDS.findIndex((s) => s.id === fieldId);
  $: counts = resourceCounts($locale);
  $: open = field ? ($reviewUnlock || isFieldOpen($progress, counts, field.id)) : false;
  $: sc = field ? fieldScore($progress, counts, field.id) : { done: 0, total: 0 };
  $: pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0;
  $: prev = idx > 0 ? FIELDS[idx - 1] : null;
  $: next = idx >= 0 && idx < FIELDS.length - 1 ? FIELDS[idx + 1] : null;
  $: nextOpen = field ? next && isFieldDone($progress, counts, field.id) : false;
  $: firstTodo = field?.blockIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));

  // Fileira da trilha: setas + teclado (o arrasto com mouse é use:dragscroll).
  let railEl: HTMLElement | null = null;
  function nudge(dir: 1 | -1) {
    railEl?.scrollBy({ left: dir * railEl.clientWidth * 0.8, behavior: 'smooth' });
  }
  function onRailKeys(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nudge(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nudge(1);
    }
  }
  let railPos = 0;
  let railMax = 1;
  function syncRail() {
    if (!railEl) return;
    railMax = Math.max(1, railEl.scrollWidth - railEl.clientWidth);
    railPos = Math.round(railEl.scrollLeft);
  }

  $: docTitle = field ? `${field[$locale].name} · Know Your CS` : 'Jornada · Know Your CS';
  $: lbl = field ? fieldLabel(field, $locale) : { num: '', title: '' };

  // Campo cabe na viewport como o quiz: marca o html para o rodapé encostar.
  $: if (typeof document !== 'undefined') document.documentElement.classList.add('kyc-campo');
  onDestroy(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('kyc-campo');
  });
</script>

<svelte:head>
  <title>{docTitle}</title>
</svelte:head>

{#if field}

  <div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4">
    {#if !open && prev}
      <div class="mt-10 rounded-2xl border-2 border-dashed border-stone-300 dark:border-stone-700 p-8 sm:p-12 text-center">
        <p class="text-4xl">🔒</p>
        <h1 class="serif text-3xl sm:text-4xl mt-3">{field[$locale].name} {$t('gate_locked')}</h1>
        <p class="text-stone-600 dark:text-stone-400 mt-3 max-w-xl mx-auto">
          {$t('gate_body_a')}
          <strong>{prev[$locale].name}</strong>
          {$t('gate_body_b')}
        </p>
        <p class="mt-6 flex flex-wrap gap-3 justify-center">
          <a
            href="/campo/{prev.id}"
            class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-3 hover:opacity-90 transition-opacity"
          >
            ← {prev[$locale].name}
          </a>
          <a href="/campos" class="rounded-lg border border-stone-300 dark:border-stone-700 font-semibold text-sm px-5 py-3 hover:opacity-80">
            {$t('back_chapters')}
          </a>
        </p>
        <p class="mt-4 flex justify-center"><ReviewUnlock /></p>
      </div>
    {:else}
      <a href="/campos" class="inline-block mt-4 text-[13px] text-stone-500 hover:text-stone-900 dark:hover:text-stone-100">{$t('back_chapters')}</a>

      <!-- BRIEFING DO CAMPO: capa como fundo do título (billboard, como na home) -->
      <header class="mt-2">
        <div class="relative overflow-hidden rounded-3xl bg-stone-950 text-stone-50 min-h-[270px] flex">
          <img
            src={field.cover.src}
            alt={field.cover.alt[$locale]}
            style="object-position: {field.cover.pos ?? '50% 50%'}"
            class="absolute inset-0 h-full w-full object-cover opacity-[0.62]"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/42 to-stone-950/5"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-stone-950/62 via-transparent to-transparent"></div>

          <div class="relative mt-auto w-full p-6 sm:p-8">
            <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70 tabular-nums">
              {$t('briefing_kicker')} · {idx + 1}/{FIELDS.length} · {sc.done}/{sc.total} · {pct}%
            </p>
            <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-60 mt-4">
              {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
            </p>
            <h1 class="serif text-4xl sm:text-5xl mt-1 font-bold tracking-tight">{lbl.title}</h1>
            <p class="text-[15px] opacity-80 mt-2 max-w-2xl leading-relaxed">{field[$locale].tagline}</p>
            <p class="mono text-[11px] opacity-60 mt-2 tabular-nums">{field[$locale].milestone}</p>
            <div class="mt-4 max-w-md"><ProgressBar value={pct} /></div>
            <p class="mono mt-3 text-[11px] opacity-70">
              {$t('suggested_load')}: {sc.total} {$t('topics')} · {$t('exp_ritual')}
            </p>
          </div>

          <a
            href={field.cover.creditUrl}
            target="_blank"
            rel="noreferrer"
            class="mono absolute bottom-2 right-3 max-w-[55%] text-right text-[9px] leading-tight text-white/55 underline underline-offset-2 hover:text-white/90"
          >
            {field.cover.credit}
          </a>
        </div>
      </header>

      <!-- TRILHA estilo vitrine: fileira horizontal com capas, arrasto e setas -->
      <div class="mt-4">
        <div class="flex items-center justify-between gap-2 px-1">
          <h2 class="font-bold text-lg sm:text-xl">
            {$locale === 'pt' ? 'Blocos' : 'Blocks'}
            <span class="mono text-xs font-normal text-stone-500 tabular-nums">· {field.blockIds.length}</span>
          </h2>
          <div class="hidden sm:flex items-center gap-2">
            <button
              type="button"
              on:click={() => nudge(-1)}
              aria-label="‹"
              class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
            >‹</button>
            <button
              type="button"
              on:click={() => nudge(1)}
              aria-label="›"
              class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
            >›</button>
          </div>
        </div>
        <div
          bind:this={railEl}
          role="slider"
          aria-label={$locale === 'pt' ? 'Blocos do campo' : 'Field blocks'}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={railMax}
          aria-valuenow={Math.min(railPos, railMax)}
          aria-valuetext={`${field.blockIds.length} ${$locale === 'pt' ? 'blocos' : 'blocks'}`}
          tabindex="0"
          on:keydown={onRailKeys}
          on:scroll={syncRail}
          use:dragscroll
          class="rail mt-2 flex gap-4 overflow-x-auto pb-2 px-1 cursor-grab active:cursor-grabbing select-none"
        >
          {#each field.blockIds as bid, i}
            {@const block = getBlock($locale, bid)?.block}
            {@const done = isBlockDone($progress, bid, counts[bid] ?? 0)}
            {@const isOpen = $reviewUnlock || done || isBlockOpen($progress, counts, bid)}
            {@const isNow = isOpen && !done && bid === firstTodo}
            {#if block}
              <svelte:element
                this={isOpen ? 'a' : 'div'}
                href={isOpen ? `/bloco/${bid}` : undefined}
                title={isOpen ? block.title : $t('unlock_hint')}
                class="group relative w-72 sm:w-80 shrink-0 overflow-hidden rounded-2xl border-2 transition-all duration-200 {done
                  ? 'border-stone-200 dark:border-stone-800 bg-stone-100/50 dark:bg-white/[0.02]'
                  : isNow
                    ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-900/40 glass shadow-lg'
                    : isOpen
                      ? 'border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass hover:border-stone-400 dark:hover:border-stone-600 hover:-translate-y-1 hover:shadow-xl'
                      : 'border-stone-200 dark:border-stone-800 opacity-70'}"
              >
                <div class="relative aspect-video overflow-hidden bg-stone-200 dark:bg-stone-800">
                  {#if block.cover?.src}
                    <img
                      src={block.cover.src}
                      alt=""
                      draggable="false"
                      loading="lazy"
                      class="h-full w-full object-cover pointer-events-none {isOpen ? 'transition-transform duration-300 group-hover:scale-105' : 'grayscale'} {isNow ? 'animate-soft-pulse' : ''}"
                    />
                  {/if}
                  <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent pointer-events-none"></div>
                  <span class="absolute left-3 top-3 min-w-9 h-9 px-2 rounded-xl grid place-items-center font-bold text-sm {done
                    ? 'bg-stone-50 text-stone-950'
                    : isNow
                      ? 'bg-stone-50 text-stone-950'
                      : 'bg-stone-950/70 text-stone-50 border border-stone-50/30'}">
                    {done ? '✓' : isNow ? '▶' : isOpen ? String(i + 1).padStart(2, '0') : '🔒'}
                  </span>
                  {#if isOpen && !done}
                    <span class="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <span class="w-12 h-12 rounded-full bg-stone-50 text-stone-950 grid place-items-center font-bold text-lg">▶</span>
                    </span>
                  {/if}
                  <span class="mono absolute left-3 bottom-2.5 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums">
                    {$locale === 'pt' ? 'Bloco' : 'Block'} {i + 1}/{field.blockIds.length}{isNow ? ` · ${$locale === 'pt' ? 'sua vez' : 'your turn'}` : ''}
                  </span>
                </div>
                <div class="p-4">
                  <p class="font-bold text-[15px] leading-snug line-clamp-2 {done ? 'opacity-70' : ''}">{block.title}</p>
                  <p class="mt-1 text-[13px] text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-2">{block.why}</p>
                  <p class="mono mt-2.5 flex items-center gap-3 text-[11px] text-stone-500 tabular-nums">
                    <span>{counts[bid] ?? 0} {$locale === 'pt' ? 'recursos' : 'resources'}</span>
                    <span>{block.nq} quiz</span>
                    <span class="ml-auto font-bold text-sm">{done ? '✓' : isNow ? '▶' : isOpen ? '→' : '🔒'}</span>
                  </p>
                </div>
              </svelte:element>
            {/if}
          {/each}
        </div>
        <p class="mono mt-1 px-1 text-[11px] text-stone-400 dark:text-stone-600 tabular-nums">
          {$locale === 'pt' ? 'Arraste para explorar' : 'Drag to explore'}
        </p>
      </div>

      {#if sc.done === sc.total && sc.total > 0}
        <div class="mt-4 rounded-2xl border-2 border-stone-900 dark:border-stone-100 p-5 text-center">
          <p class="font-bold">✓ {$t('review_done')} — {field[$locale].name}</p>
        </div>
      {/if}

      <nav class="border-t border-stone-200 dark:border-stone-800 mt-4 pt-3 pb-1 flex items-center justify-between gap-3 text-sm">
        <span>{#if prev}<a href="/campo/{prev.id}" class="font-semibold hover:underline underline-offset-4">← {prev[$locale].name}</a>{:else}<a href="/campos" class="hover:underline underline-offset-4">{$t('back_chapters')}</a>{/if}</span>
        <span class="mono text-xs text-stone-500 tabular-nums">{sc.done}/{sc.total}</span>
        <span>
          {#if next}
            {#if nextOpen}
              <a href="/campo/{next.id}" class="font-semibold hover:underline underline-offset-4">{next[$locale].name} →</a>
            {:else}
              <span class="text-stone-400" title={$t('unlock_hint')}>🔒 {next[$locale].name}</span>
            {/if}
          {:else}
            <span class="text-stone-500">{$t('level_final')}</span>
          {/if}
        </span>
      </nav>
    {/if}
  </div>
{/if}
