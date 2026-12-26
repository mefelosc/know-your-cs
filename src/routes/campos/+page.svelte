<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone, fieldBreakdown } from '$lib/progress';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { partLabel, partsInBlocks } from '$lib/layers';
  import {
    FIELDS,
    isFieldDone,
    fieldOrder,
    fieldLabel
  } from '$lib/fields';
  import { fieldLock, isOnDemandField, nextOpenBlock } from '$lib/unlock';
  import { onDestroy, onMount } from 'svelte';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneAll = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: doneFields = FIELDS.filter((s) => isFieldDone($progress, counts, s.id)).length;
  $: nextId = nextOpenBlock($progress, counts);
  $: nextField = FIELDS.find((s) => s.blockIds.includes(nextId ?? ''));
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;

  /**
   * A ESTRADA (2026-12-26): 32 campos em 7 Partes estritamente monotônicas
   * (0→31, Parte 0→6). Só o próximo campo destrava; Matemática (c1) fica aberta
   * sob demanda para consulta imediata; cada linha traz miniatura da capa do
   * campo para equilibrar clareza editorial e apelo visual.
   */
  $: rows = FIELDS.map((f) => {
    const bd = fieldBreakdown($progress, counts, f.blockIds);
    const done = bd.total > 0 && bd.done === bd.total;
    const lock = fieldLock($progress, counts, f.id);
    return {
      f,
      bd,
      done,
      lock,
      onDemand: isOnDemandField(f.id),
      hasProgress: bd.done > 0,
      isNext: nextField?.id === f.id,
      pct: bd.total ? Math.round((bd.done / bd.total) * 100) : 0
    };
  });

  $: parts = partsInBlocks(FIELDS).map((p) => {
    const fields = rows.filter((r) => r.f.part === p);
    const doneBlocks = fields.reduce((n, r) => n + r.bd.done, 0);
    const totalBlocks = fields.reduce((n, r) => n + r.bd.total, 0);
    return {
      p,
      label: partLabel(p, $locale),
      fields,
      doneBlocks,
      totalBlocks,
      pct: totalBlocks ? Math.round((doneBlocks / totalBlocks) * 100) : 0
    };
  });

  // Parte aberta por padrão: a do próximo passo e as que já têm progresso.
  $: openParts = new Set(
    nextField
      ? parts
          .filter((part) => part.fields.some((r) => r.isNext || r.hasProgress) || part.p === nextField.part)
          .map((part) => part.p)
      : parts.map((part) => part.p)
  );

  onMount(() => {
    const m = /^#part-(\d)$/.exec(window.location.hash);
    if (m) {
      const el = document.getElementById(`part-${m[1]}`);
      if (el instanceof HTMLDetailsElement) el.open = true;
      el?.scrollIntoView({ block: 'start' });
    }
  });

  $: if (typeof document !== 'undefined') document.documentElement.classList.add('kyc-campos');
  onDestroy(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('kyc-campos');
  });
</script>

<svelte:head>
  <title>Jornada · Know Your CS</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 pb-16">
  <header class="pt-8 sm:pt-10">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200 tabular-nums">
        {$locale === 'pt' ? 'Jornada' : 'Journey'} · {doneFields}/{FIELDS.length}
        {$locale === 'pt' ? 'campos' : 'fields'}{#if doneAll > 0} · {doneAll}/{allIds.length} {$t('topics')}{/if}
      </p>
      {#if doneAll > 0}
        <a
          href="/progresso"
          class="text-[13px] font-semibold underline underline-offset-4 text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
        >
          {$t('nav_progress')} →
        </a>
      {/if}
    </div>
    <h1 class="serif mt-1.5 text-4xl sm:text-5xl font-bold leading-[1.05]">{$locale === 'pt' ? 'O caminho' : 'The path'}</h1>
    <p class="mt-2.5 max-w-2xl text-[14px] leading-relaxed text-stone-600 dark:text-stone-400">
      {$locale === 'pt'
        ? 'Os 32 campos na ordem exata de dependência. Você vê o mapa inteiro; só o próximo passo abre — e Matemática (Campo 3) fica aberta sob demanda sempre que um bloco precisar dela.'
        : 'All 32 fields in true dependency order. You see the whole map; only the next step opens — and Mathematics (Field 3) stays open on demand whenever a block calls for it.'}
    </p>

    {#if nextId && nextBlock}
      <div class="mt-6 rounded-2xl border border-amber-500/40 bg-amber-500/[0.06] px-5 py-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <div class="min-w-0 flex-1">
          <p class="mono text-[10px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'Próximo passo' : 'Next step'}</p>
          <p class="mt-1 text-[15px] font-bold leading-snug">{nextBlock.title}</p>
          {#if nextField}
            <p class="mt-0.5 text-[12.5px] text-stone-600 dark:text-stone-400">{nextField[$locale].name}</p>
          {/if}
        </div>
        <a
          href={`/bloco/${nextId}`}
          class="shrink-0 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity"
        >
          {doneAll > 0 ? ($locale === 'pt' ? 'Continuar' : 'Continue') : ($locale === 'pt' ? 'Começar' : 'Start')} →
        </a>
      </div>
    {:else}
      <div class="mt-6 rounded-2xl border border-stone-900 dark:border-stone-100 px-5 py-4">
        <p class="font-bold">✓ {$locale === 'pt' ? 'Jornada inteira concluída.' : 'The whole journey is complete.'}</p>
        <p class="mt-1 text-[13px] text-stone-600 dark:text-stone-400">{$locale === 'pt'
          ? `Todos os ${FIELDS.length} campos e ${allIds.length} blocos fechados. Revisite o que quiser abaixo.`
          : `All ${FIELDS.length} fields and ${allIds.length} blocks closed. Revisit anything below.`}</p>
        <a
          href="/certificado"
          class="mt-3 inline-block rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
        >
          🏆 {$locale === 'pt' ? 'Ver certificado da Jornada' : 'See Journey certificate'}
        </a>
      </div>
    {/if}
  </header>

  <div class="mt-8 border-t border-stone-200 dark:border-stone-800">
    {#each parts as part (part.p)}
      <details id="part-{part.p}" open={openParts.has(part.p)} class="group border-b border-stone-200 dark:border-stone-800">
        <summary class="cursor-pointer list-none py-4 flex items-center gap-3 sm:gap-5 hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors px-1">
          <span class="serif text-xl sm:text-2xl font-bold leading-none tabular-nums text-amber-700 dark:text-amber-200 shrink-0" aria-hidden="true">{String(part.p).padStart(2, '0')}</span>
          <span class="min-w-0 flex-1">
            <span class="block text-[15px] sm:text-base font-semibold leading-snug">{part.label.split('· ')[1] ?? part.label}</span>
            <span class="mono mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
              <span>{part.fields.length} {$locale === 'pt' ? 'campos' : 'fields'}</span>
              <span>·</span>
              <span>{part.doneBlocks}/{part.totalBlocks} {$t('topics')}</span>
              {#if part.doneBlocks > 0}
                <span class="hidden sm:inline-block h-1.5 w-16 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800 align-middle" aria-hidden="true">
                  <span class="block h-full rounded-full bg-stone-900 dark:bg-stone-100" style="width: {part.pct}%"></span>
                </span>
              {/if}
            </span>
          </span>
          <span class="mono shrink-0 text-[11px] text-stone-400 dark:text-stone-500 transition-transform group-open:rotate-90" aria-hidden="true">▸</span>
        </summary>

        <ol class="pb-3 space-y-1">
          {#each part.fields as row (row.f.id)}
            {@const lbl = fieldLabel(row.f, $locale)}
            {#if row.done || row.lock.open}
              <li>
                <a
                  href={`/campo/${row.f.id}`}
                  class="group/row grid grid-cols-[4.75rem_minmax(0,1fr)_auto] sm:grid-cols-[5.75rem_minmax(0,1fr)_auto] items-center gap-x-3.5 sm:gap-x-4 rounded-2xl p-2 transition-colors hover:bg-stone-100/80 dark:hover:bg-white/5 {row.isNext ? 'bg-amber-500/[0.05] ring-1 ring-amber-500/30' : ''}"
                >
                  <div class="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-800">
                    <img
                      src={row.f.cover.src}
                      alt=""
                      loading="lazy"
                      class="h-full w-full object-cover transition-transform duration-300 group-hover/row:scale-[1.05]"
                    />
                    <div class="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent"></div>
                    <span class="mono absolute bottom-1 left-1.5 rounded bg-stone-950/75 px-1.5 py-0.5 text-[9.5px] font-bold tabular-nums text-stone-100">
                      {row.done ? '✓' : lbl.num}
                    </span>
                  </div>
                  <span class="min-w-0">
                    <span class="block text-[15px] font-semibold leading-snug group-hover/row:underline underline-offset-4">{lbl.title}</span>
                    <span class="mt-0.5 block line-clamp-2 text-[12.5px] leading-snug text-stone-600 dark:text-stone-400">{row.f[$locale].tagline}</span>
                  </span>
                  <span class="flex items-center gap-2 shrink-0 pr-1">
                    {#if row.isNext}
                      <span class="mono rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-950">{$locale === 'pt' ? 'Sua vez' : 'Your turn'}</span>
                    {:else if row.onDemand && !row.done}
                      <span class="mono rounded-full border border-stone-300 bg-white/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300">{$locale === 'pt' ? 'Sob demanda' : 'On demand'}</span>
                    {:else if row.hasProgress && !row.done}
                      <span class="mono rounded-full border border-amber-500/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-700 dark:text-amber-200 tabular-nums">{row.pct}%</span>
                    {:else if !row.done}
                      <span class="mono rounded-full border border-stone-300 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-600 dark:border-stone-700 dark:text-stone-400">{$locale === 'pt' ? 'Aberto' : 'Open'}</span>
                    {/if}
                    <span class="mono hidden sm:block text-[11px] tabular-nums text-stone-500 dark:text-stone-400">{row.bd.done}/{row.bd.total}</span>
                    <span aria-hidden="true" class="font-semibold text-amber-700 dark:text-amber-200">→</span>
                  </span>
                </a>
              </li>
            {:else}
              {@const missing = row.lock.missing.map((m) => fieldLabel(m, $locale))}
              <li>
                <div
                  class="grid grid-cols-[4.75rem_minmax(0,1fr)_auto] sm:grid-cols-[5.75rem_minmax(0,1fr)_auto] items-center gap-x-3.5 sm:gap-x-4 rounded-2xl p-2 opacity-60"
                  title={$locale === 'pt'
                    ? `Trava até concluir: ${missing.map((m) => m.title).join(', ')}`
                    : `Unlocks after: ${missing.map((m) => m.title).join(', ')}`}
                >
                  <div class="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-800">
                    <img
                      src={row.f.cover.src}
                      alt=""
                      loading="lazy"
                      class="h-full w-full object-cover grayscale opacity-60"
                    />
                    <div class="absolute inset-0 bg-stone-950/35"></div>
                    <span class="mono absolute bottom-1 left-1.5 rounded bg-stone-950/75 px-1.5 py-0.5 text-[9.5px] tabular-nums text-stone-200" aria-hidden="true">
                      🔒 {lbl.num}
                    </span>
                  </div>
                  <span class="min-w-0">
                    <span class="block text-[15px] font-semibold leading-snug">{lbl.title}</span>
                    <span class="mt-0.5 block line-clamp-2 text-[12.5px] leading-snug text-stone-600 dark:text-stone-400">
                      {$locale === 'pt' ? 'Abre após' : 'Unlocks after'} {missing.map((m) => `${$locale === 'pt' ? 'Campo' : 'Field'} ${m.num}`).join(' + ')}
                    </span>
                  </span>
                  <span class="hidden sm:block mono pr-1 text-[11px] tabular-nums text-stone-400 dark:text-stone-500">{row.bd.total} {$t('topics')}</span>
                </div>
              </li>
            {/if}
          {/each}
        </ol>
      </details>
    {/each}
  </div>
</div>
