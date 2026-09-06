import { describe, it, expect } from 'vitest';
import pt from '../../data/curriculum.pt.json';
import en from '../../data/curriculum.en.json';
import artsPt from '../../data/articles.pt.json';
import artsEn from '../../data/articles.en.json';
import { SEMESTERS } from '$lib/semesters';
import type { Area, ContentBlock } from '$lib/types';

const langs = { pt: pt as unknown as Area[], en: en as unknown as Area[] };

describe('curriculum integrity', () => {
  it('toda prova tem 10 questões', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.topics)) {
        expect(t.quiz.length, t.id).toBe(10);
      }
    }
  });

  it('linhas do tempo em ordem cronológica', () => {
    const key = (y: string): number => {
      const m = y.match(/\d{3,4}/);
      if (!m) return Number.MAX_SAFE_INTEGER; // "Hoje", "Sempre" vão por último
      const n = parseInt(m[0], 10);
      return /a\.C|BC/.test(y) ? -n : n;
    };
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.topics)) {
        for (const b of t.content ?? []) {
          if (b.type !== 'timeline') continue;
          const ks = b.items.map((i) => key(i.year));
          expect([...ks].sort((x, y) => x - y), `${t.id}: ${ks.join(',')}`).toEqual(ks);
        }
      }
    }
  });

  for (const [lang, areas] of Object.entries(langs)) {
    it(`${lang}: every question is valid for its qtype`, () => {
      for (const a of areas) {
        for (const t of a.topics) {
          expect(t.quiz.length).toBeGreaterThanOrEqual(3);
          for (const q of t.quiz) {
            const kind = q.kind ?? 'multiple';
            expect(q.explanation.length).toBeGreaterThan(10);
            if (kind === 'ordering') {
              expect(q.items?.length ?? 0).toBeGreaterThanOrEqual(2);
            } else if (kind === 'match') {
              expect(q.pairs?.length ?? 0).toBeGreaterThanOrEqual(2);
              expect(new Set((q.pairs ?? []).map((p) => p.id)).size).toBe((q.pairs ?? []).length);
            } else {
              expect(q.options).toHaveLength(4);
              expect(q.correctIndex).toBeGreaterThanOrEqual(0);
              expect(q.correctIndex).toBeLessThanOrEqual(3);
              expect(new Set(q.options).size).toBe(4);
            }
            if (kind === 'visual') {
              expect(q.image?.src).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//);
            }
          }
        }
      }
    });
  }

  it('correct answers are distributed across positions (no always-A)', () => {
    // só multiple/visual entram no balanço (ordering/match não têm correctIndex; editing conta como multiple)
    const counted = (q: { kind?: string }) => (q.kind ?? 'multiple') !== 'ordering' && q.kind !== 'match';
    for (const areas of Object.values(langs)) {
      const counts = [0, 0, 0, 0];
      let total = 0;
      for (const a of areas) {
        for (const t of a.topics) {
          for (const q of t.quiz) {
            if (!counted(q)) continue;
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

  it('pt/en quizzes share the same qids in the same order with the same answers', () => {
    const flat = (areas: Area[]) => areas.flatMap((a) => a.topics);
    const ptTopics = flat(langs.pt);
    const enTopics = flat(langs.en);
    expect(ptTopics.map((t) => t.id)).toEqual(enTopics.map((t) => t.id));
    for (const ptTopic of ptTopics) {
      const enTopic = enTopics.find((t) => t.id === ptTopic.id)!;
      expect(enTopic.quiz.map((q) => q.id)).toEqual(ptTopic.quiz.map((q) => q.id));
      for (let i = 0; i < ptTopic.quiz.length; i++) {
        // ordering/match: paridade é de ids e ordem inicial (seed do qid); sem correctIndex
        const kind = ptTopic.quiz[i].kind ?? 'multiple';
        expect(enTopic.quiz[i].kind ?? 'multiple').toBe(kind);
        if (kind !== 'ordering' && kind !== 'match') {
          expect(enTopic.quiz[i].correctIndex).toBe(ptTopic.quiz[i].correctIndex);
        }
        if (kind === 'ordering') {
          expect(enTopic.quiz[i].items?.length).toBe(ptTopic.quiz[i].items?.length);
        }
        if (kind === 'match') {
          expect(enTopic.quiz[i].pairs?.map((p) => p.id)).toEqual(ptTopic.quiz[i].pairs?.map((p) => p.id));
        }
      }
    }
  });

  it('historia verbete is the full model (timeline + figures + key terms + cover + 6-question exam)', () => {
    for (const areas of Object.values(langs)) {
      const topic = areas.flatMap((a) => a.topics).find((t) => t.id === 'historia-da-computacao')!;
      const types = (topic.content ?? []).map((b) => b.type);
      expect(types).toContain('timeline');
      expect(types).toContain('figures');
      expect(types).toContain('keyTerms');
      expect(types).toContain('video');
      expect(types.filter((t) => t === 'heading').length).toBeGreaterThanOrEqual(3);
      expect(topic.quiz.length).toBeGreaterThanOrEqual(6);
      expect(topic.videos.length).toBeGreaterThanOrEqual(2);
      expect(topic.cover?.src).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//);
    }
  });

  it('verbete blocks are valid (timeline + keyTerms + figures have content)', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.topics)) {
        for (const b of t.content ?? []) {
          if (b.type === 'timeline') {
            expect(b.items.length).toBeGreaterThanOrEqual(3);
            for (const item of b.items) {
              expect(item.year.length).toBeGreaterThan(0);
              expect(item.title.length).toBeGreaterThan(0);
              expect(item.text.length).toBeGreaterThan(10);
            }
          }
          if (b.type === 'keyTerms') {
            expect(b.items.length).toBeGreaterThanOrEqual(3);
            for (const item of b.items) {
              expect(item.term.length).toBeGreaterThan(1);
              expect(item.definition.length).toBeGreaterThan(10);
            }
          }
          if (b.type === 'figures') {
            expect(b.items.length).toBeGreaterThanOrEqual(3);
            for (const item of b.items) {
              expect(item.name.length).toBeGreaterThan(1);
              expect(item.role.length).toBeGreaterThan(1);
              expect(item.text.length).toBeGreaterThan(10);
              if (item.src) {
                expect(item.src).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//);
                expect(item.creditUrl).toMatch(/^https:\/\//);
              }
            }
          }
          if (b.type === 'image') {
            expect(b.src).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//);
            expect(b.creditUrl).toMatch(/^https:\/\//);
          }
          if (b.type === 'svg' || b.type === 'interactive') {
            expect(b.id.length).toBeGreaterThan(1);
          }
          const md = (b as { minDepth?: number }).minDepth;
          if (md !== undefined) expect([1, 2, 3, 4]).toContain(md);
          if (b.type === 'overview') {
            expect(b.items.length).toBeGreaterThanOrEqual(1);
            for (const item of b.items) {
              expect(item.label.length).toBeGreaterThan(1);
            }
          }
        }
        if (t.cover) {
          expect(t.cover.src).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//);
          expect(t.cover.alt.length).toBeGreaterThan(5);
        }
      }
    }
  });

  it('youtube playlists/channels carry an explicit thumb (no auto cover)', () => {
    // CMU playlist: página bloqueada para bot, sem thumb verificável — exceção única e documentada
    const allow = new Set(['transacoes-nosql: CMU Intro to Databases']);
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.topics)) {
        for (const v of t.videos) {
          if (v.url.includes('youtube.com') && !v.url.includes('watch?v=') && !allow.has(`${t.id}: ${v.title}`)) {
            expect((v.thumb ?? '').length, `${t.id}: ${v.title}`).toBeGreaterThan(10);
          }
        }
      }
    }
  });

  it('readings are sites about the topic, never the books themselves', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.topics)) {
        const bookTitles = t.books.map((b) => b.title.toLowerCase());
        const bookUrls = t.books.map((b) => (b.url ?? '').toLowerCase()).filter(Boolean);
        for (const r of t.readings) {
          const rt = r.title.toLowerCase();
          for (const bt of bookTitles) {
            expect(rt === bt, `${t.id}: reading == book (${r.title})`).toBe(false);
          }
          if (r.url) {
            for (const bu of bookUrls) {
              expect(r.url.toLowerCase() === bu, `${t.id}: reading url == book url`).toBe(false);
            }
          }
        }
      }
    }
  });

  it('article embeds never repeat in aprofunde-se lists', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      const arts = lang === 'pt' ? artsPt : artsEn;
      for (const a of areas) {
        for (const t of a.topics) {
          const embeds = new Set(
            ((arts as Record<string, ContentBlock[]>)[t.id] ?? [])
              .filter((b) => b.type === 'video')
              .map((b) => (b as { youtubeId: string }).youtubeId)
          );
          for (const v of t.videos) {
            const m = v.url.match(/[?&]v=([A-Za-z0-9_-]{11})/);
            if (m) expect(embeds.has(m[1]), `${t.id}: ${v.title}`).toBe(false);
          }
        }
      }
    }
  });

  it('every resource (video/reading/book) has a one-line desc', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.topics)) {
        for (const r of [...t.videos, ...t.readings, ...t.books]) {
          expect((r.desc ?? '').length, `${t.id}: ${r.title}`).toBeGreaterThan(10);
        }
      }
    }
  });

  it('no resource URL repeats across topics (dedup; portraits excepted)', () => {
    for (const areas of Object.values(langs)) {
      const seen = new Map<string, string>();
      for (const t of areas.flatMap((a) => a.topics)) {
        for (const u of [...t.videos.map((v) => v.url), ...t.readings.map((r) => r.url), ...t.books.map((b) => b.url ?? '')].filter(Boolean)) {
          expect(seen.has(u), `${t.id} reuses ${u} (first in ${seen.get(u)})`).toBe(false);
          seen.set(u, t.id);
        }
      }
    }
  });

  it('requires form a valid guide graph (§4)', () => {
    for (const areas of Object.values(langs)) {
      const topics = areas.flatMap((a) => a.topics);
      const ids = new Set(topics.map((t) => t.id));
      for (const t of topics) {
        const req = t.requires ?? [];
        expect(req.length, `${t.id} requires>3`).toBeLessThanOrEqual(3);
        expect(new Set(req).size, `${t.id} requires duplicado`).toBe(req.length);
        expect(req, `${t.id} auto-require`).not.toContain(t.id);
        for (const r of req) expect(ids.has(r), `${t.id} requires ${r}?`).toBe(true);
        expect((t.buildsOn ?? '').length, `${t.id} sem buildsOn`).toBeGreaterThan(10);
      }
      // acíclico
      const indeg = new Map(topics.map((t) => [t.id, 0]));
      const outs = new Map(topics.map((t) => [t.id, [] as string[]]));
      for (const t of topics) for (const r of t.requires ?? []) { outs.get(r)!.push(t.id); indeg.set(t.id, indeg.get(t.id)! + 1); }
      const q = topics.filter((t) => indeg.get(t.id) === 0).map((t) => t.id);
      let seen = 0;
      while (q.length) { const c = q.pop()!; seen++; for (const n of outs.get(c)!) { indeg.set(n, indeg.get(n)! - 1); if (indeg.get(n) === 0) q.push(n); } }
      expect(seen).toBe(topics.length);
    }
  });

  it('depth é 1-4 em todo tópico (§6)', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.topics)) {
        expect([1, 2, 3, 4]).toContain(t.depth ?? 2);
      }
    }
  });

  it('requires point to same-or-earlier phases (§4, sem trava futura)', () => {
    for (const areas of Object.values(langs)) {
      const topics = areas.flatMap((a) => a.topics);
      const byId = new Map(topics.map((t) => [t.id, t]));
      const phaseOf = (id: string) => SEMESTERS.findIndex((s) => s.topicIds.includes(id));
      for (const t of topics) {
        for (const r of t.requires ?? []) {
          expect(byId.has(r), `${t.id} requires ${r}?`).toBe(true);
          expect(phaseOf(r), `${t.id} requer ${r} de fase futura`).toBeLessThanOrEqual(phaseOf(t.id));
        }
      }
    }
  });

  it('intro topics have covers', () => {
    for (const areas of Object.values(langs)) {
      for (const tid of ['historia-da-computacao', 'hardware-software', 'bits-bytes', 'como-estudar']) {
        const topic = areas.flatMap((a) => a.topics).find((t) => t.id === tid);
        expect(topic?.cover?.src).toMatch(/^https:\/\//);
      }
    }
  });

  it('every topic has at least one video with a valid URL', () => {
    for (const areas of Object.values(langs)) {
      for (const a of areas) {
        for (const t of a.topics) {
          expect(t.videos.length).toBeGreaterThanOrEqual(1);
          for (const v of t.videos) {
            expect(v.title.length).toBeGreaterThan(5);
            expect(v.url).toMatch(/^https:\/\//);
          }
        }
      }
    }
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

  it('retratos de atores aparecem em no máx 2 tópicos (sem Hopper em toda aula)', () => {
    for (const areas of Object.values(langs)) {
      const seen = new Map<string, Set<string>>();
      for (const t of areas.flatMap((a) => a.topics)) {
        for (const b of t.content ?? []) {
          if (b.type !== 'figures') continue;
          for (const item of b.items) {
            if (!item.src) continue;
            if (!seen.has(item.src)) seen.set(item.src, new Set());
            seen.get(item.src)!.add(t.id);
          }
        }
      }
      for (const [src, tids] of seen) {
        expect(tids.size, src.slice(0, 80)).toBeLessThanOrEqual(2);
      }
    }
  });

  it('capas são únicas por tópico', () => {
    for (const areas of Object.values(langs)) {
      const seen = new Map<string, string>();
      for (const t of areas.flatMap((a) => a.topics)) {
        const src = t.cover?.src ?? '';
        expect(seen.has(src), `${t.id} repete capa de ${seen.get(src)}`).toBe(false);
        if (src) seen.set(src, t.id);
      }
    }
  });
});
