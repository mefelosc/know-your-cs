<script lang="ts">
  import 'katex/dist/katex.min.css';
  import '../app.css';
  import { locale, toggleLocale, t } from '$lib/i18n';
  import { theme, toggleTheme } from '$lib/theme';
  import { resetProgress, progress, globalScore } from '$lib/progress';
  import { orderedBlockIds, resourceCounts } from '$lib/curriculum';
  import { gamification, badgeToast, dismissToast, BADGES } from '$lib/gamification';
  import { browser } from '$app/environment';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { onDestroy } from 'svelte';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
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
  onDestroy(() => {
    stopToastWatch();
    if (toastTimer) clearTimeout(toastTimer);
  });

  // Backup do progresso em JSON (piloto mantido): exporta/importa as chaves
  // kyc-* do localStorage; o aviso some sozinho como o toast de conquista.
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
  function onExportClick() {
    showBackupMsg(exportBackupFile() ? $t('backup_exported') : $t('backup_failed'));
  }
  function onImportFile(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    importBackupFile(file).then((result) => {
      if (result.ok) {
        showBackupMsg($t('backup_imported'));
        setTimeout(() => {
          if (browser) window.location.reload();
        }, 700);
      } else {
        showBackupMsg(result.error);
      }
    });
  }
</script>

<div class="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 flex flex-col transition-colors">
  <a
    href="#conteudo"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-stone-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-stone-100 dark:focus:text-stone-900"
  >{$t('skip_to_content')}</a>
  <header class="border-b border-stone-200 dark:border-stone-800 sticky top-0 z-20 bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur">
    <div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4 py-3 flex items-center gap-2 flex-wrap">
      <a href="/" class="flex items-center gap-2" title="Know Your CS — Atlas da Computação">
        <svg viewBox="0 0 32 32" class="w-8 h-8" aria-hidden="true">
          <rect width="32" height="32" rx="8" class="fill-stone-900 dark:fill-stone-100" />
          <path d="M16 5 L18.5 13.5 L27 16 L18.5 18.5 L16 27 L13.5 18.5 L5 16 L13.5 13.5 Z" class="fill-stone-50 dark:fill-stone-950" />
          <circle cx="16" cy="16" r="2.2" class="fill-stone-900 dark:fill-stone-100" />
        </svg>
        <span class="font-bold tracking-tight text-[15px]">KYCS</span>
      </a>
      <span class="mono hidden md:inline text-[11px] text-stone-600 dark:text-stone-400">{$locale === 'pt' ? 'jornada' : 'journey'}</span>
      {#if $gamification.streak > 0}
        <span class="rounded-full border border-stone-200 dark:border-stone-700 bg-white/70 dark:bg-stone-900 px-3 py-1 font-bold tabular-nums text-[13px] inline-flex items-center gap-1.5" title={$t('streak_title')}><span aria-hidden="true">🔥</span><span>{$gamification.streak}</span></span>
      {/if}
      <span class="rounded-full border border-stone-200 dark:border-stone-700 bg-white/70 dark:bg-stone-900 px-3 py-1 font-bold tabular-nums text-[13px] inline-flex items-center gap-1.5" title="XP"><span aria-hidden="true">⚡</span><span>{$gamification.xp}</span></span>
      <span class="flex-1 min-w-[100px]"><ProgressBar value={gScore} /></span>
      <span class="rounded-full border border-stone-200 dark:border-stone-700 bg-white/70 dark:bg-stone-900 px-3 py-1 font-bold tabular-nums text-[13px]">{gScore}%</span>
      <nav class="ml-auto flex flex-wrap justify-end items-center gap-1 text-sm max-w-full">
        <SearchPalette />
        <a href="/campos" aria-current={$page.url.pathname.startsWith('/campo') ? 'page' : undefined} class="px-3 py-2 rounded-md text-stone-600 hover:text-stone-950 hover:bg-stone-200/60 dark:text-stone-400 dark:hover:text-white dark:hover:bg-white/5 transition-colors">{$t('nav_path')}</a>
        <a href="/faq" aria-current={$page.url.pathname === '/faq' ? 'page' : undefined} class="px-3 py-2 rounded-md text-stone-600 hover:text-stone-950 hover:bg-stone-200/60 dark:text-stone-400 dark:hover:text-white dark:hover:bg-white/5 transition-colors">{$t('nav_faq')}</a>
        <button
          type="button"
          on:click={openTour}
          data-tour-trigger
          class="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-md text-stone-600 hover:text-stone-950 hover:bg-stone-200/60 dark:text-stone-400 dark:hover:text-white dark:hover:bg-white/5 transition-colors"
          title={$t('tour_open')}
          aria-label={$t('tour_open')}
        >
          <span class="mono grid place-items-center w-5 h-5 rounded-full border border-stone-300 dark:border-stone-700 text-[11px] font-bold" aria-hidden="true">?</span>
          <span class="hidden sm:inline text-sm">{$t('tour_button')}</span>
        </button>
        <button
          on:click={toggleTheme}
          class="mono ml-1 w-9 h-9 rounded-md border border-stone-300 dark:border-stone-700 text-sm hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors"
          title={$t('theme')}
          aria-label={$t('theme')}
        >{$theme === 'light' ? '◐' : '◑'}</button>
        <button
          on:click={toggleLocale}
          class="mono ml-1 px-2.5 h-9 rounded-md border border-stone-300 dark:border-stone-700 text-xs font-bold hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors"
          title={$t('language')}
          aria-label={$t('language')}
        >{$locale === 'pt' ? 'BR' : 'EN'}</button>
        <button
          type="button"
          on:click={() => setSoundEnabled(!$soundEnabled)}
          aria-pressed={$soundEnabled}
          class="mono ml-1 w-9 h-9 rounded-md border border-stone-300 dark:border-stone-700 text-sm hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors {$soundEnabled ? '' : 'opacity-45'}"
          title={`${$t('menu_sound')}: ${$soundEnabled ? $t('menu_sound_on') : $t('menu_sound_off')}`}
          aria-label={`${$t('menu_sound')}: ${$soundEnabled ? $t('menu_sound_on') : $t('menu_sound_off')}`}
        >♪</button>
        <button
          type="button"
          on:click={onExportClick}
          class="mono ml-1 w-9 h-9 rounded-md border border-stone-300 dark:border-stone-700 text-sm hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors"
          title={$t('menu_export')}
          aria-label={$t('menu_export')}
        >⤓</button>
        <button
          type="button"
          on:click={() => importInputEl?.click()}
          class="mono ml-1 w-9 h-9 rounded-md border border-stone-300 dark:border-stone-700 text-sm hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors"
          title={$t('menu_import')}
          aria-label={$t('menu_import')}
        >⤒</button>
        <input bind:this={importInputEl} type="file" accept="application/json,.json" class="sr-only" aria-hidden="true" tabindex="-1" on:change={onImportFile} />
        <button
          on:click={() => { if (confirm($locale === 'pt' ? 'Apagar tudo e recomeçar do zero?' : 'Wipe everything and start over?')) { resetProgress(); goto('/'); } }}
          title={$t('reset')}
          aria-label={$t('reset')}
          class="mono w-9 h-9 rounded-md text-stone-600 dark:text-stone-400 hover:text-red-600 dark:hover:text-red-300 text-sm"
        >↺</button>
      </nav>
    </div>
  </header>

  <main id="conteudo" class="flex-1">
    <slot />
  </main>

  <TourGuide />
  <Lightbox />

  {#if backupMsg}
    <div class="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 max-w-[calc(100vw-2rem)] rounded-full bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 px-4 py-2.5 text-[13px] font-medium shadow-xl" role="status">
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
            class="toast-in text-left rounded-2xl border border-stone-200 dark:border-stone-700 bg-[#faf6ee] dark:bg-stone-900 glass px-4 py-3 shadow-lg"
          >
            <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">
              {$locale === 'pt' ? '🏆 Conquista desbloqueada' : '🏆 Achievement unlocked'}
            </p>
            <p class="font-semibold text-sm mt-0.5">{b.emoji} {$locale === 'pt' ? b.pt : b.en}</p>
          </button>
        {/if}
      {/each}
    </div>
  {/if}

  {#if $page.url.pathname !== '/'}
  <footer class="border-t border-stone-200 dark:border-stone-800 mt-16">
    <div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4 py-6 flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between text-xs text-stone-600 dark:text-stone-400">
      <p>{$t('footer_note')}</p>
      <p class="mono tabular-nums">Know Your CS · v0.2.0 · MIT (local)</p>
    </div>
  </footer>
  {/if}
</div>
