import { derived, get, writable } from 'svelte/store';
import { browser } from '$app/environment';
import { isBlockOpen, isFieldOpen } from './fields';
import type { ProgressState } from './types';

/**
 * Destrave do dono para inspecionar o atlas inteiro.
 *
 * - `import.meta.env.DEV` (npm run dev) sempre mostra o controle.
 * - No site publicado, o controle só existe depois de visitar qualquer página
 *   com `?dev=1` (grava `kyc-dev-mode=1`). `?dev=0` ou o reset apagam a chave.
 * - O unlock de fato continua sendo o checkbox (`kyc-review-unlock`), nunca
 *   automático: estudante comum não vê nem honra nada disso.
 */
const UNLOCK_KEY = 'kyc-review-unlock';
const DEV_KEY = 'kyc-dev-mode';

/** Build local de desenvolvimento? No build público isto vira `false`. */
export const DEV_BUILD = import.meta.env.DEV;

/** Um controle visível só pode destravar de verdade quando o build ou o ?dev=1 permitem. */
export function controlsVisible(buildDev: boolean, devFlag: boolean): boolean {
  return buildDev || devFlag;
}

function readFlag(key: string): boolean {
  if (!browser) return false;
  try {
    return localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function loadUnlock(): boolean {
  if (!controlsVisible(DEV_BUILD, readFlag(DEV_KEY))) return false;
  return readFlag(UNLOCK_KEY);
}

/** `?dev=1` liga o modo dev; `?dev=0` desliga (e recolhe o unlock). */
export function applyDevParam(param: string | null): void {
  if (param === '1') devMode.set(true);
  else if (param === '0') {
    devMode.set(false);
    reviewUnlock.set(false);
  }
}

export const devMode = writable<boolean>(readFlag(DEV_KEY));
export const reviewUnlock = writable<boolean>(loadUnlock());

/** Exibição do controle: dev local ou `?dev=1` no site publicado. */
export const devControlsVisible = derived(devMode, ($devMode) =>
  controlsVisible(DEV_BUILD, $devMode)
);

/**
 * Destrave efetivo: exige o controle visível E o checkbox ligado. É o que os
 * consumidores de UI usam no lugar de `isFieldOpen`/`isBlockOpen`.
 */
export const unlockAll = derived(
  [devControlsVisible, reviewUnlock],
  ([$visible, $review]) => $visible && $review
);

if (browser) {
  devMode.subscribe((v) => {
    try {
      if (v) localStorage.setItem(DEV_KEY, '1');
      else localStorage.removeItem(DEV_KEY);
    } catch {
      // ignora
    }
  });
  reviewUnlock.subscribe((v) => {
    try {
      if (v) localStorage.setItem(UNLOCK_KEY, '1');
      else localStorage.removeItem(UNLOCK_KEY);
    } catch {
      // ignora
    }
  });
}

/** Versões com destrave para testes e chamadas fora de componente reativo. */
export function isFieldOpenWithUnlock(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  fieldId: string
): boolean {
  return get(unlockAll) || isFieldOpen(p, resourceCounts, fieldId);
}

export function isBlockOpenWithUnlock(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  blockId: string
): boolean {
  return get(unlockAll) || isBlockOpen(p, resourceCounts, blockId);
}

/** Reset completo: o destrave e o modo dev não sobrevivem ao "recomeçar do zero". */
export function resetReviewUnlock() {
  reviewUnlock.set(false);
  devMode.set(false);
  if (browser) {
    try {
      localStorage.removeItem(UNLOCK_KEY);
      localStorage.removeItem(DEV_KEY);
    } catch {
      // ignora
    }
  }
}
