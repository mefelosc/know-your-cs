/**
 * Costura bottom-up entre campos (P5):
 * cruza `data/field-bridges.json` com o DAG real (`FIELDS.unlockAfter`) e
 * com o livro-razão de caixas-pretas (`data/caixas-pretas.json`).
 */
import bridgesRaw from '../../data/field-bridges.json';
import { FIELDS, getField } from './fields';
import { allBlackBoxes } from './blackboxes';
import type { Locale } from './i18n';
import type { BlackBoxNote } from './types';

export interface FieldBridgeTarget {
  fieldId: string;
  how: string;
}

export interface FieldBridgeEntry {
  fromPrev: string;
  appliesTo: FieldBridgeTarget[];
  handoffToNext: string;
}

export type FieldBridgesFile = Record<string, Record<Locale, FieldBridgeEntry>>;

const BRIDGES = bridgesRaw as unknown as FieldBridgesFile;

export function getFieldBridge(fieldId: string, locale: Locale): FieldBridgeEntry | null {
  return BRIDGES[fieldId]?.[locale] ?? null;
}

export function getAllFieldBridges(): FieldBridgesFile {
  return BRIDGES;
}

/** Campos que dependem diretamente de `fieldId` via `unlockAfter`. */
export function fieldUnlockedDependents(fieldId: string): string[] {
  return FIELDS.filter((f) => (f.unlockAfter ?? []).includes(fieldId)).map((f) => f.id);
}

/** Promissórias abertas ou quitadas pelos blocos de um campo. */
export function fieldBlackBoxes(fieldId: string): {
  opened: BlackBoxNote[];
  paid: BlackBoxNote[];
} {
  const field = getField(fieldId);
  if (!field) return { opened: [], paid: [] };
  const set = new Set(field.blockIds);
  const all = allBlackBoxes();
  return {
    opened: all.filter((box) => set.has(box.openedIn)),
    paid: all.filter((box) => set.has(box.paidIn))
  };
}
