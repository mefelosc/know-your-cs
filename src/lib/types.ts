export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface TopicResource {
  title: string;
  url: string;
  meta?: string;
}

export interface TopicBook {
  title: string;
  author: string;
  chapter: string;
  url?: string;
}

export interface Topic {
  id: string;
  areaId: string;
  title: string;
  why: string;
  explainPrompt: string;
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
  diagnosticBest: Record<string, number>; // areaId -> 0..100
  diagnosticDone: boolean;
  startedFromZero: boolean;
}
