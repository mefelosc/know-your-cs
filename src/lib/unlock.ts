import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * TEMPORÁRIO — toggle de revisão do dono (2026-09-06).
 * Destrava fases/aulas SEM zerar nem falsificar progresso (done continua
 * medido de verdade). NÃO vai para a versão final: remover este arquivo,
 * o ReviewUnlock.svelte e os `|| $reviewUnlock` nas 3 páginas.
 */
const KEY = 'kyc-review-unlock';

function load(): boolean {
  if (!browser) return false;
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export const reviewUnlock = writable<boolean>(load());

if (browser) {
  reviewUnlock.subscribe((v) => {
    try {
      if (v) localStorage.setItem(KEY, '1');
      else localStorage.removeItem(KEY);
    } catch {
      // ignora
    }
  });
}
