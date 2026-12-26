import { describe, it, expect } from 'vitest';
import { GOAL_TRACKS, computeGoalTracks } from './goalTracks';
import { fieldOrder } from './fields';
import type { ProgressState } from './types';

const empty: ProgressState = { viewed: {}, quizBest: {}, selfCheck: {} };

describe('goalTracks', () => {
  it('todo bloco listado nas trilhas por objetivo existe em FIELDS e não se repete na mesma trilha', () => {
    const valid = new Set(fieldOrder());
    for (const track of GOAL_TRACKS) {
      expect(track.blockIds.length).toBeGreaterThanOrEqual(10);
      expect(new Set(track.blockIds).size).toBe(track.blockIds.length);
      for (const id of track.blockIds) {
        expect(valid.has(id), `${track.id}: bloco inexistente ${id}`).toBe(true);
      }
    }
  });

  it('respeita o cadeado sequencial ao escolher nextOpenId (c1 sob demanda abre antes da trilha principal)', () => {
    const res = computeGoalTracks(empty, {});
    const interview = res.find((r) => r.track.id === 'entrevista')!;
    const backend = res.find((r) => r.track.id === 'backend')!;
    expect(interview.done).toBe(0);
    // big-o pertence a c1 (sob demanda), portanto já está aberto mesmo com progresso vazio
    expect(interview.nextOpenId).toBe('big-o');
    // backend começa em so-processos (travado no progresso vazio)
    expect(backend.nextOpenId).toBeNull();
    expect(backend.nextPendingId).toBe('so-processos');
  });

  it('calcula porcentagem de conclusão corretamente', () => {
    const p: ProgressState = {
      viewed: {},
      quizBest: { 'big-o': 100, 'estruturas-lineares': 100 },
      selfCheck: {}
    };
    const res = computeGoalTracks(p, {});
    const interview = res.find((r) => r.track.id === 'entrevista')!;
    expect(interview.done).toBe(2);
    expect(interview.pct).toBe(Math.round((2 / interview.total) * 100));
  });
});
