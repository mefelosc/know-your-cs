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
  blockIds: string[];
  pt: FieldText;
  en: FieldText;
  /** Capa do briefing (paridade pt/en; só Commons domínio público). */
  cover: FieldCover;
}

/**
 * Trilho de CAMPOS (§4, decisão 2026-09-06): os blocos agrupados em
 * 17 campos (C0 Pré-requisitos → C15 Fluência) exibidos como identidade
 * principal da jornada — sem numeração global "19/273" como rótulo.
 * Campo N abre com 100% do anterior concluído (cadeado entre campos;
 * dentro do campo e nos blocos, ordem segue sugestão, bloco com cadeado
 * no anterior). Matemática (C1) pode correr em paralelo desde o início.
 * 2026-09-10: campos que não eram áreas viraram blocos das suas áreas (c16→c9/c12,
 * c17→c11/c14); blocos de lógica/sistemas que estavam em C1/C2 foram para C4, que
 * se dividiu em "Sistemas digitais" (C4) e "Arquitetura e organização" (C4b).
 * 2026-09-10 (2): C18–C21 (GPU, ML clássico, NLP/LLMs, IA em produção) viraram blocos
 * de C13 — a área de IA deixou de ser 5 campos. Ids seguem estáveis; a numeração
 * exibida é sequencial na ordem da jornada.
 * 2026-09-10 (3): "Aplicações web" sobe para depois de Programação (era o penúltimo
 * campo ensinando HTML/CSS/JS); nuvem/infra vai para Distribuídos, que já era o campo
 * de nuvem distribuída.
 */
export const FIELDS: FieldMeta[] = [
  {
    id: 'c0',
    papel: 'rampa',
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
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/TI-Silent-700-745-Keyboard-View.JPG/960px-TI-Silent-700-745-Keyboard-View.JPG',
      alt: { pt: 'Teclado do terminal TI Silent 700, teclas bege e uma tecla vermelha', en: 'Keyboard of a TI Silent 700 terminal, beige keys and one red key' },
      caption: { pt: 'O terminal TI Silent 700 (1971): a porta de entrada da máquina — teclado, linha de comando e paciência.', en: 'The TI Silent 700 terminal (1971): the door into the machine — keyboard, command line and patience.' },
      credit: 'Foto: Engicoder, domínio público / Photo: Engicoder, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:TI-Silent-700-745-Keyboard-View.JPG'
    }
  },
  {
    id: 'c1',
    blockIds: ['conjuntos-funcoes', 'teoria-numeros', 'prob-estatistica', 'algebra-linear', 'calculo-otimizacao', 'combinatoria-inducao', 'recorrencias-series', 'grafos-intro', 'big-o'],
    pt: {
      name: 'Campo 1 — Matemática',
      tagline: 'A matemática que o código cobra. Pode correr em paralelo desde o início.',
      milestone: '300 a.C. · Euclides — algoritmo antes do computador'
    },
    en: {
      name: 'Field 1 — Mathematics',
      tagline: 'The math code charges. May run in parallel from the start.',
      milestone: '300 BC · Euclid — algorithms before computers'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Title_page_of_Sir_Henry_Billingsley%27s_first_English_version_of_Euclid%27s_Elements%2C_1570_%28560x900%29.jpg/960px-Title_page_of_Sir_Henry_Billingsley%27s_first_English_version_of_Euclid%27s_Elements%2C_1570_%28560x900%29.jpg',
      alt: { pt: 'Página de rosto de Os Elementos de Euclides, edição de 1570', en: 'Title page of Euclid’s Elements, 1570 edition' },
      caption: { pt: 'Os Elementos de Euclides, edição de 1570: axiomas, provas e a matemática que o código herdou.', en: 'Euclid’s Elements, 1570 edition: axioms, proofs and the mathematics code inherited.' },
      credit: 'Página de rosto (1570), domínio público / Title page (1570), public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Title_page_of_Sir_Henry_Billingsley%27s_first_English_version_of_Euclid%27s_Elements,_1570_(560x900).jpg'
    }
  },
  {
    id: 'c2',
    blockIds: ['pensamento-computacional', 'python-basico', 'pacotes-ambientes', 'estruturas-essenciais', 'orientacao-objetos', 'tipos-memoria', 'debug-erros', 'testes-design', 'regex-ferramentas', 'git-avancado'],
    pt: {
      name: 'Campo 2 — Programação',
      tagline: 'Programar, organizar e testar: o ofício diário.',
      milestone: '1991 · Python — legível como pseudocódigo'
    },
    en: {
      name: 'Field 2 — Programming',
      tagline: 'Program, organize and test: the daily craft.',
      milestone: '1991 · Python — readable as pseudocode'
    },
    cover: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Grace_Hopper_in_the_1940s.webp',
      alt: { pt: 'Retrato de Grace Hopper nos anos 1940', en: 'Portrait of Grace Hopper in the 1940s' },
      caption: { pt: 'Grace Hopper (anos 1940): criou o compilador e ensinou a máquina a ler linguagem humana.', en: 'Grace Hopper (1940s): she built the compiler and taught machines to read human language.' },
      credit: 'Grace Hopper, anos 1940, domínio público / Grace Hopper in the 1940s, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Grace_Hopper_in_the_1940s.webp'
    }
  },
  {
    id: 'c14',
    blockIds: ['html-css', 'javascript-dom', 'react-spa', 'frontend-web', 'backend-rest', 'docker-compose', 'hci-ux'],
    pt: {
      name: 'Campo 3 — Aplicadas',
      tagline: 'Construir e publicar: da página ao serviço no ar.',
      milestone: '1991 · Web + Linux — publicar virou poder'
    },
    en: {
      name: 'Field 3 — Applied',
      tagline: 'Build and ship: from page to service in production.',
      milestone: '1991 · Web + Linux — shipping became power'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/US_Navy_040614-N-7952W-001_Information_Systems_Technician_1st_Class_Thomas_Dull%2C_left%2C_Lt._Stella_Nealy%2C_center%2C_and_Information_Systems_Technician_2nd_Class_Eduardo_Pallanes_study_a_computer_monitor_at_Naval_Network_and_Space.jpg/960px-thumbnail.jpg',
      alt: { pt: 'Técnicos de sistemas da Marinha dos EUA analisando um monitor', en: 'U.S. Navy information systems technicians studying a monitor' },
      caption: { pt: 'Sistemas em operação (Marinha dos EUA, 2004): a aplicação só existe quando alguém a usa.', en: 'Systems in operation (U.S. Navy, 2004): an application only exists when someone uses it.' },
      credit: 'Foto da Marinha dos EUA, domínio público / U.S. Navy photo, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:US_Navy_040614-N-7952W-001_Information_Systems_Technician_1st_Class_Thomas_Dull,_left,_Lt._Stella_Nealy,_center,_and_Information_Systems_Technician_2nd_Class_Eduardo_Pallanes_study_a_computer_monitor_at_Naval_Network_and_Space.jpg'
    }
  },
  {
    id: 'c3',
    blockIds: ['two-pointers', 'ordenacao-grafos', 'algoritmos-strings', 'arvores-heaps', 'union-find', 'recursao', 'hash-dinamica', 'dp-greedy', 'grafos-avancados', 'arvores-avancadas', 'coloracao-grafos', 'treewidth-fpt'],
    pt: {
      name: 'Campo 4 — Algoritmos',
      tagline: 'Medir, estruturar, dividir: o coração das entrevistas.',
      milestone: '1968 · Dijkstra — caminhos mais curtos'
    },
    en: {
      name: 'Field 4 — Algorithms',
      tagline: 'Measure, structure, divide: the heart of interviews.',
      milestone: '1968 · Dijkstra — shorter paths'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Solutio_problematis_ad_geometriam_situs_pertinentis%2C_Fig._1_-_Cleaned_Up.png/960px-Solutio_problematis_ad_geometriam_situs_pertinentis%2C_Fig._1_-_Cleaned_Up.png',
      alt: { pt: 'Figura do artigo de Euler sobre as pontes de Königsberg (1736)', en: 'Figure from Euler’s 1736 Königsberg bridges paper' },
      caption: { pt: 'Königsberg, 1736: Euler prova que não existe caminho — e a teoria dos grafos nasce.', en: 'Königsberg, 1736: Euler proves no such path exists — and graph theory is born.' },
      credit: 'Gravura do artigo de Euler (1736), domínio público / Euler’s paper figure (1736), public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Solutio_problematis_ad_geometriam_situs_pertinentis,_Fig._1_-_Cleaned_Up.png'
    }
  },
  {
    id: 'c4',
    blockIds: ['sinais-analogico-digital', 'bits-bytes', 'inteiros-complemento2', 'ponto-flutuante-ieee', 'ascii-unicode', 'paridade-checksums', 'compressao-intro', 'imagens-audio-digital', 'algebra-booleana', 'tabelas-verdade', 'simplificacao-karnaugh', 'portas-logica', 'portas-logicas-familias', 'ula-circuitos', 'somadores-subtratores', 'multiplexadores-decodificadores', 'latches-flipflops', 'registradores-contadores', 'memorias-sram-dram', 'maquinas-estado', 'simuladores-hdl', 'amostragem-quantizacao', 'relogio-clock-sincronismo', 'hardware-software', 'cpu-hack'],
    pt: {
      name: 'Campo 5 — Sistemas digitais',
      tagline: 'Do transistor à máquina: representação, portas, memória e o que roda embaixo.',
      milestone: '1947 · Bardeen, Brattain e Shockley — o transistor'
    },
    en: {
      name: 'Field 5 — Digital Systems',
      tagline: 'From transistor to machine: representation, gates, memory and what runs underneath.',
      milestone: '1947 · Bardeen, Brattain and Shockley — the transistor'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg/960px-Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg',
      alt: { pt: 'Glen Beck e Betty Snyder programando o ENIAC, sala cheia de painéis', en: 'Glen Beck and Betty Snyder programming the ENIAC, a hall of panels' },
      caption: { pt: 'ENIAC (1946): válvulas, interruptores e cabos — o digital no osso.', en: 'ENIAC (1946): vacuum tubes, switches and cables — digital down to the bone.' },
      credit: 'Foto do Exército dos EUA, domínio público / U.S. Army photo, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg'
    }
  },
  {
    id: 'c4b',
    blockIds: ['arquitetura', 'conjunto-instrucoes-isa', 'codigo-maquina-encoding', 'assembly-riscv', 'modos-enderecamento', 'registradores-pilha-chamadas', 'syscall-abi', 'interrupcoes-excecoes', 'microarquitetura-intro', 'memoria-cache', 'hierarquia-memoria', 'pipeline-paralelismo', 'predicao-desvios', 'paralelismo-simd', 'benchmark-profiling', 'otimizacao-compilador', 'energy-power-wall', 'risc-cisc-arm'],
    pt: {
      name: 'Campo 6 — Arquitetura e organização',
      tagline: 'ISA, pipeline e cache: onde o software encontra o silício.',
      milestone: '1964 · IBM System/360 — a ISA que separou software de hardware'
    },
    en: {
      name: 'Field 6 — Architecture and Organization',
      tagline: 'ISA, pipeline and cache: where software meets silicon.',
      milestone: '1964 · IBM System/360 — the ISA that split software from hardware'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Cray-1_%281%29.jpg/960px-Cray-1_%281%29.jpg',
      alt: { pt: 'Supercomputador Cray-1 com o banco circular ao redor', en: 'Cray-1 supercomputer with its circular bench around it' },
      caption: { pt: 'Cray-1 (1975): arquitetura como escultura — a máquina mais bela já construída.', en: 'Cray-1 (1975): architecture as sculpture — the most beautiful machine ever built.' },
      credit: 'Foto: NecroBones, domínio público / Photo: NecroBones, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Cray-1_(1).jpg'
    }
  },
  {
    id: 'c5',
    blockIds: ['boot-kernel', 'so-processos', 'escalonamento', 'gerenciamento-memoria', 'enderecos-fisicos-virtuais', 'paginacao-segmentacao', 'tlb-traducao', 'swap-demand-paging', 'mmap-arquivos', 'protecao-isolamento', 'alocadores-malloc', 'garbage-collection', 'copy-on-write-fork', 'ipc-sinais', 'drivers-modulos', 'disco-particoes', 'sistemas-arquivos', 'journaling-recuperacao', 'permissoes-acesso', 'shell-scripting', 'chamadas-sistema', 'concorrencia', 'sincronizacao-locks', 'deadlock-livelock', 'paralelismo-smp', 'virtualizacao-containers', 'linux-admin'],
    pt: {
      name: 'Campo 7 — Sistemas Operacionais',
      tagline: 'Processos, memória e containers: o SO como gerente.',
      milestone: '1969 · Unix — quase tudo é arquivo'
    },
    en: {
      name: 'Field 7 — Operating Systems',
      tagline: 'Processes, memory and containers: the OS as manager.',
      milestone: '1969 · Unix — almost everything is a file'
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
    id: 'c6',
    blockIds: ['modelos-osi', 'redes-http', 'ip-subredes', 'roteamento-bgp', 'redes-tcp-dns', 'tcp-udp', 'tls-certificados', 'websocket-grpc', 'sockets-pratica', 'cdn-edge'],
    pt: {
      name: 'Campo 8 — Redes',
      tagline: 'Do HTTP ao TCP: pacotes que atravessam o planeta.',
      milestone: '1983 · TCP/IP — a internet liga'
    },
    en: {
      name: 'Field 8 — Networks',
      tagline: 'From HTTP to TCP: packets crossing the planet.',
      milestone: '1983 · TCP/IP — the internet switches on'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Arpanet_logical_map%2C_march_1977.png/960px-Arpanet_logical_map%2C_march_1977.png',
      alt: { pt: 'Mapa lógico da ARPANET, março de 1977', en: 'ARPANET logical map, March 1977' },
      caption: { pt: 'ARPANET, 1977: 57 nós ligados por linhas alugadas — o mapa fundador da internet.', en: 'ARPANET, 1977: 57 nodes on leased lines — the founding map of the internet.' },
      credit: 'Mapa da ARPANET (1977), domínio público / ARPANET map (1977), public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Arpanet_logical_map,_march_1977.png'
    }
  },
  {
    id: 'c7',
    blockIds: ['sql-basico', 'sql-avancado', 'modelagem', 'normalizacao', 'armazenamento-indices', 'indices-otimizacao', 'otimizador-consultas', 'transacoes-nosql', 'nosql-documento', 'replicacao-backup', 'engenharia-dados'],
    pt: {
      name: 'Campo 9 — Bancos de Dados',
      tagline: 'Guardar bem e perguntar rápido: do SQL ao índice.',
      milestone: '1970 · Codd — o modelo relacional'
    },
    en: {
      name: 'Field 9 — Databases',
      tagline: 'Store well, ask fast: from SQL to indexes.',
      milestone: '1970 · Codd — the relational model'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Keypunch_operator_1950_census_IBM_016.jpg/960px-Keypunch_operator_1950_census_IBM_016.jpg',
      alt: { pt: 'Operadora de perfuratriz de cartões do censo de 1950', en: 'Keypunch operator, 1950 U.S. census' },
      caption: { pt: 'Cartões perfurados, 1950: o dado entrava perfurado e saía relatório — o ancestral do banco de dados.', en: 'Punched cards, 1950: data went in as holes and came out as reports — the database’s ancestor.' },
      credit: 'Censo dos EUA (1950), domínio público / U.S. Census Bureau (1950), public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Keypunch_operator_1950_census_IBM_016.jpg'
    }
  },
  {
    id: 'c8',
    blockIds: ['sintaxe-gramaticas', 'automatos', 'interpretadores-ast', 'bytecode-vm', 'compiladores', 'linker-loader-elf', 'build-make-cmake', 'debug-gdb-valgrind', 'perfilamento-otimizacao', 'sistemas-tipos', 'paradigmas', 'programacao-logica', 'genericidade-traits', 'tratamento-erros', 'metaprogramacao-macros', 'funcional-avancado', 'concorrencia-linguagens', 'ferramentas-dsl'],
    pt: {
      name: 'Campo 10 — Linguagens',
      tagline: 'Reconhecer, traduzir, escolher: autômatos, compiladores e paradigmas.',
      milestone: '1958 · Lisp — código é dado'
    },
    en: {
      name: 'Field 10 — Languages',
      tagline: 'Recognize, translate, choose: automata, compilers, paradigms.',
      milestone: '1958 · Lisp — code is data'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Motorola_6800_Assembly_Language.png/960px-Motorola_6800_Assembly_Language.png',
      alt: { pt: 'Listagem em linguagem de montagem do Motorola 6800', en: 'Motorola 6800 assembly language listing' },
      caption: { pt: 'Listing de assembly do 6800: entre a linguagem e o chip existe um tradutor — objeto de estudo do campo.', en: 'A 6800 assembly listing: between the language and the chip sits a translator — this field’s object of study.' },
      credit: 'Listing de assembly (Wikimedia Commons), domínio público / Assembly listing, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Motorola_6800_Assembly_Language.png'
    }
  },
  {
    id: 'c9',
    blockIds: ['colaboracao', 'clean-code', 'apis-web', 'mensageria-eventos', 'caching-estrategias', 'arquitetura-software', 'design-patterns', 'system-design', 'cicd-deploy', 'observabilidade-sre', 'design-patterns-avancado', 'testes-mutuacao', 'refatoracao-legado'],
    pt: {
      name: 'Campo 11 — Engenharia',
      tagline: 'Construir junto e publicar sempre: do monolito ao deploy.',
      milestone: '2001 · Agile — software funcionando'
    },
    en: {
      name: 'Field 11 — Engineering',
      tagline: 'Build together, ship always: from monolith to deploy.',
      milestone: '2001 · Agile — working software'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Margaret_Hamilton_-_restoration.jpg/960px-Margaret_Hamilton_-_restoration.jpg',
      alt: { pt: 'Margaret Hamilton ao lado das pilhas de listagens do Apollo', en: 'Margaret Hamilton beside the stacks of Apollo listings' },
      caption: { pt: 'Margaret Hamilton e o código de voo do Apollo (1969): engenharia de software antes do nome existir.', en: 'Margaret Hamilton and the Apollo flight code (1969): software engineering before the name existed.' },
      credit: 'NASA, restauração de Adam Cuerden, domínio público / NASA photo, restored by Adam Cuerden, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Margaret_Hamilton_-_restoration.jpg'
    }
  },
  {
    id: 'c10',
    blockIds: ['linguagens-regulares', 'gramaticas-livres', 'maquinas-turing', 'computabilidade', 'indecidibilidade', 'complexidade-pnp', 'np-completude', 'aleatoriedade-aproximacao', 'logica-computacional', 'criptografia-informacao'],
    pt: {
      name: 'Campo 12 — Teoria',
      tagline: 'O limite do computável: decidir, reduzir, criptografar.',
      milestone: '1936 · Turing — o que dá para decidir'
    },
    en: {
      name: 'Field 12 — Theory',
      tagline: 'The limits of computing: decide, reduce, encrypt.',
      milestone: '1936 · Turing — what can be decided'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/ARL_EDVAC_01.png/960px-ARL_EDVAC_01.png',
      alt: { pt: 'Corredor de gabinetes da sala de máquinas do EDVAC', en: 'Cabinet corridor of the EDVAC machine room' },
      caption: { pt: 'EDVAC (1949): o programa armazenado na memória — a ideia que tornou a computação universal.', en: 'EDVAC (1949): the program stored in memory — the idea that made computing universal.' },
      credit: 'Foto do Exército dos EUA, domínio público / U.S. Army photo, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:ARL_EDVAC_01.png'
    }
  },
  {
    id: 'c11',
    blockIds: ['distribuidos', 'consenso-raft', 'replicacao-sharding', 'consistencia-cap', 'relogios-distribuidos', 'tolerancia-falhas', 'streaming-kafka', 'armazenamento-distribuido', 'transacoes-saga', 'kubernetes-basico', 'replicacao-consistencia', 'mensageria-streaming', 'service-mesh-observabilidade', 'nuvem-multi-regiao', 'chaos-resiliencia', 'terraform-iac', 'cloud-aws', 'nuvem-devops', 'capstone-plataforma'],
    pt: {
      name: 'Campo 13 — Distribuídos',
      tagline: 'Acordar sem centro: consistência sob partição.',
      milestone: '2007 · Dynamo — disponibilidade extrema'
    },
    en: {
      name: 'Field 13 — Distributed',
      tagline: 'Agree with no center: consistency under partition.',
      milestone: '2007 · Dynamo — extreme availability'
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
    blockIds: ['seguranca', 'cripto-simetrica', 'pki-tls', 'seguranca-pratica', 'owasp-top10', 'auth-oauth', 'seguranca-software', 'seguranca-redes', 'forense-incidentes', 'privacidade-lgpd', 'cripto-aplicada-tls', 'pentest-red-team', 'resposta-incidentes'],
    pt: {
      name: 'Campo 14 — Segurança',
      tagline: 'Atacar para defender: do hash ao pentest.',
      milestone: '1976 · Diffie-Hellman — segredo em público'
    },
    en: {
      name: 'Field 14 — Security',
      tagline: 'Attack to defend: from hashes to pentests.',
      milestone: '1976 · Diffie-Hellman — secrets in public'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Interior_view_shows_large_walk-in_safe_in_main_room._Inscription_on_same_reads_Herring_Hall_Marvin_Safe_Co.%2C_Hamilton%2C_Ohio._Radial_markings_around_combination_lock_are_stains_HAER_WASH%2C18-BAISL%2C1F-4.tif/lossy-page1-960px-thumbnail.tif.jpg',
      alt: { pt: 'Porta de cofre de aço com mostrador de combinação', en: 'Steel walk-in vault door with combination lock' },
      caption: { pt: 'Cofre de aço: sigilo, integridade e disponibilidade — a tríade da segurança numa só porta.', en: 'A steel vault: secrecy, integrity, availability — the security triad in a single door.' },
      credit: 'HAER / Serviço de Parques Nacionais dos EUA, domínio público / HAER, U.S. National Park Service, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Interior_view_shows_large_walk-in_safe_in_main_room._Inscription_on_same_reads_Herring_Hall_Marvin_Safe_Co.,_Hamilton,_Ohio._Radial_markings_around_combination_lock_are_stains_HAER_WASH,18-BAISL,1F-4.tif'
    }
  },
  {
    id: 'c13',
    blockIds: ['ia-ml', 'busca-planejamento', 'regressao-validacao', 'ml-classico', 'arvores-ensembles', 'deep-learning', 'visao-cnn', 'embeddings-rag', 'llms-pratica', 'agentes-mlops', 'features-avaliacao', 'regressao-regularizacao', 'arvores-boosting', 'ml-probabilistico', 'otimizacao-ml', 'cnns-rnns', 'treino-escala', 'arquitetura-gpu', 'cuda-fundamentos', 'memoria-gpu-otimizacao', 'profiling-nsight', 'bibliotecas-aceleradas', 'tensor-cores-precisao', 'triton-kernels', 'treino-distribuido', 'tpu-xla', 'serving-gpu', 'nlp-classico', 'embeddings-palavras', 'tokenizacao-bpe', 'atencao-transformer', 'bert-gpt-pretraining', 'finetuning-instrucao', 'alinhamento-rlhf', 'avaliacao-llm', 'rag-avancado', 'quantizacao-gguf', 'lora-peft', 'inferencia-vllm', 'agentes-react', 'orquestracao-agentes', 'seguranca-llm', 'capstone-tabular', 'capstone-nlp', 'capstone-agente'],
    pt: {
      name: 'Campo 15 — IA',
      tagline: 'Do clássico ao agente: aprender, treinar e pôr em produção.',
      milestone: '2012 · AlexNet — o verão profundo'
    },
    en: {
      name: 'Field 15 — AI',
      tagline: 'From classic to agent: learn, train and ship.',
      milestone: '2012 · AlexNet — the deep summer'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Organization_of_a_biological_brain_and_a_perceptron.png/960px-Organization_of_a_biological_brain_and_a_perceptron.png',
      alt: { pt: 'Diagrama de 1958 comparando o cérebro biológico ao perceptron', en: '1958 diagram comparing a biological brain and a perceptron' },
      caption: { pt: 'Rosenblatt, 1958: o perceptron lado a lado com o cérebro — a pergunta fundadora da IA.', en: 'Rosenblatt, 1958: the perceptron next to the brain — the founding question of AI.' },
      credit: 'F. Rosenblatt (1958), domínio público / F. Rosenblatt (1958), public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Organization_of_a_biological_brain_and_a_perceptron.png'
    }
  },
  {
    id: 'c15',
    papel: 'final',
    blockIds: ['projeto-final', 'entrevistas-tecnicas', 'entrevista-comportamental', 'system-design-entrevista', 'portfolio-github', 'contribuicao-oss', 'carreira-junior', 'comunicacao-tecnica', 'etica-tecnologia', 'futuro-tendencias'],
    pt: {
      name: 'Campo 16 — Fluência',
      tagline: 'Provar e refletir: entrevista e ética.',
      milestone: '2015 · Blind 75 — padrões, não pânico'
    },
    en: {
      name: 'Field 16 — Fluency',
      tagline: 'Prove and reflect: interviews and ethics.',
      milestone: '2015 · Blind 75 — patterns, not panic'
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
