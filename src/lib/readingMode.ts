/**
 * Modo de leitura do bloco escolhido pelo usuário em Configurações ⚙.
 *
 * - `focus` (padrão): uma etapa por vez, com setas ← → e trilho no topo.
 * - `continuous`: página inteira (o bloco inteiro rolável de uma vez).
 *
 * Persistência: `kyc-reading-mode` ('focus' | 'continuous'), entra no backup JSON.
 */
import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export type ReadingMode = 'focus' | 'continuous';

export const READING_MODE_KEY = 'kyc-reading-mode';

export function parseReadingMode(raw: string | null | undefined): ReadingMode {
  return raw === 'continuous' ? 'continuous' : 'focus';
}

function initial(): ReadingMode {
  if (!browser) return 'focus';
  try {
    return parseReadingMode(localStorage.getItem(READING_MODE_KEY));
  } catch {
    return 'focus';
  }
}

export const readingMode = writable<ReadingMode>(initial());

if (browser) {
  readingMode.subscribe((mode) => {
    try {
      localStorage.setItem(READING_MODE_KEY, mode);
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function setReadingMode(mode: ReadingMode) {
  readingMode.set(mode);
}
