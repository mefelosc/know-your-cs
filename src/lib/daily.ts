import type { QuizQuestion } from './types';
import { hashSeed, mulberry32 } from './quiz';

/**
 * Conceito de hoje (inspirado no "Concept of the day" do facul.dev, 2026-12-24):
 * um gancho diário discreto — 1 questão sorteada deterministicamente pela data
 * entre os blocos já concluídos + o próximo passo aberto, com 3 tentativas.
 * Não mexe em progresso/XP nem abre campo: é aquecimento, não portão.
 * Estado por dia em kyc-daily-v1 (só neste navegador, como todo o resto).
 */

export interface DailyItem {
  blockId: string;
  /** Título já localizado pelo chamador (SSR-safe: quem monta o pool usa $locale). */
  title: string;
}

export interface DailyState {
  date: string; // 'YYYY-MM-DD'
  qid: string;
  wrongPicks: number[];
  done: boolean;
  correct: boolean;
}

export const DAILY_MAX_TRIES = 3;
export const DAILY_STORAGE_KEY = 'kyc-daily-v1';

/** Bloco elegível do dia: determinístico pela data (mesmo dia = mesmo bloco). */
export function pickDailyBlock(blockIds: string[], date: string): string | null {
  if (!blockIds.length) return null;
  const rng = mulberry32(hashSeed(`daily-block:${date}`));
  return blockIds[Math.floor(rng() * blockIds.length)];
}

/** Questão do dia dentro do bloco: só multiple (4 opções + gabarito). */
export function pickDailyQuestion(
  questions: QuizQuestion[],
  date: string,
  blockId: string
): QuizQuestion | null {
  const pool = questions.filter(
    (q) => (!q.kind || q.kind === 'multiple') && Array.isArray(q.options) && q.options.length === 4
  );
  if (!pool.length) return null;
  const rng = mulberry32(hashSeed(`daily:${date}:${blockId}`));
  return pool[Math.floor(rng() * pool.length)];
}

export function freshDailyState(date: string, qid: string): DailyState {
  return { date, qid, wrongPicks: [], done: false, correct: false };
}

/** Aplica uma resposta: certa fecha; 3 erros encerram sem acertar. */
export function answerDaily(state: DailyState, chosen: number, correctIndex: number): DailyState {
  if (state.done) return state;
  if (chosen === correctIndex) {
    return { ...state, done: true, correct: true };
  }
  const wrongPicks = state.wrongPicks.includes(chosen)
    ? state.wrongPicks
    : [...state.wrongPicks, chosen];
  return { ...state, wrongPicks, done: wrongPicks.length >= DAILY_MAX_TRIES, correct: false };
}

export function parseDailyState(raw: unknown): DailyState | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const s = raw as Partial<DailyState>;
  if (typeof s.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s.date)) return null;
  if (typeof s.qid !== 'string' || !s.qid) return null;
  if (!Array.isArray(s.wrongPicks) || !s.wrongPicks.every((n) => Number.isInteger(n) && n >= 0 && n <= 3)) {
    return null;
  }
  if (typeof s.done !== 'boolean' || typeof s.correct !== 'boolean') return null;
  return {
    date: s.date,
    qid: s.qid,
    wrongPicks: [...new Set(s.wrongPicks)],
    done: s.done,
    correct: s.correct
  };
}
