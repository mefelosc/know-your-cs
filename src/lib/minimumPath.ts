/**
 * Lógica pura do Caminho Essencial (P1):
 * - Extração de `deepDive` para a gaveta única "Aprofundar mais";
 * - Deduplicação do vídeo inline (Etapa 3) contra `ResourceCards`;
 * - Particionamento entre leitura principal (1 página) e recursos extras
 *   preservando `idx` original (contrato de `kyc-progress-v2.viewed`);
 * - Prioridade da prática essencial;
 * - Livros-base vs extras por campo (`data/field-essentials.json`).
 */
import fieldEssentialsRaw from '../../data/field-essentials.json';
import type { ContentBlock, OpenModelAnswer } from './types';
import type { FieldBook } from './curriculum';
import type { Locale } from './i18n';
import { focusOfBlock, focusSections } from './article';
import { youtubeIdFromUrl } from './media';

export interface EssentialBookRef {
  title: string;
  author: string;
  role: string;
}

export interface FieldEssentialEntry {
  coreBooks: EssentialBookRef[];
  courseTitle: string;
  courseUrl: string;
}

export type FieldEssentialsFile = Record<string, Record<Locale, FieldEssentialEntry>>;

const FIELD_ESSENTIALS = fieldEssentialsRaw as unknown as FieldEssentialsFile;

export interface MinimumPathResourceItem {
  kind: 'video' | 'reading' | 'book';
  title: string;
  url?: string;
  meta?: string;
  desc?: string;
  thumb?: string;
  idx: number;
}

export interface ExtractedDeepDive {
  step: number | null;
  stepTitle: string;
  block: Extract<ContentBlock, { type: 'deepDive' }>;
}

/** IDs do YouTube já embutidos no corpo do verbete (Etapa 3). */
export function inlineVideoIds(ordered: ContentBlock[]): Set<string> {
  const ids = new Set<string>();
  for (const b of ordered) {
    if (b.type === 'video' && b.youtubeId) ids.add(b.youtubeId);
  }
  return ids;
}

/** Coleta todos os `deepDive` do verbete preservando a etapa de origem. */
export function extractDeepDives(ordered: ContentBlock[], locale: Locale = 'pt'): ExtractedDeepDive[] {
  const stepMap = focusOfBlock(ordered, locale);
  const secs = focusSections(ordered, locale);
  const titleByStep = new Map(secs.map((s) => [s.n, s.title] as const));
  const out: ExtractedDeepDive[] = [];
  for (let i = 0; i < ordered.length; i++) {
    const b = ordered[i];
    if (b.type !== 'deepDive') continue;
    const step = stepMap[i] ?? null;
    out.push({
      step,
      stepTitle: step ? (titleByStep.get(step) ?? '') : '',
      block: b
    });
  }
  return out;
}

/**
 * Separa a 1 leitura principal online dos demais recursos sem alterar `idx`
 * (preserva `${blockId}#${idx}` no progresso local) e remove da lista extra
 * qualquer vídeo cuja ID já esteja embutida no verbete.
 */
export function partitionResources<T extends MinimumPathResourceItem>(
  resources: T[],
  readingUrl: string | undefined,
  embeddedYtIds: Set<string> = new Set()
): { primaryReading: T | null; extraResources: T[] } {
  const deduped = resources.filter((r) => {
    if (r.kind !== 'video' || !r.url) return true;
    const yt = youtubeIdFromUrl(r.url);
    return !yt || !embeddedYtIds.has(yt);
  });

  let primary: T | null = null;
  if (readingUrl) {
    primary = deduped.find((r) => r.kind === 'reading' && r.url === readingUrl) ?? null;
  }
  if (!primary) {
    primary = deduped.find((r) => r.kind === 'reading' && !(r.url ?? '').includes('wikipedia.org'))
      ?? deduped.find((r) => r.kind === 'reading')
      ?? null;
  }

  const extraResources = primary
    ? deduped.filter((r) => r.idx !== primary!.idx)
    : deduped;

  return { primaryReading: primary, extraResources };
}

export type EssentialPracticeKind = 'rebuild' | 'interactive' | 'project' | 'explain' | 'none';

export function selectEssentialPractice(opts: {
  hasRebuild: boolean;
  isPreCodeJsRebuild: boolean;
  hasInteractive: boolean;
  hasProject: boolean;
  hasExplain: boolean;
}): EssentialPracticeKind {
  if (opts.hasRebuild && !opts.isPreCodeJsRebuild) return 'rebuild';
  if (opts.hasInteractive) return 'interactive';
  if (opts.hasProject) return 'project';
  if (opts.hasExplain) return 'explain';
  if (opts.hasRebuild) return 'rebuild';
  return 'none';
}

export function countDeepenItems(opts: {
  deepDiveCount: number;
  extraResourceCount: number;
  hasFlashcards: boolean;
  hasMastery: boolean;
  hasMathTrack: boolean;
  hasFieldBookRef: boolean;
  hasNotes: boolean;
  hasMarginalia: boolean;
  hasProjectInDrawer: boolean;
}): number {
  return (
    opts.deepDiveCount +
    opts.extraResourceCount +
    (opts.hasFlashcards ? 1 : 0) +
    (opts.hasMastery ? 1 : 0) +
    (opts.hasMathTrack ? 1 : 0) +
    (opts.hasFieldBookRef ? 1 : 0) +
    (opts.hasNotes ? 1 : 0) +
    (opts.hasMarginalia ? 1 : 0) +
    (opts.hasProjectInDrawer ? 1 : 0)
  );
}

export function getFieldEssentials(fieldId: string, locale: Locale): FieldEssentialEntry | null {
  return FIELD_ESSENTIALS[fieldId]?.[locale] ?? null;
}

export function getAllFieldEssentials(): FieldEssentialsFile {
  return FIELD_ESSENTIALS;
}

export interface CoreFieldBookItem {
  coreIdx: number;
  role: string;
  book: FieldBook;
}

/**
 * Separa `field-books.json[fieldId][locale]` nos livros-base destacados
 * (preservando a ordem de `coreBooks` para alinhar `bookProgress`) e extras.
 */
export function splitFieldBooks(
  fieldId: string,
  books: FieldBook[],
  locale: Locale
): { core: CoreFieldBookItem[]; extra: FieldBook[] } {
  const entry = getFieldEssentials(fieldId, locale);
  if (!entry || !entry.coreBooks.length || !books.length) {
    return { core: [], extra: books };
  }
  const matched = new Set<string>();
  const core: CoreFieldBookItem[] = [];
  entry.coreBooks.forEach((cb, coreIdx) => {
    const key = `${cb.title.trim().toLowerCase()}||${cb.author.trim().toLowerCase()}`;
    const found = books.find(
      (b) => `${b.title.trim().toLowerCase()}||${b.author.trim().toLowerCase()}` === key
    );
    if (found) {
      matched.add(key);
      core.push({ coreIdx, role: cb.role, book: found });
    }
  });
  const extra = books.filter(
    (b) => !matched.has(`${b.title.trim().toLowerCase()}||${b.author.trim().toLowerCase()}`)
  );
  return { core, extra };
}

export function isValidModelAnswer(ans: OpenModelAnswer | null | undefined): ans is OpenModelAnswer {
  return Boolean(
    ans &&
      typeof ans.summary === 'string' &&
      ans.summary.trim().length > 0 &&
      Array.isArray(ans.criteria) &&
      ans.criteria.length === 3 &&
      ans.criteria.every((c) => typeof c === 'string' && c.trim().length > 0)
  );
}
