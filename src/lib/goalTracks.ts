/**
 * Trilhas por objetivo — lentes de leitura sobre o atlas inteiro.
 *
 * Nunca enfraquecem o cadeado sequencial fixo (`src/lib/unlock.ts`): servem
 * apenas para acompanhar quais blocos de um objetivo profissional (Entrevista,
 * Backend, Dados, IA) o aluno já dominou, quais estão abertos agora e quantos
 * faltam ao longo da Jornada.
 */
import type { ProgressState } from './types';
import { isBlockDone } from './progress';
import { blockLock } from './unlock';

export interface GoalTrack {
  id: 'entrevista' | 'backend' | 'dados' | 'ia';
  pt: { name: string; tagline: string };
  en: { name: string; tagline: string };
  blockIds: string[];
}

export interface GoalTrackProgress {
  track: GoalTrack;
  done: number;
  total: number;
  pct: number;
  /** Primeiro bloco da trilha ainda não concluído que já está aberto no cadeado. */
  nextOpenId: string | null;
  /** Primeiro bloco pendente da trilha (mesmo se ainda travado). */
  nextPendingId: string | null;
}

export const GOAL_TRACKS: GoalTrack[] = [
  {
    id: 'entrevista',
    pt: {
      name: 'Entrevista técnica',
      tagline: 'Complexidade, estruturas clássicas, algoritmos de coding e desenho de sistemas.'
    },
    en: {
      name: 'Technical interviews',
      tagline: 'Complexity, classic data structures, coding algorithms and system design.'
    },
    blockIds: [
      'big-o',
      'estruturas-lineares',
      'pilhas-filas-deques',
      'recursao',
      'busca-binaria-divisao',
      'two-pointers',
      'hash-dinamica',
      'ordenacao-algoritmos',
      'arvores-binarias-bst',
      'heaps-prioridade',
      'grafos-travessia',
      'grafos-avancados',
      'dp-greedy',
      'system-design',
      'entrevistas-tecnicas',
      'system-design-entrevista'
    ]
  },
  {
    id: 'backend',
    pt: {
      name: 'Backend & sistemas',
      tagline: 'Processos, concorrência, redes, SQL, APIs, cache, filas, tolerância a falhas e SRE.'
    },
    en: {
      name: 'Backend & systems',
      tagline: 'Processes, concurrency, networking, SQL, APIs, caching, queues, fault tolerance and SRE.'
    },
    blockIds: [
      'so-processos',
      'chamadas-sistema',
      'concorrencia',
      'sincronizacao-locks',
      'deadlock-livelock',
      'tcp-udp',
      'redes-http',
      'dns-resolucao',
      'sql-basico',
      'indices-otimizacao',
      'transacoes-acid',
      'api-rest',
      'autenticacao-web',
      'caching-estrategias',
      'mensageria-eventos',
      'distribuidos',
      'tolerancia-falhas',
      'observabilidade-sre'
    ]
  },
  {
    id: 'dados',
    pt: {
      name: 'Engenharia de dados',
      tagline: 'Estatística, modelagem, SQL avançado, armazenamento, WAL, streaming e data pipelines.'
    },
    en: {
      name: 'Data engineering',
      tagline: 'Statistics, modeling, advanced SQL, storage engines, WAL, streaming and data pipelines.'
    },
    blockIds: [
      'prob-estatistica',
      'algebra-linear',
      'estruturas-essenciais',
      'arquivos-e-io',
      'modelagem',
      'normalizacao',
      'sql-basico',
      'sql-avancado',
      'armazenamento-indices',
      'indices-otimizacao',
      'otimizador-consultas',
      'wal-recuperacao',
      'replicacao-backup',
      'engenharia-dados',
      'sharding-particionamento',
      'streaming-kafka',
      'armazenamento-distribuido',
      'features-avaliacao'
    ]
  },
  {
    id: 'ia',
    pt: {
      name: 'IA aplicada',
      tagline: 'Matemática de ML, redes neurais, Transformers, alinhamento, evals, RAG, agentes e inferência.'
    },
    en: {
      name: 'Applied AI',
      tagline: 'ML math, neural nets, Transformers, alignment, evals, RAG, agents and inference.'
    },
    blockIds: [
      'algebra-linear',
      'calculo-otimizacao',
      'prob-estatistica',
      'ia-ml',
      'features-avaliacao',
      'regressao-regularizacao',
      'arvores-boosting',
      'ml-probabilistico',
      'aprendizado-por-reforco',
      'deep-learning',
      'otimizacao-ml',
      'visao-cnn',
      'nlp-embeddings',
      'atencao-transformer',
      'bert-gpt-pretraining',
      'finetuning-alinhamento',
      'evals-e-benchmarks',
      'rag-avaliacao-llm',
      'agentes-seguranca-mlops',
      'mlops-e-deploy',
      'inferencia-vllm'
    ]
  }
];

export function computeGoalTracks(
  progress: ProgressState,
  counts: Record<string, number>,
  free = false
): GoalTrackProgress[] {
  return GOAL_TRACKS.map((track) => {
    let done = 0;
    let nextOpenId: string | null = null;
    let nextPendingId: string | null = null;
    for (const id of track.blockIds) {
      if (isBlockDone(progress, id, counts[id] ?? 0)) {
        done += 1;
      } else {
        if (!nextPendingId) nextPendingId = id;
        if (!nextOpenId && blockLock(progress, counts, id, free).open) {
          nextOpenId = id;
        }
      }
    }
    const total = track.blockIds.length;
    return {
      track,
      done,
      total,
      pct: total ? Math.round((done / total) * 100) : 0,
      nextOpenId,
      nextPendingId
    };
  });
}
