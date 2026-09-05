import { describe, it, expect } from 'vitest';
import {
  PASS_SCORE,
  isTopicDone,
  globalScore,
  viewedCount
} from '$lib/progress';
import type { ProgressState } from '$lib/types';

const blank: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };

function stateWith(topicId: string, resCount: number): ProgressState {
  const viewed: Record<string, true> = {};
  for (let i = 0; i < resCount; i++) viewed[`${topicId}#${i}`] = true;
  return { quizBest: { [topicId]: 100 }, selfCheck: {}, viewed };
}

describe('topic completion (no locks: order is suggestion)', () => {
  const ids = ['a', 'b', 'c'];
  const counts = { a: 2, b: 2, c: 2 };

  it('pass score is 100', () => {
    expect(PASS_SCORE).toBe(100);
  });

  it('topic done needs 100% quiz + all content seen', () => {
    expect(isTopicDone(blank, 'a', 2)).toBe(false);
    // 100% mas sem vistos
    expect(isTopicDone({ ...blank, quizBest: { a: 100 } }, 'a', 2)).toBe(false);
    // 100% + vistos parciais
    expect(isTopicDone({ ...blank, quizBest: { a: 100 }, viewed: { 'a#0': true } }, 'a', 2)).toBe(false);
    // 99% + tudo visto
    expect(isTopicDone(stateWith('a', 2), 'a', 2)).toBe(true);
    const almost = stateWith('a', 2);
    almost.quizBest = { a: 99 };
    expect(isTopicDone(almost, 'a', 2)).toBe(false);
  });

  it('global score = % of completed topics', () => {
    expect(globalScore(blank, ids, counts)).toBe(0);
    expect(globalScore(stateWith('a', 2), ids, counts)).toBe(33);
  });

  it('viewedCount counts seen items', () => {
    expect(viewedCount({ ...blank, viewed: { 'a#0': true } }, 'a', 3)).toBe(1);
  });
});
