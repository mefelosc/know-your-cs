import { describe, it, expect } from 'vitest';
import {
  FIELDS,
  allFieldIds,
  getField,
  blockField,
  fieldScore,
  isFieldDone,
  isFieldOpen,
  isBlockOpen,
  fieldOrder,
  blockNeighbors
} from '$lib/fields';
import { allBlockIds, resourceCounts } from '$lib/curriculum';
import type { ProgressState } from '$lib/types';

const blank: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };
const counts = resourceCounts('pt');

function doneState(ids: string[]): ProgressState {
  const viewed: Record<string, true> = {};
  const quizBest: Record<string, number> = {};
  for (const id of ids) {
    quizBest[id] = 100;
    const n = counts[id] ?? 0;
    for (let i = 0; i < n; i++) viewed[`${id}#${i}`] = true;
  }
  return { quizBest, selfCheck: {}, viewed };
}

describe('field layer (fields F0-F21)', () => {
  it('cada campo tem pelo menos 6 blocos (10 nas fases-base F0-F15; a fase da ponta nasce com 1 e cresce)', () => {
    FIELDS.forEach((s, i) => {
      const base = Number(s.id.slice(1)) >= 16 ? 6 : 10;
      const min = i === FIELDS.length - 1 ? 1 : base;
      expect(s.blockIds.length, s.id).toBeGreaterThanOrEqual(min);
    });
  });

  it('covers exactly the curriculum blocks, no repeats', () => {
    const flat = FIELDS.flatMap((s) => s.blockIds);
    expect(new Set(flat).size).toBe(flat.length);
    expect(new Set(flat)).toEqual(new Set(allBlockIds()));
  });

  it('exposes stable field ids F0-F21', () => {
    expect(allFieldIds()).toEqual([
      'f0',
      'f1',
      'f2',
      'f3',
      'f4',
      'f5',
      'f6',
      'f7',
      'f8',
      'f9',
      'f10',
      'f11',
      'f12',
      'f13',
      'f14',
      'f15',
      'f16',
      'f17',
      'f18',
      'f19',
      'f20',
      'f21'
    ]);
    expect(getField('f0')?.blockIds).toContain('historia-da-computacao');
    expect(getField('f15')?.blockIds).toContain('etica-tecnologia');
    expect(getField('nope')).toBeUndefined();
  });

  it('field score counts done blocks', () => {
    expect(fieldScore(blank, counts, 'f0')).toEqual({ done: 0, total: getField('f0')!.blockIds.length });
    const one = doneState(['historia-da-computacao']);
    expect(fieldScore(one, counts, 'f0').done).toBe(1);
    expect(isFieldDone(one, counts, 'f0')).toBe(false);
  });

  it('locks fields: f1 opens only with f0 at 100%', () => {
    expect(isFieldOpen(blank, counts, 'f0')).toBe(true);
    expect(isFieldOpen(blank, counts, 'f1')).toBe(false);
    const f0 = getField('f0')!;
    const full = doneState(f0.blockIds);
    expect(isFieldDone(full, counts, 'f0')).toBe(true);
    expect(isFieldOpen(full, counts, 'f1')).toBe(true);
    expect(isFieldOpen(full, counts, 'f2')).toBe(false);
  });

  it('cadeado entre aulas: aula abre com 100% da anterior', () => {
    const f0 = getField('f0')!;
    const [first, second] = f0.blockIds;
    expect(isBlockOpen(blank, counts, first)).toBe(true);
    expect(isBlockOpen(blank, counts, second)).toBe(false);
    const one = doneState([first]);
    expect(isBlockOpen(one, counts, second)).toBe(true);
    // aula da fase trancada segue trancada mesmo com anterior feita
    expect(isBlockOpen(one, counts, getField('f1')!.blockIds[0])).toBe(false);
    expect(isBlockOpen(blank, counts, 'nope')).toBe(false);
  });

  it('blockField localiza a aula', () => {
    expect(blockField('bits-bytes')).toMatchObject({ fieldIdx: 4, blockIdx: getField('f4')!.blockIds.indexOf('bits-bytes') });
    expect(blockField('nope')).toBeNull();
  });

  it('fieldOrder cobre tudo e neighbors navegam o trilho', () => {
    const flat = fieldOrder();
    expect(new Set(flat)).toEqual(new Set(allBlockIds()));
    expect(blockNeighbors('historia-da-computacao')).toMatchObject({
      prevId: null,
      nextId: 'babbage-ada-motores',
      index: 0,
      total: flat.length
    });
    expect([null, 'futuro-tendencias']).toContain(blockNeighbors('etica-tecnologia').nextId);
    expect(blockNeighbors('futuro-tendencias').nextId).toBe('design-patterns-avancado');
    expect(blockNeighbors(flat[flat.length - 1]).nextId).toBeNull();
    expect(blockNeighbors('nope')).toMatchObject({ prevId: null, nextId: null, index: -1 });
  });

  it('unknown field is closed with zero score', () => {
    expect(isFieldOpen(blank, counts, 'nope')).toBe(false);
    expect(fieldScore(blank, counts, 'nope')).toEqual({ done: 0, total: 0 });
  });
});
