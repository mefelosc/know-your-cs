<script lang="ts">
  /**
   * Movimento 7 — Laboratório com IA (sem backend).
   *
   * O objetivo socrático aparece sempre; o prompt é montado com o progresso
   * real (`kyc-progress-v2`) e as promissórias ainda abertas, para a IA não
   * dar spoiler nem pular a escada. Basta copiar e colar no chat.
   */
  import { onDestroy } from 'svelte';
  import { tt } from '$lib/i18n';
  import type { Locale } from '$lib/i18n';
  import { getOrderedBlocks, resourceCounts } from '$lib/curriculum';
  import { progress } from '$lib/progress';
  import type { BlockAiLab } from '$lib/types';
  import {
    aiLabGoal,
    aiLabPitfalls,
    aiLabVerifyCommand,
    buildAiLabPrompt,
    completedBlocks,
    spoilerBoxes,
    type AiLabMode
  } from '$lib/aiLab';

  export let aiLab: BlockAiLab | null = null;
  export let explainPrompt: string = '';
  export let blockId: string = '';
  export let blockTitle: string = '';
  export let part: number | undefined = undefined;
  export let locale: Locale = 'pt';
  export let mode: AiLabMode = 'socratic';

  $: counts = resourceCounts(locale);
  $: catalog = { blocks: getOrderedBlocks(locale).map((entry) => entry.block), counts };
  $: doneBlocks = completedBlocks($progress, catalog);
  $: doneTitles = doneBlocks.map((block) => block.title);
  $: openBoxes = spoilerBoxes(
    [...doneBlocks.map((block) => block.id), blockId],
    $progress,
    catalog
  ).map((box) => box.term[locale]);

  $: goal = aiLabGoal(aiLab, explainPrompt, blockTitle, locale);
  $: pitfalls = aiLabPitfalls(aiLab, locale);
  $: verify = aiLabVerifyCommand(aiLab);
  $: promptText = buildAiLabPrompt({
    aiLab,
    explainPrompt,
    blockTitle,
    locale,
    done: doneTitles,
    openBoxes,
    part,
    mode
  });

  let copied = false;
  let copyFailed = false;
  let timer: ReturnType<typeof setTimeout> | null = null;

  function stopTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function flash(ok: boolean) {
    stopTimer();
    copied = ok;
    copyFailed = !ok;
    timer = setTimeout(() => {
      copied = false;
      copyFailed = false;
      timer = null;
    }, 2200);
  }

  /** Clipboard API com queda para textarea + execCommand (navegadores antigos). */
  async function copyPrompt() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(promptText);
        flash(true);
        return;
      }
      throw new Error('clipboard indisponível');
    } catch {
      try {
        const area = document.createElement('textarea');
        area.value = promptText;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        flash(ok);
      } catch {
        flash(false);
      }
    }
  }

  onDestroy(stopTimer);

  $: labels = {
    kicker: tt(locale, 'v3_ai_kicker'),
    goal: tt(locale, 'v3_ai_goal'),
    prompt: tt(locale, 'v3_ai_prompt'),
    show: tt(locale, 'v3_ai_prompt_show'),
    hide: tt(locale, 'v3_ai_prompt_hide'),
    copy: tt(locale, 'v3_ai_copy'),
    copied: tt(locale, 'v3_ai_copied'),
    copyFailed: tt(locale, 'v3_ai_copy_failed'),
    context: tt(locale, 'v3_ai_context'),
    blocks: tt(locale, 'v3_ai_context_blocks'),
    open: tt(locale, 'v3_ai_context_open'),
    none: tt(locale, 'v3_ai_context_none'),
    pitfalls: tt(locale, 'v3_ai_pitfalls'),
    verify: tt(locale, 'v3_ai_verify'),
    verifyHint: tt(locale, 'v3_ai_verify_hint'),
    legacy: tt(locale, 'v3_ai_legacy'),
    legacyQ: tt(locale, 'v3_show_legacy_prompt'),
    modeSocratic: locale === 'pt' ? 'Tutor Socrático' : 'Socratic tutor',
    modeProof: locale === 'pt' ? 'Juiz de Provas' : 'Proof judge',
    modeCounter: locale === 'pt' ? 'Contraexemplos' : 'Counterexamples',
    modeGroup: locale === 'pt' ? 'Modo do laboratório com IA' : 'AI lab mode'
  };
</script>

<section
  id="ai-lab"
  class="scroll-mt-28 rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6"
  aria-labelledby="ai-lab-title-{blockId}"
>
  <p class="mono text-[10px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{labels.kicker}</p>
  <h2 id="ai-lab-title-{blockId}" class="serif text-xl font-bold mt-0.5">{labels.goal}</h2>
  <p class="mt-1.5 text-[15px] leading-relaxed text-stone-700 dark:text-stone-200">{goal}</p>
  {#if !aiLab}
    <p class="mono mt-1.5 text-[11px] leading-snug text-stone-500 dark:text-stone-400">{labels.legacy}</p>
  {:else if explainPrompt}
    <details class="mt-1.5">
      <summary class="mono cursor-pointer text-[11px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200">
        {labels.legacyQ}
      </summary>
      <p class="mt-1 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">{explainPrompt}</p>
    </details>
  {/if}

  <div class="ai-modes mt-4" role="group" aria-label={labels.modeGroup}>
    <button
      type="button"
      class="ai-mode-btn"
      data-mode="socratic"
      aria-pressed={mode === 'socratic'}
      on:click={() => (mode = 'socratic')}
    >{labels.modeSocratic}</button>
    <button
      type="button"
      class="ai-mode-btn"
      data-mode="proof_judge"
      aria-pressed={mode === 'proof_judge'}
      on:click={() => (mode = 'proof_judge')}
    >{labels.modeProof}</button>
    <button
      type="button"
      class="ai-mode-btn"
      data-mode="counterexample"
      aria-pressed={mode === 'counterexample'}
      on:click={() => (mode = 'counterexample')}
    >{labels.modeCounter}</button>
  </div>

  <div class="mono mt-3 flex flex-wrap items-center gap-1.5 text-[10px] uppercase tracking-[0.12em]">
    <span class="rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-2.5 py-1 text-stone-700 dark:text-stone-300">
      {labels.context}: {doneTitles.length} {labels.blocks}
    </span>
    <span class="rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-2.5 py-1 text-stone-700 dark:text-stone-300">
      {openBoxes.length} {labels.open}
    </span>
    {#if doneTitles.length === 0}
      <span class="rounded-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 px-2.5 py-1">{labels.none}</span>
    {/if}
  </div>

  <div class="mt-3 flex flex-wrap items-center gap-2">
    <button
      type="button"
      on:click={copyPrompt}
      class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-sm px-4 py-2.5 hover:opacity-90 transition-opacity"
      aria-live="polite"
    >
      {copied ? `✓ ${labels.copied}` : copyFailed ? labels.copyFailed : labels.copy}
    </button>
    <details class="group min-w-0 flex-1">
      <summary class="mono cursor-pointer text-[11px] uppercase tracking-[0.14em] text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 list-none">
        <span class="inline-block transition-transform group-open:rotate-90" aria-hidden="true">›</span>
        {labels.show}
      </summary>
      <div class="mt-2 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-stone-100/70 dark:bg-white/[0.04] px-3 py-1.5">
          <p class="mono text-[10px] uppercase tracking-[0.14em] text-stone-600 dark:text-stone-400">{labels.prompt}</p>
          <p class="mono text-[10px] tabular-nums text-stone-500 dark:text-stone-400">{promptText.length} <span aria-hidden="true">·</span> {doneTitles.length} {labels.blocks}</p>
        </div>
        <pre class="mono max-h-72 overflow-auto whitespace-pre-wrap break-words px-3 py-2.5 text-[11.5px] leading-relaxed text-stone-700 dark:text-stone-300 select-text">{promptText}</pre>
      </div>
    </details>
  </div>

  {#if pitfalls.length}
    <div class="mt-4">
      <p class="mono text-[10px] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-200">⚠ {labels.pitfalls}</p>
      <ul class="mt-1.5 space-y-1 text-[13px] leading-relaxed text-stone-700 dark:text-stone-300">
        {#each pitfalls as pitfall, index (index)}
          <li class="flex gap-2">
            <span class="mono shrink-0 text-[10px] tabular-nums text-stone-500 dark:text-stone-400" aria-hidden="true">{index + 1}.</span>
            <span class="min-w-0">{pitfall}</span>
          </li>
        {/each}
      </ul>
    </div>
  {/if}

  {#if verify}
    <div class="mt-3">
      <p class="mono text-[10px] uppercase tracking-[0.18em] text-stone-600 dark:text-stone-400">✓ {labels.verify}</p>
      <p class="mt-0.5 text-[12px] leading-snug text-stone-600 dark:text-stone-400">{labels.verifyHint}</p>
      <code class="mono mt-1.5 block overflow-x-auto rounded-xl bg-stone-950 text-stone-100 px-3 py-2 text-[12px] whitespace-pre">{verify}</code>
    </div>
  {/if}
</section>

<style>
  /* Modos do laboratório (piloto mantido) na linguagem dos chips da casa:
     trilho em pedra, modo ativo em pedra sólida — sem cor por modo. */
  .ai-modes {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 4px;
    border-radius: 999px;
    background: rgb(247 243 234 / 0.85);
    border: 1px solid rgb(120 113 108 / 0.35);
    width: fit-content;
    max-width: 100%;
  }
  :global(.dark) .ai-modes {
    background: rgb(41 37 36 / 0.85);
    border-color: rgb(245 240 230 / 0.16);
  }
  .ai-mode-btn {
    border: 1px solid transparent;
    border-radius: 999px;
    padding: 6px 14px;
    font-size: 13px;
    font-weight: 600;
    color: #57534e;
    background: transparent;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;
  }
  :global(.dark) .ai-mode-btn {
    color: #a8a29e;
  }
  .ai-mode-btn:hover {
    color: #1c1917;
  }
  :global(.dark) .ai-mode-btn:hover {
    color: #f5f0e6;
  }
  .ai-mode-btn[aria-pressed='true'] {
    background: #1c1917;
    border-color: #1c1917;
    color: #f5f0e6;
  }
  :global(.dark) .ai-mode-btn[aria-pressed='true'] {
    background: #f5f0e6;
    border-color: #f5f0e6;
    color: #1c1917;
  }
  @media (prefers-reduced-motion: reduce) {
    .ai-mode-btn {
      transition: none;
    }
  }
</style>
