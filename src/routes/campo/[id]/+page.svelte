<script lang="ts">
  import { page } from '$app/stores';
  import { onDestroy } from 'svelte';
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { FIELDS, getField, fieldScore, fieldLabel, isFieldOpen, isFieldDone, isBlockOpen } from '$lib/fields';
  import { reviewUnlock } from '$lib/unlock';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';
  import TrilhaRail from '$lib/components/TrilhaRail.svelte';
  import FieldChain from '$lib/components/FieldChain.svelte';
  import { fieldTrilhasProgress } from '$lib/trilhas';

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

  // Trilhas do campo: cada trilha vira uma fileira (componente TrilhaRail)
  // — ou um segmento da cadeia única (FieldChain, piloto no c0).
  $: trilhas = field ? fieldTrilhasProgress($progress, counts, field.id) : [];

  // Piloto da cadeia horizontal única: só o c0 usa FieldChain; os demais
  // campos seguem no TrilhaRail até o dono aprovar o piloto.
  const CHAIN_PILOT = new Set(['c0']);
  $: useChain = field ? CHAIN_PILOT.has(field.id) : false;

  function jumpToTrilha(id: string) {
    const el = useChain ? document.getElementById(`chain-${id}`) : document.getElementById(`trilha-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start', inline: useChain ? 'center' : 'nearest' });
  }

  $: docTitle = field ? `${field[$locale].name} · Know Your CS` : 'Jornada · Know Your CS';
  $: lbl = field ? fieldLabel(field, $locale) : { num: '', title: '' };

  // Campo cabe na viewport como o quiz: marca o html para o rodapé encostar.
  $: if (typeof document !== 'undefined') document.documentElement.classList.add('kyc-campo');
  onDestroy(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('kyc-campo');
  });
</script>

<svelte:head>
  <title>{docTitle}</title>
</svelte:head>

{#if field}

  <div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4">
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
      <a href="/campos" class="inline-block mt-4 text-[13px] text-stone-500 hover:text-stone-900 dark:hover:text-stone-100">{$t('back_chapters')}</a>

      <!-- BRIEFING DO CAMPO: capa como fundo do título (billboard, como na home) -->
      <header class="mt-2">
        <div class="relative overflow-hidden rounded-3xl bg-stone-950 text-stone-50 min-h-[270px] flex">
          <img
            src={field.cover.src}
            alt={field.cover.alt[$locale]}
            style="object-position: {field.cover.pos ?? '50% 50%'}"
            class="absolute inset-0 h-full w-full object-cover opacity-[0.62]"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/42 to-stone-950/5"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-stone-950/62 via-transparent to-transparent"></div>

          <div class="relative mt-auto w-full p-6 sm:p-8">
            <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70 tabular-nums">
              {$t('briefing_kicker')} · {idx + 1}/{FIELDS.length} · {sc.done}/{sc.total} · {pct}%
            </p>
            <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-60 mt-4">
              {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
            </p>
            <h1 class="serif text-4xl sm:text-5xl mt-1 font-bold tracking-tight">{lbl.title}</h1>
            <p class="text-[15px] opacity-80 mt-2 max-w-2xl leading-relaxed">{field[$locale].tagline}</p>
            <p class="mono text-[11px] opacity-60 mt-2 tabular-nums">{field[$locale].milestone}</p>
            <div class="mt-4 max-w-md"><ProgressBar value={pct} /></div>
            <p class="mono mt-3 text-[11px] opacity-70">
              {$t('suggested_load')}: {sc.total} {$t('topics')} · {$t('exp_ritual')}
            </p>
          </div>

          <a
            href={field.cover.creditUrl}
            target="_blank"
            rel="noreferrer"
            class="mono absolute bottom-2 right-3 max-w-[55%] text-right text-[9px] leading-tight text-white/55 underline underline-offset-2 hover:text-white/90"
          >
            {field.cover.credit}
          </a>
        </div>
      </header>

      <!-- TRILHAS estilo catálogo: uma fileira por trilha, com progresso e "sua vez" -->
      <div class="mt-8 flex items-end justify-between gap-3 px-1">
        <div>
          <h2 class="font-bold text-lg sm:text-xl">{$t('trilhas_title')}</h2>
          <p class="mono text-[11px] text-stone-500 tabular-nums">
            {trilhas.length} {$t('trilha_label').toLowerCase()}s · {sc.total} {$t('topics')}
          </p>
        </div>
      </div>

      <!-- Índice do campo: um chip por categoria, para pular direto sem rolar -->
      <div class="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
        {#each trilhas as item, i (item.trilha.id)}
          <button
            type="button"
            class="mono shrink-0 rounded-full border px-3 py-1 text-[11px] tabular-nums transition-colors
                   {item.total > 0 && item.done === item.total
                     ? 'border-emerald-500/60 text-emerald-700 dark:text-emerald-400'
                     : item.done > 0
                       ? 'border-stone-300 text-stone-700 dark:border-stone-700 dark:text-stone-300'
                       : 'border-stone-200 text-stone-400 dark:border-stone-800 dark:text-stone-600'}"
            on:click={() => jumpToTrilha(item.trilha.id)}
          >
            {item.trilha[$locale].name}
            <span class="opacity-70">{item.done}/{item.total}</span>
          </button>
        {/each}
      </div>

      {#if useChain}
        <FieldChain items={trilhas} {firstTodo} fieldDone={sc.done} fieldTotal={sc.total} />
      {:else}
        {#each trilhas as item, i (item.trilha.id)}
          <section id={`trilha-${item.trilha.id}`} class="scroll-mt-20">
            <TrilhaRail trilha={item.trilha} done={item.done} total={item.total} {firstTodo} order={i} />
          </section>
        {/each}
        <p class="mono mt-2 px-1 text-[11px] text-stone-400 dark:text-stone-600 tabular-nums">{$t('drag_explore')}</p>
      {/if}

      {#if sc.done === sc.total && sc.total > 0}
        <div class="mt-4 rounded-2xl border-2 border-stone-900 dark:border-stone-100 p-5 text-center">
          <p class="font-bold">✓ {$t('review_done')} · {field[$locale].name}</p>
        </div>
      {/if}

      <nav class="border-t border-stone-200 dark:border-stone-800 mt-4 pt-3 pb-1 flex items-center justify-between gap-3 text-sm">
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
