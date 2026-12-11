import pt from './dados/index.pt.json';
import en from './dados/index.en.json';
import { FIELDS } from './fields';
import type { SlimArea, SlimBlock, TopicBundle, TopicPayload } from './types';
import type { Locale } from './i18n';

/**
 * Currículo LEVE: este módulo importa só o índice (id, título, capa, contagens).
 * O conteúdo pesado (verbete + quiz + recursos) vive em /dados/t/<id>.json e é
 * buscado sob demanda por `loadTopic` — antes, o currículo inteiro (8,3 MB) entrava
 * no bundle e era baixado em toda página.
 *
 * Fonte da verdade dos dados continua sendo `data/curriculum.{pt,en}.json`
 * (gerado por tools/apply_curriculum.py e fatiado por tools/split_curriculum.py).
 */

export function getAreas(locale: Locale): SlimArea[] {
  return (locale === 'pt' ? pt : en) as unknown as SlimArea[];
}

export function getArea(locale: Locale, id: string): SlimArea | undefined {
  return getAreas(locale).find((a) => a.id === id);
}

export interface OrderedBlock {
  area: SlimArea;
  block: SlimBlock;
  /** Posição na cadeia global (0 = começo absoluto). A ordem do JSON é a ordem do curso. */
  index: number;
  total: number;
  prev: { areaId: string; blockId: string; title: string } | null;
  next: { areaId: string; blockId: string; title: string } | null;
}

export function getBlock(locale: Locale, blockId: string): OrderedBlock | undefined {
  return getOrderedBlocks(locale).find((t) => t.block.id === blockId);
}

/** Cadeia única e sequencial no estilo faculdade/OSSU: a ordem do JSON é o pré-requisito. */
export function getOrderedBlocks(locale: Locale): OrderedBlock[] {
  const areas = getAreas(locale);
  const flat: { area: SlimArea; block: SlimBlock }[] = [];
  for (const area of areas) for (const block of area.blocks) flat.push({ area, block });
  return flat.map(({ area, block }, index) => ({
    area,
    block,
    index,
    total: flat.length,
    prev: index > 0 ? { areaId: flat[index - 1].area.id, blockId: flat[index - 1].block.id, title: flat[index - 1].block.title } : null,
    next: index + 1 < flat.length ? { areaId: flat[index + 1].area.id, blockId: flat[index + 1].block.id, title: flat[index + 1].block.title } : null
  }));
}

export function orderedBlockIds(locale: Locale): string[] {
  return getOrderedBlocks(locale).map((t) => t.block.id);
}

/**
 * Itens de conteúdo por bloco que contam como "vistos" (vídeos + leituras).
 * Livros NÃO entram (2026-12-11): livro é referência do campo (tema único),
 * não do bloco — ver `loadFieldBooks` e a seção "Livros do campo".
 * O `nb` do índice continua existindo (dado), só não pesa mais no checklist.
 */
export function resourceCounts(locale: Locale): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const { block } of getOrderedBlocks(locale)) {
    counts[block.id] = block.nv + block.nr;
  }
  return counts;
}

/* ------------------------------------------------------------------ *
 * Livros por campo: /dados/field-books.json (gerado pelo split),     *
 * deduplicados por (título, autor) com refs aos blocos que os citam. *
 * ------------------------------------------------------------------ */

export interface FieldBookRef {
  blockId: string;
  chapter: string;
  desc: string;
}

export interface FieldBook {
  title: string;
  author: string;
  url: string;
  refs: FieldBookRef[];
}

/** campo → idioma → livros daquele tema (sem repetição entre blocos). */
export type FieldBooksFile = Record<string, Record<Locale, FieldBook[]>>;

const fieldBooksCache = new Map<string, Promise<FieldBooksFile>>();

/** Arquivo único (~centenas de KB) com os livros de todos os campos, por idioma. */
export function loadFieldBooks(fetchFn: typeof fetch = fetch): Promise<FieldBooksFile> {
  const hit = fieldBooksCache.get('all');
  if (hit) return hit;
  const p = fetchFn('/dados/field-books.json').then((r) => {
    if (!r.ok) throw new Error(`field-books: HTTP ${r.status}`);
    return r.json() as Promise<FieldBooksFile>;
  });
  fieldBooksCache.set('all', p);
  p.catch(() => fieldBooksCache.delete('all'));
  return p;
}

/* ------------------------------------------------------------------ *
 * Payload sob demanda: verbete + quiz + recursos de UM bloco (pt+en).
 * Guardado em cache de módulo — trocar de idioma não refaz a requisição.
 * ------------------------------------------------------------------ */

const cache = new Map<string, Promise<TopicBundle>>();

/** URL do payload do bloco (arquivo estático gerado por tools/split_curriculum.py). */
export function topicUrl(blockId: string): string {
  return `/dados/t/${blockId}.json`;
}

/** Promise do payload (pt+en) do bloco, com cache. */
export function loadTopic(blockId: string, fetchFn: typeof fetch = fetch): Promise<TopicBundle> {
  const hit = cache.get(blockId);
  if (hit) return hit;
  const p = fetchFn(topicUrl(blockId)).then((r) => {
    if (!r.ok) throw new Error(`tópico ${blockId}: HTTP ${r.status}`);
    return r.json() as Promise<TopicBundle>;
  });
  cache.set(blockId, p);
  p.catch(() => cache.delete(blockId)); // falhou: não envenena o cache
  return p;
}

/** Recorte por idioma do payload já carregado. */
export function payloadFor(bundle: TopicBundle | null, locale: Locale): TopicPayload | null {
  if (!bundle) return null;
  return bundle[locale] ?? null;
}

/** Níveis do atlas: Intro (o alicerce) → Core (obrigatório) → Avançado (eletivas). Ordem bottom-up, sem atalho. */
export type LevelId = 'intro' | 'core' | 'avancado';

export interface LevelMeta {
  id: LevelId;
  fieldIds: string[];
  pt: { name: string; tagline: string; prereq: string };
  en: { name: string; tagline: string; prereq: string };
}

/** Campos de um degrau, na ordem da jornada (fonte: `level` declarado em FIELDS). */
function fieldsOfLevel(id: LevelId): string[] {
  return FIELDS.filter((f) => f.level === id).map((f) => f.id);
}

export const LEVELS: LevelMeta[] = [
  {
    id: 'intro',
    fieldIds: fieldsOfLevel('intro'),
    pt: {
      name: 'Intro: o alicerce',
      tagline: 'A base antes do resto: método, contagem, lógica, a máquina por dentro, C e a bancada antes do primeiro Python.',
      prereq: 'Sem pré-requisito. Comece pelo Campo 0; a matemática pode correr em paralelo e os campos seguintes esperam o anterior.'
    },
    en: {
      name: 'Intro: bedrock',
      tagline: 'The base before the rest: method, counting, logic, the machine inside, C and the workbench before the first Python.',
      prereq: 'No prerequisites. Start at Field 0; mathematics can run in parallel and each following field waits for the previous one.'
    }
  },
  {
    id: 'core',
    fieldIds: fieldsOfLevel('core'),
    pt: {
      name: 'Core: obrigatório',
      tagline: 'O núcleo que todo graduando cursa: algoritmos, teoria, linguagens, SO, versionamento, redes, dados e segurança.',
      prereq: 'Intro concluído (ou equivalente).'
    },
    en: {
      name: 'Core: required',
      tagline: 'The nucleus every major takes: algorithms, theory, languages, OS, version control, networks, data and security.',
      prereq: 'Intro done (or equivalent).'
    }
  },
  {
    id: 'avancado',
    fieldIds: fieldsOfLevel('avancado'),
    pt: {
      name: 'Avançado: eletivas',
      tagline: 'Aprofunde por interesse: engenharia, web, distribuídos, cloud, IA, GPUs, gráficos, embarcados, mobile, computação quântica e o fechamento da jornada.',
      prereq: 'Core concluído (Segurança fecha o núcleo). Escolha pela curiosidade, ou pela vaga.'
    },
    en: {
      name: 'Advanced: electives',
      tagline: 'Go deep by interest: engineering, web, distributed systems, cloud, AI, GPUs, graphics, embedded, mobile, quantum computing and the closing of the journey.',
      prereq: 'Core done (Security closes the nucleus). Pick by curiosity, or by the job post.'
    }
  }
];

/** Áreas de um nível, na ordem do currículo. */
export function areasByLevel(locale: Locale, levelId: LevelId): SlimArea[] {
  const meta = LEVELS.find((l) => l.id === levelId)!;
  return getAreas(locale).filter((a) => meta.fieldIds.includes(a.id));
}

/** ID estável do item de conteúdo para marcar como visto: `${blockId}#${i}` (ordem: vídeos, leituras, livros). */
export function resourceId(blockId: string, i: number): string {
  return `${blockId}#${i}`;
}

// IDs estáveis (iguais em pt/en) para prerender
export function allAreaIds(): string[] {
  return (pt as unknown as SlimArea[]).map((a) => a.id);
}

export function allBlockIds(): string[] {
  return (pt as unknown as SlimArea[]).flatMap((a) => a.blocks.map((t) => t.id));
}
