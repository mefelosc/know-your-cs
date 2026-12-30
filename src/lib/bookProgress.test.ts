import { describe, it, expect } from 'vitest';
import {
  BOOK_STATUS_KEY,
  bookStatusKey,
  cycleBookStatus,
  emptyBookStatus,
  parseBookStatus,
  pendingCoreBookCount,
  setBookStatus
} from '$lib/bookProgress';

describe('bookProgress', () => {
  it('faz parse seguro ignorando valores inválidos ou JSON quebrado', () => {
    expect(BOOK_STATUS_KEY).toBe('kyc-book-status-v1');
    expect(parseBookStatus(null)).toEqual({});
    expect(parseBookStatus('{quebrado')).toEqual({});
    expect(parseBookStatus('[]')).toEqual({});
    expect(
      parseBookStatus(JSON.stringify({ 'c5::0': 'reading', 'c5::1': 'done', 'c5::2': 'invalido' }))
    ).toEqual({ 'c5::0': 'reading', 'c5::1': 'done' });
  });

  it('cicla undefined -> reading -> done -> undefined sem mutar o estado anterior', () => {
    const k = bookStatusKey('c5', 0);
    const s0 = emptyBookStatus();
    const s1 = cycleBookStatus(s0, k);
    const s2 = cycleBookStatus(s1, k);
    const s3 = cycleBookStatus(s2, k);
    expect(s0).toEqual({});
    expect(s1).toEqual({ 'c5::0': 'reading' });
    expect(s2).toEqual({ 'c5::0': 'done' });
    expect(s3).toEqual({});
  });

  it('conta corretamente livros-base pendentes por campo', () => {
    let s = emptyBookStatus();
    expect(pendingCoreBookCount(s, 'c13', 2)).toBe(2);
    s = setBookStatus(s, bookStatusKey('c13', 0), 'reading');
    expect(pendingCoreBookCount(s, 'c13', 2)).toBe(2);
    s = setBookStatus(s, bookStatusKey('c13', 0), 'done');
    expect(pendingCoreBookCount(s, 'c13', 2)).toBe(1);
    s = setBookStatus(s, bookStatusKey('c13', 1), 'done');
    expect(pendingCoreBookCount(s, 'c13', 2)).toBe(0);
  });
});
