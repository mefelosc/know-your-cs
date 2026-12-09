import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import { resetGamification } from './gamification';
import { resetReview } from './review';
import { resetCelebratedFields } from './celebration';
import { resetReviewUnlock } from './unlock';
import { resetTourSeen } from './tour';
import { migrateBlockKeys, migrateResourceKeys } from './aliases';
import type { ProgressState } from './types';

const KEY = 'kyc-progress-v2'; // v2: chaves por índice; mudou quando o embed saiu da lista de vídeos (v1 virou legado)

export const PASS_SCORE = 100;
/** Desbloqueio parcial (template Jornada›Campo›Bloco): após N tentativas, M% libera o próximo como parcial. */
export const PARTIAL_SCORE = 80;
export const PARTIAL_ATTEMPTS = 3;

const empty: ProgressState = {
  quizBest: {},
  selfCheck: {},
  viewed: {}
};

// Tentativas de quiz por bloco (porta de desbloqueio parcial). Viajam na
// mesma chave kyc-progress-v2; a leitura tolera payloads antigos sem `tries`.
type Tries = Record<string, number>;

export function triesOf(p: ProgressState): Tries {
  return (p as unknown as { tries?: Tries }).tries ?? {};
}

function withTries(base: ProgressState, tries: Tries): ProgressState {
  (base as unknown as { tries?: Tries }).tries = tries;
  return base;
}

/**
 * Migração da carga do `kyc-progress-v2`: ignora campos antigos
 * (diagnosticBest, startedFromZero), mantém só o válido e move blocos
 * renomeados na v3 (`aliases.ts`): quizBest/selfCheck/tries por id e viewed
 * por `bloco#índice`. Exportada para o teste cobrir a carga sem navegador.
 */
export function migrateProgress(
  parsed: Partial<ProgressState> & { tries?: Tries }
): ProgressState {
  const state: ProgressState = {
    quizBest: migrateBlockKeys(parsed.quizBest ?? {}),
    selfCheck: migrateBlockKeys(parsed.selfCheck ?? {}),
    viewed: migrateResourceKeys(parsed.viewed ?? {})
  };
  return withTries(state, migrateBlockKeys(parsed.tries ?? {}));
}

function load(): ProgressState {
  if (!browser) return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    return migrateProgress(JSON.parse(raw) as Partial<ProgressState> & { tries?: Tries });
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

/** Conta 1 tentativa de quiz (chamar a cada conclusão, junto de recordBlockScore). */
export function recordQuizTry(blockId: string) {
  progress.update((p) => {
    const tries = { ...triesOf(p) };
    tries[blockId] = (tries[blockId] ?? 0) + 1;
    return withTries({ ...p }, tries);
  });
}

export function quizTries(p: ProgressState, blockId: string): number {
  return triesOf(p)[blockId] ?? 0;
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
  // Reset de verdade: celebrações de fim de campo e o destrave temporário
  // também somem, senão o "recomeçar do zero" mentiria.
  resetCelebratedFields();
  resetReviewUnlock();
  // Recomeço do zero também merece o tour de primeira visita de novo
  // (quem já viu pode reabrir a qualquer hora pelo botão "Tour").
  resetTourSeen();
  if (browser) localStorage.removeItem(KEY);
}

// ---- conclusão por bloco (puras, testáveis; sem cadeado: ordem é sugestão) ----

function allSeen(p: ProgressState, blockId: string, resourceCount: number): boolean {
  for (let i = 0; i < resourceCount; i++) {
    if (!p.viewed[`${blockId}#${i}`]) return false;
  }
  return true;
}

/**
 * Bloco parcial: 3+ tentativas com 80%+ e tudo visto. Avança, mas sem o
 * carimbo de "dominado" — o quiz 100% continua sendo a conclusão plena.
 */
export function isBlockPartial(p: ProgressState, blockId: string, resourceCount: number): boolean {
  if (isBlockFull(p, blockId, resourceCount)) return false;
  if (quizTries(p, blockId) < PARTIAL_ATTEMPTS) return false;
  if ((p.quizBest[blockId] ?? 0) < PARTIAL_SCORE) return false;
  return allSeen(p, blockId, resourceCount);
}

/** Conclusão plena = quiz 100% + todo o conteúdo recomendado marcado como visto. */
export function isBlockFull(p: ProgressState, blockId: string, resourceCount: number): boolean {
  if ((p.quizBest[blockId] ?? 0) < PASS_SCORE) return false;
  return allSeen(p, blockId, resourceCount);
}

/**
 * Bloco concluído = pleno OU parcial. A porta (isBlockOpen/isFieldOpen) usa
 * esta função, então o parcial destrava o próximo — marcado como parcial.
 */
export function isBlockDone(p: ProgressState, blockId: string, resourceCount: number): boolean {
  return isBlockFull(p, blockId, resourceCount) || isBlockPartial(p, blockId, resourceCount);
}

export interface FieldBreakdown {
  /** Blocos com 100% + todos os recursos vistos. */
  full: number;
  /** Blocos concluídos pela regra parcial (80% após 3 tentativas). */
  partial: number;
  /** full + partial (a porta usa este número). */
  done: number;
  total: number;
}

/**
 * Separa domínio pleno de conclusão parcial num recorte de blocos.
 * A porta (`isBlockDone`) continua contando os dois; a UI usa `full` para o
 * carimbo de dominado e `partial` para o selo ◐.
 */
export function fieldBreakdown(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  blockIds: string[]
): FieldBreakdown {
  let full = 0;
  let partial = 0;
  for (const id of blockIds) {
    const n = resourceCounts[id] ?? 0;
    if (isBlockFull(p, id, n)) full += 1;
    else if (isBlockPartial(p, id, n)) partial += 1;
  }
  return { full, partial, done: full + partial, total: blockIds.length };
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
