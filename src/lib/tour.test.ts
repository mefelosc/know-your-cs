import { describe, it, expect, beforeEach } from 'vitest';
import { get } from 'svelte/store';
import {
  TOUR_SEEN_KEY,
  PROGRESS_KEY,
  TOUR_STEPS,
  progressHasData,
  shouldAutoOpenTour,
  markTourSeen,
  resetTourSeen,
  tourOpen,
  openTour,
  closeTour,
  type StorageLike
} from '$lib/tour';

/** Storage em memória: os helpers são puros e aceitam qualquer StorageLike. */
function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  const storage: StorageLike = {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = value;
    },
    removeItem: (key) => {
      delete data[key];
    }
  };
  return { storage, data };
}

const blankProgress = JSON.stringify({ quizBest: {}, selfCheck: {}, viewed: {}, tries: {} });

describe('tour de primeira visita', () => {
  beforeEach(() => {
    tourOpen.set(false);
  });

  it('abre sozinho para navegador limpo', () => {
    const { storage } = memoryStorage();
    expect(shouldAutoOpenTour(storage)).toBe(true);
  });

  it('não abre para quem já viu o tour', () => {
    const { storage } = memoryStorage({ [TOUR_SEEN_KEY]: '1' });
    expect(shouldAutoOpenTour(storage)).toBe(false);
  });

  it('não abre para quem já tem progresso salvo (quiz, vistos, self-check ou tentativas)', () => {
    for (const payload of [
      JSON.stringify({ quizBest: { 'por-que-computar': 100 }, selfCheck: {}, viewed: {} }),
      JSON.stringify({ quizBest: {}, selfCheck: {}, viewed: { 'por-que-computar#0': true } }),
      JSON.stringify({ quizBest: {}, selfCheck: { 'por-que-computar': 'yes' }, viewed: {} }),
      JSON.stringify({ quizBest: {}, selfCheck: {}, viewed: {}, tries: { 'por-que-computar': 2 } })
    ]) {
      const { storage } = memoryStorage({ [PROGRESS_KEY]: payload });
      expect(shouldAutoOpenTour(storage), payload).toBe(false);
    }
  });

  it('progresso vazio ou corrompido não conta como histórico', () => {
    for (const payload of [blankProgress, '{}', 'null', 'não é json']) {
      const { storage } = memoryStorage({ [PROGRESS_KEY]: payload });
      expect(progressHasData(payload)).toBe(false);
      expect(shouldAutoOpenTour(storage), payload).toBe(true);
    }
  });

  it('marcar como visto grava a chave e desliga o auto-open', () => {
    const { storage, data } = memoryStorage();
    markTourSeen(storage);
    expect(data[TOUR_SEEN_KEY]).toBe('1');
    expect(shouldAutoOpenTour(storage)).toBe(false);
  });

  it('reset limpa a marca e o tour volta a ser elegível', () => {
    const { storage, data } = memoryStorage({ [TOUR_SEEN_KEY]: '1' });
    resetTourSeen(storage);
    expect(data[TOUR_SEEN_KEY]).toBeUndefined();
    expect(shouldAutoOpenTour(storage)).toBe(true);
  });

  it('storage ausente nunca abre sozinho nem explode', () => {
    expect(shouldAutoOpenTour(null)).toBe(false);
    expect(() => markTourSeen(null)).not.toThrow();
    expect(() => resetTourSeen(null)).not.toThrow();
  });

  it('mantém o estado controlado e os 4 passos', () => {
    expect(TOUR_STEPS).toBe(4);
    expect(get(tourOpen)).toBe(false);
    openTour();
    expect(get(tourOpen)).toBe(true);
    closeTour();
    expect(get(tourOpen)).toBe(false);
  });
});
