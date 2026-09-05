import { writable } from 'svelte/store';
import { browser } from '$app/environment';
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
  if (browser) localStorage.removeItem(KEY);
}

// ---- modo revisão (temporário; sair antes da versão final) ----
// Desbloqueia todas as etapas SÓ na sessão atual (sessionStorage).
// Ativa com `?revisao=1`, desativa com `?revisao=0` ou no selo do topo.
// Não toca no localStorage nem nas regras puras acima.

const REVIEW_KEY = 'kyc-review';

function loadReview(): boolean {
  if (!browser) return false;
  try {
    return sessionStorage.getItem(REVIEW_KEY) === '1';
  } catch {
    return false;
  }
}

export const reviewMode = writable<boolean>(loadReview());

export function setReviewMode(on: boolean) {
  reviewMode.set(on);
  if (!browser) return;
  try {
    if (on) sessionStorage.setItem(REVIEW_KEY, '1');
    else sessionStorage.removeItem(REVIEW_KEY);
  } catch {
    // storage bloqueado: mantém só em memória
  }
}

/** Consome `?revisao=1|0` da URL (uma vez) e limpa o parâmetro. */
export function consumeReviewParam() {
  if (!browser) return;
  try {
    const url = new URL(window.location.href);
    const v = url.searchParams.get('revisao');
    if (v === '1') setReviewMode(true);
    else if (v === '0') setReviewMode(false);
    else return;
    url.searchParams.delete('revisao');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch {
    // URL inválida: ignora
  }
}

// ---- regras de progressão linear (puras, testáveis) ----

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

/** Desbloqueio sequencial: o primeiro tópico é livre; os demais exigem o anterior concluído. */
export function isTopicUnlocked(
  p: ProgressState,
  orderedIds: string[],
  resourceCounts: Record<string, number>,
  topicId: string
): boolean {
  const idx = orderedIds.indexOf(topicId);
  if (idx <= 0) return idx === 0;
  const prev = orderedIds[idx - 1];
  return isTopicDone(p, prev, resourceCounts[prev] ?? 0);
}

/** Rank global = % de tópicos concluídos (única métrica; sem rank por área). */
export function globalScore(
  p: ProgressState,
  orderedIds: string[],
  resourceCounts: Record<string, number>
): number {
  if (orderedIds.length === 0) return 0;
  const done = orderedIds.filter((id) => isTopicDone(p, id, resourceCounts[id] ?? 0)).length;
  return Math.round((done / orderedIds.length) * 100);
}

/** Próximo passo lógico: primeiro tópico desbloqueado e não concluído. */
export function nextTopicId(
  p: ProgressState,
  orderedIds: string[],
  resourceCounts: Record<string, number>
): string | null {
  for (const id of orderedIds) {
    if (!isTopicUnlocked(p, orderedIds, resourceCounts, id)) return null;
    if (!isTopicDone(p, id, resourceCounts[id] ?? 0)) return id;
  }
  return null; // tudo concluído
}
