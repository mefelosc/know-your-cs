<script lang="ts">
  import { onMount } from 'svelte';
  import { locale } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { FIELDS, isFieldDone } from '$lib/fields';
  import { todayLocal } from '$lib/gamification';

  $: counts = resourceCounts($locale);
  $: fieldsDone = FIELDS.filter((f) => isFieldDone($progress, counts, f.id)).length;
  $: blocksTotal = FIELDS.reduce((n, f) => n + f.blockIds.length, 0);
  $: blocksDone = FIELDS.reduce(
    (n, f) => n + f.blockIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length,
    0
  );
  $: done = FIELDS.length > 0 && fieldsDone === FIELDS.length;

  let mounted = false;
  onMount(() => (mounted = true));
  $: certDate = mounted
    ? new Date(`${todayLocal()}T12:00:00`).toLocaleDateString($locale === 'pt' ? 'pt-BR' : 'en-US', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    : '';
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Certificado da Jornada' : 'Journey certificate'} · Know Your CS</title>
</svelte:head>

<div class="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:pt-10">
  {#if !mounted}
    <p class="text-[14px] text-stone-500 dark:text-stone-400" aria-live="polite">
      {$locale === 'pt' ? 'Conferindo a sua Jornada…' : 'Checking your Journey…'}
    </p>
  {:else if !done}
    <div class="mx-auto mt-4 max-w-2xl rounded-2xl border border-stone-200 px-5 py-8 text-center dark:border-stone-800">
      <p class="font-bold">
        {$locale === 'pt' ? 'A Jornada ainda não fechou.' : 'The Journey is not complete yet.'}
      </p>
      <p class="mx-auto mt-1 max-w-md text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? `Você concluiu ${fieldsDone} de ${FIELDS.length} campos e ${blocksDone} de ${blocksTotal} blocos. Feche os ${FIELDS.length} campos para gerar o certificado da Jornada.`
          : `You completed ${fieldsDone} of ${FIELDS.length} fields and ${blocksDone} of ${blocksTotal} blocks. Close all ${FIELDS.length} fields to generate the Journey certificate.`}
      </p>
      <a
        href="/campos"
        class="mt-4 inline-block rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
      >
        {$locale === 'pt' ? 'Ver a estrada' : 'See the path'} →
      </a>
    </div>
  {:else}
    <div class="mx-auto mt-4 max-w-3xl rounded-3xl border-2 border-stone-900 px-6 py-10 text-center dark:border-stone-100 sm:px-10">
      <p class="mono text-[11px] uppercase tracking-[0.3em] text-amber-700 dark:text-amber-200">
        {$locale === 'pt' ? 'Certificado de conclusão da Jornada' : 'Journey certificate of completion'}
      </p>
      <p class="mono mt-5 text-[11px] uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400">
        {$locale === 'pt' ? 'Atlas da Computação' : 'Atlas of Computing'}
      </p>
      <h1 class="serif mt-2 text-3xl font-bold leading-tight sm:text-4xl">
        Know Your CS
      </h1>
      <p class="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-stone-700 dark:text-stone-300">
        {$locale === 'pt'
          ? `concluiu os ${FIELDS.length} campos e os ${blocksTotal} blocos da Jornada — do alicerce à fronteira — com todos os recursos vistos e 100% no quiz de cada bloco.`
          : `completed all ${FIELDS.length} fields and ${blocksTotal} Journey blocks — from bedrock to the frontier — with every resource seen and a 100% quiz in each block.`}
      </p>
      <dl class="mx-auto mt-7 grid max-w-lg grid-cols-3 gap-3 text-center">
        <div class="rounded-xl border border-stone-200 px-2 py-2.5 dark:border-stone-800">
          <dt class="mono text-[9.5px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Campos' : 'Fields'}</dt>
          <dd class="serif text-xl font-bold tabular-nums">{FIELDS.length}/{FIELDS.length}</dd>
        </div>
        <div class="rounded-xl border border-stone-200 px-2 py-2.5 dark:border-stone-800">
          <dt class="mono text-[9.5px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Blocos' : 'Blocks'}</dt>
          <dd class="serif text-xl font-bold tabular-nums">{blocksTotal}/{blocksTotal}</dd>
        </div>
        <div class="rounded-xl border border-stone-200 px-2 py-2.5 dark:border-stone-800">
          <dt class="mono text-[9.5px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Quiz' : 'Quiz'}</dt>
          <dd class="serif text-xl font-bold tabular-nums">100%</dd>
        </div>
      </dl>
      <div class="mx-auto mt-8 h-px w-56 bg-stone-300 dark:bg-stone-700" aria-hidden="true"></div>
      <p class="mono mt-3 text-[12px] tabular-nums text-stone-500 dark:text-stone-400">
        Know Your CS · {certDate} · {$locale === 'pt' ? 'Jornada completa' : 'Journey complete'}
      </p>
    </div>
    <div class="mt-6 text-center print:hidden">
      <button
        type="button"
        on:click={() => window.print()}
        class="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
      >
        🖨 {$locale === 'pt' ? 'Imprimir / salvar PDF' : 'Print / save as PDF'}
      </button>
      <p class="mt-2">
        <a href="/campos" class="text-[13px] font-semibold underline underline-offset-4 hover:opacity-80">
          ← {$locale === 'pt' ? 'Ver a Jornada' : 'See the Journey'}
        </a>
      </p>
    </div>
  {/if}
</div>

<style>
  @media print {
    :global(.kyc-header),
    :global(footer) {
      display: none !important;
    }
  }
</style>
