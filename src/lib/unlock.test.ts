import { describe, it, expect, afterEach } from 'vitest';
import { get } from 'svelte/store';
import { FIELDS, fieldOrder, isBlockOpen, isFieldOpen } from '$lib/fields';
import { resourceCounts } from '$lib/curriculum';
import type { ProgressState } from '$lib/types';
import {
  controlsVisible,
  devMode,
  reviewUnlock,
  unlockAll,
  applyDevParam,
  isBlockOpenWithUnlock,
  isFieldOpenWithUnlock,
  resetReviewUnlock
} from '$lib/unlock';

const blank: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };
const counts = resourceCounts('pt');

afterEach(() => {
  resetReviewUnlock();
});

describe('modo dev (destrave do dono)', () => {
  it('controle só aparece em DEV ou com ?dev=1', () => {
    expect(controlsVisible(true, false)).toBe(true);
    expect(controlsVisible(false, true)).toBe(true);
    expect(controlsVisible(false, false)).toBe(false);
  });

  it('?dev=1 liga o modo dev e ?dev=0 desliga, inclusive o unlock', () => {
    devMode.set(false);
    reviewUnlock.set(false);

    applyDevParam('1');
    expect(get(devMode)).toBe(true);

    reviewUnlock.set(true);
    expect(get(unlockAll)).toBe(true);

    applyDevParam('0');
    expect(get(devMode)).toBe(false);
    expect(get(reviewUnlock)).toBe(false);
    expect(get(unlockAll)).toBe(false);

    // valor ausente/estranho não mexe no que está ligado
    applyDevParam(null);
    expect(get(devMode)).toBe(false);
  });

  it('com o unlock ligado, TODOS os campos e TODAS as aulas abrem', () => {
    devMode.set(true);
    reviewUnlock.set(true);

    expect(get(unlockAll)).toBe(true);
    for (const field of FIELDS) {
      expect(isFieldOpenWithUnlock(blank, counts, field.id), field.id).toBe(true);
    }
    for (const blockId of fieldOrder()) {
      expect(isBlockOpenWithUnlock(blank, counts, blockId), blockId).toBe(true);
    }
  });

  it('desligado, o cadeado normal volta a valer', () => {
    devMode.set(true);
    reviewUnlock.set(false);

    expect(get(unlockAll)).toBe(false);
    // primeiro campo/primeiro bloco continuam abertos de verdade; o fim, não.
    expect(isFieldOpenWithUnlock(blank, counts, 'aprender-a-aprender')).toBe(
      isFieldOpen(blank, counts, 'aprender-a-aprender')
    );
    expect(isBlockOpenWithUnlock(blank, counts, 'por-que-computar')).toBe(
      isBlockOpen(blank, counts, 'por-que-computar')
    );
    expect(isFieldOpenWithUnlock(blank, counts, 'c15')).toBe(false);
    expect(isBlockOpenWithUnlock(blank, counts, 'etica-tecnologia')).toBe(false);
  });
});
