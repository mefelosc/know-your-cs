/**
 * Checklist persistido dos casos de teste dos 32 projetos principais guiados.
 * Persistência: `kyc-project-checks-v1` (incluído em `BACKUP_KEYS`).
 * Chaves: `${fieldId}#t${testIndex}` (mesma ordem em PT e EN).
 */
import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export const PROJECT_CHECKS_KEY = 'kyc-project-checks-v1';

export type ProjectChecksState = Record<string, true>;

export function emptyProjectChecks(): ProjectChecksState {
  return {};
}

function keyOf(fieldId: string, testIndex: number): string {
  return `${fieldId}#t${testIndex}`;
}

export function toggleProjectCheck(
  state: ProjectChecksState,
  fieldId: string,
  testIndex: number
): ProjectChecksState {
  const next = { ...state };
  const key = keyOf(fieldId, testIndex);
  if (next[key]) delete next[key];
  else next[key] = true;
  return next;
}

export function isProjectCheckDone(
  state: ProjectChecksState,
  fieldId: string,
  testIndex: number
): boolean {
  return state[keyOf(fieldId, testIndex)] === true;
}

export function projectChecksProgress(
  state: ProjectChecksState,
  fieldId: string,
  total: number
): { done: number; total: number; complete: boolean } {
  let done = 0;
  for (let i = 0; i < total; i++) {
    if (state[keyOf(fieldId, i)] === true) done++;
  }
  return { done, total, complete: total > 0 && done === total };
}

function loadProjectChecks(): ProjectChecksState {
  if (!browser) return emptyProjectChecks();
  try {
    const raw = localStorage.getItem(PROJECT_CHECKS_KEY);
    if (!raw) return emptyProjectChecks();
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return emptyProjectChecks();
    const out: ProjectChecksState = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (v === true) out[k] = true;
    }
    return out;
  } catch {
    return emptyProjectChecks();
  }
}

export const projectChecks = writable<ProjectChecksState>(loadProjectChecks());

if (browser) {
  projectChecks.subscribe((state) => {
    try {
      localStorage.setItem(PROJECT_CHECKS_KEY, JSON.stringify(state));
    } catch {
      // storage cheio/bloqueado
    }
  });
}

export function resetProjectChecks() {
  projectChecks.set(emptyProjectChecks());
  if (browser) {
    try {
      localStorage.removeItem(PROJECT_CHECKS_KEY);
    } catch {
      // ignora
    }
  }
}
