<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import {
    FIELDS,
    fieldScore,
    isFieldOpen,
    isFieldDone,
    isBlockOpen,
    fieldOrder,
    blockField
  } from '$lib/fields';
  import { reviewUnlock } from '$lib/unlock';
  import { dragscroll } from '$lib/dragscroll';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneAll = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: pctAll = allIds.length ? Math.round((doneAll / allIds.length) * 100) : 0;
  $: nextId = allIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));
  $: nextField = FIELDS.find((s) => s.blockIds.includes(nextId ?? ''));
  $: doneFields = FIELDS.filter((s) => isFieldDone($progress, counts, s.id)).length;

  // Vitrine: campo em destaque = campo atual (ou o último, com tudo feito).
  $: heroField = nextField ?? FIELDS[FIELDS.length - 1];
  $: heroIdx = FIELDS.indexOf(heroField);
  $: heroMeta = heroField[$locale];
  $: heroScore = fieldScore($progress, counts, heroField.id);
  $: heroPct = heroScore.total ? Math.round((heroScore.done / heroScore.total) * 100) : 0;
  $: heroBid = nextId ?? heroField.blockIds[heroField.blockIds.length - 1];
  $: heroBlock = getBlock($locale, heroBid)?.block;
  $: heroCover = heroBlock?.cover?.src ?? getBlock($locale, heroField.blockIds[0])?.block.cover?.src;

  // Fileira "continuar": próximos blocos abertos ainda não concluídos.
  $: upNext = allIds
    .filter((id) => !isBlockDone($progress, id, counts[id] ?? 0))
    .filter((id) => $reviewUnlock || isBlockOpen($progress, counts, id))
    .slice(0, 12);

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

  let railUp: HTMLElement | null = null;
  let railFields: HTMLElement | null = null;
  let railDone: HTMLElement | null = null;
</script>

<svelte:head>
  <title>Jornada · Know Your CS</title>
</svelte:head>

<div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4">
  <!-- VITRINE: o campo atual em cartaz, como capa de série -->
  <header class="pt-6 sm:pt-10">
    <div class="billboard-in relative overflow-hidden rounded-3xl bg-stone-950 text-stone-50 min-h-[380px] sm:min-h-[440px] flex">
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

      <div class="relative mt-auto w-full p-6 sm:p-10">
        <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70 tabular-nums">
          {$locale === 'pt' ? 'Jornada' : 'Journey'} · {$locale === 'pt' ? 'Campo' : 'Field'}
          {heroIdx + 1}/{FIELDS.length} · {doneFields}/{FIELDS.length}
          {$locale === 'pt' ? 'campos' : 'fields'} · {doneAll}/{allIds.length} {$t('topics')}
        </p>
        <h1 class="serif text-4xl sm:text-6xl leading-[1.02] mt-2 font-bold max-w-3xl">
          {heroMeta.name}
        </h1>
        <p class="mt-3 text-sm sm:text-base opacity-80 leading-relaxed max-w-2xl line-clamp-2">
          {heroMeta.tagline}
        </p>
        <div class="mt-5 flex flex-wrap items-center gap-3">
          {#if nextId && heroBlock}
            <a
              href="/bloco/{nextId}"
              class="rounded-xl bg-stone-50 text-stone-950 font-bold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
            >
              ▶ {doneAll > 0 ? ($locale === 'pt' ? 'Continuar' : 'Continue') : ($locale === 'pt' ? 'Começar' : 'Start')}
              · {heroBlock.title}
            </a>
          {/if}
          <a
            href="/campo/{heroField.id}"
            class="rounded-xl border border-stone-50/40 font-bold text-sm px-6 py-3 hover:bg-stone-50/10 transition-colors"
          >
            {heroScore.done === heroScore.total && heroScore.total > 0
              ? ($locale === 'pt' ? 'Revisar campo →' : 'Review field →')
              : ($locale === 'pt' ? 'Ver campo →' : 'Open field →')}
          </a>
          <span class="mono text-[11px] uppercase tracking-[0.15em] opacity-70 tabular-nums">
            {heroScore.done}/{heroScore.total} · {heroPct}%
          </span>
        </div>
        <div class="mt-5 flex items-center gap-1.5" aria-hidden="true">
          {#each FIELDS as s}
            {@const done = isFieldDone($progress, counts, s.id)}
            {@const isNext = nextField?.id === s.id}
            <span
              title={s[$locale].name}
              class="h-1.5 flex-1 rounded-full {done
                ? 'bg-stone-50'
                : isNext
                  ? 'bg-stone-50/50 animate-soft-pulse'
                  : 'bg-stone-50/20'}"
            ></span>
          {/each}
        </div>
      </div>
    </div>
  </header>

  <div class="mt-4 mb-2"><ReviewUnlock /></div>

  <!-- FILEIRA: continuar estudando -->
  {#if upNext.length > 0}
    <section class="mt-8" aria-label={$locale === 'pt' ? 'Continuar estudando' : 'Continue studying'}>
      <div class="flex items-center justify-between gap-2 px-1">
        <h2 class="font-bold text-lg sm:text-xl">
          {$locale === 'pt' ? 'Continuar estudando' : 'Continue studying'}
        </h2>
        <div class="hidden sm:flex items-center gap-2">
          <button
            type="button"
            on:click={() => nudge(railUp, -1)}
            aria-label="‹"
            class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
          >‹</button>
          <button
            type="button"
            on:click={() => nudge(railUp, 1)}
            aria-label="›"
            class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
          >›</button>
        </div>
      </div>
      <div bind:this={railUp} use:dragscroll class="rail mt-3 flex gap-3 overflow-x-auto pb-2 px-1 cursor-grab active:cursor-grabbing select-none">
        {#each upNext as bid, i}
          {@const b = getBlock($locale, bid)?.block}
          {@const pos = fieldPos(bid)}
          {@const f = FIELDS[pos]}
          {#if b && f}
            <a
              href="/bloco/{bid}"
              class="group relative w-60 sm:w-72 shrink-0 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl"
            >
              <div class="relative aspect-video overflow-hidden bg-stone-200 dark:bg-stone-800">
                {#if b.cover?.src}
                  <img
                    src={b.cover.src}
                    alt=""
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                {/if}
                <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
                <span class="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span class="w-12 h-12 rounded-full bg-stone-50 text-stone-950 grid place-items-center font-bold text-lg">▶</span>
                </span>
                <span class="mono absolute left-2.5 bottom-2 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums">
                  C{pos} · {i === 0 ? ($locale === 'pt' ? 'a seguir' : 'up next') : `${$locale === 'pt' ? 'Bloco' : 'Block'} ${(blockField(bid)?.blockIdx ?? 0) + 1}`}
                </span>
              </div>
              <div class="p-3">
                <p class="font-bold text-sm leading-snug truncate">{b.title}</p>
                <p class="mono mt-1 text-[11px] text-stone-500 truncate">{f[$locale].name}</p>
              </div>
            </a>
          {/if}
        {/each}
      </div>
    </section>
  {/if}

  <!-- FILEIRA: campos -->
  <section class="mt-8" aria-label={$locale === 'pt' ? 'Campos' : 'Fields'}>
    <div class="flex items-center justify-between gap-2 px-1">
      <h2 class="font-bold text-lg sm:text-xl">{$locale === 'pt' ? 'Campos' : 'Fields'}</h2>
      <div class="hidden sm:flex items-center gap-2">
        <button
          type="button"
          on:click={() => nudge(railFields, -1)}
          aria-label="‹"
          class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
        >‹</button>
        <button
          type="button"
          on:click={() => nudge(railFields, 1)}
          aria-label="›"
          class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
        >›</button>
      </div>
    </div>
    <div bind:this={railFields} use:dragscroll class="rail mt-3 flex gap-3 overflow-x-auto pb-2 px-1 cursor-grab active:cursor-grabbing select-none">
      {#each FIELDS as s, i}
        {@const open = $reviewUnlock || isFieldOpen($progress, counts, s.id)}
        {@const done = isFieldDone($progress, counts, s.id)}
        {@const isNext = !done && nextField?.id === s.id}
        {@const sc = fieldScore($progress, counts, s.id)}
        {@const pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0}
        {@const cover = fieldCover(s.id)}
        {@const meta = s[$locale]}
        <svelte:element
          this={open ? 'a' : 'div'}
          href={open ? `/campo/${s.id}` : undefined}
          class="group relative shrink-0 overflow-hidden rounded-2xl border {done
            ? 'border-stone-900 dark:border-stone-100'
            : 'border-stone-200 dark:border-stone-800'} {isNext ? 'w-72 sm:w-80' : 'w-56 sm:w-64'} bg-[#faf6ee] dark:bg-stone-900/40 glass transition-transform duration-200 {open
            ? 'hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl'
            : 'opacity-75'}"
        >
          <div class="relative aspect-video overflow-hidden bg-stone-200 dark:bg-stone-800">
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
            <span class="absolute left-2.5 top-2 w-9 h-9 rounded-xl grid place-items-center font-bold text-sm {done
              ? 'bg-stone-50 text-stone-950'
              : open
                ? 'bg-stone-950/70 text-stone-50 border border-stone-50/30'
                : 'bg-stone-950/70 text-stone-50 border border-stone-50/30'}">
              {done ? '✓' : open ? `C${i}` : '🔒'}
            </span>
            {#if open && !done}
              <span class="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span class="rounded-xl bg-stone-50 text-stone-950 font-bold text-xs px-4 py-2">
                  {$locale === 'pt' ? 'Abrir campo →' : 'Open field →'}
                </span>
              </span>
            {/if}
            <span class="mono absolute left-2.5 bottom-2 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums">
              {done ? ($locale === 'pt' ? 'Fechado' : 'Closed') : `${sc.done}/${sc.total} · ${pct}%`}
            </span>
          </div>
          <div class="p-3">
            <p class="font-bold text-sm leading-snug line-clamp-1">{meta.name}</p>
            <p class="mt-1 text-xs text-stone-500 line-clamp-1">{meta.tagline}</p>
            <div class="mt-2 h-1 rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
              <div class="h-full rounded-full bg-stone-900 dark:bg-stone-100 transition-all" style="width: {pct}%"></div>
            </div>
          </div>
        </svelte:element>
      {/each}
    </div>
  </section>

  <!-- FILEIRA: rever (só depois do primeiro bloco feito) -->
  {#if doneRow.length > 0}
    <section class="mt-8 mb-10" aria-label={$locale === 'pt' ? 'Rever blocos' : 'Watch again'}>
      <div class="flex items-center justify-between gap-2 px-1">
        <h2 class="font-bold text-lg sm:text-xl">{$locale === 'pt' ? 'Rever blocos' : 'Watch again'}</h2>
        <div class="hidden sm:flex items-center gap-2">
          <button
            type="button"
            on:click={() => nudge(railDone, -1)}
            aria-label="‹"
            class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
          >‹</button>
          <button
            type="button"
            on:click={() => nudge(railDone, 1)}
            aria-label="›"
            class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
          >›</button>
        </div>
      </div>
      <div bind:this={railDone} use:dragscroll class="rail mt-3 flex gap-3 overflow-x-auto pb-2 px-1 cursor-grab active:cursor-grabbing select-none">
        {#each doneRow as bid}
          {@const b = getBlock($locale, bid)?.block}
          {@const pos = fieldPos(bid)}
          {@const f = FIELDS[pos]}
          {#if b && f}
            <a
              href="/bloco/{bid}"
              class="group relative w-52 sm:w-60 shrink-0 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl"
            >
              <div class="relative aspect-video overflow-hidden bg-stone-200 dark:bg-stone-800">
                {#if b.cover?.src}
                  <img
                    src={b.cover.src}
                    alt=""
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                {/if}
                <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
                <span class="absolute left-2 top-2 w-7 h-7 rounded-lg grid place-items-center text-xs font-bold bg-stone-50 text-stone-950">✓</span>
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
    <div class="mb-10"></div>
  {/if}
</div>
