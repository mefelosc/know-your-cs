import { describe, it, expect } from 'vitest';
import { getRank } from '$lib/ranks';
import {
  PASS_SCORE,
  isTopicDone,
  isTopicUnlocked,
  globalScore,
  nextTopicId,
  viewedCount
} from '$lib/progress';
import type { ProgressState } from '$lib/types';

const blank: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };

function stateWith(topicId: string, resCount: number): ProgressState {
  const viewed: Record<string, true> = {};
  for (let i = 0; i < resCount; i++) viewed[`${topicId}#${i}`] = true;
  return { quizBest: { [topicId]: 100 }, selfCheck: {}, viewed };
}

describe('ranks', () => {
  it('maps thresholds to Calouro..Turing', () => {
    expect(getRank(0).id).toBe('calouro');
    expect(getRank(20).id).toBe('calouro');
    expect(getRank(21).id).toBe('graduando');
    expect(getRank(50).id).toBe('bacharel');
    expect(getRank(70).id).toBe('especialista');
    expect(getRank(90).id).toBe('mestre');
    expect(getRank(95).id).toBe('turing');
    expect(getRank(100).id).toBe('turing');
  });
});

describe('linear progression', () => {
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

  it('unlock is sequential', () => {
    expect(isTopicUnlocked(blank, ids, counts, 'a')).toBe(true);
    expect(isTopicUnlocked(blank, ids, counts, 'b')).toBe(false);
    const doneA = stateWith('a', 2);
    expect(isTopicUnlocked(doneA, ids, counts, 'b')).toBe(true);
    expect(isTopicUnlocked(doneA, ids, counts, 'c')).toBe(false);
  });

  it('global score = % of completed topics', () => {
    expect(globalScore(blank, ids, counts)).toBe(0);
    expect(globalScore(stateWith('a', 2), ids, counts)).toBe(33);
  });

  it('next topic is first unlocked incomplete', () => {
    expect(nextTopicId(blank, ids, counts)).toBe('a');
    expect(nextTopicId(stateWith('a', 2), ids, counts)).toBe('b');
    const all = { ...stateWith('a', 2), ...stateWith('b', 2), ...stateWith('c', 2) };
    const merged: ProgressState = {
      quizBest: { a: 100, b: 100, c: 100 },
      selfCheck: {},
      viewed: { ...stateWith('a', 2).viewed, ...stateWith('b', 2).viewed, ...stateWith('c', 2).viewed }
    };
    expect(nextTopicId(merged, ids, counts)).toBeNull();
    expect(all).toBeTruthy();
  });

  it('viewedCount counts seen items', () => {
    expect(viewedCount({ ...blank, viewed: { 'a#0': true } }, 'a', 3)).toBe(1);
  });
});
