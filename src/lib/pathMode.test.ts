import { describe, it, expect } from 'vitest';
import { PATH_MODE_KEY, parsePathMode } from '$lib/pathMode';

describe('pathMode', () => {
  it('usa essential como padrão para qualquer entrada ausente ou inválida', () => {
    expect(PATH_MODE_KEY).toBe('kyc-path-mode');
    expect(parsePathMode(null)).toBe('essential');
    expect(parsePathMode(undefined)).toBe('essential');
    expect(parsePathMode('')).toBe('essential');
    expect(parsePathMode('minimal')).toBe('essential');
    expect(parsePathMode('essential')).toBe('essential');
  });

  it('retorna full apenas quando salvo explicitamente como full', () => {
    expect(parsePathMode('full')).toBe('full');
  });
});
