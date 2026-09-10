import { describe, it, expect } from 'vitest';
import pt from '../../data/curriculum.pt.json';
import en from '../../data/curriculum.en.json';
import { FIELDS } from '$lib/fields';
import type { Area } from '$lib/types';

/**
 * Fiscalização da lei de pré-requisitos e faixas (docs/pre-requisitos.md).
 * Espelha tools/lint_requires.py — se um dos dois passar e o outro não, os dois estão errados.
 */

const langs: Record<string, Area[]> = {
  pt: pt as unknown as Area[],
  en: en as unknown as Area[]
};

type Bloco = { id: string; requires?: string[]; areaId: string };

function analisa(areas: Area[]) {
  const blocos = areas.flatMap((a) => a.blocks) as unknown as Bloco[];
  const campo = new Map(blocos.map((b) => [b.id, b.areaId]));
  const ordemCampo = new Map(areas.map((a, i) => [a.id, i]));
  const posNoCampo = new Map<string, number>();
  for (const a of areas) a.blocks.forEach((b, i) => posNoCampo.set(b.id, i));

  // profundidade no grafo de pré-requisitos
  const prof = new Map<string, number>();
  const calc = (id: string, visto: string[] = []): number => {
    const cache = prof.get(id);
    if (cache !== undefined) return cache;
    if (visto.includes(id)) return 0;
    const pais = blocos.find((b) => b.id === id)?.requires ?? [];
    const p = pais.length ? Math.max(...pais.map((r) => calc(r, [...visto, id]))) + 1 : 0;
    prof.set(id, p);
    return p;
  };
  for (const b of blocos) calc(b.id);

  const faixa = (id: string): number => {
    const p = prof.get(id) ?? 0;
    return p <= 2 ? 1 : p <= 7 ? 2 : 3;
  };
  return { blocos, campo, ordemCampo, posNoCampo, faixa };
}

const papel = (id: string): string | undefined => FIELDS.find((f) => f.id === id)?.papel;

describe('lei de pré-requisitos e faixas (docs/pre-requisitos.md)', () => {
  it('P1/P8 — todo bloco tem lugar: raiz só como porta de campo', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      const { blocos } = analisa(areas);
      for (const a of areas) {
        const raizes = a.blocks.filter((b) => !(b.requires ?? []).length);
        if (!papel(a.id)) {
          expect(raizes.length, `${lang}/${a.id} tem ${raizes.length} blocos sem pré-requisito`).toBeLessThanOrEqual(1);
          if (raizes.length === 1) expect(raizes[0].id).toBe(a.blocks[0].id);
        }
      }
      expect(blocos.length).toBeGreaterThan(0);
    }
  });

  it('P2/P5 — no máximo 3 pais, sem repetição, sem auto-requisito', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      for (const b of analisa(areas).blocos) {
        const pais = b.requires ?? [];
        expect(pais.length, `${lang}/${b.id}`).toBeLessThanOrEqual(3);
        expect(new Set(pais).size, `${lang}/${b.id} tem pai repetido`).toBe(pais.length);
        expect(pais, `${lang}/${b.id} é pai de si mesmo`).not.toContain(b.id);
      }
    }
  });

  it('P3 — nenhum bloco depende de algo mais avançado', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      const { blocos, faixa } = analisa(areas);
      for (const b of blocos) {
        for (const r of b.requires ?? []) {
          expect(faixa(r), `${lang}/${b.id} (faixa ${faixa(b.id)}) requer ${r} (faixa ${faixa(r)})`).toBeLessThanOrEqual(faixa(b.id));
        }
      }
    }
  });

  it('P4 — o pré-requisito vem antes (campo anterior, ou antes no mesmo campo)', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      const { blocos, campo, ordemCampo, posNoCampo } = analisa(areas);
      for (const b of blocos) {
        for (const r of b.requires ?? []) {
          const cb = campo.get(b.id)!;
          const cr = campo.get(r)!;
          expect(ordemCampo.get(cr)!, `${lang}/${b.id} requer ${r} de campo posterior`).toBeLessThanOrEqual(ordemCampo.get(cb)!);
          if (cr === cb) {
            expect(posNoCampo.get(r)!, `${lang}/${b.id} requer ${r}, que vem depois no mesmo campo`).toBeLessThan(posNoCampo.get(b.id)!);
          }
        }
      }
    }
  });

  it('P6 — dentro do campo, nenhum bloco de faixa 1 depois de um de faixa 3', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      const { faixa } = analisa(areas);
      for (const a of areas) {
        const fs = a.blocks.map((b) => faixa(b.id));
        fs.forEach((f, i) => {
          if (f === 1) expect(fs.slice(0, i), `${lang}/${a.id}: básico depois de avançado`).not.toContain(3);
        });
      }
    }
  });

  it('P7 — a escada das faixas dos campos não cai', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      const { faixa } = analisa(areas);
      const trilha = areas
        .filter((a) => !papel(a.id))
        .map((a) => ({ id: a.id, faixa: Math.max(...a.blocks.map((b) => faixa(b.id))) }));
      for (let i = 1; i < trilha.length; i++) {
        expect(trilha[i].faixa, `${lang}: faixa cai de ${trilha[i - 1].id} para ${trilha[i].id}`).toBeGreaterThanOrEqual(trilha[i - 1].faixa);
      }
    }
  });

  it('a ordem dos campos é a mesma em pt e en', () => {
    expect(langs.pt.map((a) => a.id)).toEqual(langs.en.map((a) => a.id));
    for (let i = 0; i < langs.pt.length; i++) {
      expect(langs.pt[i].blocks.map((b) => b.id)).toEqual(langs.en[i].blocks.map((b) => b.id));
    }
  });
});
