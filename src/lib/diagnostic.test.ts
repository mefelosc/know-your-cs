import { describe, expect, it } from 'vitest';
import { FIELDS } from './fields';
import {
  DIAGNOSTIC_PILLARS,
  DIAGNOSTIC_QUESTIONS,
  scoreDiagnostic
} from './diagnostic';

describe('diagnostic — mapa rápido de lacunas', () => {
  it('todas as 15 questões apontam para campos reais de FIELDS e têm 4 opções válidas PT/EN', () => {
    const validIds = new Set(FIELDS.map((f) => f.id));
    expect(DIAGNOSTIC_QUESTIONS.length).toBe(15);
    expect(DIAGNOSTIC_PILLARS.length).toBe(5);
    for (const p of DIAGNOSTIC_PILLARS) {
      for (const fid of p.fieldIds) expect(validIds.has(fid), fid).toBe(true);
    }
    const seen = new Set<string>();
    for (const q of DIAGNOSTIC_QUESTIONS) {
      expect(seen.has(q.id)).toBe(false);
      seen.add(q.id);
      expect(validIds.has(q.targetFieldId), q.targetFieldId).toBe(true);
      expect(q.options.pt.length).toBe(4);
      expect(q.options.en.length).toBe(4);
      expect([0, 1, 2, 3]).toContain(q.correctIndex);
      expect(q.explanation.pt.length).toBeGreaterThan(20);
      expect(q.explanation.en.length).toBeGreaterThan(20);
    }
  });

  it('classifica pilares como solid, partial e gap e ordena os campos mais urgentes primeiro', () => {
    const answers: Record<string, number> = {};
    for (const q of DIAGNOSTIC_QUESTIONS) {
      if (q.pillar === 'base') {
        answers[q.id] = q.correctIndex; // 3/3 -> solid
      } else if (q.pillar === 'algoritmos') {
        answers[q.id] = q.id === 'diag-alg-3' ? -1 : q.correctIndex; // 2/3 -> partial (c10)
      } else if (q.pillar === 'sistemas') {
        answers[q.id] = -1; // 0/3 -> gap (c5, c7, c12)
      } else {
        answers[q.id] = q.correctIndex;
      }
    }
    const rep = scoreDiagnostic(answers);
    expect(rep.totalCorrect).toBe(11);
    expect(rep.pillars.find((p) => p.pillar.id === 'base')?.status).toBe('solid');
    expect(rep.pillars.find((p) => p.pillar.id === 'algoritmos')?.status).toBe('partial');
    expect(rep.pillars.find((p) => p.pillar.id === 'sistemas')?.status).toBe('gap');
    // Campos do pilar 'gap' (sistemas) vêm antes de 'partial' (c10)
    expect(rep.recommendedFieldIds.slice(0, 3)).toEqual(['c5', 'c7', 'c12']);
    expect(rep.recommendedFieldIds[3]).toBe('c10');
  });

  it('gabaritar tudo retorna 0 campos recomendados', () => {
    const allRight = Object.fromEntries(DIAGNOSTIC_QUESTIONS.map((q) => [q.id, q.correctIndex]));
    const rep = scoreDiagnostic(allRight);
    expect(rep.totalCorrect).toBe(15);
    expect(rep.recommendedFieldIds).toEqual([]);
  });

  it('correctIndex está balanceado (~4/4/4/3) entre 0..3 e explicações não contêm travessão', () => {
    const counts = [0, 0, 0, 0];
    for (const q of DIAGNOSTIC_QUESTIONS) {
      counts[q.correctIndex] += 1;
      expect(q.explanation.pt).not.toContain('—');
      expect(q.explanation.en).not.toContain('—');
    }
    expect(counts).toEqual([4, 4, 4, 3]);
    const esc2 = DIAGNOSTIC_QUESTIONS.find((q) => q.id === 'diag-esc-2')!;
    expect(esc2.options.pt.join(' ')).toContain('quaisquer dois quóruns');
    expect(esc2.options.pt.join(' ')).not.toContain('qualquer dois quóruns');
  });
});
