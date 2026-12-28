import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import type { QuizQuestion } from './types';
import { mulberry32, hashSeed } from './quiz';
import { migrateBlockKeys } from './aliases';

/**
 * Revisão espaçada hierárquica (D7-A, 2026-12-27, sem backend).
 * kyc-review-v1: { [blockId]: { due, intervalDays, streak?, missedQids?, graduated? } }.
 * - Concluiu 100% de 1ª → due = hoje + 5d; precisou de retry → +2d (default legado = +3d).
 * - FIRe (Fractional Implicit Repetition): concluir um bloco avança o vencimento
 *   dos pré-requisitos diretos (`requires`) já concluídos em +50% do intervalo,
 *   evitando acúmulo de revisões redundantes de bases já praticadas.
 * - Memória de erros (`missedQids`): questões erradas antes de fechar 100% têm
 *   prioridade no sorteio de `/revisao`.
 * - Revisão ok → dobra o intervalo (teto 120d); após 4 acertos seguidos com
 *   intervalo >= 60d o bloco consolida (`graduated: true`) e sai da fila diária.
 *   Errou → volta a 3d e zera o streak.
 */

export const MAX_INTERVAL_DAYS = 120;
export const GRADUATE_STREAK = 4;

export interface ReviewEntry {
  due: string; // 'YYYY-MM-DD' (ou '' se só guarda missedQids antes da conclusão)
  intervalDays: number;
  streak?: number;
  missedQids?: string[];
  graduated?: boolean;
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
    if (typeof e?.due === 'string' && typeof e?.intervalDays === 'number' && e.intervalDays >= 0) {
      const entry: ReviewEntry = {
        due: e.due,
        intervalDays: Math.floor(e.intervalDays)
      };
      if (typeof e.streak === 'number' && e.streak >= 0) entry.streak = Math.floor(e.streak);
      if (Array.isArray(e.missedQids)) {
        const clean = e.missedQids.filter((id): id is string => typeof id === 'string' && id.length > 0);
        if (clean.length) entry.missedQids = [...new Set(clean)];
      }
      if (e.graduated === true) entry.graduated = true;
      if (entry.due.length > 0 && entry.intervalDays > 0) {
        out[k] = entry;
      } else if (entry.missedQids?.length) {
        out[k] = { due: '', intervalDays: 0, missedQids: entry.missedQids };
      }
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

/** Registra questões erradas em uma tentativa para priorizá-las na revisão futura. */
export function recordMissedQuestions(
  r: ReviewState,
  blockId: string,
  missedQids: string[]
): ReviewState {
  const clean = missedQids.filter(Boolean);
  if (!clean.length) return r;
  const prev = r[blockId];
  const merged = [...new Set([...(prev?.missedQids ?? []), ...clean])].slice(-10);
  return {
    ...r,
    [blockId]: {
      due: prev?.due ?? '',
      intervalDays: prev?.intervalDays ?? 0,
      ...(prev?.streak !== undefined ? { streak: prev.streak } : {}),
      ...(prev?.graduated ? { graduated: true } : {}),
      missedQids: merged
    }
  };
}

/**
 * Ao concluir o bloco: agenda 1ª revisão adaptativa.
 * - `firstTry: true` → +5 dias (domínio limpo de primeira)
 * - `firstTry: false` → +2 dias (teve erro antes, revisa mais cedo)
 * - sem `opts` → +3 dias (compatibilidade)
 */
export function scheduleDone(
  r: ReviewState,
  blockId: string,
  today: string,
  opts?: { firstTry?: boolean; missedQids?: string[] }
): ReviewState {
  const prev = r[blockId];
  const missed = [...new Set([...(prev?.missedQids ?? []), ...(opts?.missedQids ?? [])])].slice(-10);
  // Preserva a agenda se o bloco já foi agendado/tem progresso de revisão (evita resetar para +2d em retakes).
  if (prev && ((prev.streak ?? 0) > 0 || prev.graduated || (prev.due !== '' && prev.intervalDays > 0))) {
    return {
      ...r,
      [blockId]: {
        ...prev,
        ...(missed.length ? { missedQids: missed } : {})
      }
    };
  }
  const intervalDays =
    opts?.firstTry === true ? 5 : opts?.firstTry === false ? 2 : 3;
  return {
    ...r,
    [blockId]: {
      due: shiftDay(today, intervalDays),
      intervalDays,
      ...(missed.length ? { missedQids: missed } : {})
    }
  };
}

/**
 * FIRe leve (Fractional Implicit Repetition sobre `requires`):
 * concluir um bloco que depende de `prereqIds` pratica implicitamente essas bases,
 * empurrando o próximo vencimento em +50% do intervalo atual (mínimo +2 dias,
 * teto `today + MAX_INTERVAL_DAYS`). Evita explosão da fila em currículos longos.
 */
export function applyImplicitReview(
  r: ReviewState,
  prereqIds: string[],
  today: string
): ReviewState {
  if (!prereqIds.length) return r;
  let changed = false;
  const next: ReviewState = { ...r };
  const capDate = shiftDay(today, MAX_INTERVAL_DAYS);
  for (const pid of prereqIds) {
    const entry = next[pid];
    if (!entry || !entry.due || entry.intervalDays <= 0 || entry.graduated) continue;
    const bonus = Math.max(2, Math.round(entry.intervalDays * 0.5));
    const baseDay = entry.due > today ? entry.due : today;
    const bumped = shiftDay(baseDay, bonus);
    const finalDue = bumped > capDate ? capDate : bumped;
    if (finalDue > entry.due) {
      next[pid] = {
        ...entry,
        due: finalDue,
        intervalDays: Math.min(MAX_INTERVAL_DAYS, entry.intervalDays + bonus)
      };
      changed = true;
    }
  }
  return changed ? next : r;
}

/**
 * ok → dobra o intervalo (teto 120d) e pode consolidar após 4 acertos;
 * ok + guessed (chute/dúvida) → agenda retorno curto em +2d sem inflar o intervalo;
 * erro → volta a 3d e zera o streak.
 */
export function gradeReview(
  r: ReviewState,
  blockId: string,
  ok: boolean,
  today: string,
  opts?: { guessed?: boolean; questionId?: string }
): ReviewState {
  const cur = r[blockId];
  const prev = cur && cur.intervalDays > 0 ? cur.intervalDays : 3;
  const prevMissed = cur?.missedQids ?? [];
  if (!ok) {
    const nextMissed = opts?.questionId
      ? [...new Set([...prevMissed, opts.questionId])].slice(-10)
      : prevMissed;
    return {
      ...r,
      [blockId]: {
        ...(nextMissed.length ? { missedQids: nextMissed } : {}),
        due: shiftDay(today, 3),
        intervalDays: 3,
        streak: 0
      }
    };
  }
  if (opts?.guessed) {
    return {
      ...r,
      [blockId]: {
        ...(prevMissed.length ? { missedQids: prevMissed } : {}),
        due: shiftDay(today, 2),
        intervalDays: Math.min(prev, 3),
        streak: cur?.streak ?? 0
      }
    };
  }
  const nextMissed = opts?.questionId
    ? prevMissed.filter((id) => id !== opts.questionId)
    : prevMissed;
  const intervalDays = Math.min(MAX_INTERVAL_DAYS, prev * 2);
  const streak = (cur?.streak ?? 0) + 1;
  const graduated = streak >= GRADUATE_STREAK && intervalDays >= 60;
  return {
    ...r,
    [blockId]: {
      ...(nextMissed.length ? { missedQids: nextMissed } : {}),
      due: shiftDay(today, intervalDays),
      intervalDays,
      streak,
      ...(graduated ? { graduated: true } : {})
    }
  };
}

/** Prévia do próximo intervalo (sem mutar estado): ajuda o aluno a entender a repetição espaçada. */
export function previewNextIntervals(
  r: ReviewState,
  blockId: string
): { okDays: number; failDays: number; willGraduate: boolean } {
  const cur = r[blockId];
  const prev = cur && cur.intervalDays > 0 ? cur.intervalDays : 3;
  const okDays = Math.min(MAX_INTERVAL_DAYS, prev * 2);
  const nextStreak = (cur?.streak ?? 0) + 1;
  return {
    okDays,
    failDays: 3,
    willGraduate: nextStreak >= GRADUATE_STREAK && okDays >= 60
  };
}

/** Blocos com revisão vencida hoje (ordenados por vencimento, ignorando consolidados). */
export function dueBlocks(r: ReviewState, today: string): string[] {
  return Object.entries(r)
    .filter(([, e]) => e.due !== '' && e.intervalDays > 0 && !e.graduated && e.due <= today)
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
  seed: string,
  opts?: { max?: number; reviewState?: ReviewState }
): ReviewPick[] {
  const max = Math.max(1, opts?.max ?? 3);
  const rng = mulberry32(hashSeed(seed));
  const blocks = [...due];
  for (let i = blocks.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [blocks[i], blocks[j]] = [blocks[j], blocks[i]];
  }
  const out: ReviewPick[] = [];
  for (const bid of blocks.slice(0, max)) {
    const qs = quizzes[bid] ?? [];
    if (!qs.length) continue;
    const missed = opts?.reviewState?.[bid]?.missedQids ?? [];
    const missedPool = missed.length ? qs.filter((q) => missed.includes(q.id)) : [];
    const pool = missedPool.length ? missedPool : qs;
    out.push({ blockId: bid, question: pool[Math.floor(rng() * pool.length)] });
  }
  return out;
}
