import { describe, it, expect } from 'vitest';
import {
  hashSeed,
  seededShuffle,
  shuffleQuestionOptions,
  prepareAttemptQuestions,
  initialOrder,
  gradeOrdering,
  shuffledRights,
  gradeMatch,
  gradeAnswer,
  canCheckAnswer
} from '$lib/quiz';
import type { QuizQuestion } from '$lib/types';

function base(over: Partial<QuizQuestion>): QuizQuestion {
  return {
    id: 'q1',
    question: 'Q?',
    options: ['a', 'b', 'c', 'd'],
    correctIndex: 1,
    explanation: 'Porque sim. Detalhe extra aqui.',
    ...over
  };
}

describe('seeded shuffle', () => {
  it('é determinística e preserva elementos', () => {
    const a = ['x', 'y', 'z', 'w'];
    expect(seededShuffle(a, 'qid')).toEqual(seededShuffle(a, 'qid'));
    expect([...seededShuffle(a, 'qid')].sort()).toEqual([...a].sort());
    expect(hashSeed('a')).not.toBe(hashSeed('b'));
  });
});

describe('prepareAttemptQuestions (D1-A: embaralhamento em retries)', () => {
  const qs: QuizQuestion[] = Array.from({ length: 6 }, (_, i) =>
    base({
      id: `q${i + 1}`,
      question: `Pergunta ${i + 1}?`,
      options: [`opt-${i}-0`, `opt-${i}-1`, `opt-${i}-2`, `opt-${i}-3`],
      correctIndex: (i % 4) as 0 | 1 | 2 | 3
    })
  );

  it('tentativa 0 preserva ordem e opções originais', () => {
    expect(prepareAttemptQuestions(qs, 0, 'bloco')).toEqual(qs);
  });

  it('retries embaralham ordem das questões e alternativas preservando resposta correta', () => {
    const a1 = prepareAttemptQuestions(qs, 1, 'bloco');
    const a2 = prepareAttemptQuestions(qs, 2, 'bloco');
    expect(a1.map((q) => q.id)).not.toEqual(qs.map((q) => q.id));
    expect(a1.map((q) => q.id)).not.toEqual(a2.map((q) => q.id));
    for (const orig of qs) {
      const found = a1.find((q) => q.id === orig.id)!;
      expect(found.options![found.correctIndex!]).toBe(orig.options![orig.correctIndex!]);
    }
    // shuffleQuestionOptions não muta questão original
    const s = shuffleQuestionOptions(qs[0], 1, 'x');
    expect(s.options![s.correctIndex!]).toBe(qs[0].options![qs[0].correctIndex!]);
  });
});

describe('ordering', () => {
  const q = base({ kind: 'ordering', items: ['boot', 'kernel', 'init', 'shell'] });

  it('ordem inicial estável por qid (paridade pt/en)', () => {
    expect(initialOrder(q)).toEqual(initialOrder({ ...q, items: ['boot', 'kernel', 'init', 'shell'] }));
  });

  it('só a ordem exata passa', () => {
    expect(gradeOrdering(q, ['boot', 'kernel', 'init', 'shell'])).toBe(true);
    expect(gradeOrdering(q, ['kernel', 'boot', 'init', 'shell'])).toBe(false);
    expect(gradeOrdering(q, ['boot', 'kernel'])).toBe(false);
  });
});

describe('match', () => {
  const q = base({
    kind: 'match',
    pairs: [
      { id: 'p1', left: 'malloc', right: 'heap' },
      { id: 'p2', left: 'mmap', right: 'páginas' }
    ]
  });

  it('rights embaralhados estáveis; ids preservados', () => {
    const r1 = shuffledRights(q);
    const r2 = shuffledRights(q);
    expect(r1).toEqual(r2);
    expect(r1.map((r) => r.id).sort()).toEqual(['p1', 'p2']);
  });

  it('só o pareamento completo passa', () => {
    expect(gradeMatch(q, { p1: 'heap', p2: 'páginas' })).toBe(true);
    expect(gradeMatch(q, { p1: 'páginas', p2: 'heap' })).toBe(false);
    expect(gradeMatch(q, { p1: 'heap' })).toBe(false);
  });
});

describe('gradeAnswer', () => {
  it('multiple/editing/visual por correctIndex, com textos p/ revisão', () => {
    const r = gradeAnswer(base({}), 1);
    expect(r).toMatchObject({ kind: 'multiple', ok: true });
    expect(r.userText).toContain('B ·');
    expect(gradeAnswer(base({}), 0).ok).toBe(false);
    expect(gradeAnswer(base({}), null).userText).toBe('—');
  });

  it('ordering/match com textos de revisão', () => {
    const oq = base({ kind: 'ordering', items: ['a', 'b'] });
    expect(gradeAnswer(oq, ['a', 'b']).ok).toBe(true);
    expect(gradeAnswer(oq, ['b', 'a']).correctText).toBe('a → b');
    const mq = base({
      kind: 'match',
      pairs: [{ id: 'p1', left: 'L', right: 'R' }]
    });
    expect(gradeAnswer(mq, { p1: 'R' }).ok).toBe(true);
    expect(gradeAnswer(mq, { p1: 'X' }).ok).toBe(false);
  });
});

describe('canCheckAnswer', () => {
  it('multiple/visual/editing exigem seleção (índice 0 vale!)', () => {
    expect(canCheckAnswer('multiple', 0, [], {}, null)).toBe(false);
    expect(canCheckAnswer('multiple', 0, [], {}, 0)).toBe(true);
    expect(canCheckAnswer('visual', 0, [], {}, 3)).toBe(true);
    expect(canCheckAnswer('editing', 0, [], {}, null)).toBe(false);
  });

  it('ordering libera com ordem inicial não-vazia', () => {
    expect(canCheckAnswer('ordering', 4, [], {}, null)).toBe(true);
    expect(canCheckAnswer('ordering', 0, [], {}, null)).toBe(false);
  });

  it('match exige todos os pares preenchidos', () => {
    expect(canCheckAnswer('match', 0, ['a', 'b'], { a: 'x' }, null)).toBe(false);
    expect(canCheckAnswer('match', 0, ['a', 'b'], { a: 'x', b: '' }, null)).toBe(false);
    expect(canCheckAnswer('match', 0, ['a', 'b'], { a: 'x', b: 'y' }, null)).toBe(true);
  });
});
