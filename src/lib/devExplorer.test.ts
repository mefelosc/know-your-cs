import { describe, expect, it } from 'vitest';
import {
  buildDevRows,
  filterDevRows,
  groupDevRowsByField,
  type DevFilterState
} from './devExplorer';
import { applyDevMarkBlocks } from './devMode';
import { resourceCounts } from './curriculum';
import { FIELDS } from './fields';
import type { ProgressState } from './types';

function emptyProgress(): ProgressState {
  return { quizBest: {}, selfCheck: {}, viewed: {} };
}

const BASE_FILTER: DevFilterState = {
  query: '',
  part: 'all',
  fieldId: 'all',
  kind: 'all',
  layer: 'all',
  status: 'all'
};

describe('devExplorer', () => {
  const counts = resourceCounts('pt');

  it('constroi linhas para todos os 393 blocos em PT e EN com indices monotonicamente crescentes', () => {
    const ptRows = buildDevRows('pt', emptyProgress(), counts);
    const enRows = buildDevRows('en', emptyProgress(), resourceCounts('en'));
    expect(ptRows).toHaveLength(393);
    expect(enRows).toHaveLength(393);
    expect(ptRows.map((r) => r.block.id)).toEqual(enRows.map((r) => r.block.id));
    ptRows.forEach((row, idx) => {
      expect(row.globalIndex).toBe(idx);
    });
    expect(ptRows.some((r) => r.onDemand && r.field.id === 'c1')).toBe(true);
  });

  it('filtra por campo, camada, tipo, status (pending/blackbox) e busca multitoken', () => {
    const progress = applyDevMarkBlocks(emptyProgress(), ['por-que-computar'], counts, true);
    const rows = buildDevRows('pt', progress, counts);

    const onlyC1 = filterDevRows(rows, { ...BASE_FILTER, fieldId: 'c1' });
    expect(onlyC1.length).toBe(FIELDS.find((f) => f.id === 'c1')!.blockIds.length);
    expect(onlyC1.every((r) => r.field.id === 'c1')).toBe(true);

    const pending = filterDevRows(rows, { ...BASE_FILTER, status: 'pending' });
    expect(pending).toHaveLength(392);
    expect(pending.some((r) => r.block.id === 'por-que-computar')).toBe(false);

    const blackboxes = filterDevRows(rows, { ...BASE_FILTER, status: 'blackbox' });
    expect(blackboxes.length).toBeGreaterThan(0);
    expect(blackboxes.every((r) => r.hasBlackBoxes)).toBe(true);

    const layer0 = filterDevRows(rows, { ...BASE_FILTER, layer: 0 });
    expect(layer0.length).toBeGreaterThan(0);
    expect(layer0.every((r) => r.block.layer === 0)).toBe(true);

    const multiToken = filterDevRows(rows, { ...BASE_FILTER, query: 'campo 0 por-que-computar' });
    expect(multiToken.map((r) => r.block.id)).toContain('por-que-computar');
    expect(multiToken.every((r) => r.field.id === 'aprender-a-aprender')).toBe(true);
  });

  it('agrupa linhas filtradas preservando a ordem canonica de FIELDS e contagem de concluidos', () => {
    const progress = applyDevMarkBlocks(emptyProgress(), ['por-que-computar'], counts, true);
    const rows = buildDevRows('pt', progress, counts);
    const filtered = filterDevRows(rows, { ...BASE_FILTER, part: 0 });
    const groups = groupDevRowsByField(filtered, progress, counts, 'pt');

    expect(groups.length).toBe(FIELDS.filter((f) => f.part === 0).length);
    expect(groups[0].field.id).toBe('aprender-a-aprender');
    expect(groups[0].doneCount).toBe(1);
    expect(groups[0].openNormally).toBe(true);
    expect(groups.some((g) => g.field.id === 'c1' && g.onDemand)).toBe(true);
  });
});
