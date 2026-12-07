<script lang="ts">
  import { onDestroy, onMount, tick } from 'svelte';
  import { get } from 'svelte/store';
  import { goto } from '$app/navigation';
  import { browser } from '$app/environment';
  import { locale, t, tt } from '$lib/i18n';
  import { progress, isBlockFull, isBlockPartial } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { isBlockOpen } from '$lib/fields';
  import { unlockAll } from '$lib/unlock';
  import { buildSearchIndex, searchIndex, searchPaletteOpen } from '$lib/search';
  import { tourOpen } from '$lib/tour';

  type Status = 'done' | 'partial' | 'open' | 'locked';

  let open = false;
  let query = '';
  let active = 0;
  let mac = false;
  let inputEl: HTMLInputElement | null = null;
  let triggerEl: HTMLButtonElement | null = null;
  let dialogEl: HTMLElement | null = null;

  onMount(() => {
    mac = /Mac|iPhone|iPad/.test(navigator.platform);
  });

  $: counts = resourceCounts($locale);
  $: index = buildSearchIndex($locale);
  $: results = searchIndex(index, query, 12);
  // Status derivado de valores reativos (nunca função que esconde estado no template).
  $: decorated = results.map((item) => {
    const n = counts[item.id] ?? 0;
    const status: Status = isBlockFull($progress, item.id, n)
      ? 'done'
      : isBlockPartial($progress, item.id, n)
        ? 'partial'
        : $unlockAll || isBlockOpen($progress, counts, item.id)
          ? 'open'
          : 'locked';
    const statusText =
      status === 'done'
        ? tt($locale, 'done_label')
        : status === 'partial'
          ? tt($locale, 'partial_label')
          : status === 'locked'
            ? tt($locale, 'locked')
            : tt($locale, 'continue_here');
    const statusIcon = status === 'done' ? '✓' : status === 'partial' ? '◐' : status === 'locked' ? '🔒' : '→';
    return { ...item, status, statusText, statusIcon };
  });
  $: activeId = decorated[active] ? `search-opt-${decorated[active].id}` : undefined;
  $: hint = mac ? '⌘K' : tt($locale, 'search_hint');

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

  function go(id: string) {
    open = false;
    query = '';
    searchPaletteOpen.set(false);
    goto(`/bloco/${id}`);
  }

  function onGlobalKey(e: KeyboardEvent) {
    // O tour tem prioridade enquanto está aberto (Esc/setas são dele).
    if (get(tourOpen)) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      togglePalette();
    }
  }

  async function moveActive(delta: 1 | -1) {
    if (!decorated.length) return;
    active = (active + delta + decorated.length) % decorated.length;
    await tick();
    document.getElementById(`search-opt-${decorated[active].id}`)?.scrollIntoView({ block: 'nearest' });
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
      if (decorated[active]) {
        e.preventDefault();
        go(decorated[active].id);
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

  $: if (browser) document.body.style.overflow = open ? 'hidden' : '';
  onDestroy(() => {
    if (browser) {
      document.body.style.overflow = '';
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
  title="{$t('search_open')} · {hint}"
>
  <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <circle cx="11" cy="11" r="6"></circle>
    <path d="m16 16 4 4"></path>
  </svg>
  <span class="hidden sm:inline">{$t('search_open')}</span>
  <kbd class="mono hidden md:inline rounded border border-stone-300 dark:border-stone-700 px-1.5 py-0.5 text-[10px] text-stone-600 dark:text-stone-400">{hint}</kbd>
</button>

{#if open}
  <div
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
      class="absolute inset-0 bg-black/50 cursor-default"
      on:click={closePalette}
    ></button>
    <div
      bind:this={dialogEl}
      class="relative w-full max-w-xl overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-700 bg-[#faf6ee] dark:bg-stone-900 shadow-2xl"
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
        class="w-full bg-transparent px-4 py-3.5 text-[15px] outline-none border-b border-stone-200 dark:border-stone-700"
      />
      <div id="search-results" role="listbox" aria-label={$t('search_open')} class="max-h-[58vh] overflow-y-auto py-1">
        {#if !query.trim()}
          <p class="px-4 py-3 text-sm text-stone-600 dark:text-stone-400">{$t('search_start')}</p>
        {:else if decorated.length === 0}
          <p class="px-4 py-3 text-sm text-stone-600 dark:text-stone-400">{$t('search_empty')}</p>
        {:else}
          {#each decorated as item, i (item.id)}
            <a
              id={`search-opt-${item.id}`}
              href={`/bloco/${item.id}`}
              role="option"
              aria-selected={i === active}
              on:click={(e) => {
                e.preventDefault();
                go(item.id);
              }}
              on:mouseenter={() => (active = i)}
              class="flex items-center gap-3 px-4 py-2.5 text-left transition-colors {i === active
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                : 'hover:bg-stone-200/60 dark:hover:bg-white/5'}"
            >
              <span class="mono w-5 shrink-0 text-center text-sm" aria-hidden="true">{item.statusIcon}</span>
              <span class="min-w-0">
                <span class="block text-sm font-semibold leading-snug">{item.title}</span>
                <span class="block text-[11px] {i === active ? 'opacity-80' : 'text-stone-600 dark:text-stone-400'}">{item.fieldName}</span>
              </span>
              <span class="sr-only">{item.statusText}</span>
            </a>
          {/each}
        {/if}
      </div>
      <p class="mono border-t border-stone-200 dark:border-stone-700 px-4 py-2 text-[10px] uppercase tracking-[0.14em] text-stone-600 dark:text-stone-400">
        Esc · ↑ ↓ · Enter
      </p>
    </div>
  </div>
{/if}
