import { describe, expect, it } from 'vitest';
import {
  QUIZ_MINUTES_PER_QUESTION,
  blockMinutes,
  formatMinutes,
  paceDays,
  readingTempo,
  remainingMinutes
} from './tempo';
import { orderedBlockIds } from './curriculum';

describe('tempo (estimador de ritmo)', () => {
  it('todo bloco do currículo tem minutos de leitura em pt e en', () => {
    const ids = orderedBlockIds('pt');
    for (const id of ids) {
      expect(readingTempo(id, 'pt'), `pt ${id}`).toBeGreaterThan(0);
      expect(readingTempo(id, 'en'), `en ${id}`).toBeGreaterThan(0);
    }
  });

  it('bloco desconhecido devolve 0', () => {
    expect(readingTempo('nao-existe', 'pt')).toBe(0);
  });

  it('blockMinutes soma leitura + quiz (meio minuto por questão)', () => {
    const reading = readingTempo('por-que-computar', 'pt');
    expect(blockMinutes('por-que-computar', 'pt', 10)).toBe(
      reading + Math.ceil(10 * QUIZ_MINUTES_PER_QUESTION)
    );
    expect(blockMinutes('por-que-computar', 'pt', 0)).toBe(reading);
  });

  it('remainingMinutes soma só os ids restantes', () => {
    const quiz = { a: 0, b: 10 };
    const all = remainingMinutes(['a', 'b'], 'pt', quiz);
    expect(remainingMinutes(['a'], 'pt', quiz)).toBeLessThan(all);
    expect(remainingMinutes([], 'pt', quiz)).toBe(0);
  });

  it('paceDays arredonda para cima e trata zero/negativo', () => {
    expect(paceDays(100, 25)).toBe(4);
    expect(paceDays(101, 25)).toBe(5);
    expect(paceDays(0, 25)).toBe(0);
    expect(paceDays(100, 0)).toBe(0);
    expect(paceDays(-5, 25)).toBe(0);
  });

  it('formatMinutes compacta horas e minutos', () => {
    expect(formatMinutes(45)).toBe('45 min');
    expect(formatMinutes(60)).toBe('1 h');
    expect(formatMinutes(90)).toBe('1 h 30 min');
    expect(formatMinutes(0)).toBe('0 min');
  });
});
