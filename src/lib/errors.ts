import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * Registro de erros por questão (sem backend).
 * kyc-errors-v1: { [blockId]: { [qid]: { fails, last } } }.
 * Serve para medir retenção e priorizar revisão no que mais erra,
 * em vez de só refazer a prova inteira.
 */

export interface ErrorEntry {
  fails: number;
  last: string; // 'YYYY-MM-DD'
}

export type ErrorState = Record<string, Record<string, ErrorEntry>>;

export function emptyErrors(): ErrorState {
  return {};
}

function isEntry(v: unknown): v is ErrorEntry {
  if (typeof v !== 'object' || v === null) return false;
  const e = v as Record<string, unknown>;
  return typeof e['fails'] === 'number' && typeof e['last'] === 'string';
}

export function migrateErrors(raw: unknown): ErrorState {
  if (typeof raw !== 'object' || raw === null) return {};
  const out: ErrorState = {};
  for (const [blockId, byQ] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof byQ !== 'object' || byQ === null) continue;
    const clean: Record<string, ErrorEntry> = {};
    for (const [qid, e] of Object.entries(byQ as Record<string, unknown>)) {
      if (!isEntry(e)) continue;
      const fails = Math.floor(e.fails);
      if (fails <= 0) continue;
      clean[qid] = { fails, last: e.last };
      if (Object.keys(clean).length >= 30) break;
    }
    if (Object.keys(clean).length > 0) {
      out[blockId] = clean;
      if (Object.keys(out).length >= 273) break;
    }
  }
  return out;
}

const KEY = 'kyc-errors-v1';

function load(): ErrorState {
  if (!browser) return {};
  try {
    return migrateErrors(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    return {};
  }
}

export const quizErrors = writable<ErrorState>(load());

if (browser) {
  quizErrors.subscribe((s) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function resetQuizErrors() {
  quizErrors.set({});
  if (browser) {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // ignora
    }
  }
}

/** Registra os erros de 1 tentativa (puro; acertos não apagam o histórico, só não somam). */
export function recordQuizErrors(
  s: ErrorState,
  blockId: string,
  qids: string[],
  results: boolean[],
  today: string
): ErrorState {
  const next: ErrorState = { ...s };
  const byQ: Record<string, ErrorEntry> = { ...(next[blockId] ?? {}) };
  let changed = false;
  for (let i = 0; i < qids.length; i++) {
    if (results[i] !== false) continue;
    const qid = qids[i];
    if (!qid) continue;
    const prev = byQ[qid]?.fails ?? 0;
    byQ[qid] = { fails: prev + 1, last: today };
    changed = true;
  }
  if (!changed) return s;
  next[blockId] = byQ;
  return next;
}

/** Qids que mais erram no bloco (para priorizar revisão). */
export function weakestInBlock(s: ErrorState, blockId: string, max = 3): string[] {
  const byQ = s[blockId] ?? {};
  return Object.entries(byQ)
    .sort((a, b) => b[1].fails - a[1].fails || (a[1].last < b[1].last ? 1 : -1))
    .slice(0, Math.max(0, max))
    .map(([qid]) => qid);
}

/** Total de falhas registradas (para diagnóstico rápido). */
export function totalFails(s: ErrorState): number {
  let n = 0;
  for (const byQ of Object.values(s)) for (const e of Object.values(byQ)) n += e.fails;
  return n;
}
