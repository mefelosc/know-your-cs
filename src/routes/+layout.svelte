<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import '@fontsource/instrument-serif/latin-400-italic.css';
  import '@fontsource/instrument-serif/latin-ext-400.css';
  import '@fontsource/instrument-serif/latin-ext-400-italic.css';
  import '@fontsource/plus-jakarta-sans/latin-400.css';
  import '@fontsource/plus-jakarta-sans/latin-500.css';
  import '@fontsource/plus-jakarta-sans/latin-600.css';
  import '@fontsource/plus-jakarta-sans/latin-700.css';
  import '@fontsource/plus-jakarta-sans/latin-ext-400.css';
  import '@fontsource/plus-jakarta-sans/latin-ext-500.css';
  import '@fontsource/plus-jakarta-sans/latin-ext-600.css';
  import '@fontsource/plus-jakarta-sans/latin-ext-700.css';
  import '@fontsource/ibm-plex-mono/latin-400.css';
  import '@fontsource/ibm-plex-mono/latin-500.css';
  import '@fontsource/ibm-plex-mono/latin-600.css';
  import '@fontsource/ibm-plex-mono/latin-ext-400.css';
  import '@fontsource/ibm-plex-mono/latin-ext-500.css';
  import '@fontsource/ibm-plex-mono/latin-ext-600.css';
  import 'katex/dist/katex.min.css';
  import '../app.css';
  import { locale, toggleLocale, t } from '$lib/i18n';
  import { theme, toggleTheme } from '$lib/theme';
  import { resetProgress, progress, globalScore, isBlockDone } from '$lib/progress';
  import { orderedBlockIds, resourceCounts, getOrderedBlocks } from '$lib/curriculum';
  import { formatMinutes, paceDays, remainingMinutes } from '$lib/tempo';
  import { gamification, badgeToast, dismissToast, BADGES } from '$lib/gamification';
  // Header enxuto (2026-12-13): tema/idioma/XP/streak moram no menu ⚙;
  // na barra ficam só logo, busca, navegação e o % (quando há progresso).
  import { browser } from '$app/environment';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { onDestroy } from 'svelte';
  import Lightbox from '$lib/components/Lightbox.svelte';
  import SearchPalette from '$lib/components/SearchPalette.svelte';
  import { readingMode, setReadingMode } from '$lib/readingMode';
  import { pathMode, setPathMode } from '$lib/pathMode';
  import { freeNav, toggleFreeNav } from '$lib/freeNav';
  import { quizAutoAdvance, setQuizAutoAdvance } from '$lib/quiz';
  import { exportBackupFile, importBackupFile } from '$lib/backup';
  import { loadLastBackup, requestPersistentStorage, shouldRemindBackup } from '$lib/storagePersist';
  import { DEV_AVAILABLE, devUnlocked, devBypass, toggleDevBypass } from '$lib/devMode';
  import { feedbackIssueUrl } from '$lib/site';

  $: counts = resourceCounts($locale);
  $: footerFeedbackHref = feedbackIssueUrl({ pathname: $page.url.pathname, locale: $locale });
  $: if (browser) document.documentElement.lang = $locale === 'pt' ? 'pt-BR' : 'en';
  $: if (browser) {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', $theme === 'dark' ? '#1c1917' : '#f5efe6');
  }
  $: allIds = orderedBlockIds($locale);
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: gScore = globalScore($progress, allIds, counts);
  let lastBackupIso: string | null = browser ? loadLastBackup() : null;
  $: if (browser && doneCount >= 1) void requestPersistentStorage();
  $: backupDue = shouldRemindBackup(doneCount, lastBackupIso);

  // Estimador de ritmo (menu ⚙): minutos de leitura + quiz dos blocos restantes.
  $: quizCounts = Object.fromEntries(getOrderedBlocks($locale).map((e) => [e.block.id, e.block.nq]));
  $: remainingIds = allIds.filter((id) => !isBlockDone($progress, id, counts[id] ?? 0));
  $: studyMinutesLeft = remainingMinutes(remainingIds, $locale, quizCounts);
  $: paceDays25 = paceDays(studyMinutesLeft, 25);
  $: paceDays60 = paceDays(studyMinutesLeft, 60);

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
    if (resetTimer) clearTimeout(resetTimer);
    if (backupTimer) clearTimeout(backupTimer);
  });

  // Menu ⚙ do header: tema/idioma, navegação, backup e reset agrupados (a fileira fica limpa).
  let menuOpen = false;
  let menuWrapEl: HTMLElement | null = null;
  let resetArmed = false;
  let resetTimer: ReturnType<typeof setTimeout> | null = null;
  function disarmReset() {
    resetArmed = false;
    if (resetTimer) clearTimeout(resetTimer);
  }
  function closeMenu() {
    menuOpen = false;
    disarmReset();
  }
  function onResetClick() {
    if (!resetArmed) {
      resetArmed = true;
      resetTimer = setTimeout(disarmReset, 4000);
      return;
    }
    closeMenu();
    resetProgress();
    goto('/');
  }
  function onWindowClick(e: MouseEvent) {
    if (menuOpen && menuWrapEl && !menuWrapEl.contains(e.target as Node)) closeMenu();
  }
  function onWindowKey(e: KeyboardEvent) {
    if (e.key === 'Escape' && menuOpen) closeMenu();
    if (DEV_AVAILABLE && $devUnlocked && e.altKey && e.shiftKey && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      goto('/dev');
    }
  }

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
    const ok = exportBackupFile();
    if (ok) lastBackupIso = loadLastBackup();
    showBackupMsg(ok ? $t('backup_exported') : $t('backup_failed'));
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

<svelte:window on:click={onWindowClick} on:keydown={onWindowKey} />

<div class="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 flex flex-col transition-colors">
  <a
    href="#conteudo"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-stone-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-stone-100 dark:focus:text-stone-900"
  >{$t('skip_to_content')}</a>
  <header class="kyc-header border-b border-stone-200 dark:border-stone-800 sticky top-0 z-20 bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur">
    <div class="max-w-6xl mx-auto px-2.5 sm:px-4 py-2.5 sm:py-3 flex items-center gap-1 sm:gap-2">
      <a
        href="/"
        class="flex items-center gap-1.5 sm:gap-2 shrink-0"
        title={$locale === 'pt' ? 'Know Your CS — Atlas da Computação' : 'Know Your CS — Computer Science Atlas'}
      >
        <svg viewBox="0 0 32 32" class="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
          <rect width="32" height="32" rx="8" class="fill-stone-900 dark:fill-stone-100" />
          <path d="M16 5 L18.5 13.5 L27 16 L18.5 18.5 L16 27 L13.5 18.5 L5 16 L13.5 13.5 Z" class="fill-stone-50 dark:fill-stone-950" />
          <circle cx="16" cy="16" r="2.2" class="fill-stone-900 dark:fill-stone-100" />
        </svg>
        <span class="font-bold tracking-tight text-[0.875rem] sm:text-[0.9375rem]">KYCS</span>
      </a>
      <span class="flex-1"></span>
      {#if DEV_AVAILABLE && $devUnlocked}
        <div
          class="inline-flex h-7 sm:h-8 items-center rounded-full border p-0.5 text-[0.625rem] sm:text-[0.6875rem] font-bold shrink-0 transition-colors {$devBypass
            ? 'border-amber-500/70 bg-amber-500/15 text-amber-900 dark:text-amber-200'
            : 'border-stone-300 bg-white/80 text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'}"
        >
          <a
            href="/dev"
            aria-current={$page.url.pathname === '/dev' ? 'page' : undefined}
            class="mono rounded-full px-1.5 sm:px-2 py-0.5 tracking-[0.1em] sm:tracking-[0.12em] transition-colors {$page.url.pathname === '/dev'
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950'
              : 'hover:text-stone-950 dark:hover:text-white'}"
            title={$locale === 'pt' ? 'Atlas Dev Explorer (Alt+Shift+D)' : 'Atlas Dev Explorer (Alt+Shift+D)'}
          >DEV</a>
          <button
            type="button"
            on:click={toggleDevBypass}
            aria-pressed={$devBypass}
            title={$devBypass
              ? ($locale === 'pt' ? 'Bypass ON (tudo aberto) — clique para ver como aluno' : 'Bypass ON (all unlocked) — click for learner view')
              : ($locale === 'pt' ? 'Bypass OFF (visão de aluno) — clique para destravar tudo' : 'Bypass OFF (learner view) — click to unlock all')}
            aria-label={$locale === 'pt' ? 'Alternar bypass de cadeado dev' : 'Toggle dev lock bypass'}
            class="grid h-5 w-5 sm:h-6 sm:w-6 place-items-center rounded-full text-[0.625rem] sm:text-[0.6875rem] transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          >{$devBypass ? '🔓' : '🔒'}</button>
        </div>
      {/if}
      {#if doneCount > 0}
        <a
          href="/progresso"
          aria-current={$page.url.pathname === '/progresso' ? 'page' : undefined}
          class="inline-flex items-center gap-1.5 rounded-full border border-stone-200 dark:border-stone-700 bg-white/70 dark:bg-stone-900 px-2 sm:px-3 py-0.5 sm:py-1 font-bold tabular-nums text-[0.75rem] sm:text-[0.8125rem] shrink-0 transition-colors hover:border-amber-500/70 {$page.url.pathname === '/progresso' ? 'border-stone-900 dark:border-stone-100' : ''}"
          title={$locale === 'pt' ? `Meu progresso · ${doneCount}/${allIds.length} blocos · XP ${$gamification.xp}` : `My progress · ${doneCount}/${allIds.length} blocks · XP ${$gamification.xp}`}
        >
          <span class="hidden sm:inline font-semibold text-[0.75rem] text-stone-600 dark:text-stone-300">{$t('nav_progress')}</span>
          <span>{gScore > 0 ? `${gScore}%` : `${doneCount}/${allIds.length}`}</span>
        </a>
      {/if}
      <nav class="flex items-center gap-0.5 sm:gap-1 text-[0.8125rem] sm:text-sm shrink-0">
        <SearchPalette />
        <a href="/campos" aria-current={$page.url.pathname.startsWith('/campo') ? 'page' : undefined} class="px-1.5 sm:px-3 py-1.5 sm:py-2 rounded-md text-stone-600 hover:text-stone-950 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:text-white dark:hover:bg-white/5 transition-colors">{$t('nav_path')}</a>
        <a href="/faq" aria-current={$page.url.pathname === '/faq' ? 'page' : undefined} class="px-1.5 sm:px-3 py-1.5 sm:py-2 rounded-md text-stone-600 hover:text-stone-950 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:text-white dark:hover:bg-white/5 transition-colors">{$t('nav_faq')}</a>
        <div class="ml-1 hidden sm:inline-flex h-9 items-center rounded-md border border-stone-300 p-0.5 text-[0.6875rem] font-semibold dark:border-stone-700" role="group" aria-label={$t('language')}>
          <button
            type="button"
            on:click={() => $locale !== 'pt' && toggleLocale()}
            aria-pressed={$locale === 'pt'}
            class="h-full rounded px-1.5 transition-colors {$locale === 'pt' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'}"
          >PT</button>
          <button
            type="button"
            on:click={() => $locale !== 'en' && toggleLocale()}
            aria-pressed={$locale === 'en'}
            class="h-full rounded px-1.5 transition-colors {$locale === 'en' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'}"
          >EN</button>
        </div>
        <div class="hidden sm:inline-flex h-9 items-center gap-0.5" role="group" aria-label={$t('theme')}>
          <button
            type="button"
            on:click={() => $theme === 'dark' && toggleTheme()}
            aria-pressed={$theme === 'light'}
            aria-label={$locale === 'pt' ? 'Tema claro' : 'Light theme'}
            title={$locale === 'pt' ? 'Tema claro' : 'Light theme'}
            class="grid h-9 w-8 place-items-center rounded-md transition-colors {$theme === 'light' ? 'text-stone-900 dark:text-stone-100' : 'text-stone-400 hover:text-stone-700 dark:text-stone-500 dark:hover:text-stone-300'}"
          >
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3.5" />
              <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          </button>
          <button
            type="button"
            on:click={() => $theme === 'light' && toggleTheme()}
            aria-pressed={$theme === 'dark'}
            aria-label={$locale === 'pt' ? 'Tema escuro' : 'Dark theme'}
            title={$locale === 'pt' ? 'Tema escuro' : 'Dark theme'}
            class="grid h-9 w-8 place-items-center rounded-md transition-colors {$theme === 'dark' ? 'text-stone-900 dark:text-stone-100' : 'text-stone-400 hover:text-stone-700 dark:text-stone-500 dark:hover:text-stone-300'}"
          >
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
            </svg>
          </button>
        </div>
        <div class="relative" bind:this={menuWrapEl}>
          <button
            type="button"
            on:click={() => (menuOpen = !menuOpen)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            class="mono relative ml-1 grid h-9 w-9 place-items-center rounded-md border border-stone-300 text-sm transition-colors hover:bg-stone-200/60 dark:border-stone-700 dark:hover:bg-white/5"
            title={backupDue ? ($locale === 'pt' ? 'Configurações (sugestão: faça backup do progresso)' : 'Settings (tip: back up your progress)') : ($locale === 'pt' ? 'Configurações' : 'Settings')}
            aria-label={$locale === 'pt' ? 'Configurações' : 'Settings'}
          >
            {#if backupDue}
              <span class="absolute right-1 top-1 h-2 w-2 rounded-full bg-amber-500" aria-hidden="true"></span>
            {/if}
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.64 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.08A1.7 1.7 0 0 0 10.11 3V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.08a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1.01Z" />
            </svg>
          </button>
          {#if menuOpen}
            <div
              role="menu"
              class="absolute right-0 top-[calc(100%+8px)] z-50 min-w-[264px] max-h-[calc(100vh-80px)] overflow-y-auto rounded-2xl border border-stone-200 bg-[#faf6ee] p-1.5 shadow-xl dark:border-stone-700 dark:bg-stone-900"
            >
              <p class="flex w-full items-center justify-between gap-4 px-2.5 py-2 text-[0.84375rem] font-medium text-stone-600 dark:text-stone-400">
                <span>⚡ XP · {$gamification.xp}</span>
                <span class="mono text-[0.71875rem] tabular-nums">{#if $gamification.streak > 0}🔥 {$gamification.streak} · {/if}{gScore}%</span>
              </p>
              <div class="px-2.5 pb-2 text-[0.75rem] leading-snug text-stone-600 dark:text-stone-400">
                <p class="mono text-[0.625rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
                  {$locale === 'pt' ? 'Ritmo' : 'Pace'}
                </p>
                {#if remainingIds.length === 0}
                  <p class="mt-0.5">{$locale === 'pt' ? 'Jornada concluída.' : 'Journey complete.'}</p>
                {:else}
                  <p class="mt-0.5 tabular-nums">
                    {$locale === 'pt'
                      ? `${remainingIds.length} blocos restantes · ≈ ${formatMinutes(studyMinutesLeft)} (leitura + quiz)`
                      : `${remainingIds.length} blocks left · ≈ ${formatMinutes(studyMinutesLeft)} (reading + quiz)`}
                  </p>
                  <p class="mt-0.5 tabular-nums text-[0.71875rem] text-stone-500 dark:text-stone-400">
                    {$locale === 'pt' ? `25 min/dia → ~${paceDays25} dias` : `25 min/day → ~${paceDays25} days`}
                  </p>
                  <p class="tabular-nums text-[0.71875rem] text-stone-500 dark:text-stone-400">
                    {$locale === 'pt' ? `1 h/dia → ~${paceDays60} dias` : `1 h/day → ~${paceDays60} days`}
                  </p>
                {/if}
              </div>
              <div class="my-1.5 h-px mx-1 bg-stone-200 dark:bg-stone-700" aria-hidden="true"></div>
              {#if doneCount > 0}
                <a
                  href="/progresso"
                  role="menuitem"
                  on:click={closeMenu}
                  class="flex w-full items-center justify-between gap-4 rounded-lg px-2.5 py-2 text-left text-[0.84375rem] font-semibold transition-colors hover:bg-stone-200/60 dark:hover:bg-white/5"
                >
                  <span>{$t('nav_progress')}</span>
                  <span aria-hidden="true" class="text-amber-700 dark:text-amber-200">→</span>
                </a>
              {/if}
              <a
                href="/diagnostico"
                role="menuitem"
                on:click={closeMenu}
                class="flex w-full items-center justify-between gap-4 rounded-lg px-2.5 py-2 text-left text-[0.84375rem] font-medium transition-colors hover:bg-stone-200/60 dark:hover:bg-white/5"
              >
                <span>{$locale === 'pt' ? 'Diagnóstico de lacunas' : 'Gap diagnostic'}</span>
                <span aria-hidden="true" class="text-stone-400 dark:text-stone-500">→</span>
              </a>
              <div class="my-1.5 h-px mx-1 bg-stone-200 dark:bg-stone-700" aria-hidden="true"></div>
              <div class="sm:hidden px-2.5 pb-2 pt-1 flex items-center justify-between gap-2">
                <div class="inline-flex h-8 items-center rounded-md border border-stone-300 p-0.5 text-[0.6875rem] font-semibold dark:border-stone-700" role="group" aria-label={$t('language')}>
                  <button
                    type="button"
                    on:click={() => $locale !== 'pt' && toggleLocale()}
                    aria-pressed={$locale === 'pt'}
                    class="h-full rounded px-2 transition-colors {$locale === 'pt' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-600 dark:text-stone-400'}"
                  >PT</button>
                  <button
                    type="button"
                    on:click={() => $locale !== 'en' && toggleLocale()}
                    aria-pressed={$locale === 'en'}
                    class="h-full rounded px-2 transition-colors {$locale === 'en' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-600 dark:text-stone-400'}"
                  >EN</button>
                </div>
                <button
                  type="button"
                  on:click={toggleTheme}
                  class="inline-flex h-8 items-center gap-1.5 rounded-md border border-stone-300 px-2.5 text-[0.75rem] font-medium text-stone-700 dark:border-stone-700 dark:text-stone-300"
                >
                  {$theme === 'dark' ? ($locale === 'pt' ? '☀ Claro' : '☀ Light') : ($locale === 'pt' ? '☾ Escuro' : '☾ Dark')}
                </button>
              </div>
              <div class="sm:hidden my-1 h-px mx-1 bg-stone-200 dark:bg-stone-700" aria-hidden="true"></div>
              <div class="px-2.5 pb-2">
                <p class="mono text-[0.625rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
                  {$t('menu_reading')}
                </p>
                <div class="mt-1.5 inline-flex w-full rounded-lg border border-stone-300 p-0.5 text-[0.75rem] font-semibold dark:border-stone-700" role="group" aria-label={$t('menu_reading')}>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={$readingMode === 'focus'}
                    on:click={() => setReadingMode('focus')}
                    class="flex-1 rounded-md px-2 py-1.5 transition-colors {$readingMode === 'focus'
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'}"
                  >{$t('menu_reading_focus')}</button>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={$readingMode === 'continuous'}
                    on:click={() => setReadingMode('continuous')}
                    class="flex-1 rounded-md px-2 py-1.5 transition-colors {$readingMode === 'continuous'
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'}"
                  >{$t('menu_reading_full')}</button>
                </div>
                <p class="mt-1.5 text-[0.71875rem] leading-snug text-stone-500 dark:text-stone-400">
                  {$readingMode === 'focus' ? $t('menu_reading_focus_hint') : $t('menu_reading_full_hint')}
                </p>
              </div>
              <div class="my-1.5 h-px mx-1 bg-stone-200 dark:bg-stone-700" aria-hidden="true"></div>
              <div class="px-2.5 pb-2">
                <p class="mono text-[0.625rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
                  {$t('menu_path_mode')}
                </p>
                <div class="mt-1.5 inline-flex w-full rounded-lg border border-stone-300 p-0.5 text-[0.75rem] font-semibold dark:border-stone-700" role="group" aria-label={$t('menu_path_mode')}>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={$pathMode === 'essential'}
                    on:click={() => setPathMode('essential')}
                    class="flex-1 rounded-md px-2 py-1.5 transition-colors {$pathMode === 'essential'
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'}"
                  >{$t('menu_path_essential')}</button>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={$pathMode === 'full'}
                    on:click={() => setPathMode('full')}
                    class="flex-1 rounded-md px-2 py-1.5 transition-colors {$pathMode === 'full'
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white'}"
                  >{$t('menu_path_full')}</button>
                </div>
                <p class="mt-1.5 text-[0.71875rem] leading-snug text-stone-500 dark:text-stone-400">
                  {$pathMode === 'essential' ? $t('menu_path_essential_hint') : $t('menu_path_full_hint')}
                </p>
              </div>
              <div class="my-1.5 h-px mx-1 bg-stone-200 dark:bg-stone-700" aria-hidden="true"></div>
              <div class="space-y-2 px-2.5 py-1">
                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={$freeNav}
                  on:click={toggleFreeNav}
                  class="flex w-full items-start justify-between gap-3 rounded-lg py-1 text-left transition-colors hover:opacity-90"
                >
                  <span class="min-w-0 flex-1">
                    <span class="block text-[0.8125rem] font-semibold leading-snug">
                      {$locale === 'pt' ? 'Navegação livre' : 'Free navigation'}
                    </span>
                    <span class="mt-0.5 block text-[0.6875rem] leading-snug text-stone-500 dark:text-stone-400">
                      {$locale === 'pt'
                        ? 'Abre todos os campos fora de ordem. Seu % real segue contando só 100% no quiz.'
                        : 'Unlocks every field out of order. Your real % still counts only 100% quizzes.'}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    class="mono mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.1em] {$freeNav
                      ? 'bg-amber-500 text-stone-950'
                      : 'border border-stone-300 text-stone-500 dark:border-stone-700 dark:text-stone-400'}"
                  >{$freeNav ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={$quizAutoAdvance}
                  on:click={() => setQuizAutoAdvance(!$quizAutoAdvance)}
                  class="flex w-full items-start justify-between gap-3 rounded-lg py-1 text-left transition-colors hover:opacity-90"
                >
                  <span class="min-w-0 flex-1">
                    <span class="block text-[0.8125rem] font-semibold leading-snug">
                      {$locale === 'pt' ? 'Auto-avanço no quiz' : 'Quiz auto-advance'}
                    </span>
                    <span class="mt-0.5 block text-[0.6875rem] leading-snug text-stone-500 dark:text-stone-400">
                      {$locale === 'pt'
                        ? 'Avança em 3,5 s ao acertar. Desligado por padrão para ler a explicação.'
                        : 'Advances in 3.5 s on correct answers. Off by default to read explanations.'}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    class="mono mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.1em] {$quizAutoAdvance
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'border border-stone-300 text-stone-500 dark:border-stone-700 dark:text-stone-400'}"
                  >{$quizAutoAdvance ? 'ON' : 'OFF'}</span>
                </button>
              </div>
              <div class="my-1.5 h-px mx-1 bg-stone-200 dark:bg-stone-700" aria-hidden="true"></div>
              {#if backupDue}
                <p class="mx-1.5 mb-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-[0.71875rem] leading-snug text-amber-900 dark:text-amber-200">
                  {$locale === 'pt'
                    ? 'Salve uma cópia do seu progresso em JSON para não depender só do navegador.'
                    : 'Save a JSON copy of your progress so you do not rely only on browser storage.'}
                </p>
              {/if}
              <p class="px-2.5 pb-1 text-[0.71875rem] leading-snug text-stone-500 dark:text-stone-400">
                {$t('menu_backup_hint')}
              </p>
              <button
                type="button"
                role="menuitem"
                on:click={onExportClick}
                class="flex w-full items-center justify-between gap-4 rounded-lg px-2.5 py-2 text-left text-[0.84375rem] font-medium transition-colors hover:bg-stone-200/60 dark:hover:bg-white/5"
              >
                <span>⤓ {$t('menu_export')}</span>
              </button>
              <button
                type="button"
                role="menuitem"
                on:click={() => importInputEl?.click()}
                class="flex w-full items-center justify-between gap-4 rounded-lg px-2.5 py-2 text-left text-[0.84375rem] font-medium transition-colors hover:bg-stone-200/60 dark:hover:bg-white/5"
              >
                <span>⤒ {$t('menu_import')}</span>
              </button>
              <div class="my-1.5 h-px mx-1 bg-stone-200 dark:bg-stone-700" aria-hidden="true"></div>
              <button
                type="button"
                role="menuitem"
                on:click={onResetClick}
                class="flex w-full flex-col items-start gap-0.5 rounded-lg px-2.5 py-2 text-left text-[0.84375rem] font-medium transition-colors hover:bg-stone-200/60 dark:hover:bg-white/5 {resetArmed ? 'text-red-700 dark:text-red-300' : ''}"
              >
                <span>↺ {resetArmed
                  ? $locale === 'pt'
                    ? 'Apagar tudo e recomeçar do zero?'
                    : 'Wipe everything and start over?'
                  : $locale === 'pt'
                    ? 'Zerar progresso'
                    : 'Reset progress'}</span>
                {#if resetArmed}
                  <span class="text-[0.71875rem] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Toque de novo para confirmar' : 'Tap again to confirm'}</span>
                {/if}
              </button>
            </div>
          {/if}
          <input bind:this={importInputEl} type="file" accept="application/json,.json" class="sr-only" aria-hidden="true" tabindex="-1" on:change={onImportFile} />
        </div>
      </nav>
    </div>
  </header>

  <main id="conteudo" class="flex-1">
    <slot />
  </main>

  <Lightbox />

  {#if backupMsg}
    <div class="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 max-w-[calc(100vw-2rem)] rounded-full bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 px-4 py-2.5 text-[0.8125rem] font-medium shadow-xl" role="status">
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
            <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">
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
    <div class="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between text-xs text-stone-600 dark:text-stone-400">
      <p>{$t('footer_note')}</p>
      <p class="mono tabular-nums flex flex-wrap items-center gap-x-2 gap-y-1">
        <span>Know Your CS · v1.0.0 · MIT</span>
        <span aria-hidden="true">·</span>
        <a
          href={footerFeedbackHref}
          target="_blank"
          rel="noreferrer"
          class="underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:decoration-stone-700 dark:hover:text-white"
        >
          {$locale === 'pt' ? 'Reportar problema' : 'Report an issue'}
        </a>
      </p>
    </div>
  </footer>
  {/if}
</div>
