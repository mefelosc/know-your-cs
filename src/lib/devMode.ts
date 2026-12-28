import { derived, get, writable } from 'svelte/store';
import { browser } from '$app/environment';
import { progress, PASS_SCORE } from './progress';
import { FIELDS } from './fields';
import type { ProgressState } from './types';

/**
 * MODO DEV (exclusivo do desenvolvedor do projeto).
 *
 * Isolamento em 2 camadas para site 100% estático (adapter-static, sem backend):
 * 1. `import.meta.env.DEV`: `true` apenas rodando `vite dev` localmente.
 *    No build de produção (`vite build`), o Vite substitui por `false` em tempo
 *    de compilação e remove o código morto do bundle público.
 * 2. Chave opcional `VITE_KYC_DEV_KEY` (definida só em `.env.local`, gitignored):
 *    permite testar a visão dev num preview estático local via `/dev?key=<chave>`.
 *    Sem `.env.local` (como no build público), o modo dev não pode ser ativado.
 */

const SESSION_KEY_AUTH = 'kyc-dev-key-ok';
const SESSION_KEY_BYPASS = 'kyc-dev-bypass';

export function resolveDevEnv(env: { DEV?: boolean; VITE_KYC_DEV_KEY?: string }): {
  isViteDev: boolean;
  configuredKey: string;
  available: boolean;
} {
  const isViteDev = Boolean(env.DEV);
  const configuredKey = (env.VITE_KYC_DEV_KEY ?? '').trim();
  return {
    isViteDev,
    configuredKey,
    available: isViteDev || configuredKey.length > 0
  };
}

/** Comparação em tempo constante simples para a chave local opcional. */
export function verifyDevKey(candidate: string | null | undefined, expected: string): boolean {
  if (!expected || !candidate) return false;
  const a = candidate.trim();
  if (a.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

const IS_VITE_DEV = Boolean(import.meta.env.DEV);
const CONFIGURED_DEV_KEY = String(import.meta.env.VITE_KYC_DEV_KEY ?? '').trim();

/** Verdadeiro somente em `vite dev` local ou quando `VITE_KYC_DEV_KEY` foi injetada no build local. */
export const DEV_AVAILABLE =
  import.meta.env.DEV || Boolean((import.meta.env.VITE_KYC_DEV_KEY ?? '').trim());

function readInitialAuth(): boolean {
  if (!DEV_AVAILABLE) return false;
  if (IS_VITE_DEV) return true;
  if (!browser) return false;
  try {
    return sessionStorage.getItem(SESSION_KEY_AUTH) === '1';
  } catch {
    return false;
  }
}

function readInitialBypass(): boolean {
  if (!DEV_AVAILABLE || !browser) return false;
  try {
    return sessionStorage.getItem(SESSION_KEY_BYPASS) === '1';
  } catch {
    return false;
  }
}

const authStore = writable<boolean>(readInitialAuth());
const bypassPrefStore = writable<boolean>(readInitialBypass());

/** O desenvolvedor está autenticado nesta sessão (automático em `vite dev`, nunca `true` em produção pública). */
export const devUnlocked = { subscribe: authStore.subscribe };

/**
 * Quando `true`, ignora o cadeado sequencial em `/campos`, `/campo/[id]` e `/bloco/[id]`
 * para inspecionar qualquer campo/bloco/quiz livremente.
 * Em produção pública, é garantidamente `false`.
 */
export const devBypass = derived([authStore, bypassPrefStore], ([$auth, $pref]) =>
  DEV_AVAILABLE && $auth && $pref
);

/** Tenta desbloquear via `?key=<VITE_KYC_DEV_KEY>` num preview estático local. */
export function tryUnlockDevFromSearch(search: string): boolean {
  if (!DEV_AVAILABLE) return false;
  if (IS_VITE_DEV) {
    authStore.set(true);
    return true;
  }
  const params = new URLSearchParams(search);
  const key = params.get('key');
  if (verifyDevKey(key, CONFIGURED_DEV_KEY)) {
    authStore.set(true);
    if (browser) {
      try {
        sessionStorage.setItem(SESSION_KEY_AUTH, '1');
      } catch {
        // ignora storage bloqueado
      }
    }
    return true;
  }
  return get(authStore);
}

export function setDevBypass(enabled: boolean): void {
  if (!DEV_AVAILABLE || !get(authStore)) return;
  bypassPrefStore.set(enabled);
  if (browser) {
    try {
      sessionStorage.setItem(SESSION_KEY_BYPASS, enabled ? '1' : '0');
    } catch {
      // ignora
    }
  }
}

export function toggleDevBypass(): void {
  setDevBypass(!get(bypassPrefStore));
}

/* ------------------------------------------------------------------ *
 * Helpers puros + ações de simulação de progresso para testes de dev *
 * ------------------------------------------------------------------ */

export function applyDevMarkBlocks(
  state: ProgressState,
  blockIds: readonly string[],
  counts: Record<string, number>,
  done: boolean
): ProgressState {
  const quizBest = { ...state.quizBest };
  const viewed = { ...state.viewed };
  for (const bid of blockIds) {
    const n = counts[bid] ?? 0;
    if (done) {
      quizBest[bid] = PASS_SCORE;
      for (let i = 0; i < n; i++) viewed[`${bid}#${i}`] = true;
    } else {
      delete quizBest[bid];
      for (let i = 0; i < n; i++) delete viewed[`${bid}#${i}`];
    }
  }
  return { ...state, quizBest, viewed };
}

export function devMarkBlock(blockId: string, counts: Record<string, number>, done: boolean): void {
  if (!DEV_AVAILABLE || !get(authStore)) return;
  progress.update((p) => applyDevMarkBlocks(p, [blockId], counts, done));
}

export function devMarkField(fieldId: string, counts: Record<string, number>, done: boolean): void {
  if (!DEV_AVAILABLE || !get(authStore)) return;
  const field = FIELDS.find((f) => f.id === fieldId);
  if (!field) return;
  progress.update((p) => applyDevMarkBlocks(p, field.blockIds, counts, done));
}
