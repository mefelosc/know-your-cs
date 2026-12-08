import { isBlockDone } from './progress';
import type { ProgressState } from './types';

export interface FieldText {
  name: string;
  tagline: string;
  milestone: string;
}

/** Capa do campo (briefing): imagem estática no Commons, domínio público, com crédito. */
export interface FieldCover {
  src: string;
  /** object-position do recorte no hero (retratos: '50% 22%' etc). Padrão: centro. */
  pos?: string;
  alt: { pt: string; en: string };
  caption: { pt: string; en: string };
  credit: string;
  creditUrl: string;
}

export interface FieldMeta {
  id: string;
  /** Papel na lei de pré-requisitos (docs/pre-requisitos.md): rampa = entrada,
   * final = fechamento. Campos sem papel participam da escada de faixas (P7). */
  papel?: 'rampa' | 'final';
  /** Campos que precisam estar 100% concluídos para abrir este campo.
   * `[]` = abre desde o início (Matemática corre em paralelo com a rampa).
   * Ausente = fallback linear (campo anterior da lista). */
  unlockAfter?: string[];
  blockIds: string[];
  pt: FieldText;
  en: FieldText;
  /** Capa do briefing (paridade pt/en; só Commons domínio público). */
  cover: FieldCover;
}

/**
 * Trilho de CAMPOS: os blocos agrupados em 20 campos (C0 Pré-requisitos →
 * C15 Fluência) exibidos como identidade principal da jornada — sem numeração
 * global "20/250" como rótulo.
 * Campo abre com as dependências de `unlockAfter` 100% concluídas (cadeado
 * entre campos; dentro do campo e nos blocos, ordem segue sugestão, bloco com
 * cadeado no anterior). Matemática (C1) corre em paralelo desde o início:
 * Programação (C2) depende de C0, não de C1.
 * 2026-09-10: campos que não eram áreas viraram blocos das suas áreas (c16→c9/c12,
 * c17→c11/c14); blocos de lógica/sistemas que estavam em C1/C2 foram para C4, que
 * se dividiu em "Sistemas digitais" (C4) e "Arquitetura e organização" (C4b).
 * 2026-09-10 (2): C18–C21 (GPU, ML clássico, NLP/LLMs, IA em produção) viraram blocos
 * de C13 — a área de IA deixou de ser 5 campos. Ids seguem estáveis; a numeração
 * exibida é sequencial na ordem da jornada.
 * 2026-09-10 (3): "Aplicações web" sobe para depois de Programação (era o penúltimo
 * campo ensinando HTML/CSS/JS); nuvem/infra vai para Distribuídos, que já era o campo
 * de nuvem distribuída.
 * 2026-12-07 (bottom-up macro): Teoria sobe para antes de Engenharia (autômatos vêm
 * de Linguagens); Web volta a ser eletiva (depois de Segurança); nuvem/infra sai de
 * Distribuídos para o campo próprio C16 "Cloud e Infraestrutura"; GPU/CUDA saem de IA
 * para o campo próprio C18 "Computação Paralela e GPUs"; toolchain/ELF vai de
 * Linguagens para Arquitetura, e coleta de lixo de SO para Linguagens. As eletivas
 * (C14, C16, C13, C18, C17, C15) abrem todas ao fechar Segurança (C12).
 * 2026-12-08 (fase 5C): C17 "Gráficos e interação" entra entre GPU (C18) e
 * Fluência (C15); o antigo "Campo 18 — Fluência" passa a Campo 19.
 * 2026-12-08 (fase 7A, escada estrita bottom-up): Hardware antes de Algoritmos
 * (C4 = Campo 3, C4b = Campo 4, C3 = Campo 5); Teoria antes de Linguagens
 * (C10 = Campo 7, C8 = Campo 8); Redes e Bancos depois de Teoria (C6 = Campo 9,
 * C7 = Campo 10); Engenharia em Campo 11. A escada real de `unlockAfter`:
 * c4←c2, c4b←c4, c3←c2+c4b, c5←c4b+c3, c10←c3, c8←c5+c10, c6←c5,
 * c7←c3+c5+c6, c9←c7+c8, c11←c6+c7+c9, c12←c6+c11.
 */
export const FIELDS: FieldMeta[] = [
  {
    id: 'c0',
    unlockAfter: [],
    papel: 'rampa',
    blockIds: ['por-que-computar', 'historia-da-computacao', 'como-estudar', 'ingles-tecnico', 'o-que-e-computacao', 'numeros-e-operacoes', 'numeros-codigos', 'anatomia-do-computador', 'o-que-e-um-programa', 'proposicoes-e-conectivos', 'pensamento-computacional', 'instalacao-ambiente', 'terminal-e-shell', 'git-essencial', 'pesquisa-eficaz', 'comunidade-oss', 'primeiro-repositorio'],
    pt: {
      name: 'Campo 0 — Pré-requisitos',
      tagline: 'Mapa, representação, aritmética, máquina e método: a rampa antes do primeiro código.',
      milestone: 'Hoje · chegar ao pseudocódigo verificável'
    },
    en: {
      name: 'Field 0 — Prerequisites',
      tagline: 'Map, representation, arithmetic, machine and method: the ramp before the first code.',
      milestone: 'Today · reach verifiable pseudocode'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/TI-Silent-700-745-Keyboard-View.JPG/960px-TI-Silent-700-745-Keyboard-View.JPG',
      alt: { pt: 'Teclado do terminal TI Silent 700, teclas bege e uma tecla vermelha', en: 'Keyboard of a TI Silent 700 terminal, beige keys and one red key' },
      caption: { pt: 'O terminal TI Silent 700 (1971): a porta de entrada da máquina, teclado, linha de comando e paciência.', en: 'The TI Silent 700 terminal (1971): the door into the machine, keyboard, command line and patience.' },
      credit: 'Foto: Engicoder, domínio público / Photo: Engicoder, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:TI-Silent-700-745-Keyboard-View.JPG'
    }
  },
  {
    id: 'c1',
    unlockAfter: [],
    blockIds: ['fracoes-razoes-porcentagem', 'potencias-raizes-logaritmos', 'algebra-basica', 'funcoes-e-graficos', 'somas-e-series', 'logica-e-quantificadores', 'provas-e-contraexemplos', 'conjuntos-relacoes-funcoes', 'inducao-e-recursao', 'contagem-e-combinatoria', 'teoria-numeros', 'grafos-intro', 'prob-estatistica', 'big-o', 'recorrencias-divide-conquer', 'algebra-linear', 'calculo-otimizacao'],
    pt: {
      name: 'Campo 1 — Matemática',
      tagline: 'A matemática que o código cobra. Pode correr em paralelo desde o início.',
      milestone: '300 a.C. · Euclides: algoritmo antes do computador'
    },
    en: {
      name: 'Field 1 — Mathematics',
      tagline: 'The math code charges. May run in parallel from the start.',
      milestone: '300 BC · Euclid: algorithms before computers'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Bentley_Snowflake_565.jpg/960px-Bentley_Snowflake_565.jpg',
      alt: { pt: 'Floco de neve nº 565 fotografado por Wilson Bentley (1902)', en: 'Snowflake #565 photographed by Wilson Bentley (1902)' },
      caption: { pt: 'Floco de Bentley (nº 565, 1902): a simetria hexagonal que a matemática descreve e a natureza desenha.', en: 'Bentley’s snowflake #565 (1902): the hexagonal symmetry mathematics describes and nature draws.' },
      credit: 'Wilson Bentley / NOAA, domínio público / Wilson Bentley, NOAA, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Bentley_Snowflake_565.jpg'
    }
  },
  {
    id: 'c2',
    unlockAfter: ['c0'],
    blockIds: ['python-basico', 'controle-de-fluxo', 'strings-e-texto', 'funcoes', 'estruturas-essenciais', 'arquivos-e-io', 'debug-erros', 'pacotes-ambientes', 'testes-design', 'orientacao-objetos', 'tipos-memoria', 'iteradores-e-geradores', 'regex', 'projeto-python'],
    pt: {
      name: 'Campo 2 — Programação',
      tagline: 'Do primeiro programa às estruturas, objetos, memória e ferramentas.',
      milestone: '1991 · Python: legível como pseudocódigo'
    },
    en: {
      name: 'Field 2 — Programming',
      tagline: 'From the first program to structures, objects, memory and tools.',
      milestone: '1991 · Python: readable as pseudocode'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Grace_Hopper.tiff/lossy-page1-960px-Grace_Hopper.tiff.jpg',
      pos: '50% 32%',
      alt: { pt: 'Retrato oficial de Grace Hopper, contra-almirante da Marinha dos EUA', en: 'Official portrait of Grace Hopper, U.S. Navy rear admiral' },
      caption: { pt: 'Grace Hopper: inventou o compilador e ensinou a máquina a ler linguagem humana.', en: 'Grace Hopper: she built the compiler and taught machines to read human language.' },
      credit: 'Foto: James S. Davis, Marinha dos EUA, domínio público / U.S. Navy photo by James S. Davis, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Grace_Hopper.tiff'
    }
  },
  {
    id: 'c4',
    unlockAfter: ['c2'],
    blockIds: ['transistor-moore', 'sinais-analogico-digital', 'algebra-booleana', 'portas-logica', 'bits-bytes', 'inteiros-complemento2', 'somadores-subtratores', 'multiplexadores-decodificadores', 'ula-circuitos', 'ponto-flutuante-ieee', 'paridade-checksums', 'compressao-intro', 'relogio-clock-sincronismo', 'latches-flipflops', 'registradores-contadores', 'memorias-sram-dram', 'maquinas-estado', 'cpu-hack'],
    pt: {
      name: 'Campo 3 — Sistemas digitais',
      tagline: 'Do transistor à máquina: representação, portas, memória e o que roda embaixo.',
      milestone: '1947 · Bardeen, Brattain e Shockley: o transistor'
    },
    en: {
      name: 'Field 3 — Digital Systems',
      tagline: 'From transistor to machine: representation, gates, memory and what runs underneath.',
      milestone: '1947 · Bardeen, Brattain and Shockley: the transistor'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg/960px-Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg',
      alt: { pt: 'Glen Beck e Betty Snyder programando o ENIAC, sala cheia de painéis', en: 'Glen Beck and Betty Snyder programming the ENIAC, a hall of panels' },
      caption: { pt: 'ENIAC (1946): válvulas, interruptores e cabos, o digital no osso.', en: 'ENIAC (1946): vacuum tubes, switches and cables, digital down to the bone.' },
      credit: 'Foto do Exército dos EUA, domínio público / U.S. Army photo, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg'
    }
  },
  {
    id: 'c4b',
    unlockAfter: ['c4'],
    blockIds: ['arquitetura', 'conjunto-instrucoes-isa', 'codigo-maquina-encoding', 'assembly-riscv', 'modos-enderecamento', 'registradores-pilha-chamadas', 'interrupcoes-excecoes', 'c-ponteiros-memoria', 'c-structs-alocacao', 'linker-loader-elf', 'build-make-cmake', 'debug-gdb-valgrind', 'microarquitetura-intro', 'pipeline-paralelismo', 'predicao-desvios', 'memoria-cache', 'paralelismo-simd', 'risc-cisc-arm'],
    pt: {
      name: 'Campo 4 — Arquitetura, Assembly e C',
      tagline: 'ISA, assembly, a ponte em C e a máquina que executa: do bit ao cache.',
      milestone: '1964 · IBM System/360: a ISA que separou software de hardware'
    },
    en: {
      name: 'Field 4 — Architecture, Assembly and C',
      tagline: 'ISA, assembly, the C bridge and the machine that runs it: from bit to cache.',
      milestone: '1964 · IBM System/360: the ISA that split software from hardware'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Cray-1_%281%29.jpg/960px-Cray-1_%281%29.jpg',
      alt: { pt: 'Supercomputador Cray-1 com o banco circular ao redor', en: 'Cray-1 supercomputer with its circular bench around it' },
      caption: { pt: 'Cray-1 (1975): arquitetura como escultura, a máquina mais bela já construída.', en: 'Cray-1 (1975): architecture as sculpture, the most beautiful machine ever built.' },
      credit: 'Foto: NecroBones, domínio público / Photo: NecroBones, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Cray-1_(1).jpg'
    }
  },
  {
    id: 'c3',
    unlockAfter: ['c2', 'c4b'],
    blockIds: ['estruturas-lineares', 'pilhas-filas-deques', 'recursao', 'busca-binaria-divisao', 'two-pointers', 'hash-dinamica', 'ordenacao-algoritmos', 'arvores-binarias-bst', 'heaps-prioridade', 'arvores-avancadas', 'algoritmos-strings', 'grafos-travessia', 'union-find', 'grafos-avancados', 'dp-greedy', 'fluxo-np-pratica'],
    pt: {
      name: 'Campo 5 — Algoritmos',
      tagline: 'Medir, estruturar, dividir: o coração das entrevistas.',
      milestone: '1968 · Dijkstra: caminhos mais curtos'
    },
    en: {
      name: 'Field 5 — Algorithms',
      tagline: 'Measure, structure, divide: the heart of interviews.',
      milestone: '1968 · Dijkstra: shorter paths'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Columbus_highway_interchange_aerial_view_-_DPLA_-_e98780343fefc9d352a68054771bcf82.jpg/960px-Columbus_highway_interchange_aerial_view_-_DPLA_-_e98780343fefc9d352a68054771bcf82.jpg',
      alt: { pt: 'Vista aérea de um entroncamento rodoviário', en: 'Aerial view of a highway interchange' },
      caption: { pt: 'Visto do céu, um entroncamento é um grafo: nós, arestas e a arte de achar o melhor caminho.', en: 'Seen from above, an interchange is a graph: nodes, edges and the art of finding the best path.' },
      credit: 'David E. Lucas (DPLA), domínio público / David E. Lucas (DPLA), public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Columbus_highway_interchange_aerial_view_-_DPLA_-_e98780343fefc9d352a68054771bcf82.jpg'
    }
  },
  {
    id: 'c5',
    unlockAfter: ['c4b', 'c3'],
    blockIds: ['boot-kernel', 'chamadas-sistema', 'so-processos', 'copy-on-write-fork', 'escalonamento', 'ipc-sinais', 'enderecos-fisicos-virtuais', 'paginacao-segmentacao', 'tlb-traducao', 'mmap-arquivos', 'alocadores-malloc', 'concorrencia', 'sincronizacao-locks', 'deadlock-livelock', 'drivers-modulos', 'sistemas-arquivos', 'virtualizacao-containers', 'linux-admin'],
    pt: {
      name: 'Campo 6 — Sistemas Operacionais',
      tagline: 'Boot, processos, memória e arquivos: o SO como gerente.',
      milestone: '1969 · Unix: quase tudo é arquivo'
    },
    en: {
      name: 'Field 6 — Operating Systems',
      tagline: 'Boot, processes, memory and files: the OS as manager.',
      milestone: '1969 · Unix: almost everything is a file'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/A_computer_operator_works_at_an_IBM_4381_four-window_work_station_in_a_computer_room_at_the_Arnold_Engineering_Development_Center%2C_where_numerous_mainframe_and_super_computers_are_u_-_DPLA_-_b8ef28c4e9b101b7ccc7f2e5ee1a68ed.jpeg/960px-thumbnail.jpeg',
      alt: { pt: 'Operador em estação IBM 4381 numa sala de computadores iluminada de vermelho', en: 'Operator at an IBM 4381 workstation in a red-lit computer room' },
      caption: { pt: 'Sala de computadores dos anos 1980: o SO é quem reparte a máquina entre todos.', en: 'A 1980s computer room: the OS is what shares the machine among everyone.' },
      credit: 'Foto do Departamento de Defesa dos EUA (DPLA), domínio público / U.S. Department of Defense photo (DPLA), public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:A_computer_operator_works_at_an_IBM_4381_four-window_work_station_in_a_computer_room_at_the_Arnold_Engineering_Development_Center,_where_numerous_mainframe_and_super_computers_are_u_-_DPLA_-_b8ef28c4e9b101b7ccc7f2e5ee1a68ed.jpeg'
    }
  },
  {
    id: 'c10',
    unlockAfter: ['c3'],
    blockIds: ['linguagens-regulares', 'gramaticas-livres', 'maquinas-turing', 'computabilidade', 'reducoes-chomsky', 'complexidade-pnp', 'np-completude', 'aleatoriedade-aproximacao', 'logica-computacional', 'teoria-da-informacao'],
    pt: {
      name: 'Campo 7 — Teoria',
      tagline: 'O limite do computável: reconhecer, decidir, reduzir, comprovar.',
      milestone: '1936 · Turing: o que dá para decidir'
    },
    en: {
      name: 'Field 7 — Theory',
      tagline: 'The limits of computing: recognise, decide, reduce, prove.',
      milestone: '1936 · Turing: what can be decided'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/ARL_EDVAC_01.png/960px-ARL_EDVAC_01.png',
      alt: { pt: 'Corredor de gabinetes da sala de máquinas do EDVAC', en: 'Cabinet corridor of the EDVAC machine room' },
      caption: { pt: 'EDVAC (1949): o programa armazenado na memória, a ideia que tornou a computação universal.', en: 'EDVAC (1949): the program stored in memory, the idea that made computing universal.' },
      credit: 'Foto do Exército dos EUA, domínio público / U.S. Army photo, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:ARL_EDVAC_01.png'
    }
  },
  {
    id: 'c8',
    unlockAfter: ['c5', 'c10'],
    blockIds: ['sintaxe-gramaticas', 'interpretadores-ast', 'bytecode-vm', 'garbage-collection', 'compiladores', 'sistemas-tipos', 'genericidade-traits', 'paradigmas', 'funcional-avancado', 'programacao-logica', 'tratamento-erros', 'concorrencia-linguagens', 'metaprogramacao-macros', 'ferramentas-dsl'],
    pt: {
      name: 'Campo 8 — Linguagens',
      tagline: 'Reconhecer, traduzir, escolher: compiladores, memória e paradigmas.',
      milestone: '1958 · Lisp: código é dado'
    },
    en: {
      name: 'Field 8 — Languages',
      tagline: 'Recognize, translate, choose: compilers, memory and paradigms.',
      milestone: '1958 · Lisp: code is data'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/PaperTapes-5and8Hole.jpg/960px-PaperTapes-5and8Hole.jpg',
      alt: { pt: 'Rolos de fita de papel perfurada', en: 'Rolls of punched paper tape' },
      caption: { pt: 'Fita de papel perfurada: o programa em papel, antes do disquete e da tela.', en: 'Punched paper tape: the program on paper, before floppies and screens.' },
      credit: 'Foto: TedColes, domínio público / Photo: TedColes, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:PaperTapes-5and8Hole.jpg'
    }
  },
  {
    id: 'c6',
    unlockAfter: ['c5'],
    blockIds: ['modelos-osi', 'camada-fisica-enlace', 'ip-subredes', 'roteamento-bgp', 'tcp-udp', 'sockets-pratica', 'dns-resolucao', 'redes-http', 'tls-certificados', 'websocket-grpc', 'cdn-edge', 'diagnostico-rede'],
    pt: {
      name: 'Campo 9 — Redes',
      tagline: 'Da camada física ao diagnóstico: o caminho do bit ao HTTP.',
      milestone: '1983 · TCP/IP: a internet liga'
    },
    en: {
      name: 'Field 9 — Networks',
      tagline: 'From the physical layer to diagnosis: the path from bit to HTTP.',
      milestone: '1983 · TCP/IP: the internet switches on'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/US_Navy_090902-N-9928E-009_Information_Systems_Technician_2nd_Class_Piotr_Zelaskowski%2C_from_San_Antonio%2C_Texas%2C_re-attaches_the_hard_drive_of_a_computer_in_the_automated_data_processing_server_room.jpg/960px-thumbnail.jpg',
      pos: '50% 55%',
      alt: { pt: 'Técnico de sistemas trabalhando no servidor de uma sala de processamento', en: 'Information systems technician working on a server in the data processing room' },
      caption: { pt: 'O cabo que carrega tudo: a rede é física antes de ser protocolo.', en: 'The cable that carries it all: the network is physical before it is protocol.' },
      credit: 'Foto da Marinha dos EUA, domínio público / U.S. Navy photo, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:US_Navy_090902-N-9928E-009_Information_Systems_Technician_2nd_Class_Piotr_Zelaskowski,_from_San_Antonio,_Texas,_re-attaches_the_hard_drive_of_a_computer_in_the_automated_data_processing_server_room.jpg'
    }
  },
  {
    id: 'c7',
    unlockAfter: ['c3', 'c5', 'c6'],
    blockIds: ['modelagem', 'normalizacao', 'sql-basico', 'sql-avancado', 'armazenamento-indices', 'indices-otimizacao', 'otimizador-consultas', 'transacoes-acid', 'wal-recuperacao', 'nosql-modelos', 'replicacao-backup', 'engenharia-dados'],
    pt: {
      name: 'Campo 10 — Bancos de Dados',
      tagline: 'Guardar bem e perguntar rápido: do SQL ao índice.',
      milestone: '1970 · Codd: o modelo relacional'
    },
    en: {
      name: 'Field 10 — Databases',
      tagline: 'Store well, ask fast: from SQL to indexes.',
      milestone: '1970 · Codd: the relational model'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Magnetic_tape_library_at_USDA.jpg/960px-Magnetic_tape_library_at_USDA.jpg',
      alt: { pt: 'Prateleiras de uma biblioteca de fitas magnéticas', en: 'Shelves of a magnetic tape library' },
      caption: { pt: 'Biblioteca de fitas (USDA): onde os dados dormiam antes da nuvem.', en: 'A tape library (USDA): where data slept before the cloud.' },
      credit: 'Departamento de Agricultura dos EUA, domínio público / U.S. Department of Agriculture photo, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Magnetic_tape_library_at_USDA.jpg'
    }
  },
  {
    id: 'c9',
    unlockAfter: ['c7', 'c8'],
    blockIds: ['git-em-equipe', 'clean-code', 'refatoracao-legado', 'design-patterns', 'testes-avancados', 'arquitetura-software', 'apis-web', 'caching-estrategias', 'mensageria-eventos', 'system-design', 'cicd-deploy', 'observabilidade-sre'],
    pt: {
      name: 'Campo 11 — Engenharia',
      tagline: 'Construir junto e publicar sempre: do monolito ao deploy.',
      milestone: '2001 · Agile: software funcionando'
    },
    en: {
      name: 'Field 11 — Engineering',
      tagline: 'Build together, ship always: from monolith to deploy.',
      milestone: '2001 · Agile: working software'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Margaret_Hamilton_-_restoration.jpg/960px-Margaret_Hamilton_-_restoration.jpg',
      pos: '50% 30%',
      alt: { pt: 'Margaret Hamilton ao lado das pilhas de listagens do Apollo', en: 'Margaret Hamilton beside the stacks of Apollo listings' },
      caption: { pt: 'Margaret Hamilton e o código de voo do Apollo (1969): engenharia de software antes do nome existir.', en: 'Margaret Hamilton and the Apollo flight code (1969): software engineering before the name existed.' },
      credit: 'NASA, restauração de Adam Cuerden, domínio público / NASA photo, restored by Adam Cuerden, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Margaret_Hamilton_-_restoration.jpg'
    }
  },
  {
    id: 'c11',
    unlockAfter: ['c6', 'c7', 'c9'],
    blockIds: ['distribuidos', 'relogios-distribuidos', 'replicacao-consistencia', 'sharding-particionamento', 'consistencia-cap', 'consenso-raft', 'transacoes-saga', 'armazenamento-distribuido', 'streaming-kafka', 'tolerancia-falhas', 'chaos-resiliencia', 'capstone-distribuido'],
    pt: {
      name: 'Campo 12 — Distribuídos',
      tagline: 'Acordar sem centro: consistência sob partição.',
      milestone: '2007 · Dynamo: disponibilidade extrema'
    },
    en: {
      name: 'Field 12 — Distributed',
      tagline: 'Agree with no center: consistency under partition.',
      milestone: '2007 · Dynamo: extreme availability'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Earth%27s_City_Lights_by_DMSP%2C_1994-1995_%28large%29.jpg/960px-Earth%27s_City_Lights_by_DMSP%2C_1994-1995_%28large%29.jpg',
      alt: { pt: 'Mapa-múndi com as luzes das cidades vistas à noite', en: 'World map of city lights seen at night' },
      caption: { pt: 'A Terra à noite (DMSP, 1994-95): a malha de luzes que os sistemas distribuídos imitam.', en: 'Earth at night (DMSP, 1994-95): the mesh of lights that distributed systems imitate.' },
      credit: 'NASA/DMSP, domínio público / NASA/DMSP, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Earth%27s_City_Lights_by_DMSP,_1994-1995_(large).jpg'
    }
  },
  {
    id: 'c12',
    unlockAfter: ['c6', 'c11'],
    blockIds: ['seguranca', 'cripto-simetrica', 'pki-tls', 'auth-oauth', 'owasp-top10', 'seguranca-software', 'seguranca-redes', 'resposta-incidentes', 'pentest-red-team', 'privacidade-lgpd'],
    pt: {
      name: 'Campo 13 — Segurança',
      tagline: 'Atacar para defender: do hash ao pentest.',
      milestone: '1976 · Diffie-Hellman: segredo em público'
    },
    en: {
      name: 'Field 13 — Security',
      tagline: 'Attack to defend: from hashes to pentests.',
      milestone: '1976 · Diffie-Hellman: secrets in public'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Porta_caveau_banca_-_Bank_vault_door_-_1967.png/960px-Porta_caveau_banca_-_Bank_vault_door_-_1967.png',
      pos: '58% 50%',
      alt: { pt: 'Porta de cofre de banco com volante de aço (1967)', en: 'Bank vault door with steel wheel (1967)' },
      caption: { pt: 'Cofre de banco (1967): a fechadura física que a criptografia traduz em matemática.', en: 'A bank vault (1967): the physical lock that cryptography translates into mathematics.' },
      credit: 'Foto: Aldo Moisio (1967), domínio público / Photo: Aldo Moisio (1967), public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Porta_caveau_banca_-_Bank_vault_door_-_1967.png'
    }
  },
  {
    id: 'c14',
    unlockAfter: ['c12'],
    blockIds: ['html-css', 'javascript-dom', 'react-spa', 'api-rest', 'autenticacao-web', 'acessibilidade-web', 'docker-compose', 'publicar-web'],
    pt: {
      name: 'Campo 14 — Aplicações web',
      tagline: 'Construir e publicar: da página ao serviço no ar.',
      milestone: '1991 · Web + Linux: publicar virou poder'
    },
    en: {
      name: 'Field 14 — Web Applications',
      tagline: 'Build and ship: from page to service in production.',
      milestone: '1991 · Web + Linux: shipping became power'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Defense.gov_News_Photo_110426-N-0569K-005_-_Seaman_Nathalie_G._Sanchez_operates_an_advanced_combat_direction_system_console_in_the_commanding_officer_s_tactical_plot_room_aboard_the_aircraft.jpg/960px-thumbnail.jpg',
      alt: { pt: 'Operadora em console de sistema com telas iluminadas', en: 'Operator at a system console with glowing screens' },
      caption: { pt: 'Console em operação (Marinha dos EUA): software em uso, no calor do momento.', en: 'A console in operation (U.S. Navy): software in use, in the heat of the moment.' },
      credit: 'Foto: Seaman Jared M. King, Marinha dos EUA, domínio público / U.S. Navy photo by Seaman Jared M. King, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Defense.gov_News_Photo_110426-N-0569K-005_-_Seaman_Nathalie_G._Sanchez_operates_an_advanced_combat_direction_system_console_in_the_commanding_officer_s_tactical_plot_room_aboard_the_aircraft.jpg'
    }
  },
  {
    id: 'c16',
    unlockAfter: ['c12'],
    blockIds: ['containers-producao', 'kubernetes-basico', 'terraform-iac', 'cloud-aws', 'nuvem-multi-regiao', 'capstone-plataforma'],
    pt: {
      name: 'Campo 15 — Cloud e Infraestrutura',
      tagline: 'Operar o que foi empacotado: cluster, infraestrutura como código e a nuvem de verdade.',
      milestone: '2006 · AWS EC2: a máquina virou aluguel'
    },
    en: {
      name: 'Field 15 — Cloud and Infrastructure',
      tagline: 'Operate what was packed: cluster, infrastructure as code and the real cloud.',
      milestone: '2006 · AWS EC2: the machine became rent'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/SunRackMountServers.jpg/960px-SunRackMountServers.jpg',
      alt: { pt: 'Sala de servidores com dois racks Sun microsystems atrás de uma divisória de vidro', en: 'Server room with two Sun microsystems racks behind a glass partition' },
      caption: { pt: 'A nuvem tem endereço: racks, cabos e refrigeração antes de qualquer "instância".', en: 'The cloud has an address: racks, cables and cooling before any "instance".' },
      credit: 'Foto: Raysonho, domínio público / Photo: Raysonho, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:SunRackMountServers.jpg'
    }
  },
  {
    id: 'c13',
    unlockAfter: ['c12'],
    blockIds: ['ia-ml', 'features-avaliacao', 'regressao-regularizacao', 'arvores-boosting', 'ml-probabilistico', 'deep-learning', 'otimizacao-ml', 'visao-cnn', 'nlp-embeddings', 'atencao-transformer', 'bert-gpt-pretraining', 'finetuning-alinhamento', 'rag-avaliacao-llm', 'agentes-seguranca-mlops'],
    pt: {
      name: 'Campo 16 — IA',
      tagline: 'Do clássico ao agente: aprender, treinar e pôr em produção.',
      milestone: '2012 · AlexNet: o verão profundo'
    },
    en: {
      name: 'Field 16 — AI',
      tagline: 'From classic to agent: learn, train and ship.',
      milestone: '2012 · AlexNet: the deep summer'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Robonaut_2.jpg/960px-Robonaut_2.jpg',
      pos: '50% 35%',
      alt: { pt: 'Robonaut 2, o robô humanóide da NASA', en: 'Robonaut 2, NASA’s humanoid robot' },
      caption: { pt: 'Robonaut 2 (NASA): a inteligência que sai do software e passa a agir no mundo.', en: 'Robonaut 2 (NASA): intelligence leaving software to act in the world.' },
      credit: 'NASA / Robert Markowitz, domínio público / NASA photo by Robert Markowitz, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Robonaut_2.jpg'
    }
  },
  {
    id: 'c18',
    unlockAfter: ['c12'],
    blockIds: ['arquitetura-gpu', 'cuda-fundamentos', 'memoria-gpu-otimizacao', 'profiling-nsight', 'tensor-cores-precisao', 'triton-kernels', 'treino-distribuido', 'inferencia-vllm'],
    pt: {
      name: 'Campo 17 — Computação Paralela e GPUs',
      tagline: 'Milhares de núcleos por kernel: GPUs, CUDA e treino em escala.',
      milestone: '2006 · CUDA: a GPU deixa de ser só vídeo'
    },
    en: {
      name: 'Field 17 — Parallel Computing and GPUs',
      tagline: 'Thousands of cores per kernel: GPUs, CUDA and training at scale.',
      milestone: '2006 · CUDA: the GPU stops being just video'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Asus_C501PS_Nvidia_Geforce_7600_graphics_card_1.JPG/960px-Asus_C501PS_Nvidia_Geforce_7600_graphics_card_1.JPG',
      alt: { pt: 'Placa de vídeo ASUS GeForce 7600 com dissipador prateado e conector PCI Express', en: 'ASUS GeForce 7600 graphics card with a silver heatsink and PCI Express connector' },
      caption: { pt: 'Uma placa de vídeo: milhares de núcleos simples feitos para fazer a mesma conta em paralelo.', en: 'A graphics card: thousands of simple cores built to run the same arithmetic in parallel.' },
      credit: 'Foto: MKFI, domínio público / Photo: MKFI, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Asus_C501PS_Nvidia_Geforce_7600_graphics_card_1.JPG'
    }
  },
  {
    id: 'c17',
    unlockAfter: ['c12'],
    blockIds: ['graficos-rasterizacao', 'graficos-pipeline-3d', 'iluminacao-texturas', 'ray-tracing', 'shaders-webgl', 'animacao-interpolacao'],
    pt: {
      name: 'Campo 18 — Gráficos e interação',
      tagline: 'Rasterizar, iluminar e animar: a imagem que a GPU desenha em paralelo.',
      milestone: '1963 · Sketchpad: desenhar virou interação'
    },
    en: {
      name: 'Field 18 — Graphics and Interaction',
      tagline: 'Rasterize, light and animate: the image the GPU draws in parallel.',
      milestone: '1963 · Sketchpad: drawing became interaction'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Mipmap_Aliasing_Comparison.png/960px-Mipmap_Aliasing_Comparison.png',
      alt: { pt: 'Piso xadrez renderizado sem mipmap à esquerda, cintilante ao longe, e com mipmap à direita, estável', en: 'A checkered floor rendered without mipmaps on the left, shimmering in the distance, and with mipmaps on the right, stable' },
      caption: { pt: 'Textura, amostragem e aliasing no mesmo quadro: a GPU escolhe uma versão menor da textura para o chão distante parar de cintilar.', en: 'Texture, sampling and aliasing in one frame: the GPU picks a smaller version of the texture so the distant floor stops shimmering.' },
      credit: 'Imagem: BillyBob CornCob, CC0, via Wikimedia Commons / Image: BillyBob CornCob, CC0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Mipmap_Aliasing_Comparison.png'
    }
  },
  {
    id: 'c15',
    unlockAfter: ['c12'],
    papel: 'final',
    blockIds: ['projeto-final', 'portfolio-github', 'comunicacao-tecnica', 'entrevistas-tecnicas', 'system-design-entrevista', 'carreira-junior', 'etica-tecnologia', 'futuro-tendencias'],
    pt: {
      name: 'Campo 19 — Fluência, carreira e ética',
      tagline: 'Provar, comunicar e responder: da demo pública ao primeiro emprego.',
      milestone: '2015 · Blind 75: padrões, não pânico'
    },
    en: {
      name: 'Field 19 — Fluency, career and ethics',
      tagline: 'Prove, communicate and answer: from public demo to first job.',
      milestone: '2015 · Blind 75: patterns, not panic'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LOC_Main_Reading_Room_Highsmith.jpg/960px-LOC_Main_Reading_Room_Highsmith.jpg',
      alt: { pt: 'Sala de leitura principal da Biblioteca do Congresso', en: 'Main Reading Room of the Library of Congress' },
      caption: { pt: 'Biblioteca do Congresso: o fim da jornada é saber estudar, perguntar e se apresentar.', en: 'The Library of Congress: the end of the journey is knowing how to study, ask and present yourself.' },
      credit: 'Carol M. Highsmith, Biblioteca do Congresso, domínio público / Carol M. Highsmith, Library of Congress, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:LOC_Main_Reading_Room_Highsmith.jpg'
    }
  }
];

export function allFieldIds(): string[] {
  return FIELDS.map((s) => s.id);
}

export function getField(id: string): FieldMeta | undefined {
  return FIELDS.find((s) => s.id === id);
}

/**
 * Campos que desbloqueiam `fieldId`: a lista explícita de `unlockAfter` ou,
 * no fallback linear, o campo imediatamente anterior. Ids órfãos são ignorados.
 */
export function unlockDependencies(fieldId: string): FieldMeta[] {
  const field = getField(fieldId);
  if (!field) return [];
  const idx = FIELDS.indexOf(field);
  const ids = field.unlockAfter ?? (idx > 0 ? [FIELDS[idx - 1].id] : []);
  return ids.map((id) => getField(id)).filter((f): f is FieldMeta => f !== undefined);
}

/**
 * Rótulo curto do campo para cartões (vitrine da home): separa o número exibido
 * do nome, porque o nome guarda os dois ("Campo 5 — Sistemas digitais").
 * O número vem do NOME (é ele que carrega a numeração sequencial da jornada —
 * ids C14/C3 fora de ordem provam por que não dá para usar o id nem o índice).
 */
export function fieldLabel(meta: FieldMeta, locale: 'pt' | 'en'): { num: string; title: string } {
  const nome = meta[locale].name;
  const m = nome.match(/^(?:Campo|Field)\s+(\d+)\s+—\s+(.+)$/);
  if (m) return { num: m[1], title: m[2].trim() };
  return { num: String(FIELDS.indexOf(meta)), title: nome };
}

/** Ordem do trilho: C0 → C15 (20 campos estáveis; lista plana na ordem sugerida). */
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

/**
 * Fase aberta = todas as dependências de `unlockAfter` 100% concluídas.
 * `[]` abre desde o início (Matemática corre em paralelo com a rampa).
 * Campo sem `unlockAfter` mantém o fallback linear (primeiro da lista ou
 * anterior 100% concluído).
 */
export function isFieldOpen(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  fieldId: string
): boolean {
  const idx = FIELDS.findIndex((s) => s.id === fieldId);
  if (idx < 0) return false;
  const field = FIELDS[idx];
  if (field.unlockAfter !== undefined) {
    return field.unlockAfter.every((depId) => isFieldDone(p, resourceCounts, depId));
  }
  return idx === 0 || isFieldDone(p, resourceCounts, FIELDS[idx - 1].id);
}
