import type { ContentBlock } from './types';

/** Slug estável para âncoras de seção (TOC estilo Wikipedia). */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .slice(0, 60);
}

export interface TocEntry {
  id: string;
  text: string;
}

/** Extrai headings do verbete para o índice lateral. IDs estáveis por texto. */
export function extractToc(blocks: ContentBlock[], locale: 'pt' | 'en' = 'pt'): TocEntry[] {
  return extractTocKind(blocks, locale).map(({ id, text }) => ({ id, text }));
}

/** Variante com o tipo do bloco (p/ numerar Etapas no índice sem quebrar o contrato antigo). */
export function extractTocKind(
  blocks: ContentBlock[],
  locale: 'pt' | 'en' = 'pt'
): (TocEntry & { kind: ContentBlock['type'] })[] {
  const seen = new Map<string, number>();
  const out: (TocEntry & { kind: ContentBlock['type'] })[] = [];
  for (const b of blocks) {
    if (b.type !== 'heading' && b.type !== 'timeline' && b.type !== 'keyTerms' && b.type !== 'figures') continue;
    const fallback =
      b.type === 'timeline'
        ? locale === 'pt'
          ? 'Linha do tempo'
          : 'Timeline'
        : b.type === 'figures'
          ? locale === 'pt'
            ? 'Atores'
            : 'People'
          : locale === 'pt'
            ? 'Conceitos-chave'
            : 'Key concepts';
    const label = b.type === 'heading' ? b.text : (b.title ?? fallback);
    let base = slugify(label) || 'secao';
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    out.push({ id: n === 0 ? base : `${base}-${n + 1}`, text: label, kind: b.type });
  }
  return out;
}

/**
 * Ordem canônica de leitura (§wiki-v2): o verbete é uma construção em etapas.
 * Fonte pode vir em qualquer ordem; a UI sempre apresenta:
 * lede → overview → passos (heading/paragraph/list/code/svg/interactive/image)
 * → timeline → figures → keyTerms → video → callout.
 * Estável (preserva a ordem relativa dentro de cada grupo).
 */
export function orderForLearning(blocks: ContentBlock[]): ContentBlock[] {
  const rank = (b: ContentBlock): number => {
    switch (b.type) {
      case 'lede':
        return 0;
      case 'overview':
        return 1;
      case 'heading':
      case 'paragraph':
      case 'list':
      case 'code':
      case 'svg':
      case 'interactive':
      case 'image':
        return 2;
      case 'timeline':
        return 3;
      case 'figures':
        return 4;
      case 'keyTerms':
        return 5;
      case 'video':
        return 6;
      case 'callout':
        return 7;
      default:
        return 2;
    }
  };
  return blocks
    .map((b, i) => ({ b, i }))
    .sort((x, y) => rank(x.b) - rank(y.b) || x.i - y.i)
    .map(({ b }) => b);
}

/** Numeração de Etapas alinhada à lista JÁ ordenada (índice → nº da etapa ou null). */
export function stepNumbersOrdered(ordered: ContentBlock[]): (number | null)[] {
  let n = 0;
  return ordered.map((b) => {
    if (b.type !== 'heading') return null;
    n += 1;
    return n;
  });
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  creditUrl?: string;
  kind: 'cover' | 'image' | 'figure';
}

/** Galeria do tópico (capa some como hero e vira miniatura): capa + imagens + retratos. Pura. */
export function galleryFor(topic: {
  cover?: { src: string; alt: string; caption?: string; credit?: string; creditUrl?: string };
  content?: ContentBlock[];
}): GalleryItem[] {
  const out: GalleryItem[] = [];
  if (topic.cover?.src) {
    out.push({
      src: topic.cover.src,
      alt: topic.cover.alt,
      caption: topic.cover.caption,
      credit: topic.cover.credit,
      creditUrl: topic.cover.creditUrl,
      kind: 'cover'
    });
  }
  for (const b of topic.content ?? []) {
    if (b.type === 'image') {
      out.push({ src: b.src, alt: b.alt, caption: b.caption, credit: b.credit, creditUrl: b.creditUrl, kind: 'image' });
    } else if (b.type === 'figures') {
      for (const f of b.items) {
        if (f.src) out.push({ src: f.src, alt: f.alt ?? f.name, credit: f.credit, creditUrl: f.creditUrl, kind: 'figure' });
      }
    }
  }
  // dedup por src (retrato pode repetir a capa em algum verbete antigo)
  const seen = new Set<string>();
  return out.filter((g) => {
    if (seen.has(g.src)) return false;
    seen.add(g.src);
    return true;
  });
}

/** Rótulo de parte da prova estilo freeCodeCamp, por posição (sem migração de dados). */
export function quizSection(index: number, total: number, locale: 'pt' | 'en'): string {
  if (total < 6) return locale === 'pt' ? 'Prova' : 'Exam';
  const third = total / 3;
  if (index < third) return locale === 'pt' ? 'Parte 1 · Conceitos' : 'Part 1 · Concepts';
  if (index < third * 2) return locale === 'pt' ? 'Parte 2 · Aplicação' : 'Part 2 · Application';
  return locale === 'pt' ? 'Parte 3 · Pegadinhas clássicas' : 'Part 3 · Classic pitfalls';
}
