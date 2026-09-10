<script lang="ts">
  import { locale } from '$lib/i18n';
  import { FAQ, FAQ_PAGE } from '$lib/faq';
  import { escapeHtml } from '$lib/richtext';

  /**
   * Renderização mínima do FAQ: escapa HTML e reconhece
   * `[rótulo](/rota)`, `[rótulo](https://…)` e `**negrito**`.
   * Só `/rota` interna (nunca `//`) e `https://` viram link — nada mais.
   */
  const RE = /\[([^[\]]+)\]\((\/(?!\/)[^)\s]*|https:\/\/[^)\s]+)\)|\*\*([^*]+)\*\*/g;

  function renderFaq(texto: string): string {
    RE.lastIndex = 0;
    const partes: string[] = [];
    let ultimo = 0;
    let m: RegExpExecArray | null;
    while ((m = RE.exec(texto)) !== null) {
      partes.push(escapeHtml(texto.slice(ultimo, m.index)));
      if (m[1] !== undefined) {
        const externo = m[2].startsWith('http');
        partes.push(
          `<a href="${escapeHtml(m[2])}"${externo ? ' target="_blank" rel="noreferrer"' : ''} class="underline underline-offset-2 decoration-stone-400">${escapeHtml(m[1])}</a>`
        );
      } else {
        partes.push(
          `<strong class="font-semibold text-stone-900 dark:text-stone-100">${escapeHtml(m[3])}</strong>`
        );
      }
      ultimo = m.index + m[0].length;
    }
    partes.push(escapeHtml(texto.slice(ultimo)));
    return partes.join('');
  }
</script>

<svelte:head>
  <title>{FAQ_PAGE.title[$locale]} · Know Your CS</title>
  <meta name="description" content={FAQ_PAGE.lede[$locale]} />
</svelte:head>

<article class="max-w-3xl mx-auto px-4 pt-10 pb-8">
  <p class="mono text-[11px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">FAQ</p>
  <h1 class="serif text-3xl sm:text-[2.5rem] font-bold leading-[1.1] mt-2">{FAQ_PAGE.title[$locale]}</h1>
  <p class="mt-3 text-[15px] leading-relaxed text-stone-700 dark:text-stone-300">{FAQ_PAGE.lede[$locale]}</p>

  <div class="mt-8 border-t border-stone-200 dark:border-stone-800">
    {#each FAQ as item, i}
      <details class="group border-b border-stone-200 dark:border-stone-800">
        <summary
          class="flex items-start gap-3 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:text-stone-950 dark:hover:text-white transition-colors"
        >
          <span class="mono text-[11px] text-stone-400 dark:text-stone-500 pt-1 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
          <span class="flex-1 font-semibold text-[15px] leading-snug">{item.q[$locale]}</span>
          <span
            class="mono text-stone-400 dark:text-stone-500 transition-transform duration-150 group-open:rotate-45"
            aria-hidden="true">+</span
          >
        </summary>
        <div class="pl-7 pb-5 space-y-3 text-[15px] leading-relaxed text-stone-700 dark:text-stone-300">
          <!-- {#key}: {@html} não re-renderiza sozinho na troca de idioma (SSR sai em PT).
               Fica DENTRO do details para o item aberto continuar aberto ao trocar a língua. -->
          {#key $locale}
            {#each item.a[$locale] as paragrafo}
              <p>{@html renderFaq(paragrafo)}</p>
            {/each}
          {/key}
        </div>
      </details>
    {/each}
  </div>

  <p class="mt-6 text-sm text-stone-500 dark:text-stone-400">{FAQ_PAGE.closing[$locale]}</p>
</article>
