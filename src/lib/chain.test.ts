import { describe, it, expect } from 'vitest';
import { activeSegment, chainBlockCount, chainGlobalIndex } from './chain';
import type { Trilha } from './trilhas';

function seg(id: string, bids: string[]) {
  return {
    trilha: { id, fieldId: 'c0', blockIds: bids, from: 0, to: bids.length } as Trilha,
    done: 0,
    total: bids.length
  };
}

describe('chain', () => {
  const items = [seg('hist', ['a', 'b', 'c']), seg('intro', ['d', 'e']), seg('metodo', ['f'])];

  it('conta os blocos costurados e a posição global 1-based', () => {
    expect(chainBlockCount(items)).toBe(6);
    expect(chainGlobalIndex(items, 'a')).toBe(1);
    expect(chainGlobalIndex(items, 'd')).toBe(4);
    expect(chainGlobalIndex(items, 'f')).toBe(6);
    expect(chainGlobalIndex(items, 'zzz')).toBe(-1);
  });

  it('segmento ativo é a última estação que passou da borda (+ tolerância)', () => {
    const offsets = [0, 900, 1500];
    expect(activeSegment(offsets, 0)).toBe(0);
    expect(activeSegment(offsets, 880)).toBe(1);
    expect(activeSegment(offsets, 2000)).toBe(2);
    expect(activeSegment([], 500)).toBe(-1);
  });
});
