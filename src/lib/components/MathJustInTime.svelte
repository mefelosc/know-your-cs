<script lang="ts">
  /**
   * TRILHO PARALELO DE MATEMÁTICA (v3).
   *
   * Dois lados da mesma relação, sem duplicar dado:
   * - bloco comum: "Matemática usada aqui" (o que este bloco cobra de `c1`);
   * - bloco de `c1`: "Onde você usa esta matemática" (quem o chama).
   *
   * A lista sai de `mathTrackLinks` (puro, testado em `mathjit.test.ts`): o
   * status usa a régua da conclusão e todo item é link (sem cadeado).
   */
  import { tt } from '$lib/i18n';
  import type { Locale } from '$lib/i18n';
  import { getOrderedBlocks, resourceCounts } from '$lib/curriculum';
  import { progress } from '$lib/progress';
  import { blockLock } from '$lib/unlock';
  import { devBypass } from '$lib/devMode';
  import { freeNav } from '$lib/freeNav';
  import { hasMathTrack, mathTrackLinks } from '$lib/mathjit';
  import type { MathLink } from '$lib/mathjit';

  export let blockId: string = '';
  export let locale: Locale = 'pt';

  $: counts = resourceCounts(locale);
  $: catalog = getOrderedBlocks(locale).map((entry) => entry.block);
  $: links = mathTrackLinks(blockId, catalog, counts, $progress);
  $: show = hasMathTrack(links);

  /** Rótulo do estado, já traduzido (o template não chama função). */
  function statusText(link: MathLink): string {
    if (link.mark === '✓') return tt(locale, 'math_jit_status_full');
    return tt(locale, 'math_jit_status_open');
  }

  $: unlockedAll = $freeNav || $devBypass;
  $: usesStatus = Object.fromEntries(links.uses.map((link) => [link.id, statusText(link)]));
  $: usedByRows = links.usedBy.map((link) => ({
    ...link,
    unlocked: blockLock($progress, counts, link.id, unlockedAll).open,
    statusText: statusText(link)
  }));
</script>

{#if show}
  <section
    class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5"
    aria-labelledby="math-jit-{blockId}"
  >
    <p class="mono text-[0.625rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">
      {links.uses.length ? tt(locale, 'math_jit_kicker') : tt(locale, 'math_jit_called_by_kicker')}
    </p>
    <h2 id="math-jit-{blockId}" class="serif text-base font-bold mt-1 leading-snug">
      {links.uses.length ? tt(locale, 'math_jit_title') : tt(locale, 'math_jit_called_by_title')}
    </h2>
    <p class="mt-1.5 text-[0.8125rem] leading-snug text-stone-600 dark:text-stone-400">
      {links.uses.length ? tt(locale, 'math_jit_body') : tt(locale, 'math_jit_called_by_body')}
    </p>

    {#if links.uses.length}
      <div class="mt-3 flex flex-wrap items-center gap-1.5">
        {#each links.uses as link (link.id)}
          <a
            href={`/bloco/${link.id}`}
            title={usesStatus[link.id]}
            class="max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words hover:ring-stone-500 transition-shadow"
          >
            <span aria-hidden="true">{link.mark}</span> {link.title}
          </a>
        {/each}
        <span class="mono text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
          {links.usesDone}/{links.uses.length} {tt(locale, 'math_jit_progress')}
        </span>
      </div>
    {/if}

    {#if usedByRows.length}
      <div class="mt-3 flex flex-wrap items-center gap-1.5">
        {#each usedByRows as link (link.id)}
          {#if link.unlocked}
            <a
              href={`/bloco/${link.id}`}
              title={link.statusText}
              class="max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words hover:ring-stone-500 transition-shadow"
            >
              <span aria-hidden="true">{link.mark}</span> {link.title}
            </a>
          {:else}
            <span
              title={locale === 'pt' ? 'Abre na sequência da Jornada' : 'Unlocks in Journey sequence'}
              class="max-w-full rounded-full border border-dashed border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words text-stone-500 dark:text-stone-400"
            >
              🔒 {link.title}
            </span>
          {/if}
        {/each}
        <span class="mono text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
          {links.usedByDone}/{links.usedBy.length} {tt(locale, 'math_jit_progress')}
        </span>
      </div>
    {/if}
  </section>
{/if}
