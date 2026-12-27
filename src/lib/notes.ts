import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import { migrateBlockKeys } from './aliases';

/**
 * Caderno pessoal do aluno por bloco (`kyc-notes-v1`, 100% localStorage).
 *
 * Guarda tanto:
 * - `explain`: rascunho da auto-checagem ("explique com suas próprias palavras"),
 *   usado para montar o prompt de Tutor IA Socrático;
 * - `note`: anotações livres da Margem Pessoal do bloco.
 */

export interface BlockStudyNote {
  explain?: string;
  note?: string;
  updatedAt?: string;
}

export type StudyNotesState = Record<string, BlockStudyNote>;

const KEY = 'kyc-notes-v1';

export function emptyStudyNotes(): StudyNotesState {
  return {};
}

export function migrateStudyNotes(raw: unknown): StudyNotesState {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
  const out: StudyNotesState = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v !== 'object' || v === null || Array.isArray(v)) continue;
    const entry = v as Partial<BlockStudyNote>;
    const clean: BlockStudyNote = {};
    if (typeof entry.explain === 'string' && entry.explain.length > 0) clean.explain = entry.explain;
    if (typeof entry.note === 'string' && entry.note.length > 0) clean.note = entry.note;
    if (typeof entry.updatedAt === 'string' && entry.updatedAt.length > 0) clean.updatedAt = entry.updatedAt;
    if (clean.explain || clean.note) out[k] = clean;
  }
  return migrateBlockKeys(out);
}

function load(): StudyNotesState {
  if (!browser) return {};
  try {
    return migrateStudyNotes(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    return {};
  }
}

export const studyNotes = writable<StudyNotesState>(load());

if (browser) {
  studyNotes.subscribe((state) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // ignora quota/modo privado
    }
  });
}

export function updateBlockStudyNote(
  state: StudyNotesState,
  blockId: string,
  patch: Pick<BlockStudyNote, 'explain' | 'note'>,
  updatedAt = new Date().toISOString().slice(0, 10)
): StudyNotesState {
  const prev = state[blockId] ?? {};
  const nextEntry: BlockStudyNote = {
    ...prev,
    ...(patch.explain !== undefined ? { explain: patch.explain } : {}),
    ...(patch.note !== undefined ? { note: patch.note } : {}),
    updatedAt
  };
  const hasContent = Boolean(nextEntry.explain?.trim() || nextEntry.note?.trim());
  const next = { ...state };
  if (hasContent) next[blockId] = nextEntry;
  else delete next[blockId];
  return next;
}

export function setBlockExplain(blockId: string, explain: string) {
  studyNotes.update((s) => updateBlockStudyNote(s, blockId, { explain }));
}

export function setBlockNote(blockId: string, note: string) {
  studyNotes.update((s) => updateBlockStudyNote(s, blockId, { note }));
}

export function resetStudyNotes() {
  studyNotes.set({});
  if (browser) {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // ignora
    }
  }
}
