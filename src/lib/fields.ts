import { isBlockDone } from './progress';
import type { ProgressState } from './types';

export interface FieldText {
  name: string;
  tagline: string;
  milestone: string;
}

export interface FieldMeta {
  id: string;
  blockIds: string[];
  pt: FieldText;
  en: FieldText;
}

/**
 * Trilho de CAMPOS (§4, decisão 2026-09-06): os blocos agrupados em
 * 22 campos (C0 Pré-requisitos → C21 IA em Produção), exibidos como identidade
 * principal da jornada — sem numeração global "19/273" como rótulo.
 * Campo N abre com 100% do anterior concluído (cadeado entre campos;
 * dentro do campo e nos blocos, ordem segue sugestão, bloco com cadeado
 * no anterior). Matemática (C1) pode correr em paralelo desde o início.
 * (NOTA: ids ainda f0–f21 neste commit; viram c0–c21 na etapa de dados.)
 */
export const FIELDS: FieldMeta[] = [
  {
    id: 'c0',
    blockIds: ['historia-da-computacao', 'babbage-ada-motores', 'von-neumann-modelo', 'transistor-moore', 'era-mainframe-pc', 'unix-c-historia', 'internet-web-origens', 'como-estudar', 'instalacao-ambiente', 'terminal-git', 'internet-como-funciona', 'numeros-codigos', 'logica-discreta', 'ingles-tecnico', 'pesquisa-eficaz', 'comunidade-oss'],
    pt: {
      name: 'Campo 0 — Pré-requisitos',
      tagline: 'Método, terminal e lógica — e boas-vindas à máquina.',
      milestone: '1945 · o mapa antes do território'
    },
    en: {
      name: 'Field 0 — Prerequisites',
      tagline: 'Method, terminal and logic — plus a welcome to the machine.',
      milestone: '1945 · the map before the territory'
    }
  },
  {
    id: 'c1',
    blockIds: ['sinais-analogico-digital', 'conjuntos-funcoes', 'teoria-numeros', 'prob-estatistica', 'algebra-linear', 'algebra-booleana', 'tabelas-verdade', 'simplificacao-karnaugh', 'amostragem-quantizacao', 'relogio-clock-sincronismo', 'calculo-otimizacao', 'combinatoria-inducao', 'recorrencias-series', 'grafos-intro', 'big-o'],
    pt: {
      name: 'Campo 1 — Matemática',
      tagline: 'A matemática que o código cobra. Pode correr em paralelo desde o início.',
      milestone: '300 a.C. · Euclides — algoritmo antes do computador'
    },
    en: {
      name: 'Field 1 — Mathematics',
      tagline: 'The math code charges. May run in parallel from the start.',
      milestone: '300 BC · Euclid — algorithms before computers'
    }
  },
  {
    id: 'c2',
    blockIds: ['somadores-subtratores', 'multiplexadores-decodificadores', 'latches-flipflops', 'registradores-contadores', 'memorias-sram-dram', 'portas-logicas-familias', 'maquinas-estado', 'simuladores-hdl', 'pensamento-computacional', 'python-basico', 'pacotes-ambientes', 'estruturas-essenciais', 'orientacao-objetos', 'tipos-memoria', 'debug-erros', 'testes-design', 'regex-ferramentas', 'git-avancado'],
    pt: {
      name: 'Campo 2 — Programação',
      tagline: 'Programar, organizar e testar: o ofício diário.',
      milestone: '1991 · Python — legível como pseudocódigo'
    },
    en: {
      name: 'Field 2 — Programming',
      tagline: 'Program, organize and test: the daily craft.',
      milestone: '1991 · Python — readable as pseudocode'
    }
  },
  {
    id: 'c3',
    blockIds: ['two-pointers', 'ordenacao-grafos', 'algoritmos-strings', 'arvores-heaps', 'union-find', 'recursao', 'hash-dinamica', 'dp-greedy', 'grafos-avancados', 'arvores-avancadas', 'coloracao-grafos', 'treewidth-fpt'],
    pt: {
      name: 'Campo 3 — Algoritmos',
      tagline: 'Medir, estruturar, dividir: o coração das entrevistas.',
      milestone: '1968 · Dijkstra — caminhos mais curtos'
    },
    en: {
      name: 'Field 3 — Algorithms',
      tagline: 'Measure, structure, divide: the heart of interviews.',
      milestone: '1968 · Dijkstra — shorter paths'
    }
  },
  {
    id: 'c4',
    blockIds: ['portas-logica', 'ula-circuitos', 'hardware-software', 'bits-bytes', 'inteiros-complemento2', 'ponto-flutuante-ieee', 'ascii-unicode', 'paridade-checksums', 'compressao-intro', 'imagens-audio-digital', 'cpu-hack', 'assembly-riscv', 'arquitetura', 'conjunto-instrucoes-isa', 'registradores-pilha-chamadas', 'modos-enderecamento', 'interrupcoes-excecoes', 'syscall-abi', 'codigo-maquina-encoding', 'microarquitetura-intro', 'memoria-cache', 'pipeline-paralelismo', 'hierarquia-memoria', 'benchmark-profiling', 'predicao-desvios', 'paralelismo-simd', 'otimizacao-compilador', 'energy-power-wall', 'risc-cisc-arm'],
    pt: {
      name: 'Campo 4 — Arquitetura',
      tagline: 'Do transistor ao pipeline: onde o software encontra o ferro.',
      milestone: '1945 · von Neumann — o relatório que virou arquitetura'
    },
    en: {
      name: 'Field 4 — Architecture',
      tagline: 'From transistor to pipeline: where software meets iron.',
      milestone: '1945 · von Neumann — the report that became architecture'
    }
  },
  {
    id: 'c5',
    blockIds: ['boot-kernel', 'so-processos', 'escalonamento', 'gerenciamento-memoria', 'enderecos-fisicos-virtuais', 'paginacao-segmentacao', 'tlb-traducao', 'swap-demand-paging', 'mmap-arquivos', 'protecao-isolamento', 'alocadores-malloc', 'garbage-collection', 'copy-on-write-fork', 'ipc-sinais', 'drivers-modulos', 'disco-particoes', 'sistemas-arquivos', 'journaling-recuperacao', 'permissoes-acesso', 'shell-scripting', 'chamadas-sistema', 'concorrencia', 'sincronizacao-locks', 'deadlock-livelock', 'paralelismo-smp', 'virtualizacao-containers', 'linux-admin'],
    pt: {
      name: 'Campo 5 — Sistemas Operacionais',
      tagline: 'Processos, memória e containers: o SO como gerente.',
      milestone: '1969 · Unix — quase tudo é arquivo'
    },
    en: {
      name: 'Field 5 — Operating Systems',
      tagline: 'Processes, memory and containers: the OS as manager.',
      milestone: '1969 · Unix — almost everything is a file'
    }
  },
  {
    id: 'c6',
    blockIds: ['modelos-osi', 'redes-http', 'ip-subredes', 'roteamento-bgp', 'redes-tcp-dns', 'tcp-udp', 'tls-certificados', 'websocket-grpc', 'sockets-pratica', 'cdn-edge'],
    pt: {
      name: 'Campo 6 — Redes',
      tagline: 'Do HTTP ao TCP: pacotes que atravessam o planeta.',
      milestone: '1983 · TCP/IP — a internet liga'
    },
    en: {
      name: 'Field 6 — Networks',
      tagline: 'From HTTP to TCP: packets crossing the planet.',
      milestone: '1983 · TCP/IP — the internet switches on'
    }
  },
  {
    id: 'c7',
    blockIds: ['sql-basico', 'sql-avancado', 'modelagem', 'normalizacao', 'armazenamento-indices', 'indices-otimizacao', 'otimizador-consultas', 'transacoes-nosql', 'nosql-documento', 'replicacao-backup', 'engenharia-dados'],
    pt: {
      name: 'Campo 7 — Bancos de Dados',
      tagline: 'Guardar bem e perguntar rápido: do SQL ao índice.',
      milestone: '1970 · Codd — o modelo relacional'
    },
    en: {
      name: 'Field 7 — Databases',
      tagline: 'Store well, ask fast: from SQL to indexes.',
      milestone: '1970 · Codd — the relational model'
    }
  },
  {
    id: 'c8',
    blockIds: ['sintaxe-gramaticas', 'automatos', 'interpretadores-ast', 'bytecode-vm', 'compiladores', 'linker-loader-elf', 'build-make-cmake', 'debug-gdb-valgrind', 'perfilamento-otimizacao', 'sistemas-tipos', 'paradigmas', 'programacao-logica', 'genericidade-traits', 'tratamento-erros', 'metaprogramacao-macros', 'funcional-avancado', 'concorrencia-linguagens', 'ferramentas-dsl'],
    pt: {
      name: 'Campo 8 — Linguagens',
      tagline: 'Reconhecer, traduzir, escolher: autômatos, compiladores e paradigmas.',
      milestone: '1958 · Lisp — código é dado'
    },
    en: {
      name: 'Field 8 — Languages',
      tagline: 'Recognize, translate, choose: automata, compilers, paradigms.',
      milestone: '1958 · Lisp — code is data'
    }
  },
  {
    id: 'c9',
    blockIds: ['colaboracao', 'clean-code', 'apis-web', 'mensageria-eventos', 'caching-estrategias', 'arquitetura-software', 'design-patterns', 'system-design', 'cicd-deploy', 'observabilidade-sre'],
    pt: {
      name: 'Campo 9 — Engenharia',
      tagline: 'Construir junto e publicar sempre: do monolito ao deploy.',
      milestone: '2001 · Agile — software funcionando'
    },
    en: {
      name: 'Field 9 — Engineering',
      tagline: 'Build together, ship always: from monolith to deploy.',
      milestone: '2001 · Agile — working software'
    }
  },
  {
    id: 'c10',
    blockIds: ['linguagens-regulares', 'gramaticas-livres', 'maquinas-turing', 'computabilidade', 'indecidibilidade', 'complexidade-pnp', 'np-completude', 'aleatoriedade-aproximacao', 'logica-computacional', 'criptografia-informacao'],
    pt: {
      name: 'Campo 10 — Teoria',
      tagline: 'O limite do computável: decidir, reduzir, criptografar.',
      milestone: '1936 · Turing — o que dá para decidir'
    },
    en: {
      name: 'Field 10 — Theory',
      tagline: 'The limits of computing: decide, reduce, encrypt.',
      milestone: '1936 · Turing — what can be decided'
    }
  },
  {
    id: 'c11',
    blockIds: ['distribuidos', 'consenso-raft', 'replicacao-sharding', 'consistencia-cap', 'relogios-distribuidos', 'tolerancia-falhas', 'streaming-kafka', 'armazenamento-distribuido', 'transacoes-saga', 'kubernetes-basico'],
    pt: {
      name: 'Campo 11 — Distribuídos',
      tagline: 'Acordar sem centro: consistência sob partição.',
      milestone: '2007 · Dynamo — disponibilidade extrema'
    },
    en: {
      name: 'Field 11 — Distributed',
      tagline: 'Agree with no center: consistency under partition.',
      milestone: '2007 · Dynamo — extreme availability'
    }
  },
  {
    id: 'c12',
    blockIds: ['seguranca', 'cripto-simetrica', 'pki-tls', 'seguranca-pratica', 'owasp-top10', 'auth-oauth', 'seguranca-software', 'seguranca-redes', 'forense-incidentes', 'privacidade-lgpd'],
    pt: {
      name: 'Campo 12 — Segurança',
      tagline: 'Atacar para defender: do hash ao pentest.',
      milestone: '1976 · Diffie-Hellman — segredo em público'
    },
    en: {
      name: 'Field 12 — Security',
      tagline: 'Attack to defend: from hashes to pentests.',
      milestone: '1976 · Diffie-Hellman — secrets in public'
    }
  },
  {
    id: 'c13',
    blockIds: ['ia-ml', 'busca-planejamento', 'regressao-validacao', 'ml-classico', 'arvores-ensembles', 'deep-learning', 'visao-cnn', 'embeddings-rag', 'llms-pratica', 'agentes-mlops'],
    pt: {
      name: 'Campo 13 — IA',
      tagline: 'Do clássico ao LLM: aprender com dados.',
      milestone: '2012 · AlexNet — o verão profundo'
    },
    en: {
      name: 'Field 13 — AI',
      tagline: 'From classic to LLM: learning from data.',
      milestone: '2012 · AlexNet — the deep summer'
    }
  },
  {
    id: 'c14',
    blockIds: ['html-css', 'javascript-dom', 'react-spa', 'frontend-web', 'backend-rest', 'docker-compose', 'terraform-iac', 'cloud-aws', 'nuvem-devops', 'hci-ux'],
    pt: {
      name: 'Campo 14 — Aplicadas',
      tagline: 'Sua frente: web ou nuvem, publique.',
      milestone: '1991 · Web + Linux — publicar virou poder'
    },
    en: {
      name: 'Field 14 — Applied',
      tagline: 'Your front: web or cloud, ship it.',
      milestone: '1991 · Web + Linux — shipping became power'
    }
  },
  {
    id: 'c15',
    blockIds: ['projeto-final', 'entrevistas-tecnicas', 'entrevista-comportamental', 'system-design-entrevista', 'portfolio-github', 'contribuicao-oss', 'carreira-junior', 'comunicacao-tecnica', 'etica-tecnologia', 'futuro-tendencias'],
    pt: {
      name: 'Campo 15 — Fluência',
      tagline: 'Provar e refletir: entrevista e ética.',
      milestone: '2015 · Blind 75 — padrões, não pânico'
    },
    en: {
      name: 'Field 15 — Fluency',
      tagline: 'Prove and reflect: interviews and ethics.',
      milestone: '2015 · Blind 75 — patterns, not panic'
    }
  },
  {
    id: 'c16',
    blockIds: ['design-patterns-avancado', 'testes-mutuacao', 'refatoracao-legado', 'cripto-aplicada-tls', 'pentest-red-team', 'resposta-incidentes'],
    pt: {
      name: 'Campo 16 — Escala e Segurança',
      tagline: 'Domínios, testes e segredos: software que aguenta o mundo.',
      milestone: '2011 · Software devora o mundo (Andreessen)'
    },
    en: {
      name: 'Field 16 — Scale and Security',
      tagline: 'Domains, tests and secrets: software that holds up the world.',
      milestone: '2011 · Software eats the world (Andreessen)'
    }
  },
  {
    id: 'c17',
    blockIds: ['replicacao-consistencia', 'mensageria-streaming', 'service-mesh-observabilidade', 'nuvem-multi-regiao', 'chaos-resiliencia', 'capstone-plataforma'],
    pt: {
      name: 'Campo 17 — Distribuídos e Nuvem',
      tagline: 'Do serviço ao planeta: réplicas, filas e regiões.',
      milestone: '2014 · Kubernetes open-source (Google)'
    },
    en: {
      name: 'Field 17 — Distributed Systems and Cloud',
      tagline: 'From service to planet: replicas, queues and regions.',
      milestone: '2014 · Kubernetes open-source (Google)'
    }
  },
  {
    id: 'c18',
    blockIds: ['arquitetura-gpu', 'cuda-fundamentos', 'memoria-gpu-otimizacao', 'profiling-nsight', 'bibliotecas-aceleradas', 'tensor-cores-precisao', 'triton-kernels', 'treino-distribuido', 'tpu-xla', 'serving-gpu'],
    pt: {
      name: 'Campo 18 — GPU e CUDA',
      tagline: 'Milhares de núcleos: do warp ao serving por token.',
      milestone: '2012 · AlexNet nas GPUs (Krizhevsky)'
    },
    en: {
      name: 'Field 18 — GPU and CUDA',
      tagline: 'Thousands of cores: from warp to per-token serving.',
      milestone: '2012 · AlexNet on GPUs (Krizhevsky)'
    }
  },
  {
    id: 'c19',
    blockIds: ['features-avaliacao', 'regressao-regularizacao', 'arvores-boosting', 'ml-probabilistico', 'otimizacao-ml', 'cnns-rnns', 'treino-escala', 'capstone-tabular'],
    pt: {
      name: 'Campo 19 — ML Clássico',
      tagline: 'Do feature ao boosting: aprender com dados tabulares.',
      milestone: '2016 · XGBoost e o ML tabular (Chen & Guestrin)'
    },
    en: {
      name: 'Field 19 — Classical ML',
      tagline: 'From features to boosting: learning from tabular data.',
      milestone: '2016 · XGBoost and tabular ML (Chen & Guestrin)'
    }
  },
  {
    id: 'c20',
    blockIds: ['nlp-classico', 'embeddings-palavras', 'tokenizacao-bpe', 'atencao-transformer', 'bert-gpt-pretraining', 'finetuning-instrucao', 'alinhamento-rlhf', 'avaliacao-llm', 'capstone-nlp'],
    pt: {
      name: 'Campo 20 — NLP e LLMs',
      tagline: 'Do n-grama ao alinhamento: máquinas que leem e escrevem.',
      milestone: '2017 · Attention is all you need (Vaswani et al.)'
    },
    en: {
      name: 'Field 20 — NLP and LLMs',
      tagline: 'From n-grams to alignment: machines that read and write.',
      milestone: '2017 · Attention is all you need (Vaswani et al.)'
    }
  },
  {
    id: 'c21',
    blockIds: ['rag-avancado', 'quantizacao-gguf', 'lora-peft', 'inferencia-vllm', 'agentes-react', 'orquestracao-agentes', 'seguranca-llm', 'capstone-agente'],
    pt: {
      name: 'Campo 21 — IA em Produção',
      tagline: 'Do modelo ao agente: RAG, quantização e ação com ferramentas.',
      milestone: '2022 · ChatGPT e o boom dos agentes (OpenAI)'
    },
    en: {
      name: 'Field 21 — Production AI',
      tagline: 'From model to agent: RAG, quantization and tool-using action.',
      milestone: '2022 · ChatGPT and the agent boom (OpenAI)'
    }
  }
];

export function allFieldIds(): string[] {
  return FIELDS.map((s) => s.id);
}

export function getField(id: string): FieldMeta | undefined {
  return FIELDS.find((s) => s.id === id);
}

/** Ordem do trilho: C0 → C21 (lista plana de blocos na ordem sugerida). */
export function fieldOrder(): string[] {
  return FIELDS.flatMap((s) => s.blockIds);
}

/** Vizinhos no trilho (anterior/próxima + posição), p/ navegação entre aulas. */
export function blockNeighbors(blockId: string): {
  prevId: string | null;
  nextId: string | null;
  index: number;
  total: number;
} {
  const flat = fieldOrder();
  const index = flat.indexOf(blockId);
  if (index < 0) return { prevId: null, nextId: null, index: -1, total: flat.length };
  return {
    prevId: index > 0 ? flat[index - 1] : null,
    nextId: index + 1 < flat.length ? flat[index + 1] : null,
    index,
    total: flat.length
  };
}

/** {done, total} de blocos concluídos na fase. */
export function fieldScore(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  fieldId: string
): { done: number; total: number } {
  const field = getField(fieldId);
  if (!field) return { done: 0, total: 0 };
  const done = field.blockIds.filter((id) => isBlockDone(p, id, resourceCounts[id] ?? 0)).length;
  return { done, total: field.blockIds.length };
}

export function isFieldDone(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  fieldId: string
): boolean {
  const { done, total } = fieldScore(p, resourceCounts, fieldId);
  return total > 0 && done === total;
}

/** Posição de um bloco dentro da camada de fases. */
export interface BlockPosition {
  field: FieldMeta;
  fieldIdx: number;
  blockIdx: number;
}

export function blockField(blockId: string): BlockPosition | null {
  const fieldIdx = FIELDS.findIndex((s) => s.blockIds.includes(blockId));
  if (fieldIdx < 0) return null;
  return { field: FIELDS[fieldIdx], fieldIdx, blockIdx: FIELDS[fieldIdx].blockIds.indexOf(blockId) };
}

/**
 * Aula aberta = fase aberta E (primeira da fase OU anterior 100% concluída).
 * Cadeado entre aulas (decisão 2026-09-06, noite).
 */
export function isBlockOpen(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  blockId: string
): boolean {
  const pos = blockField(blockId);
  if (!pos) return false;
  if (!isFieldOpen(p, resourceCounts, pos.field.id)) return false;
  if (pos.blockIdx === 0) return true;
  const prev = pos.field.blockIds[pos.blockIdx - 1];
  return isBlockDone(p, prev, resourceCounts[prev] ?? 0);
}

/** Fase aberta = primeira, ou anterior 100% concluída (cadeado entre fases). */
export function isFieldOpen(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  fieldId: string
): boolean {
  const idx = FIELDS.findIndex((s) => s.id === fieldId);
  if (idx < 0) return false;
  if (idx === 0) return true;
  return isFieldDone(p, resourceCounts, FIELDS[idx - 1].id);
}
