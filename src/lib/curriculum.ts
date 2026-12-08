import pt from './dados/index.pt.json';
import en from './dados/index.en.json';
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

/** Quantidade de itens de conteúdo por bloco (vídeos + leituras + livros). Vem das contagens do índice. */
export function resourceCounts(locale: Locale): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const { block } of getOrderedBlocks(locale)) {
    counts[block.id] = block.nv + block.nr + block.nb;
  }
  return counts;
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

export const LEVELS: LevelMeta[] = [
  {
    id: 'intro',
    fieldIds: ['c0', 'c1', 'c2'],
    pt: {
      name: 'Intro: o alicerce',
      tagline: 'A base antes do resto: pré-requisitos, matemática e programação, na ordem que sustenta tudo o que vem depois.',
      prereq: 'Sem pré-requisito. Comece pelo Campo 0; a matemática pode correr em paralelo e o Campo 2 espera a rampa.'
    },
    en: {
      name: 'Intro: bedrock',
      tagline: 'The base before the rest: prerequisites, mathematics and programming, in the order that holds up everything after.',
      prereq: 'No prerequisites. Start at Field 0; mathematics can run in parallel and Field 2 waits for the ramp.'
    }
  },
  {
    id: 'core',
    fieldIds: ['c4', 'c4b', 'c3', 'c5', 'c10', 'c8', 'c6', 'c7', 'c9', 'c11', 'c12'],
    pt: {
      name: 'Core: obrigatório',
      tagline: 'O núcleo que todo graduando cursa: sistemas digitais, arquitetura e C, algoritmos, SO, teoria, linguagens, redes, dados, engenharia, distribuídos e segurança.',
      prereq: 'Intro concluído (ou equivalente).'
    },
    en: {
      name: 'Core: required',
      tagline: 'The nucleus every major takes: digital systems, architecture and C, algorithms, OS, theory, languages, networks, data, engineering, distributed and security.',
      prereq: 'Intro done (or equivalent).'
    }
  },
  {
    id: 'avancado',
    fieldIds: ['c14', 'c16', 'c13', 'c18', 'c17', 'c15'],
    pt: {
      name: 'Avançado: eletivas',
      tagline: 'Aprofunde por interesse: aplicações web, cloud, IA, GPUs e gráficos abrem juntas ao fechar o núcleo.',
      prereq: 'Core concluído (Segurança fecha o núcleo). Escolha pela curiosidade, ou pela vaga.'
    },
    en: {
      name: 'Advanced: electives',
      tagline: 'Go deep by interest: web applications, cloud, AI, GPUs and graphics open together once the core closes.',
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
