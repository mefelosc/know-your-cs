import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * TEMPORÁRIO — toggle de revisão do dono (2026-09-06).
 * Destrava fases/aulas SEM zerar nem falsificar progresso (done continua
 * medido de verdade). Agora só existe em desenvolvimento (`import.meta.env.DEV`):
 * o build público nunca lê nem honra a chave, e o ReviewUnlock some da UI.
 */
const KEY = 'kyc-review-unlock';
const DEV = import.meta.env.DEV;

function load(): boolean {
  if (!browser || !DEV) return false;
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export const reviewUnlock = writable<boolean>(load());

if (browser && DEV) {
  reviewUnlock.subscribe((v) => {
    try {
      if (v) localStorage.setItem(KEY, '1');
      else localStorage.removeItem(KEY);
    } catch {
      // ignora
    }
  });
}

/** Reset completo: o destrave temporário não sobrevive ao "recomeçar do zero". */
export function resetReviewUnlock() {
  reviewUnlock.set(false);
  if (browser) {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // ignora
    }
  }
}
