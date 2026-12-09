import { describe, it, expect } from 'vitest';
import { get } from 'svelte/store';
import {
  PASS_SCORE,
  PARTIAL_SCORE,
  PARTIAL_ATTEMPTS,
  isBlockDone,
  isBlockFull,
  isBlockPartial,
  quizTries,
  globalScore,
  viewedCount,
  fieldBreakdown,
  resetProgress,
  progress
} from '$lib/progress';
import { migrateProgress, triesOf } from '$lib/progress';
import { celebratedFields } from '$lib/celebration';
import { reviewUnlock } from '$lib/unlock';
import type { ProgressState } from '$lib/types';

const blank: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };

function stateWith(blockId: string, resCount: number): ProgressState {
  const viewed: Record<string, true> = {};
  for (let i = 0; i < resCount; i++) viewed[`${blockId}#${i}`] = true;
  return { quizBest: { [blockId]: 100 }, selfCheck: {}, viewed };
}

describe('block completion (no locks: order is suggestion)', () => {
  const ids = ['a', 'b', 'c'];
  const counts = { a: 2, b: 2, c: 2 };

  it('pass score is 100', () => {
    expect(PASS_SCORE).toBe(100);
  });

  it('block done needs 100% quiz + all content seen', () => {
    expect(isBlockDone(blank, 'a', 2)).toBe(false);
    // 100% mas sem vistos
    expect(isBlockDone({ ...blank, quizBest: { a: 100 } }, 'a', 2)).toBe(false);
    // 100% + vistos parciais
    expect(isBlockDone({ ...blank, quizBest: { a: 100 }, viewed: { 'a#0': true } }, 'a', 2)).toBe(false);
    // 99% + tudo visto
    expect(isBlockDone(stateWith('a', 2), 'a', 2)).toBe(true);
    const almost = stateWith('a', 2);
    almost.quizBest = { a: 99 };
    expect(isBlockDone(almost, 'a', 2)).toBe(false);
  });

  it('global score = % of completed topics', () => {
    expect(globalScore(blank, ids, counts)).toBe(0);
    expect(globalScore(stateWith('a', 2), ids, counts)).toBe(33);
  });

  it('desbloqueio parcial: 3 tentativas + 80% + vistos = concluído (marcado parcial)', () => {
    expect(PARTIAL_SCORE).toBe(80);
    expect(PARTIAL_ATTEMPTS).toBe(3);
    const seen: Record<string, true> = { 'a#0': true, 'a#1': true };
    const two = { quizBest: { a: 85 }, selfCheck: {}, viewed: seen };
    expect(quizTries(two, 'a')).toBe(0);
    expect(isBlockPartial(two, 'a', 2)).toBe(false);
    expect(isBlockDone(two, 'a', 2)).toBe(false);
    const three = { ...two, tries: { a: 3 } } as unknown as ProgressState;
    expect(quizTries(three, 'a')).toBe(3);
    expect(isBlockPartial(three, 'a', 2)).toBe(true);
    expect(isBlockFull(three, 'a', 2)).toBe(false);
    expect(isBlockDone(three, 'a', 2)).toBe(true);
    // 100% nunca é parcial
    expect(isBlockPartial(stateWith('a', 2), 'a', 2)).toBe(false);
    // sem vistos, sem parcial
    const noSeen = { quizBest: { a: 90 }, selfCheck: {}, viewed: {}, tries: { a: 5 } } as unknown as ProgressState;
    expect(isBlockPartial(noSeen, 'a', 2)).toBe(false);
    // abaixo de 80%, sem parcial
    const low = { quizBest: { a: 79 }, selfCheck: {}, viewed: seen, tries: { a: 9 } } as unknown as ProgressState;
    expect(isBlockPartial(low, 'a', 2)).toBe(false);
  });

  it('viewedCount counts seen items', () => {
    expect(viewedCount({ ...blank, viewed: { 'a#0': true } }, 'a', 3)).toBe(1);
  });

  it('fieldBreakdown separa pleno de parcial', () => {
    const seen = (id: string) => ({ [`${id}#0`]: true as const, [`${id}#1`]: true as const });
    const state = {
      quizBest: { a: 100, b: 80 },
      selfCheck: {},
      viewed: { ...seen('a'), ...seen('b') },
      tries: { b: 3 }
    } as unknown as ProgressState;
    const counts = { a: 2, b: 2, c: 2 };
    const bd = fieldBreakdown(state, counts, ['a', 'b', 'c']);
    expect(bd).toEqual({ full: 1, partial: 1, done: 2, total: 3 });
    // parcial conta na porta mas nunca vira full
    expect(isBlockDone(state, 'b', 2)).toBe(true);
    expect(isBlockFull(state, 'b', 2)).toBe(false);
  });

  it('resetProgress limpa progresso, celebrações e destrave de revisão', () => {
    progress.set(stateWith('a', 2));
    celebratedFields.set(['c0']);
    reviewUnlock.set(true);
    resetProgress();
    expect(get(progress)).toEqual({ quizBest: {}, selfCheck: {}, viewed: {} });
    expect(get(celebratedFields)).toEqual([]);
    expect(get(reviewUnlock)).toBe(false);
  });

  it('migra o progresso do bloco renomeado na v3 (anatomia -> da-tecla)', () => {
    const legacy = {
      quizBest: { 'anatomia-do-computador': 100 },
      selfCheck: { 'anatomia-do-computador': 'yes' as const },
      viewed: { 'anatomia-do-computador#0': true as const, 'anatomia-do-computador#1': true as const },
      tries: { 'anatomia-do-computador': 3 }
    };
    const migrated = migrateProgress(legacy);
    expect(migrated.quizBest).toEqual({ 'da-tecla-ao-pixel': 100 });
    expect(migrated.selfCheck).toEqual({ 'da-tecla-ao-pixel': 'yes' });
    expect(migrated.viewed).toEqual({ 'da-tecla-ao-pixel#0': true, 'da-tecla-ao-pixel#1': true });
    expect(triesOf(migrated)).toEqual({ 'da-tecla-ao-pixel': 3 });
    // o id novo já basta para concluir o bloco depois da migração
    expect(isBlockDone(migrated, 'da-tecla-ao-pixel', 2)).toBe(true);
    // idempotente: migrar de novo não muda nada
    expect(migrateProgress(migrated)).toEqual(migrated);
  });

  it('migração não sobrescreve o id novo nem apaga o que já é canônico', () => {
    const mixed = {
      quizBest: { 'anatomia-do-computador': 40, 'da-tecla-ao-pixel': 100 },
      selfCheck: {},
      viewed: { 'anatomia-do-computador#0': true as const, 'da-tecla-ao-pixel#0': true as const },
      tries: { 'anatomia-do-computador': 9 }
    };
    const migrated = migrateProgress(mixed);
    expect(migrated.quizBest).toEqual({ 'da-tecla-ao-pixel': 100 });
    expect(migrated.viewed).toEqual({ 'da-tecla-ao-pixel#0': true });
    expect(triesOf(migrated)).toEqual({ 'da-tecla-ao-pixel': 9 });
  });
});
