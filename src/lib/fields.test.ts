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
  fieldLabel,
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

describe('field layer (fields C0-C21)', () => {
  it('cada campo tem pelo menos 6 blocos', () => {
    FIELDS.forEach((s) => {
      expect(s.blockIds.length, s.id).toBeGreaterThanOrEqual(6);
    });
  });

  it('covers exactly the curriculum blocks, no repeats', () => {
    const flat = FIELDS.flatMap((s) => s.blockIds);
    expect(new Set(flat).size).toBe(flat.length);
    expect(new Set(flat)).toEqual(new Set(allBlockIds()));
  });

  it('exposes stable field ids na ordem da jornada', () => {
    expect(allFieldIds()).toEqual([
      'c0',
      'c1',
      'c2',
      'c14',
      'c3',
      'c4',
      'c4b',
      'c5',
      'c6',
      'c7',
      'c8',
      'c9',
      'c10',
      'c11',
      'c12',
      'c13',
      'c15'
    ]);
    expect(getField('c0')?.blockIds).toContain('historia-da-computacao');
    expect(getField('c15')?.blockIds).toContain('etica-tecnologia');
    expect(getField('nope')).toBeUndefined();
  });

  it('field score counts done blocks', () => {
    expect(fieldScore(blank, counts, 'c0')).toEqual({ done: 0, total: getField('c0')!.blockIds.length });
    const one = doneState(['historia-da-computacao']);
    expect(fieldScore(one, counts, 'c0').done).toBe(1);
    expect(isFieldDone(one, counts, 'c0')).toBe(false);
  });

  it('locks fields: c1 opens only with c0 at 100%', () => {
    expect(isFieldOpen(blank, counts, 'c0')).toBe(true);
    expect(isFieldOpen(blank, counts, 'c1')).toBe(false);
    const f0 = getField('c0')!;
    const full = doneState(f0.blockIds);
    expect(isFieldDone(full, counts, 'c0')).toBe(true);
    expect(isFieldOpen(full, counts, 'c1')).toBe(true);
    expect(isFieldOpen(full, counts, 'c2')).toBe(false);
  });

  it('cadeado entre aulas: aula abre com 100% da anterior', () => {
    const f0 = getField('c0')!;
    const [first, second] = f0.blockIds;
    expect(isBlockOpen(blank, counts, first)).toBe(true);
    expect(isBlockOpen(blank, counts, second)).toBe(false);
    const one = doneState([first]);
    expect(isBlockOpen(one, counts, second)).toBe(true);
    // aula da fase trancada segue trancada mesmo com anterior feita
    expect(isBlockOpen(one, counts, getField('c1')!.blockIds[0])).toBe(false);
    expect(isBlockOpen(blank, counts, 'nope')).toBe(false);
  });

  it('blockField localiza a aula', () => {
    expect(blockField('bits-bytes')).toMatchObject({ fieldIdx: 5, blockIdx: getField('c4')!.blockIds.indexOf('bits-bytes') });
    expect(blockField('nope')).toBeNull();
  });

  it('fieldOrder cobre tudo e neighbors navegam o trilho', () => {
    const flat = fieldOrder();
    expect(new Set(flat)).toEqual(new Set(allBlockIds()));
    expect(blockNeighbors('por-que-computar')).toMatchObject({
      prevId: null,
      nextId: 'historia-da-computacao',
      index: 0,
      total: flat.length
    });
    expect(blockNeighbors('historia-da-computacao')).toMatchObject({
      prevId: 'por-que-computar',
      nextId: 'como-estudar',
      index: 1,
      total: flat.length
    });
    expect([null, 'futuro-tendencias']).toContain(blockNeighbors('etica-tecnologia').nextId);
    expect(blockNeighbors('futuro-tendencias').nextId).toBeNull(); // último bloco da jornada
    expect(blockNeighbors(flat[flat.length - 1]).nextId).toBeNull();
    expect(blockNeighbors('nope')).toMatchObject({ prevId: null, nextId: null, index: -1 });
  });

  it('unknown field is closed with zero score', () => {
    expect(isFieldOpen(blank, counts, 'nope')).toBe(false);
    expect(fieldScore(blank, counts, 'nope')).toEqual({ done: 0, total: 0 });
  });

  it('fieldLabel separa número e nome nos dois idiomas (número vem do nome, não do id)', () => {
    const c14 = getField('c14')!; // id fora de ordem: é o "Campo 3"
    expect(fieldLabel(c14, 'pt')).toEqual({ num: '3', title: 'Aplicadas' });
    expect(fieldLabel(c14, 'en').num).toBe('3');

    for (const f of FIELDS) {
      for (const l of ['pt', 'en'] as const) {
        const { num, title } = fieldLabel(f, l);
        expect(num).toMatch(/^\d+$/);
        expect(title.trim().length).toBeGreaterThan(1); // 'AI' (EN) tem 2 letras e é legítimo
        expect(title).not.toMatch(/^(Campo|Field)\b/);
      }
    }
  });

  it('fieldLabel numera os campos em sequência na ordem da jornada', () => {
    const nums = FIELDS.map((f) => Number(fieldLabel(f, 'pt').num));
    expect(nums).toEqual(nums.map((_, i) => i));
  });

  it('cada campo tem capa do Commons (domínio público, com crédito e creditUrl)', () => {
    for (const f of FIELDS) {
      const c = f.cover;
      expect(c.src, f.id).toMatch(/^https:\/\/(thumb|upload)\.wikimedia\.org\//);
      expect(c.creditUrl, f.id).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(c.credit.length, f.id).toBeGreaterThan(20);
      for (const l of ['pt', 'en'] as const) {
        expect(c.alt[l].length, `${f.id}/alt/${l}`).toBeGreaterThan(8);
        expect(c.caption[l].length, `${f.id}/caption/${l}`).toBeGreaterThan(20);
      }
    }
  });
});
