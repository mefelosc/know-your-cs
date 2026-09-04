<script lang="ts">
  import '../app.css';
  import { locale, toggleLocale, t } from '$lib/i18n';
  import { resetProgress } from '$lib/progress';
  import { goto } from '$app/navigation';

  function switchLang() {
    toggleLocale();
  }

  function doReset() {
    if (confirm($locale === 'pt' ? 'Zerar todo o progresso local?' : 'Reset all local progress?')) {
      resetProgress();
      goto('/');
    }
  }
</script>

<div class="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
  <div class="h-1 bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400"></div>
  <header class="border-b border-white/10 backdrop-blur sticky top-0 z-20 bg-slate-950/80">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
      <a href="/" class="flex items-center gap-2.5 group">
        <span class="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-lg font-black text-slate-950">⌁</span>
        <span class="leading-tight">
          <span class="block font-extrabold tracking-tight text-[15px]">know-your-cs</span>
          <span class="block text-[11px] text-slate-400">{$locale === 'pt' ? 'compile seu conhecimento' : 'compile your knowledge'}</span>
        </span>
      </a>
      <nav class="ml-auto flex items-center gap-1.5 text-sm">
        <a href="/" class="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors">{$t('nav_tracks')}</a>
        <a href="/diagnostic" class="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors">{$t('nav_diagnostic')}</a>
        <button
          on:click={switchLang}
          class="ml-1 px-3 py-2 rounded-lg border border-white/10 text-xs font-bold text-slate-200 hover:border-white/30 hover:bg-white/5 transition-all"
          title={$t('language')}
        >{$locale === 'pt' ? 'PT · EN' : 'EN · PT'}</button>
        <button on:click={doReset} title={$t('reset')} class="px-2.5 py-2 rounded-lg text-slate-500 hover:text-rose-300 hover:bg-white/5 text-xs">↺</button>
      </nav>
    </div>
  </header>

  <main class="flex-1">
    <slot />
  </main>

  <footer class="border-t border-white/10 mt-16">
    <div class="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between text-xs text-slate-500">
      <p>{$t('footer_note')}</p>
      <p class="tabular-nums">know-your-cs · v0.1.0 MVP · MIT (local)</p>
    </div>
  </footer>
</div>
