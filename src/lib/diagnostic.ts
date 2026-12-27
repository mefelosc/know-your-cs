/**
 * Diagnóstico rápido de lacunas (/diagnostico) — Onda 5.
 * 15 questões técnicas reais (3 por grande pilar de CC), 100% client-side.
 * Persistência: `kyc-diagnostic-v1` (incluído em `BACKUP_KEYS`).
 * Nunca falsifica o % de domínio real: aponta exatamente em quais campos estão
 * as lacunas e oferece atalho de 1 clique com Navegação livre.
 */
import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import type { Locale } from './i18n';

export const DIAGNOSTIC_KEY = 'kyc-diagnostic-v1';

export type PillarId = 'base' | 'algoritmos' | 'sistemas' | 'escala' | 'fronteira';

export interface DiagnosticPillar {
  id: PillarId;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  fieldIds: string[];
}

export interface DiagnosticQuestion {
  id: string;
  pillar: PillarId;
  targetFieldId: string;
  question: Record<Locale, string>;
  options: Record<Locale, [string, string, string, string]>;
  correctIndex: 0 | 1 | 2 | 3;
  explanation: Record<Locale, string>;
}

export interface DiagnosticResultState {
  completedAt: string;
  /** índice escolhido (0..3) ou -1 quando marcou "Não sei / pular". */
  answers: Record<string, number>;
}

export interface PillarScore {
  pillar: DiagnosticPillar;
  correct: number;
  total: number;
  status: 'solid' | 'partial' | 'gap';
  missedFieldIds: string[];
}

export interface DiagnosticReport {
  totalCorrect: number;
  totalQuestions: number;
  pillars: PillarScore[];
  /** Campos recomendados para atacar primeiro (ordenados das maiores lacunas para as menores). */
  recommendedFieldIds: string[];
}

export const DIAGNOSTIC_PILLARS: DiagnosticPillar[] = [
  {
    id: 'base',
    name: { pt: 'Hardware, Assembly e C', en: 'Hardware, Assembly & C' },
    subtitle: { pt: 'Bits, memória, ponteiros, CPU e compilação', en: 'Bits, memory, pointers, CPU and compilation' },
    fieldIds: ['logica-digital', 'programa-armazenado', 'assembly-montador', 'c-e-unix', 'bancada']
  },
  {
    id: 'algoritmos',
    name: { pt: 'Algoritmos, Estruturas e Teoria', en: 'Algorithms, Structures & Theory' },
    subtitle: { pt: 'Complexidade, árvores, grafos, DP e compiladores', en: 'Complexity, trees, graphs, DP and compilers' },
    fieldIds: ['c2', 'c3', 'c10', 'c8']
  },
  {
    id: 'sistemas',
    name: { pt: 'SO, Redes, Bancos e Segurança', en: 'OS, Networks, Databases & Security' },
    subtitle: { pt: 'Processos, memória virtual, TCP/HTTP, índices SQL e TLS', en: 'Processes, virtual memory, TCP/HTTP, SQL indexes and TLS' },
    fieldIds: ['c5', 'c6', 'c7', 'c12']
  },
  {
    id: 'escala',
    name: { pt: 'Engenharia, Web, Distribuídos e Cloud', en: 'Engineering, Web, Distributed & Cloud' },
    subtitle: { pt: 'System Design, cache HTTP, consenso Raft e containers', en: 'System Design, HTTP caching, Raft consensus and containers' },
    fieldIds: ['c9', 'c14', 'c11', 'c16']
  },
  {
    id: 'fronteira',
    name: { pt: 'IA, GPU, Gráficos e Especializações', en: 'AI, GPU, Graphics & Specializations' },
    subtitle: { pt: 'Transformers, paralelismo, gráficos 3D, mobile e embarcados', en: 'Transformers, parallelism, 3D graphics, mobile and embedded' },
    fieldIds: ['c13', 'c18', 'c17', 'embarcados-iot', 'mobile', 'computacao-quantica']
  }
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  // PILAR 1: BASE (Hardware, Assembly, C)
  {
    id: 'diag-base-1',
    pillar: 'base',
    targetFieldId: 'c-e-unix',
    question: {
      pt: 'Em C (arquitetura 64 bits onde sizeof(int) = 4), se `int *p` aponta para `0x1000`, para qual endereço `p + 3` aponta?',
      en: 'In C (64-bit where sizeof(int) = 4), if `int *p` points to `0x1000`, what address does `p + 3` point to?'
    },
    options: {
      pt: ['0x1003 (soma 3 bytes)', '0x100C (soma 3 × 4 = 12 bytes)', '0x1018 (soma 3 × 8 = 24 bytes)', 'Erro de compilação: não se soma inteiro a ponteiro'],
      en: ['0x1003 (adds 3 bytes)', '0x100C (adds 3 × 4 = 12 bytes)', '0x1018 (adds 3 × 8 = 24 bytes)', 'Compile error: integers cannot be added to pointers']
    },
    correctIndex: 1,
    explanation: {
      pt: 'A aritmética de ponteiros em C escala pelo tamanho do tipo apontado: p + k avança k × sizeof(*p) bytes (3 × 4 = 12 = 0xC).',
      en: 'Pointer arithmetic in C scales by the pointed type size: p + k advances by k × sizeof(*p) bytes (3 × 4 = 12 = 0xC).'
    }
  },
  {
    id: 'diag-base-2',
    pillar: 'base',
    targetFieldId: 'programa-armazenado',
    question: {
      pt: 'Por que percorrer uma matriz 2D em C linha por linha costuma ser muito mais rápido do que coluna por coluna?',
      en: 'Why is traversing a 2D array in C row by row typically much faster than column by column?'
    },
    options: {
      pt: ['Porque o compilador remove o laço interno automaticamente', 'Por localidade espacial: elementos da mesma linha ficam contíguos na mesma linha de cache L1', 'Porque endereços pares acessam a RAM em paralelo', 'Porque colunas sempre ficam gravadas no disco virtual'],
      en: ['Because the compiler deletes the inner loop automatically', 'Because of spatial locality: elements in the same row sit contiguously in the same L1 cache line', 'Because even addresses read RAM in parallel', 'Because columns are always stored on virtual disk']
    },
    correctIndex: 1,
    explanation: {
      pt: 'Em C a memória é row-major: ler elementos vizinhos traz blocos inteiros (64 bytes) para a cache L1, evitando cache misses a cada passo.',
      en: 'C stores matrices in row-major order: reading adjacent elements loads whole 64-byte cache lines into L1, avoiding cache misses on every step.'
    }
  },
  {
    id: 'diag-base-3',
    pillar: 'base',
    targetFieldId: 'assembly-montador',
    question: {
      pt: 'Numa função recursiva sem caso base, o que causa o erro de Stack Overflow?',
      en: 'In a recursive function missing a base case, what causes a Stack Overflow?'
    },
    options: {
      pt: ['O coletor de lixo trava o processo', 'Cada chamada reserva um novo frame na pilha (retorno e variáveis locais) até estourar o limite da região de pilha', 'A CPU fica sem registradores de propósito geral', 'O heap fragmenta todos os blocos de 4 KB'],
      en: ['The garbage collector freezes the process', 'Each call allocates a new stack frame (return address and locals) until it exceeds the stack segment limit', 'The CPU runs out of general-purpose registers', 'The heap fragments every 4 KB page']
    },
    correctIndex: 1,
    explanation: {
      pt: 'Cada chamada não otimizada em cauda empilha um novo frame baixando o ponteiro sp até invadir a página de guarda da pilha.',
      en: 'Every non-tail-optimized call pushes a new stack frame moving sp downward until it hits the stack guard page.'
    }
  },

  // PILAR 2: ALGORITMOS, ESTRUTURAS E TEORIA
  {
    id: 'diag-alg-1',
    pillar: 'algoritmos',
    targetFieldId: 'c3',
    question: {
      pt: 'Inserir 100.000 chaves já ordenadas (1, 2, 3…) numa Árvore Binária de Busca (BST) sem balanceamento faz a busca custar:',
      en: 'Inserting 100,000 already sorted keys (1, 2, 3…) into an unbalanced Binary Search Tree (BST) makes lookup cost:'
    },
    options: {
      pt: ['O(1) amortizado', 'O(log n) garantido', 'O(n) no pior caso, pois a árvore degenera em uma lista ligada', 'O(n log n) por busca'],
      en: ['Amortized O(1)', 'Guaranteed O(log n)', 'O(n) worst case because the tree degenerates into a linked list', 'O(n log n) per lookup']
    },
    correctIndex: 2,
    explanation: {
      pt: 'Sem rotações (AVL ou Rubro-Negra), chaves crescentes só penduram filhos à direita e a altura vira n.',
      en: 'Without rebalancing rotations (AVL or Red-Black), ascending keys only attach right children and height becomes n.'
    }
  },
  {
    id: 'diag-alg-2',
    pillar: 'algoritmos',
    targetFieldId: 'c3',
    question: {
      pt: 'Por que o algoritmo de Dijkstra padrão falha quando o grafo possui arestas com peso negativo?',
      en: 'Why does standard Dijkstra fail when a graph contains negative edge weights?'
    },
    options: {
      pt: ['Porque não consegue usar fila de prioridade', 'Porque assume que a menor distância até um vértice fechado nunca mais pode diminuir por um caminho futuro', 'Porque entra em loop infinito em qualquer grafo cíclico', 'Porque exige que todos os vértices tenham o mesmo grau'],
      en: ['Because it cannot use a priority queue', 'Because it assumes a finalized vertex distance can never be lowered later via another path', 'Because it loops forever on any cyclic graph', 'Because it requires every vertex to have equal degree']
    },
    correctIndex: 1,
    explanation: {
      pt: 'A escolha gulosa de Dijkstra fecha o nó de menor distância atual; uma aresta negativa descoberta depois quebra essa invariante (use Bellman-Ford).',
      en: 'Dijkstra greedily finalizes the closest node; a negative edge reached later can beat that distance (use Bellman-Ford instead).'
    }
  },
  {
    id: 'diag-alg-3',
    pillar: 'algoritmos',
    targetFieldId: 'c10',
    question: {
      pt: 'O que significa dizer que um problema é NP-completo?',
      en: 'What does it mean to say a problem is NP-complete?'
    },
    options: {
      pt: ['É impossível de resolver por qualquer computador', 'Está em NP (solução verificável em tempo polinomial) e todo problema de NP se reduz a ele em tempo polinomial', 'Leva obrigatoriamente tempo O(n²) para rodar', 'Só pode ser resolvido por computadores quânticos'],
      en: ['It is impossible to solve on any computer', 'It is in NP (solutions are poly-time verifiable) and every problem in NP reduces to it in polynomial time', 'It strictly takes O(n²) time to run', 'It can only be solved on quantum computers']
    },
    correctIndex: 1,
    explanation: {
      pt: 'NP-completo junta pertinência a NP com ser NP-difícil: um algoritmo polinomial para um único deles resolveria todos os problemas de NP em tempo polinomial.',
      en: 'NP-complete combines membership in NP with NP-hardness: a poly-time algorithm for any one of them would solve all of NP in polynomial time.'
    }
  },

  // PILAR 3: SISTEMAS (SO, Redes, Bancos, Segurança)
  {
    id: 'diag-sys-1',
    pillar: 'sistemas',
    targetFieldId: 'c5',
    question: {
      pt: 'Qual é a principal diferença estrutural entre dois processos separados e duas threads dentro do mesmo processo?',
      en: 'What is the core structural difference between two separate processes and two threads inside the same process?'
    },
    options: {
      pt: ['Threads não podem rodar em núcleos de CPU diferentes', 'Processos têm espaços de memória virtual isolados; threads dividem o mesmo espaço de endereços (heap e globais)', 'Processos nunca usam chamadas de sistema', 'Threads não possuem pilha própria'],
      en: ['Threads cannot run on different CPU cores', 'Processes have isolated virtual address spaces; threads share the same address space (heap and globals)', 'Processes never make system calls', 'Threads do not have their own stack']
    },
    correctIndex: 1,
    explanation: {
      pt: 'Cada thread tem sua própria pilha e registradores, mas divide o heap do processo — criando risco de condição de corrida sem sincronização.',
      en: 'Each thread has its own stack and registers, yet shares the process heap — creating race conditions without synchronization.'
    }
  },
  {
    id: 'diag-sys-2',
    pillar: 'sistemas',
    targetFieldId: 'c7',
    question: {
      pt: 'Você tem um índice composto em `(pais, cidade)` numa tabela de 10 milhões de linhas. Qual consulta NÃO aproveita bem a ordem desse índice B-Tree?',
      en: 'You have a composite index on `(country, city)` on a 10M-row table. Which query CANNOT effectively use this B-Tree index order?'
    },
    options: {
      pt: ["WHERE pais = 'BR'", "WHERE pais = 'BR' AND cidade = 'SP'", "WHERE cidade = 'SP' (sem filtrar pais)", "WHERE pais = 'BR' ORDER BY cidade"],
      en: ["WHERE country = 'US'", "WHERE country = 'US' AND city = 'NYC'", "WHERE city = 'NYC' (without filtering country)", "WHERE country = 'US' ORDER BY city"]
    },
    correctIndex: 2,
    explanation: {
      pt: 'A regra do prefixo à esquerda na B-Tree ordena primeiro por `pais` e só depois por `cidade`; filtrar apenas pela segunda coluna normalmente força varredura.',
      en: 'The leftmost-prefix rule sorts first by `country` and then by `city`; filtering only on the trailing column usually forces a full scan.'
    }
  },
  {
    id: 'diag-sys-3',
    pillar: 'sistemas',
    targetFieldId: 'c12',
    question: {
      pt: 'Qual é o jeito seguro de armazenar senhas de usuários em um banco de dados?',
      en: 'What is the safe way to store user passwords in a database?'
    },
    options: {
      pt: ['Criptografar com AES-256 usando uma chave fixa no código', 'Salvar SHA-256 simples sem salt', 'Usar função lenta resistente a GPU (Argon2id ou bcrypt) com salt único por usuário', 'Codificar em Base64 dentro de uma coluna oculta'],
      en: ['Encrypt with AES-256 using a fixed key in code', 'Store plain SHA-256 without a salt', 'Use a slow GPU-resistant hash (Argon2id or bcrypt) with a unique per-user salt', 'Encode in Base64 inside a hidden column']
    },
    correctIndex: 2,
    explanation: {
      pt: 'Salt único impede tabelas arco-íris e ataques em lote, enquanto Argon2id/bcrypt tornam força bruta com GPU cara demais.',
      en: 'A unique salt defeats rainbow tables and batch attacks, while Argon2id/bcrypt makes GPU brute-force prohibitively expensive.'
    }
  },

  // PILAR 4: ESCALA (Engenharia, Web, Distribuídos, Cloud)
  {
    id: 'diag-esc-1',
    pillar: 'escala',
    targetFieldId: 'c9',
    question: {
      pt: 'Uma API recebe 500 requisições/s e cada requisição leva em média 200 ms (0,2 s). Pela Lei de Little (L = λW), quantas requisições estão em andamento ao mesmo tempo?',
      en: 'An API receives 500 requests/s and each takes 200 ms (0.2 s) on average. By Little’s Law (L = λW), how many requests are in flight simultaneously?'
    },
    options: {
      pt: ['10 requisições', '100 requisições', '2.500 requisições', '500 requisições'],
      en: ['10 requests', '100 requests', '2,500 requests', '500 requests']
    },
    correctIndex: 1,
    explanation: {
      pt: 'L = 500 req/s × 0,2 s = 100 requisições simultâneas — se seu pool de conexões ou workers tiver só 50 slots, começa a enfileirar imediatamente.',
      en: 'L = 500 req/s × 0.2 s = 100 concurrent requests — if your connection pool or worker pool has only 50 slots, queueing starts immediately.'
    }
  },
  {
    id: 'diag-esc-2',
    pillar: 'escala',
    targetFieldId: 'c11',
    question: {
      pt: 'No protocolo de consenso Raft em um cluster de 5 nós, por que uma partição que isola 2 nós impede esse lado menor de confirmar escritas?',
      en: 'In the Raft consensus protocol on a 5-node cluster, why does a network partition isolating 2 nodes stop that minority side from committing writes?'
    },
    options: {
      pt: ['Porque o Raft só funciona com número par de nós', 'Porque confirmar uma entrada exige maioria (quórum de 3 nós), garantindo que qualquer dois quóruns se intersectem e nunca haja dois líderes válidos', 'Porque 2 nós não têm memória suficiente para guardar o log', 'Porque o TCP fecha conexões em partições menores'],
      en: ['Because Raft only works with an even number of nodes', 'Because committing requires a majority quorum (3 nodes), ensuring any two quorums overlap and preventing split-brain commits', 'Because 2 nodes lack memory to store the log', 'Because TCP closes sockets in small partitions']
    },
    correctIndex: 1,
    explanation: {
      pt: 'Sem quórum (⌊5/2⌋ + 1 = 3), o grupo isolado não pode eleger líder nem avançar commitIndex, evitando divergência irreversível.',
      en: 'Without a quorum (⌊5/2⌋ + 1 = 3), the minority cannot elect a leader or advance commitIndex, preventing split-brain divergence.'
    }
  },
  {
    id: 'diag-esc-3',
    pillar: 'escala',
    targetFieldId: 'c14',
    question: {
      pt: 'Um cliente manda `POST /pagamentos` e dá timeout na rede; ele reenvia o mesmo POST. O que evita cobrar o usuário duas vezes?',
      en: 'A client sends `POST /payments`, hits a network timeout, and retries the exact same POST. What prevents double-charging the user?'
    },
    options: {
      pt: ['Trocar HTTP/1.1 por HTTP/2', 'Usar uma Idempotency-Key única por intenção de compra, verificada atomicamente no servidor antes de cobrar', 'Aumentar o timeout do cliente para 5 minutos', 'Usar cache de navegador com ETag'],
      en: ['Switching from HTTP/1.1 to HTTP/2', 'Sending a unique Idempotency-Key per purchase attempt, checked atomically on the server before charging', 'Raising client timeout to 5 minutes', 'Using browser ETag caching']
    },
    correctIndex: 1,
    explanation: {
      pt: 'POST não é idempotente por natureza; a chave de idempotência permite ao servidor reconhecer o retry e devolver o resultado original sem reprocessar a cobrança.',
      en: 'POST is not naturally idempotent; an idempotency key lets the server recognize the retry and return the original result without charging again.'
    }
  },

  // PILAR 5: FRONTEIRA (IA, GPU, Gráficos, Mobile, IoT, Quântica)
  {
    id: 'diag-fr-1',
    pillar: 'fronteira',
    targetFieldId: 'c13',
    question: {
      pt: 'Na atenção escalada por produto interno do Transformer (`softmax(QKᵀ / √d_k) V`), por que dividimos por `√d_k` antes do softmax?',
      en: 'In Transformer scaled dot-product attention (`softmax(QKᵀ / √d_k) V`), why divide by `√d_k` before softmax?'
    },
    options: {
      pt: ['Para reduzir o número de parâmetros do modelo pela metade', 'Porque sem essa escala, produtos internos grandes em alta dimensão saturam o softmax e fazem os gradientes sumirem', 'Para impedir que o modelo leia tokens futuros', 'Para converter números negativos em positivos'],
      en: ['To cut the model parameter count in half', 'Because without scaling, large dot products in high dimensions saturate softmax and cause vanishing gradients', 'To stop the model from seeing future tokens', 'To turn negative numbers into positive ones']
    },
    correctIndex: 1,
    explanation: {
      pt: 'A variância do produto interno cresce proporcionalmente a d_k; dividir por √d_k mantém variância ~1 e evita saturação do softmax.',
      en: 'Dot-product variance grows linearly with d_k; dividing by √d_k keeps variance near 1 and prevents softmax saturation.'
    }
  },
  {
    id: 'diag-fr-2',
    pillar: 'fronteira',
    targetFieldId: 'c18',
    question: {
      pt: 'Pela Lei de Amdahl, se 20% do tempo de um programa é estritamente sequencial (não paralelizável), qual é o ganho máximo de velocidade mesmo com 1.000 núcleos?',
      en: 'By Amdahl’s Law, if 20% of a program’s runtime is strictly serial, what is the maximum possible speedup even with 1,000 cores?'
    },
    options: {
      pt: ['Até 800× mais rápido', 'No máximo 5× mais rápido (1 / 0,20)', 'No máximo 20× mais rápido', 'Infinito se a memória for compartilhada'],
      en: ['Up to 800× faster', 'At most 5× faster (1 / 0.20)', 'At most 20× faster', 'Unlimited if memory is shared']
    },
    correctIndex: 1,
    explanation: {
      pt: 'Mesmo reduzindo os 80% paralelos a quase zero, os 20% sequenciais continuam lá: teto = 1 / 0,20 = 5×.',
      en: 'Even if the 80% parallel section drops near zero, the 20% serial fraction remains: ceiling = 1 / 0.20 = 5×.'
    }
  },
  {
    id: 'diag-fr-3',
    pillar: 'fronteira',
    targetFieldId: 'embarcados-iot',
    question: {
      pt: 'Um sensor IoT a bateria precisa durar 1 ano. Qual mudança costuma multiplicar a autonomia com mais força?',
      en: 'A battery-powered IoT sensor needs to last 1 year. Which change typically extends battery life the most?'
    },
    options: {
      pt: ['Manter o rádio Wi-Fi conectado o tempo todo para economizar handshake', 'Manter o microcontrolador em deep sleep na maior parte do tempo e acordar só por segundos para transmitir (baixo duty cycle)', 'Aumentar o clock da CPU para o máximo permanentemente', 'Usar laço `while(1)` ocupado esperando o próximo minuto'],
      en: ['Keeping the Wi-Fi radio constantly connected to avoid handshakes', 'Keeping the microcontroller in deep sleep most of the time and waking briefly to transmit (low duty cycle)', 'Running the CPU clock at maximum continuously', 'Using a busy `while(1)` loop waiting for the next minute']
    },
    correctIndex: 1,
    explanation: {
      pt: 'O consumo médio é dominado pelo rádio e pela CPU ativa (dezenas de mA vs. dezenas de µA em deep sleep); cortar o duty cycle multiplica a vida da bateria.',
      en: 'Average draw is dominated by active radio/CPU (tens of mA vs. tens of µA in deep sleep); shrinking duty cycle multiplies battery life.'
    }
  }
];

/** Calcula o relatório completo por pilar e ordena os campos prioritários com lacunas. */
export function scoreDiagnostic(answers: Record<string, number>): DiagnosticReport {
  let totalCorrect = 0;
  const pillars: PillarScore[] = DIAGNOSTIC_PILLARS.map((pillar) => {
    const qs = DIAGNOSTIC_QUESTIONS.filter((q) => q.pillar === pillar.id);
    let correct = 0;
    const missedFieldIds: string[] = [];
    for (const q of qs) {
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
        totalCorrect += 1;
      } else if (!missedFieldIds.includes(q.targetFieldId)) {
        missedFieldIds.push(q.targetFieldId);
      }
    }
    const status: PillarScore['status'] =
      correct === qs.length ? 'solid' : correct >= Math.ceil(qs.length * 0.6) ? 'partial' : 'gap';
    return { pillar, correct, total: qs.length, status, missedFieldIds };
  });

  // Campos recomendados: primeiro os campos errados dos pilares 'gap', depois os de 'partial'
  const sortedPillars = [...pillars].sort((a, b) => a.correct / a.total - b.correct / b.total);
  const recommendedFieldIds: string[] = [];
  for (const ps of sortedPillars) {
    if (ps.status === 'solid') continue;
    for (const fid of ps.missedFieldIds) {
      if (!recommendedFieldIds.includes(fid)) recommendedFieldIds.push(fid);
    }
  }

  return {
    totalCorrect,
    totalQuestions: DIAGNOSTIC_QUESTIONS.length,
    pillars,
    recommendedFieldIds
  };
}

function loadDiagnostic(): DiagnosticResultState | null {
  if (!browser) return null;
  try {
    const raw = localStorage.getItem(DIAGNOSTIC_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DiagnosticResultState>;
    if (!parsed || typeof parsed !== 'object' || typeof parsed.answers !== 'object' || !parsed.answers) {
      return null;
    }
    return {
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : '',
      answers: parsed.answers
    };
  } catch {
    return null;
  }
}

export const diagnosticResult = writable<DiagnosticResultState | null>(loadDiagnostic());

if (browser) {
  diagnosticResult.subscribe((val) => {
    try {
      if (val === null) localStorage.removeItem(DIAGNOSTIC_KEY);
      else localStorage.setItem(DIAGNOSTIC_KEY, JSON.stringify(val));
    } catch {
      // ignora
    }
  });
}

export function saveDiagnosticAnswers(
  answers: Record<string, number>,
  completedAt: string = new Date().toISOString()
) {
  diagnosticResult.set({ completedAt, answers: { ...answers } });
}

export function resetDiagnostic() {
  diagnosticResult.set(null);
}
