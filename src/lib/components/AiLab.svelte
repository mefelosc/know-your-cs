<script lang="ts">
  /**
   * AI LAB enxuto (2026-12-10, pedido do dono): uma linha só — o prompt do
   * tema deste bloco, pronto para copiar e colar na IA do aluno. Sem modo,
   * sem contexto injetado, sem painel: o pedido é o `explainPrompt` do bloco
   * dentro de um convite socrático curto. (O motor rico anterior —
   * `aiLab.ts`, modos, contexto — foi removido junto: poluição.)
   */
  import type { Locale } from '$lib/i18n';

  export let explainPrompt: string = '';
  export let blockTitle: string = '';
  export let locale: Locale = 'pt';

  $: topic =
    (explainPrompt || '').trim() ||
    (locale === 'pt' ? `Estudar ${blockTitle}` : `Study ${blockTitle}`);
  $: promptLine =
    locale === 'pt'
      ? `Me ajude a dominar "${blockTitle}": ${topic} Faça eu explicar de volta em três frases, aponte o furo da minha explicação e me faça uma pergunta que eu ainda não sei responder.`
      : `Help me master "${blockTitle}": ${topic} Have me explain it back in three sentences, point out the hole in my explanation, and ask me one question I can't answer yet.`;

  let copied = false;
  let copyTimer: ReturnType<typeof setTimeout> | null = null;
  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(promptLine);
      copied = true;
    } catch {
      copied = false;
    }
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copied = false;
    }, 2000);
  }
</script>

<section
  id="ai-lab"
  class="scroll-mt-28 flex items-center gap-3 rounded-2xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm px-4 py-3"
  aria-label={locale === 'pt' ? 'Prompt sobre este bloco' : 'Prompt about this block'}
>
  <span aria-hidden="true" class="shrink-0 text-base">💬</span>
  <p
    class="min-w-0 flex-1 truncate text-sm text-stone-700 dark:text-stone-300"
    title={promptLine}
  >
    {promptLine}
  </p>
  <button
    type="button"
    on:click={copyPrompt}
    class="shrink-0 rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
  >
    {copied ? (locale === 'pt' ? 'Copiado ✓' : 'Copied ✓') : locale === 'pt' ? 'Copiar' : 'Copy'}
  </button>
</section>
