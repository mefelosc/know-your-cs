<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone, isBlockFull, isBlockPartial, fieldBreakdown } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import {
    FIELDS,
    isFieldOpen,
    isFieldDone,
    isBlockOpen,
    fieldOrder,
    blockField,
    unlockDependencies
  } from '$lib/fields';
  import { unlockAll } from '$lib/unlock';
  import { browser } from '$app/environment';
  import { dragscroll } from '$lib/dragscroll';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import { activeSegment } from '$lib/chain';
  import { LEVELS } from '$lib/curriculum';
  import { onDestroy, onMount, tick } from 'svelte';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneAll = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: pctAll = allIds.length ? Math.round((doneAll / allIds.length) * 100) : 0;
  $: nextId = allIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));
  $: nextOpen = nextId ? ($unlockAll || isBlockOpen($progress, counts, nextId)) : false;
  $: nextField = FIELDS.find((s) => s.blockIds.includes(nextId ?? ''));
  $: doneFields = FIELDS.filter((s) => isFieldDone($progress, counts, s.id)).length;
  $: breakdowns = new Map(
    FIELDS.map((s) => [s.id, fieldBreakdown($progress, counts, s.blockIds)] as const)
  );

  // Vitrine: campo em destaque = campo atual (ou o último, com tudo feito).
  $: heroField = nextField ?? FIELDS[FIELDS.length - 1];
  $: heroIdx = FIELDS.indexOf(heroField);
  $: heroMeta = heroField[$locale];
  $: heroBd = breakdowns.get(heroField.id) ?? { full: 0, partial: 0, done: 0, total: 0 };
  $: heroPct = heroBd.total ? Math.round((heroBd.done / heroBd.total) * 100) : 0;
  $: heroBid = nextId ?? heroField.blockIds[heroField.blockIds.length - 1];
  $: heroBlock = getBlock($locale, heroBid)?.block;
  $: heroCover = heroBlock?.cover?.src ?? getBlock($locale, heroField.blockIds[0])?.block.cover?.src;

  // Fileira "rever": últimos concluídos (só aparece depois do primeiro).
  $: doneRow = doneAll > 0
    ? allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).slice(-12)
    : [];

  function fieldCover(fid: string): string | undefined {
    const f = FIELDS.find((s) => s.id === fid);
    if (!f) return undefined;
    for (const bid of f.blockIds) {
      const src = getBlock($locale, bid)?.block.cover?.src;
      if (src) return src;
    }
    return undefined;
  }

  function fieldPos(bid: string): number {
    return blockField(bid)?.fieldIdx ?? 0;
  }

  function nudge(el: HTMLElement | null, dir: 1 | -1) {
    el?.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  }

  let railFields: HTMLElement | null = null;
  let railDone: HTMLElement | null = null;

  // Cadeia da vitrine: níveis costurados numa fileira só (o mesmo desenho da
  // cadeia de blocos do campo: estação + espinha + snap).
  $: levelSegs = LEVELS.map((level) => ({
    level,
    fields: level.fieldIds.flatMap((id) => {
      const f = FIELDS.find((s) => s.id === id);
      return f ? [f] : [];
    })
  })).filter((s) => s.fields.length > 0);
  $: levelDone = levelSegs.map(
    (s) => s.fields.filter((f) => isFieldDone($progress, counts, f.id)).length
  );

  let chainScroll = 0;
  let stationEls: HTMLElement[] = [];
  $: stationOffsets = stationEls.map((el) => el?.offsetLeft ?? 0);
  $: activeLevel = activeSegment(stationOffsets, chainScroll);
  $: activeSeg = activeLevel >= 0 ? levelSegs[Math.min(activeLevel, levelSegs.length - 1)] : levelSegs[0];

  function syncChain() {
    if (!railFields) return;
    chainScroll = Math.round(railFields.scrollLeft);
    stationEls = Array.from(railFields.querySelectorAll<HTMLElement>('[data-station]'));
  }

  function centerCurrent() {
    if (!nextField || !railFields) return;
    const card = railFields.querySelector<HTMLElement>(`[data-fid="${nextField.id}"]`);
    if (!card) return;
    // Rect relativo ao rail: offsetLeft da página não desconta o padding e
    // deixava o cartão atual 26px cortado à esquerda no mobile.
    const railRect = railFields.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    let target = railFields.scrollLeft + cardRect.left - railRect.left;
    if (cardRect.width < railFields.clientWidth) {
      target -= (railFields.clientWidth - cardRect.width) / 2;
    }
    railFields.scrollTo({ left: Math.max(0, target), behavior: 'auto' });
    syncChain();
  }

  onMount(() => {
    syncChain();
    // Nasce posicionada no campo atual ("sua vez"); recalcula no resize e
    // quando a fonte/capa muda a largura do cartão.
    const raf = requestAnimationFrame(centerCurrent);
    const onResize = () => centerCurrent();
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  });

  $: if (browser && railFields && $locale) tick().then(centerCurrent);

  // Vitrine cabe na viewport como o campo: marca o html para o rodapé compacto.
  $: if (typeof document !== 'undefined') document.documentElement.classList.add('kyc-campos');
  onDestroy(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('kyc-campos');
  });
</script>

<svelte:head>
  <title>Jornada · Know Your CS</title>
</svelte:head>

<div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4 flex flex-col min-h-[calc(100dvh-100px)]">
  <!-- VITRINE: o campo atual em cartaz, como capa de série. flex-1 = o pulmão:
       absorve a sobra em tela alta, encosta no min-h em tela baixa. -->
  <header class="pt-2 flex-1 flex flex-col min-h-[150px] sm:min-h-[170px]">
    <div class="billboard-in relative overflow-hidden rounded-3xl bg-stone-950 text-stone-50 flex-1 flex">
      {#if heroCover}
        <img
          src={heroCover}
          alt=""
          aria-hidden="true"
          class="absolute inset-0 h-full w-full object-cover opacity-[0.62]"
        />
      {/if}
      <div class="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/42 to-stone-950/5"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-stone-950/62 via-transparent to-transparent"></div>

      <div class="relative mt-auto w-full p-4 sm:p-5">
        <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70 tabular-nums">
          {$locale === 'pt' ? 'Jornada' : 'Journey'} · {$locale === 'pt' ? 'Campo' : 'Field'}
          {heroIdx + 1}/{FIELDS.length} · {doneFields}/{FIELDS.length}
          {$locale === 'pt' ? 'campos' : 'fields'} · {doneAll}/{allIds.length} {$t('topics')}
        </p>
        <h1 class="serif text-2xl leading-[1.02] mt-2 font-bold max-w-3xl">
          {heroMeta.name}
        </h1>
        <p class="hidden sm:block mt-1 text-sm opacity-80 leading-relaxed max-w-2xl line-clamp-2">
          {heroMeta.tagline}
        </p>
        <p class="mono mt-2 text-[10px] uppercase tracking-[0.18em] opacity-70">
          {doneAll > 0 ? $t('continue_where') : $t('next_step')}
        </p>
        <div class="mt-1.5 flex flex-wrap items-center gap-3">
          {#if nextId && heroBlock && nextOpen}
            <a
              href="/bloco/{nextId}"
              class="rounded-xl bg-stone-50 text-stone-950 font-bold text-sm px-4 py-2 hover:opacity-90 transition-opacity"
            >
              ▶ {doneAll > 0 ? ($locale === 'pt' ? 'Continuar' : 'Continue') : ($locale === 'pt' ? 'Começar' : 'Start')}
              · {heroBlock.title}
            </a>
          {/if}
          <a
            href="/campo/{heroField.id}"
            class="rounded-xl border border-stone-50/40 font-bold text-sm px-4 py-2 hover:bg-stone-50/10 transition-colors"
          >
            {heroBd.done === heroBd.total && heroBd.total > 0
              ? ($locale === 'pt' ? 'Revisar campo →' : 'Review field →')
              : ($locale === 'pt' ? 'Ver campo →' : 'Open field →')}
          </a>
          <span class="mono text-[11px] uppercase tracking-[0.15em] opacity-70 tabular-nums">
            {heroBd.done}/{heroBd.total} · {heroPct}%{#if heroBd.partial > 0}{' · '}◐ {heroBd.partial}{:else if heroBd.total > 0 && heroBd.full === heroBd.total}{' · '}✓ {$t('mastered_label')}{/if}
          </span>
        </div>
        <div class="mt-3 flex items-center gap-1.5" aria-hidden="true">
          {#each FIELDS as s}
            {@const bd = breakdowns.get(s.id) ?? { full: 0, partial: 0, done: 0, total: 0 }}
            {@const isNext = nextField?.id === s.id}
            <span
              title={s[$locale].name}
              class="h-1.5 flex-1 rounded-full {bd.done === bd.total && bd.total > 0
                ? bd.partial > 0
                  ? 'bg-amber-300'
                  : 'bg-stone-50'
                : isNext
                  ? 'bg-stone-50/50 animate-soft-pulse'
                  : 'bg-stone-50/20'}"
            ></span>
          {/each}
        </div>
      </div>
    </div>
  </header>

  <div class="mt-2 mb-1"><ReviewUnlock /></div>

  <!-- ESPINHA DA JORNADA: progresso total + nível atual -->
  <div class="mt-2 rounded-2xl border border-stone-200 dark:border-stone-800 px-3 py-2">
    <div class="flex items-baseline justify-between gap-3">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 tabular-nums">
        {$t('level_current')}: <strong class="text-stone-900 dark:text-stone-100">{activeSeg ? activeSeg.level[$locale].name : ''}</strong>
      </p>
      <p class="mono shrink-0 text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">{doneAll}/{allIds.length} · {pctAll}%</p>
    </div>
    <div class="mt-2"><ProgressBar value={pctAll} /></div>
    <p class="mt-1.5 text-[11px] leading-relaxed text-stone-600 dark:text-stone-400">{$t('parallel_note')}</p>
  </div>

  <!-- FILEIRA: campos -->
  <section class="mt-2" aria-label={$locale === 'pt' ? 'Campos' : 'Fields'}>
    <div class="flex items-center justify-between gap-2 px-1">
      <h2 class="font-bold text-lg sm:text-xl">{$locale === 'pt' ? 'Campos' : 'Fields'}</h2>
      <div class="hidden sm:flex items-center gap-2">
        <button
          type="button"
          on:click={() => nudge(railFields, -1)}
          aria-label={$t('scroll_left')}
          class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
        >‹</button>
        <button
          type="button"
          on:click={() => nudge(railFields, 1)}
          aria-label={$t('scroll_right')}
          class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
        >›</button>
      </div>
    </div>
    <div
      bind:this={railFields}
      use:dragscroll
      role="region"
      aria-label={$locale === 'pt' ? 'Campos' : 'Fields'}
      on:scroll={syncChain}
      class="rail mt-2 flex gap-3 overflow-x-auto pb-2 px-1 cursor-grab active:cursor-grabbing select-none"
    >
      {#each levelSegs as seg, si (seg.level.id)}
        <!-- ESPAÇO CHAVE: cartão-estação que abre o nível -->
        <div
          data-station={seg.level.id}
          class="flex w-52 shrink-0 flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-stone-900 p-4 text-stone-50 dark:bg-stone-100 dark:text-stone-900 sm:w-60"
        >
          <div>
            <p class="mono text-[11px] uppercase tracking-[0.2em] opacity-60 tabular-nums">
              {$locale === 'pt' ? 'Nível' : 'Level'} {si + 1}/{levelSegs.length}
            </p>
            <p class="serif mt-1 text-xl font-bold leading-tight">{seg.level[$locale].name}</p>
            <p class="mt-1 text-[13px] leading-snug opacity-70">{seg.level[$locale].tagline}</p>
          </div>
          <div>
            <p class="mono text-[11px] opacity-70 tabular-nums">{levelDone[si]}/{seg.fields.length} · {Math.round((levelDone[si] / seg.fields.length) * 100)}%</p>
            <div class="mt-1.5 h-1 rounded-full bg-stone-50/20 overflow-hidden">
              <div class="h-full rounded-full bg-stone-50 dark:bg-stone-900 transition-all" style="width: {Math.round((levelDone[si] / seg.fields.length) * 100)}%"></div>
            </div>
          </div>
        </div>
      {#each seg.fields as s (s.id)}
        {@const gi = FIELDS.indexOf(s)}
        {@const open = $unlockAll || isFieldOpen($progress, counts, s.id)}
        {@const bd = breakdowns.get(s.id) ?? { full: 0, partial: 0, done: 0, total: 0 }}
        {@const done = bd.total > 0 && bd.done === bd.total}
        {@const full = bd.total > 0 && bd.full === bd.total}
        {@const partial = bd.partial > 0}
        {@const isNext = !done && nextField?.id === s.id}
        {@const pct = bd.total ? Math.round((bd.done / bd.total) * 100) : 0}
        {@const cover = fieldCover(s.id)}
        {@const meta = s[$locale]}
        {@const deps = unlockDependencies(s.id)}
        {@const depName = deps.length
          ? deps.map((d) => d[$locale].name).join(' · ')
          : gi > 0
            ? FIELDS[gi - 1][$locale].name
            : ''}
        <a
          href={`/campo/${s.id}`}
          data-fid={s.id}
          title={open ? meta.name : `${$t('locked')} · ${$t('unlock_with')} ${depName}`}
          aria-label={open ? undefined : `${meta.name} — ${$t('locked')}. ${$t('unlock_with')} ${depName}`}
          class="group relative shrink-0 overflow-hidden rounded-2xl border {full
            ? 'border-stone-900 dark:border-stone-100'
            : partial || done
              ? 'border-amber-500/60'
              : 'border-stone-200 dark:border-stone-800'} {isNext ? 'w-[min(24rem,calc(100vw-2.5rem))] sm:w-[27rem]' : 'w-[min(20rem,calc(100vw-2.5rem))] sm:w-96'} bg-[#faf6ee] dark:bg-stone-900/40 glass transition-transform duration-200 {open
            ? 'hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl'
            : 'opacity-75'}"
        >
          <div class="relative h-24 overflow-hidden bg-stone-200 dark:bg-stone-800">
            {#if cover}
              <img
                src={cover}
                alt=""
                loading="lazy"
                class="h-full w-full object-cover {open
                  ? 'transition-transform duration-300 group-hover:scale-105'
                  : 'grayscale'}"
              />
            {/if}
            <div class="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent"></div>
            <span class="absolute left-2.5 top-2 w-9 h-9 rounded-xl grid place-items-center font-bold text-sm {full || partial
              ? 'bg-stone-50 text-stone-950'
              : open
                ? 'bg-stone-950/70 text-stone-50 border border-stone-50/30'
                : 'bg-stone-950/70 text-stone-50 border border-stone-50/30'}">
              {full ? '✓' : partial ? '◐' : open ? `C${gi}` : '🔒'}
            </span>
            {#if open && !done}
              <span class="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span class="rounded-xl bg-stone-50 text-stone-950 font-bold text-xs px-4 py-2">
                  {$locale === 'pt' ? 'Abrir campo →' : 'Open field →'}
                </span>
              </span>
            {/if}
            <span class="mono absolute left-2.5 bottom-2 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums">
              {full
                ? $t('mastered_label')
                : partial
                  ? `${$t('partial_label')} · ${bd.done}/${bd.total}`
                  : `${bd.done}/${bd.total} · ${pct}%`}
            </span>
          </div>
          <div class="p-4">
            <p class="font-bold text-[15px] leading-snug line-clamp-1">{meta.name}</p>
            {#if !open}
              <p class="mono mt-1 text-[11px] leading-relaxed text-stone-600 dark:text-stone-300">🔒 {$t('unlock_with')} {depName}</p>
            {:else}
              <p class="mt-1 text-xs text-stone-600 dark:text-stone-400 line-clamp-2">{meta.tagline}</p>
            {/if}
            <div class="mt-2 h-1 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
              <div class="h-full rounded-full {partial ? 'bg-amber-500' : 'bg-stone-900 dark:bg-stone-100'} transition-all" style="width: {pct}%"></div>
            </div>
            {#if partial}
              <p class="mono mt-1 text-[10px] uppercase tracking-[0.14em] text-amber-700 dark:text-amber-200">{bd.partial} {$t('partial_blocks')}</p>
            {/if}
          </div>
        </a>
      {/each}
      {/each}
    </div>
  </section>

  <!-- FILEIRA: rever (só depois do primeiro bloco feito) -->
  {#if doneRow.length > 0}
    <section class="mt-3 mb-2" aria-label={$locale === 'pt' ? 'Rever blocos' : 'Watch again'}>
      <div class="flex items-center justify-between gap-2 px-1">
        <h2 class="font-bold text-lg sm:text-xl">{$locale === 'pt' ? 'Rever blocos' : 'Watch again'}</h2>
        <div class="hidden sm:flex items-center gap-2">
          <button
            type="button"
            on:click={() => nudge(railDone, -1)}
            aria-label={$t('scroll_left')}
            class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
          >‹</button>
          <button
            type="button"
            on:click={() => nudge(railDone, 1)}
            aria-label={$t('scroll_right')}
            class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
          >›</button>
        </div>
      </div>
      <div bind:this={railDone} use:dragscroll class="rail mt-2 flex gap-3 overflow-x-auto pb-2 px-1 cursor-grab active:cursor-grabbing select-none">
        {#each doneRow as bid}
          {@const b = getBlock($locale, bid)?.block}
          {@const pos = fieldPos(bid)}
          {@const f = FIELDS[pos]}
          {@const bFull = isBlockFull($progress, bid, counts[bid] ?? 0)}
          {@const bPartial = isBlockPartial($progress, bid, counts[bid] ?? 0)}
          {#if b && f}
            <a
              href="/bloco/{bid}"
              class="group relative w-52 sm:w-60 shrink-0 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl"
            >
              <div class="relative h-16 overflow-hidden bg-stone-200 dark:bg-stone-800">
                {#if b.cover?.src}
                  <img
                    src={b.cover.src}
                    alt=""
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                {/if}
                <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
                <span class="absolute left-2 top-2 w-7 h-7 rounded-lg grid place-items-center text-xs font-bold {bPartial
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-100'
                  : 'bg-stone-50 text-stone-950'}">{bFull ? '✓' : bPartial ? '◐' : '·'}</span>
                <span class="mono absolute left-2.5 bottom-2 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums">
                  C{pos} · {f[$locale].name}
                </span>
              </div>
              <div class="p-3">
                <p class="font-bold text-sm leading-snug truncate">{b.title}</p>
              </div>
            </a>
          {/if}
        {/each}
      </div>
    </section>
  {:else}
    <div class="mb-2"></div>
  {/if}
</div>
