import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import type { DepthLevel } from './types';

/**
 * Níveis de dificuldade com selos (§6, aprovado pelo dono):
 * Fácil (superfície) → Normal (obrigatório) → Difícil → Hardcore.
 * O MESMO tópico tem camadas: blocos com minDepth > nível somem;
 * quiz 100% é igual em todos (o selo mede cobertura, não prova).
 */

export interface DepthMeta {
  level: DepthLevel;
  letter: string;
  pt: string;
  en: string;
}

export const DEPTHS: DepthMeta[] = [
  { level: 1, letter: 'F', pt: 'Fácil', en: 'Easy' },
  { level: 2, letter: 'N', pt: 'Normal', en: 'Normal' },
  { level: 3, letter: 'D', pt: 'Difícil', en: 'Hard' },
  { level: 4, letter: 'H', pt: 'Hardcore', en: 'Hardcore' }
];

export function depthMeta(level: DepthLevel): DepthMeta {
  return DEPTHS.find((d) => d.level === level) ?? DEPTHS[1];
}

/** Blocos visíveis no nível: sem minDepth = superfície (todos veem). Pura. */
export function visibleBlocks<T extends { minDepth?: DepthLevel }>(blocks: T[], level: DepthLevel): T[] {
  return blocks.filter((b) => (b.minDepth ?? 1) <= level);
}

const KEY = 'kyc-level';

function load(): DepthLevel {
  if (!browser) return 2;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return v === 1 || v === 2 || v === 3 || v === 4 ? v : 2;
  } catch {
    return 2;
  }
}

/** Nível selecionado (default Normal). Preferência de visão — resetProgress não zera. */
export const level = writable<DepthLevel>(load());

if (browser) {
  level.subscribe((l) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(l));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}
