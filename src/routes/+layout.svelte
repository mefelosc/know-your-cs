<script lang="ts">
  import 'katex/dist/katex.min.css';
  import '../app.css';
  import { locale, toggleLocale, t, tt } from '$lib/i18n';
  import { theme, toggleTheme } from '$lib/theme';
  import { resetProgress, progress, globalScore, isBlockDone } from '$lib/progress';
  import { orderedBlockIds, resourceCounts } from '$lib/curriculum';
  import { gamification, badgeToast, dismissToast, BADGES, levelForXp } from '$lib/gamification';
  import { browser } from '$app/environment';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { onDestroy } from 'svelte';
  import Lightbox from '$lib/components/Lightbox.svelte';
  import SearchPalette from '$lib/components/SearchPalette.svelte';
  import TourGuide from '$lib/components/TourGuide.svelte';
  import { applyDevParam } from '$lib/unlock';
  import { openTour } from '$lib/tour';
  import { soundEnabled, setSoundEnabled } from '$lib/scrolly';
  import { exportBackupFile, importBackupFile } from '$lib/backup';

  $: counts = resourceCounts($locale);
  $: allIds = orderedBlockIds($locale);
  $: gScore = globalScore($progress, allIds, counts);
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: totalCount = allIds.length;
  $: lvl = levelForXp($gamification.xp);
  $: lvlName = $locale === 'pt' ? lvl.pt : lvl.en;
  $: isJornada = $page.url.pathname.startsWith('/campo') || $page.url.pathname === '/campos';
  $: headerTip = `${tt($locale, 'header_level')} ${lvl.level} · ${lvlName} — ${$gamification.xp} ${tt($locale, 'header_xp')} · ${$gamification.streak} ${tt($locale, 'header_streak')} · ${gScore}%`;

  // `?dev=1` / `?dev=0` em qualquer página liga/desliga o controle do dono.
  // (O estado inicial já vem do localStorage; aqui só sincronizamos a URL.)
  let lastDevParam: string | null = null;
  // searchParams não existe durante o prerender: só leia no browser.
  $: devParam = browser ? $page.url.searchParams.get('dev') : null;
  $: if (browser && devParam !== lastDevParam) {
    lastDevParam = devParam;
    applyDevParam(devParam);
  }

  // Toast de conquista some sozinho: 5s após a última chegada.
  // (subscribe explícito de propósito: um `$:` leria toastTimer e
  // cada atribuição reagendaria o timer em loop, sem nunca dispensar.)
  let toastTimer: ReturnType<typeof setTimeout> | null = null;
  const stopToastWatch = badgeToast.subscribe((list) => {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    if (list.length > 0) {
      toastTimer = setTimeout(dismissToast, 5000);
    }
  });

  // Menu ⚙ + confirmação em 2 cliques do reset + aviso do backup.
  let menuOpen = false;
  let menuWrapEl: HTMLElement | null = null;
  let resetArmed = false;
  let resetTimer: ReturnType<typeof setTimeout> | null = null;
  let backupMsg = '';
  let backupTimer: ReturnType<typeof setTimeout> | null = null;
  let importInputEl: HTMLInputElement | null = null;

  function showBackupMsg(msg: string) {
    backupMsg = msg;
    if (backupTimer) clearTimeout(backupTimer);
    backupTimer = setTimeout(() => {
      backupMsg = '';
    }, 4500);
  }

  function closeMenu() {
    menuOpen = false;
    disarmReset();
  }

  function disarmReset() {
    resetArmed = false;
    if (resetTimer) {
      clearTimeout(resetTimer);
      resetTimer = null;
    }
  }

  function onResetClick() {
    if (!resetArmed) {
      resetArmed = true;
      resetTimer = setTimeout(disarmReset, 4000);
      return;
    }
    disarmReset();
    menuOpen = false;
    resetProgress();
    goto('/');
  }

  function onExportClick() {
    menuOpen = false;
    showBackupMsg(exportBackupFile() ? tt($locale, 'backup_exported') : tt($locale, 'backup_failed'));
  }

  function onImportButton() {
    menuOpen = false;
    importInputEl?.click();
  }

  async function onImportFile(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const result = await importBackupFile(file);
    if (result.ok) {
      showBackupMsg(tt($locale, 'backup_imported'));
      setTimeout(() => {
        if (browser) window.location.reload();
      }, 700);
    } else {
      showBackupMsg(result.error);
    }
  }

  function onWindowClick(e: MouseEvent) {
    if (!menuOpen || !menuWrapEl) return;
    if (!menuWrapEl.contains(e.target as Node)) closeMenu();
  }

  function onWindowKey(e: KeyboardEvent) {
    if (e.key === 'Escape' && menuOpen) closeMenu();
  }

  onDestroy(() => {
    stopToastWatch();
    if (toastTimer) clearTimeout(toastTimer);
    if (resetTimer) clearTimeout(resetTimer);
    if (backupTimer) clearTimeout(backupTimer);
  });
</script>

<svelte:window on:click={onWindowClick} on:keydown={onWindowKey} />

<div class="min-h-screen flex flex-col" style="background: var(--f-bg); color: var(--f-ink);">
  <a
    href="#conteudo"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
    style="background: var(--f-ink); color: var(--f-bg);"
  >{$t('skip_to_content')}</a>
  <header
    class="sticky top-0 z-40 border-b backdrop-blur-xl"
    style="height: var(--f-header-h); background: var(--f-header-bg); border-color: var(--f-border);"
  >
    <div class="h-full w-full max-w-[1240px] mx-auto px-3 sm:px-5 flex items-center gap-2 sm:gap-3">
      <a
        href="/"
        class="flex items-center gap-2 whitespace-nowrap shrink-0 hover:no-underline"
        style="color: var(--f-ink);"
        title="Know Your CS — Atlas da Computação"
        aria-label="Know Your CS"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
          <path d="M4 16V4" /><path d="M4 10h6" /><path d="M9.5 10 15 4.5" /><path d="M10 10l5.5 6" />
          <path d="M2.5 17.5h15" stroke-width="1.2" opacity="0.55" />
        </svg>
        <span class="f-display font-bold tracking-tight text-[15px] sm:text-[16px]">Know Your CS</span>
      </a>
      <nav class="flex items-center mr-auto shrink-0 self-stretch" aria-label="Know Your CS">
        <a
          href="/campos"
          aria-current={isJornada ? 'page' : undefined}
          class="relative inline-flex h-full items-center px-2 sm:px-2.5 text-[13.5px] font-medium whitespace-nowrap hover:no-underline"
          style="color: var(--f-ink); border-bottom: {isJornada ? '2px solid var(--f-accent)' : '2px solid transparent'};"
        >{$t('nav_path')}</a>
      </nav>

      <SearchPalette />

      <a
        href="/campos"
        class="group relative mono tabular-nums text-[12px] sm:text-[13px] font-medium px-1.5 sm:px-2 py-1.5 rounded-lg whitespace-nowrap shrink-0 hover:no-underline"
        style="color: var(--f-ink);"
        title={headerTip}
        aria-label={headerTip}
      >
        {doneCount}/{totalCount}
        <span
          class="pointer-events-none absolute right-0 top-[calc(100%+8px)] z-50 min-w-[180px] rounded-xl border px-3 py-2.5 text-left opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
          style="background: var(--f-surface); border-color: var(--f-border); color: var(--f-muted); font-family: var(--f-font-sans); font-size: 12px; line-height: 1.6;"
          role="tooltip"
        >
          <strong style="color: var(--f-ink);">{tt($locale, 'header_level')} {lvl.level} · {lvlName}</strong><br />
          {$gamification.xp} {tt($locale, 'header_xp')} · 🔥 {$gamification.streak} {tt($locale, 'header_streak')}<br />
          {doneCount}/{totalCount} {tt($locale, 'header_done_of')}
        </span>
      </a>

      <div class="relative" bind:this={menuWrapEl}>
        <button
          type="button"
          on:click={() => {
            menuOpen = !menuOpen;
            if (!menuOpen) disarmReset();
          }}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label={$t('menu_settings')}
          title={$t('menu_settings')}
          class="grid place-items-center w-[34px] h-[34px] rounded-full border text-[15px] leading-none"
          style="background: var(--f-surface-alt); border-color: var(--f-border); color: var(--f-ink);"
        >⚙</button>
        {#if menuOpen}
          <div
            role="menu"
            aria-label={$t('menu_settings')}
            class="f-drawer-in absolute right-0 top-[calc(100%+8px)] z-50 min-w-[252px] rounded-2xl border p-1.5 shadow-2xl"
            style="background: var(--f-surface); border-color: var(--f-border); box-shadow: var(--f-panel-shadow);"
          >
            <button type="button" role="menuitem" on:click={toggleTheme} class="flex w-full items-center justify-between gap-4 rounded-[9px] px-2.5 py-2 text-left text-[13.5px] font-medium hover:[background:var(--f-surface-alt)]" style="color: var(--f-ink);">
              <span>{$t('theme')}</span>
              <span class="mono text-[11.5px]" style="color: var(--f-muted);">{$theme === 'light' ? $t('menu_theme_light') : $t('menu_theme_dark')}</span>
            </button>
            <button type="button" role="menuitem" on:click={toggleLocale} class="flex w-full items-center justify-between gap-4 rounded-[9px] px-2.5 py-2 text-left text-[13.5px] font-medium hover:[background:var(--f-surface-alt)]" style="color: var(--f-ink);">
              <span>{$t('language')}</span>
              <span class="mono text-[11.5px]" style="color: var(--f-muted);">{$locale === 'pt' ? 'PT' : 'EN'}</span>
            </button>
            <button type="button" role="menuitem" on:click={() => setSoundEnabled(!$soundEnabled)} class="flex w-full items-center justify-between gap-4 rounded-[9px] px-2.5 py-2 text-left text-[13.5px] font-medium hover:[background:var(--f-surface-alt)]" style="color: var(--f-ink);">
              <span>{$t('menu_sound')}</span>
              <span class="mono text-[11.5px]" style="color: var(--f-muted);">{$soundEnabled ? $t('menu_sound_on') : $t('menu_sound_off')}</span>
            </button>
            <a href="/faq" role="menuitem" on:click={closeMenu} class="flex w-full items-center rounded-[9px] px-2.5 py-2 text-left text-[13.5px] font-medium hover:[background:var(--f-surface-alt)] hover:no-underline" style="color: var(--f-ink);">
              {$t('nav_faq')}
            </a>
            <div class="my-1.5 h-px mx-1" style="background: var(--f-border);" aria-hidden="true"></div>
            <button type="button" role="menuitem" on:click={onExportClick} class="flex w-full items-center rounded-[9px] px-2.5 py-2 text-left text-[13.5px] font-medium hover:[background:var(--f-surface-alt)]" style="color: var(--f-ink);">
              {$t('menu_export')}
            </button>
            <button type="button" role="menuitem" on:click={onImportButton} class="flex w-full items-center rounded-[9px] px-2.5 py-2 text-left text-[13.5px] font-medium hover:[background:var(--f-surface-alt)]" style="color: var(--f-ink);">
              {$t('menu_import')}
            </button>
            <input bind:this={importInputEl} type="file" accept="application/json,.json" class="sr-only" aria-hidden="true" tabindex="-1" on:change={onImportFile} />
            <button
              type="button"
              role="menuitem"
              on:click={() => {
                closeMenu();
                openTour();
              }}
              class="flex w-full items-center rounded-[9px] px-2.5 py-2 text-left text-[13.5px] font-medium hover:[background:var(--f-surface-alt)]"
              style="color: var(--f-ink);"
            >
              {$t('menu_tour')}
            </button>
            <div class="my-1.5 h-px mx-1" style="background: var(--f-border);" aria-hidden="true"></div>
            <button
              type="button"
              role="menuitem"
              on:click={onResetClick}
              class="flex w-full flex-col items-start rounded-[9px] px-2.5 py-2 text-left text-[13.5px] font-medium hover:[background:var(--f-surface-alt)]"
              style="color: {resetArmed ? 'var(--f-red, #d70015)' : 'var(--f-ink)'};"
            >
              <span>{resetArmed ? tt($locale, 'menu_reset_confirm') : $t('menu_reset')}</span>
              {#if resetArmed}
                <span class="text-[11.5px]" style="color: var(--f-muted);">{tt($locale, 'menu_reset_armed')}</span>
              {/if}
            </button>
          </div>
        {/if}
      </div>
    </div>
  </header>

  <main id="conteudo" class="flex-1">
    <slot />
  </main>

  <TourGuide />
  <Lightbox />

  {#if backupMsg}
    <div class="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 max-w-[calc(100vw-2rem)] rounded-full px-4 py-2.5 text-[13px] font-medium shadow-xl" role="status" style="background: var(--f-ink); color: var(--f-bg);">
      {backupMsg}
    </div>
  {/if}

  {#if $badgeToast.length}
    <div class="fixed bottom-4 right-4 z-40 grid gap-2 max-w-[280px]" role="status">
      {#each $badgeToast as id}
        {@const b = BADGES.find((x) => x.id === id)}
        {#if b}
          <button
            on:click={dismissToast}
            class="toast-in text-left rounded-2xl border glass px-4 py-3 shadow-lg"
            style="border-color: var(--f-border);"
          >
            <p class="mono text-[11px] uppercase tracking-[0.2em]" style="color: var(--f-muted);">
              {$locale === 'pt' ? '🏆 Conquista desbloqueada' : '🏆 Achievement unlocked'}
            </p>
            <p class="font-semibold text-sm mt-0.5">{b.emoji} {$locale === 'pt' ? b.pt : b.en}</p>
          </button>
        {/if}
      {/each}
    </div>
  {/if}

  <footer class="border-t mt-10" style="border-color: var(--f-border);">
    <div class="max-w-[1240px] mx-auto px-4 py-3 flex flex-wrap gap-x-4 gap-y-1 items-center justify-between text-[11.5px] leading-tight" style="color: var(--f-muted);">
      <p class="m-0">{$t('footer_note')} · <a href="/faq" class="hover:no-underline hover:opacity-80" style="color: var(--f-muted);">{$t('nav_faq')}</a></p>
      <p class="mono tabular-nums m-0">Know Your CS · v0.2.0 · MIT (local)</p>
    </div>
  </footer>
</div>
