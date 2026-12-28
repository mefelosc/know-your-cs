import { describe, it, expect } from 'vitest';
import { get } from 'svelte/store';
import {
  PASS_SCORE,
  isBlockDone,
  isBlockFull,
  globalScore,
  viewedCount,
  fieldBreakdown,
  resetProgress,
  progress
} from '$lib/progress';
import { migrateProgress } from '$lib/progress';
import { celebratedFields } from '$lib/celebration';
import { marginaliaProgress } from '$lib/marginalia';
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

  it('block done needs 100% quiz (external resources are curated optional deep dive)', () => {
    expect(isBlockDone(blank, 'a', 2)).toBe(false);
    // 100% no quiz já conclui o bloco mesmo sem marcar links externos (D2-A)
    expect(isBlockDone({ ...blank, quizBest: { a: 100 } }, 'a', 2)).toBe(true);
    expect(isBlockDone({ ...blank, quizBest: { a: 100 }, viewed: { 'a#0': true } }, 'a', 2)).toBe(true);
    expect(isBlockDone(stateWith('a', 2), 'a', 2)).toBe(true);
    // 99% mesmo com tudo visto não conclui
    const almost = stateWith('a', 2);
    almost.quizBest = { a: 99 };
    expect(isBlockDone(almost, 'a', 2)).toBe(false);
  });

  it('global score = % of completed topics', () => {
    expect(globalScore(blank, ids, counts)).toBe(0);
    expect(globalScore(stateWith('a', 2), ids, counts)).toBe(33);
  });

  it('sem 100% não há conclusão: 80% mesmo com vários tries fica de fora', () => {
    const seen: Record<string, true> = { 'a#0': true, 'a#1': true };
    const eighty = { quizBest: { a: 80 }, selfCheck: {}, viewed: seen } as unknown as ProgressState;
    expect(isBlockDone(eighty, 'a', 2)).toBe(false);
    expect(isBlockFull(eighty, 'a', 2)).toBe(false);
    // tries legados no storage não destravam nada
    const legacy = { ...eighty, tries: { a: 9 } } as unknown as ProgressState;
    expect(isBlockDone(legacy, 'a', 2)).toBe(false);
    // 100% conclui com ou sem recursos marcados
    expect(isBlockDone({ ...blank, quizBest: { a: 100 } }, 'a', 2)).toBe(true);
    expect(isBlockDone(stateWith('a', 2), 'a', 2)).toBe(true);
  });

  it('viewedCount counts seen items', () => {
    expect(viewedCount({ ...blank, viewed: { 'a#0': true } }, 'a', 3)).toBe(1);
  });

  it('fieldBreakdown conta só blocos plenos (100% + vistos)', () => {
    const seen = (id: string) => ({ [`${id}#0`]: true as const, [`${id}#1`]: true as const });
    const state = {
      quizBest: { a: 100, b: 80 },
      selfCheck: {},
      viewed: { ...seen('a'), ...seen('b') }
    } as unknown as ProgressState;
    const counts = { a: 2, b: 2, c: 2 };
    const bd = fieldBreakdown(state, counts, ['a', 'b', 'c']);
    expect(bd).toEqual({ full: 1, done: 1, total: 3 });
    expect(isBlockDone(state, 'b', 2)).toBe(false);
    expect(isBlockFull(state, 'b', 2)).toBe(false);
  });

  it('resetProgress limpa progresso, celebrações e margem viva', () => {
    progress.set(stateWith('a', 2));
    celebratedFields.set(['c0']);
    marginaliaProgress.set({ 'so-processos': { proofDone: true, expDone: true } });
    resetProgress();
    expect(get(progress)).toEqual({ quizBest: {}, selfCheck: {}, viewed: {} });
    expect(get(celebratedFields)).toEqual([]);
    expect(get(marginaliaProgress)).toEqual({});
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
    // `tries` legado é descartado na migração (conclusão é só 100%)
    expect('tries' in migrated).toBe(false);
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
  });
});
