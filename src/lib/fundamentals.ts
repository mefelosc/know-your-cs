/**
 * FUNDAMENTOS MARCÁVEIS — a checklist "O que você vai aprender" que abre o
 * bloco (inspiração facul.dev, 2026-12-11): os itens do Mapa do bloco
 * (overview do verbete) são marcados pelo aluno conforme ele avança na leitura.
 *
 * Persistência: `kyc-fundamentals-v1` (entra no backup), chaves
 * `${blockId}#${index}` — o índice é a posição no overview, então vistos de
 * vídeo/leitura (`kyc-progress-v2`) e fundamentos não se misturam.
 * Marcar fundamento NÃO conclui bloco: é ensaio de leitura; a conclusão
 * continua sendo quiz 100% + recursos vistos.
 */
import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export const FUNDAMENTALS_KEY = 'kyc-fundamentals-v1';

export type FundamentalsState = Record<string, true>;

export function emptyFundamentalsState(): FundamentalsState {
  return {};
}

function keyOf(blockId: string, index: number): string {
  return `${blockId}#${index}`;
}

/** Alterna um fundamento (puro: não muta o estado recebido). */
export function toggleFundamental(
  state: FundamentalsState,
  blockId: string,
  index: number
): FundamentalsState {
  const next = { ...state };
  const key = keyOf(blockId, index);
  if (next[key]) delete next[key];
  else next[key] = true;
  return next;
}

export function isFundamentalDone(
  state: FundamentalsState,
  blockId: string,
  index: number
): boolean {
  return state[keyOf(blockId, index)] === true;
}

/** Quantos fundamentos (0..total) já marcados neste bloco. */
export function fundamentalsProgress(
  state: FundamentalsState,
  blockId: string,
  total: number
): { done: number; total: number; complete: boolean } {
  let done = 0;
  for (let i = 0; i < total; i++) {
    if (state[keyOf(blockId, i)] === true) done++;
  }
  return { done, total, complete: total > 0 && done === total };
}

function loadFundamentalsState(): FundamentalsState {
  if (!browser) return emptyFundamentalsState();
  try {
    const raw = localStorage.getItem(FUNDAMENTALS_KEY);
    if (!raw) return emptyFundamentalsState();
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return emptyFundamentalsState();
    }
    const state: FundamentalsState = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (value === true) state[key] = true;
    }
    return state;
  } catch {
    return emptyFundamentalsState();
  }
}

/** Fundamentos marcados (`kyc-fundamentals-v1`), lidos uma vez e regravados a cada mudança. */
export const fundamentals = writable<FundamentalsState>(loadFundamentalsState());

if (browser) {
  fundamentals.subscribe((state) => {
    try {
      localStorage.setItem(FUNDAMENTALS_KEY, JSON.stringify(state));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}
