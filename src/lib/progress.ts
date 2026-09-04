import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';
import type { ProgressState } from './types';

const KEY = 'kyc-progress-v1';

const empty: ProgressState = {
  quizBest: {},
  selfCheck: {},
  diagnosticBest: {},
  diagnosticDone: false,
  startedFromZero: false
};

function load(): ProgressState {
  if (!browser) return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return { ...empty, ...parsed };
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

export function recordDiagnostic(areaScores: Record<string, number>) {
  progress.update((p) => ({ ...p, diagnosticBest: areaScores, diagnosticDone: true }));
}

export function markStartedFromZero() {
  progress.update((p) => ({ ...p, startedFromZero: true }));
}

export function resetProgress() {
  progress.set(empty);
  if (browser) localStorage.removeItem(KEY);
}

// ---- derivados puros (testáveis, usados pelas páginas) ----
export function topicScore(p: ProgressState, topicId: string): number {
  return p.quizBest[topicId] ?? 0;
}

export function isTopicDone(p: ProgressState, topicId: string): boolean {
  return (p.quizBest[topicId] ?? 0) >= 70;
}

export function areaScore(
  p: ProgressState,
  areaId: string,
  topicIds: string[],
  diagnosticFallback = true
): number {
  const attempted = topicIds.filter((id) => p.quizBest[id] !== undefined);
  if (attempted.length > 0) {
    const sum = attempted.reduce((acc, id) => acc + (p.quizBest[id] ?? 0), 0);
    return Math.round(sum / topicIds.length);
  }
  if (diagnosticFallback && p.diagnosticBest[areaId] !== undefined) {
    return p.diagnosticBest[areaId];
  }
  return 0;
}

export function globalScore(p: ProgressState, areas: { id: string; topicIds: string[] }[]): number {
  if (areas.length === 0) return 0;
  const sum = areas.reduce((acc, a) => acc + areaScore(p, a.id, a.topicIds), 0);
  return Math.round(sum / areas.length);
}

export const progressReady = derived(progress, ($p) => $p);
