<script lang="ts">
  /**
   * Movimento 0 — Caderno de Promissórias.
   *
   * Mostra, sem prender o aluno, o que este bloco **usa sem explicar** (dívida
   * emitida, com o bloco onde ela será paga) e o que ele **quita** (mecanismo
   * aberto). Tudo vem de `blackboxes.ts`; o status, do progresso salvo.
   */
  import { tt } from '$lib/i18n';
  import type { Locale } from '$lib/i18n';
  import { blockLedger, blackBoxPiso, ledgerTotals } from '$lib/blackboxes';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { fieldOrder } from '$lib/fields';
  import { isBlockDone, progress } from '$lib/progress';
  import { blockLock } from '$lib/unlock';
  import { devBypass } from '$lib/devMode';
  import { freeNav } from '$lib/freeNav';

  export let blockId: string = '';
  export let locale: Locale = 'pt';
  /** `flow` = coluna do texto no mobile; `sidebar` = ficha lateral. */
  export let variant: 'sidebar' | 'flow' = 'sidebar';

  $: counts = resourceCounts(locale);
  $: doneIds = fieldOrder().filter((id) => isBlockDone($progress, id, counts[id] ?? 0));
  $: entries = blockLedger(blockId, doneIds);
  $: totals = ledgerTotals(doneIds);
  $: piso = blackBoxPiso();

  interface Row {
    id: string;
    /** id do bloco do outro lado da promissória. */
    targetId: string;
    term: string;
    description: string;
    status: 'aberta' | 'paga' | 'planned';
    /** Rótulo do status já traduzido (o template não chama função). */
    statusText: string;
    /** O bloco do outro lado existe no currículo? */
    exists: boolean;
    accessible: boolean;
    targetTitle: string;
  }

  function rowOf(
    box: { id: string; term: { pt: string; en: string }; description: { pt: string; en: string }; planned?: boolean },
    targetId: string,
    status: 'aberta' | 'paga',
    bypass: boolean
  ): Row {
    const target = getBlock(locale, targetId)?.block;
    const resolved: Row['status'] = box.planned ? 'planned' : status;
    const unlocked = target !== undefined && (bypass || blockLock($progress, counts, targetId).open);
    return {
      id: box.id,
      targetId,
      term: box.term[locale],
      description: box.description[locale],
      status: resolved,
      statusText:
        resolved === 'paga'
          ? tt(locale, 'v3_ledger_status_paid')
          : resolved === 'planned'
            ? tt(locale, 'v3_ledger_status_planned')
            : tt(locale, 'v3_ledger_status_open'),
      exists: target !== undefined,
      accessible: unlocked,
      targetTitle: target?.title ?? targetId
    };
  }

  $: unlockedAll = $freeNav || $devBypass;
  $: opened = entries.openedHere.map((entry) => rowOf(entry.box, entry.box.paidIn, entry.status, unlockedAll));
  $: paid = entries.paidHere.map((entry) => rowOf(entry.box, entry.box.openedIn, entry.status, unlockedAll));
  $: hasRows = opened.length > 0 || paid.length > 0;

  $: labels = {
    title: tt(locale, 'v3_ledger_title'),
    kicker: tt(locale, 'v3_ledger_kicker'),
    opens: tt(locale, 'v3_ledger_opens'),
    opensHint: tt(locale, 'v3_ledger_opens_hint'),
    pays: tt(locale, 'v3_ledger_pays'),
    paysHint: tt(locale, 'v3_ledger_pays_hint'),
    openN: tt(locale, 'v3_ledger_open_n'),
    paidN: tt(locale, 'v3_ledger_paid_n'),
    none: tt(locale, 'v3_ledger_none'),
    paysIn: tt(locale, 'v3_ledger_pays_in'),
    openedIn: tt(locale, 'v3_ledger_opened_in'),
    locked: tt(locale, 'v3_ledger_locked'),
    floor: tt(locale, 'v3_ledger_floor'),
    mine: tt(locale, 'v3_ledger_mine')
  };
</script>

<section
  class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm {variant ===
  'flow'
    ? 'p-4'
    : 'p-5'}"
  aria-labelledby="ledger-title-{blockId}"
>
  <p class="mono text-[0.625rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{labels.kicker}</p>
  <h2 id="ledger-title-{blockId}" class="serif text-base font-bold mt-0.5">{labels.title}</h2>
  <p class="mono mt-1 text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
    {totals.open} {labels.openN} · {totals.paid} {labels.paidN}
  </p>

  {#if !hasRows}
    <p class="mt-3 text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">{labels.none}</p>
  {:else}
    {#if opened.length}
      <div class="mt-4">
        <p class="mono text-[0.625rem] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-200">
          ↑ {labels.opens} · {opened.length}
        </p>
        <p class="mt-0.5 text-[0.6875rem] leading-snug text-stone-600 dark:text-stone-400">{labels.opensHint}</p>
        <ul class="mt-2 space-y-2">
          {#each opened as row (row.id)}
            <li class="rounded-xl border border-amber-600/30 dark:border-amber-400/25 bg-amber-500/[0.06] px-3 py-2">
              <p class="text-[0.8125rem] font-semibold leading-snug">{row.term}</p>
              <p class="mono mt-0.5 text-[0.625rem] uppercase tracking-[0.12em] text-stone-600 dark:text-stone-400">
                {row.statusText}
              </p>
              <p class="mt-1 text-[0.75rem] leading-snug text-stone-700 dark:text-stone-300 line-clamp-3" title={row.description}>
                {row.description}
              </p>
              <p class="mono mt-1.5 text-[0.6875rem] text-stone-600 dark:text-stone-400">
                {labels.paysIn} →
                {#if row.exists && row.accessible}
                  <a href={`/bloco/${row.targetId}`} class="underline underline-offset-2 font-semibold text-stone-900 dark:text-stone-100">{row.targetTitle}</a>
                {:else}
                  <span class="font-semibold text-stone-700 dark:text-stone-300">{row.targetTitle}</span>
                  <span class="opacity-70">({labels.locked})</span>
                {/if}
              </p>
            </li>
          {/each}
        </ul>
      </div>
    {/if}

    {#if paid.length}
      <div class="mt-4">
        <p class="mono text-[0.625rem] uppercase tracking-[0.18em] text-stone-700 dark:text-stone-300">
          ✓ {labels.pays} · {paid.length}
        </p>
        <p class="mt-0.5 text-[0.6875rem] leading-snug text-stone-600 dark:text-stone-400">{labels.paysHint}</p>
        <ul class="mt-2 space-y-1.5">
          {#each paid as row (row.id)}
            <li class="rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2">
              <p class="text-[0.8125rem] font-semibold leading-snug">{row.term}</p>
              <p class="mono mt-0.5 text-[0.6875rem] text-stone-600 dark:text-stone-400">
                {labels.openedIn} ←
                {#if row.exists && row.accessible}
                  <a href={`/bloco/${row.targetId}`} class="underline underline-offset-2 font-semibold text-stone-900 dark:text-stone-100">{row.targetTitle}</a>
                {:else}
                  <span class="font-semibold text-stone-700 dark:text-stone-300">{row.targetTitle}</span>
                {/if}
              </p>
            </li>
          {/each}
        </ul>
      </div>
    {/if}
  {/if}

  <p class="mt-4 border-t border-stone-200 dark:border-stone-800 pt-2 text-[0.6875rem] leading-snug text-stone-500 dark:text-stone-400">
    <span class="mono uppercase tracking-[0.14em] text-[0.625rem]">{labels.floor}:</span>
    {piso.term[locale]}
  </p>
</section>
