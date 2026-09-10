<script lang="ts">
  import { page } from '$app/stores';
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { FIELDS, getField, fieldScore, isFieldOpen, isFieldDone, isBlockOpen } from '$lib/fields';
  import { reviewUnlock } from '$lib/unlock';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';
  import { youtubeIdFromUrl } from '$lib/media';

  $: fieldId = $page.params.id ?? '';
  $: field = getField(fieldId);
  $: idx = FIELDS.findIndex((s) => s.id === fieldId);
  $: counts = resourceCounts($locale);
  $: open = field ? ($reviewUnlock || isFieldOpen($progress, counts, field.id)) : false;
  $: sc = field ? fieldScore($progress, counts, field.id) : { done: 0, total: 0 };
  $: pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0;
  $: prev = idx > 0 ? FIELDS[idx - 1] : null;
  $: next = idx >= 0 && idx < FIELDS.length - 1 ? FIELDS[idx + 1] : null;
  $: nextOpen = field ? next && isFieldDone($progress, counts, field.id) : false;
  $: firstTodo = field?.blockIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));

  $: docTitle = field ? `${field[$locale].name} · know-your-cs` : 'Jornada · know-your-cs';
</script>

<svelte:head>
  <title>{docTitle}</title>
</svelte:head>

{#if field}

  <div class="max-w-4xl mx-auto px-4">
    {#if !open && prev}
      <div class="mt-10 rounded-2xl border-2 border-dashed border-stone-300 dark:border-stone-700 p-8 sm:p-12 text-center">
        <p class="text-4xl">🔒</p>
        <h1 class="serif text-3xl sm:text-4xl mt-3">{field[$locale].name} {$t('gate_locked')}</h1>
        <p class="text-stone-600 dark:text-stone-400 mt-3 max-w-xl mx-auto">
          {$t('gate_body_a')}
          <strong>{prev[$locale].name}</strong>
          {$t('gate_body_b')}
        </p>
        <p class="mt-6 flex flex-wrap gap-3 justify-center">
          <a
            href="/campo/{prev.id}"
            class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-3 hover:opacity-90 transition-opacity"
          >
            ← {prev[$locale].name}
          </a>
          <a href="/campos" class="rounded-lg border border-stone-300 dark:border-stone-700 font-semibold text-sm px-5 py-3 hover:opacity-80">
            {$t('back_chapters')}
          </a>
        </p>
        <p class="mt-4 flex justify-center"><ReviewUnlock /></p>
      </div>
    {:else}
      <a href="/campos" class="inline-block mt-6 text-[13px] text-stone-500 hover:text-stone-900 dark:hover:text-stone-100">{$t('back_chapters')}</a>

      <!-- BRIEFING DO CAMPO -->
      <header class="mt-2 rounded-3xl hero-dark text-stone-50 dark:bg-[#eef3f6] dark:text-stone-950 p-6 sm:p-8">
        <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70 tabular-nums">
          {$t('briefing_kicker')} · {idx + 1}/{FIELDS.length} · {sc.done}/{sc.total} · {pct}%
        </p>
        <h1 class="serif text-3xl sm:text-4xl mt-2 font-bold">{field[$locale].name}</h1>
        <p class="text-[15px] opacity-80 mt-2 max-w-xl leading-relaxed">{field[$locale].tagline}</p>
        <div class="mt-4 max-w-md"><ProgressBar value={pct} /></div>
        <p class="mono mt-4 text-[11px] opacity-70">
          {$t('suggested_load')}: {sc.total} {$t('topics')} · {$t('exp_ritual')}
        </p>
      </header>

      <!-- TRILHA -->
      <ol class="mt-6 relative ml-3 sm:ml-6 border-l-2 border-stone-200 dark:border-stone-800 space-y-3 pb-2">
        {#each field.blockIds as bid, i}
          {@const block = getBlock($locale, bid)?.block}
          {@const done = isBlockDone($progress, bid, counts[bid] ?? 0)}
          {@const isOpen = $reviewUnlock || done || isBlockOpen($progress, counts, bid)}
          {@const isNow = isOpen && !done && bid === firstTodo}
          {#if block}
            <li class="pl-6 sm:pl-8 relative">
              <span
                class="absolute -left-[19px] top-4 w-9 h-9 rounded-full grid place-items-center text-sm font-bold border-2
                  {done
                  ? 'bg-stone-900 border-stone-900 text-white dark:bg-stone-100 dark:border-stone-100 dark:text-stone-900'
                  : isNow
                    ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-950 glass animate-soft-pulse'
                    : isOpen
                      ? 'border-stone-300 dark:border-stone-700 bg-[#faf6ee] dark:bg-stone-950 glass text-stone-400'
                      : 'border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 text-stone-400'}"
                aria-hidden="true"
              >
                {done ? '✓' : isNow ? '▶' : isOpen ? String(i + 1).padStart(2, '0') : '🔒'}
              </span>
              {#if isOpen}
                <a
                  href="/bloco/{bid}"
                  class="block rounded-2xl border-2 p-4 transition-colors {isNow ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-900/40' : done ? 'border-stone-200 dark:border-stone-800 bg-stone-100/50 dark:bg-white/[0.02]' : 'border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass hover:border-stone-400 dark:hover:border-stone-600'}"
                >
                  <span class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">
                    {$locale === 'pt' ? 'Bloco' : 'Block'} {i + 1}/{field.blockIds.length}{isNow ? ` · ${$locale === 'pt' ? 'sua vez' : 'your turn'}` : ''}
                  </span>
                  <span class="block font-bold text-[15px] sm:text-base leading-snug mt-0.5">{block.title}</span>
                  <span class="block text-[13px] text-stone-600 dark:text-stone-400 mt-1 leading-relaxed line-clamp-2">{block.why}</span>
                  <span class="mono flex flex-wrap gap-x-3 gap-y-1 mt-2 text-[11px] text-stone-500 tabular-nums">
                    <span>{counts[bid] ?? 0} {$locale === 'pt' ? 'recursos' : 'resources'}</span>
                    <span>{block.quiz.length} quiz</span>
                    <span class="ml-auto font-bold">{done ? '✓' : isNow ? '▶' : '→'}</span>
                  </span>
                </a>
                <!-- TESTE (só C0): primeiro vídeo do bloco embutido abaixo do título -->
                {#if field.id === 'c0' && block.videos.length}
                  {@const ytid = youtubeIdFromUrl(block.videos[0].url)}
                  {#if ytid}
                    <div class="mt-2 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-950">
                      <iframe
                        src="https://www.youtube-nocookie.com/embed/{ytid}"
                        title={block.videos[0].title}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; picture-in-picture"
                        allowfullscreen
                        class="block w-full aspect-video"
                      ></iframe>
                      <p class="px-3 py-2 text-xs text-stone-400 truncate">{block.videos[0].title}</p>
                    </div>
                  {/if}
                {/if}
              {:else}
                <span class="block rounded-2xl border border-stone-200 dark:border-stone-800 p-4 opacity-60" title={$t('unlock_hint')}>
                  <span class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">{$locale === 'pt' ? 'Bloco' : 'Block'} {i + 1}/{field.blockIds.length} · {$t('locked')}</span>
                  <span class="block font-bold text-[15px] mt-0.5">{block.title}</span>
                </span>
              {/if}
            </li>
          {/if}
        {/each}
      </ol>

      {#if sc.done === sc.total && sc.total > 0}
        <div class="mt-4 rounded-2xl border-2 border-stone-900 dark:border-stone-100 p-5 text-center">
          <p class="font-bold">✓ {$t('review_done')} — {field[$locale].name}</p>
        </div>
      {/if}

      <div class="mt-4 max-w-md mx-auto"><ProgressBar value={pct} /></div>

      <nav class="border-t border-stone-200 dark:border-stone-800 mt-6 pt-4 pb-2 flex items-center justify-between gap-3 text-sm">
        <span>{#if prev}<a href="/campo/{prev.id}" class="font-semibold hover:underline underline-offset-4">← {prev[$locale].name}</a>{:else}<a href="/campos" class="hover:underline underline-offset-4">{$t('back_chapters')}</a>{/if}</span>
        <span class="mono text-xs text-stone-500 tabular-nums">{sc.done}/{sc.total}</span>
        <span>
          {#if next}
            {#if nextOpen}
              <a href="/campo/{next.id}" class="font-semibold hover:underline underline-offset-4">{next[$locale].name} →</a>
            {:else}
              <span class="text-stone-400" title={$t('unlock_hint')}>🔒 {next[$locale].name}</span>
            {/if}
          {:else}
            <span class="text-stone-500">{$t('level_final')}</span>
          {/if}
        </span>
      </nav>
    {/if}
  </div>
{/if}
