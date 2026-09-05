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
export function extractToc(blocks: ContentBlock[]): TocEntry[] {
  const seen = new Map<string, number>();
  const out: TocEntry[] = [];
  for (const b of blocks) {
    if (b.type !== 'heading' && b.type !== 'timeline' && b.type !== 'keyTerms') continue;
    const label =
      b.type === 'heading'
        ? b.text
        : (b.title ?? (b.type === 'timeline' ? 'Linha do tempo' : 'Conceitos-chave'));
    let base = slugify(label) || 'secao';
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    out.push({ id: n === 0 ? base : `${base}-${n + 1}`, text: label });
  }
  return out;
}

/** Rótulo de parte da prova estilo freeCodeCamp, por posição (sem migração de dados). */
export function quizSection(index: number, total: number, locale: 'pt' | 'en'): string {
  if (total < 6) return locale === 'pt' ? 'Prova' : 'Exam';
  const third = total / 3;
  if (index < third) return locale === 'pt' ? 'Parte 1 · Conceitos' : 'Part 1 · Concepts';
  if (index < third * 2) return locale === 'pt' ? 'Parte 2 · Aplicação' : 'Part 2 · Application';
  return locale === 'pt' ? 'Parte 3 · Pegadinhas clássicas' : 'Part 3 · Classic pitfalls';
}
