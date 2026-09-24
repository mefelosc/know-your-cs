export interface QuizQuestion {
  id: string;
  question: string;
  /** multiple = 4 opções (default quando ausente, legado); visual/editing usam options+correctIndex. */
  kind?: 'multiple' | 'ordering' | 'match' | 'visual' | 'editing';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  /** Dica nível 1 (2.4): keyTerm relacionado. Nível 2 = 1ª frase da explanation. */
  /** ordering: ORDEM CORRETA (player embaralha com seed do qid, igual pt/en). */
  items?: string[];
  /** match: pares com id estável (embaralha com seed do qid). */
  pairs?: { id: string; left: string; right: string }[];
  /** visual: imagem do enunciado (Commons verificada). */
  image?: { src: string; alt: string; credit?: string; creditUrl?: string };
  /** editing: código com 1 linha errada (opções = correções). */
  code?: string;
  language?: string;
}

/** Nível de profundidade (§6): 1 Fácil → 2 Normal → 3 Difícil → 4 Hardcore. */
export type DepthLevel = 1 | 2 | 3 | 4;

/** Camada mínima para exibir o bloco (§6): ausente = superfície, visível em todos. */
export interface BlockDepth {
  minDepth?: DepthLevel;
}

export type ContentBlock =
  | ({ type: 'lede'; text: string } & BlockDepth)
  | ({ type: 'heading'; text: string } & BlockDepth)
  | ({ type: 'paragraph'; text: string } & BlockDepth)
  | ({ type: 'list'; ordered?: boolean; items: string[] } & BlockDepth)
  | ({ type: 'image'; src: string; alt: string; caption: string; credit?: string; creditUrl?: string } & BlockDepth)
  | ({ type: 'video'; youtubeId: string; title: string } & BlockDepth)
  | ({ type: 'callout'; title?: string; text: string } & BlockDepth)
  | ({ type: 'code'; language?: string; code: string } & BlockDepth)
  | ({ type: 'timeline'; title?: string; items: { year: string; title: string; text: string }[] } & BlockDepth)
  | ({ type: 'figures'; title?: string; items: FigureItem[] } & BlockDepth)
  | ({ type: 'keyTerms'; title?: string; items: { term: string; text: string }[] } & BlockDepth)
  | ({ type: 'links'; title?: string; items: { title: string; url: string }[] } & BlockDepth)
  /** Diagrama inline (código do app, tema-aware) — exceção à regra Commons. */
  | ({ type: 'svg'; id: string; alt: string; caption?: string } & BlockDepth)
  /** Simulação interativa (registry de playgrounds). */
  | ({ type: 'interactive'; id: string; title: string; caption?: string } & BlockDepth)
  /** Mapa mental do bloco (P2): grade compacta antes do lede. */
  | ({ type: 'overview'; title?: string; items: OverviewItem[] } & BlockDepth);

export interface FigureItem {
  name: string;
  years?: string;
  role: string;
  text: string;
  src?: string;
  alt?: string;
  credit?: string;
  creditUrl?: string;
}

export interface OverviewItem {
  label: string;
  kind: 'term' | 'image' | 'year';
  value?: string;
  src?: string;
  alt?: string;
}

export interface BlockCover {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  creditUrl?: string;
}

export interface BlockResource {
  title: string;
  url: string;
  meta?: string;
  /** Uma linha: o que este recurso cobre e por que vale o tempo. */
  desc?: string;
  /** Capa explícita (playlists/canais não têm thumb automática). */
  thumb?: string;
}

export interface BlockBook {
  title: string;
  author: string;
  chapter: string;
  url?: string;
  /** Uma linha: o que estes capítulos entregam. */
  desc?: string;
}

export interface Block {
  id: string;
  areaId: string;
  title: string;
  why: string;
  explainPrompt: string;
  /** Pré-requisitos explícitos (§4): ids de blocos, máx 3. Vazio = ponto de partida. */
  requires?: string[];
  /** 1 frase: o que este bloco usa dos pré-reqs (§4). Localizada por arquivo. */
  buildsOn?: string;
  /** Profundidade (§6): 1 Fácil → 4 Hardcore. Default 2 (Normal). */
  depth?: DepthLevel;
  /** Lição estilo wiki (blocos). Ausente = bloco ainda sem lição escrita. */
  content?: ContentBlock[];
  /** Imagem de capa do verbete (16:9). Ausente = bloco ainda sem capa. */
  cover?: BlockCover;
  videos: BlockResource[];
  readings: BlockResource[];
  books: BlockBook[];
  quiz: QuizQuestion[];
}

export interface Area {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  description: string;
  blocks: Block[];
}

export type SelfCheck = 'yes' | 'maybe' | 'no';

/** Bloco do índice leve: tudo do bloco, MENOS content/quiz/listas de recursos. */
export interface SlimBlock {
  id: string;
  areaId: string;
  title: string;
  why: string;
  explainPrompt: string;
  requires?: string[];
  buildsOn?: string;
  depth?: DepthLevel;
  cover?: BlockCover;
  /** Contagens dos recursos (nv/nr/nb) e do quiz (nq) — o progresso usa contagens, não as listas. */
  nv: number;
  nr: number;
  nb: number;
  nq: number;
}

export interface SlimArea extends Omit<Area, 'blocks'> {
  blocks: SlimBlock[];
}

/** Payload pesado do bloco, carregado sob demanda de /dados/t/<id>.json (pt e en juntos). */
export interface TopicPayload {
  content: ContentBlock[];
  quiz: QuizQuestion[];
  videos: BlockResource[];
  readings: BlockResource[];
  books: BlockBook[];
}

export interface TopicBundle {
  pt: TopicPayload;
  en: TopicPayload;
}

export interface ProgressState {
  quizBest: Record<string, number>; // blockId -> best score 0..100
  selfCheck: Record<string, SelfCheck>;
  viewed: Record<string, true>; // `${blockId}#${resourceIndex}` -> visto
  /** Tentativas de quiz por bloco; ausência em dados antigos = 0. */
  tries?: Record<string, number>;
}
