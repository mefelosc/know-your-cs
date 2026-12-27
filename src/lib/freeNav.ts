import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * Navegação livre opcional (configuração discreta em ⚙, desligada por padrão).
 *
 * Por padrão (`false`), o atlas mantém o cadeado sequencial um passo por vez.
 * Quem já programa e quer ir direto a hardware, C, SO, redes ou distribuídos
 * pode ligar a navegação livre em Configurações ⚙ sem alterar o progresso real
 * (% continua contando apenas blocos concluídos com 100% no quiz).
 */
const KEY = 'kyc-free-nav';

function load(): boolean {
  if (!browser) return false;
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export const freeNav = writable<boolean>(load());

if (browser) {
  freeNav.subscribe((on) => {
    try {
      if (on) localStorage.setItem(KEY, '1');
      else localStorage.removeItem(KEY);
    } catch {
      // ignora modo privado / quota
    }
  });
}

export function setFreeNav(on: boolean) {
  freeNav.set(on);
}

export function toggleFreeNav() {
  freeNav.update((v) => !v);
}

export function resetFreeNav() {
  freeNav.set(false);
  if (browser) {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // ignora
    }
  }
}
