import { describe, it, expect } from 'vitest';
import {
  countDeepenItems,
  extractDeepDives,
  getAllFieldEssentials,
  getFieldEssentials,
  inlineVideoIds,
  isValidModelAnswer,
  partitionResources,
  selectEssentialPractice,
  splitFieldBooks
} from '$lib/minimumPath';
import { FIELDS } from '$lib/fields';
import fieldBooks from '../../static/dados/field-books.json';
import minPathRaw from '../../data/minimum-path.json';
import curPt from '../../data/curriculum.pt.json';
import curEn from '../../data/curriculum.en.json';
import type { Area, ContentBlock, BlockMinimumPath } from '$lib/types';
import type { FieldBooksFile } from '$lib/curriculum';

const books = fieldBooks as unknown as FieldBooksFile;
const minPath = minPathRaw as unknown as Record<string, { pt: BlockMinimumPath; en: BlockMinimumPath }>;
const areasPt = curPt as unknown as Area[];
const areasEn = curEn as unknown as Area[];

describe('minimumPath — lógica pura', () => {
  it('extrai deepDives preservando a etapa de origem e deduplica vídeos inline', () => {
    const blocks: ContentBlock[] = [
      { type: 'lede', text: 'intro' },
      { type: 'heading', text: 'Etapa 1 — Base' },
      { type: 'paragraph', text: 'texto' },
      { type: 'deepDive', title: 'Derivação', paragraphs: ['p1'] },
      { type: 'video', youtubeId: 'abc123def45', title: 'V' }
    ];
    const dds = extractDeepDives(blocks, 'pt');
    expect(dds).toHaveLength(1);
    expect(dds[0].step).toBe(1);
    expect(dds[0].stepTitle).toBe('Base');
    expect(inlineVideoIds(blocks).has('abc123def45')).toBe(true);
  });

  it('particiona recursos preservando idx original e removendo vídeo já embutido', () => {
    const res = [
      { kind: 'video' as const, title: 'Embed', url: 'https://www.youtube.com/watch?v=abc123def45', idx: 0 },
      { kind: 'video' as const, title: 'Extra', url: 'https://www.youtube.com/watch?v=zzz999yyy88', idx: 1 },
      { kind: 'reading' as const, title: 'Wiki', url: 'https://pt.wikipedia.org/wiki/Teste', idx: 2 },
      { kind: 'reading' as const, title: 'Docs', url: 'https://example.org/docs', idx: 3 }
    ];
    const out = partitionResources(res, 'https://example.org/docs', new Set(['abc123def45']));
    expect(out.primaryReading?.idx).toBe(3);
    expect(out.extraResources.map((r) => r.idx)).toEqual([1, 2]);
  });

  it('escolhe prática essencial pela prioridade correta e soma contador (+N)', () => {
    expect(
      selectEssentialPractice({
        hasRebuild: true,
        isPreCodeJsRebuild: false,
        hasInteractive: true,
        hasProject: true,
        hasExplain: true
      })
    ).toBe('rebuild');
    expect(
      selectEssentialPractice({
        hasRebuild: true,
        isPreCodeJsRebuild: true,
        hasInteractive: true,
        hasProject: false,
        hasExplain: true
      })
    ).toBe('interactive');
    expect(
      selectEssentialPractice({
        hasRebuild: false,
        isPreCodeJsRebuild: false,
        hasInteractive: false,
        hasProject: true,
        hasExplain: true
      })
    ).toBe('project');
    expect(
      countDeepenItems({
        deepDiveCount: 2,
        extraResourceCount: 3,
        hasFlashcards: true,
        hasMastery: true,
        hasMathTrack: false,
        hasFieldBookRef: true,
        hasNotes: true,
        hasMarginalia: false,
        hasProjectInDrawer: false
      })
    ).toBe(9);
  });
});

describe('minimum-path.json e field-essentials.json — integridade', () => {
  it('cobre 393/393 blocos em PT e EN com readingUrl existente e modelAnswer válido', () => {
    const byIdPt = new Map(areasPt.flatMap((a) => a.blocks).map((b) => [b.id, b] as const));
    const byIdEn = new Map(areasEn.flatMap((a) => a.blocks).map((b) => [b.id, b] as const));
    expect(Object.keys(minPath).length).toBe(393);
    for (const [bid, bPt] of byIdPt) {
      const bEn = byIdEn.get(bid)!;
      const mp = minPath[bid];
      expect(mp, bid).toBeTruthy();
      expect(bPt.readings.some((r) => r.url === mp.pt.readingUrl), `pt readingUrl ${bid}`).toBe(true);
      expect(bEn.readings.some((r) => r.url === mp.en.readingUrl), `en readingUrl ${bid}`).toBe(true);
      expect(isValidModelAnswer(mp.pt.modelAnswer), `pt modelAnswer ${bid}`).toBe(true);
      expect(isValidModelAnswer(mp.en.modelAnswer), `en modelAnswer ${bid}`).toBe(true);
    }
  });

  it('field-essentials cobre 32/32 campos PT/EN com match exato em field-books e courseUrl válido', () => {
    const all = getAllFieldEssentials();
    expect(Object.keys(all).length).toBe(FIELDS.length);
    for (const field of FIELDS) {
      const pt = getFieldEssentials(field.id, 'pt')!;
      const en = getFieldEssentials(field.id, 'en')!;
      expect(pt, field.id).toBeTruthy();
      expect(en, field.id).toBeTruthy();
      expect(pt.coreBooks.length, field.id).toBeGreaterThanOrEqual(1);
      expect(pt.coreBooks.length, field.id).toBeLessThanOrEqual(3);
      expect(en.coreBooks.length, field.id).toBe(pt.coreBooks.length);

      const splitPt = splitFieldBooks(field.id, books[field.id].pt, 'pt');
      const splitEn = splitFieldBooks(field.id, books[field.id].en, 'en');
      expect(splitPt.core.length, `${field.id} pt coreBooks match`).toBe(pt.coreBooks.length);
      expect(splitEn.core.length, `${field.id} en coreBooks match`).toBe(en.coreBooks.length);

      const areaPt = areasPt.find((a) => a.id === field.id)!;
      const areaEn = areasEn.find((a) => a.id === field.id)!;
      const urlsPt = new Set(areaPt.blocks.flatMap((b) => [...b.videos, ...b.readings].map((r) => r.url)));
      const urlsEn = new Set(areaEn.blocks.flatMap((b) => [...b.videos, ...b.readings].map((r) => r.url)));
      expect(urlsPt.has(pt.courseUrl), `${field.id} pt courseUrl`).toBe(true);
      expect(urlsEn.has(en.courseUrl), `${field.id} en courseUrl`).toBe(true);
    }
  });
});
