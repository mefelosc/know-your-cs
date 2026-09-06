import type { QuizQuestion } from './types';

/**
 * Lógica pura dos quizzes (qtypes 2.1): embaralhamento determinístico
 * (mesma seed do qid → mesma ordem inicial pt/en) e correção.
 */

// ---- seed determinística (FNV-1a + mulberry32) ----

export function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(arr: T[], seed: string): T[] {
  const rng = mulberry32(hashSeed(seed));
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// ---- ordering ----

/** Ordem inicial exibida (embaralhada com seed do qid; idêntica pt/en). */
export function initialOrder(q: QuizQuestion): string[] {
  return seededShuffle(q.items ?? [], q.id);
}

/** Resposta = array de strings na ordem afirmada; certa se igual a items. */
export function gradeOrdering(q: QuizQuestion, answer: string[]): boolean {
  const items = q.items ?? [];
  return answer.length === items.length && answer.every((s, i) => s === items[i]);
}

// ---- match ----

/** Lados direitos embaralhados com seed do qid (mesma ordem pt/en). */
export function shuffledRights(q: QuizQuestion): { id: string; right: string }[] {
  return seededShuffle((q.pairs ?? []).map((p) => ({ id: p.id, right: p.right })), `${q.id}:r`);
}

/** Resposta = { leftId: rightText }. Certa se todos os pares conferem. */
export function gradeMatch(q: QuizQuestion, answer: Record<string, string>): boolean {
  const pairs = q.pairs ?? [];
  if (pairs.length === 0) return false;
  return pairs.every((p) => answer[p.id] === p.right);
}

// ---- liberação do botão Verificar (pura e testada) ----

/**
 * Habilita o Verificar: ordering sempre pode (há ordem inicial);
 * match exige todos os pares; multiple/visual/editing exigem seleção.
 * PURA de propósito: o QuizPlayer consome via `$:` com referências diretas,
 * pois o Svelte 5 não reavalia chamadas de função no template que escondem
 * estado do componente (bug real 2026-09-05: Verificar travado).
 */
export function canCheckAnswer(
  kind: AnswerKind,
  orderLen: number,
  matchIds: string[],
  matchSel: Record<string, string>,
  selected: number | null
): boolean {
  if (kind === 'ordering') return orderLen > 0;
  if (kind === 'match') return matchIds.every((id) => matchSel[id]);
  return selected !== null;
}

// ---- dicas em 2 níveis (2.4, sem desconto de XP) ----

/** Nível 2 = 1ª frase da explanation. */
export function hintLevel2(explanation: string): string {
  const m = explanation.match(/^[^.!?]+[.!?]/);
  return (m ? m[0] : explanation).trim();
}

export type AnswerKind = 'multiple' | 'ordering' | 'match' | 'visual' | 'editing';

export interface AnswerRecord {
  kind: AnswerKind;
  ok: boolean;
  userText: string;
  correctText: string;
}

/** Corrige qualquer qtype e monta o registro p/ revisão da prova. */
export function gradeAnswer(
  q: QuizQuestion,
  response: number | string[] | Record<string, string> | null
): AnswerRecord {
  const kind = (q.kind ?? 'multiple') as AnswerKind;
  if (kind === 'ordering' && Array.isArray(response)) {
    const ok = gradeOrdering(q, response);
    return {
      kind,
      ok,
      userText: response.join(' → '),
      correctText: (q.items ?? []).join(' → ')
    };
  }
  if (kind === 'match' && response !== null && typeof response === 'object') {
    const ok = gradeMatch(q, response as Record<string, string>);
    const pairs = q.pairs ?? [];
    return {
      kind,
      ok,
      userText: pairs.map((p) => `${p.left} = ${(response as Record<string, string>)[p.id] ?? '—'}`).join('; '),
      correctText: pairs.map((p) => `${p.left} = ${p.right}`).join('; ')
    };
  }
  const idx = typeof response === 'number' ? response : -1;
  const ok = idx === q.correctIndex;
  return {
    kind,
    ok,
    userText: idx >= 0 ? `${String.fromCharCode(65 + idx)} · ${q.options[idx]}` : '—',
    correctText: `${String.fromCharCode(65 + q.correctIndex)} · ${q.options[q.correctIndex]}`
  };
}
