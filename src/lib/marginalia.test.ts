import { describe, it, expect } from 'vitest';
import {
  MARGINALIA_PILOT_BLOCKS,
  emptyMarginaliaState,
  getMarginalia,
  marginaliaCompletion,
  toggleExpDone,
  toggleProofDone
} from '$lib/marginalia';

describe('Margem Viva — conteúdo dos 3 pilotos', () => {
  it('os 3 pilotos existem em pt e en, com a mesma estrutura', () => {
    expect(MARGINALIA_PILOT_BLOCKS).toEqual(['da-tecla-ao-pixel', 'ordenacao-algoritmos', 'so-processos']);
    for (const id of MARGINALIA_PILOT_BLOCKS) {
      const pt = getMarginalia(id, 'pt');
      const en = getMarginalia(id, 'en');
      expect(pt).not.toBeNull();
      expect(en).not.toBeNull();
      expect(pt!.blockId).toBe(id);
      expect(pt!.brutalTruth.length).toBeGreaterThan(20);
      expect(en!.brutalTruth).not.toBe(pt!.brutalTruth);
      expect(pt!.notes).toHaveLength(3);
      expect(en!.notes).toHaveLength(3);
      expect(pt!.formalPillar.checklist.length).toBeGreaterThanOrEqual(3);
      expect(en!.formalPillar.checklist.length).toBe(pt!.formalPillar.checklist.length);
      expect(pt!.experiment.command).toContain('python3');
      expect(en!.experiment.command).toContain('python3');
      expect(pt!.experiment.duration).toMatch(/\d+\s*min/);
    }
  });

  it('notas: §1/§2/§3 = adiar/intuição/armadilha, ligadas a passos do palco', () => {
    for (const id of MARGINALIA_PILOT_BLOCKS) {
      const m = getMarginalia(id, 'pt')!;
      expect(m.notes.map((n) => n.marker)).toEqual(['§1', '§2', '§3']);
      expect(m.notes.map((n) => n.kind)).toEqual(['skip', 'intuition', 'trap']);
      for (const note of m.notes) {
        expect(note.stepIndex).toBeGreaterThanOrEqual(0);
        expect(note.stepIndex).toBeLessThanOrEqual(6);
        expect(note.title.length).toBeGreaterThan(0);
        expect(note.body.length).toBeGreaterThan(20);
      }
    }
  });

  it('pilares formais cobrem os teoremas mínimos de cada bloco', () => {
    const tecla = getMarginalia('da-tecla-ao-pixel', 'pt')!;
    expect(tecla.formalPillar.statement).toContain('log₂');
    expect(tecla.formalPillar.statement.toLowerCase()).toContain('prefix');
    const ord = getMarginalia('ordenacao-algoritmos', 'pt')!;
    expect(ord.formalPillar.statement).toContain('n log n');
    expect(ord.formalPillar.statement.toLowerCase()).toContain('invariante');
    const so = getMarginalia('so-processos', 'pt')!;
    expect(so.formalPillar.statement).toContain('ZUMBI');
    expect(so.formalPillar.checklist.join(' ')).toContain('wait');
  });

  it('bloco fora do piloto devolve null (sem inventar margem)', () => {
    expect(getMarginalia('por-que-computar', 'pt')).toBeNull();
    expect(getMarginalia('', 'en')).toBeNull();
  });
});

describe('Margem Viva — estado puro de progresso', () => {
  it('começa vazio; completar exige os dois toggles', () => {
    const empty = emptyMarginaliaState();
    expect(marginaliaCompletion(empty, 'so-processos')).toEqual({
      proofDone: false,
      expDone: false,
      done: 0,
      complete: false
    });
    const proof = toggleProofDone(empty, 'so-processos');
    expect(marginaliaCompletion(proof, 'so-processos').done).toBe(1);
    expect(marginaliaCompletion(proof, 'so-processos').complete).toBe(false);
    const both = toggleExpDone(proof, 'so-processos');
    expect(marginaliaCompletion(both, 'so-processos')).toEqual({
      proofDone: true,
      expDone: true,
      done: 2,
      complete: true
    });
    // desfazer volta ao zero
    const undone = toggleProofDone(toggleExpDone(both, 'so-processos'), 'so-processos');
    expect(marginaliaCompletion(undone, 'so-processos').done).toBe(0);
  });

  it('toggles são puros: não mutam o estado recebido nem os outros blocos', () => {
    const base = toggleProofDone(emptyMarginaliaState(), 'da-tecla-ao-pixel');
    const snapshot = JSON.stringify(base);
    const next = toggleExpDone(base, 'da-tecla-ao-pixel');
    expect(JSON.stringify(base)).toBe(snapshot);
    expect(base['da-tecla-ao-pixel'].expDone).toBe(false);
    expect(next['da-tecla-ao-pixel']).toEqual({ proofDone: true, expDone: true });
    expect(marginaliaCompletion(next, 'ordenacao-algoritmos').done).toBe(0);
  });
});
