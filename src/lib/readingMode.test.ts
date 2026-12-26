import { describe, expect, it } from 'vitest';
import { parseReadingMode, READING_MODE_KEY } from './readingMode';

describe('readingMode (modo foco padrão)', () => {
  it('usa modo foco como padrão quando não há preferência salva', () => {
    expect(parseReadingMode(null)).toBe('focus');
    expect(parseReadingMode(undefined)).toBe('focus');
    expect(parseReadingMode('')).toBe('focus');
    expect(parseReadingMode('qualquer-coisa')).toBe('focus');
  });

  it('ativa leitura contínua apenas quando explicitamente salva', () => {
    expect(parseReadingMode('continuous')).toBe('continuous');
    expect(parseReadingMode('focus')).toBe('focus');
  });

  it('usa chave estável kyc-reading-mode', () => {
    expect(READING_MODE_KEY).toBe('kyc-reading-mode');
  });
});
