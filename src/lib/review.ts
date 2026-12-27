import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import type { QuizQuestion } from './types';
import { mulberry32, hashSeed } from './quiz';
import { migrateBlockKeys } from './aliases';

/**
 * Revisão espaçada leve (spec §2.2, sem backend).
 * kyc-review-v1: { [blockId]: { due, intervalDays } }.
 * Concluiu (100% + vistos) → due = hoje + 3d. Revisão ok → dobra
 * (3→6→12…); errou → volta a 3. Revisar NÃO mexe em quizBest
 * (só atualiza review), mas rende +2 XP por questão certa.
 */

export interface ReviewEntry {
  due: string; // 'YYYY-MM-DD'
  intervalDays: number;
}

export type ReviewState = Record<string, ReviewEntry>;

export function emptyReview(): ReviewState {
  return {};
}

export function migrateReview(raw: unknown): ReviewState {
  if (typeof raw !== 'object' || raw === null) return {};
  const out: ReviewState = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const e = v as Partial<ReviewEntry>;
    if (typeof e?.due === 'string' && typeof e?.intervalDays === 'number' && e.intervalDays > 0) {
      out[k] = { due: e.due, intervalDays: Math.floor(e.intervalDays) };
    }
  }
  // Bloco renomeado na v3: a revisão agendada segue o id novo.
  return migrateBlockKeys(out);
}

const KEY = 'kyc-review-v1';

function load(): ReviewState {
  if (!browser) return {};
  try {
    return migrateReview(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    return {};
  }
}

export const review = writable<ReviewState>(load());

if (browser) {
  review.subscribe((r) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(r));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function resetReview() {
  review.set({});
  if (browser) {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // ignora
    }
  }
}

function shiftDay(today: string, days: number): string {
  const d = new Date(`${today}T12:00:00`);
  d.setDate(d.getDate() + days);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Ao concluir o bloco: primeira revisão em 3 dias. */
export function scheduleDone(r: ReviewState, blockId: string, today: string): ReviewState {
  return { ...r, [blockId]: { due: shiftDay(today, 3), intervalDays: 3 } };
}

/** ok → dobra o intervalo; erro → volta a 3. Sem entrada prévia, agenda do zero. */
export function gradeReview(r: ReviewState, blockId: string, ok: boolean, today: string): ReviewState {
  const prev = r[blockId]?.intervalDays ?? 3;
  const intervalDays = ok ? prev * 2 : 3;
  return { ...r, [blockId]: { due: shiftDay(today, intervalDays), intervalDays } };
}

/** Prévia do próximo intervalo (sem mutar estado): ajuda o aluno a entender a repetição espaçada. */
export function previewNextIntervals(r: ReviewState, blockId: string): { okDays: number; failDays: number } {
  const prev = r[blockId]?.intervalDays ?? 3;
  return { okDays: prev * 2, failDays: 3 };
}

/** Blocos com revisão vencida hoje (ordenados por due). */
export function dueBlocks(r: ReviewState, today: string): string[] {
  return Object.entries(r)
    .filter(([, e]) => e.due <= today)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : 1))
    .map(([id]) => id);
}

// ---- sorteio determinístico (seed = dia; helpers em quiz.ts) ----

export interface ReviewPick {
  blockId: string;
  question: QuizQuestion;
}

/**
 * Fila "revisar pré-req" (§8): até 3 questões dos requires do bloco
 * (1 por pré-req), determinísticas por dia — aquecimento antes de começar.
 * Blocos distintos e ordem estável: mesma seed, mesmo sorteio.
 */
export function pickPrereqQuestions(
  quizzes: Record<string, QuizQuestion[]>,
  requires: string[],
  seed: string,
  max = 3
): ReviewPick[] {
  const rng = mulberry32(hashSeed(`prereq:${seed}`));
  const blocks = [...new Set(requires)].slice(0, Math.max(0, max));
  const out: ReviewPick[] = [];
  for (const bid of blocks) {
    const qs = quizzes[bid] ?? [];
    if (!qs.length) continue;
    out.push({ blockId: bid, question: qs[Math.floor(rng() * qs.length)] });
  }
  return out;
}
export function pickReviewQuestions(
  quizzes: Record<string, QuizQuestion[]>,
  due: string[],
  seed: string
): ReviewPick[] {
  const rng = mulberry32(hashSeed(seed));
  const blocks = [...due];
  for (let i = blocks.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [blocks[i], blocks[j]] = [blocks[j], blocks[i]];
  }
  const out: ReviewPick[] = [];
  for (const bid of blocks.slice(0, 3)) {
    const qs = quizzes[bid] ?? [];
    if (!qs.length) continue;
    out.push({ blockId: bid, question: qs[Math.floor(rng() * qs.length)] });
  }
  return out;
}
