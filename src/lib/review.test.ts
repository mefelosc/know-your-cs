import { describe, it, expect } from 'vitest';
import {
  emptyReview,
  migrateReview,
  scheduleDone,
  gradeReview,
  previewNextIntervals,
  dueBlocks,
  pickReviewQuestions,
  pickPrereqQuestions,
  type ReviewState
} from '$lib/review';
import type { QuizQuestion } from '$lib/types';

const D = '2026-09-05';

function q(id: string): QuizQuestion {
  return {
    id,
    question: id,
    options: ['a', 'b', 'c', 'd'],
    correctIndex: 0,
    explanation: 'explicação longa o bastante'
  };
}

describe('review schedule', () => {
  it('concluir agenda +3d; ok dobra; erro volta a 3', () => {
    let r = emptyReview();
    r = scheduleDone(r, 'a', D);
    expect(r.a).toEqual({ due: '2026-09-08', intervalDays: 3 });
    r = gradeReview(r, 'a', true, '2026-09-08');
    expect(r.a).toEqual({ due: '2026-09-14', intervalDays: 6 });
    r = gradeReview(r, 'a', true, '2026-09-14');
    expect(r.a.intervalDays).toBe(12);
    r = gradeReview(r, 'a', false, '2026-09-14');
    expect(r.a).toEqual({ due: '2026-09-17', intervalDays: 3 });
  });

  it('grade sem agenda prévia parte do zero', () => {
    const r = gradeReview(emptyReview(), 'z', true, D);
    expect(r.z).toEqual({ due: '2026-09-11', intervalDays: 6 });
  });

  it('previewNextIntervals antecipa dobro no acerto e 3d no erro sem mutar estado', () => {
    const r: ReviewState = { a: { due: D, intervalDays: 6 } };
    expect(previewNextIntervals(r, 'a')).toEqual({ okDays: 12, failDays: 3 });
    expect(previewNextIntervals(r, 'novo')).toEqual({ okDays: 6, failDays: 3 });
    expect(r.a.intervalDays).toBe(6);
  });

  it('dueBlocks filtra e ordena por vencimento', () => {
    const r: ReviewState = {
      a: { due: '2026-09-01', intervalDays: 3 },
      b: { due: '2026-09-10', intervalDays: 3 },
      c: { due: '2026-09-05', intervalDays: 6 }
    };
    expect(dueBlocks(r, D)).toEqual(['a', 'c']);
  });

  it('migrate tolera lixo', () => {
    expect(migrateReview(null)).toEqual({});
    expect(migrateReview({ a: { due: 'x' }, b: { due: '2026-09-01', intervalDays: 2 } })).toEqual({
      b: { due: '2026-09-01', intervalDays: 2 }
    });
  });
});

describe('pickReviewQuestions', () => {
  const quizzes = { a: [q('a1'), q('a2')], b: [q('b1')], c: [q('c1')], d: [q('d1')] };

  it('até 3, blocos distintos, determinístico por dia', () => {
    const p1 = pickReviewQuestions(quizzes, ['a', 'b', 'c', 'd'], D);
    const p2 = pickReviewQuestions(quizzes, ['a', 'b', 'c', 'd'], D);
    expect(p1).toEqual(p2);
    expect(p1.length).toBe(3);
    expect(new Set(p1.map((p) => p.blockId)).size).toBe(3);
    const other = pickReviewQuestions(quizzes, ['a', 'b', 'c', 'd'], '2026-09-06');
    expect(JSON.stringify(other) === JSON.stringify(p1)).toBe(false);
  });

  it('pula bloco sem questões; vazio dá vazio', () => {
    expect(pickReviewQuestions({ a: [] }, ['a'], D)).toEqual([]);
    expect(pickReviewQuestions(quizzes, [], D)).toEqual([]);
  });
});

describe('pickPrereqQuestions (§8)', () => {
  const quizzes = { a: [q('a1'), q('a2')], b: [q('b1')], c: [q('c1')] };
  it('1 por pré-req, na ordem dos requires, determinístico', () => {
    const p1 = pickPrereqQuestions(quizzes, ['a', 'b', 'c', 'd'], D);
    expect(p1.map((p) => p.blockId)).toEqual(['a', 'b', 'c']);
    expect(pickPrereqQuestions(quizzes, ['a', 'b', 'c', 'd'], D)).toEqual(p1);
  });
  it('pula pré-req sem questões; respeita max e dedup', () => {
    expect(pickPrereqQuestions({ a: [] }, ['a'], D)).toEqual([]);
    expect(pickPrereqQuestions(quizzes, ['a', 'a', 'b'], D, 1).map((p) => p.blockId)).toEqual(['a']);
  });
});
