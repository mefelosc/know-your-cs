import { isTopicDone } from './progress';
import type { ProgressState } from './types';

export interface SemesterText {
  name: string;
  tagline: string;
  milestone: string;
}

export interface SemesterMeta {
  id: string;
  topicIds: string[];
  pt: SemesterText;
  en: SemesterText;
}

/**
 * Camada de capítulos do Roadmap (decisão 2026-09-06, prototipada em tmp-roadmaps/):
 * os mesmos 47 tópicos do currículo, reagrupados em 6 semestres + eletivas.
 * Capítulo N abre com 100% do anterior concluído (cadeado entre capítulos;
 * dentro do capítulo e nos tópicos, ordem segue sugestão, sem bloqueio).
 */
export const SEMESTERS: SemesterMeta[] = [
  {
    id: 's1',
    topicIds: [
      'historia-da-computacao',
      'hardware-software',
      'bits-bytes',
      'como-estudar',
      'pensamento-computacional',
      'logica-discreta'
    ],
    pt: {
      name: 'Semestre 1 — Alicerce',
      tagline: 'Descobrir se CS é para você. Ritmo leve, vocabulário comum.',
      milestone: '1945 · von Neumann — o relatório que virou arquitetura'
    },
    en: {
      name: 'Semester 1 — Foundation',
      tagline: 'Find out if CS is for you. Gentle pace, shared vocabulary.',
      milestone: '1945 · von Neumann — the report that became architecture'
    }
  },
  {
    id: 's2',
    topicIds: [
      'python-basico',
      'terminal-git',
      'regex-ferramentas',
      'git-avancado',
      'debug-erros',
      'prob-estatistica'
    ],
    pt: {
      name: 'Semestre 2 — Ofício',
      tagline: 'Programar, versionar e debugar como gente grande.',
      milestone: '1947 · o bug-mariposa — erros são normais, debug é ofício'
    },
    en: {
      name: 'Semester 2 — Craft',
      tagline: 'Program, version and debug like a grown-up.',
      milestone: '1947 · the moth bug — bugs are normal, debugging is craft'
    }
  },
  {
    id: 's3',
    topicIds: [
      'big-o',
      'estruturas-essenciais',
      'ordenacao-grafos',
      'arvores-heaps',
      'algebra-linear'
    ],
    pt: {
      name: 'Semestre 3 — Algoritmos I',
      tagline: 'Medir, estruturar, ordenar: o coração das entrevistas.',
      milestone: '1968 · Dijkstra — caminhos mais curtos, código mais claro'
    },
    en: {
      name: 'Semester 3 — Algorithms I',
      tagline: 'Measure, structure, sort: the heart of interviews.',
      milestone: '1968 · Dijkstra — shorter paths, clearer code'
    }
  },
  {
    id: 's4',
    topicIds: [
      'arquitetura',
      'so-processos',
      'gerenciamento-memoria',
      'sistemas-arquivos',
      'redes-http',
      'redes-tcp-dns',
      'concorrencia'
    ],
    pt: {
      name: 'Semestre 4 — Sistemas',
      tagline: 'Do transistor ao pacote: onde o software encontra o ferro.',
      milestone: '1969 · Apollo + Hamilton — software que não podia falhar'
    },
    en: {
      name: 'Semester 4 — Systems',
      tagline: 'From transistor to packet: where software meets iron.',
      milestone: '1969 · Apollo + Hamilton — software that could not fail'
    }
  },
  {
    id: 's5',
    topicIds: [
      'sql-basico',
      'modelagem',
      'transacoes-nosql',
      'colaboracao',
      'testes-design',
      'apis-web',
      'arquitetura-software'
    ],
    pt: {
      name: 'Semestre 5 — Dados & Engenharia',
      tagline: 'Guardar bem e construir junto.',
      milestone: '1970 · Codd — o modelo relacional organiza o mundo'
    },
    en: {
      name: 'Semester 5 — Data & Engineering',
      tagline: 'Store well and build together.',
      milestone: '1970 · Codd — the relational model organizes the world'
    }
  },
  {
    id: 's6',
    topicIds: [
      'automatos',
      'compiladores',
      'computabilidade',
      'complexidade-pnp',
      'dp-greedy',
      'grafos-avancados',
      'arvores-avancadas',
      'calculo-otimizacao',
      'combinatoria-inducao'
    ],
    pt: {
      name: 'Semestre 6 — Teoria + pontes',
      tagline: 'O limite do computável, com DP e grafos como ponte.',
      milestone: '1936 · Turing — o que dá para decidir'
    },
    en: {
      name: 'Semester 6 — Theory + bridges',
      tagline: 'The limits of computing, with DP and graphs as bridges.',
      milestone: '1936 · Turing — what can be decided'
    }
  },
  {
    id: 'eletivas',
    topicIds: [
      'seguranca',
      'seguranca-pratica',
      'seguranca-software',
      'ia-ml',
      'distribuidos',
      'frontend-web',
      'nuvem-devops'
    ],
    pt: {
      name: 'Eletivas — sua frente',
      tagline: 'Pós-core: curiosidade ou vaga. Escolha uma frente e aprofunde.',
      milestone: '1991 · Web + Linux — publicar virou poder'
    },
    en: {
      name: 'Electives — your front',
      tagline: 'Post-core: curiosity or the job post. Pick a front and go deep.',
      milestone: '1991 · Web + Linux — shipping became power'
    }
  }
];

export function allSemesterIds(): string[] {
  return SEMESTERS.map((s) => s.id);
}

export function getSemester(id: string): SemesterMeta | undefined {
  return SEMESTERS.find((s) => s.id === id);
}

/** {done, total} de tópicos concluídos no capítulo. */
export function semesterScore(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  semesterId: string
): { done: number; total: number } {
  const sem = getSemester(semesterId);
  if (!sem) return { done: 0, total: 0 };
  const done = sem.topicIds.filter((id) => isTopicDone(p, id, resourceCounts[id] ?? 0)).length;
  return { done, total: sem.topicIds.length };
}

export function isSemesterDone(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  semesterId: string
): boolean {
  const { done, total } = semesterScore(p, resourceCounts, semesterId);
  return total > 0 && done === total;
}

/** Capítulo aberto = primeiro, ou anterior 100% concluído (cadeado entre capítulos). */
export function isSemesterOpen(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  semesterId: string
): boolean {
  const idx = SEMESTERS.findIndex((s) => s.id === semesterId);
  if (idx < 0) return false;
  if (idx === 0) return true;
  return isSemesterDone(p, resourceCounts, SEMESTERS[idx - 1].id);
}
