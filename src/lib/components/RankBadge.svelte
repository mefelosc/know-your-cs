<script lang="ts">
  import { getRank } from '$lib/ranks';
  import { locale } from '$lib/i18n';

  export let score: number;
  export let size: 'sm' | 'md' | 'lg' = 'md';

  $: rank = getRank(score);
  $: label = $locale === 'pt' ? rank.pt : rank.en;

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5'
  };
</script>

<span
  class="inline-flex items-center gap-1.5 rounded-full font-semibold border {sizes[size]}"
  style="color: {rank.color}; border-color: {rank.color}55; background: {rank.color}14"
  title={($locale === 'pt' ? rank.description_pt : rank.description_en) + ` · ${Math.round(score)}%`}
>
  <span class="w-1.5 h-1.5 rounded-full" style="background: {rank.color}"></span>
  {label} · {Math.round(score)}%
</span>
