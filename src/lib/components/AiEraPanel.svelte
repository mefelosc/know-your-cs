<script lang="ts">
  import { renderInline as rt } from '$lib/richtext';

  export let text = '';
  export let asOf: string | undefined = undefined;
  export let locale: 'pt' | 'en' = 'pt';

  const MONTHS = {
    pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };

  function dateLabel(value: string | undefined, lang: 'pt' | 'en'): string {
    if (!value) return '';
    const [year, month] = value.split('-');
    const index = Number(month) - 1;
    if (!year || !Number.isInteger(index) || index < 0 || index > 11) return value;
    return `${MONTHS[lang][index]}/${year}`;
  }

  $: label = locale === 'pt' ? 'IA hoje' : 'AI today';
  $: updated = dateLabel(asOf, locale);
  $: caption =
    locale === 'pt'
      ? 'Leitura de 2026: como a IA muda este conceito, o que ela ainda não resolve e o que conferir.'
      : 'A 2026 reading: how AI changes this concept, what it still does not solve and what to check.';
</script>

{#if text}
  <section
    id="ia-hoje"
    aria-labelledby="ia-hoje-title"
    class="mt-12 clear-both scroll-mt-28 rounded-2xl border border-stone-200 bg-stone-100/60 p-5 dark:border-stone-800 dark:bg-white/[0.03]"
  >
    <div class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span class="text-sm leading-none text-amber-700 dark:text-amber-200" aria-hidden="true">✦</span>
      <h2 id="ia-hoje-title" class="mono text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
        {label}
      </h2>
      {#if updated}
        <span class="mono text-[0.625rem] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 tabular-nums">
          · {locale === 'pt' ? 'atualizado em' : 'updated'} {updated}
        </span>
      {/if}
    </div>
    <p class="mt-3 text-[0.9375rem] leading-relaxed text-stone-700 dark:text-stone-300">{@html rt(text)}</p>
    <p class="mt-3 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{caption}</p>
  </section>
{/if}
