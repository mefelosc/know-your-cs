import { describe, expect, it } from 'vitest';
import { normalizeTraceKey, traceKey } from './keyTrace';

describe('keyTrace (Raio-X de uma tecla)', () => {
  it('calcula código, binário, hex, assembly, onda quadrada e bitmap 8×8 de A', () => {
    const t = traceKey('a');
    expect(t.char).toBe('A');
    expect(t.code).toBe(65);
    expect(t.hex).toBe('0x41');
    expect(t.binary).toBe('01000001');
    expect(t.bits).toEqual([0, 1, 0, 0, 0, 0, 0, 1]);
    expect(t.asm).toBe('MOV R0, #0x41');
    expect(t.tokenId).toBe(32);
    expect(t.waveformPath.startsWith('M 0 36')).toBe(true);
    expect(t.bitmap.length).toBe(8);
    expect(t.bitmap.every((row) => row.length === 8)).toBe(true);
    expect(t.vector.length).toBe(8);
  });

  it('suporta letras, dígitos e símbolos escolhidos, ignorando teclas inválidas', () => {
    expect(normalizeTraceKey('k')).toBe('K');
    expect(normalizeTraceKey('7')).toBe('7');
    expect(normalizeTraceKey('?')).toBe('?');
    expect(normalizeTraceKey('Enter')).toBeNull();
    expect(normalizeTraceKey(' ')).toBeNull();
    expect(traceKey('@@@').char).toBe('A');
  });
});
