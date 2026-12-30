<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts, loadTopic, payloadFor } from '$lib/curriculum';
  import { getField, fieldLabel } from '$lib/fields';
  import { blockLock, fieldLock } from '$lib/unlock';
  import { devBypass } from '$lib/devMode';
  import { freeNav } from '$lib/freeNav';
  import { todayLocal } from '$lib/gamification';
  import { buildExam, type ExamSource } from '$lib/exam';
  import type { QuizQuestion } from '$lib/types';
  import QuizPlayer from '$lib/components/QuizPlayer.svelte';

  $: fieldId = $page.params.campoId ?? '';
  $: field = getField(fieldId);
  $: lbl = field ? fieldLabel(field, $locale) : { num: '', title: '' };
  $: counts = resourceCounts($locale);

  let mounted = false;
  onMount(() => (mounted = true));
  $: unlockedAll = $freeNav || $devBypass;
  $: lock = field ? fieldLock($progress, counts, field.id, unlockedAll) : { open: true, missing: [] };
  $: blocked = mounted && !lock.open;

  // Elegíveis: concluídos + o passo agora aberto do campo (ou todos em navegação livre / devBypass).
  // Computado na hora dentro de loadExam (não em $:): em alguns engines o
  // onMount pode disparar antes do flush reativo e ler a lista ainda vazia.
  function eligibleBlocks(): string[] {
    if (!field) return [];
    if (unlockedAll) return [...field.blockIds];
    return field.blockIds.filter(
      (bid) => isBlockDone($progress, bid, counts[bid] ?? 0) || blockLock($progress, counts, bid, unlockedAll).open
    );
  }

  let loading = false;
  let exam: QuizQuestion[] = [];
  let loadedKey = '';
  let retryNonce = 0;
  let reqSeq = 0;

  async function loadExam() {
    if (!field || blocked) return;
    const loc = $locale;
    const key = `${field.id}:${loc}:${retryNonce}`;
    const seed = `${field.id}:${todayLocal()}:${retryNonce}`;
    const myReq = ++reqSeq;
    loading = true;
    loadedKey = key;
    const sources: ExamSource[] = await Promise.all(
      eligibleBlocks().map(async (bid) => {
        try {
          const bundle = await loadTopic(bid);
          const payload = payloadFor(bundle, loc);
          return { blockId: bid, questions: payload?.quiz ?? [] };
        } catch {
          return { blockId: bid, questions: [] };
        }
      })
    );
    if (myReq !== reqSeq) return;
    exam = buildExam(sources, seed, 20);
    loading = false;
  }

  // Reativo (não onMount): em engines com flush preguiçoso o onMount pode
  // disparar antes de `field` existir e a carga se perder sem reagendar.
  $: wantedKey = field ? `${field.id}:${$locale}:${retryNonce}` : '';
  $: if (mounted && field && !blocked && wantedKey !== loadedKey) void loadExam();
  $: examKey = wantedKey;

  function retry() {
    retryNonce += 1;
  }
  function backToField() {
    if (field) goto(`/campo/${field.id}`);
  }
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Simulado' : 'Mock exam'} · {lbl.title || 'Know Your CS'}</title>
</svelte:head>

<div class="max-w-6xl mx-auto px-4 pb-10 pt-5 sm:pt-7">
  {#if field}
    <nav class="mb-3" aria-label={$locale === 'pt' ? 'Navegação' : 'Navigation'}>
      <a href={`/campo/${field.id}`} class="mono text-[0.6875rem] uppercase tracking-[0.18em] text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors">
        ← {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
      </a>
    </nav>
  {/if}
  <header class="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
    <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200 tabular-nums">
      {$locale === 'pt' ? 'Simulado' : 'Mock exam'} · {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
    </p>
    <h1 class="serif min-w-0 text-xl sm:text-2xl font-bold leading-tight">{lbl.title || fieldId}</h1>
    <p class="w-full text-[0.78125rem] leading-snug text-stone-600 dark:text-stone-400">
      {$locale === 'pt'
        ? 'Questões dos blocos já abertos neste campo. Treino puro: não mexe no progresso nem no cadeado.'
        : 'Questions from the blocks already opened in this field. Pure practice: it does not touch progress or locks.'}
    </p>
  </header>

  {#if !field}
    <p class="mt-8 text-[0.9375rem]">{$locale === 'pt' ? 'Campo não encontrado.' : 'Field not found.'}</p>
  {:else if blocked}
    <div class="mt-4 rounded-2xl border border-stone-300 px-5 py-6 text-center dark:border-stone-700">
      <p class="text-2xl" aria-hidden="true">🔒</p>
      <p class="mt-2 font-bold">{$locale === 'pt' ? 'Este campo ainda não abriu.' : 'This field is not open yet.'}</p>
      <a href="/campos" class="mt-4 inline-block rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900">
        {$locale === 'pt' ? 'Ver a estrada' : 'See the path'} →
      </a>
    </div>
  {:else if loading}
    <p class="mt-8 text-[0.875rem] text-stone-500 dark:text-stone-400" aria-live="polite">
      {$locale === 'pt' ? 'Montando o simulado…' : 'Building the mock exam…'}
    </p>
  {:else if !exam.length}
    <div class="mt-4 rounded-2xl border border-stone-200 px-5 py-6 text-center dark:border-stone-800">
      <p class="font-bold">{$locale === 'pt' ? 'Nenhuma questão disponível ainda.' : 'No questions available yet.'}</p>
      <p class="mx-auto mt-1 max-w-md text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? 'O simulado mistura os blocos que você já concluiu (ou o passo agora aberto). Comece pelo próximo bloco do campo e volte aqui.'
          : 'The mock exam mixes blocks you have completed (or the currently open step). Start with the field’s next block and come back.'}
      </p>
      <a href={`/campo/${field.id}`} class="mt-4 inline-block rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900">
        {$locale === 'pt' ? 'Voltar ao campo' : 'Back to the field'} →
      </a>
    </div>
  {:else}
    <p class="mono mt-2 text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
      {exam.length} {$locale === 'pt' ? 'questões' : 'questions'}
    </p>
    <div class="mt-3 overflow-hidden rounded-3xl border border-stone-200 bg-stone-50/50 dark:border-stone-800 dark:bg-stone-950/60">
      {#key examKey}
        <QuizPlayer
          questions={exam}
          attempt={retryNonce}
          seedPrefix={`simulado:${field.id}`}
          shuffleOptionsOnFirst={true}
          alreadyFull={false}
          reviewLabel={$locale === 'pt' ? 'Revisar o conteúdo do campo' : 'Review the field content'}
          on:review={backToField}
        >
          <div slot="actions" class="mt-3 flex flex-wrap gap-2 justify-center">
            <button type="button" on:click={retry} class="rounded-xl border border-stone-300 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-stone-100/70 dark:border-stone-700 dark:hover:bg-white/5">
              {$t('retry')}
            </button>
            <a href={`/campo/${field.id}`} class="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900">
              {$locale === 'pt' ? 'Voltar ao campo' : 'Back to the field'} →
            </a>
          </div>
        </QuizPlayer>
      {/key}
    </div>
  {/if}
</div>
