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

export function getTopic(locale: Locale, topicId: string): { area: Area; topic: Topic } | undefined {
  for (const area of getAreas(locale)) {
    const topic = area.topics.find((t) => t.id === topicId);
    if (topic) return { area, topic };
  }
  return undefined;
}

// IDs estáveis (iguais em pt/en) para prerender + diagnóstico
export function allAreaIds(): string[] {
  return (pt as unknown as Area[]).map((a) => a.id);
}

export function allTopicIds(): string[] {
  return (pt as unknown as Area[]).flatMap((a) => a.topics.map((t) => t.id));
}

// Diagnóstico: 2 primeiras questões do 1º tópico + 1 do 2º? MVP: 2 por área (1ª questão dos 2 primeiros tópicos)
export interface DiagnosticItem {
  areaId: string;
  topicId: string;
  questionId: string;
}

export function diagnosticItems(): DiagnosticItem[] {
  const areas = pt as unknown as Area[];
  const items: DiagnosticItem[] = [];
  for (const area of areas) {
    const t0 = area.topics[0];
    const t1 = area.topics[1] ?? area.topics[0];
    if (t0?.quiz[0]) items.push({ areaId: area.id, topicId: t0.id, questionId: t0.quiz[0].id });
    if (t1?.quiz[0]) items.push({ areaId: area.id, topicId: t1.id, questionId: t1.quiz[0].id });
  }
  return items; // 16 itens (8 áreas x 2)
}
