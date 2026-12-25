import { describe, expect, it } from 'vitest';
import { FIELDS } from './fields';
import { TRACKS, trackEntryField } from './tracks';

const fieldIds = new Set(FIELDS.map((f) => f.id));

describe('TRACKS (portas de entrada)', () => {
  it('todo campo citado existe em FIELDS', () => {
    for (const t of TRACKS) {
      for (const id of t.fieldIds) {
        expect(fieldIds.has(id), `${t.id} -> ${id}`).toBe(true);
      }
    }
  });

  it('sem campo repetido dentro da mesma trilha', () => {
    for (const t of TRACKS) {
      expect(new Set(t.fieldIds).size, t.id).toBe(t.fieldIds.length);
    }
  });

  it('toda trilha tem título e descrição em pt e en', () => {
    for (const t of TRACKS) {
      for (const lang of ['pt', 'en'] as const) {
        expect(t[lang].title.trim(), `${t.id}.${lang}.title`).toBeTruthy();
        expect(t[lang].desc.trim(), `${t.id}.${lang}.desc`).toBeTruthy();
      }
    }
  });

  it('a porta de entrada é o primeiro campo da trilha', () => {
    for (const t of TRACKS) {
      expect(fieldIds.has(trackEntryField(t))).toBe(true);
    }
  });

  it('ids de trilha são únicos', () => {
    expect(new Set(TRACKS.map((t) => t.id)).size).toBe(TRACKS.length);
  });
});
