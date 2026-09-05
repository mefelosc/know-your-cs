import { describe, it, expect } from 'vitest';
import { bitsToDecimal, decimalToBits, toHex, toAscii } from '$lib/bits';

describe('bits playground', () => {
  it('converte bits <-> decimal (MSB primeiro)', () => {
    expect(bitsToDecimal([false, false, false, false, false, false, false, false])).toBe(0);
    expect(bitsToDecimal([false, false, false, false, false, true, false, true])).toBe(5);
    expect(bitsToDecimal([true, true, true, true, true, true, true, true])).toBe(255);
    expect(decimalToBits(0)).toEqual([false, false, false, false, false, false, false, false]);
    expect(decimalToBits(65)).toEqual([false, true, false, false, false, false, false, true]);
    expect(decimalToBits(255)).toEqual([true, true, true, true, true, true, true, true]);
  });

  it('fixa fora da faixa 0–255', () => {
    expect(decimalToBits(-3)).toEqual(decimalToBits(0));
    expect(decimalToBits(999)).toEqual(decimalToBits(255));
  });

  it('hex e ascii', () => {
    expect(toHex(0)).toBe('0x00');
    expect(toHex(65)).toBe('0x41');
    expect(toHex(255)).toBe('0xFF');
    expect(toAscii(65)).toBe('A');
    expect(toAscii(97)).toBe('a');
    expect(toAscii(7)).toBeNull();
    expect(toAscii(200)).toBeNull();
  });
});
