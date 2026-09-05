import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import { resetGamification } from './gamification';
import { resetReview } from './review';
import type { ProgressState } from './types';

const KEY = 'kyc-progress-v2'; // v2: chaves por índice; mudou quando o embed saiu da lista de vídeos (v1 virou legado)

export const PASS_SCORE = 100;

const empty: ProgressState = {
  quizBest: {},
  selfCheck: {},
  viewed: {}
};

function load(): ProgressState {
  if (!browser) return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    // Migração: ignora campos antigos (diagnosticBest, startedFromZero) e mantém só o válido
    return {
      quizBest: parsed.quizBest ?? {},
      selfCheck: parsed.selfCheck ?? {},
      viewed: parsed.viewed ?? {}
    };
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

export function recordTopicScore(topicId: string, score: number) {
  progress.update((p) => ({
    ...p,
    quizBest: { ...p.quizBest, [topicId]: Math.max(p.quizBest[topicId] ?? 0, Math.round(score)) }
  }));
}

export function recordSelfCheck(topicId: string, v: 'yes' | 'maybe' | 'no') {
  progress.update((p) => ({ ...p, selfCheck: { ...p.selfCheck, [topicId]: v } }));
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
  if (browser) localStorage.removeItem(KEY);
}

// ---- conclusão por tópico (puras, testáveis; sem cadeado: ordem é sugestão) ----

export function topicScore(p: ProgressState, topicId: string): number {
  return p.quizBest[topicId] ?? 0;
}

/** Tópico concluído = quiz 100% + todo o conteúdo recomendado marcado como visto. */
export function isTopicDone(p: ProgressState, topicId: string, resourceCount: number): boolean {
  if ((p.quizBest[topicId] ?? 0) < PASS_SCORE) return false;
  for (let i = 0; i < resourceCount; i++) {
    if (!p.viewed[`${topicId}#${i}`]) return false;
  }
  return true;
}

export function viewedCount(p: ProgressState, topicId: string, resourceCount: number): number {
  let n = 0;
  for (let i = 0; i < resourceCount; i++) {
    if (p.viewed[`${topicId}#${i}`]) n++;
  }
  return n;
}

/** % de tópicos concluídos (global ou por recorte de ids). */
export function globalScore(
  p: ProgressState,
  orderedIds: string[],
  resourceCounts: Record<string, number>
): number {
  if (orderedIds.length === 0) return 0;
  const done = orderedIds.filter((id) => isTopicDone(p, id, resourceCounts[id] ?? 0)).length;
  return Math.round((done / orderedIds.length) * 100);
}
