<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts, loadTopic, payloadFor } from '$lib/curriculum';
  import { getField, fieldLabel } from '$lib/fields';
  import { blockLock, fieldLock } from '$lib/unlock';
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
  $: lock = field ? fieldLock($progress, counts, field.id) : { open: true, missing: [] };
  $: blocked = mounted && !lock.open;

  // Elegíveis: concluídos + o passo agora aberto do campo (nunca travado).
  // Computado na hora dentro de loadExam (não em $:): em alguns engines o
  // onMount pode disparar antes do flush reativo e ler a lista ainda vazia.
  function eligibleBlocks(): string[] {
    if (!field) return [];
    return field.blockIds.filter(
      (bid) => isBlockDone($progress, bid, counts[bid] ?? 0) || blockLock($progress, counts, bid).open
    );
  }

  let loading = false;
  let exam: QuizQuestion[] = [];
  let loadedLocale = '';
  let retryNonce = 0;

  async function loadExam() {
    if (!field) return;
    const loc = $locale;
    const seed = `${field.id}:${todayLocal()}:${retryNonce}`;
    loading = true;
    loadedLocale = loc;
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
    exam = buildExam(sources, seed, 20);
    loading = false;
  }

  // Reativo (não onMount): em engines com flush preguiçoso o onMount pode
  // disparar antes de `field` existir e a carga se perder sem reagendar.
  $: if (mounted && field && !loading && (!loadedLocale || loadedLocale !== $locale)) loadExam();
  $: examKey = `${field?.id ?? ''}:${$locale}:${retryNonce}`;

  function retry() {
    retryNonce += 1;
    loadExam();
  }
  function backToField() {
    if (field) goto(`/campo/${field.id}`);
  }
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Simulado' : 'Mock exam'} · {lbl.title || 'Know Your CS'}</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 pb-20 pt-8 sm:pt-10">
  <header>
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200 tabular-nums">
      {$locale === 'pt' ? 'Simulado' : 'Mock exam'} · {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
    </p>
    <h1 class="serif mt-1.5 text-3xl sm:text-4xl font-bold leading-tight">{lbl.title || fieldId}</h1>
    <p class="mt-2 max-w-2xl text-[14px] leading-relaxed text-stone-600 dark:text-stone-400">
      {$locale === 'pt'
        ? 'Uma prova só, com questões dos blocos que você já abriu neste campo. Treino puro: não mexe no progresso nem no cadeado.'
        : 'One mixed exam from the blocks you have already opened in this field. Pure practice: it does not touch progress or locks.'}
    </p>
  </header>

  {#if !field}
    <p class="mt-8 text-[15px]">{$locale === 'pt' ? 'Campo não encontrado.' : 'Field not found.'}</p>
  {:else if blocked}
    <div class="mt-8 rounded-2xl border border-stone-300 px-5 py-8 text-center dark:border-stone-700">
      <p class="text-2xl" aria-hidden="true">🔒</p>
      <p class="mt-2 font-bold">{$locale === 'pt' ? 'Este campo ainda não abriu.' : 'This field is not open yet.'}</p>
      <a href="/campos" class="mt-4 inline-block rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900">
        {$locale === 'pt' ? 'Ver a estrada' : 'See the path'} →
      </a>
    </div>
  {:else if loading}
    <p class="mt-8 text-[14px] text-stone-500 dark:text-stone-400" aria-live="polite">
      {$locale === 'pt' ? 'Montando o simulado…' : 'Building the mock exam…'}
    </p>
  {:else if !exam.length}
    <div class="mt-8 rounded-2xl border border-stone-200 px-5 py-8 text-center dark:border-stone-800">
      <p class="font-bold">{$locale === 'pt' ? 'Nenhuma questão disponível ainda.' : 'No questions available yet.'}</p>
      <p class="mx-auto mt-1 max-w-md text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
        {$locale === 'pt'
          ? 'O simulado mistura os blocos que você já concluiu (ou o passo agora aberto). Comece pelo próximo bloco do campo e volte aqui.'
          : 'The mock exam mixes blocks you have completed (or the currently open step). Start with the field’s next block and come back.'}
      </p>
      <a href={`/campo/${field.id}`} class="mt-4 inline-block rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900">
        {$locale === 'pt' ? 'Voltar ao campo' : 'Back to the field'} →
      </a>
    </div>
  {:else}
    <p class="mono mt-6 text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
      {exam.length} {$locale === 'pt' ? 'questões' : 'questions'}
    </p>
    <div class="mt-3 rounded-2xl border border-stone-200 p-5 dark:border-stone-800 sm:p-6">
      {#key examKey}
        <QuizPlayer
          questions={exam}
          attempts={0}
          bestScore={0}
          alreadyFull={false}
          allSeen={true}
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
