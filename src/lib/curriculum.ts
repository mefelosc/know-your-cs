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

/** Níveis do currículo no espírito OSSU: Intro (experimente) → Core (obrigatório) → Avançado (eletivas). */
export type LevelId = 'intro' | 'core' | 'avancado';

export interface LevelMeta {
  id: LevelId;
  areaIds: string[];
  pt: { name: string; tagline: string; prereq: string };
  en: { name: string; tagline: string; prereq: string };
}

export const LEVELS: LevelMeta[] = [
  {
    id: 'intro',
    areaIds: ['comeco', 'fundamentos'],
    pt: {
      name: 'Intro — experimente',
      tagline: 'Para descobrir se CS é para você: do mapa geral aos primeiros programas.',
      prereq: 'Sem pré-requisito. Comece pelo tópico 01 e siga em ordem.'
    },
    en: {
      name: 'Intro — try it out',
      tagline: 'To find out if CS is for you: from the big picture to first programs.',
      prereq: 'No prerequisites. Start at topic 01 and follow in order.'
    }
  },
  {
    id: 'core',
    areaIds: ['matematica', 'dsa', 'sistemas', 'banco-dados', 'engenharia', 'teoria'],
    pt: {
      name: 'Core — obrigatório',
      tagline: 'O núcleo que todo graduando cursa: matemática, algoritmos, sistemas, dados, engenharia e teoria.',
      prereq: 'Intro concluído (ou equivalente). Matemática pode correr em paralelo desde o início.'
    },
    en: {
      name: 'Core — required',
      tagline: 'The nucleus every major takes: math, algorithms, systems, data, engineering and theory.',
      prereq: 'Intro done (or equivalent). Math can run in parallel from the start.'
    }
  },
  {
    id: 'avancado',
    areaIds: ['eletivas'],
    pt: {
      name: 'Avançado — eletivas',
      tagline: 'Aprofunde por interesse: escolha a frente que quer dominar.',
      prereq: 'Core em andamento ou concluído. Escolha pela curiosidade — ou pela vaga.'
    },
    en: {
      name: 'Advanced — electives',
      tagline: 'Go deep by interest: pick the front you want to master.',
      prereq: 'Core underway or done. Pick by curiosity — or by the job post.'
    }
  }
];

export function levelOfArea(areaId: string): LevelMeta {
  return LEVELS.find((l) => l.areaIds.includes(areaId)) ?? LEVELS[1];
}

/** Áreas de um nível, na ordem do currículo. */
export function areasByLevel(locale: Locale, levelId: LevelId): Area[] {
  const meta = LEVELS.find((l) => l.id === levelId)!;
  return getAreas(locale).filter((a) => meta.areaIds.includes(a.id));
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
