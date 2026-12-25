import { describe, expect, it } from 'vitest';
import type { QuizQuestion } from './types';
import {
  DAILY_MAX_TRIES,
  answerDaily,
  freshDailyState,
  parseDailyState,
  pickDailyBlock,
  pickDailyQuestion
} from './daily';

function q(id: string, kind?: QuizQuestion['kind']): QuizQuestion {
  return {
    id,
    question: `Pergunta ${id}`,
    kind,
    options: ['a', 'b', 'c', 'd'],
    correctIndex: 1,
    explanation: `Explicação ${id}`
  };
}

const pool = [q('q1'), q('q2'), q('q3'), q('q4')];

describe('pickDailyBlock', () => {
  it('é determinístico: mesma data, mesmo bloco', () => {
    const ids = ['b1', 'b2', 'b3', 'b4', 'b5'];
    expect(pickDailyBlock(ids, '2026-12-24')).toBe(pickDailyBlock(ids, '2026-12-24'));
  });

  it('varia ao longo dos dias', () => {
    const ids = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'];
    const seen = new Set(
      Array.from({ length: 14 }, (_, i) => pickDailyBlock(ids, `2026-12-${String(i + 1).padStart(2, '0')}`))
    );
    expect(seen.size).toBeGreaterThan(1);
  });

  it('pool vazio devolve null; pool unitário devolve o único', () => {
    expect(pickDailyBlock([], '2026-12-24')).toBeNull();
    expect(pickDailyBlock(['solo'], '2026-12-24')).toBe('solo');
  });
});

describe('pickDailyQuestion', () => {
  it('só sorteia multiple (ignora ordering/match/visual/editing)', () => {
    const mixed = [...pool, q('ord', 'ordering'), q('mat', 'match'), q('vis', 'visual')];
    for (let d = 1; d <= 10; d++) {
      const date = `2026-12-${String(d).padStart(2, '0')}`;
      const picked = pickDailyQuestion(mixed, date, 'b1');
      expect(pool.map((x) => x.id)).toContain(picked?.id);
    }
  });

  it('é determinístico por data+bloco e respeita o bloco na seed', () => {
    expect(pickDailyQuestion(pool, '2026-12-24', 'b1')?.id).toBe(
      pickDailyQuestion(pool, '2026-12-24', 'b1')?.id
    );
    const semAsOf = new Set(
      Array.from({ length: 12 }, (_, i) =>
        pickDailyQuestion(pool, `2026-12-${String(i + 1).padStart(2, '0')}`, 'b1')?.id
      )
    );
    expect(semAsOf.size).toBeGreaterThan(1);
  });

  it('sem multiple no pool devolve null', () => {
    expect(pickDailyQuestion([q('o', 'ordering')], '2026-12-24', 'b1')).toBeNull();
    expect(pickDailyQuestion([], '2026-12-24', 'b1')).toBeNull();
  });
});

describe('answerDaily', () => {
  it('acerto fecha na hora, mesmo após erros', () => {
    let s = freshDailyState('2026-12-24', 'q1');
    s = answerDaily(s, 0, 1);
    expect(s).toMatchObject({ done: false, correct: false, wrongPicks: [0] });
    s = answerDaily(s, 1, 1);
    expect(s).toMatchObject({ done: true, correct: true, wrongPicks: [0] });
  });

  it('encerra após 3 erros distintos, sem acertar', () => {
    let s = freshDailyState('2026-12-24', 'q1');
    s = answerDaily(s, 0, 1);
    s = answerDaily(s, 0, 1); // repetido não gasta tentativa
    expect(s.wrongPicks).toEqual([0]);
    s = answerDaily(s, 2, 1);
    s = answerDaily(s, 3, 1);
    expect(s).toMatchObject({ done: true, correct: false, wrongPicks: [0, 2, 3] });
    expect(s.wrongPicks).toHaveLength(DAILY_MAX_TRIES);
  });

  it('resposta após encerrado não muda o estado', () => {
    const s = answerDaily(freshDailyState('2026-12-24', 'q1'), 1, 1);
    expect(answerDaily(s, 0, 1)).toBe(s);
  });
});

describe('parseDailyState', () => {
  it('round-trip válido', () => {
    const s = { date: '2026-12-24', qid: 'q1', wrongPicks: [0, 2], done: false, correct: false };
    expect(parseDailyState(s)).toEqual(s);
  });

  it('rejeita lixo', () => {
    expect(parseDailyState(null)).toBeNull();
    expect(parseDailyState('x')).toBeNull();
    expect(parseDailyState({ date: '24/12/2026', qid: 'q1', wrongPicks: [], done: false, correct: false })).toBeNull();
    expect(parseDailyState({ date: '2026-12-24', qid: 'q1', wrongPicks: [9], done: false, correct: false })).toBeNull();
    expect(parseDailyState({ date: '2026-12-24', qid: 'q1', wrongPicks: [], done: 'sim', correct: false })).toBeNull();
  });

  it('deduplica wrongPicks', () => {
    const s = parseDailyState({ date: '2026-12-24', qid: 'q1', wrongPicks: [2, 2, 0], done: false, correct: false });
    expect(s?.wrongPicks).toEqual([2, 0]);
  });
});
