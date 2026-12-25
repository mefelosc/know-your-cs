import { describe, expect, it } from 'vitest';
import { FIELDS } from './fields';
import { FIELD_PROJECTS, fieldProjects } from './projetos';

describe('projetos por campo', () => {
  it('todo campo de FIELDS tem projetos em pt e en', () => {
    for (const f of FIELDS) {
      const entry = FIELD_PROJECTS[f.id];
      expect(entry, f.id).toBeTruthy();
      expect(entry.pt.length, `${f.id} pt`).toBeGreaterThanOrEqual(2);
      expect(entry.en.length, `${f.id} en`).toBeGreaterThanOrEqual(2);
    }
  });

  it('não sobra campo fora de FIELDS', () => {
    const ids = new Set(FIELDS.map((f) => f.id));
    for (const id of Object.keys(FIELD_PROJECTS)) {
      expect(ids.has(id), id).toBe(true);
    }
  });

  it('paridade pt/en: mesma quantidade por campo', () => {
    for (const [id, entry] of Object.entries(FIELD_PROJECTS)) {
      expect(entry.pt.length, id).toBe(entry.en.length);
    }
  });

  it('títulos e descrições preenchidos e sem repetição no mesmo campo', () => {
    for (const [id, entry] of Object.entries(FIELD_PROJECTS)) {
      for (const locale of ['pt', 'en'] as const) {
        const seen = new Set<string>();
        for (const p of entry[locale]) {
          expect(p.title.trim(), `${id}.${locale}`).toBeTruthy();
          expect(p.desc.trim(), `${id}.${locale}`).toBeTruthy();
          expect(seen.has(p.title), `${id}.${locale}: ${p.title}`).toBe(false);
          seen.add(p.title);
        }
      }
    }
  });

  it('fieldProjects devolve [] para campo/idioma desconhecido', () => {
    expect(fieldProjects('nao-existe', 'pt')).toEqual([]);
    expect(fieldProjects('c1', 'pt').length).toBeGreaterThanOrEqual(2);
  });
});
