import { describe, it, expect } from 'vitest';
import {
  MARGINALIA_FLAGSHIP_BLOCKS,
  MARGINALIA_PILOT_BLOCKS,
  emptyMarginaliaState,
  getMarginalia,
  marginaliaCompletion,
  marginaliaKindLabel,
  marginaliaNotesForStep,
  toggleExpDone,
  toggleProofDone
} from '$lib/marginalia';
import { FIELDS } from '$lib/fields';
import artsPt from '../../data/articles.pt.json';
import type { ContentBlock } from '$lib/types';

describe('Margem Viva — 3 pilotos originais preservados', () => {
  it('os 3 pilotos existem em pt e en, com mandato duplo completo', () => {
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
      expect(pt!.formalPillar?.checklist.length).toBeGreaterThanOrEqual(3);
      expect(en!.formalPillar?.checklist.length).toBe(pt!.formalPillar?.checklist.length);
      expect(pt!.experiment?.command).toContain('python3');
      expect(en!.experiment?.command).toContain('python3');
      expect(pt!.experiment?.duration).toMatch(/\d+\s*min/);
    }
  });

  it('notas dos 3 pilotos: §1/§2/§3 = adiar/intuição/armadilha, ligadas a passos do palco', () => {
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

  it('pilares formais cobrem os teoremas mínimos de cada bloco piloto', () => {
    const tecla = getMarginalia('da-tecla-ao-pixel', 'pt')!;
    expect(tecla.formalPillar?.statement).toContain('log₂');
    expect(tecla.formalPillar?.statement.toLowerCase()).toContain('prefix');
    const ord = getMarginalia('ordenacao-algoritmos', 'pt')!;
    expect(ord.formalPillar?.statement).toContain('n log n');
    expect(ord.formalPillar?.statement.toLowerCase()).toContain('invariante');
    const so = getMarginalia('so-processos', 'pt')!;
    expect(so.formalPillar?.statement).toContain('ZUMBI');
    expect(so.formalPillar?.checklist.join(' ')).toContain('wait');
  });
});

describe('Margem Viva — 32 blocos flagship (1 por campo)', () => {
  it('cobre todos os 32 campos com exatamente 1 bloco cada em PT e EN', () => {
    expect(MARGINALIA_FLAGSHIP_BLOCKS).toHaveLength(FIELDS.length);
    const validKinds = new Set(['skip', 'intuition', 'trap', 'leak', 'why']);
    for (const field of FIELDS) {
      const matches = field.blockIds.filter((bid) => getMarginalia(bid, 'pt') !== null);
      expect(matches, `${field.id} deve ter exatamente 1 bloco flagship`).toHaveLength(1);
      const bid = matches[0];
      const pt = getMarginalia(bid, 'pt')!;
      const en = getMarginalia(bid, 'en')!;
      expect(pt.notes).toHaveLength(3);
      expect(en.notes).toHaveLength(3);
      expect(pt.brutalTruth).not.toBe(en.brutalTruth);
      for (let i = 0; i < 3; i++) {
        expect(validKinds.has(pt.notes[i].kind)).toBe(true);
        expect(en.notes[i].kind).toBe(pt.notes[i].kind);
        expect(en.notes[i].marker).toBe(pt.notes[i].marker);
        expect(en.notes[i].stepIndex).toBe(pt.notes[i].stepIndex);
        expect(pt.notes[i].stepIndex).toBeGreaterThanOrEqual(0);
        expect(pt.notes[i].stepIndex).toBeLessThanOrEqual(6);
      }
    }
  });

  it('rótulos dos 5 tipos e filtro por etapa funcionam em PT e EN', () => {
    for (const kind of ['skip', 'intuition', 'trap', 'leak', 'why'] as const) {
      expect(marginaliaKindLabel(kind, 'pt').length).toBeGreaterThan(4);
      expect(marginaliaKindLabel(kind, 'en').length).toBeGreaterThan(4);
    }
    const tecla = getMarginalia('da-tecla-ao-pixel', 'pt')!;
    expect(marginaliaNotesForStep(tecla, 4).map((n) => n.marker)).toEqual(['§1']);
    expect(marginaliaNotesForStep(null, 4)).toEqual([]);
  });

  it('bloco fora dos 32 flagship devolve null (sem inventar margem)', () => {
    expect(getMarginalia('pesquisa-eficaz', 'pt')).toBeNull();
    expect(getMarginalia('', 'en')).toBeNull();
  });

  it('Margem Viva coexiste com deepDive sem substituir nem remover o aprofundamento', () => {
    const articles = artsPt as unknown as Record<string, ContentBlock[]>;
    const both = MARGINALIA_FLAGSHIP_BLOCKS.filter((bid) =>
      (articles[bid] ?? []).some((b) => b.type === 'deepDive')
    );
    expect(both.length).toBeGreaterThan(0);
    for (const bid of both) {
      expect(getMarginalia(bid, 'pt')).not.toBeNull();
      expect((articles[bid] ?? []).some((b) => b.type === 'deepDive')).toBe(true);
    }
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
