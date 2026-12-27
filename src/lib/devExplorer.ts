import { FIELDS, fieldLabel, type FieldMeta } from './fields';
import { getAreas, resourceCounts } from './curriculum';
import { isBlockDone } from './progress';
import { fieldLock, blockLock, isOnDemandField } from './unlock';
import type { Locale } from './i18n';
import type { BlockKind, ProgressState, SlimBlock } from './types';

export interface DevBlockRow {
  block: SlimBlock;
  field: FieldMeta;
  fieldNum: string;
  fieldTitle: string;
  blockIndexInField: number;
  globalIndex: number;
  done: boolean;
  openNormally: boolean;
  onDemand: boolean;
  resourceCount: number;
  hasMathJit: boolean;
  hasBlackBoxes: boolean;
  searchBlob: string;
}

export interface DevFilterState {
  query: string;
  part: number | 'all';
  fieldId: string | 'all';
  kind: BlockKind | 'all';
  layer: number | 'all';
  status: 'all' | 'done' | 'pending' | 'math' | 'blackbox';
}

export function buildDevRows(
  locale: Locale,
  progressState: ProgressState,
  countsOverride?: Record<string, number>
): DevBlockRow[] {
  const counts = countsOverride ?? resourceCounts(locale);
  const areas = getAreas(locale);
  const blockById = new Map<string, SlimBlock>();
  for (const area of areas) {
    for (const block of area.blocks) blockById.set(block.id, block);
  }

  const rows: DevBlockRow[] = [];
  let globalIndex = 0;

  for (const field of FIELDS) {
    const lbl = fieldLabel(field, locale);
    const onDemand = isOnDemandField(field.id);
    field.blockIds.forEach((bid, blockIndexInField) => {
      const block = blockById.get(bid);
      if (!block) return;
      const resourceCount = counts[bid] ?? 0;
      const done = isBlockDone(progressState, bid, resourceCount);
      const openNormally = blockLock(progressState, counts, bid).open;
      const hasMathJit = (block.mathJustInTime?.length ?? 0) > 0;
      const hasBlackBoxes =
        (block.blackBoxesOpened?.length ?? 0) > 0 || (block.blackBoxesPaid?.length ?? 0) > 0;
      const searchBlob = [
        block.id,
        block.title,
        field.id,
        lbl.title,
        `campo ${lbl.num}`,
        `field ${lbl.num}`,
        block.kind ?? '',
        ...(block.requires ?? []),
        ...(block.mathJustInTime ?? []),
        ...(block.blackBoxesOpened ?? []),
        ...(block.blackBoxesPaid ?? [])
      ]
        .join(' ')
        .toLowerCase();

      rows.push({
        block,
        field,
        fieldNum: lbl.num,
        fieldTitle: lbl.title,
        blockIndexInField,
        globalIndex,
        done,
        openNormally,
        onDemand,
        resourceCount,
        hasMathJit,
        hasBlackBoxes,
        searchBlob
      });
      globalIndex += 1;
    });
  }

  return rows;
}

export function filterDevRows(rows: readonly DevBlockRow[], filter: DevFilterState): DevBlockRow[] {
  const tokens = filter.query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return rows.filter((row) => {
    if (filter.part !== 'all' && row.field.part !== filter.part) return false;
    if (filter.fieldId !== 'all' && row.field.id !== filter.fieldId) return false;
    if (filter.kind !== 'all' && row.block.kind !== filter.kind) return false;
    if (filter.layer !== 'all' && row.block.layer !== filter.layer) return false;
    if (filter.status === 'done' && !row.done) return false;
    if (filter.status === 'pending' && row.done) return false;
    if (filter.status === 'math' && !row.hasMathJit) return false;
    if (filter.status === 'blackbox' && !row.hasBlackBoxes) return false;
    if (tokens.length > 0 && !tokens.every((tok) => row.searchBlob.includes(tok))) return false;
    return true;
  });
}

export interface DevFieldGroup {
  field: FieldMeta;
  fieldNum: string;
  fieldTitle: string;
  openNormally: boolean;
  onDemand: boolean;
  doneCount: number;
  totalCount: number;
  rows: DevBlockRow[];
}

export function groupDevRowsByField(
  filtered: readonly DevBlockRow[],
  progressState: ProgressState,
  counts: Record<string, number>,
  locale: Locale
): DevFieldGroup[] {
  const byField = new Map<string, DevBlockRow[]>();
  for (const row of filtered) {
    const arr = byField.get(row.field.id);
    if (arr) arr.push(row);
    else byField.set(row.field.id, [row]);
  }

  const groups: DevFieldGroup[] = [];
  for (const field of FIELDS) {
    const rows = byField.get(field.id);
    if (!rows || rows.length === 0) continue;
    const lbl = fieldLabel(field, locale);
    const doneCount = field.blockIds.filter((bid) => isBlockDone(progressState, bid, counts[bid] ?? 0)).length;
    groups.push({
      field,
      fieldNum: lbl.num,
      fieldTitle: lbl.title,
      openNormally: fieldLock(progressState, counts, field.id).open,
      onDemand: isOnDemandField(field.id),
      doneCount,
      totalCount: field.blockIds.length,
      rows
    });
  }
  return groups;
}
