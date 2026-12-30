<script lang="ts">
  import { onDestroy } from 'svelte';
  import { tt, type Locale } from '$lib/i18n';
  import { codeLanguageLabel } from '$lib/code';

  export let code: string;
  export let language: string | undefined = undefined;
  export let locale: Locale = 'pt';

  $: label = codeLanguageLabel(language, code, locale);
  $: copyLabel = tt(locale, 'copy_code');
  $: copiedLabel = tt(locale, 'copied_code');

  let copied = false;
  let timer: ReturnType<typeof setTimeout> | null = null;

  async function writeClipboard(text: string): Promise<boolean> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // contexto inseguro ou permissão negada: cai no fallback
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }

  async function copy() {
    const ok = await writeClipboard(code);
    if (!ok) return;
    copied = true;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      copied = false;
      timer = null;
    }, 2000);
  }

  onDestroy(() => {
    if (timer) clearTimeout(timer);
  });
</script>

<div class="min-w-0 max-w-full overflow-hidden rounded-2xl bg-stone-900 text-stone-100 ring-1 ring-stone-900/10 dark:bg-black dark:border dark:border-stone-800">
  <div class="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-1.5">
    <span class="mono text-[0.625rem] uppercase tracking-[0.16em] text-stone-300">{label}</span>
    <button
      type="button"
      on:click={copy}
      class="mono rounded-md border border-white/20 px-2.5 py-1 text-[0.6875rem] font-semibold text-stone-100 hover:border-white/50 hover:bg-white/10 transition-colors"
      aria-label="{copyLabel} · {label}"
    >{copied ? copiedLabel : copyLabel}</button>
  </div>
  <pre class="mono overflow-x-auto px-5 py-4 text-[0.8125rem] leading-relaxed tabular-nums"><code>{code}</code></pre>
</div>
<span class="sr-only" role="status" aria-live="polite">{copied ? copiedLabel : ''}</span>
