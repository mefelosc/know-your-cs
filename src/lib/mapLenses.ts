/**
 * LENTES DO MAPA VIVO — leituras puras sobre os 32 campos (Spec 1).
 *
 * As lentes são uma camada de leitura, não uma segunda ordem: a fonte da
 * jornada continua sendo `FIELDS` (campos + `unlockAfter`) em `fields.ts`.
 * Este módulo só classifica cada campo em Tronco, Ramos ou Matemática e
 * declara as ligações "Matemática just-in-time" — de `c1` para os campos
 * cujos blocos cobram a matemática ensinada em `c1`, sem virar porteira.
 *
 * - Tronco (17): a espinha de pré-requisitos que sustenta os demais —
 *   rampa, máquina, C/bancada, Python, algoritmos, SO, teoria/linguagens,
 *   redes e bancos de dados.
 * - Ramos (14): contextos construídos sobre o tronco — primeira geração,
 *   versionamento, segurança, engenharia/web/distribuídos/nuvem e as
 *   especializações da Parte 6, mais o fechamento.
 * - Matemática (`c1`): trilho paralelo desde o início; liga-se aos 8
 *   destinos de `MATH_JUST_IN_TIME_LINKS`.
 */
import { FIELDS } from './fields';

export type MapLens = 'all' | 'trunk' | 'branches' | 'math';

export type FieldCategory = 'math' | 'trunk' | 'branches';

/** Campo da Matemática: corre em paralelo desde o início (`unlockAfter: []`). */
export const MATH_FIELD_ID = 'c1';

/** Espinha da jornada: 17 campos que sustentam os Ramos. */
export const TRUNK_FIELD_IDS: readonly string[] = [
  'aprender-a-aprender',
  'contar-e-calcular',
  'logica-e-informacao',
  'mapa-do-predio',
  'eletricidade-ao-chip',
  'logica-digital',
  'programa-armazenado',
  'assembly-montador',
  'c-e-unix',
  'bancada',
  'c2',
  'c3',
  'c5',
  'c10',
  'c8',
  'c6',
  'c7'
];

/** Contextos e especializações sobre o tronco: 14 campos. */
export const BRANCH_FIELD_IDS: readonly string[] = [
  'primeira-geracao',
  'controle-versao',
  'c12',
  'c9',
  'c14',
  'c11',
  'c16',
  'c13',
  'c18',
  'c17',
  'mobile',
  'embarcados-iot',
  'computacao-quantica',
  'c15'
];

export interface MathLink {
  /** Sempre `c1` (a Matemática). */
  from: string;
  /** Campo destino que cobra a matemática de `c1`. */
  to: string;
  pt: string;
  en: string;
}

/**
 * Ligações Matemática just-in-time: de `c1` para os 8 campos onde um bloco
 * concreto cobra fração, função, contagem, probabilidade ou álgebra linear.
 * O texto é o porquê curto exibido na gaveta do Mapa Vivo.
 */
export const MATH_JUST_IN_TIME_LINKS: readonly MathLink[] = [
  {
    from: MATH_FIELD_ID,
    to: 'logica-e-informacao',
    pt: 'Boole, contagem e prova viram bits e códigos.',
    en: 'Boole, counting and proof become bits and codes.'
  },
  {
    from: MATH_FIELD_ID,
    to: 'c3',
    pt: 'Complexidade, recorrência e contagem medem cada algoritmo.',
    en: 'Complexity, recurrence and counting measure every algorithm.'
  },
  {
    from: MATH_FIELD_ID,
    to: 'c10',
    pt: 'Lógica, conjuntos e limites formais sustentam a teoria.',
    en: 'Logic, sets and formal limits underpin theory.'
  },
  {
    from: MATH_FIELD_ID,
    to: 'c12',
    pt: 'Aritmética modular e probabilidade sustentam a cifra.',
    en: 'Modular arithmetic and probability underpin the cipher.'
  },
  {
    from: MATH_FIELD_ID,
    to: 'c13',
    pt: 'Álgebra linear, probabilidade e otimização treinam o modelo.',
    en: 'Linear algebra, probability and optimization train the model.'
  },
  {
    from: MATH_FIELD_ID,
    to: 'c17',
    pt: 'Geometria, matrizes e seno/cosseno movem o pixel.',
    en: 'Geometry, matrices and sine/cosine move the pixel.'
  },
  {
    from: MATH_FIELD_ID,
    to: 'c18',
    pt: 'Vetores e paralelismo dividem o cálculo na GPU.',
    en: 'Vectors and parallelism split the work on the GPU.'
  },
  {
    from: MATH_FIELD_ID,
    to: 'computacao-quantica',
    pt: 'Probabilidade e álgebra linear descrevem o qubit.',
    en: 'Probability and linear algebra describe the qubit.'
  }
];

const TRUNK_SET = new Set<string>(TRUNK_FIELD_IDS);
const BRANCH_SET = new Set<string>(BRANCH_FIELD_IDS);
const MATH_DESTINATIONS = new Set<string>(MATH_JUST_IN_TIME_LINKS.map((l) => l.to));

/** Categoria de um campo; `undefined` para id fora de `FIELDS`. */
export function fieldCategory(id: string): FieldCategory | undefined {
  if (id === MATH_FIELD_ID) return 'math';
  if (TRUNK_SET.has(id)) return 'trunk';
  if (BRANCH_SET.has(id)) return 'branches';
  return undefined;
}

/**
 * Um campo é realçado na lente quando:
 * - `all`: sempre (campo conhecido);
 * - `trunk` / `branches`: a categoria é a da lente;
 * - `math`: é `c1` ou um dos 8 destinos just-in-time.
 * Ids desconhecidos nunca são realçados.
 */
export function isHighlightedInLens(id: string, lens: MapLens): boolean {
  const category = fieldCategory(id);
  if (category === undefined) return false;
  switch (lens) {
    case 'all':
      return true;
    case 'trunk':
      return category === 'trunk';
    case 'branches':
      return category === 'branches';
    case 'math':
      return id === MATH_FIELD_ID || MATH_DESTINATIONS.has(id);
  }
}

/**
 * Ligações just-in-time que envolvem um campo: em `c1`, todas as 8 saídas;
 * num destino, a ligação vinda da Matemática; nos demais, nenhuma.
 */
export function mathLinksForField(id: string): MathLink[] {
  if (id === MATH_FIELD_ID) return [...MATH_JUST_IN_TIME_LINKS];
  return MATH_JUST_IN_TIME_LINKS.filter((link) => link.to === id);
}

/** Destinos just-in-time de `c1`, na ordem declarada da prancha. */
export function mathLinkDestinations(): string[] {
  return MATH_JUST_IN_TIME_LINKS.map((link) => link.to);
}

/** Todos os ids classificados (Tronco + Ramos + Matemática), na ordem de `FIELDS`. */
export function classifiedFieldIds(): string[] {
  const classified = new Set<string>([MATH_FIELD_ID, ...TRUNK_FIELD_IDS, ...BRANCH_FIELD_IDS]);
  return FIELDS.map((f) => f.id).filter((id) => classified.has(id));
}
