import { describe, it, expect } from 'vitest';
import { FIELDS } from './fields';
import { TRILHAS, fieldTrilhas, fieldTrilhasProgress, trilhaOf, trilhaScore } from './trilhas';
import type { ProgressState } from './types';

const EMPTY: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };

describe('trilhas', () => {
  it('todo campo tem trilhas que cobrem os blocos em ordem, sem buraco nem sobreposição', () => {
    for (const field of FIELDS) {
      const ranges = TRILHAS[field.id];
      expect(ranges, `campo ${field.id} sem trilhas`).toBeTruthy();
      expect(ranges.length).toBeGreaterThan(0);
      let cursor = 0;
      for (const r of ranges) {
        expect(r.from, `${field.id}/${r.id}: from deve continuar de ${cursor}`).toBe(cursor);
        expect(r.to, `${field.id}/${r.id}: to > from`).toBeGreaterThan(r.from);
        expect(r.pt.name.trim().length, `${field.id}/${r.id}: nome pt`).toBeGreaterThan(0);
        expect(r.en.name.trim().length, `${field.id}/${r.id}: nome en`).toBeGreaterThan(0);
        expect(r.pt.tagline.trim().length, `${field.id}/${r.id}: tagline pt`).toBeGreaterThan(0);
        expect(r.en.tagline.trim().length, `${field.id}/${r.id}: tagline en`).toBeGreaterThan(0);
        cursor = r.to;
      }
      expect(cursor, `${field.id}: trilhas não cobrem o campo inteiro`).toBe(field.blockIds.length);
    }
  });

  it('ids de trilha são únicos dentro do campo', () => {
    for (const [fieldId, ranges] of Object.entries(TRILHAS)) {
      const ids = ranges.map((r) => r.id);
      expect(new Set(ids).size, `${fieldId}: ids repetidos`).toBe(ids.length);
    }
  });

  it('a sequência das trilhas é exatamente a ordem plana do campo', () => {
    for (const field of FIELDS) {
      const flat = fieldTrilhas(field.id).flatMap((t) => t.blockIds);
      expect(flat, `${field.id}: trilhas fora da ordem do campo`).toEqual(field.blockIds);
    }
  });

  it('trilhaOf localiza todo bloco, com campo e posição corretos', () => {
    for (const field of FIELDS) {
      for (const blockId of field.blockIds) {
        const hit = trilhaOf(blockId);
        expect(hit, `bloco ${blockId} não está em nenhuma trilha`).toBeTruthy();
        expect(hit!.field.id).toBe(field.id);
        expect(hit!.trilha.fieldId).toBe(field.id);
        expect(hit!.trilha.blockIds[hit!.index]).toBe(blockId);
        expect(hit!.total).toBe(hit!.trilha.blockIds.length);
      }
    }
  });

  it('campo e trilha desconhecidos devolvem vazio, não explodem', () => {
    expect(fieldTrilhas('c99')).toEqual([]);
    expect(trilhaOf('bloco-inexistente')).toBeNull();
    const fake = { id: 'x', from: 0, to: 0, blockIds: [], pt: { name: '', tagline: '' }, en: { name: '', tagline: '' }, fieldId: 'aprender-a-aprender' };
    expect(trilhaScore(EMPTY, {}, fake)).toEqual({ done: 0, total: 0 });
  });

  it('progresso da trilha acompanha o progresso do bloco', () => {
    const field = FIELDS.find((f) => f.id === 'aprender-a-aprender')!;
    const trilhas = fieldTrilhas('aprender-a-aprender');
    const progress = fieldTrilhasProgress(EMPTY, {}, 'aprender-a-aprender');
    expect(progress.length).toBe(trilhas.length);
    for (const p of progress) {
      expect(p.done).toBe(0);
      expect(p.total).toBe(p.trilha.blockIds.length);
    }
    // a soma das trilhas é o campo inteiro
    const total = progress.reduce((acc, p) => acc + p.total, 0);
    expect(total).toBe(field.blockIds.length);
  });
});
