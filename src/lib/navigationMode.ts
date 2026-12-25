/**
 * Modo de navegação escolhido pelo usuário em Ajustes ⚙.
 *
 * - `sequential` (padrão): só o próximo passo abre (`unlock.ts` manda).
 * - `free`: todos os blocos ficam abertos para quem já sabe por onde quer ir;
 *   o "próximo passo" e a revisão continuam indicados como orientação.
 *
 * Persistência: `kyc-nav-mode` (texto cru 'sequential' | 'free'), entra no
 * backup JSON.
 */
import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export type NavigationMode = 'sequential' | 'free';

export const NAV_MODE_KEY = 'kyc-nav-mode';

function initial(): NavigationMode {
  if (!browser) return 'sequential';
  try {
    return localStorage.getItem(NAV_MODE_KEY) === 'free' ? 'free' : 'sequential';
  } catch {
    return 'sequential';
  }
}

export const navigationMode = writable<NavigationMode>(initial());

if (browser) {
  navigationMode.subscribe((mode) => {
    try {
      localStorage.setItem(NAV_MODE_KEY, mode);
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function setNavigationMode(mode: NavigationMode) {
  navigationMode.set(mode);
}
