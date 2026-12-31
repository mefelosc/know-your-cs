<script lang="ts">
  import { locale } from '$lib/i18n';
  import { FAQ, FAQ_PAGE } from '$lib/faq';
  import { normalizeSearch } from '$lib/search';
  import { DEFAULT_OG_IMAGE, canonicalUrl } from '$lib/site';

  const FAQ_CANONICAL = canonicalUrl('/faq');

  let query = '';

  type FaqToken =
    | { kind: 'text'; text: string }
    | { kind: 'bold'; text: string }
    | { kind: 'link'; text: string; href: string; external: boolean };

  /**
   * Parser mínimo do FAQ em tokens Svelte puros (sem {@html}, zero mismatch de
   * hidratação SSR PT → cliente EN e superfície XSS zero): reconhece
   * `[rótulo](/rota)`, `[rótulo](https://…)` e `**negrito**`.
   */
  const RE = /\[([^[\]]+)\]\((\/(?!\/)[^)\s]*|https:\/\/[^)\s]+)\)|\*\*([^*]+)\*\*/g;

  function parseFaq(texto: string): FaqToken[] {
    RE.lastIndex = 0;
    const out: FaqToken[] = [];
    let ultimo = 0;
    let m: RegExpExecArray | null;
    while ((m = RE.exec(texto)) !== null) {
      if (m.index > ultimo) out.push({ kind: 'text', text: texto.slice(ultimo, m.index) });
      if (m[1] !== undefined) {
        out.push({
          kind: 'link',
          text: m[1],
          href: m[2],
          external: m[2].startsWith('http')
        });
      } else {
        out.push({ kind: 'bold', text: m[3] });
      }
      ultimo = m.index + m[0].length;
    }
    if (ultimo < texto.length) out.push({ kind: 'text', text: texto.slice(ultimo) });
    return out;
  }

  $: normQ = normalizeSearch(query);
  $: tokens = normQ ? normQ.split(/[^\p{L}\p{N}]+/u).filter(Boolean) : [];
  $: filtered = FAQ.map((item, idx) => ({ item, idx })).filter(({ item }) => {
    if (!tokens.length) return true;
    const hay = normalizeSearch(`${item.q[$locale]} ${item.a[$locale].join(' ')}`);
    return tokens.every((tk) => hay.includes(tk));
  });
</script>

<svelte:head>
  <title>{FAQ_PAGE.title[$locale]} · Know Your CS</title>
  <link rel="canonical" href={FAQ_CANONICAL} />
  <meta name="description" content={FAQ_PAGE.lede[$locale]} />
  <meta property="og:title" content={`${FAQ_PAGE.title[$locale]} · Know Your CS`} />
  <meta property="og:description" content={FAQ_PAGE.lede[$locale]} />
  <meta property="og:url" content={FAQ_CANONICAL} />
  <meta property="og:image" content={DEFAULT_OG_IMAGE} />
  <meta name="twitter:title" content={`${FAQ_PAGE.title[$locale]} · Know Your CS`} />
  <meta name="twitter:description" content={FAQ_PAGE.lede[$locale]} />
  <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
</svelte:head>

<article class="max-w-3xl mx-auto px-4 pt-10 pb-8">
  <p class="mono text-[0.6875rem] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">FAQ</p>
  <h1 class="serif text-3xl sm:text-[2.5rem] font-bold leading-[1.1] mt-2">{FAQ_PAGE.title[$locale]}</h1>
  <p class="mt-3 text-[0.9375rem] leading-relaxed text-stone-700 dark:text-stone-300">{FAQ_PAGE.lede[$locale]}</p>

  <!-- Filtro instantâneo -->
  <div class="mt-6 flex items-center gap-2">
    <label class="relative flex-1">
      <span class="sr-only">{$locale === 'pt' ? 'Filtrar perguntas' : 'Filter questions'}</span>
      <input
        bind:value={query}
        type="search"
        placeholder={$locale === 'pt' ? 'Filtrar por palavra (ex.: quiz, offline, matemática, cadeado)…' : 'Filter by keyword (e.g., quiz, offline, math, lock)…'}
        class="w-full rounded-xl border border-stone-300 bg-transparent px-3.5 py-2.5 text-sm placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-700 dark:placeholder:text-stone-500 dark:focus-visible:ring-amber-300"
      />
    </label>
    {#if query.trim()}
      <button
        type="button"
        on:click={() => (query = '')}
        class="mono rounded-xl border border-stone-300 px-3 py-2.5 text-xs text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-white/5"
      >
        {$locale === 'pt' ? 'Limpar' : 'Clear'}
      </button>
    {/if}
  </div>
  {#if query.trim()}
    <p class="mono mt-2 text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
      {filtered.length} {$locale === 'pt' ? 'de' : 'of'} {FAQ.length} {$locale === 'pt' ? 'perguntas' : 'questions'}
    </p>
  {/if}

  <div class="mt-6 border-t border-stone-200 dark:border-stone-800">
    {#if filtered.length === 0}
      <p class="py-8 text-center text-sm text-stone-500 dark:text-stone-400">
        {$locale === 'pt' ? 'Nenhuma pergunta combina com essa busca.' : 'No question matches that search.'}
      </p>
    {:else}
      {#each filtered as { item, idx } (item.id)}
        <details open={Boolean(normQ)} class="group border-b border-stone-200 dark:border-stone-800">
          <summary
            class="flex items-start gap-3 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:text-stone-950 dark:hover:text-white transition-colors"
          >
            <span class="mono text-[0.6875rem] text-stone-400 dark:text-stone-500 pt-1 tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
            <span class="flex-1 font-semibold text-[0.9375rem] leading-snug">{item.q[$locale]}</span>
            <span
              class="mono text-stone-400 dark:text-stone-500 transition-transform duration-150 group-open:rotate-45"
              aria-hidden="true">+</span
            >
          </summary>
          <div class="pl-7 pb-5 space-y-3 text-[0.9375rem] leading-relaxed text-stone-700 dark:text-stone-300">
            {#each item.a[$locale] as paragrafo}
              <p>
                {#each parseFaq(paragrafo) as tok}
                  {#if tok.kind === 'link'}
                    <a
                      href={tok.href}
                      target={tok.external ? '_blank' : undefined}
                      rel={tok.external ? 'noreferrer' : undefined}
                      class="underline underline-offset-2 decoration-stone-400"
                    >{tok.text}</a>
                  {:else if tok.kind === 'bold'}
                    <strong class="font-semibold text-stone-900 dark:text-stone-100">{tok.text}</strong>
                  {:else}
                    {tok.text}
                  {/if}
                {/each}
              </p>
            {/each}
          </div>
        </details>
      {/each}
    {/if}
  </div>

  <p class="mt-6 text-sm text-stone-500 dark:text-stone-400">{FAQ_PAGE.closing[$locale]}</p>
</article>
