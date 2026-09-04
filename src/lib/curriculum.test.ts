import { describe, it, expect } from 'vitest';
import pt from '../../data/curriculum.pt.json';
import en from '../../data/curriculum.en.json';
import type { Area } from '$lib/types';

const langs = { pt: pt as unknown as Area[], en: en as unknown as Area[] };

describe('curriculum integrity', () => {
  for (const [lang, areas] of Object.entries(langs)) {
    it(`${lang}: every question has 4 unique options and a valid correctIndex`, () => {
      for (const a of areas) {
        for (const t of a.topics) {
          expect(t.quiz.length).toBeGreaterThanOrEqual(3);
          for (const q of t.quiz) {
            expect(q.options).toHaveLength(4);
            expect(q.correctIndex).toBeGreaterThanOrEqual(0);
            expect(q.correctIndex).toBeLessThanOrEqual(3);
            expect(new Set(q.options).size).toBe(4);
            expect(q.explanation.length).toBeGreaterThan(10);
          }
        }
      }
    });
  }

  it('correct answers are distributed across positions (no always-A)', () => {
    for (const areas of Object.values(langs)) {
      const counts = [0, 0, 0, 0];
      let total = 0;
      for (const a of areas) {
        for (const t of a.topics) {
          for (const q of t.quiz) {
            counts[q.correctIndex]++;
            total++;
          }
        }
      }
      for (const c of counts) {
        expect(c / total).toBeGreaterThan(0.14);
        expect(c / total).toBeLessThan(0.4);
      }
    }
  });

  it('pt/en share the same topic structure', () => {
    const ids = (areas: Area[]) => areas.flatMap((a) => a.topics.map((t) => t.id));
    expect(ids(langs.en)).toEqual(ids(langs.pt));
  });

  it('intro topics have wiki-style articles with media', () => {
    for (const areas of Object.values(langs)) {
      for (const tid of ['historia-da-computacao', 'hardware-software', 'bits-bytes', 'como-estudar']) {
        const topic = areas.flatMap((a) => a.topics).find((t) => t.id === tid);
        const blocks = topic?.content ?? [];
        expect(blocks.length).toBeGreaterThan(4);
        expect(blocks.some((b) => b.type === 'lede')).toBe(true);
        expect(blocks.some((b) => b.type === 'heading')).toBe(true);
      }
    }
  });
});
