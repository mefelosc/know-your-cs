<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { FIELDS } from '$lib/fields';
  import Typewriter from '$lib/components/Typewriter.svelte';

  let showStartModal = false;

  $: counts = resourceCounts($locale);
  $: allIds = FIELDS.flatMap((s) => s.blockIds);
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: words =
    $locale === 'pt'
      ? ['fluência.', 'maestria.', 'autonomia.', 'certeza.', 'clareza.']
      : ['fluency.', 'mastery.', 'autonomy.', 'certainty.', 'clarity.'];

</script>

<svelte:head>
  <title>Know Your CS — Atlas da Computação</title>
</svelte:head>

<svelte:window on:keydown={(e) => { if (e.key === 'Escape') showStartModal = false; }} />

<!-- HERO (circuito) + BREVE HISTÓRIA + CTA: tudo em 1 viewport, sem scroll -->
<div class="max-w-4xl mx-auto px-4 min-h-[calc(100dvh-61px)] flex flex-col justify-center py-6">
<section>
  <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Know Your CS — Atlas da Computação' : 'Know Your CS — Atlas of Computing'}</p>
  <h1 class="serif text-4xl sm:text-5xl leading-[1.05] mt-2">
    {$t('circuit_title_a')}<br />{$t('circuit_title_b')}
    <Typewriter {words} />
  </h1>
  <p class="mt-3 text-stone-600 dark:text-stone-300 text-base max-w-2xl leading-relaxed">{$t('circuit_lede')}</p>
</section>

<section class="mt-5 grid gap-4 md:grid-cols-[1fr_280px] md:items-stretch">
  <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-4 sm:p-5">
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-2">{$t('brief_kicker')}</p>
    <div class="grid gap-2 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
      <p>{$t('brief_p1')}</p>
      <p>{$t('brief_p2')}</p>
      <p>{$t('brief_p3')}</p>
    </div>
    <button
      type="button"
      on:click={() => (showStartModal = true)}
      class="inline-block mt-3 text-sm font-semibold underline underline-offset-4 hover:opacity-80 cursor-pointer"
    >
      {$t('read_full_history')}
    </button>
  </div>
  <aside class="rounded-3xl bg-stone-200/60 text-stone-900 dark:bg-stone-900 dark:text-stone-100 ring-1 ring-stone-900/10 dark:ring-white/10 glass p-4 sm:p-5 text-center flex flex-col justify-center shadow-sm">
    <p class="mono text-[11px] uppercase tracking-[0.2em] opacity-70 tabular-nums">{FIELDS.length} {$locale === 'pt' ? 'campos' : 'fields'} · {allIds.length} {$t('topics')}</p>
    <h2 class="serif text-xl mt-1.5">{$locale === 'pt' ? 'Pronto para começar?' : 'Ready to start?'}</h2>
    <p class="text-[13px] opacity-80 mt-1.5 leading-relaxed">{$t('chapters_sub')}</p>
    <a
      href="/campos"
      class="inline-block mt-3 rounded-lg bg-stone-950 text-stone-50 dark:bg-stone-50 dark:text-stone-950 font-semibold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
    >
      {$t('start_circuit')}
    </a>
    <p class="mono text-xs opacity-70 tabular-nums mt-2.5">{doneCount}/{allIds.length} · {allIds.length ? Math.round((doneCount / allIds.length) * 100) : 0}%</p>
  </aside>
</section>

{#if showStartModal}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={$t('start_modal_title')}>
    <button type="button" aria-label={$t('start_modal_back')} class="absolute inset-0 bg-black/50 cursor-default" on:click={() => (showStartModal = false)}></button>
    <div class="relative rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-xl p-6 sm:p-7 max-w-sm text-center">
      <h2 class="serif text-xl font-bold">{$t('start_modal_title')}</h2>
      <p class="text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">{$t('start_modal_body')}</p>
      <div class="mt-5 flex gap-2 justify-center">
        <a
          href="/bloco/historia-da-computacao"
          class="inline-block rounded-lg bg-stone-950 text-stone-50 dark:bg-stone-50 dark:text-stone-950 font-semibold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
        >
          {$t('start_modal_go')}
        </a>
        <button
          type="button"
          on:click={() => (showStartModal = false)}
          class="inline-block rounded-lg ring-1 ring-stone-900/15 dark:ring-white/15 font-semibold text-sm px-6 py-3 hover:opacity-80 transition-opacity cursor-pointer"
        >
          {$t('start_modal_back')}
        </button>
      </div>
    </div>
  </div>
{/if}
</div>
