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
  import { fieldLock, nextOpenBlock } from '$lib/unlock';
  import { navigationMode } from '$lib/navigationMode';
  import { TRACKS, trackEntryField } from '$lib/tracks';
  import { onDestroy, onMount } from 'svelte';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneAll = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: doneFields = FIELDS.filter((s) => isFieldDone($progress, counts, s.id)).length;
  $: nextId = nextOpenBlock($progress, counts, $navigationMode);
  $: nextField = FIELDS.find((s) => s.blockIds.includes(nextId ?? ''));
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;

  /**
   * A ESTRADA (2026-12-13): cada campo é uma parada com estado explícito.
   * Só o próximo campo é clicável; concluídos podem ser revisitados; travados
   * aparecem como mapa (nome + por que estão fechados), sem abrir.
   */
  $: rows = FIELDS.map((f) => {
    const bd = fieldBreakdown($progress, counts, f.blockIds);
    const done = bd.total > 0 && bd.done === bd.total;
    const lock = fieldLock($progress, counts, f.id, $navigationMode);
    return {
      f,
      bd,
      done,
      lock,
      hasProgress: bd.done > 0,
      isNext: nextField?.id === f.id,
      pct: bd.total ? Math.round((bd.done / bd.total) * 100) : 0
    };
  });

  $: parts = partsInBlocks(FIELDS).map((p) => ({
    p,
    label: partLabel(p, $locale),
    fields: rows.filter((r) => r.f.part === p)
  }));

  // Parte aberta por padrão: a do próximo passo (e as que já têm progresso).
  // O resto fica recolhido — é mapa, não tarefa.
  $: openParts = new Set(
    nextField
      ? parts
          .filter((part) => part.fields.some((r) => r.isNext || r.hasProgress) || part.p === nextField.part)
          .map((part) => part.p)
      : parts.map((part) => part.p)
  );

  onMount(() => {
    // Deep-link antigo (/campos#part-N) continua abrindo a Parte certa.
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
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200 tabular-nums">
      {$locale === 'pt' ? 'Jornada' : 'Journey'} · {doneFields}/{FIELDS.length}
      {$locale === 'pt' ? 'campos' : 'fields'}{#if doneAll > 0} · {doneAll}/{allIds.length} {$t('topics')}{/if}
    </p>
    <h1 class="serif mt-1.5 text-4xl sm:text-5xl font-bold leading-[1.05]">{$locale === 'pt' ? 'O caminho' : 'The path'}</h1>
    <p class="mt-2.5 max-w-2xl text-[14px] leading-relaxed text-stone-600 dark:text-stone-400">
      {#if $navigationMode === 'free'}
        {$locale === 'pt'
          ? 'Os 32 campos na ordem. A navegação livre está ligada em Ajustes: todos estão abertos, e o próximo passo segue destacado como orientação.'
          : 'The 32 fields in order. Free navigation is on in Settings: all are open, and the next step stays highlighted as guidance.'}
      {:else}
        {$locale === 'pt'
          ? 'Os 32 campos na ordem. Você vê o mapa inteiro; o que abre é só o próximo passo — o resto destrava quando você conclui o atual.'
          : 'The 32 fields in order. You see the whole map; only the next step opens — the rest unlocks as you complete the current one.'}
      {/if}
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

  <section class="mt-8" aria-label={$locale === 'pt' ? 'Portas de entrada' : 'Ways in'}>
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">
      {$locale === 'pt' ? 'Portas de entrada' : 'Ways in'}
    </p>
    <div class="mt-3 grid gap-3 sm:grid-cols-2">
      {#each TRACKS as track (track.id)}
        <a
          href={`/campo/${trackEntryField(track)}`}
          class="rounded-2xl border border-stone-200 bg-white/60 px-5 py-4 transition-colors hover:border-stone-400 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-500"
        >
          <span class="block text-[15px] font-bold leading-snug">{track[$locale].title}</span>
          <span class="mt-1 block text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">{track[$locale].desc}</span>
          <span class="mono mt-2 block text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
            {track.fieldIds.length} {$locale === 'pt' ? 'campos' : 'fields'} · {$locale === 'pt' ? 'começa em' : 'starts at'} {FIELDS.find((f) => f.id === track.fieldIds[0])?.[$locale].name ?? track.fieldIds[0]} →
          </span>
        </a>
      {/each}
    </div>
    <p class="mt-2.5 text-[12px] text-stone-500 dark:text-stone-400">
      {#if $navigationMode === 'free'}
        {$locale === 'pt'
          ? 'Com a navegação livre, cada porta abre direto o campo escolhido. O próximo passo continua indicado como orientação.'
          : 'With free navigation, each door opens the chosen field directly. The next step stays marked as guidance.'}
      {:else}
        {$locale === 'pt'
          ? 'Portas orientam; o cadeado continua campo a campo — campo travado abre a tela de cadeado, não o bloco.'
          : 'Doors orient; the lock stays field by field — a locked field opens the lock screen, not the block.'}
      {/if}
    </p>
  </section>

  <div class="mt-8 border-t border-stone-200 dark:border-stone-800">
    {#each parts as part (part.p)}
      <details id="part-{part.p}" open={openParts.has(part.p)} class="group border-b border-stone-200 dark:border-stone-800">
        <summary class="cursor-pointer list-none py-4 flex items-baseline gap-3 sm:gap-5 hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors px-1">
          <span class="serif text-xl sm:text-2xl font-bold leading-none tabular-nums text-amber-700 dark:text-amber-200 shrink-0" aria-hidden="true">{String(part.p).padStart(2, '0')}</span>
          <span class="min-w-0 flex-1">
            <span class="block text-[15px] sm:text-base font-semibold leading-snug">{part.label.split('· ')[1] ?? part.label}</span>
            <span class="mono mt-0.5 block text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
              {part.fields.length} {$locale === 'pt' ? 'campos' : 'fields'} ·
              {part.fields.reduce((n, r) => n + r.bd.done, 0)}/{part.fields.reduce((n, r) => n + r.bd.total, 0)} {$t('topics')}
            </span>
          </span>
          <span class="mono shrink-0 text-[11px] text-stone-400 dark:text-stone-500 transition-transform group-open:rotate-90" aria-hidden="true">▸</span>
        </summary>

        <ol class="pb-3">
          {#each part.fields as row (row.f.id)}
            {@const lbl = fieldLabel(row.f, $locale)}
            {#if row.done || row.lock.open}
              <li>
                <a
                  href={`/campo/${row.f.id}`}
                  class="group/row grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-3 sm:gap-x-4 rounded-xl px-1.5 py-3 transition-colors hover:bg-stone-100/70 dark:hover:bg-white/5"
                >
                  <span class="grid h-10 w-10 place-items-center rounded-xl text-sm font-bold tabular-nums {row.done
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                    : row.isNext
                      ? 'bg-amber-500 text-stone-950'
                      : 'border border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-300'}">
                    {row.done ? '✓' : row.isNext ? '▶' : lbl.num}
                  </span>
                  <span class="min-w-0">
                    <span class="block text-[15px] font-semibold leading-snug group-hover/row:underline underline-offset-4">{lbl.title}</span>
                    <span class="mt-0.5 block line-clamp-2 text-[12.5px] leading-snug text-stone-600 dark:text-stone-400">{row.f[$locale].tagline}</span>
                  </span>
                  <span class="flex items-center gap-2 shrink-0">
                    {#if row.isNext}
                      <span class="mono rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-950">{$locale === 'pt' ? 'Sua vez' : 'Your turn'}</span>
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
                  class="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-3 sm:gap-x-4 rounded-xl px-1.5 py-3 opacity-60"
                  title={$locale === 'pt'
                    ? `Trava até concluir: ${missing.map((m) => m.title).join(', ')}`
                    : `Unlocks after: ${missing.map((m) => m.title).join(', ')}`}
                >
                  <span class="grid h-10 w-10 place-items-center rounded-xl border border-stone-300 text-sm text-stone-500 dark:border-stone-700 dark:text-stone-400" aria-hidden="true">🔒</span>
                  <span class="min-w-0">
                    <span class="block text-[15px] font-semibold leading-snug">{lbl.title}</span>
                    <span class="mt-0.5 block line-clamp-2 text-[12.5px] leading-snug text-stone-600 dark:text-stone-400">
                      {$locale === 'pt' ? 'Trava com' : 'Locked by'} {missing.map((m) => `${$locale === 'pt' ? 'Campo' : 'Field'} ${m.num}`).join(' + ')}
                    </span>
                  </span>
                  <span class="hidden sm:block mono text-[11px] tabular-nums text-stone-400 dark:text-stone-500">{row.bd.total} {$t('topics')}</span>
                </div>
              </li>
            {/if}
          {/each}
        </ol>
      </details>
    {/each}
  </div>
</div>
