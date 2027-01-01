<script lang="ts">
  import { onDestroy, tick } from 'svelte';
  import { goto } from '$app/navigation';
  import { browser } from '$app/environment';
  import { locale, t, tt } from '$lib/i18n';
  import { progress, isBlockFull } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { isFieldDone } from '$lib/fields';
  import { blockLock, fieldLock } from '$lib/unlock';
  import { devBypass } from '$lib/devMode';
  import { freeNav } from '$lib/freeNav';
  import { portal } from '$lib/portal';
  import { lockBodyScroll, unlockBodyScroll } from '$lib/lightbox';
  import {
    buildSearchIndex,
    buildFieldSearchIndex,
    searchIndex,
    searchFields,
    searchPaletteOpen
  } from '$lib/search';

  type Status = 'done' | 'open' | 'locked';

  interface PaletteRow {
    key: string;
    kind: 'field' | 'block';
    href: string;
    title: string;
    subtitle: string;
    status: Status;
    statusText: string;
    statusIcon: string;
  }

  let open = false;
  let query = '';
  let active = 0;
  let inputEl: HTMLInputElement | null = null;
  let triggerEl: HTMLButtonElement | null = null;
  let dialogEl: HTMLElement | null = null;

  $: counts = resourceCounts($locale);
  $: blockIndex = buildSearchIndex($locale);
  $: fieldIndex = buildFieldSearchIndex($locale);
  $: fieldHits = searchFields(fieldIndex, query, 4);
  $: blockHits = searchIndex(blockIndex, query, 10);

  // Status derivado de valores reativos (cadeado real + Navegação livre / $devBypass).
  $: unlockedAll = $freeNav || $devBypass;
  $: decoratedFields = fieldHits.map((f): PaletteRow => {
    const done = isFieldDone($progress, counts, f.id);
    const unlocked = fieldLock($progress, counts, f.id, unlockedAll).open;
    const status: Status = done ? 'done' : unlocked ? 'open' : 'locked';
    const statusText =
      status === 'done'
        ? tt($locale, 'done_label')
        : status === 'open'
          ? tt($locale, 'continue_here')
          : $locale === 'pt'
            ? 'Travado'
            : 'Locked';
    const statusIcon = status === 'done' ? '✓' : status === 'open' ? '→' : '🔒';
    return {
      key: `field-${f.id}`,
      kind: 'field',
      href: `/campo/${f.id}`,
      title: f.name,
      subtitle: f.tagline,
      status,
      statusText,
      statusIcon
    };
  });

  $: decoratedBlocks = blockHits.map((item): PaletteRow => {
    const n = counts[item.id] ?? 0;
    const done = isBlockFull($progress, item.id, n);
    const unlocked = blockLock($progress, counts, item.id, unlockedAll).open;
    const status: Status = done ? 'done' : unlocked ? 'open' : 'locked';
    const statusText =
      status === 'done'
        ? tt($locale, 'done_label')
        : status === 'open'
          ? tt($locale, 'continue_here')
          : $locale === 'pt'
            ? 'Travado'
            : 'Locked';
    const statusIcon = status === 'done' ? '✓' : status === 'open' ? '→' : '🔒';
    return {
      key: `block-${item.id}`,
      kind: 'block',
      href: `/bloco/${item.id}`,
      title: item.title,
      subtitle: item.fieldName,
      status,
      statusText,
      statusIcon
    };
  });

  $: flatRows = [...decoratedFields, ...decoratedBlocks];
  $: activeId = flatRows[active] ? `search-opt-${flatRows[active].key}` : undefined;

  async function openPalette() {
    open = true;
    searchPaletteOpen.set(true);
    await tick();
    inputEl?.focus();
  }

  async function closePalette() {
    open = false;
    searchPaletteOpen.set(false);
    await tick();
    triggerEl?.focus();
  }

  function togglePalette() {
    if (open) closePalette();
    else openPalette();
  }

  function go(href: string) {
    open = false;
    query = '';
    searchPaletteOpen.set(false);
    goto(href);
  }

  function onGlobalKey(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      togglePalette();
    }
  }

  async function moveActive(delta: 1 | -1) {
    if (!flatRows.length) return;
    active = (active + delta + flatRows.length) % flatRows.length;
    await tick();
    document.getElementById(`search-opt-${flatRows[active].key}`)?.scrollIntoView({ block: 'nearest' });
  }

  function onDialogKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveActive(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveActive(-1);
    } else if (e.key === 'Enter') {
      if (flatRows[active]) {
        e.preventDefault();
        go(flatRows[active].href);
      }
    } else if (e.key === 'Tab' && dialogEl) {
      const focusables = Array.from(
        dialogEl.querySelectorAll<HTMLElement>('input, a[href], button:not([disabled])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  let scrollLocked = false;
  $: if (browser) {
    if (open && !scrollLocked) {
      scrollLocked = true;
      lockBodyScroll();
    } else if (!open && scrollLocked) {
      scrollLocked = false;
      unlockBodyScroll();
    }
  }
  onDestroy(() => {
    if (browser) {
      if (scrollLocked) {
        scrollLocked = false;
        unlockBodyScroll();
      }
      searchPaletteOpen.set(false);
    }
  });
</script>

<svelte:window on:keydown={onGlobalKey} />

<button
  bind:this={triggerEl}
  type="button"
  on:click={openPalette}
  class="inline-flex items-center gap-2 rounded-md border border-stone-300 dark:border-stone-700 px-2.5 h-9 text-sm text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-white/5 hover:text-stone-950 dark:hover:text-white transition-colors"
  aria-label={$t('search_open')}
  title={$t('search_open')}
>
  <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <circle cx="11" cy="11" r="6"></circle>
    <path d="m16 16 4 4"></path>
  </svg>
  <span class="hidden sm:inline">{$t('search_open')}</span>
</button>

{#if open}
  <div
    use:portal
    class="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh]"
    role="dialog"
    aria-modal="true"
    aria-label={$t('search_open')}
    tabindex="-1"
    on:keydown={onDialogKey}
  >
    <button
      type="button"
      aria-label={tt($locale, 'start_modal_back')}
      class="absolute inset-0 bg-stone-950/65 backdrop-blur-sm cursor-default"
      on:click={closePalette}
    ></button>
    <div
      bind:this={dialogEl}
      class="relative w-full max-w-xl overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-700 bg-[#faf6ee] dark:bg-stone-900 shadow-2xl transition-shadow has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-amber-600/80 dark:has-[input:focus-visible]:ring-amber-200/75"
    >
      <input
        bind:this={inputEl}
        bind:value={query}
        on:input={() => (active = 0)}
        type="text"
        enterkeyhint="search"
        role="combobox"
        aria-expanded="true"
        aria-controls="search-results"
        aria-autocomplete="list"
        aria-activedescendant={activeId}
        placeholder={$t('search_placeholder')}
        class="w-full bg-transparent px-4 py-3.5 text-[0.9375rem] border-b border-stone-200 dark:border-stone-700 transition-colors focus-visible:outline-none focus-visible:border-amber-600/60 dark:focus-visible:border-amber-200/50"
      />
      <div id="search-results" role="listbox" aria-label={$t('search_open')} class="max-h-[58vh] overflow-y-auto py-1">
        {#if !query.trim()}
          <p class="px-4 py-3 text-sm text-stone-600 dark:text-stone-400">{$t('search_start')}</p>
        {:else if flatRows.length === 0}
          <p class="px-4 py-3 text-sm text-stone-600 dark:text-stone-400">{$t('search_empty')}</p>
        {:else}
          {#if decoratedFields.length > 0}
            <p class="mono px-4 pt-2 pb-1 text-[0.625rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
              {$locale === 'pt' ? 'Campos' : 'Fields'}
            </p>
            {#each decoratedFields as item, i (item.key)}
              <a
                id={`search-opt-${item.key}`}
                href={item.href}
                role="option"
                aria-selected={i === active}
                on:click={(e) => {
                  e.preventDefault();
                  go(item.href);
                }}
                on:mouseenter={() => (active = i)}
                class="flex items-center gap-3 px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-600 dark:focus-visible:ring-amber-200 {i === active
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'hover:bg-stone-200/60 dark:hover:bg-white/5'} {item.status === 'locked' && i !== active ? 'opacity-65' : ''}"
              >
                <span class="mono w-5 shrink-0 text-center text-sm {item.status === 'done' && i !== active ? 'text-emerald-600 dark:text-emerald-400' : ''}" aria-hidden="true">{item.statusIcon}</span>
                <span class="min-w-0 flex-1">
                  <span class="block text-sm font-semibold leading-snug truncate">{item.title}</span>
                  <span class="block text-[0.6875rem] truncate {i === active ? 'opacity-80' : 'text-stone-600 dark:text-stone-400'}">{item.subtitle}</span>
                </span>
                {#if item.status === 'locked'}
                  <span class="mono shrink-0 text-[0.625rem] uppercase tracking-[0.12em] {i === active ? 'opacity-80' : 'text-stone-500 dark:text-stone-400'}">{item.statusText}</span>
                {/if}
                <span class="sr-only">{item.statusText}</span>
              </a>
            {/each}
          {/if}

          {#if decoratedBlocks.length > 0}
            <p class="mono px-4 pt-2.5 pb-1 text-[0.625rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
              {$locale === 'pt' ? 'Blocos' : 'Blocks'}
            </p>
            {#each decoratedBlocks as item, bi (item.key)}
              {@const idx = decoratedFields.length + bi}
              <a
                id={`search-opt-${item.key}`}
                href={item.href}
                role="option"
                aria-selected={idx === active}
                on:click={(e) => {
                  e.preventDefault();
                  go(item.href);
                }}
                on:mouseenter={() => (active = idx)}
                class="flex items-center gap-3 px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-600 dark:focus-visible:ring-amber-200 {idx === active
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'hover:bg-stone-200/60 dark:hover:bg-white/5'} {item.status === 'locked' && idx !== active ? 'opacity-65' : ''}"
              >
                <span class="mono w-5 shrink-0 text-center text-sm {item.status === 'done' && idx !== active ? 'text-emerald-600 dark:text-emerald-400' : ''}" aria-hidden="true">{item.statusIcon}</span>
                <span class="min-w-0 flex-1">
                  <span class="block text-sm font-semibold leading-snug truncate">{item.title}</span>
                  <span class="block text-[0.6875rem] truncate {idx === active ? 'opacity-80' : 'text-stone-600 dark:text-stone-400'}">{item.subtitle}</span>
                </span>
                {#if item.status === 'locked'}
                  <span class="mono shrink-0 text-[0.625rem] uppercase tracking-[0.12em] {idx === active ? 'opacity-80' : 'text-stone-500 dark:text-stone-400'}">{item.statusText}</span>
                {/if}
                <span class="sr-only">{item.statusText}</span>
              </a>
            {/each}
          {/if}
        {/if}
      </div>
      <div class="mono flex items-center justify-between border-t border-stone-200 dark:border-stone-700 px-4 py-2 text-[0.625rem] uppercase tracking-[0.14em] text-stone-600 dark:text-stone-400">
        <span>Esc · ↑ ↓ · Enter</span>
        <span>✓ {$locale === 'pt' ? 'feito' : 'done'} · → {$locale === 'pt' ? 'aberto' : 'open'} · 🔒 {$locale === 'pt' ? 'travado' : 'locked'}</span>
      </div>
    </div>
  </div>
{/if}
