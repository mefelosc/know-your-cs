<script lang="ts">
  import { page } from '$app/stores';
  import { onDestroy } from 'svelte';
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { FIELDS, getField, fieldScore, fieldLabel, isFieldOpen, isFieldDone, isBlockOpen, unlockDependencies } from '$lib/fields';
  import { reviewUnlock } from '$lib/unlock';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';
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
  // Dependências reais do cadeado (unlockAfter). Mostra as que ainda faltam;
  // se todas já estão prontas, mostra a lista configurada mesmo assim.
  $: gateDeps = field ? unlockDependencies(field.id) : [];
  $: blockingDeps = gateDeps.filter((d) => !isFieldDone($progress, counts, d.id));
  $: shownDeps = blockingDeps.length ? blockingDeps : gateDeps;
  $: mainDep = shownDeps[0] ?? prev;
  $: nextOpen = next ? ($reviewUnlock || isFieldOpen($progress, counts, next.id)) : false;
  $: firstTodo = field?.blockIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));

  // Trilhas do campo costuradas na cadeia horizontal única (FieldChain).
  $: trilhas = field ? fieldTrilhasProgress($progress, counts, field.id) : [];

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
    {#if !open}
      <div class="mt-10 rounded-2xl border-2 border-dashed border-stone-300 dark:border-stone-700 p-8 sm:p-12 text-center">
        <p class="text-4xl">🔒</p>
        <h1 class="serif text-3xl sm:text-4xl mt-3">{field[$locale].name} {$t('gate_locked')}</h1>
        <p class="text-stone-600 dark:text-stone-400 mt-3 max-w-xl mx-auto">
          {$t('gate_body_a')}
          {#if shownDeps.length}
            {#each shownDeps as dep, i}<strong>{dep[$locale].name}</strong>{#if i < shownDeps.length - 1} · {/if}{/each}
          {:else if prev}
            <strong>{prev[$locale].name}</strong>
          {/if}
          {$t('gate_body_b')}
        </p>
        {#if gateDeps.length}
          <div class="mt-5">
            <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500">{$t('gate_unlock_after')}</p>
            <p class="mt-2 flex flex-wrap gap-2 justify-center">
              {#each gateDeps as dep}
                <a
                  href="/campo/{dep.id}"
                  class="rounded-full border border-stone-300 dark:border-stone-700 text-xs font-semibold px-3 py-1.5 hover:border-stone-500 transition-colors"
                >
                  ← {dep[$locale].name}
                </a>
              {/each}
            </p>
          </div>
        {/if}
        <p class="mt-6 flex flex-wrap gap-3 justify-center">
          {#if mainDep}
            <a
              href="/campo/{mainDep.id}"
              class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-3 hover:opacity-90 transition-opacity"
            >
              ← {mainDep[$locale].name}
            </a>
          {/if}
          <a href="/campos" class="rounded-lg border border-stone-300 dark:border-stone-700 font-semibold text-sm px-5 py-3 hover:opacity-80">
            {$t('back_chapters')}
          </a>
        </p>
        <p class="mt-4 flex justify-center"><ReviewUnlock /></p>
      </div>
    {:else}
      <a href="/campos" class="inline-block mt-1 text-[13px] text-stone-500 hover:text-stone-900 dark:hover:text-stone-100">{$t('back_chapters')}</a>

      <!-- BRIEFING DO CAMPO: capa como fundo do título (billboard, como na home) -->
      <header class="mt-2">
        <div class="relative overflow-hidden rounded-3xl bg-stone-950 text-stone-50 min-h-[140px] sm:min-h-[260px] flex">
          <img
            src={field.cover.src}
            alt={field.cover.alt[$locale]}
            style="object-position: {field.cover.pos ?? '50% 50%'}"
            class="absolute inset-0 h-full w-full object-cover opacity-[0.62]"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/42 to-stone-950/5"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-stone-950/62 via-transparent to-transparent"></div>

          <div class="relative mt-auto w-full p-4 sm:p-6">
            <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70 tabular-nums">
              {$t('briefing_kicker')} · {idx + 1}/{FIELDS.length} · {sc.done}/{sc.total} · {pct}%
            </p>
            <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-60 mt-1.5">
              {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
            </p>
            <h1 class="serif text-2xl sm:text-4xl mt-1 font-bold tracking-tight">{lbl.title}</h1>
            <p class="hidden sm:block text-sm opacity-80 mt-1 max-w-2xl leading-relaxed line-clamp-2">{field[$locale].tagline}</p>
            <p class="hidden sm:block mono text-[11px] opacity-60 mt-1 tabular-nums">{field[$locale].milestone}</p>
            <div class="mt-2 max-w-md"><ProgressBar value={pct} /></div>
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

      <FieldChain items={trilhas} {firstTodo} fieldDone={sc.done} fieldTotal={sc.total} />

      {#if sc.done === sc.total && sc.total > 0}
        <div class="mt-4 rounded-2xl border-2 border-stone-900 dark:border-stone-100 p-5 text-center">
          <p class="font-bold">✓ {$t('review_done')} · {field[$locale].name}</p>
        </div>
      {/if}

      <nav class="border-t border-stone-200 dark:border-stone-800 mt-1 pt-2 pb-1 flex items-center justify-between gap-3 text-sm">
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
