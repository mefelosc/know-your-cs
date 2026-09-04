<script lang="ts">
  import { RANKS, getRank } from '$lib/ranks';
  import { locale } from '$lib/i18n';

  export let score: number;
  export let size: 'sm' | 'md' | 'lg' = 'md';

  $: rank = getRank(score);
  $: level = RANKS.findIndex((r) => r.id === rank.id) + 1;
  $: label = $locale === 'pt' ? rank.pt : rank.en;

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5'
  };
</script>

<span
  class="mono inline-flex items-center gap-2 rounded-md font-semibold border border-stone-300 bg-stone-100 text-stone-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 {sizes[size]}"
  title={($locale === 'pt' ? rank.description_pt : rank.description_en) + ` · ${Math.round(score)}%`}
>
  <span class="tabular-nums opacity-60">{String(level).padStart(2, '0')}/{String(RANKS.length).padStart(2, '0')}</span>
  <span>{label}</span>
  <span class="tabular-nums">· {Math.round(score)}%</span>
</span>
