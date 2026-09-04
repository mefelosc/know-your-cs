import pt from '../../data/curriculum.pt.json';
import en from '../../data/curriculum.en.json';
import type { Area, Topic } from './types';
import type { Locale } from './i18n';

export function getAreas(locale: Locale): Area[] {
  return ((locale === 'pt' ? pt : en) as unknown as Area[]);
}

export function getArea(locale: Locale, id: string): Area | undefined {
  return getAreas(locale).find((a) => a.id === id);
}

export function getTopic(locale: Locale, topicId: string): OrderedTopic | undefined {
  const ordered = getOrderedTopics(locale);
  const found = ordered.find((t) => t.topic.id === topicId);
  return found;
}

export interface OrderedTopic {
  area: Area;
  topic: Topic;
  /** Posição na cadeia global (0 = começo absoluto). A ordem do JSON é a ordem do curso. */
  index: number;
  total: number;
  prev: { areaId: string; topicId: string; title: string } | null;
  next: { areaId: string; topicId: string; title: string } | null;
}

/** Cadeia única e sequencial no estilo faculdade/OSSU: a ordem do JSON é o pré-requisito. */
export function getOrderedTopics(locale: Locale): OrderedTopic[] {
  const areas = getAreas(locale);
  const flat: { area: Area; topic: Topic }[] = [];
  for (const area of areas) for (const topic of area.topics) flat.push({ area, topic });
  return flat.map(({ area, topic }, index) => ({
    area,
    topic,
    index,
    total: flat.length,
    prev: index > 0 ? { areaId: flat[index - 1].area.id, topicId: flat[index - 1].topic.id, title: flat[index - 1].topic.title } : null,
    next: index + 1 < flat.length ? { areaId: flat[index + 1].area.id, topicId: flat[index + 1].topic.id, title: flat[index + 1].topic.title } : null
  }));
}

export function orderedTopicIds(locale: Locale): string[] {
  return getOrderedTopics(locale).map((t) => t.topic.id);
}

/** Quantidade de itens de conteúdo por tópico (vídeos + leituras + livros). Estável entre pt/en. */
export function resourceCounts(locale: Locale): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const { topic } of getOrderedTopics(locale)) {
    counts[topic.id] = topic.videos.length + topic.readings.length + topic.books.length;
  }
  return counts;
}

/** ID estável do item de conteúdo para marcar como visto: `${topicId}#${i}` (ordem: vídeos, leituras, livros). */
export function resourceId(topicId: string, i: number): string {
  return `${topicId}#${i}`;
}

// IDs estáveis (iguais em pt/en) para prerender
export function allAreaIds(): string[] {
  return (pt as unknown as Area[]).map((a) => a.id);
}

export function allTopicIds(): string[] {
  return (pt as unknown as Area[]).flatMap((a) => a.topics.map((t) => t.id));
}
