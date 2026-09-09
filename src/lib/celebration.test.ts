import { describe, it, expect } from 'vitest';
import { celebrateOnce } from './celebration';

describe('celebrateOnce (popup de fase 1×)', () => {
  it('primeira vez retorna fresh=true e inclui a fase', () => {
    const { list, fresh } = celebrateOnce([], 'f0');
    expect(fresh).toBe(true);
    expect(list).toEqual(['f0']);
  });

  it('repetição retorna fresh=false sem duplicar', () => {
    const { list, fresh } = celebrateOnce(['f0'], 'f0');
    expect(fresh).toBe(false);
    expect(list).toEqual(['f0']);
  });

  it('fases distintas celebram separadas', () => {
    const { list, fresh } = celebrateOnce(['f0'], 'f1');
    expect(fresh).toBe(true);
    expect(list).toEqual(['f0', 'f1']);
  });
});
