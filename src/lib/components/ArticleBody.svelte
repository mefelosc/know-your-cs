<script lang="ts">
  import type { ContentBlock } from '$lib/types';

  export let blocks: ContentBlock[] = [];
</script>

<div class="space-y-5 text-[15px] leading-relaxed">
  {#each blocks as b}
    {#if b.type === 'lede'}
      <p class="text-lg leading-relaxed text-stone-800 dark:text-stone-200">{b.text}</p>
    {:else if b.type === 'heading'}
      <h2 class="text-lg font-bold tracking-tight pt-2">{b.text}</h2>
    {:else if b.type === 'paragraph'}
      <p class="text-stone-700 dark:text-stone-300">{b.text}</p>
    {:else if b.type === 'list'}
      {#if b.ordered}
        <ol class="list-decimal ml-6 space-y-1.5 text-stone-700 dark:text-stone-300">
          {#each b.items as item}<li>{item}</li>{/each}
        </ol>
      {:else}
        <ul class="list-disc ml-6 space-y-1.5 text-stone-700 dark:text-stone-300">
          {#each b.items as item}<li>{item}</li>{/each}
        </ul>
      {/if}
    {:else if b.type === 'image'}
      <figure class="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800">
        <img src={b.src} alt={b.alt} loading="lazy" class="w-full object-cover bg-stone-200 dark:bg-stone-800" />
        <figcaption class="px-4 py-2.5 text-xs text-stone-500 bg-stone-100/70 dark:bg-white/[0.03]">
          {b.caption}
          {#if b.credit}
            <span class="opacity-80">
              · {b.creditUrl ? `<a href="${b.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${b.credit}</a>` : b.credit}
            </span>
          {/if}
        </figcaption>
      </figure>
    {:else if b.type === 'video'}
      <figure>
        <div class="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 aspect-video bg-stone-900">
          <iframe
            class="w-full h-full"
            src="https://www.youtube-nocookie.com/embed/{b.youtubeId}"
            title={b.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <figcaption class="pt-1.5 text-xs text-stone-500">
          🎬 <a class="underline underline-offset-2" href="https://www.youtube.com/watch?v={b.youtubeId}" target="_blank" rel="noreferrer">{b.title}</a>
        </figcaption>
      </figure>
    {:else if b.type === 'callout'}
      <aside class="rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-100/70 dark:bg-white/[0.03] px-4 py-3.5">
        {#if b.title}<p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-1">{b.title}</p>{/if}
        <p class="text-sm text-stone-700 dark:text-stone-300">{b.text}</p>
      </aside>
    {:else if b.type === 'code'}
      <pre class="mono rounded-xl bg-stone-900 text-stone-100 dark:bg-black dark:border dark:border-stone-800 px-4 py-3.5 text-[13px] leading-relaxed overflow-x-auto tabular-nums">{b.code}</pre>
    {/if}
  {/each}
</div>
