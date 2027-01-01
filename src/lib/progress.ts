import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import { resetGamification } from './gamification';
import { resetReview } from './review';
import { resetCelebratedFields } from './celebration';
import { resetProjectProgress } from './projectProgress';
import { resetProjectChecks } from './projectChecks';
import { resetRebuildProgress } from './rebuildProgress';
import { resetStudyNotes } from './notes';
import { resetFlashcardGrades } from './flashcards';
import { resetDiagnostic } from './diagnostic';
import { resetMarginalia } from './marginalia';
import { migrateBlockKeys, migrateResourceKeys } from './aliases';
import type { ProgressState } from './types';

const KEY = 'kyc-progress-v2'; // v2: chaves por índice; mudou quando o embed saiu da lista de vídeos (v1 virou legado)

export const PASS_SCORE = 100;

const empty: ProgressState = {
  quizBest: {},
  selfCheck: {},
  viewed: {}
};

/**
 * Migração da carga do `kyc-progress-v2`: ignora campos antigos
 * (diagnosticBest, startedFromZero, tries), mantém só o válido e move blocos
 * renomeados na v3 (`aliases.ts`): quizBest/selfCheck por id e viewed
 * por `bloco#índice`. Exportada para o teste cobrir a carga sem navegador.
 */
export function migrateProgress(
  parsed: Partial<ProgressState> & { tries?: Record<string, number> }
): ProgressState {
  return {
    quizBest: migrateBlockKeys(parsed.quizBest ?? {}),
    selfCheck: migrateBlockKeys(parsed.selfCheck ?? {}),
    viewed: migrateResourceKeys(parsed.viewed ?? {})
  };
}

function load(): ProgressState {
  if (!browser) return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    return migrateProgress(JSON.parse(raw) as Partial<ProgressState> & { tries?: Record<string, number> });
  } catch {
    return empty;
  }
}

export const progress = writable<ProgressState>(load());

if (browser) {
  progress.subscribe((p) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function recordBlockScore(blockId: string, score: number) {
  progress.update((p) => ({
    ...p,
    quizBest: { ...p.quizBest, [blockId]: Math.max(p.quizBest[blockId] ?? 0, Math.round(score)) }
  }));
}

export function recordSelfCheck(blockId: string, v: 'yes' | 'maybe' | 'no') {
  progress.update((p) => ({ ...p, selfCheck: { ...p.selfCheck, [blockId]: v } }));
}

export function toggleViewed(resourceId: string) {
  progress.update((p) => {
    const viewed = { ...p.viewed };
    if (viewed[resourceId]) delete viewed[resourceId];
    else viewed[resourceId] = true;
    return { ...p, viewed };
  });
}

export function resetProgress() {
  progress.set(empty);
  resetGamification();
  resetReview();
  resetProjectProgress();
  resetProjectChecks();
  resetRebuildProgress();
  resetStudyNotes();
  resetFlashcardGrades();
  resetDiagnostic();
  resetMarginalia();
  // Reset de verdade: as celebrações de fim de campo também somem, senão o
  // "recomeçar do zero" mentiria.
  resetCelebratedFields();
  if (browser) {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // ignora
    }
  }
}

// ---- conclusão por bloco (D2-A, 2026-12-27: 100% no quiz fecha o bloco; recursos são aprofundamento curado opcional) ----

/** Conclusão plena = quiz 100% (recursos externos são aprofundamento opcional que rende XP). */
export function isBlockFull(p: ProgressState, blockId: string, _resourceCount = 0): boolean {
  return (p.quizBest[blockId] ?? 0) >= PASS_SCORE;
}

/** Bloco concluído = 100% no quiz (sem meio-termo; sem portão burocrático de links externos). */
export function isBlockDone(p: ProgressState, blockId: string, resourceCount = 0): boolean {
  return isBlockFull(p, blockId, resourceCount);
}

export interface FieldBreakdown {
  /** Blocos concluídos com 100% no quiz (recursos externos são aprofundamento opcional). */
  full: number;
  /** Igual a `full`; mantido para a UI que mostra "x de y concluídos". */
  done: number;
  total: number;
}

/** Quantos blocos do recorte estão plenamente concluídos. */
export function fieldBreakdown(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  blockIds: string[]
): FieldBreakdown {
  let full = 0;
  for (const id of blockIds) {
    const n = resourceCounts[id] ?? 0;
    if (isBlockFull(p, id, n)) full += 1;
  }
  return { full, done: full, total: blockIds.length };
}

export function viewedCount(p: ProgressState, blockId: string, resourceCount: number): number {
  let n = 0;
  for (let i = 0; i < resourceCount; i++) {
    if (p.viewed[`${blockId}#${i}`]) n++;
  }
  return n;
}

/** % de blocos concluídos (global ou por recorte de ids). */
export function globalScore(
  p: ProgressState,
  orderedIds: string[],
  resourceCounts: Record<string, number>
): number {
  if (orderedIds.length === 0) return 0;
  const done = orderedIds.filter((id) => isBlockDone(p, id, resourceCounts[id] ?? 0)).length;
  return Math.round((done / orderedIds.length) * 100);
}
