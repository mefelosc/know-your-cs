import { describe, it, expect } from 'vitest';
import {
  SEMESTERS,
  allSemesterIds,
  getSemester,
  topicChapter,
  semesterScore,
  isSemesterDone,
  isSemesterOpen,
  isTopicOpen
} from '$lib/semesters';
import { allTopicIds, resourceCounts } from '$lib/curriculum';
import type { ProgressState } from '$lib/types';

const blank: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };
const counts = resourceCounts('pt');

function doneState(ids: string[]): ProgressState {
  const viewed: Record<string, true> = {};
  const quizBest: Record<string, number> = {};
  for (const id of ids) {
    quizBest[id] = 100;
    const n = counts[id] ?? 0;
    for (let i = 0; i < n; i++) viewed[`${id}#${i}`] = true;
  }
  return { quizBest, selfCheck: {}, viewed };
}

describe('semester layer (roadmap chapters)', () => {
  it('covers exactly the 47 curriculum topics, no repeats', () => {
    const flat = SEMESTERS.flatMap((s) => s.topicIds);
    expect(new Set(flat).size).toBe(flat.length);
    expect(new Set(flat)).toEqual(new Set(allTopicIds()));
  });

  it('exposes stable ids', () => {
    expect(allSemesterIds()).toEqual(['s1', 's2', 's3', 's4', 's5', 's6', 'eletivas']);
    expect(getSemester('s1')?.topicIds).toContain('historia-da-computacao');
    expect(getSemester('nope')).toBeUndefined();
  });

  it('semester score counts done topics', () => {
    expect(semesterScore(blank, counts, 's1')).toEqual({ done: 0, total: 6 });
    const one = doneState(['historia-da-computacao']);
    expect(semesterScore(one, counts, 's1').done).toBe(1);
    expect(isSemesterDone(one, counts, 's1')).toBe(false);
  });

  it('locks chapters: s2 opens only with s1 at 100%', () => {
    expect(isSemesterOpen(blank, counts, 's1')).toBe(true);
    expect(isSemesterOpen(blank, counts, 's2')).toBe(false);
    const s1 = getSemester('s1')!;
    const full = doneState(s1.topicIds);
    expect(isSemesterDone(full, counts, 's1')).toBe(true);
    expect(isSemesterOpen(full, counts, 's2')).toBe(true);
    expect(isSemesterOpen(full, counts, 's3')).toBe(false);
  });

  it('cadeado entre aulas: aula abre com 100% da anterior', () => {
    const s1 = getSemester('s1')!;
    const [first, second] = s1.topicIds;
    expect(isTopicOpen(blank, counts, first)).toBe(true);
    expect(isTopicOpen(blank, counts, second)).toBe(false);
    const one = doneState([first]);
    expect(isTopicOpen(one, counts, second)).toBe(true);
    // aula do capítulo trancado segue trancada mesmo com anterior feita
    expect(isTopicOpen(one, counts, getSemester('s2')!.topicIds[0])).toBe(false);
    expect(isTopicOpen(blank, counts, 'nope')).toBe(false);
  });

  it('topicChapter localiza a aula', () => {
    expect(topicChapter('bits-bytes')).toMatchObject({ semIdx: 0, topicIdx: 2 });
    expect(topicChapter('nope')).toBeNull();
  });

  it('unknown semester is closed with zero score', () => {
    expect(isSemesterOpen(blank, counts, 'nope')).toBe(false);
    expect(semesterScore(blank, counts, 'nope')).toEqual({ done: 0, total: 0 });
  });
});
