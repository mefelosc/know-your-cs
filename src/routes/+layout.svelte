<script lang="ts">
  import '../app.css';
  import { locale, toggleLocale, t } from '$lib/i18n';
  import { theme, toggleTheme } from '$lib/theme';
  import { resetProgress, reviewMode, setReviewMode, consumeReviewParam } from '$lib/progress';
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';

  onMount(() => consumeReviewParam());
</script>

<div class="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 flex flex-col transition-colors">
  <header class="border-b border-stone-200 dark:border-stone-800 sticky top-0 z-20 bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur">
    <div class="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
      <a href="/" class="flex items-center gap-2.5">
        <span class="mono w-8 h-8 rounded-md bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 flex items-center justify-center text-xs font-bold">kyc</span>
        <span class="font-semibold tracking-tight text-[15px]">know-your-cs</span>
      </a>
      <nav class="ml-auto flex items-center gap-1 text-sm">
        <a href="/" class="px-3 py-2 rounded-md text-stone-600 hover:text-stone-950 hover:bg-stone-200/60 dark:text-stone-400 dark:hover:text-white dark:hover:bg-white/5 transition-colors">{$t('nav_path')}</a>
        <a href="/#areas" class="px-3 py-2 rounded-md text-stone-600 hover:text-stone-950 hover:bg-stone-200/60 dark:text-stone-400 dark:hover:text-white dark:hover:bg-white/5 transition-colors">{$t('nav_tracks')}</a>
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
        >{$locale === 'pt' ? 'PT' : 'EN'}</button>
        <button
          on:click={() => { if (confirm($locale === 'pt' ? 'Zerar todo o progresso local?' : 'Reset all local progress?')) { resetProgress(); goto('/'); } }}
          title={$t('reset')}
          class="mono w-9 h-9 rounded-md text-stone-400 hover:text-red-600 dark:hover:text-red-300 text-sm"
        >↺</button>
        {#if $reviewMode}
          <button
            on:click={() => setReviewMode(false)}
            title={$locale === 'pt' ? 'Sair do modo revisão (re-bloqueia as etapas)' : 'Exit review mode (re-locks steps)'}
            class="mono ml-1 px-2.5 h-9 rounded-md bg-amber-400 text-stone-950 text-xs font-bold hover:bg-amber-300 transition-colors"
          >{$locale === 'pt' ? 'REVISÃO ×' : 'REVIEW ×'}</button>
        {/if}
      </nav>
    </div>
  </header>

  <main class="flex-1">
    <slot />
  </main>

  <footer class="border-t border-stone-200 dark:border-stone-800 mt-16">
    <div class="max-w-4xl mx-auto px-4 py-6 flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between text-xs text-stone-500">
      <p>{$t('footer_note')}</p>
      <p class="mono tabular-nums">know-your-cs · v0.2.0 · MIT (local)</p>
    </div>
  </footer>
</div>
