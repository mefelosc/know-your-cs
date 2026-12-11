import { describe, it, expect } from 'vitest';
import {
  emptyFundamentalsState,
  toggleFundamental,
  isFundamentalDone,
  fundamentalsProgress
} from './fundamentals';

describe('toggleFundamental', () => {
  it('marca e desmarca sem mutar o estado recebido', () => {
    const s0 = emptyFundamentalsState();
    const s1 = toggleFundamental(s0, 'por-que-computar', 0);
    expect(isFundamentalDone(s1, 'por-que-computar', 0)).toBe(true);
    expect(isFundamentalDone(s0, 'por-que-computar', 0)).toBe(false);
    const s2 = toggleFundamental(s1, 'por-que-computar', 0);
    expect(isFundamentalDone(s2, 'por-que-computar', 0)).toBe(false);
  });

  it('chaves são por bloco e índice (não colidem entre blocos)', () => {
    const s = toggleFundamental(emptyFundamentalsState(), 'a', 1);
    expect(isFundamentalDone(s, 'a', 1)).toBe(true);
    expect(isFundamentalDone(s, 'a', 0)).toBe(false);
    expect(isFundamentalDone(s, 'b', 1)).toBe(false);
  });
});

describe('fundamentalsProgress', () => {
  it('conta só os índices do bloco dentro do total', () => {
    let s = emptyFundamentalsState();
    s = toggleFundamental(s, 'a', 0);
    s = toggleFundamental(s, 'a', 2);
    s = toggleFundamental(s, 'b', 1);
    expect(fundamentalsProgress(s, 'a', 4)).toEqual({ done: 2, total: 4, complete: false });
    expect(fundamentalsProgress(s, 'b', 4).done).toBe(1);
    expect(fundamentalsProgress(s, 'a', 0)).toEqual({ done: 0, total: 0, complete: false });
  });

  it('complete quando todos marcados', () => {
    let s = emptyFundamentalsState();
    for (let i = 0; i < 4; i++) s = toggleFundamental(s, 'a', i);
    expect(fundamentalsProgress(s, 'a', 4)).toEqual({ done: 4, total: 4, complete: true });
  });
});
