import { describe, it, expect } from 'vitest';
import {
  fieldBlackBoxes,
  fieldUnlockedDependents,
  getAllFieldBridges,
  getFieldBridge
} from '$lib/fieldBridges';
import { FIELDS } from '$lib/fields';

describe('fieldBridges — costura bottom-up (P5)', () => {
  it('cobre 32/32 campos em PT e EN com direção estritamente bottom-up', () => {
    const all = getAllFieldBridges();
    expect(Object.keys(all).length).toBe(FIELDS.length);
    const idxById = new Map(FIELDS.map((f, i) => [f.id, i] as const));

    FIELDS.forEach((field, idx) => {
      const pt = getFieldBridge(field.id, 'pt')!;
      const en = getFieldBridge(field.id, 'en')!;
      expect(pt, field.id).toBeTruthy();
      expect(en, field.id).toBeTruthy();
      expect(pt.fromPrev.length).toBeGreaterThan(25);
      expect(en.fromPrev.length).toBeGreaterThan(25);
      expect(pt.handoffToNext.length).toBeGreaterThan(25);
      expect(en.handoffToNext.length).toBeGreaterThan(25);
      expect(pt.appliesTo.map((a) => a.fieldId)).toEqual(en.appliesTo.map((a) => a.fieldId));

      if (field.id === 'c15') {
        expect(pt.appliesTo).toEqual([]);
      } else {
        expect(pt.appliesTo.length, `${field.id} appliesTo`).toBeGreaterThanOrEqual(1);
        expect(pt.appliesTo.length, `${field.id} appliesTo`).toBeLessThanOrEqual(3);
      }

      for (const target of pt.appliesTo) {
        const targetIdx = idxById.get(target.fieldId);
        expect(targetIdx, `${field.id} -> ${target.fieldId}`).toBeDefined();
        expect(targetIdx!, `${field.id}(${idx}) -> ${target.fieldId}(${targetIdx})`).toBeGreaterThan(idx);
        expect(target.how.length).toBeGreaterThan(15);
      }
      for (const target of en.appliesTo) {
        expect(target.how.length).toBeGreaterThan(15);
      }
    });
  });

  it('deriva dependentes diretos e caixas-pretas reais do currículo', () => {
    expect(fieldUnlockedDependents('bancada')).toContain('c2');
    expect(fieldUnlockedDependents('c5')).toContain('c6');
    const c5Boxes = fieldBlackBoxes('c5');
    expect(c5Boxes.paid.length).toBeGreaterThan(0);
    expect(fieldBlackBoxes('inexistente')).toEqual({ opened: [], paid: [] });
  });
});
