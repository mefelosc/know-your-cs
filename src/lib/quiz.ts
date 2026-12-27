import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import type { QuizQuestion } from './types';

/**
 * Lógica pura dos quizzes (qtypes 2.1): embaralhamento determinístico
 * (mesma seed do qid → mesma ordem inicial pt/en na 1ª tentativa; novas
 * tentativas embaralham ordem das questões e alternativas A–D para impedir
 * decoreba espacial) e correção.
 */

const AUTO_ADVANCE_KEY = 'kyc-quiz-autoadvance';

function loadAutoAdvance(): boolean {
  if (!browser) return false;
  try {
    return localStorage.getItem(AUTO_ADVANCE_KEY) === '1';
  } catch {
    return false;
  }
}

/** Auto-avanço após acerto: desligado por padrão (D1-A) para não esconder explicações em chutes. */
export const quizAutoAdvance = writable<boolean>(loadAutoAdvance());

if (browser) {
  quizAutoAdvance.subscribe((on) => {
    try {
      if (on) localStorage.setItem(AUTO_ADVANCE_KEY, '1');
      else localStorage.removeItem(AUTO_ADVANCE_KEY);
    } catch {
      // ignora
    }
  });
}

export function setQuizAutoAdvance(on: boolean) {
  quizAutoAdvance.set(on);
}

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

// ---- embaralhamento por tentativa (D1-A: retry nunca repete posição nem letra) ----

/**
 * Embaralha alternativas de uma questão de 4 opções preservando `correctIndex`.
 * Com `attempt <= 0` devolve a questão intacta (paridade 1ª tentativa PT/EN).
 */
export function shuffleQuestionOptions(
  q: QuizQuestion,
  attempt: number,
  seedPrefix = ''
): QuizQuestion {
  const kind = q.kind ?? 'multiple';
  if (attempt <= 0 || kind === 'ordering' || kind === 'match') return q;
  const opts = q.options;
  const ci = q.correctIndex ?? 0;
  if (!opts || opts.length !== 4 || ci < 0 || ci >= 4) return q;
  const perm = seededShuffle([0, 1, 2, 3] as const as number[], `${seedPrefix}:${q.id}:opts:a${attempt}`);
  const shuffledOpts: [string, string, string, string] = [
    opts[perm[0]],
    opts[perm[1]],
    opts[perm[2]],
    opts[perm[3]]
  ];
  const nextCi = perm.indexOf(ci) as 0 | 1 | 2 | 3;
  return {
    ...q,
    options: shuffledOpts,
    correctIndex: nextCi
  };
}

/**
 * Prepara a lista de questões para a tentativa `attempt` (0 = original, >=1 = retry):
 * - Na 1ª tentativa (`attempt === 0`), mantém ordem e opções originais.
 * - A partir da 2ª tentativa (`attempt >= 1`), embaralha a ordem das questões e
 *   das alternativas A–D (evita decoreba espacial "Q4 é C" ao buscar 100%).
 * - Se `alwaysShuffleOptions` for true (ex.: /revisao ou simulado), embaralha
 *   as opções mesmo na tentativa 0 usando `seedPrefix`.
 */
export function prepareAttemptQuestions(
  questions: QuizQuestion[],
  attempt: number,
  seedPrefix = '',
  alwaysShuffleOptions = false
): QuizQuestion[] {
  if (attempt <= 0 && !alwaysShuffleOptions) return questions;
  const effAttempt = Math.max(1, attempt);
  const ordered =
    attempt > 0
      ? seededShuffle(questions, `${seedPrefix}:qorder:a${effAttempt}`)
      : [...questions];
  return ordered.map((q) => shuffleQuestionOptions(q, effAttempt, seedPrefix));
}

// ---- ordering ----

/** Ordem inicial exibida (estável na tentativa 0; re-embaralhada em retries). */
export function initialOrder(q: QuizQuestion, attempt = 0): string[] {
  const items = q.items ?? [];
  if (items.length <= 1) return [...items];
  const seed = attempt > 0 ? `${q.id}:a${attempt}` : q.id;
  const out = seededShuffle(items, seed);
  if (attempt > 0 && out.every((s, i) => s === items[i])) {
    return [...out.slice(1), out[0]];
  }
  return out;
}

/** Resposta = array de strings na ordem afirmada; certa se igual a items. */
export function gradeOrdering(q: QuizQuestion, answer: string[]): boolean {
  const items = q.items ?? [];
  return answer.length === items.length && answer.every((s, i) => s === items[i]);
}

// ---- match ----

/** Lados direitos embaralhados (estável na tentativa 0; re-embaralhado em retries). */
export function shuffledRights(q: QuizQuestion, attempt = 0): { id: string; right: string }[] {
  const seed = attempt > 0 ? `${q.id}:r:a${attempt}` : `${q.id}:r`;
  return seededShuffle((q.pairs ?? []).map((p) => ({ id: p.id, right: p.right })), seed);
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
  const opts = q.options ?? [];
  const ci = q.correctIndex ?? 0;
  const ok = idx === ci;
  return {
    kind,
    ok,
    userText: idx >= 0 ? `${String.fromCharCode(65 + idx)} · ${opts[idx] ?? ''}` : '—',
    correctText: `${String.fromCharCode(65 + ci)} · ${opts[ci] ?? ''}`
  };
}
