<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { locale } from '$lib/i18n';
  import { progress, fieldBreakdown } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { getField, fieldLabel } from '$lib/fields';
  import { todayLocal } from '$lib/gamification';

  $: fieldId = $page.params.campoId ?? '';
  $: field = getField(fieldId);
  $: lbl = field ? fieldLabel(field, $locale) : { num: '', title: '' };
  $: counts = resourceCounts($locale);
  $: bd = field ? fieldBreakdown($progress, counts, field.blockIds) : { full: 0, partial: 0, done: 0, total: 0 };
  $: done = bd.total > 0 && bd.done === bd.total;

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
  <title>{$locale === 'pt' ? 'Certificado' : 'Certificate'} · {lbl.title || 'Know Your CS'}</title>
</svelte:head>

<div class="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:pt-10">
  {#if !field}
    <p class="text-[15px]">{$locale === 'pt' ? 'Campo não encontrado.' : 'Field not found.'}</p>
  {:else if !mounted}
    <p class="text-[14px] text-stone-500 dark:text-stone-400" aria-live="polite">
      {$locale === 'pt' ? 'Conferindo o seu progresso…' : 'Checking your progress…'}
    </p>
  {:else if !done}
    <div class="mx-auto mt-4 max-w-2xl rounded-2xl border border-stone-200 px-5 py-8 text-center dark:border-stone-800">
      <p class="font-bold">
        {$locale === 'pt' ? 'Faltam blocos neste campo.' : 'Blocks remain in this field.'}
      </p>
      <p class="mx-auto mt-1 max-w-md text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? `Você concluiu ${bd.done} de ${bd.total} blocos. Feche o campo inteiro para gerar o certificado.`
          : `You completed ${bd.done} of ${bd.total} blocks. Finish the whole field to generate the certificate.`}
      </p>
      <a href={`/campo/${field.id}`} class="mt-4 inline-block rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900">
        {$locale === 'pt' ? 'Voltar ao campo' : 'Back to the field'} →
      </a>
    </div>
  {:else}
    <div class="mx-auto mt-4 max-w-3xl rounded-3xl border-2 border-stone-900 px-6 py-10 text-center dark:border-stone-100 sm:px-10">
      <p class="mono text-[11px] uppercase tracking-[0.3em] text-amber-700 dark:text-amber-200">
        {$locale === 'pt' ? 'Certificado de conclusão' : 'Certificate of completion'}
      </p>
      <h1 class="serif mt-3 text-3xl font-bold leading-tight sm:text-4xl">
        {lbl.num} — {lbl.title}
      </h1>
      <p class="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-stone-700 dark:text-stone-300">
        {$locale === 'pt'
          ? `concluiu todos os ${bd.total} blocos deste campo do Know Your CS — materiais vistos e quiz aprovado em cada um.`
          : `completed all ${bd.total} blocks of this Know Your CS field — every resource seen and quiz passed in each.`}
      </p>
      {#if bd.partial > 0}
        <p class="mt-2 text-[13px] font-semibold text-amber-700 dark:text-amber-200">
          ◐ {$locale === 'pt' ? `${bd.partial} ${bd.partial === 1 ? 'bloco' : 'blocos'} em modo parcial (80% em três tentativas)` : `${bd.partial} ${bd.partial === 1 ? 'block' : 'blocks'} in partial mode (80% across three tries)`}
        </p>
      {/if}
      <div class="mx-auto mt-8 h-px w-56 bg-stone-300 dark:bg-stone-700" aria-hidden="true"></div>
      <p class="mono mt-3 text-[12px] tabular-nums text-stone-500 dark:text-stone-400">
        Know Your CS · {certDate} · {bd.total}/{bd.total} · 100%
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
        <a href={`/campo/${field.id}`} class="text-[13px] font-semibold underline underline-offset-4 hover:opacity-80">
          ← {$locale === 'pt' ? 'Voltar ao campo' : 'Back to the field'}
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
