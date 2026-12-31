<script lang="ts">
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { locale } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { FIELDS, isFieldDone } from '$lib/fields';
  import { todayLocal } from '$lib/gamification';

  const NAME_KEY = 'kyc-learner-name';
  let learnerName = '';

  $: counts = resourceCounts($locale);
  $: fieldsDone = FIELDS.filter((f) => isFieldDone($progress, counts, f.id)).length;
  $: blocksTotal = FIELDS.reduce((n, f) => n + f.blockIds.length, 0);
  $: blocksDone = FIELDS.reduce(
    (n, f) => n + f.blockIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length,
    0
  );
  $: done = FIELDS.length > 0 && fieldsDone === FIELDS.length;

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
  <title>{$locale === 'pt' ? 'Certificado da Jornada' : 'Journey certificate'} · Know Your CS</title>
  <meta name="robots" content="noindex" />
  <meta
    name="description"
    content={$locale === 'pt'
      ? 'Certificado de conclusão da Jornada Know Your CS com 100% no quiz de cada bloco.'
      : 'Know Your CS Journey completion certificate awarded with 100% on every block quiz.'}
  />
</svelte:head>

<div class="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:pt-10">
  {#if !mounted}
    <h1 class="sr-only">{$locale === 'pt' ? 'Certificado da Jornada' : 'Journey certificate'}</h1>
    <p class="text-[0.875rem] text-stone-500 dark:text-stone-400" aria-live="polite">
      {$locale === 'pt' ? 'Conferindo a sua Jornada…' : 'Checking your Journey…'}
    </p>
  {:else if !done}
    <div class="mx-auto mt-4 max-w-2xl rounded-2xl border border-stone-200 px-5 py-8 text-center dark:border-stone-800">
      <h1 class="serif text-2xl sm:text-3xl font-bold">
        {$locale === 'pt' ? 'A Jornada ainda não fechou.' : 'The Journey is not complete yet.'}
      </h1>
      <p class="mx-auto mt-1 max-w-md text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? `Você concluiu ${fieldsDone} de ${FIELDS.length} campos e ${blocksDone} de ${blocksTotal} blocos. O certificado completo inclui todos os ${FIELDS.length} campos (também a trilha paralela de Matemática e a Caixa de Ferramentas do Campo 0, que nunca travam o avanço mas compõem a formação completa).`
          : `You completed ${fieldsDone} of ${FIELDS.length} fields and ${blocksDone} of ${blocksTotal} blocks. The full certificate covers all ${FIELDS.length} fields (including the parallel Math track and Field 0's Toolkit, which never block progression but complete the full foundation).`}
      </p>
      <a
        href="/campos"
        class="mt-4 inline-block rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
      >
        {$locale === 'pt' ? 'Ver a estrada' : 'See the path'} →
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
          {$locale === 'pt' ? 'Certificado de conclusão da Jornada' : 'Journey certificate of completion'}
        </p>
        <p class="mono mt-4 text-[0.6875rem] uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400">
          {$locale === 'pt' ? 'Atlas da Computação · Know Your CS' : 'Atlas of Computing · Know Your CS'}
        </p>
        {#if displayName}
          <h1 class="serif mt-3 text-3xl font-bold leading-tight sm:text-4xl">{displayName}</h1>
        {:else}
          <h1 class="serif mt-3 text-3xl font-bold leading-tight sm:text-4xl">Know Your CS</h1>
        {/if}
        <p class="mx-auto mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-stone-700 dark:text-stone-300">
          {#if displayName}
            {$locale === 'pt'
              ? `concluiu os ${FIELDS.length} campos e os ${blocksTotal} blocos da Jornada, do alicerce à fronteira, com 100% no quiz de cada bloco.`
              : `completed all ${FIELDS.length} fields and ${blocksTotal} Journey blocks, from bedrock to the frontier, with 100% on every block's quiz.`}
          {:else}
            {$locale === 'pt'
              ? `Jornada concluída com domínio pleno nos ${FIELDS.length} campos e ${blocksTotal} blocos, do alicerce à fronteira, com 100% no quiz de cada bloco.`
              : `Journey completed with full mastery across all ${FIELDS.length} fields and ${blocksTotal} blocks, from bedrock to the frontier, with 100% on every block's quiz.`}
          {/if}
        </p>
        <dl class="mx-auto mt-7 grid max-w-lg grid-cols-3 gap-3 text-center">
          <div class="rounded-xl border border-stone-200 px-2 py-2.5 dark:border-stone-800">
            <dt class="mono text-[0.59375rem] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Campos' : 'Fields'}</dt>
            <dd class="serif text-xl font-bold tabular-nums">{FIELDS.length}/{FIELDS.length}</dd>
          </div>
          <div class="rounded-xl border border-stone-200 px-2 py-2.5 dark:border-stone-800">
            <dt class="mono text-[0.59375rem] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Blocos' : 'Blocks'}</dt>
            <dd class="serif text-xl font-bold tabular-nums">{blocksTotal}/{blocksTotal}</dd>
          </div>
          <div class="rounded-xl border border-stone-200 px-2 py-2.5 dark:border-stone-800">
            <dt class="mono text-[0.59375rem] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'Quiz' : 'Quiz'}</dt>
            <dd class="serif text-xl font-bold tabular-nums">100%</dd>
          </div>
        </dl>
        <div class="mx-auto mt-8 h-px w-56 bg-stone-300 dark:bg-stone-700" aria-hidden="true"></div>
        <p class="mono mt-3 text-[0.75rem] tabular-nums text-stone-500 dark:text-stone-400">
          Know Your CS · {certDate} · {$locale === 'pt' ? 'Jornada completa' : 'Journey complete'}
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
        <a href="/campos" class="text-[0.8125rem] font-semibold underline underline-offset-4 hover:opacity-80">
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
