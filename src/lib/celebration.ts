import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * Fases já celebradas com o popup de conclusão (1× por fase).
 * Guarda só ids — o "é hora de celebrar?" é decidido na página da aula
 * (última aula da fase + fase 100% + ainda não celebrada).
 */
const KEY = 'kyc-celebrated-v1';

function load(): string[] {
  if (!browser) return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Migração silenciosa F→C (era F0–F21, hoje C0–C21)
    return parsed
      .filter((x): x is string => typeof x === 'string')
      .map((x) => x.replace(/^f(\d+)$/, 'c$1'));
  } catch {
    return [];
  }
}

/** Pura e testável: marca a fase como celebrada; `fresh` diz se é a 1ª vez. */
export function celebrateOnce(celebrated: string[], fieldId: string): { list: string[]; fresh: boolean } {
  if (celebrated.includes(fieldId)) return { list: celebrated, fresh: false };
  return { list: [...celebrated, fieldId], fresh: true };
}

export const celebratedFields = writable<string[]>(load());

if (browser) {
  celebratedFields.subscribe((v) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(v));
    } catch {
      // ignora
    }
  });
}

/** Reset completo: o popup de fim de campo volta a valer em todas as fases. */
export function resetCelebratedFields() {
  celebratedFields.set([]);
  if (browser) {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // ignora
    }
  }
}
