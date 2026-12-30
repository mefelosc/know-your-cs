<script lang="ts">
  import type { BlockMastery } from '$lib/types';
  import type { Locale } from '$lib/i18n';
  import { renderInline as rt } from '$lib/richtext';

  export let mastery: BlockMastery;
  export let locale: Locale = 'pt';

  $: inProduction = mastery.inProduction[locale] ?? mastery.inProduction.pt;
  $: drills = mastery.drills[locale] ?? mastery.drills.pt;
  $: masteryCheck = mastery.masteryCheck[locale] ?? mastery.masteryCheck.pt;
</script>

<section
  id="como-dominar"
  class="scroll-mt-36 rounded-2xl border border-stone-200 bg-[#faf6ee]/70 p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900/40"
  aria-labelledby="mastery-heading"
>
  <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
    {locale === 'pt' ? 'Para ir além da leitura' : 'Beyond reading'}
  </p>
  <h3 id="mastery-heading" class="serif mt-1 text-[1.5rem] font-bold leading-tight text-stone-900 dark:text-stone-100">
    {locale === 'pt' ? 'Como dominar este tema na prática' : 'How to master this in practice'}
  </h3>

  <div class="mt-4 grid gap-3 sm:grid-cols-3">
    <div class="rounded-xl border border-stone-200/90 bg-white/80 p-4 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
        {locale === 'pt' ? 'Na vida real' : 'In real work'}
      </p>
      <p class="mt-2 text-[0.84375rem] leading-relaxed text-stone-700 dark:text-stone-300">
        {@html rt(inProduction)}
      </p>
    </div>

    <div class="rounded-xl border border-stone-200/90 bg-white/80 p-4 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
        {locale === 'pt' ? 'Treino em 3 níveis' : '3-level drill'}
      </p>
      <ol class="mt-2 list-decimal space-y-1.5 pl-4 text-[0.84375rem] leading-relaxed text-stone-700 dark:text-stone-300">
        {#each drills as drill}
          <li>{@html rt(drill)}</li>
        {/each}
      </ol>
    </div>

    <div class="rounded-xl border border-stone-200/90 bg-white/80 p-4 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
        {locale === 'pt' ? 'Você dominou quando…' : 'You mastered it when…'}
      </p>
      <p class="mt-2 text-[0.84375rem] leading-relaxed text-stone-700 dark:text-stone-300">
        {@html rt(masteryCheck)}
      </p>
    </div>
  </div>
</section>
