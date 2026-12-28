import { describe, it, expect } from 'vitest';
import {
  emptyReview,
  migrateReview,
  scheduleDone,
  recordMissedQuestions,
  applyImplicitReview,
  gradeReview,
  previewNextIntervals,
  dueBlocks,
  pickReviewQuestions,
  pickPrereqQuestions,
  MAX_INTERVAL_DAYS,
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
  it('concluir agenda +3d (legado) ou adaptativo (+5d de 1ª, +2d após erro); ok dobra com teto e gradua; erro volta a 3', () => {
    let r = emptyReview();
    r = scheduleDone(r, 'a', D);
    expect(r.a).toEqual({ due: '2026-09-08', intervalDays: 3 });
    r = gradeReview(r, 'a', true, '2026-09-08');
    expect(r.a).toEqual({ due: '2026-09-14', intervalDays: 6, streak: 1 });
    r = gradeReview(r, 'a', true, '2026-09-14');
    expect(r.a.intervalDays).toBe(12);
    r = gradeReview(r, 'a', false, '2026-09-14');
    expect(r.a).toEqual({ due: '2026-09-17', intervalDays: 3, streak: 0 });

    const fast = scheduleDone(emptyReview(), 'b', D, { firstTry: true });
    expect(fast.b.intervalDays).toBe(5);
    const slow = scheduleDone(emptyReview(), 'c', D, { firstTry: false, missedQids: ['c-q2'] });
    expect(slow.c.intervalDays).toBe(2);
    expect(slow.c.missedQids).toEqual(['c-q2']);
  });

  it('FIRe (applyImplicitReview) empurra vencimento dos pré-reqs e graduação tira consolidados da fila', () => {
    let r = scheduleDone(emptyReview(), 'bits-bytes', '2026-09-01');
    expect(r['bits-bytes'].due).toBe('2026-09-04');
    // Concluiu bloco dependente no dia 04: pré-req ganha crédito implícito (+2d mínimo)
    r = applyImplicitReview(r, ['bits-bytes'], '2026-09-04');
    expect(r['bits-bytes'].due).toBe('2026-09-06');
    expect(dueBlocks(r, '2026-09-04')).toEqual([]);

    // 4 revisões limpas com intervalo >= 60d graduam o bloco
    let g: ReviewState = { x: { due: '2026-09-01', intervalDays: 30, streak: 3 } };
    g = gradeReview(g, 'x', true, '2026-09-01');
    expect(g.x.intervalDays).toBe(60);
    expect(g.x.graduated).toBe(true);
    expect(dueBlocks(g, '2030-01-01')).toEqual([]);
    // Teto de 120 dias respeitado
    const capped = gradeReview({ y: { due: D, intervalDays: 90, streak: 1 } }, 'y', true, D);
    expect(capped.y.intervalDays).toBe(MAX_INTERVAL_DAYS);
  });

  it('grade sem agenda prévia parte do zero', () => {
    const r = gradeReview(emptyReview(), 'z', true, D);
    expect(r.z).toEqual({ due: '2026-09-11', intervalDays: 6, streak: 1 });
  });

  it('previewNextIntervals antecipa dobro no acerto e 3d no erro sem mutar estado', () => {
    const r: ReviewState = { a: { due: D, intervalDays: 6 } };
    expect(previewNextIntervals(r, 'a')).toEqual({ okDays: 12, failDays: 3, willGraduate: false });
    expect(previewNextIntervals(r, 'novo')).toEqual({ okDays: 6, failDays: 3, willGraduate: false });
    expect(r.a.intervalDays).toBe(6);
  });

  it('pickReviewQuestions prioriza missedQids e aceita lote configurável (max)', () => {
    const quizzes = {
      a: [q('a1'), q('a2'), q('a3')],
      b: [q('b1')],
      c: [q('c1')],
      d: [q('d1')],
      e: [q('e1')]
    };
    let r = recordMissedQuestions(emptyReview(), 'a', ['a3']);
    r = scheduleDone(r, 'a', '2026-09-01');
    const picks = pickReviewQuestions(quizzes, ['a', 'b', 'c', 'd', 'e'], D, { max: 5, reviewState: r });
    expect(picks.length).toBe(5);
    const pickA = picks.find((p) => p.blockId === 'a');
    expect(pickA?.question.id).toBe('a3');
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

describe('gradeReview com chute/dúvida (anti-chute)', () => {
  it('acertou no chute agenda +2d sem dobrar intervalo nem subir streak', () => {
    const base = { a: { due: D, intervalDays: 10, streak: 2, missedQids: ['a1'] } };
    const next = gradeReview(base, 'a', true, D, { guessed: true, questionId: 'a1' });
    expect(next.a.due).toBe('2026-09-07');
    expect(next.a.intervalDays).toBe(3);
    expect(next.a.streak).toBe(2);
    expect(next.a.graduated).toBeUndefined();
    // No chute não limpa missedQids
    expect(next.a.missedQids).toEqual(['a1']);
  });

  it('limpa questionId de missedQids no acerto firme e adiciona (sem duplicar) no erro', () => {
    const base: ReviewState = { a: { due: D, intervalDays: 6, streak: 1, missedQids: ['q1', 'q2'] } };
    const cleared = gradeReview(base, 'a', true, D, { questionId: 'q1' });
    expect(cleared.a.missedQids).toEqual(['q2']);
    const emptyMissed = gradeReview(cleared, 'a', true, D, { questionId: 'q2' });
    expect(emptyMissed.a.missedQids).toBeUndefined();

    const failed1 = gradeReview(base, 'a', false, D, { questionId: 'q3' });
    expect(failed1.a.missedQids).toEqual(['q1', 'q2', 'q3']);
    const failedDup = gradeReview(failed1, 'a', false, D, { questionId: 'q3' });
    expect(failedDup.a.missedQids).toEqual(['q1', 'q2', 'q3']);
  });

  it('scheduleDone preserva agenda existente quando bloco já tem streak > 0 ou graduated', () => {
    const withStreak: ReviewState = { a: { due: '2026-09-20', intervalDays: 12, streak: 2 } };
    const afterRetake = scheduleDone(withStreak, 'a', D, { firstTry: false });
    expect(afterRetake.a).toEqual({ due: '2026-09-20', intervalDays: 12, streak: 2 });

    const grad: ReviewState = { b: { due: '2026-11-01', intervalDays: 60, streak: 4, graduated: true } };
    const afterGrad = scheduleDone(grad, 'b', D, { firstTry: false });
    expect(afterGrad.b).toEqual(grad.b);
  });
});
