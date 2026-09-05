<script lang="ts">
  import { page } from '$app/stores';
  import { locale, t } from '$lib/i18n';
  import { getArea, getOrderedTopics, resourceCounts } from '$lib/curriculum';
  import { progress, isTopicDone } from '$lib/progress';
  import ProgressBar from '$lib/components/ProgressBar.svelte';

  $: id = $page.params.id ?? '';
  $: area = getArea($locale, id);
  $: counts = resourceCounts($locale);
  $: tids = area?.topics.map((t) => t.id) ?? [];
  $: done = tids.filter((t) => isTopicDone($progress, t, counts[t] ?? 0)).length;
  $: ordered = getOrderedTopics($locale).filter((o) => o.area.id === id);
</script>

{#if !area}
  <div class="max-w-3xl mx-auto px-4 py-16 text-center">
    <p class="text-stone-500">Area not found.</p>
    <a href="/" class="text-sm font-semibold underline underline-offset-4">← home</a>
  </div>
{:else}
  <div class="max-w-3xl mx-auto px-4 pt-10 pb-8">
    <a href="/" class="mono text-xs text-stone-500 hover:underline underline-offset-4">← know-your-cs</a>
    <h1 class="text-3xl font-bold tracking-tight mt-3">{area.title}</h1>
    <p class="text-stone-500 text-sm mt-1">{area.tagline}</p>
    <p class="text-[15px] text-stone-600 dark:text-stone-400 leading-relaxed mt-3 max-w-2xl">{area.description}</p>
    <div class="mt-4 max-w-xl">
      <div class="flex justify-between mono text-xs text-stone-500 tabular-nums mb-1.5"><span>{done}/{tids.length}</span><span>{tids.length ? Math.round((done / tids.length) * 100) : 0}%</span></div>
      <ProgressBar value={tids.length ? Math.round((done / tids.length) * 100) : 0} />
    </div>

    <ol class="mt-8 relative border-l border-stone-200 dark:border-stone-800 ml-2 space-y-1">
      {#each ordered as o}
        {@const isDone = isTopicDone($progress, o.topic.id, counts[o.topic.id] ?? 0)}
        <li class="relative pl-8 py-2">
          <span class="absolute -left-[7px] top-3 w-3.5 h-3.5 rounded-full border-2 {isDone ? 'bg-stone-900 border-stone-900 dark:bg-stone-100 dark:border-stone-100' : 'border-stone-400 dark:border-stone-600 bg-transparent'}"></span>
          <a href="/topic/{o.topic.id}" class="group block">
            <span class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums mr-2">{String(o.index + 1).padStart(2, '0')}</span>
            <span class="text-[15px] font-medium group-hover:underline underline-offset-4 {isDone ? 'text-stone-500 line-through decoration-stone-300 dark:decoration-stone-700' : ''}">{o.topic.title}</span>
            <span class="block text-[13px] text-stone-500 mt-0.5 ml-9">{o.topic.why}</span>
          </a>
        </li>
      {/each}
    </ol>
  </div>
{/if}
