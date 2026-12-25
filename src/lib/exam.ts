import type { QuizQuestion } from './types';
import { hashSeed, mulberry32 } from './quiz';

/**
 * Simulado por campo (Fase 2 do plano facul.dev, 2026-12-24): mistura
 * questões dos blocos elegíveis do campo (concluídos + próximo passo aberto)
 * numa prova só, determinística pela seed (campo + dia). Não mexe em
 * progresso: é treino/revisão, não portão — o domínio continua bloco a bloco.
 */

export interface ExamSource {
  blockId: string;
  questions: QuizQuestion[];
}

/** Embaralha (seed determinística) e recorta até `size` questões, sem repetir id. */
export function buildExam(sources: ExamSource[], seed: string, size = 20): QuizQuestion[] {
  const seen = new Set<string>();
  const all: QuizQuestion[] = [];
  for (const s of sources) {
    for (const q of s.questions) {
      if (!q?.id || seen.has(q.id)) continue;
      seen.add(q.id);
      all.push(q);
    }
  }
  const rng = mulberry32(hashSeed(seed));
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(0, Math.max(0, size));
}
