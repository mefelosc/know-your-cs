import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import { migrateBlockKeys } from './aliases';

/**
 * Progresso dos laboratórios de reconstrução (`rebuild`) e rascunhos locais.
 *
 * - `kyc-rebuilds-v1`: { [blockId]: 'YYYY-MM-DD' } (blocos em que todos os testes passaram)
 * - `kyc-rebuild-drafts-v1`: { [`${blockId}:${locale}`]: code } (rascunhos persistentes no localStorage)
 */

export type RebuildProgressState = Record<string, string>;

const DONE_KEY = 'kyc-rebuilds-v1';
const DRAFT_KEY = 'kyc-rebuild-drafts-v1';

export function emptyRebuildProgress(): RebuildProgressState {
  return {};
}

export function migrateRebuildProgress(raw: unknown): RebuildProgressState {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
  const out: RebuildProgressState = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === 'string' && v.trim()) out[k] = v;
  }
  return migrateBlockKeys(out);
}

function loadDone(): RebuildProgressState {
  if (!browser) return {};
  try {
    return migrateRebuildProgress(JSON.parse(localStorage.getItem(DONE_KEY) ?? 'null'));
  } catch {
    return {};
  }
}

export const rebuildProgress = writable<RebuildProgressState>(loadDone());

if (browser) {
  rebuildProgress.subscribe((state) => {
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(state));
    } catch {
      // ignora quota/modo privado
    }
  });
}

export function recordRebuildDone(
  state: RebuildProgressState,
  blockId: string,
  today: string
): RebuildProgressState {
  if (!blockId) return state;
  if (state[blockId]) return state;
  return { ...state, [blockId]: today };
}

export function markRebuildDone(blockId: string, today: string) {
  rebuildProgress.update((s) => recordRebuildDone(s, blockId, today));
}

export function isRebuildDone(state: RebuildProgressState, blockId: string): boolean {
  return Boolean(state[blockId]);
}

export function completedRebuildCount(state: RebuildProgressState): number {
  return Object.keys(state).length;
}

export function loadRebuildDraft(blockId: string, locale: string): string | null {
  if (!browser || !blockId) return null;
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, unknown>;
    const val = map[`${blockId}:${locale}`];
    return typeof val === 'string' ? val : null;
  } catch {
    return null;
  }
}

export function saveRebuildDraft(blockId: string, locale: string, code: string | null) {
  if (!browser || !blockId) return;
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const map: Record<string, string> = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    const key = `${blockId}:${locale}`;
    if (code === null) delete map[key];
    else map[key] = code;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(map));
  } catch {
    // ignora quota/modo privado
  }
}

export function resetRebuildProgress() {
  rebuildProgress.set({});
  if (browser) {
    try {
      localStorage.removeItem(DONE_KEY);
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignora
    }
  }
}
