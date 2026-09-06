import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import type { QuizQuestion } from './types';
import { mulberry32, hashSeed } from './quiz';

/**
 * Revisão espaçada leve (spec §2.2, sem backend).
 * kyc-review-v1: { [topicId]: { due, intervalDays } }.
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
  return out;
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

/** Ao concluir o tópico: primeira revisão em 3 dias. */
export function scheduleDone(r: ReviewState, topicId: string, today: string): ReviewState {
  return { ...r, [topicId]: { due: shiftDay(today, 3), intervalDays: 3 } };
}

/** ok → dobra o intervalo; erro → volta a 3. Sem entrada prévia, agenda do zero. */
export function gradeReview(r: ReviewState, topicId: string, ok: boolean, today: string): ReviewState {
  const prev = r[topicId]?.intervalDays ?? 3;
  const intervalDays = ok ? prev * 2 : 3;
  return { ...r, [topicId]: { due: shiftDay(today, intervalDays), intervalDays } };
}

/** Tópicos com revisão vencida hoje (ordenados por due). */
export function dueTopics(r: ReviewState, today: string): string[] {
  return Object.entries(r)
    .filter(([, e]) => e.due <= today)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : 1))
    .map(([id]) => id);
}

// ---- sorteio determinístico (seed = dia; helpers em quiz.ts) ----

export interface ReviewPick {
  topicId: string;
  question: QuizQuestion;
}

/**
 * Fila "revisar pré-req" (§8): até 3 questões dos requires do tópico
 * (1 por pré-req), determinísticas por dia — aquecimento antes de começar.
 * Tópicos distintos e ordem estável: mesma seed, mesmo sorteio.
 */
export function pickPrereqQuestions(
  quizzes: Record<string, QuizQuestion[]>,
  requires: string[],
  seed: string,
  max = 3
): ReviewPick[] {
  const rng = mulberry32(hashSeed(`prereq:${seed}`));
  const topics = [...new Set(requires)].slice(0, Math.max(0, max));
  const out: ReviewPick[] = [];
  for (const tid of topics) {
    const qs = quizzes[tid] ?? [];
    if (!qs.length) continue;
    out.push({ topicId: tid, question: qs[Math.floor(rng() * qs.length)] });
  }
  return out;
}
export function pickReviewQuestions(
  quizzes: Record<string, QuizQuestion[]>,
  due: string[],
  seed: string
): ReviewPick[] {
  const rng = mulberry32(hashSeed(seed));
  const topics = [...due];
  for (let i = topics.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [topics[i], topics[j]] = [topics[j], topics[i]];
  }
  const out: ReviewPick[] = [];
  for (const tid of topics.slice(0, 3)) {
    const qs = quizzes[tid] ?? [];
    if (!qs.length) continue;
    out.push({ topicId: tid, question: qs[Math.floor(rng() * qs.length)] });
  }
  return out;
}
