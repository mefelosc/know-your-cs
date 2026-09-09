import { describe, it, expect } from 'vitest';
import {
  SEMESTERS,
  allSemesterIds,
  getSemester,
  topicChapter,
  semesterScore,
  isSemesterDone,
  isSemesterOpen,
  isTopicOpen,
  phaseOrder,
  phaseNeighbors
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

describe('semester layer (roadmap phases F0-F16)', () => {
  it('cada fase tem pelo menos 6 aulas (10 nas fases-base F0-F15; a fase da ponta nasce com 1 e cresce)', () => {
    SEMESTERS.forEach((s, i) => {
      const base = Number(s.id.slice(1)) >= 16 ? 6 : 10;
      const min = i === SEMESTERS.length - 1 ? 1 : base;
      expect(s.topicIds.length, s.id).toBeGreaterThanOrEqual(min);
    });
  });

  it('covers exactly the curriculum topics, no repeats', () => {
    const flat = SEMESTERS.flatMap((s) => s.topicIds);
    expect(new Set(flat).size).toBe(flat.length);
    expect(new Set(flat)).toEqual(new Set(allTopicIds()));
  });

  it('exposes stable phase ids F0-F16', () => {
    expect(allSemesterIds()).toEqual([
      'f0',
      'f1',
      'f2',
      'f3',
      'f4',
      'f5',
      'f6',
      'f7',
      'f8',
      'f9',
      'f10',
      'f11',
      'f12',
      'f13',
      'f14',
      'f15',
      'f16',
      'f17',
      'f18',
      'f19',
      'f20',
      'f21'
    ]);
    expect(getSemester('f0')?.topicIds).toContain('historia-da-computacao');
    expect(getSemester('f15')?.topicIds).toContain('etica-tecnologia');
    expect(getSemester('nope')).toBeUndefined();
  });

  it('semester score counts done topics', () => {
    expect(semesterScore(blank, counts, 'f0')).toEqual({ done: 0, total: getSemester('f0')!.topicIds.length });
    const one = doneState(['historia-da-computacao']);
    expect(semesterScore(one, counts, 'f0').done).toBe(1);
    expect(isSemesterDone(one, counts, 'f0')).toBe(false);
  });

  it('locks phases: f1 opens only with f0 at 100%', () => {
    expect(isSemesterOpen(blank, counts, 'f0')).toBe(true);
    expect(isSemesterOpen(blank, counts, 'f1')).toBe(false);
    const f0 = getSemester('f0')!;
    const full = doneState(f0.topicIds);
    expect(isSemesterDone(full, counts, 'f0')).toBe(true);
    expect(isSemesterOpen(full, counts, 'f1')).toBe(true);
    expect(isSemesterOpen(full, counts, 'f2')).toBe(false);
  });

  it('cadeado entre aulas: aula abre com 100% da anterior', () => {
    const f0 = getSemester('f0')!;
    const [first, second] = f0.topicIds;
    expect(isTopicOpen(blank, counts, first)).toBe(true);
    expect(isTopicOpen(blank, counts, second)).toBe(false);
    const one = doneState([first]);
    expect(isTopicOpen(one, counts, second)).toBe(true);
    // aula da fase trancada segue trancada mesmo com anterior feita
    expect(isTopicOpen(one, counts, getSemester('f1')!.topicIds[0])).toBe(false);
    expect(isTopicOpen(blank, counts, 'nope')).toBe(false);
  });

  it('topicChapter localiza a aula', () => {
    expect(topicChapter('bits-bytes')).toMatchObject({ semIdx: 4, topicIdx: getSemester('f4')!.topicIds.indexOf('bits-bytes') });
    expect(topicChapter('nope')).toBeNull();
  });

  it('phaseOrder cobre tudo e neighbors navegam o trilho', () => {
    const flat = phaseOrder();
    expect(new Set(flat)).toEqual(new Set(allTopicIds()));
    expect(phaseNeighbors('historia-da-computacao')).toMatchObject({
      prevId: null,
      nextId: 'babbage-ada-motores',
      index: 0,
      total: flat.length
    });
    expect([null, 'futuro-tendencias']).toContain(phaseNeighbors('etica-tecnologia').nextId);
    expect(phaseNeighbors('futuro-tendencias').nextId).toBe('design-patterns-avancado');
    expect(phaseNeighbors(flat[flat.length - 1]).nextId).toBeNull();
    expect(phaseNeighbors('nope')).toMatchObject({ prevId: null, nextId: null, index: -1 });
  });

  it('unknown semester is closed with zero score', () => {
    expect(isSemesterOpen(blank, counts, 'nope')).toBe(false);
    expect(semesterScore(blank, counts, 'nope')).toEqual({ done: 0, total: 0 });
  });
});
