import { describe, expect, it } from 'vitest';
import type { QuizQuestion } from './types';
import { buildExam, type ExamSource } from './exam';

function q(id: string): QuizQuestion {
  return { id, question: `P ${id}`, options: ['a', 'b', 'c', 'd'], correctIndex: 0, explanation: 'e' };
}

const sources: ExamSource[] = [
  { blockId: 'b1', questions: [q('a1'), q('a2'), q('a3')] },
  { blockId: 'b2', questions: [q('b1'), q('b2'), q('b3'), q('b4'), q('b5')] }
];

describe('buildExam', () => {
  it('é determinístico pela seed: mesma seed, mesma prova', () => {
    expect(buildExam(sources, 's1', 5).map((x) => x.id)).toEqual(
      buildExam(sources, 's1', 5).map((x) => x.id)
    );
  });

  it('respeita o tamanho pedido e nunca passa do pool', () => {
    expect(buildExam(sources, 's1', 3)).toHaveLength(3);
    expect(buildExam(sources, 's1', 99)).toHaveLength(8);
    expect(buildExam(sources, 's1', 0)).toHaveLength(0);
  });

  it('não repete questão ao misturar fontes', () => {
    const dup: ExamSource[] = [
      { blockId: 'b1', questions: [q('x'), q('y')] },
      { blockId: 'b2', questions: [q('x'), q('z')] }
    ];
    const exam = buildExam(dup, 's1', 10);
    expect(exam.map((x) => x.id).sort()).toEqual(['x', 'y', 'z']);
  });

  it('varia com a seed', () => {
    const seen = new Set(
      Array.from({ length: 8 }, (_, i) => buildExam(sources, `seed-${i}`, 4).map((x) => x.id).join(','))
    );
    expect(seen.size).toBeGreaterThan(1);
  });

  it('fontes vazias devolvem prova vazia', () => {
    expect(buildExam([], 's1')).toEqual([]);
    expect(buildExam([{ blockId: 'b1', questions: [] }], 's1')).toEqual([]);
  });
});
