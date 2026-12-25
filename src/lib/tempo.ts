import temposJson from './dados/tempos.json';
import type { Locale } from './i18n';

/**
 * Estimador de ritmo (inspirado na planilha de ritmo do OSSU, 2026-12-25):
 * soma os minutos de leitura dos blocos restantes (gerados por
 * tools/gen_tempos.py a 200 palavras/min, a mesma régua de readingMinutes)
 * + meio minuto por questão do quiz. Serve só para dar noção de tempo no
 * menu ⚙ e na página do campo; nunca vira placar na home nem muda progresso.
 */

export type TempoMap = Record<string, number>;

export const QUIZ_MINUTES_PER_QUESTION = 0.5;

const TEMPOS = temposJson as Record<string, TempoMap>;

/** Minutos de leitura de um bloco (0 quando o bloco não tem verbete). */
export function readingTempo(blockId: string, locale: Locale): number {
  return TEMPOS[locale]?.[blockId] ?? 0;
}

/** Minutos estimados de um bloco: leitura + quiz (meio minuto por questão). */
export function blockMinutes(blockId: string, locale: Locale, quizQuestions: number): number {
  const quiz = Math.ceil(Math.max(0, quizQuestions) * QUIZ_MINUTES_PER_QUESTION);
  return readingTempo(blockId, locale) + quiz;
}

/** Minutos estimados dos blocos restantes (ids fora de done). */
export function remainingMinutes(
  remainingIds: string[],
  locale: Locale,
  quizCounts: Record<string, number>
): number {
  return remainingIds.reduce(
    (sum, id) => sum + blockMinutes(id, locale, quizCounts[id] ?? 0),
    0
  );
}

/** Dias inteiros no ritmo escolhido (ex.: 25 min/dia). 0 quando não há o que estimar. */
export function paceDays(minutes: number, minutesPerDay: number): number {
  if (!(minutes > 0) || !(minutesPerDay > 0)) return 0;
  return Math.ceil(minutes / minutesPerDay);
}

/** Rótulo curto de duração: "45 min", "12 h", "12 h 30 min". */
export function formatMinutes(total: number): string {
  const mins = Math.max(0, Math.round(total));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}
