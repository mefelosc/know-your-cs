import { describe, it, expect } from 'vitest';
import { celebrateOnce } from './celebration';

describe('celebrateOnce (popup de fase 1×)', () => {
  it('primeira vez retorna fresh=true e inclui a fase', () => {
    const { list, fresh } = celebrateOnce([], 'c0');
    expect(fresh).toBe(true);
    expect(list).toEqual(['c0']);
  });

  it('repetição retorna fresh=false sem duplicar', () => {
    const { list, fresh } = celebrateOnce(['c0'], 'c0');
    expect(fresh).toBe(false);
    expect(list).toEqual(['c0']);
  });

  it('fases distintas celebram separadas', () => {
    const { list, fresh } = celebrateOnce(['c0'], 'c1');
    expect(fresh).toBe(true);
    expect(list).toEqual(['c0', 'c1']);
  });
});
