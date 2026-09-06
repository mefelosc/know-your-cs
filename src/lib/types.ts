export interface QuizQuestion {
  id: string;
  question: string;
  /** multiple = 4 opções (default quando ausente, legado); visual/editing usam options+correctIndex. */
  kind?: 'multiple' | 'ordering' | 'match' | 'visual' | 'editing';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  /** Dica nível 1 (2.4): keyTerm relacionado. Nível 2 = 1ª frase da explanation. */
  hint?: string;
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
  | ({ type: 'keyTerms'; title?: string; items: { term: string; definition: string }[] } & BlockDepth)
  | ({ type: 'figures'; title?: string; items: FigureItem[] } & BlockDepth)
  /** Diagrama inline (código do app, tema-aware) — exceção à regra Commons. */
  | ({ type: 'svg'; id: string; alt: string; caption?: string } & BlockDepth)
  /** Simulação interativa (registry de playgrounds). */
  | ({ type: 'interactive'; id: string; title: string; caption?: string } & BlockDepth)
  /** Mapa mental do tópico (P2): grade compacta antes do lede. */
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

export interface TopicCover {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  creditUrl?: string;
}

export interface TopicResource {
  title: string;
  url: string;
  meta?: string;
  /** Uma linha: o que este recurso cobre e por que vale o tempo. */
  desc?: string;
  /** Capa explícita (playlists/canais não têm thumb automática). */
  thumb?: string;
}

export interface TopicBook {
  title: string;
  author: string;
  chapter: string;
  url?: string;
  /** Uma linha: o que estes capítulos entregam. */
  desc?: string;
}

export interface Topic {
  id: string;
  areaId: string;
  title: string;
  why: string;
  explainPrompt: string;
  /** Pré-requisitos explícitos (§4): ids de tópicos, máx 3. Vazio = ponto de partida. */
  requires?: string[];
  /** 1 frase: o que este tópico usa dos pré-reqs (§4). Localizada por arquivo. */
  buildsOn?: string;
  /** Profundidade (§6): 1 Fácil → 4 Hardcore. Default 2 (Normal). */
  depth?: DepthLevel;
  /** Lição estilo wiki (blocos). Ausente = tópico ainda sem lição escrita. */
  content?: ContentBlock[];
  /** Imagem de capa do verbete (16:9). Ausente = tópico ainda sem capa. */
  cover?: TopicCover;
  videos: TopicResource[];
  readings: TopicResource[];
  books: TopicBook[];
  quiz: QuizQuestion[];
}

export interface Area {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  description: string;
  topics: Topic[];
}

export type SelfCheck = 'yes' | 'maybe' | 'no';

export interface ProgressState {
  quizBest: Record<string, number>; // topicId -> best score 0..100
  selfCheck: Record<string, SelfCheck>;
  viewed: Record<string, true>; // `${topicId}#${resourceIndex}` -> visto
}
