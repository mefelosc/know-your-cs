import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * Tour guiado de primeira visita.
 *
 * Regras (decididas com o template Jornada›Campo›Bloco):
 * - abre sozinho só na primeira visita à Home ou a /campos, quando o navegador
 *   não tem a marca `kyc-tour-seen-v1` E não tem progresso anterior;
 * - quem já tem progresso (quiz, vistos, autoconsciência ou tentativas) nunca
 *   é interrompido;
 * - fechar/pular grava a marca; o botão "Tour" do cabeçalho reabre sempre;
 * - `resetProgress()` remove a marca junto com o progresso, então um recomeço
 *   do zero volta a merecer o tour.
 */
export const TOUR_SEEN_KEY = 'kyc-tour-seen-v1';
export const PROGRESS_KEY = 'kyc-progress-v2';
export const TOUR_STEPS = 4;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function defaultStorage(): StorageLike | null {
  if (!browser || typeof localStorage === 'undefined') return null;
  try {
    return localStorage;
  } catch {
    return null;
  }
}

/** Estado global do modal: o cabeçalho abre, o componente renderiza. */
export const tourOpen = writable(false);

export function openTour(): void {
  tourOpen.set(true);
}

export function closeTour(): void {
  tourOpen.set(false);
}

/**
 * Payload de `kyc-progress-v2` tem conteúdo? Qualquer bloco no quiz, visto,
 * autoconsciência ou tentativas conta como histórico — mesmo 0% no quiz com
 * um recurso marcado. Payload vazio/corrompido = visitante novo.
 */
export function progressHasData(raw: string | null): boolean {
  if (!raw) return false;
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown> | null;
    if (!parsed || typeof parsed !== 'object') return false;
    return ['quizBest', 'selfCheck', 'viewed', 'tries'].some((key) => {
      const value = parsed[key];
      return !!value && typeof value === 'object' && Object.keys(value as object).length > 0;
    });
  } catch {
    return false;
  }
}

/** Decide (sem abrir nada) se o tour deve aparecer sozinho nesta visita. */
export function shouldAutoOpenTour(storage: StorageLike | null = defaultStorage()): boolean {
  if (!storage) return false;
  try {
    if (storage.getItem(TOUR_SEEN_KEY)) return false;
    return !progressHasData(storage.getItem(PROGRESS_KEY));
  } catch {
    return false;
  }
}

/** Fechar, pular ou concluir o tour: não incomodar de novo automaticamente. */
export function markTourSeen(storage: StorageLike | null = defaultStorage()): void {
  if (!storage) return;
  try {
    storage.setItem(TOUR_SEEN_KEY, '1');
  } catch {
    // storage bloqueado/cheio: o tour só pode reaparecer no próximo carregamento
  }
}

/** Reset completo: limpa a marca (o botão do cabeçalho continua reabrindo). */
export function resetTourSeen(storage: StorageLike | null = defaultStorage()): void {
  tourOpen.set(false);
  if (!storage) return;
  try {
    storage.removeItem(TOUR_SEEN_KEY);
  } catch {
    // ignora
  }
}
