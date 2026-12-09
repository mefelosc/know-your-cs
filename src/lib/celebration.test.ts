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

  it('id aposentado guardado na lista não quebra o campo novo (v3, B0)', () => {
    // `kyc-celebrated-v1` guarda strings: c0/c4/c4b continuam lá e simplesmente
    // não casam com os campos novos — a celebração volta quando o campo fechar.
    const { list, fresh } = celebrateOnce(['c0', 'c4', 'c4b'], 'aprender-a-aprender');
    expect(fresh).toBe(true);
    expect(list).toEqual(['c0', 'c4', 'c4b', 'aprender-a-aprender']);
  });
});
