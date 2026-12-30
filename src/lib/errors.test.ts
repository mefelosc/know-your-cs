import { describe, it, expect } from 'vitest';
import { recordQuizErrors, weakestInBlock, totalFails, migrateErrors } from '$lib/errors';

describe('registro de erros por questão', () => {
  it('soma falhas sem apagar acertos', () => {
    const s0 = {};
    const s1 = recordQuizErrors(s0, 'b', ['q1', 'q2', 'q3'], [true, false, false], '2026-09-23');
    expect(s1['b']['q1']).toBeUndefined();
    expect(s1['b']['q2']).toEqual({ fails: 1, last: '2026-09-23' });
    const s2 = recordQuizErrors(s1, 'b', ['q1', 'q2', 'q3'], [false, false, true], '2026-09-24');
    expect(s2['b']['q2'].fails).toBe(2);
    expect(s2['b']['q3'].fails).toBe(1);
    expect(totalFails(s2)).toBe(4);
  });

  it('prioriza o que mais erra', () => {
    const s = recordQuizErrors(
      recordQuizErrors({}, 'b', ['q1', 'q2'], [false, false], '2026-09-23'),
      'b',
      ['q1', 'q2'],
      [false, true],
      '2026-09-24'
    );
    expect(weakestInBlock(s, 'b', 1)).toEqual(['q1']);
    expect(weakestInBlock(s, 'nope')).toEqual([]);
  });

  it('migração tolera lixo', () => {
    expect(migrateErrors(null)).toEqual({});
    expect(migrateErrors({ b: { q1: { fails: 2, last: '2026-09-23' }, q2: { fails: 'x' } } })).toEqual({
      b: { q1: { fails: 2, last: '2026-09-23' } }
    });
  });
});
