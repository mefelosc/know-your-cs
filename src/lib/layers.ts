/**
 * ANDARES DO PRÉDIO (metodologia v3, §5.1) — leituras puras para a UI.
 *
 * `layer` é o andar, não a dificuldade: um bloco de SO mora no 5 mesmo sendo
 * mais fácil que um de compiladores no 3. A lei do degrau exige
 * `layer(pai) ≤ layer(filho)` em `requires`, então o andar serve para duas
 * perguntas da interface:
 *
 * 1. onde este bloco vive (`layerMeta`, `layerName`);
 * 2. quais blocos estão imediatamente abaixo e podem ser abertos agora
 *    (`blocksBelow` — o "↓ desça um nível" do movimento 4).
 *
 * `asOf` também é fiscalizado aqui: conteúdo perecível carrega a data do
 * carimbo e a UI precisa saber se ele já venceu. Tudo puro, sem store, sem
 * currículo importado: os testes montam catálogos sintéticos.
 */
import type { BlockKind } from './types';

/** Andar do prédio: 0 física → 7 aplicação (docs/metodologia-v3.md §5.1). */
export interface LayerMeta {
  /** 0..7 */
  layer: number;
  pt: { name: string; hint: string };
  en: { name: string; hint: string };
}

/**
 * As 8 camadas, do silício à fronteira. O nome é o do andar que o aluno vê na
 * ficha; o `hint` é a frase curta que explica o que mora ali.
 */
export const LAYERS: LayerMeta[] = [
  {
    layer: 0,
    pt: { name: 'Silício e física', hint: 'Transistor, válvula, sinal elétrico: o chão que não se constrói no navegador.' },
    en: { name: 'Silicon and physics', hint: 'Transistor, vacuum tube, electric signal: the floor you do not build in a browser.' }
  },
  {
    layer: 1,
    pt: { name: 'Portas e lógica', hint: 'Boole, portas, bits: a lógica que vira peça.' },
    en: { name: 'Gates and logic', hint: 'Boole, gates, bits: logic that becomes a part.' }
  },
  {
    layer: 2,
    pt: { name: 'Arquitetura e CPU', hint: 'Somador, ULA, registrador, memória: o circuito que guarda e calcula.' },
    en: { name: 'Architecture and CPU', hint: 'Adder, ALU, register, memory: the circuit that stores and computes.' }
  },
  {
    layer: 3,
    pt: { name: 'Assembly e máquina', hint: 'ISA, código de máquina, boot: o que a CPU obedece.' },
    en: { name: 'Assembly and machine', hint: 'ISA, machine code, boot: what the CPU obeys.' }
  },
  {
    layer: 4,
    pt: { name: 'SO, runtime e compilador', hint: 'Processo, arquivo, chamada de sistema e o compilador que traduz.' },
    en: { name: 'OS, runtime and compiler', hint: 'Process, file, system call and the compiler that translates.' }
  },
  {
    layer: 5,
    pt: { name: 'Redes e dados', hint: 'Pacote, protocolo, tabela e índice: a máquina conversando e lembrando.' },
    en: { name: 'Networks and data', hint: 'Packet, protocol, table and index: the machine talking and remembering.' }
  },
  {
    layer: 6,
    pt: { name: 'Aplicação, web e engenharia', hint: 'Serviço, time, deploy: software com gente em volta.' },
    en: { name: 'Application, web and engineering', hint: 'Service, team, deploy: software with people around it.' }
  },
  {
    layer: 7,
    pt: { name: 'IA, gráficos e fronteira', hint: 'Modelo, GPU, pixel: o andar mais alto, onde a fronteira se move.' },
    en: { name: 'AI, graphics and frontier', hint: 'Model, GPU, pixel: the top floor, where the frontier moves.' }
  }
];

/** Rótulo dos 5 tipos de bloco (docs/metodologia-v3.md §4). */
export const BLOCK_KINDS: BlockKind[] = ['ideia', 'mecanismo', 'ferramenta', 'teoria', 'projeto'];

const KIND_LABELS: Record<BlockKind, { pt: string; en: string }> = {
  ideia: { pt: 'Ideia', en: 'Idea' },
  mecanismo: { pt: 'Mecanismo', en: 'Mechanism' },
  ferramenta: { pt: 'Ferramenta', en: 'Tool' },
  teoria: { pt: 'Teoria', en: 'Theory' },
  projeto: { pt: 'Projeto', en: 'Project' }
};

/** As 7 Partes da Jornada (docs/metodologia-v3.md §5). Nome curto de UI. */
const PART_LABELS: Record<number, { pt: string; en: string }> = {
  0: { pt: 'Antes da máquina', en: 'Before the machine' },
  1: { pt: 'Construir a máquina', en: 'Building the machine' },
  2: { pt: 'Falar com a máquina', en: 'Talking to the machine' },
  3: { pt: 'Pensar como cientista', en: 'Thinking like a scientist' },
  4: { pt: 'Por baixo de tudo', en: 'Underneath everything' },
  5: { pt: 'Software com gente e em escala', en: 'Software with people, at scale' },
  6: { pt: 'Especializações e fechamento', en: 'Specializations and closure' }
};

export type Locale = 'pt' | 'en';

/** Metadados de uma camada; `null` para ausente/fora de 0–7 (nunca lança). */
export function layerMeta(layer: number | undefined | null): LayerMeta | null {
  if (layer === undefined || layer === null) return null;
  return LAYERS.find((l) => l.layer === layer) ?? null;
}

/** Nome da camada no idioma pedido; string vazia quando o andar não existe. */
export function layerName(layer: number | undefined | null, locale: Locale): string {
  const meta = layerMeta(layer);
  return meta ? meta[locale].name : '';
}

/** `Camada 3` / `Layer 3`; vazio quando não há andar. */
export function layerLabel(layer: number | undefined | null, locale: Locale): string {
  if (layer === undefined || layer === null) return '';
  return locale === 'pt' ? `Camada ${layer}` : `Layer ${layer}`;
}

/** Rótulo do tipo de bloco; vazio quando ausente (bloco ainda não migrado). */
export function kindLabel(kind: BlockKind | undefined | null, locale: Locale): string {
  if (!kind) return '';
  const label = KIND_LABELS[kind];
  return label ? label[locale] : '';
}

/** `Parte 2 · Falar com a máquina`; vazio quando a parte é desconhecida. */
export function partLabel(part: number | undefined | null, locale: Locale): string {
  if (part === undefined || part === null) return '';
  const label = PART_LABELS[part];
  if (!label) return '';
  const n = locale === 'pt' ? `Parte ${part}` : `Part ${part}`;
  return `${n} · ${label[locale]}`;
}

/** Partes efetivamente presentes num recorte de blocos, em ordem crescente. */
export function partsInBlocks(blocks: readonly { part?: number }[]): number[] {
  const seen = new Set<number>();
  for (const block of blocks) {
    if (block.part !== undefined && PART_LABELS[block.part]) seen.add(block.part);
  }
  return [...seen].sort((a, b) => a - b);
}

/**
 * Campos que contêm ao menos um bloco da Parte pedida.
 * `fields` só precisa de `id` + `blockIds` (FieldMeta satisfaz), então o
 * helper não importa `fields.ts` e não cria ciclo.
 */
export function fieldIdsInPart(
  fields: readonly { id: string; blockIds: string[] }[],
  partById: Record<string, number | undefined>,
  part: number
): string[] {
  return fields
    .filter((field) => field.blockIds.some((id) => partById[id] === part))
    .map((field) => field.id);
}

/** Forma mínima de um bloco para o mapa de camadas (SlimBlock satisfaz). */
export interface LayerBlock {
  id: string;
  title?: string;
  layer?: number;
  requires?: string[];
}

export interface BelowResult<B extends LayerBlock> {
  /** Blocos imediatamente abaixo, na ordem de `requires` (ou da camada). */
  blocks: B[];
  /** `requires` que ficam no MESMO andar (o bloco afina, não desce). */
  sameLayer: B[];
  /** Andar do bloco analisado (null quando ausente). */
  targetLayer: number | null;
  /** Andar dos blocos devolvidos (null quando não há andar declarado). */
  level: number | null;
  /** true = todos os devolvidos estão exatamente um andar abaixo. */
  direct: boolean;
}

/**
 * "↓ Desça um nível": quais blocos abrem o andar de baixo deste bloco.
 *
 * Regra (lei do degrau): entre os `requires` do bloco, ficam os que estão
 * **exatamente um andar abaixo**; se nenhum estiver, cai no andar mais alto
 * ainda abaixo dele (o vizinho mais próximo) e marca `direct: false`, para a
 * UI dizer "base mais próxima" em vez de mentir que é o andar de baixo.
 * Bloco sem `requires` devolve lista vazia — não inventamos aresta.
 */
export function blocksBelow<B extends LayerBlock>(block: LayerBlock, catalog: readonly B[]): BelowResult<B> {
  const targetLayer = block.layer ?? null;
  const byId = new Map(catalog.map((candidate) => [candidate.id, candidate]));
  const parents = (block.requires ?? [])
    .filter((id) => id !== block.id)
    .map((id) => byId.get(id))
    .filter((candidate): candidate is B => candidate !== undefined);

  if (parents.length === 0) {
    return { blocks: [], sameLayer: [], targetLayer, level: null, direct: false };
  }

  if (targetLayer === null) {
    const known = parents.map((parent) => parent.layer).filter((l): l is number => l !== undefined);
    return {
      blocks: parents,
      sameLayer: [],
      targetLayer,
      level: known.length ? Math.min(...known) : null,
      direct: false
    };
  }

  const sameLayer = parents.filter((parent) => parent.layer === targetLayer);
  const direct = parents.filter((parent) => parent.layer === targetLayer - 1);
  if (direct.length) return { blocks: direct, sameLayer, targetLayer, level: targetLayer - 1, direct: true };

  const lower = parents.filter((parent) => parent.layer !== undefined && parent.layer < targetLayer);
  if (!lower.length) return { blocks: [], sameLayer, targetLayer, level: null, direct: false };
  const nearest = Math.max(...lower.map((parent) => parent.layer as number));
  return {
    blocks: lower.filter((parent) => parent.layer === nearest),
    sameLayer,
    targetLayer,
    level: nearest,
    direct: false
  };
}

/** `YYYY-MM` válido (mês 1–12, ano de 4 dígitos). */
export function parseAsOf(asOf: string | undefined | null): { year: number; month: number } | null {
  if (!asOf) return null;
  const match = /^(\d{4})-(\d{2})$/.exec(asOf.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (year < 1900 || month < 1 || month > 12) return null;
  return { year, month };
}

/** Meses entre o carimbo e `now` (negativo = carimbo no futuro). */
export function monthsSinceAsOf(asOf: string | undefined | null, now: Date = new Date()): number | null {
  const parsed = parseAsOf(asOf);
  if (!parsed) return null;
  return (now.getUTCFullYear() - parsed.year) * 12 + (now.getUTCMonth() + 1 - parsed.month);
}

export type AsOfStatus = 'fresco' | 'vencido' | 'futuro' | 'invalido' | 'ausente';

/**
 * Validade do carimbo (lei 5): formato `YYYY-MM`, idade ≤ `maxMonths` e nunca
 * no futuro. `ausente` não é erro — bloco perecível ainda não carimbado.
 */
export function asOfStatus(
  asOf: string | undefined | null,
  now: Date = new Date(),
  maxMonths = 12
): AsOfStatus {
  if (!asOf) return 'ausente';
  const months = monthsSinceAsOf(asOf, now);
  if (months === null) return 'invalido';
  if (months < 0) return 'futuro';
  return months <= maxMonths ? 'fresco' : 'vencido';
}

/** Atalho booleano para a UI: o carimbo ainda vale? */
export function isAsOfFresh(asOf: string | undefined | null, now: Date = new Date(), maxMonths = 12): boolean {
  return asOfStatus(asOf, now, maxMonths) === 'fresco';
}
