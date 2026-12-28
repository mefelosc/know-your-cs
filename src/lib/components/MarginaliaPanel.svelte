<script lang="ts">
  /**
   * MARGEM VIVA (Spec 2) — painel dos 3 blocos-modelo no verbete clássico.
   *
   * `section="notes"`: tradução direta + 3 notas §1/§2/§3 que se acendem
   * com a nota ativa e, ao clicar, mandam a página rolar até a etapa
   * (`selectMarker`, tratado por quem monta). `section="mandate"`: o
   * mandato duplo Teorema + Código — pilar formal e experimento mínimo,
   * com os dois checkboxes persistidos em `kyc-marginalia-v1`. Sem margem
   * para o bloco, o componente não renderiza nada.
   */
  import { createEventDispatcher, onDestroy } from 'svelte';
  import type { Locale } from '$lib/i18n';
  import {
    getMarginalia,
    marginaliaCompletion,
    marginaliaProgress,
    toggleExpDone,
    toggleProofDone,
    type BlockMarginalia
  } from '$lib/marginalia';

  export let blockId: string = '';
  export let locale: Locale = 'pt';
  export let marginalia: BlockMarginalia | null = null;
  export let section: 'notes' | 'mandate' | 'all' = 'all';
  export let activeMarker: string | null = null;

  const dispatch = createEventDispatcher<{
    selectMarker: { marker: string; stepIndex: number };
  }>();

  $: resolved = marginalia ?? getMarginalia(blockId, locale);
  $: completion = marginaliaCompletion($marginaliaProgress, blockId);

  $: L = {
    direct: locale === 'pt' ? 'Tradução direta' : 'Direct translation',
    formalPillar: locale === 'pt' ? 'Pilar formal' : 'Formal pillar',
    proofDone: locale === 'pt' ? 'Prova formal verificada' : 'Formal proof verified',
    experiment: locale === 'pt' ? 'Experimento mínimo' : 'Minimum experiment',
    expDone: locale === 'pt' ? 'Experimento executado' : 'Experiment run',
    copy: locale === 'pt' ? 'Copiar' : 'Copy',
    copied: locale === 'pt' ? 'Copiado ✓' : 'Copied ✓',
    mandate: locale === 'pt' ? 'Mandato duplo' : 'Double mandate',
    verifyLabel: locale === 'pt' ? 'Como conferir' : 'How to check'
  };

  function kindLabel(kind: string): string {
    if (kind === 'skip') return locale === 'pt' ? 'O que adiar' : 'What to postpone';
    if (kind === 'intuition') return locale === 'pt' ? 'Intuição oculta' : 'Hidden intuition';
    return locale === 'pt' ? 'Onde o caldo entorna' : 'Where it goes wrong';
  }

  $: noteKindLabels = resolved
    ? resolved.notes.map((note) => kindLabel(note.kind))
    : [];

  function select(note: { marker: string; stepIndex: number }) {
    dispatch('selectMarker', { marker: note.marker, stepIndex: note.stepIndex });
  }

  let copied = false;
  let copyTimer: ReturnType<typeof setTimeout> | null = null;
  onDestroy(() => {
    if (copyTimer) clearTimeout(copyTimer);
  });
  async function copyCommand(command: string) {
    try {
      await navigator.clipboard.writeText(command);
      copied = true;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => (copied = false), 2000);
    } catch {
      copied = false;
    }
  }
</script>

{#if resolved}
  {#if section === 'notes' || section === 'all'}
    <div class="marginalia-notes">
      <div class="direct-truth">
        <p class="direct-label">{L.direct}</p>
        <p class="direct-body">{resolved.brutalTruth}</p>
      </div>

      <div class="note-grid" role="group" aria-label={locale === 'pt' ? 'Notas da margem viva' : 'Marginalia notes'}>
        {#each resolved.notes as note, i (note.marker)}
          <button
            type="button"
            class="note-card"
            data-marker={note.marker}
            data-kind={note.kind}
            data-active={activeMarker === note.marker ? 'true' : 'false'}
            aria-pressed={activeMarker === note.marker}
            on:click={() => select(note)}
          >
            <span class="note-head">
              <span class="note-marker">{note.marker}</span>
              <span class="note-kind">{noteKindLabels[i]}</span>
            </span>
            <span class="note-title">{note.title}</span>
            <span class="note-body">{note.body}</span>
          </button>
        {/each}
      </div>
    </div>
  {/if}

  {#if section === 'mandate' || section === 'all'}
    <div class="mandate">
      <div class="mandate-head">
        <p class="mandate-title">{L.mandate}</p>
        <span class="mandate-seal" aria-label={`${completion.done}/2`}>
          {completion.done}/2
        </span>
      </div>

      <div class="mandate-grid">
        <section class="pillar formal" aria-label={L.formalPillar}>
          <p class="mandate-kicker">{L.formalPillar}</p>
          <h3 class="pillar-title">{resolved.formalPillar.title}</h3>
          <p class="pillar-statement">{resolved.formalPillar.statement}</p>
          <ul class="pillar-checklist">
            {#each resolved.formalPillar.checklist as item (item)}
              <li>{item}</li>
            {/each}
          </ul>
          <label class="done-check">
            <input
              type="checkbox"
              checked={completion.proofDone}
              on:change={() => marginaliaProgress.update((state) => toggleProofDone(state, blockId))}
            />
            <span>{L.proofDone}</span>
          </label>
        </section>

        <section class="pillar experiment" aria-label={L.experiment}>
          <p class="mandate-kicker">
            {L.experiment} · <span class="duration">{resolved.experiment.duration}</span>
          </p>
          <h3 class="pillar-title">{resolved.experiment.title}</h3>
          <p class="pillar-statement">{resolved.experiment.goal}</p>
          <div class="command-box">
            <div class="command-head">
              <span class="mono-label">terminal</span>
              <button type="button" class="copy-btn" on:click={() => copyCommand(resolved.experiment.command)}>
                {copied ? L.copied : L.copy}
              </button>
            </div>
            <pre class="command-pre">{resolved.experiment.command}</pre>
          </div>
          <p class="verify-line">
            <strong>{L.verifyLabel}:</strong> {resolved.experiment.verify}
          </p>
          <label class="done-check">
            <input
              type="checkbox"
              checked={completion.expDone}
              on:change={() => marginaliaProgress.update((state) => toggleExpDone(state, blockId))}
            />
            <span>{L.expDone}</span>
          </label>
        </section>
      </div>
    </div>
  {/if}
{/if}

<style>
  .marginalia-notes {
    margin-top: 28px;
  }
  .direct-truth {
    border-left: 3px solid var(--f-margin, #b45309);
    background: var(--f-margin-soft, rgb(217 119 6 / 0.08));
    border-radius: 0 14px 14px 0;
    padding: 16px 20px;
  }
  .direct-label {
    font-family: var(--f-font-mono, 'IBM Plex Mono', ui-monospace, monospace);
    font-size: 10.5px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--f-margin, #b45309);
    margin: 0 0 6px;
  }
  .direct-body {
    margin: 0;
    font-size: 16.5px;
    line-height: 1.6;
    color: var(--f-ink, #1d1d1f);
  }
  .note-grid {
    display: grid;
    gap: 12px;
    margin-top: 14px;
  }
  @media (min-width: 760px) {
    .note-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .note-card {
    text-align: left;
    border: 1px solid var(--f-border, rgb(28 25 23 / 0.12));
    border-left: 3px solid var(--f-margin-border, rgb(217 119 6 / 0.35));
    background: var(--f-surface, #fffdf7);
    border-radius: 12px;
    padding: 14px 16px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 6px;
    transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
  }
  .note-card:hover,
  .note-card[data-active='true'] {
    transform: translateY(-2px);
    border-color: var(--f-margin, #b45309);
    background: var(--f-margin-soft, rgb(217 119 6 / 0.08));
  }
  .note-head {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .note-marker {
    font-family: var(--f-font-mono, 'IBM Plex Mono', ui-monospace, monospace);
    font-weight: 700;
    font-size: 13px;
    color: var(--f-margin, #b45309);
  }
  .note-kind {
    font-family: var(--f-font-mono, 'IBM Plex Mono', ui-monospace, monospace);
    font-size: 10px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--f-muted, #78716c);
  }
  .note-title {
    font-family: var(--f-font-display, 'Instrument Serif', Georgia, serif);
    font-weight: 400;
    font-size: 18px;
    color: var(--f-ink, #1c1917);
  }
  .note-body {
    font-size: 13.5px;
    line-height: 1.6;
    color: var(--f-muted, #78716c);
  }

  .mandate-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
  }
  .mandate-title {
    font-family: var(--f-font-display, 'Instrument Serif', Georgia, serif);
    font-weight: 400;
    font-size: 22px;
    margin: 0;
    color: var(--f-ink, #1c1917);
  }
  .mandate-seal {
    font-family: var(--f-font-mono, 'IBM Plex Mono', ui-monospace, monospace);
    font-size: 12px;
    font-weight: 700;
    padding: 4px 12px;
    border-radius: 999px;
    border: 1px solid var(--f-border, #d2d2d7);
    color: var(--f-muted, #6e6e73);
    background: var(--f-surface-alt, #f5f5f7);
  }
  .mandate-grid {
    display: grid;
    gap: 16px;
  }
  @media (min-width: 900px) {
    .mandate-grid {
      /* minmax(0, …): sem isto, o <pre> do experimento (min-content enorme)
         estica o track dele e espreme o pilar formal. */
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
  }
  .pillar {
    min-width: 0;
    border-radius: 16px;
    padding: 20px;
    background: var(--f-surface, #ffffff);
  }
  .pillar.formal {
    border: 1px solid var(--f-formal-border, rgb(28 25 23 / 0.15));
    border-left: 3px solid var(--f-formal, #b45309);
    background: var(--f-formal-soft, rgb(217 119 6 / 0.06));
  }
  .pillar.experiment {
    border: 1px solid var(--f-sys-border, rgb(28 25 23 / 0.15));
    border-left: 3px solid var(--f-sys, #57534e);
    background: var(--f-sys-soft, rgb(28 25 23 / 0.03));
  }
  .mandate-kicker {
    font-family: var(--f-font-mono, 'IBM Plex Mono', ui-monospace, monospace);
    font-size: 10.5px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    margin: 0 0 8px;
    color: var(--f-muted, #78716c);
  }
  .formal .mandate-kicker {
    color: var(--f-formal, #b45309);
  }
  .experiment .mandate-kicker {
    color: var(--f-sys, #57534e);
  }
  .pillar-title {
    font-family: var(--f-font-display, 'Instrument Serif', Georgia, serif);
    font-size: 22px;
    font-weight: 400;
    line-height: 1.25;
    margin: 0 0 8px;
    color: var(--f-ink, #1c1917);
  }
  .pillar-statement {
    font-size: 14.5px;
    line-height: 1.65;
    margin: 0 0 12px;
    color: var(--f-ink, #1d1d1f);
  }
  .pillar-checklist {
    margin: 0 0 16px;
    padding-left: 20px;
    font-size: 13.5px;
    line-height: 1.65;
    color: var(--f-muted, #6e6e73);
  }
  .command-box {
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid var(--f-border, #d2d2d7);
    background: #101319;
    margin-bottom: 12px;
  }
  .command-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 12px;
    background: rgb(255 255 255 / 0.06);
  }
  .mono-label {
    font-family: var(--f-font-mono, 'IBM Plex Mono', ui-monospace, monospace);
    font-size: 10.5px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #a1a1a6;
  }
  .copy-btn {
    font-size: 12px;
    font-weight: 600;
    border-radius: 8px;
    padding: 4px 12px;
    border: 1px solid rgb(255 255 255 / 0.25);
    background: transparent;
    color: #f5f5f7;
    cursor: pointer;
    transition: background 0.2s ease;
  }
  .copy-btn:hover {
    background: rgb(255 255 255 / 0.12);
  }
  .command-pre {
    margin: 0;
    padding: 12px 14px;
    overflow-x: auto;
    font-family: var(--f-font-mono, 'IBM Plex Mono', ui-monospace, monospace);
    font-size: 12px;
    line-height: 1.55;
    color: #e8e8ec;
    white-space: pre;
  }
  .verify-line {
    font-size: 13.5px;
    line-height: 1.6;
    color: var(--f-muted, #6e6e73);
    margin: 0 0 16px;
  }
  .done-check {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    font-weight: 600;
    color: var(--f-ink, #1d1d1f);
    cursor: pointer;
  }
  .done-check input {
    width: 18px;
    height: 18px;
    accent-color: var(--f-accent, #b45309);
    cursor: pointer;
  }
  @media (prefers-reduced-motion: reduce) {
    .note-card,
    .copy-btn {
      transition: none;
    }
    .note-card:hover,
    .note-card[data-active='true'] {
      transform: none;
    }
  }
</style>
