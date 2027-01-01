<script lang="ts">
  import { onDestroy } from 'svelte';
  import type { Locale } from '$lib/i18n';
  import { tt } from '$lib/i18n';
  import type { BlockAiLab, OpenModelAnswer, SelfCheck } from '$lib/types';
  import { studyNotes, setBlockExplain } from '$lib/notes';
  import { progress, recordSelfCheck } from '$lib/progress';
  import { gamification, applyActivity, todayLocal } from '$lib/gamification';

  export let blockId: string;
  export let blockTitle: string;
  export let explainPrompt: string = '';
  export let aiLab: BlockAiLab | undefined = undefined;
  export let completedTitles: string[] = [];
  export let locale: Locale = 'pt';
  export let modelAnswer: OpenModelAnswer | null = null;
  export let compact = false;

  $: pt = locale === 'pt';
  $: draft = $studyNotes[blockId]?.explain ?? '';
  $: hasDraft = draft.trim().length >= 15;
  $: selfCheckVal = $progress.selfCheck[blockId] as SelfCheck | undefined;

  let copiedPrompt = false;
  let copiedCmd = false;
  let promptTimer: ReturnType<typeof setTimeout> | null = null;
  let cmdTimer: ReturnType<typeof setTimeout> | null = null;

  onDestroy(() => {
    if (promptTimer) clearTimeout(promptTimer);
    if (cmdTimer) clearTimeout(cmdTimer);
  });

  function onDraftInput(e: Event) {
    const val = (e.currentTarget as HTMLTextAreaElement).value;
    setBlockExplain(blockId, val);
  }

  function chooseSelfCheck(val: SelfCheck) {
    recordSelfCheck(blockId, val);
    gamification.update((g) => applyActivity(g, { type: 'selfcheck', blockId }, todayLocal()));
  }

  $: blocksText =
    completedTitles.length > 0
      ? completedTitles.slice(-8).join(', ')
      : pt
        ? 'início da jornada (sem pré-requisitos fechados ainda)'
        : 'start of the journey (no completed prerequisites yet)';

  $: fullPrompt = (() => {
    const base = aiLab
      ? aiLab.promptTemplate[locale].replace('{blocos}', blocksText)
      : pt
        ? `Já estudei: ${blocksText}. Estou estudando o bloco "${blockTitle}".`
        : `I have studied: ${blocksText}. I am studying the block "${blockTitle}".`;

    const socraticRule = pt
      ? 'REGRAS DO TUTOR SOCRÁTICO: NÃO me entregue a resposta pronta nem reescreva o texto por mim. Aponte apenas o primeiro erro ou lacuna no meu raciocínio e me faça UMA pergunta guiada para eu corrigir sozinho.'
      : 'SOCRATIC TUTOR RULES: DO NOT hand me the finished answer or rewrite my explanation for me. Point only to the first flaw or gap in my reasoning and ask ONE guided question so I can fix it myself.';

    const draftSection = draft.trim()
      ? pt
        ? `\n\nMINHA EXPLICAÇÃO COM MINHAS PALAVRAS:\n${draft.trim()}`
        : `\n\nMY EXPLANATION IN MY OWN WORDS:\n${draft.trim()}`
      : pt
        ? `\n\nDESAFIO DE AUTO-CHECAGEM:\n${explainPrompt}\n\nComece me fazendo uma pergunta para testar se eu realmente entendi o mecanismo deste bloco.`
        : `\n\nSELF-CHECK PROMPT:\n${explainPrompt}\n\nStart by asking me one question to test whether I truly understand this block's mechanism.`;

    return `${socraticRule}\n\n${base}${draftSection}`;
  })();

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(fullPrompt);
      copiedPrompt = true;
      if (promptTimer) clearTimeout(promptTimer);
      promptTimer = setTimeout(() => (copiedPrompt = false), 2200);
    } catch {
      copiedPrompt = false;
    }
  }

  async function copyVerifyCmd() {
    if (!aiLab?.verifyCommand) return;
    try {
      await navigator.clipboard.writeText(aiLab.verifyCommand);
      copiedCmd = true;
      if (cmdTimer) clearTimeout(cmdTimer);
      cmdTimer = setTimeout(() => (copiedCmd = false), 2000);
    } catch {
      copiedCmd = false;
    }
  }
</script>

{#if explainPrompt || aiLab}
  <section
    id="auto-checagem"
    aria-labelledby="selfcheck-title-{blockId}"
    class="rounded-3xl border border-stone-200 bg-[#faf6ee] p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900/60"
  >
    <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
      {pt ? 'Auto-checagem · Tutor IA Socrático' : 'Self-check · Socratic AI Tutor'}
    </p>
    <h3 id="selfcheck-title-{blockId}" class="serif mt-1 text-xl font-bold leading-snug">
      {pt ? 'Explique com suas palavras antes do quiz' : 'Explain it in your own words before the quiz'}
    </h3>

    {#if explainPrompt}
      <p class="mt-2 text-[0.875rem] leading-relaxed text-stone-700 dark:text-stone-300">
        {explainPrompt}
      </p>
    {/if}

    <label for="explain-draft-{blockId}" class="sr-only">
      {pt ? 'Seu rascunho de explicação' : 'Your explanation draft'}
    </label>
    <textarea
      id="explain-draft-{blockId}"
      value={draft}
      on:input={onDraftInput}
      rows="3"
      placeholder={pt
        ? 'Rascunhe aqui em 2–4 frases (salvo só no seu navegador; vai junto se você copiar o prompt de Tutor IA)...'
        : 'Draft 2–4 sentences here (saved locally in your browser; included if you copy the AI Tutor prompt)...'}
      class="mt-3 w-full resize-y rounded-2xl border border-stone-300 bg-white/80 px-3.5 py-2.5 text-[0.84375rem] leading-relaxed text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-500/50 dark:border-stone-700 dark:bg-stone-950/60 dark:text-stone-100 dark:placeholder:text-stone-500"
    ></textarea>

    <div class="mt-3 flex flex-wrap items-center gap-2">
      <button
        type="button"
        on:click={copyPrompt}
        class="rounded-xl bg-stone-900 px-4 py-2 text-[0.8125rem] font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
      >
        {copiedPrompt
          ? pt
            ? '✓ Prompt Socrático copiado!'
            : '✓ Socratic prompt copied!'
          : pt
            ? '✦ Copiar prompt de Tutor IA Socrático'
            : '✦ Copy Socratic AI Tutor prompt'}
      </button>

      <div class="ml-auto flex flex-wrap items-center gap-1.5" role="group" aria-label={pt ? 'Autoavaliação' : 'Self-assessment'}>
        <button
          type="button"
          on:click={() => chooseSelfCheck('yes')}
          aria-pressed={selfCheckVal === 'yes'}
          class="mono rounded-full border px-2.5 py-1 text-[0.6875rem] font-semibold transition-colors {selfCheckVal === 'yes'
            ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
            : 'border-stone-300 text-stone-600 hover:border-stone-500 dark:border-stone-700 dark:text-stone-300'}"
        >✓ {pt ? 'Domino' : 'Got it'}</button>
        <button
          type="button"
          on:click={() => chooseSelfCheck('maybe')}
          aria-pressed={selfCheckVal === 'maybe'}
          class="mono rounded-full border px-2.5 py-1 text-[0.6875rem] font-semibold transition-colors {selfCheckVal === 'maybe'
            ? 'border-amber-600 bg-amber-500/20 text-amber-900 dark:text-amber-200'
            : 'border-stone-300 text-stone-600 hover:border-stone-500 dark:border-stone-700 dark:text-stone-300'}"
        >◐ {pt ? 'Mais ou menos' : 'Shaky'}</button>
        <button
          type="button"
          on:click={() => chooseSelfCheck('no')}
          aria-pressed={selfCheckVal === 'no'}
          class="mono rounded-full border px-2.5 py-1 text-[0.6875rem] font-semibold transition-colors {selfCheckVal === 'no'
            ? 'border-stone-900 bg-stone-200 text-stone-900 dark:border-stone-500 dark:bg-stone-800 dark:text-stone-100'
            : 'border-stone-300 text-stone-600 hover:border-stone-500 dark:border-stone-700 dark:text-stone-300'}"
        >↺ {pt ? 'Ainda travo' : 'Still stuck'}</button>
      </div>
    </div>

    {#if modelAnswer}
      <details
        class="mt-4 rounded-2xl border transition-colors {hasDraft
          ? 'border-amber-500/75 bg-amber-500/[0.10] ring-1 ring-amber-500/25 dark:border-amber-400/70 dark:bg-amber-500/[0.12] dark:ring-amber-400/20'
          : 'border-amber-500/35 bg-amber-500/[0.04] dark:border-amber-500/30 dark:bg-amber-500/[0.05]'}"
      >
        <summary class="flex cursor-pointer list-none flex-wrap items-center gap-2 px-3.5 py-2.5 text-[0.8125rem] font-semibold text-stone-800 hover:text-stone-950 dark:text-stone-200 dark:hover:text-white">
          <span aria-hidden="true">◎</span>
          <span>{tt(locale, 'open_model_show')}</span>
          {#if hasDraft}
            <span class="mono rounded-full border border-amber-500/60 bg-amber-500/15 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-amber-900 dark:text-amber-200">
              {pt ? 'Pronto para comparar' : 'Ready to compare'}
            </span>
          {/if}
          <span class="mono ml-auto text-[0.6875rem] text-stone-500 dark:text-stone-400">▸</span>
        </summary>
        <div class="space-y-3 border-t border-amber-500/20 px-3.5 py-3 text-[0.84375rem] dark:border-amber-500/20">
          <p class="leading-relaxed text-stone-800 dark:text-stone-200">{modelAnswer.summary}</p>
          <div>
            <p class="mono text-[0.625rem] font-bold uppercase tracking-[0.16em] text-amber-800 dark:text-amber-200">
              {tt(locale, 'open_model_criteria')}
            </p>
            <ul class="mt-1.5 list-disc space-y-1 pl-5 text-[0.8125rem] leading-relaxed text-stone-700 dark:text-stone-300">
              {#each modelAnswer.criteria as crit}
                <li>{crit}</li>
              {/each}
            </ul>
          </div>
          <p class="text-[0.71875rem] text-stone-500 dark:text-stone-400">{tt(locale, 'open_model_hint')}</p>
        </div>
      </details>
    {/if}

    {#if aiLab && !compact}
      <details class="mt-4 rounded-2xl border border-stone-200/90 bg-white/50 dark:border-stone-800 dark:bg-white/[0.02]">
        <summary class="flex cursor-pointer list-none items-center gap-2 px-3.5 py-2.5 text-[0.78125rem] font-semibold text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100">
          <span>{pt ? 'Checklist anti-alucinação (3 erros típicos de IA neste bloco)' : 'Anti-hallucination checklist (3 common AI traps in this block)'}</span>
          <span class="mono ml-auto text-[0.6875rem] opacity-60">▸</span>
        </summary>
        <div class="space-y-3 border-t border-stone-200/80 px-3.5 py-3 text-[0.8125rem] dark:border-stone-800">
          <p class="leading-relaxed text-stone-700 dark:text-stone-300">
            <strong class="font-semibold text-stone-900 dark:text-stone-100">{pt ? 'Alvo:' : 'Goal:'}</strong>
            {aiLab.goal[locale]}
          </p>
          <ul class="list-disc space-y-1 pl-5 text-stone-600 dark:text-stone-400">
            {#each aiLab.pitfalls[locale] as pit}
              <li>{pit}</li>
            {/each}
          </ul>
          {#if aiLab.verifyCommand}
            <div>
              <p class="mono text-[0.625rem] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                {pt ? 'Comando de prova no seu terminal' : 'Local verification command'}
              </p>
              <div class="mt-1 flex flex-wrap items-center gap-2">
                <pre class="mono min-w-0 flex-1 overflow-x-auto rounded-xl bg-stone-950 px-3 py-2 text-[0.71875rem] text-stone-100">{aiLab.verifyCommand}</pre>
                <button
                  type="button"
                  on:click={copyVerifyCmd}
                  class="mono shrink-0 rounded-lg border border-stone-300 px-2.5 py-1.5 text-[0.6875rem] font-semibold hover:border-stone-500 dark:border-stone-700"
                >{copiedCmd ? (pt ? 'Copiado' : 'Copied') : (pt ? 'Copiar' : 'Copy')}</button>
              </div>
            </div>
          {/if}
        </div>
      </details>
    {/if}
  </section>
{/if}
