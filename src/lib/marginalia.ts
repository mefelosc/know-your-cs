/**
 * MARGEM VIVA — Notas editoriais curtas nos 32 blocos flagship (1 por campo).
 *
 * Os 3 pilotos originais (`da-tecla-ao-pixel`, `ordenacao-algoritmos`, `so-processos`)
 * mantêm `formalPillar` e `experiment` (mandato duplo). Os demais 29 blocos trazem
 * tradução direta + 3 notas curtas ligadas às etapas do verbete.
 *
 * Persistência: `kyc-marginalia-v1` (entra no backup).
 */
import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import marginaliaRaw from '../../data/marginalia.json';

export const MARGINALIA_KEY = 'kyc-marginalia-v1';

export type MarginaliaLocale = 'pt' | 'en';
export type MarginaliaKind = 'skip' | 'intuition' | 'trap' | 'leak' | 'why';
export type MarginaliaMarker = '§1' | '§2' | '§3';

export interface MarginaliaNote {
  marker: MarginaliaMarker;
  kind: MarginaliaKind;
  /** Etapa do verbete à qual a nota se liga (0 = abertura, 1..6 = etapas). */
  stepIndex: number;
  title: string;
  body: string;
}

export interface FormalPillar {
  title: string;
  statement: string;
  checklist: string[];
}

export interface MarginaliaExperiment {
  title: string;
  duration: string;
  goal: string;
  command: string;
  verify: string;
}

export interface BlockMarginalia {
  blockId: string;
  brutalTruth: string;
  notes: [MarginaliaNote, MarginaliaNote, MarginaliaNote];
  formalPillar?: FormalPillar;
  experiment?: MarginaliaExperiment;
}

export const MARGINALIA_PILOT_BLOCKS = [
  'da-tecla-ao-pixel',
  'ordenacao-algoritmos',
  'so-processos'
] as const;

type MarginaliaBody = Omit<BlockMarginalia, 'blockId'>;
const CONTENT = marginaliaRaw as unknown as Record<string, Record<MarginaliaLocale, MarginaliaBody>>;

export const MARGINALIA_FLAGSHIP_BLOCKS = Object.keys(CONTENT);

export function marginaliaKindLabel(kind: MarginaliaKind, locale: MarginaliaLocale): string {
  switch (kind) {
    case 'skip':
      return locale === 'pt' ? 'O que adiar' : 'What to postpone';
    case 'intuition':
      return locale === 'pt' ? 'Atalho mental' : 'Mental shortcut';
    case 'leak':
      return locale === 'pt' ? 'Onde a abstração vaza' : 'Where the abstraction leaks';
    case 'why':
      return locale === 'pt' ? 'Por que ainda importa' : 'Why it still matters';
    case 'trap':
    default:
      return locale === 'pt' ? 'Armadilha clássica' : 'Classic trap';
  }
}

export function getMarginalia(
  blockId: string,
  locale: MarginaliaLocale
): BlockMarginalia | null {
  const entry = CONTENT[blockId];
  if (!entry) return null;
  const body = entry[locale] ?? entry.pt;
  return { blockId, ...body };
}

export function marginaliaNotesForStep(
  marginalia: BlockMarginalia | null | undefined,
  stepIndex: number
): MarginaliaNote[] {
  if (!marginalia) return [];
  return marginalia.notes.filter((note) => note.stepIndex === stepIndex);
}

export interface MarginaliaEntryState {
  proofDone: boolean;
  expDone: boolean;
}

export type MarginaliaState = Record<string, MarginaliaEntryState>;

export function emptyMarginaliaState(): MarginaliaState {
  return {};
}

function entryOf(state: MarginaliaState, blockId: string): MarginaliaEntryState {
  return state[blockId] ?? { proofDone: false, expDone: false };
}

export function toggleProofDone(state: MarginaliaState, blockId: string): MarginaliaState {
  const cur = entryOf(state, blockId);
  return { ...state, [blockId]: { ...cur, proofDone: !cur.proofDone } };
}

export function toggleExpDone(state: MarginaliaState, blockId: string): MarginaliaState {
  const cur = entryOf(state, blockId);
  return { ...state, [blockId]: { ...cur, expDone: !cur.expDone } };
}

export function marginaliaCompletion(
  state: MarginaliaState,
  blockId: string
): { proofDone: boolean; expDone: boolean; done: number; complete: boolean } {
  const cur = entryOf(state, blockId);
  const done = (cur.proofDone ? 1 : 0) + (cur.expDone ? 1 : 0);
  return { ...cur, done, complete: done === 2 };
}

function loadState(): MarginaliaState {
  if (!browser) return emptyMarginaliaState();
  try {
    const raw = localStorage.getItem(MARGINALIA_KEY);
    if (!raw) return emptyMarginaliaState();
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return emptyMarginaliaState();
    const clean: MarginaliaState = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        const entry = v as Record<string, unknown>;
        clean[k] = {
          proofDone: entry.proofDone === true,
          expDone: entry.expDone === true
        };
      }
    }
    return clean;
  } catch {
    return emptyMarginaliaState();
  }
}

export const marginaliaProgress = writable<MarginaliaState>(loadState());

if (browser) {
  marginaliaProgress.subscribe((state) => {
    try {
      localStorage.setItem(MARGINALIA_KEY, JSON.stringify(state));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function resetMarginalia() {
  marginaliaProgress.set(emptyMarginaliaState());
  if (browser) {
    try {
      localStorage.removeItem(MARGINALIA_KEY);
    } catch {
      // storage bloqueado: ignora
    }
  }
}
