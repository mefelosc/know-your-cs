import { describe, it, expect } from 'vitest';
import { getRank } from '$lib/ranks';
import { areaScore, globalScore, isTopicDone } from '$lib/progress';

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

describe('progress math', () => {
  it('topic done needs >= 70', () => {
    expect(isTopicDone({ quizBest: { a: 70 }, selfCheck: {}, diagnosticBest: {}, diagnosticDone: false, startedFromZero: false }, 'a')).toBe(true);
    expect(isTopicDone({ quizBest: { a: 69 }, selfCheck: {}, diagnosticBest: {}, diagnosticDone: false, startedFromZero: false }, 'a')).toBe(false);
  });

  it('area score averages over all topics (missing = 0)', () => {
    const p = { quizBest: { t1: 100 }, selfCheck: {}, diagnosticBest: {}, diagnosticDone: false, startedFromZero: false };
    expect(areaScore(p, 'x', ['t1', 't2'])).toBe(50);
  });

  it('global score averages areas', () => {
    const p = { quizBest: {}, selfCheck: {}, diagnosticBest: { a: 80, b: 60 }, diagnosticDone: true, startedFromZero: false };
    expect(globalScore(p, [{ id: 'a', topicIds: ['t1'] }, { id: 'b', topicIds: ['t2'] }])).toBe(70);
  });
});
