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
 * Trilho de FASES Grok (§4, decisão 2026-09-06): os 160 tópicos agrupados em
 * 16 fases (F0 Pré-requisitos → F15 Fluência), 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, 10 aulas por fase, exibidas como identidade
 * principal do circuito — sem numeração global "19/62" como rótulo.
 * Fase N abre com 100% da anterior concluída (cadeado entre fases;
 * dentro da fase e nas aulas, ordem segue sugestão, aula com cadeado
 * na anterior). Matemática (F1) pode correr em paralelo desde o início.
 */
export const SEMESTERS: SemesterMeta[] = [
  {
    id: 'f0',
    topicIds: ['historia-da-computacao', 'babbage-ada-motores', 'von-neumann-modelo', 'transistor-moore', 'era-mainframe-pc', 'unix-c-historia', 'internet-web-origens', 'como-estudar', 'instalacao-ambiente', 'terminal-git', 'internet-como-funciona', 'numeros-codigos', 'logica-discreta', 'ingles-tecnico', 'pesquisa-eficaz', 'comunidade-oss'],
    pt: {
      name: 'Fase 0 — Pré-requisitos',
      tagline: 'Método, terminal e lógica — e boas-vindas à máquina.',
      milestone: '1945 · o mapa antes do território'
    },
    en: {
      name: 'Phase 0 — Prerequisites',
      tagline: 'Method, terminal and logic — plus a welcome to the machine.',
      milestone: '1945 · the map before the territory'
    }
  },
  {
    id: 'f1',
    topicIds: ['sinais-analogico-digital', 'conjuntos-funcoes', 'teoria-numeros', 'prob-estatistica', 'algebra-linear', 'algebra-booleana', 'tabelas-verdade', 'simplificacao-karnaugh', 'amostragem-quantizacao', 'relogio-clock-sincronismo', 'calculo-otimizacao', 'combinatoria-inducao', 'recorrencias-series', 'grafos-intro', 'big-o'],
    pt: {
      name: 'Fase 1 — Matemática',
      tagline: 'A matemática que o código cobra. Pode correr em paralelo desde o início.',
      milestone: '300 a.C. · Euclides — algoritmo antes do computador'
    },
    en: {
      name: 'Phase 1 — Mathematics',
      tagline: 'The math code charges. May run in parallel from the start.',
      milestone: '300 BC · Euclid — algorithms before computers'
    }
  },
  {
    id: 'f2',
    topicIds: ['somadores-subtratores', 'multiplexadores-decodificadores', 'latches-flipflops', 'registradores-contadores', 'memorias-sram-dram', 'portas-logicas-familias', 'maquinas-estado', 'simuladores-hdl', 'pensamento-computacional', 'python-basico', 'pacotes-ambientes', 'estruturas-essenciais', 'orientacao-objetos', 'tipos-memoria', 'debug-erros', 'testes-design', 'regex-ferramentas', 'git-avancado'],
    pt: {
      name: 'Fase 2 — Programação',
      tagline: 'Programar, organizar e testar: o ofício diário.',
      milestone: '1991 · Python — legível como pseudocódigo'
    },
    en: {
      name: 'Phase 2 — Programming',
      tagline: 'Program, organize and test: the daily craft.',
      milestone: '1991 · Python — readable as pseudocode'
    }
  },
  {
    id: 'f3',
    topicIds: ['two-pointers', 'ordenacao-grafos', 'algoritmos-strings', 'arvores-heaps', 'union-find', 'recursao', 'hash-dinamica', 'dp-greedy', 'grafos-avancados', 'arvores-avancadas', 'coloracao-grafos', 'treewidth-fpt'],
    pt: {
      name: 'Fase 3 — Algoritmos',
      tagline: 'Medir, estruturar, dividir: o coração das entrevistas.',
      milestone: '1968 · Dijkstra — caminhos mais curtos'
    },
    en: {
      name: 'Phase 3 — Algorithms',
      tagline: 'Measure, structure, divide: the heart of interviews.',
      milestone: '1968 · Dijkstra — shorter paths'
    }
  },
  {
    id: 'f4',
    topicIds: ['portas-logica', 'ula-circuitos', 'hardware-software', 'bits-bytes', 'inteiros-complemento2', 'ponto-flutuante-ieee', 'ascii-unicode', 'paridade-checksums', 'compressao-intro', 'imagens-audio-digital', 'cpu-hack', 'assembly-riscv', 'arquitetura', 'conjunto-instrucoes-isa', 'registradores-pilha-chamadas', 'modos-enderecamento', 'interrupcoes-excecoes', 'syscall-abi', 'codigo-maquina-encoding', 'microarquitetura-intro', 'memoria-cache', 'pipeline-paralelismo', 'hierarquia-memoria', 'benchmark-profiling', 'predicao-desvios', 'paralelismo-simd', 'otimizacao-compilador', 'energy-power-wall', 'risc-cisc-arm'],
    pt: {
      name: 'Fase 4 — Arquitetura',
      tagline: 'Do transistor ao pipeline: onde o software encontra o ferro.',
      milestone: '1945 · von Neumann — o relatório que virou arquitetura'
    },
    en: {
      name: 'Phase 4 — Architecture',
      tagline: 'From transistor to pipeline: where software meets iron.',
      milestone: '1945 · von Neumann — the report that became architecture'
    }
  },
  {
    id: 'f5',
    topicIds: ['boot-kernel', 'so-processos', 'escalonamento', 'gerenciamento-memoria', 'enderecos-fisicos-virtuais', 'paginacao-segmentacao', 'tlb-traducao', 'swap-demand-paging', 'mmap-arquivos', 'protecao-isolamento', 'alocadores-malloc', 'garbage-collection', 'copy-on-write-fork', 'ipc-sinais', 'drivers-modulos', 'disco-particoes', 'sistemas-arquivos', 'journaling-recuperacao', 'permissoes-acesso', 'shell-scripting', 'chamadas-sistema', 'concorrencia', 'sincronizacao-locks', 'deadlock-livelock', 'paralelismo-smp', 'virtualizacao-containers', 'linux-admin'],
    pt: {
      name: 'Fase 5 — Sistemas Operacionais',
      tagline: 'Processos, memória e containers: o SO como gerente.',
      milestone: '1969 · Unix — quase tudo é arquivo'
    },
    en: {
      name: 'Phase 5 — Operating Systems',
      tagline: 'Processes, memory and containers: the OS as manager.',
      milestone: '1969 · Unix — almost everything is a file'
    }
  },
  {
    id: 'f6',
    topicIds: ['modelos-osi', 'redes-http', 'ip-subredes', 'roteamento-bgp', 'redes-tcp-dns', 'tcp-udp', 'tls-certificados', 'websocket-grpc', 'sockets-pratica', 'cdn-edge'],
    pt: {
      name: 'Fase 6 — Redes',
      tagline: 'Do HTTP ao TCP: pacotes que atravessam o planeta.',
      milestone: '1983 · TCP/IP — a internet liga'
    },
    en: {
      name: 'Phase 6 — Networks',
      tagline: 'From HTTP to TCP: packets crossing the planet.',
      milestone: '1983 · TCP/IP — the internet switches on'
    }
  },
  {
    id: 'f7',
    topicIds: ['sql-basico', 'sql-avancado', 'modelagem', 'normalizacao', 'armazenamento-indices', 'indices-otimizacao', 'otimizador-consultas', 'transacoes-nosql', 'nosql-documento', 'replicacao-backup', 'engenharia-dados'],
    pt: {
      name: 'Fase 7 — Bancos de Dados',
      tagline: 'Guardar bem e perguntar rápido: do SQL ao índice.',
      milestone: '1970 · Codd — o modelo relacional'
    },
    en: {
      name: 'Phase 7 — Databases',
      tagline: 'Store well, ask fast: from SQL to indexes.',
      milestone: '1970 · Codd — the relational model'
    }
  },
  {
    id: 'f8',
    topicIds: ['sintaxe-gramaticas', 'automatos', 'interpretadores-ast', 'bytecode-vm', 'compiladores', 'linker-loader-elf', 'build-make-cmake', 'debug-gdb-valgrind', 'perfilamento-otimizacao', 'sistemas-tipos', 'paradigmas', 'programacao-logica', 'genericidade-traits', 'tratamento-erros', 'metaprogramacao-macros', 'funcional-avancado', 'concorrencia-linguagens', 'ferramentas-dsl'],
    pt: {
      name: 'Fase 8 — Linguagens',
      tagline: 'Reconhecer, traduzir, escolher: autômatos, compiladores e paradigmas.',
      milestone: '1958 · Lisp — código é dado'
    },
    en: {
      name: 'Phase 8 — Languages',
      tagline: 'Recognize, translate, choose: automata, compilers, paradigms.',
      milestone: '1958 · Lisp — code is data'
    }
  },
  {
    id: 'f9',
    topicIds: ['colaboracao', 'clean-code', 'apis-web', 'mensageria-eventos', 'caching-estrategias', 'arquitetura-software', 'design-patterns', 'system-design', 'cicd-deploy', 'observabilidade-sre'],
    pt: {
      name: 'Fase 9 — Engenharia',
      tagline: 'Construir junto e publicar sempre: do monolito ao deploy.',
      milestone: '2001 · Agile — software funcionando'
    },
    en: {
      name: 'Phase 9 — Engineering',
      tagline: 'Build together, ship always: from monolith to deploy.',
      milestone: '2001 · Agile — working software'
    }
  },
  {
    id: 'f10',
    topicIds: ['linguagens-regulares', 'gramaticas-livres', 'maquinas-turing', 'computabilidade', 'indecidibilidade', 'complexidade-pnp', 'np-completude', 'aleatoriedade-aproximacao', 'logica-computacional', 'criptografia-informacao'],
    pt: {
      name: 'Fase 10 — Teoria',
      tagline: 'O limite do computável: decidir, reduzir, criptografar.',
      milestone: '1936 · Turing — o que dá para decidir'
    },
    en: {
      name: 'Phase 10 — Theory',
      tagline: 'The limits of computing: decide, reduce, encrypt.',
      milestone: '1936 · Turing — what can be decided'
    }
  },
  {
    id: 'f11',
    topicIds: ['distribuidos', 'consenso-raft', 'replicacao-sharding', 'consistencia-cap', 'relogios-distribuidos', 'tolerancia-falhas', 'streaming-kafka', 'armazenamento-distribuido', 'transacoes-saga', 'kubernetes-basico'],
    pt: {
      name: 'Fase 11 — Distribuídos',
      tagline: 'Acordar sem centro: consistência sob partição.',
      milestone: '2007 · Dynamo — disponibilidade extrema'
    },
    en: {
      name: 'Phase 11 — Distributed',
      tagline: 'Agree with no center: consistency under partition.',
      milestone: '2007 · Dynamo — extreme availability'
    }
  },
  {
    id: 'f12',
    topicIds: ['seguranca', 'cripto-simetrica', 'pki-tls', 'seguranca-pratica', 'owasp-top10', 'auth-oauth', 'seguranca-software', 'seguranca-redes', 'forense-incidentes', 'privacidade-lgpd'],
    pt: {
      name: 'Fase 12 — Segurança',
      tagline: 'Atacar para defender: do hash ao pentest.',
      milestone: '1976 · Diffie-Hellman — segredo em público'
    },
    en: {
      name: 'Phase 12 — Security',
      tagline: 'Attack to defend: from hashes to pentests.',
      milestone: '1976 · Diffie-Hellman — secrets in public'
    }
  },
  {
    id: 'f13',
    topicIds: ['ia-ml', 'busca-planejamento', 'regressao-validacao', 'ml-classico', 'arvores-ensembles', 'deep-learning', 'visao-cnn', 'embeddings-rag', 'llms-pratica', 'agentes-mlops'],
    pt: {
      name: 'Fase 13 — IA',
      tagline: 'Do clássico ao LLM: aprender com dados.',
      milestone: '2012 · AlexNet — o verão profundo'
    },
    en: {
      name: 'Phase 13 — AI',
      tagline: 'From classic to LLM: learning from data.',
      milestone: '2012 · AlexNet — the deep summer'
    }
  },
  {
    id: 'f14',
    topicIds: ['html-css', 'javascript-dom', 'react-spa', 'frontend-web', 'backend-rest', 'docker-compose', 'terraform-iac', 'cloud-aws', 'nuvem-devops', 'hci-ux'],
    pt: {
      name: 'Fase 14 — Aplicadas',
      tagline: 'Sua frente: web ou nuvem, publique.',
      milestone: '1991 · Web + Linux — publicar virou poder'
    },
    en: {
      name: 'Phase 14 — Applied',
      tagline: 'Your front: web or cloud, ship it.',
      milestone: '1991 · Web + Linux — shipping became power'
    }
  },
  {
    id: 'f15',
    topicIds: ['projeto-final', 'entrevistas-tecnicas', 'entrevista-comportamental', 'system-design-entrevista', 'portfolio-github', 'contribuicao-oss', 'carreira-junior', 'comunicacao-tecnica', 'etica-tecnologia', 'futuro-tendencias'],
    pt: {
      name: 'Fase 15 — Fluência',
      tagline: 'Provar e refletir: entrevista e ética.',
      milestone: '2015 · Blind 75 — padrões, não pânico'
    },
    en: {
      name: 'Phase 15 — Fluency',
      tagline: 'Prove and reflect: interviews and ethics.',
      milestone: '2015 · Blind 75 — patterns, not panic'
    }
  },
  {
    id: 'f16',
    topicIds: ['design-patterns-avancado', 'testes-mutuacao', 'refatoracao-legado', 'cripto-aplicada-tls', 'pentest-red-team', 'resposta-incidentes'],
    pt: {
      name: 'Fase 16 — Escala e Segurança',
      tagline: 'Domínios, testes e segredos: software que aguenta o mundo.',
      milestone: '2011 · Software devora o mundo (Andreessen)'
    },
    en: {
      name: 'Phase 16 — Scale and Security',
      tagline: 'Domains, tests and secrets: software that holds up the world.',
      milestone: '2011 · Software eats the world (Andreessen)'
    }
  },
  {
    id: 'f17',
    topicIds: ['replicacao-consistencia', 'mensageria-streaming', 'service-mesh-observabilidade', 'nuvem-multi-regiao', 'chaos-resiliencia', 'capstone-plataforma'],
    pt: {
      name: 'Fase 17 — Distribuídos e Nuvem',
      tagline: 'Do serviço ao planeta: réplicas, filas e regiões.',
      milestone: '2014 · Kubernetes open-source (Google)'
    },
    en: {
      name: 'Phase 17 — Distributed Systems and Cloud',
      tagline: 'From service to planet: replicas, queues and regions.',
      milestone: '2014 · Kubernetes open-source (Google)'
    }
  },
  {
    id: 'f18',
    topicIds: ['arquitetura-gpu', 'cuda-fundamentos', 'memoria-gpu-otimizacao', 'profiling-nsight', 'bibliotecas-aceleradas', 'tensor-cores-precisao', 'triton-kernels', 'treino-distribuido', 'tpu-xla', 'serving-gpu'],
    pt: {
      name: 'Fase 18 — GPU e CUDA',
      tagline: 'Milhares de núcleos: do warp ao serving por token.',
      milestone: '2012 · AlexNet nas GPUs (Krizhevsky)'
    },
    en: {
      name: 'Phase 18 — GPU and CUDA',
      tagline: 'Thousands of cores: from warp to per-token serving.',
      milestone: '2012 · AlexNet on GPUs (Krizhevsky)'
    }
  },
  {
    id: 'f19',
    topicIds: ['features-avaliacao', 'regressao-regularizacao', 'arvores-boosting', 'ml-probabilistico', 'otimizacao-ml', 'cnns-rnns', 'treino-escala', 'capstone-tabular'],
    pt: {
      name: 'Fase 19 — ML Clássico',
      tagline: 'Do feature ao boosting: aprender com dados tabulares.',
      milestone: '2016 · XGBoost e o ML tabular (Chen & Guestrin)'
    },
    en: {
      name: 'Phase 19 — Classical ML',
      tagline: 'From features to boosting: learning from tabular data.',
      milestone: '2016 · XGBoost and tabular ML (Chen & Guestrin)'
    }
  },
  {
    id: 'f20',
    topicIds: ['nlp-classico', 'embeddings-palavras', 'tokenizacao-bpe', 'atencao-transformer', 'bert-gpt-pretraining', 'finetuning-instrucao', 'alinhamento-rlhf', 'avaliacao-llm', 'capstone-nlp'],
    pt: {
      name: 'Fase 20 — NLP e LLMs',
      tagline: 'Do n-grama ao alinhamento: máquinas que leem e escrevem.',
      milestone: '2017 · Attention is all you need (Vaswani et al.)'
    },
    en: {
      name: 'Phase 20 — NLP and LLMs',
      tagline: 'From n-grams to alignment: machines that read and write.',
      milestone: '2017 · Attention is all you need (Vaswani et al.)'
    }
  },
  {
    id: 'f21',
    topicIds: ['rag-avancado', 'quantizacao-gguf', 'lora-peft', 'inferencia-vllm', 'agentes-react', 'orquestracao-agentes', 'seguranca-llm', 'capstone-agente'],
    pt: {
      name: 'Fase 21 — IA em Produção',
      tagline: 'Do modelo ao agente: RAG, quantização e ação com ferramentas.',
      milestone: '2022 · ChatGPT e o boom dos agentes (OpenAI)'
    },
    en: {
      name: 'Phase 21 — Production AI',
      tagline: 'From model to agent: RAG, quantization and tool-using action.',
      milestone: '2022 · ChatGPT and the agent boom (OpenAI)'
    }
  }
];

export function allSemesterIds(): string[] {
  return SEMESTERS.map((s) => s.id);
}

export function getSemester(id: string): SemesterMeta | undefined {
  return SEMESTERS.find((s) => s.id === id);
}

/** Ordem do trilho: F0 → F15 (lista plana de tópicos na ordem sugerida). */
export function phaseOrder(): string[] {
  return SEMESTERS.flatMap((s) => s.topicIds);
}

/** Vizinhos no trilho (anterior/próxima + posição), p/ navegação entre aulas. */
export function phaseNeighbors(topicId: string): {
  prevId: string | null;
  nextId: string | null;
  index: number;
  total: number;
} {
  const flat = phaseOrder();
  const index = flat.indexOf(topicId);
  if (index < 0) return { prevId: null, nextId: null, index: -1, total: flat.length };
  return {
    prevId: index > 0 ? flat[index - 1] : null,
    nextId: index + 1 < flat.length ? flat[index + 1] : null,
    index,
    total: flat.length
  };
}

/** {done, total} de tópicos concluídos na fase. */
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

/** Posição de um tópico dentro da camada de fases. */
export interface TopicPosition {
  sem: SemesterMeta;
  semIdx: number;
  topicIdx: number;
}

export function topicChapter(topicId: string): TopicPosition | null {
  const semIdx = SEMESTERS.findIndex((s) => s.topicIds.includes(topicId));
  if (semIdx < 0) return null;
  return { sem: SEMESTERS[semIdx], semIdx, topicIdx: SEMESTERS[semIdx].topicIds.indexOf(topicId) };
}

/**
 * Aula aberta = fase aberta E (primeira da fase OU anterior 100% concluída).
 * Cadeado entre aulas (decisão 2026-09-06, noite).
 */
export function isTopicOpen(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  topicId: string
): boolean {
  const pos = topicChapter(topicId);
  if (!pos) return false;
  if (!isSemesterOpen(p, resourceCounts, pos.sem.id)) return false;
  if (pos.topicIdx === 0) return true;
  const prev = pos.sem.topicIds[pos.topicIdx - 1];
  return isTopicDone(p, prev, resourceCounts[prev] ?? 0);
}

/** Fase aberta = primeira, ou anterior 100% concluída (cadeado entre fases). */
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
