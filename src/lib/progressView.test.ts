import { describe, expect, it } from 'vitest';
import { buildProgressSnapshot } from './progressView';
import { resourceCounts } from './curriculum';
import { emptyGamification, markBlockDone } from './gamification';
import { emptyReview, scheduleDone } from './review';
import { emptyProjectProgressState } from './projectProgress';
import { FIELDS } from './fields';
import type { ProgressState } from './types';

const counts = resourceCounts('pt');

function emptyProgress(): ProgressState {
  return { quizBest: {}, selfCheck: {}, viewed: {} };
}

function completeBlock(p: ProgressState, id: string) {
  p.quizBest[id] = 100;
  const n = counts[id] ?? 0;
  for (let i = 0; i < n; i++) p.viewed[`${id}#${i}`] = true;
}

describe('buildProgressSnapshot (Meu progresso)', () => {
  it('devolve 0 blocos e todas as 7 Partes + 8 Camadas com progresso vazio', () => {
    const snap = buildProgressSnapshot(
      emptyProgress(),
      emptyGamification(),
      emptyReview(),
      emptyProjectProgressState(),
      'pt',
      '2026-12-26'
    );
    expect(snap.doneCount).toBe(0);
    expect(snap.totalCount).toBe(388);
    expect(snap.parts.length).toBe(7);
    expect(snap.layers.length).toBe(8);
    expect(snap.nextId).toBe('por-que-computar');
    expect(snap.inProgressGaps).toEqual([]);
    expect(snap.dueReviewIds).toEqual([]);
  });

  it('detecta blocos começados sem fechar, revisões vencidas, matemática pendente e projetos pendentes', () => {
    const p = emptyProgress();
    let g = emptyGamification();
    let r = emptyReview();

    // Fecha o Campo 0 inteiro → gera lacuna de projetos do Campo 0 + histórico recente
    const campo0 = FIELDS.find((f) => f.id === 'aprender-a-aprender')!;
    for (const bid of campo0.blockIds) {
      completeBlock(p, bid);
      g = markBlockDone(g, bid, 'pt', '2026-12-20');
      r = scheduleDone(r, bid, '2026-12-20'); // due 2026-12-23 <= 2026-12-26
    }

    // Conclui compressao-intro (chama prob-estatistica via mathJustInTime)
    completeBlock(p, 'compressao-intro');
    // Começa o-que-e-computacao (quiz 80%, 1 material visto → lacuna de bloco em andamento)
    p.quizBest['o-que-e-computacao'] = 80;
    p.viewed['o-que-e-computacao#0'] = true;

    const snap = buildProgressSnapshot(p, g, r, emptyProjectProgressState(), 'pt', '2026-12-26');
    expect(snap.doneCount).toBe(campo0.blockIds.length + 1);
    expect(snap.doneFieldsCount).toBe(1);
    expect(snap.masteredFields.map((m) => m.field.id)).toEqual(['aprender-a-aprender']);
    expect(snap.dueReviewIds.length).toBe(campo0.blockIds.length);
    expect(snap.inProgressGaps.map((x) => x.blockId)).toEqual(['o-que-e-computacao']);
    expect(snap.mathGaps.map((x) => x.mathId)).toContain('prob-estatistica');
    expect(snap.projectGaps.map((x) => x.fieldId)).toEqual(['aprender-a-aprender']);
    expect(snap.recentDone.length).toBeGreaterThan(0);
    expect(snap.totalGapCount).toBeGreaterThan(0);
  });

  it('remove lacuna de matemática quando o bloco de c1 é concluído', () => {
    const p = emptyProgress();
    completeBlock(p, 'compressao-intro');
    completeBlock(p, 'prob-estatistica');
    const snap = buildProgressSnapshot(
      p,
      emptyGamification(),
      emptyReview(),
      emptyProjectProgressState(),
      'pt',
      '2026-12-26'
    );
    expect(snap.mathGaps.map((x) => x.mathId)).not.toContain('prob-estatistica');
  });
});
