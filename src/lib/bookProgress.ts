/**
 * Acompanhamento pessoal opcional dos livros-base por campo.
 *
 * Nunca bloqueia o progresso técnico (quiz 100% segue como única porteira).
 * Chave independente de idioma: `${fieldId}::${coreIdx}` (ordem PT/EN pareada).
 * Persistência: `kyc-book-status-v1`, entra no backup JSON.
 */
import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export type BookReadingStatus = 'reading' | 'done';
export type BookStatusState = Record<string, BookReadingStatus>;

export const BOOK_STATUS_KEY = 'kyc-book-status-v1';

export function bookStatusKey(fieldId: string, coreIdx: number): string {
  return `${fieldId}::${coreIdx}`;
}

export function emptyBookStatus(): BookStatusState {
  return {};
}

export function parseBookStatus(raw: string | null | undefined): BookStatusState {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: BookStatusState = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (v === 'reading' || v === 'done') out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

export function setBookStatus(
  state: BookStatusState,
  key: string,
  status: BookReadingStatus | null
): BookStatusState {
  const next: BookStatusState = { ...state };
  if (status === null) delete next[key];
  else next[key] = status;
  return next;
}

export function cycleBookStatus(state: BookStatusState, key: string): BookStatusState {
  const cur = state[key];
  if (!cur) return setBookStatus(state, key, 'reading');
  if (cur === 'reading') return setBookStatus(state, key, 'done');
  return setBookStatus(state, key, null);
}

export function pendingCoreBookCount(
  state: BookStatusState,
  fieldId: string,
  coreCount: number
): number {
  let pending = 0;
  for (let i = 0; i < coreCount; i++) {
    if (state[bookStatusKey(fieldId, i)] !== 'done') pending += 1;
  }
  return pending;
}

function initial(): BookStatusState {
  if (!browser) return {};
  try {
    return parseBookStatus(localStorage.getItem(BOOK_STATUS_KEY));
  } catch {
    return {};
  }
}

export const bookStatus = writable<BookStatusState>(initial());

if (browser) {
  bookStatus.subscribe((state) => {
    try {
      localStorage.setItem(BOOK_STATUS_KEY, JSON.stringify(state));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function toggleBookStatus(fieldId: string, coreIdx: number) {
  const key = bookStatusKey(fieldId, coreIdx);
  bookStatus.update((state) => cycleBookStatus(state, key));
}
