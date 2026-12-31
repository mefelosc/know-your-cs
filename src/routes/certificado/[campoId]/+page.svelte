<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { locale } from '$lib/i18n';
  import { progress, fieldBreakdown } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { getField, fieldLabel } from '$lib/fields';
  import { todayLocal } from '$lib/gamification';

  const NAME_KEY = 'kyc-learner-name';
  let learnerName = '';

  $: fieldId = $page.params.campoId ?? '';
  $: field = getField(fieldId);
  $: lbl = field ? fieldLabel(field, $locale) : { num: '', title: '' };
  $: counts = resourceCounts($locale);
  $: bd = field ? fieldBreakdown($progress, counts, field.blockIds) : { full: 0, done: 0, total: 0 };
  $: done = bd.total > 0 && bd.done === bd.total;

  let mounted = false;
  onMount(() => {
    mounted = true;
    try {
      learnerName = localStorage.getItem(NAME_KEY) ?? '';
    } catch {
      learnerName = '';
    }
  });

  function saveName() {
    if (!browser) return;
    try {
      const clean = learnerName.trim();
      if (clean) localStorage.setItem(NAME_KEY, clean);
      else localStorage.removeItem(NAME_KEY);
    } catch {
      // ignora
    }
  }

  $: displayName = learnerName.trim();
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
  <meta name="robots" content="noindex" />
  <meta
    name="description"
    content={$locale === 'pt'
      ? `Certificado de conclusão do campo ${lbl.title || fieldId} com 100% no quiz de cada bloco.`
      : `Completion certificate for ${lbl.title || fieldId} with 100% on every block's quiz.`}
  />
</svelte:head>

<div class="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:pt-10">
  {#if !field}
    <p class="text-[0.9375rem]">{$locale === 'pt' ? 'Campo não encontrado.' : 'Field not found.'}</p>
  {:else if !mounted}
    <p class="text-[0.875rem] text-stone-500 dark:text-stone-400" aria-live="polite">
      {$locale === 'pt' ? 'Conferindo o seu progresso…' : 'Checking your progress…'}
    </p>
  {:else if !done}
    <div class="mx-auto mt-4 max-w-2xl rounded-2xl border border-stone-200 px-5 py-8 text-center dark:border-stone-800">
      <p class="font-bold">
        {$locale === 'pt' ? 'Faltam blocos neste campo.' : 'Blocks remain in this field.'}
      </p>
      <p class="mx-auto mt-1 max-w-md text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? `Você concluiu ${bd.done} de ${bd.total} blocos. Feche o campo inteiro para gerar o certificado.`
          : `You completed ${bd.done} of ${bd.total} blocks. Finish the whole field to generate the certificate.`}
      </p>
      <a href={`/campo/${field.id}`} class="mt-4 inline-block rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900">
        {$locale === 'pt' ? 'Voltar ao campo' : 'Back to the field'} →
      </a>
    </div>
  {:else}
    <div class="mx-auto mb-5 max-w-3xl print:hidden">
      <label class="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
        <span class="mono text-[0.6875rem] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 shrink-0">
          {$locale === 'pt' ? 'Seu nome no certificado (opcional)' : 'Your name on the certificate (optional)'}
        </span>
        <input
          bind:value={learnerName}
          on:input={saveName}
          type="text"
          maxlength="80"
          placeholder={$locale === 'pt' ? 'Digite seu nome completo…' : 'Enter your full name…'}
          class="flex-1 rounded-xl border border-stone-300 bg-transparent px-3.5 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-700 dark:focus-visible:ring-amber-300"
        />
      </label>
    </div>

    <div class="mx-auto mt-2 max-w-3xl rounded-3xl border-2 border-stone-900 bg-[#faf6ee] p-2 shadow-sm dark:border-stone-100 dark:bg-stone-900">
      <div class="rounded-[1.25rem] border border-stone-900/20 px-6 py-10 text-center dark:border-stone-100/20 sm:px-12">
        <div class="mx-auto mb-4 grid h-10 w-10 place-items-center rounded-full border border-stone-900/25 dark:border-stone-100/25" aria-hidden="true">
          <svg viewBox="0 0 24 24" class="h-5 w-5 text-amber-700 dark:text-amber-300" fill="currentColor">
            <path d="M12 2 14.4 9.6 22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z" />
          </svg>
        </div>
        <p class="mono text-[0.6875rem] uppercase tracking-[0.3em] text-amber-700 dark:text-amber-200">
          {$locale === 'pt' ? 'Certificado de conclusão' : 'Certificate of completion'}
        </p>
        <p class="mono mt-3 text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
          {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num} · {lbl.title}
        </p>
        {#if displayName}
          <h1 class="serif mt-3 text-3xl font-bold leading-tight sm:text-4xl">{displayName}</h1>
        {:else}
          <h1 class="serif mt-3 text-3xl font-bold leading-tight sm:text-4xl">{lbl.num} — {lbl.title}</h1>
        {/if}
        <p class="mx-auto mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-stone-700 dark:text-stone-300">
          {#if displayName}
            {$locale === 'pt'
              ? `concluiu todos os ${bd.total} blocos do campo ${lbl.title} no Know Your CS, com 100% no quiz de cada bloco.`
              : `completed all ${bd.total} blocks of ${lbl.title} in Know Your CS, with 100% on every block's quiz.`}
          {:else}
            {$locale === 'pt'
              ? `Conclusão com domínio pleno nos ${bd.total} blocos deste campo do Know Your CS, com 100% no quiz de cada bloco.`
              : `Completed with full mastery across all ${bd.total} blocks of this Know Your CS field, with 100% on every block's quiz.`}
          {/if}
        </p>
        <div class="mx-auto mt-8 h-px w-56 bg-stone-300 dark:bg-stone-700" aria-hidden="true"></div>
        <p class="mono mt-3 text-[0.75rem] tabular-nums text-stone-500 dark:text-stone-400">
          Know Your CS · {certDate} · {bd.total}/{bd.total} · 100%
        </p>
      </div>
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
        <a href={`/campo/${field.id}`} class="text-[0.8125rem] font-semibold underline underline-offset-4 hover:opacity-80">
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
