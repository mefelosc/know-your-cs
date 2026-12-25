/**
 * PROJETOS DE CAMPO MARCÁVEIS — os projetos sugeridos no último bloco de cada
 * campo são só sugestões: o aluno constrói no ritmo dele e marca quando
 * concluir. Não mexe na porta, no XP nem em conclusão de bloco.
 *
 * Persistência: `kyc-projects-v1` (entra no backup), chaves
 * `${fieldId}#${index}` — o índice é a posição na lista de projetos do campo
 * no idioma de origem (a ordem é a mesma em pt/en).
 */
import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export const PROJECTS_KEY = 'kyc-projects-v1';

export type ProjectProgressState = Record<string, true>;

export function emptyProjectProgressState(): ProjectProgressState {
  return {};
}

function keyOf(fieldId: string, index: number): string {
  return `${fieldId}#${index}`;
}

/** Alterna um projeto (puro: não muta o estado recebido). */
export function toggleProject(
  state: ProjectProgressState,
  fieldId: string,
  index: number
): ProjectProgressState {
  const next = { ...state };
  const key = keyOf(fieldId, index);
  if (next[key]) delete next[key];
  else next[key] = true;
  return next;
}

export function isProjectDone(
  state: ProjectProgressState,
  fieldId: string,
  index: number
): boolean {
  return state[keyOf(fieldId, index)] === true;
}

/** Quantos projetos (0..total) já foram marcados como concluídos neste campo. */
export function fieldProjectsProgress(
  state: ProjectProgressState,
  fieldId: string,
  total: number
): { done: number; total: number; complete: boolean } {
  let done = 0;
  for (let i = 0; i < total; i++) {
    if (state[keyOf(fieldId, i)] === true) done++;
  }
  return { done, total, complete: total > 0 && done === total };
}

function loadProjectProgressState(): ProjectProgressState {
  if (!browser) return emptyProjectProgressState();
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (!raw) return emptyProjectProgressState();
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return emptyProjectProgressState();
    }
    const state: ProjectProgressState = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (value === true) state[key] = true;
    }
    return state;
  } catch {
    return emptyProjectProgressState();
  }
}

/** Projetos marcados (`kyc-projects-v1`), lidos uma vez e regravados a cada mudança. */
export const projectProgress = writable<ProjectProgressState>(loadProjectProgressState());

if (browser) {
  projectProgress.subscribe((state) => {
    try {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(state));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

/** Zera os projetos marcados junto com o reset geral de progresso. */
export function resetProjectProgress() {
  projectProgress.set(emptyProjectProgressState());
  if (browser) localStorage.removeItem(PROJECTS_KEY);
}
