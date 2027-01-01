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

/** Blocos que viram entrada no índice lateral (e âncora no corpo). */
const TOC_KINDS = new Set<ContentBlock['type']>(['heading', 'timeline', 'figures']);

export function isTocBlock(b: ContentBlock): boolean {
  return TOC_KINDS.has(b.type);
}

/** Rótulo da entrada no índice: título do bloco quando faz sentido, senão a
 *  mesma legenda que o corpo mostra.
 *  Fora do índice: o bloco de vídeo ("assista para fixar") e o callout de
 *  estudo ("como estudar este verbete") — seções curtas demais para merecer
 *  âncora. Eles continuam no corpo do verbete. */
export function tocLabel(b: ContentBlock, locale: 'pt' | 'en' = 'pt'): string {
  switch (b.type) {
    case 'heading':
      return b.text;
    case 'timeline':
      return b.title ?? (locale === 'pt' ? 'Linha do tempo' : 'Timeline');
    case 'figures':
      return b.title ?? (locale === 'pt' ? 'Atores' : 'People');
    case 'video':
      return locale === 'pt' ? 'Assista para fixar' : 'Watch to lock it in';
    case 'callout':
      return b.title ?? (locale === 'pt' ? 'Para levar' : 'Takeaway');
    default:
      return '';
  }
}

/** Uma âncora por bloco (null quando o bloco não tem entrada no índice).
 *  É a ÚNICA fonte dos ids: o índice e o corpo consomem esta função, então
 *  não há como os dois divergirem. */
export function anchorIds(blocks: ContentBlock[], locale: 'pt' | 'en' = 'pt'): (string | null)[] {
  const seen = new Map<string, number>();
  return blocks.map((b) => {
    if (!isTocBlock(b)) return null;
    const base = slugify(tocLabel(b, locale)) || 'secao';
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return n === 0 ? base : `${base}-${n + 1}`;
  });
}

/** Variante com o tipo do bloco (p/ numerar Etapas no índice sem quebrar o contrato antigo). */
export function extractTocKind(
  blocks: ContentBlock[],
  locale: 'pt' | 'en' = 'pt'
): (TocEntry & { kind: ContentBlock['type'] })[] {
  const ids = anchorIds(blocks, locale);
  const out: (TocEntry & { kind: ContentBlock['type'] })[] = [];
  blocks.forEach((b, i) => {
    if (!isTocBlock(b)) return;
    out.push({ id: ids[i] ?? 'secao', text: tocLabel(b, locale), kind: b.type });
  });
  return out;
}

/**
 * Ordem canônica de leitura (§wiki-v2): o verbete é uma construção em etapas.
 * Fonte pode vir em qualquer ordem; a UI sempre apresenta:
 * lede → overview → passos (heading/paragraph/list/code/links/svg/interactive/image)
 * → timeline → keyTerms → figures → video → callout.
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
      case 'links':
      case 'svg':
      case 'interactive':
      case 'image':
      case 'table':
      case 'deepDive':
        return 2;
      case 'timeline':
        return 3;
      case 'keyTerms':
        return 4;
      case 'figures':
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

/**
 * Tempo estimado de leitura: palavras de prosa do verbete a 200 palavras/min.
 * Código, URLs e créditos ficam fora da conta (não são leitura corrida).
 * Retorna 0 para artigo vazio, para a UI não prometer tempo que não existe.
 */
export function articleWordCount(blocks: ContentBlock[]): number {  let words = 0;
  const add = (s: string | undefined) => {
    if (!s) return;
    const clean = s
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[*_`#>|]/g, ' ');
    const found = clean.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu);
    if (found) words += found.length;
  };
  for (const b of blocks) {
    switch (b.type) {
      case 'lede':
      case 'heading':
      case 'paragraph':
      case 'callout':
        add(b.text);
        break;
      case 'list':
        b.items.forEach(add);
        break;
      case 'timeline':
        add(b.title);
        b.items.forEach((item) => {
          add(item.title);
          add(item.text);
        });
        break;
      case 'figures':
        add(b.title);
        b.items.forEach((item) => {
          add(item.name);
          add(item.role);
          add(item.text);
        });
        break;
      case 'keyTerms':
        add(b.title);
        b.items.forEach((item) => {
          add(item.term);
          add(item.text);
        });
        break;
      case 'links':
        add(b.title);
        b.items.forEach((item) => add(item.title));
        break;
      case 'overview':
        add(b.title);
        b.items.forEach((item) => add(item.label));
        break;
      case 'video':
        add(b.title);
        break;
      case 'image':
        add(b.caption);
        break;
      case 'svg':
      case 'interactive':
        add(b.caption);
        break;
      case 'table':
        add(b.title);
        b.headers.forEach(add);
        b.rows.forEach((row) => row.forEach(add));
        add(b.caption);
        break;
      case 'deepDive':
        // Seção recolhida opcional: não infla a estimativa de leitura padrão do bloco.
        break;
      case 'code':
        break;
    }
  }
  return words;
}

/** Minutos de leitura arredondados (0 = sem conteúdo). */
export function readingMinutes(blocks: ContentBlock[], wordsPerMinute = 200): number {
  const words = articleWordCount(blocks);
  if (words === 0 || wordsPerMinute <= 0) return 0;
  return Math.max(1, Math.round(words / wordsPerMinute));
}

/** Rótulo de parte da prova estilo freeCodeCamp, por posição (sem migração de dados). */
export function quizSection(index: number, total: number, locale: 'pt' | 'en'): string {
  if (total < 6) return locale === 'pt' ? 'Prova' : 'Exam';
  const third = total / 3;
  if (index < third) return locale === 'pt' ? 'Parte 1 · Fundamentos' : 'Part 1 · Foundations';
  if (index < third * 2) return locale === 'pt' ? 'Parte 2 · Aplicação' : 'Part 2 · Application';
  return locale === 'pt' ? 'Parte 3 · Armadilhas clássicas' : 'Part 3 · Classic traps';
}

export interface ArticleStep {
  /** Índice do heading no array já ordenado. */
  headingIndex: number;
  /** Intervalo [start, end) da etapa; a última inclui timeline/keyTerms/figures. */
  start: number;
  end: number;
  /** Nº da etapa (1-based), igual à numeração que o corpo desenha. */
  n: number;
  words: number;
  /** Minutos estimados da etapa (mínimo 1 quando há texto). */
  minutes: number;
}

/**
 * Divide o verbete ordenado em etapas delimitadas pelos headings. Usado pelo
 * trilho de leitura (tempo por etapa) e pelo modo foco (renderiza só uma).
 * A última etapa absorve os extras do fim (linha do tempo, conceitos, atores):
 * eles são o fecho natural do último degrau, não uma etapa própria.
 */
export function articleSteps(ordered: ContentBlock[], wordsPerMinute = 200): ArticleStep[] {
  const headings: number[] = [];
  ordered.forEach((b, i) => {
    if (b.type === 'heading') headings.push(i);
  });
  return headings.map((headingIndex, k) => {
    const start = headingIndex;
    const end = k + 1 < headings.length ? headings[k + 1] : ordered.length;
    const words = articleWordCount(ordered.slice(start, end));
    const minutes =
      words === 0 || wordsPerMinute <= 0 ? 0 : Math.max(1, Math.round(words / wordsPerMinute));
    return { headingIndex, start, end, n: k + 1, words, minutes };
  });
}

/**
 * Etapa de cada bloco no array ordenado (1-based; `null` antes do primeiro
 * heading). Mantém a numeração por headings usada pelo trilho fora do foco.
 */
export function stepOfBlock(ordered: ContentBlock[]): (number | null)[] {
  let n = 0;
  return ordered.map((b) => {
    if (b.type === 'heading') n += 1;
    return n === 0 ? null : n;
  });
}

/**
 * Seção do modo foco coeso (D6-A, 2026-12-27):
 * Em vez de fragmentar o verbete em 17 telas minúsculas, o modo foco mantém
 * exatamente as Etapas principais (headings 1..6) e absorve cada extra na
 * etapa em que ele faz sentido pedagógico:
 * - `overview` → aparece na Abertura (passo 0, nunca perdido);
 * - `timeline` e `figures` → fecham a Etapa 1 (História primeiro);
 * - `video` → fecha a Etapa 3 (Na prática);
 * - `callout` → fecha a última etapa (Etapa 6 · Exemplo guiado);
 * - `keyTerms` → omitido no foco como lista estática redundante (os mesmos
 *   termos viram o deck interativo de Cartões de memória no passo de Prática).
 */
export interface FocusSection {
  /** Nº 1-based da seção no modo foco. */
  n: number;
  kind: ContentBlock['type'];
  /** Rótulo já localizado e sem o prefixo "Etapa N — ". */
  title: string;
  start: number;
  end: number;
  minutes: number;
}

function focusSectionTitle(b: ContentBlock, locale: 'pt' | 'en'): string {
  switch (b.type) {
    case 'heading':
      return (b.text ?? '').replace(/^\s*(Etapa|Step)\s*\d+\s*[—–-]\s*/i, '');
    default:
      return tocLabel(b, locale);
  }
}

function targetStepForExtra(type: ContentBlock['type'], totalHeadings: number): number | null {
  if (totalHeadings <= 0) return null;
  switch (type) {
    case 'timeline':
    case 'figures':
      return 1;
    case 'video':
      return Math.min(3, totalHeadings);
    case 'callout':
      return totalHeadings;
    case 'keyTerms':
      return null;
    default:
      return totalHeadings;
  }
}

export function focusSections(
  ordered: ContentBlock[],
  locale: 'pt' | 'en' = 'pt',
  wordsPerMinute = 200
): FocusSection[] {
  const headings: number[] = [];
  ordered.forEach((b, i) => {
    if (b.type === 'heading') headings.push(i);
  });
  if (headings.length === 0) return [];

  const assigned = focusOfBlock(ordered, locale);
  return headings.map((h, k) => {
    const n = k + 1;
    const end = k + 1 < headings.length ? headings[k + 1] : ordered.length;
    const stepBlocks = ordered.filter((_, i) => assigned[i] === n);
    const words = articleWordCount(stepBlocks);
    const minutes =
      words === 0 || wordsPerMinute <= 0 ? 0 : Math.max(1, Math.round(words / wordsPerMinute));
    return {
      n,
      kind: ordered[h].type,
      title: focusSectionTitle(ordered[h], locale),
      start: h,
      end,
      minutes
    };
  });
}

/**
 * Índice 1-based da seção de foco de cada bloco:
 * - `overview` → `0` (Abertura);
 * - `lede` → `null` (já está no cabeçalho);
 * - `timeline`/`figures` → `1` (Etapa 1 · História);
 * - `video` → `min(3, totalHeadings)` (Etapa 3 · Na prática);
 * - `callout` → `totalHeadings` (Etapa 6 · Exemplo guiado);
 * - `keyTerms` → `null` no foco (substituído pelo deck interativo de Cartões).
 */
export function focusOfBlock(ordered: ContentBlock[], _locale: 'pt' | 'en' = 'pt'): (number | null)[] {
  const headings: number[] = [];
  ordered.forEach((b, i) => {
    if (b.type === 'heading') headings.push(i);
  });
  if (headings.length === 0) return ordered.map(() => null);

  const lastHeading = headings[headings.length - 1];
  const out: (number | null)[] = ordered.map(() => null);
  let cur = 0;
  for (let i = 0; i < ordered.length; i++) {
    const b = ordered[i];
    if (b.type === 'overview') {
      out[i] = 0;
      continue;
    }
    if (b.type === 'heading') {
      cur += 1;
      out[i] = cur;
      continue;
    }
    if (cur === 0) {
      out[i] = null;
      continue;
    }
    if (i > lastHeading && (b.type === 'timeline' || b.type === 'figures' || b.type === 'video' || b.type === 'callout' || b.type === 'keyTerms')) {
      out[i] = targetStepForExtra(b.type, headings.length);
    } else {
      out[i] = cur;
    }
  }
  return out;
}

export interface TryBeforePrompt {
  label: string;
  body: string;
}

const TRY_BEFORE_RE =
  /^(Tente antes de ler|Try (?:this |it )?before (?:you )?read(?:ing)?(?: on)?)\.\s+([\s\S]+)$/;

/** Separa o convite inicial de previsão ("Tente antes de ler." / "Try before you read."). */
export function splitTryBefore(text: string): TryBeforePrompt | null {
  const m = TRY_BEFORE_RE.exec(text.trim());
  if (!m) return null;
  return { label: m[1], body: m[2] };
}
