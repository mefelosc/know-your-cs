export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export type ContentBlock =
  | { type: 'lede'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'image'; src: string; alt: string; caption: string; credit?: string; creditUrl?: string }
  | { type: 'video'; youtubeId: string; title: string }
  | { type: 'callout'; title?: string; text: string }
  | { type: 'code'; language?: string; code: string }
  | { type: 'timeline'; title?: string; items: { year: string; title: string; text: string }[] }
  | { type: 'keyTerms'; title?: string; items: { term: string; definition: string }[] }
  | { type: 'figures'; title?: string; items: FigureItem[] };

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
