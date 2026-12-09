import { isBlockDone } from './progress';
import type { ProgressState } from './types';
import type { LevelId } from './curriculum';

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
  /** Parte da Jornada (0–6): divisão narrativa v3. O filtro de Partes de /campos lê daqui. */
  part: number;
  /** Degrau do atlas: intro (alicerce) → core (obrigatório) → avancado (eletivas). */
  level: LevelId;
  /** Papel na lei de pré-requisitos (docs/pre-requisitos.md): rampa = entrada,
   * final = fechamento. Campos sem papel participam da escada de faixas (P7). */
  papel?: 'rampa' | 'final';
  /** Campos que precisam estar 100% concluídos para abrir este campo.
   * `[]` = abre desde o início (Matemática corre em paralelo com a rampa).
   * Ausente = fallback linear (campo anterior da lista). */
  unlockAfter?: string[];
  blockIds: string[];
  /** Ícone do campo na vitrine e no catálogo (emoji, um por campo). */
  icon: string;
  pt: FieldText;
  en: FieldText;
  /** Capa do briefing (paridade pt/en; só Commons domínio público). */
  cover: FieldCover;
}

/**
 * Trilho de CAMPOS: os blocos agrupados em 32 campos ativos (B20–B21 da v3)
 * exibidos como identidade principal da jornada — sem numeração global "29/287"
 * como rótulo.
 * Campo abre com as dependências de `unlockAfter` 100% concluídas (cadeado entre
 * campos; dentro do campo e nos blocos, ordem segue sugestão, bloco com cadeado no
 * anterior). Matemática (c1) corre em paralelo desde o início.
 *
 * Histórico: C0 pré-requisitos, C4 sistemas digitais e C4b arquitetura dividiram-se
 * nos campos 0–9 da v3 (`aprender-a-aprender`, `contar-e-calcular`,
 * `logica-e-informacao`, `mapa-do-predio`, `eletricidade-ao-chip`, `logica-digital`,
 * `programa-armazenado`, `assembly-montador`, `c-e-unix`, `bancada`), o Git ganhou
 * campo próprio (`controle-versao`) e a Parte 2 começa em C, não em Python.
 *
 * B0 (esqueleto) entregou 27 campos e os 250 blocos de então, com id e corpo
 * intactos. B11 fez nascer `eletricidade-ao-chip` com os nove blocos da Parte 1:
 * `transistor-moore` e `sinais-analogico-digital` subiram de `logica-digital` para
 * o campo novo (o chão físico vem antes da porta lógica), e `transistor-cmos`,
 * `circuito-integrado`, `lei-de-moore`, `fabricacao-de-chips`, `semicondutor-fisica`,
 * `eletricidade-e-circuito` e `rele-e-valvula` entraram com ele. `primeira-geracao`,
 * `embarcados-iot`, `mobile` e `computacao-quantica` nascem nos lotes seguintes;
 * `da-tecla-ao-pixel` ocupa `mapa-do-predio` desde B10 (o antigo
 * `anatomia-do-computador`). B12–B14 fecharam `logica-digital` em quinze blocos:
 * `portas-universais` (NAND/NOR completas), `karnaugh-minimizacao`,
 * `memoria-associativa` (CAM/TCAM) e `barramentos-e-buffers` entraram entre as
 * peças que já existiam, e a trilha passou a cobrir [0, 15) sem buraco. B15–B17
 * fecharam `programa-armazenado` em treze blocos, a Parte 1 inteira:
 * `von-neumann-edsac` entrou depois de `arquitetura` e `primeiro-programa-binario`
 * depois de `codigo-maquina-encoding`, para a escada passar pela ideia de 1945,
 * pelo ciclo, pela ISA, pelo encoding e só então pelo primeiro programa que roda;
 * a trilha cobre [0, 13) sem buraco. B18–B19 fecharam `assembly-montador` em oito
 * blocos (o montador inteiro, de `montador-por-dentro` a `montador-projeto`) e
 * B20–B21 abriram `primeira-geracao`, o campo novo da Parte 2, logo depois dele:
 * `hopper-a0` (o A-0 na fita), `fortran-1957` (a fórmula virando linguagem),
 * `cobol-lisp-algol` (as três apostas), `compilador-vs-interpretador`,
 * `arvore-das-linguagens`, `geracao-de-linguagens` (1GL a 4GL) e
 * `calculadora-maquina-de-pilha` fecham o campo em sete blocos. `c-e-unix` passou
 * a exigir `primeira-geracao` e o trilho virou Campo 10, com a cadeia toda
 * renumerada até o Campo 28. B22–B23 fecharam `c-e-unix` em doze blocos, na
 * ordem em que o C se aprende: `unix-e-o-c` abre com a linguagem que nasceu para
 * portar o sistema; `c-ponteiros-memoria` e `c-structs-alocacao` medem o passo do
 * ponteiro e o padding; `pre-processador-e-macros`, `tipos-e-undefined-behavior`
 * e `compilacao-separada` abrem o que o compilador faz antes e entre as unidades;
 * `c-arquivos-e-io`, `c-processos-e-pipes` e `malloc-por-dentro` entram no sistema;
 * `biblioteca-padrao-c`, `cat-wc-em-c` e `c-em-2026` fecham com a libc, o projeto
 * e onde o C ainda manda. B24–B25 fecharam `bancada` em onze blocos: `terminal-e-shell`
 * abre com o shell como linguagem, `tty-e-historia-do-terminal` e `path-e-ambiente`
 * abrem a interface e a busca, `editor-de-texto` e `man-e-documentacao` dão morada e
 * fonte primária, `gcc-e-o-compilador` entra antes dos três blocos de toolchain que
 * já existiam (`linker-loader-elf`, `build-make-cmake`, `debug-gdb-valgrind`), e
 * `instalacao-ambiente` fecha com a bancada real de C/Unix antes do projeto
 * `mini-shell-em-c`, que usa `fork`, `execvp` e `pipe`. B26–B28 fecharam a Parte 2
 * abrindo `c2` por dentro: `interpretador-por-dentro` entra logo depois de
 * `python-basico` e paga as duas promissórias do campo (`python-sobre-c` e
 * `interpretador-python`), levando a escada de `python oi.py` ao lexer, ao parser,
 * ao bytecode e ao `ceval`. B29–B30 abrem a Parte 3 pelo campo `c3`, que cresce de
 * 16 para 20 blocos: `analise-amortizada` entra depois de `hash-dinamica` e paga a
 * conta da dobra, `backtracking-e-poda` entra depois de `dp-greedy`, e a dupla
 * `benchmark-e-perfil` + `algoritmos-em-c` fecha o campo medindo antes de otimizar
 * e reconstruindo hash, heap e BFS em C com dono explícito de memória. O campo
 * segue a promessa do título — em C primeiro, depois em Python — em cada
 * `predecessor` e cada `aiLab`. B31 fecha `c10` em doze blocos: `kolmogorov-e-compressao`
 * mede a informação de um objeto só (o menor programa que o imprime) e
 * `circuitos-e-complexidade` troca a máquina sequencial pelo circuito, medindo
 * trabalho em portas e tempo em profundidade. Os dois entram entre
 * `logica-computacional` e `teoria-da-informacao`, e o campo inteiro ganhou
 * `predecessor`, `aiLab` e um `rebuild` em JS por bloco. B32 fecha `c8` em
 * dezessete blocos e com ele a Parte 3 inteira: `otimizacao-de-compilador` entra
 * logo depois de `compiladores` (a esteira que reescreve o que a geração de
 * código emitiu, pagando a conta da velocidade), `sistemas-tipos` passa a
 * depender dele e `verificacao-de-tipos-pratica` + `interpretador-proprio`
 * fecham o campo no gesto que prova o aprendizado: ler o erro do compilador como
 * prova e construir um interpretador de lexer a avaliador. B33 abre a Parte 4
 * fechando `c5` em dezoito blocos: `permissoes-e-usuarios` entra depois de
 * `deadlock-livelock` e transforma identidade em bit (o contrato que separa um
 * processo do outro), `escalonador-de-brinquedo` é o projeto que mede cinco
 * políticas com três números e `drivers-modulos` passa a depender dele, porque
 * antes de falar com o ferro o campo mede quem espera. Os dezesseis blocos
 * antigos ganharam `predecessor`, `aiLab`, `asOf` e `rebuild` em JS (tabela de
 * processos, mesa de syscalls, CoW por página, CFS, pipe, mapa de endereços,
 * tabela de páginas, TLB com LRU, mmap, free list, corrida, mutex, grafo de
 * espera, devices, inode e /proc). B34 abre `controle-versao` por dentro e o
 * leva de quatro para nove blocos, na ordem em que o histórico foi inventado:
 * `diff-e-patch` (a mudança que viaja sozinha, 1974) abre o campo pagando o
 * sistema de arquivos, `rcs-cvs-svn` mostra o servidor central e a branch como
 * cópia de diretório, `bitkeeper-e-o-precedente` conta a briga de 2005 que
 * gerou o Git, `mini-git` quita a promissória `mini-git-objeto` reconstruindo
 * blob, tree e commit até o id bater com o do Git de verdade, e
 * `git-bisect-e-historico` transforma o histórico em ferramenta de depuração.
 * `primeiro-repositorio` passa a fechar o campo, depois de `comunidade-oss`.
 * Os quatro blocos antigos ganharam `predecessor`, `aiLab`, `asOf 2026-12` e
 * `rebuild` em JS, e o campo fecha a rodada com 320 blocos.
 *
 * P6 (2026-12-09) fecha a Parte 6 com 380 blocos em 32 campos: os três campos
 * novos `embarcados-iot` (Campo 28, 8 blocos, abre com `c16`),
 * `mobile` (Campo 29, 7 blocos, abre com `c14`) e `computacao-quantica`
 * (Campo 30, 6 blocos, abre com `c16`) entram logo depois de `c17` e antes de
 * `c15`, que vira Campo 31 — Fechamento. `embarcados-tempo-real` quita
 * `tempo-real-escalonador` e `portas-quanticas` quita `porta-quantica`,
 * zerando as promissórias planejadas do livro-razão.
 */
export const FIELDS: FieldMeta[] = [
  {
    id: 'aprender-a-aprender',
    part: 0,
    level: 'intro',
    papel: 'rampa',
    unlockAfter: [],
    icon: '🧭',
    blockIds: [
      'por-que-computar',
      'como-estudar',
      'estudar-com-ia',
      'ingles-tecnico',
      'como-uma-ia-funciona',
      'contrato-com-ia',
      'pesquisa-eficaz'
    ],
    pt: {
      name: 'Campo 0 — Aprender a aprender',
      tagline: 'Método, inglês técnico e a IA por dentro: como estudar antes de tocar na máquina.',
      milestone: '1945 · Vannevar Bush: aumentar o intelecto, não substituí-lo'
    },
    en: {
      name: 'Field 0 — Learning how to learn',
      tagline: 'Method, technical English and AI from the inside: how to study before touching the machine.',
      milestone: '1945 · Vannevar Bush: augment the intellect, do not replace it'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Miniature_Bible_with_Magnifying_Glass_Given_to_Charles_A._Lindbergh_-_DPLA_-_d74e6a67f18a50bb96ca688917e04c9c_%28page_4%29.jpg/1920px-Miniature_Bible_with_Magnifying_Glass_Given_to_Charles_A._Lindbergh_-_DPLA_-_d74e6a67f18a50bb96ca688917e04c9c_%28page_4%29.jpg',
      alt: { pt: 'Bíblia em miniatura de 1901 com uma lupa ao lado', en: 'Miniature 1901 Bible with a magnifying glass beside it' },
      caption: { pt: 'Ler de perto: a lupa do método antes de qualquer linha de código.', en: 'Reading up close: the magnifying glass of method before any line of code.' },
      credit: 'David Bryce and Son (Glasgow, Scotland) / No restrictions, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Miniature_Bible_with_Magnifying_Glass_Given_to_Charles_A._Lindbergh_-_DPLA_-_d74e6a67f18a50bb96ca688917e04c9c_%28page_4%29.jpg'
    }
  },
  {
    id: 'contar-e-calcular',
    part: 0,
    level: 'intro',
    papel: 'rampa',
    unlockAfter: ['aprender-a-aprender'],
    icon: '🧮',
    blockIds: [
      'o-que-e-computacao',
      'historia-da-computacao',
      'numeros-e-operacoes',
      'algoritmo-de-euclides',
      'al-khwarizmi-algebra',
      'pascal-leibniz-calculadoras',
      'jacquard-tear',
      'babbage-lovelace',
      'hollerith-tabulation',
      'computadores-humanos'
    ],
    pt: {
      name: 'Campo 1 — Contar e calcular',
      tagline: 'Do ábaco ao cartão perfurado: a computação antes de existir computador.',
      milestone: '1642 · Pascal: a conta vira engrenagem'
    },
    en: {
      name: 'Field 1 — Counting and calculating',
      tagline: 'From the abacus to the punched card: computing before there was a computer.',
      milestone: '1642 · Pascal: arithmetic becomes gears'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Abacus_MET_cdi-st-g19.jpg/1920px-Abacus_MET_cdi-st-g19.jpg',
      alt: { pt: 'Ábaco de madeira com contas do acervo do Metropolitan Museum', en: 'Wooden abacus with beads from the Metropolitan Museum collection' },
      caption: { pt: 'O ábaco do Metropolitan: contar com as mãos foi o primeiro algoritmo executável.', en: 'The Metropolitan abacus: counting with your hands was the first executable algorithm.' },
      credit: 'The Metropolitan Museum of Art / Wikimedia Commons, CC0',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Abacus_MET_cdi-st-g19.jpg'
    }
  },
  {
    id: 'logica-e-informacao',
    part: 0,
    level: 'intro',
    papel: 'rampa',
    unlockAfter: ['contar-e-calcular'],
    icon: '🔀',
    blockIds: [
      'proposicoes-e-conectivos',
      'algebra-booleana',
      'shannon-rele-logica',
      'numeros-codigos',
      'unicode-e-texto',
      'bits-bytes',
      'bits-de-imagem-e-som',
      'compressao-intro',
      'paridade-checksums',
      'o-que-e-um-programa',
      'pensamento-computacional'
    ],
    pt: {
      name: 'Campo 2 — Lógica e informação',
      tagline: 'De Boole a Shannon, do bit ao UTF-8: como o mundo vira informação e a informação vira programa.',
      milestone: '1847 · Boole: a lógica vira cálculo'
    },
    en: {
      name: 'Field 2 — Logic and information',
      tagline: 'From Boole to Shannon, from bit to UTF-8: how the world becomes information and information becomes a program.',
      milestone: '1847 · Boole: logic becomes calculation'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Huffman_tree_2.svg/960px-Huffman_tree_2.svg.png',
      alt: { pt: 'Árvore de Huffman: folhas com símbolos e códigos binários nos ramos', en: 'Huffman tree: symbol leaves and binary codes on the branches' },
      caption: { pt: 'Uma árvore de Huffman: informação vira código, e o código vira bit.', en: 'A Huffman tree: information becomes code, and code becomes a bit.' },
      credit: 'Domínio público / Public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Huffman_tree_2.svg'
    }
  },
  {
    id: 'c1',
    part: 0,
    level: 'intro',
    unlockAfter: [],
    icon: '🔢',
    blockIds: ['fracoes-razoes-porcentagem', 'potencias-raizes-logaritmos', 'algebra-basica', 'funcoes-e-graficos', 'somas-e-series', 'logica-e-quantificadores', 'provas-e-contraexemplos', 'conjuntos-relacoes-funcoes', 'inducao-e-recursao', 'contagem-e-combinatoria', 'teoria-numeros', 'grafos-intro', 'prob-estatistica', 'big-o', 'recorrencias-divide-conquer', 'algebra-linear', 'calculo-otimizacao'],
    pt: {
      name: 'Campo 3 — Matemática',
      tagline: 'O trilho paralelo: a matemática que o código cobra, sem virar porteira.',
      milestone: '300 a.C. · Euclides: algoritmo antes do computador'
    },
    en: {
      name: 'Field 3 — Mathematics',
      tagline: 'The parallel track: the math code charges, without becoming a gate.',
      milestone: '300 BC · Euclid: an algorithm before computers'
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
    id: 'mapa-do-predio',
    part: 0,
    level: 'intro',
    papel: 'rampa',
    unlockAfter: ['logica-e-informacao'],
    icon: '🗺️',
    blockIds: ['da-tecla-ao-pixel'],
    pt: {
      name: 'Campo 4 — O mapa',
      tagline: 'Da tecla ao pixel numa passada: dez estações, o dono de cada uma e as promissórias que as Partes 1 a 6 pagam.',
      milestone: 'Do teclado ao pixel: o prédio inteiro numa passada'
    },
    en: {
      name: 'Field 4 — The map',
      tagline: 'From keypress to pixel in one pass: ten stations, their owners and the IOUs Parts 1 to 6 pay.',
      milestone: 'From keyboard to pixel: the whole building in one pass'
    },
    cover: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Apollo_Guidance_Computer_block_diagram.png',
      alt: { pt: 'Diagrama de blocos do computador de bordo da Apollo', en: 'Block diagram of the Apollo Guidance Computer' },
      caption: { pt: 'O diagrama do computador de bordo da Apollo: até a máquina que levou o homem à Lua é um desenho de blocos conversando.', en: 'The Apollo Guidance Computer block diagram: even the machine that took humans to the Moon is a drawing of blocks talking to each other.' },
      credit: 'NASA / Wikimedia Commons, domínio público',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Apollo_Guidance_Computer_block_diagram.png'
    }
  },
  {
    id: 'eletricidade-ao-chip',
    part: 1,
    level: 'intro',
    unlockAfter: ['mapa-do-predio'],
    icon: '⚡',
    blockIds: [
      'semicondutor-fisica',
      'eletricidade-e-circuito',
      'rele-e-valvula',
      'transistor-moore',
      'transistor-cmos',
      'sinais-analogico-digital',
      'circuito-integrado',
      'lei-de-moore',
      'fabricacao-de-chips'
    ],
    pt: {
      name: 'Campo 5 — Da eletricidade ao chip',
      tagline: 'Circuito, relé, válvula, transistor, CMOS: o chão que não se constrói no navegador.',
      milestone: '1947 · Bardeen, Brattain e Shockley: o transistor'
    },
    en: {
      name: 'Field 5 — From electricity to the chip',
      tagline: 'Circuit, relay, tube, transistor, CMOS: the floor you do not build in a browser.',
      milestone: '1947 · Bardeen, Brattain and Shockley: the transistor'
    },
    cover: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Replica-of-first-transistor.jpg',
      alt: { pt: 'Réplica do primeiro transistor de 1947', en: 'Replica of the first 1947 transistor' },
      caption: { pt: 'Réplica do contato pontual (1947): germânio e dois fios, a válvula virou grão sólido.', en: 'Point-contact replica (1947): germanium and two wires, the tube became a solid grain.' },
      credit: 'Domínio público / Public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Replica-of-first-transistor.jpg'
    }
  },
  {
    id: 'logica-digital',
    part: 1,
    level: 'intro',
    unlockAfter: ['eletricidade-ao-chip'],
    icon: '🔌',
    blockIds: ['portas-logica', 'portas-universais', 'inteiros-complemento2', 'somadores-subtratores', 'multiplexadores-decodificadores', 'ula-circuitos', 'karnaugh-minimizacao', 'relogio-clock-sincronismo', 'latches-flipflops', 'registradores-contadores', 'memorias-sram-dram', 'memoria-associativa', 'barramentos-e-buffers', 'maquinas-estado', 'ponto-flutuante-ieee'],
    pt: {
      name: 'Campo 6 — Lógica digital',
      tagline: 'Portas, somadores, ULA, flip-flops, memória: a máquina ganha peças.',
      milestone: '1937 · Shannon: a lógica vira circuito'
    },
    en: {
      name: 'Field 6 — Digital logic',
      tagline: 'Gates, adders, ALU, flip-flops, memory: the machine gets parts.',
      milestone: '1937 · Shannon: logic becomes a circuit'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/SN7400N_2.jpg/1280px-SN7400N_2.jpg',
      alt: { pt: 'Circuito integrado SN7400N: quatro portas NAND de duas entradas num pacote preto de 14 pinos', en: 'SN7400N integrated circuit: four two-input NAND gates in a black 14-pin package' },
      caption: { pt: 'SN7400N (Texas Instruments, 1973): quatro NAND num pacote de 14 pinos. A porta lógica deixou de ser desenho e virou peça de catálogo que se solda na bancada.', en: 'SN7400N (Texas Instruments, 1973): four NAND gates in a 14-pin package. The logic gate stopped being a drawing and became a catalogue part you solder on the bench.' },
      credit: 'Mister rf, CC BY-SA 4.0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:SN7400N_2.jpg'
    }
  },
  {
    id: 'programa-armazenado',
    part: 1,
    level: 'intro',
    unlockAfter: ['logica-digital'],
    icon: '💾',
    blockIds: [
      'arquitetura',
      'von-neumann-edsac',
      'cpu-hack',
      'conjunto-instrucoes-isa',
      'codigo-maquina-encoding',
      'primeiro-programa-binario',
      'boot-kernel',
      'microarquitetura-intro',
      'pipeline-paralelismo',
      'predicao-desvios',
      'memoria-cache',
      'paralelismo-simd',
      'risc-cisc-arm'
    ],
    pt: {
      name: 'Campo 7 — O computador de programa armazenado',
      tagline: 'von Neumann, ENIAC → EDSAC, busca-decodifica-executa: aqui roda o primeiro programa.',
      milestone: '1949 · EDSAC: o programa mora na memória'
    },
    en: {
      name: 'Field 7 — The stored-program computer',
      tagline: 'von Neumann, ENIAC → EDSAC, fetch-decode-execute: here the first program runs.',
      milestone: '1949 · EDSAC: the program lives in memory'
    },
    cover: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Intel_8080_Microprocessor.png',
      alt: { pt: 'Microprocessador Intel 8080 em close', en: 'Intel 8080 microprocessor close-up' },
      caption: { pt: 'Um processador inteiro num chip: a máquina de programa armazenado virou peça de catálogo.', en: 'A whole processor on one chip: the stored-program machine became a catalogue part.' },
      credit: 'CC BY-SA 4.0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Intel_8080_Microprocessor.png'
    }
  },
  {
    id: 'assembly-montador',
    part: 2,
    level: 'intro',
    unlockAfter: ['programa-armazenado'],
    icon: '🧾',
    blockIds: [
      'assembly-riscv',
      'mnemonicos-wilkes',
      'modos-enderecamento',
      'registradores-pilha-chamadas',
      'convencao-de-chamadas',
      'interrupcoes-excecoes',
      'montador-por-dentro',
      'montador-projeto'
    ],
    pt: {
      name: 'Campo 8 — Assembly e o montador',
      tagline: 'Mnemônicos, RISC-V, pilha, chamadas e o montador que traduz: o contrato da CPU em palavras.',
      milestone: '1949 · EDSAC: o número vira mnemônico'
    },
    en: {
      name: 'Field 8 — Assembly and the assembler',
      tagline: 'Mnemonics, RISC-V, stack, calls and the assembler that translates: the CPU contract in words.',
      milestone: '1949 · EDSAC: the number becomes a mnemonic'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/X86_Disassembly.pdf/page1-960px-X86_Disassembly.pdf.jpg',
      alt: { pt: 'Listagem de desmontagem x86 com endereços e mnemônicos', en: 'x86 disassembly listing with addresses and mnemonics' },
      caption: { pt: 'Uma listagem de desmontagem: mnemônico de um lado, byte do outro, o montador no meio.', en: 'A disassembly listing: mnemonic on one side, byte on the other, the assembler in between.' },
      credit: 'CC BY-SA 3.0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:X86_Disassembly.pdf'
    }
  },
  {
    id: 'primeira-geracao',
    part: 2,
    level: 'intro',
    unlockAfter: ['assembly-montador'],
    icon: '📜',
    blockIds: [
      'hopper-a0',
      'fortran-1957',
      'cobol-lisp-algol',
      'compilador-vs-interpretador',
      'arvore-das-linguagens',
      'geracao-de-linguagens',
      'calculadora-maquina-de-pilha'
    ],
    pt: {
      name: 'Campo 9 — A primeira geração',
      tagline: 'Hopper, Fortran, COBOL e Lisp: por que ninguém escreve mais em Assembly.',
      milestone: '1952 · Hopper: o programa que escreve programa'
    },
    en: {
      name: 'Field 9 — The first generation',
      tagline: 'Hopper, Fortran, COBOL and Lisp: why nobody writes Assembly anymore.',
      milestone: '1952 · Hopper: the program that writes programs'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Univac_I_Supervisory_Control_Console_at_CHM.jpg/1280px-Univac_I_Supervisory_Control_Console_at_CHM.jpg',
      alt: { pt: 'Console de supervisão do UNIVAC I, com fileiras de chaves e luzes num painel metálico', en: 'UNIVAC I supervisory control console, with rows of switches and lights on a metal panel' },
      caption: { pt: 'O console do UNIVAC I: é nele que o A-0 entregava o programa que tinha acabado de compor na fita. A primeira geração trocou o endereço escrito à mão por uma linguagem que a máquina traduzia.', en: 'The UNIVAC I console: this is where the A-0 delivered the program it had just assembled from tape. The first generation traded hand-written addresses for a language the machine translated.' },
      credit: 'Tomwsulcer, console de supervisão do UNIVAC I (1951), CC0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Univac_I_Supervisory_Control_Console_at_CHM.jpg'
    }
  },
  {
    id: 'c-e-unix',
    part: 2,
    level: 'intro',
    unlockAfter: ['primeira-geracao'],
    icon: '🧱',
    blockIds: [
      'unix-e-o-c',
      'c-ponteiros-memoria',
      'c-structs-alocacao',
      'pre-processador-e-macros',
      'tipos-e-undefined-behavior',
      'compilacao-separada',
      'c-arquivos-e-io',
      'c-processos-e-pipes',
      'malloc-por-dentro',
      'biblioteca-padrao-c',
      'cat-wc-em-c',
      'c-em-2026'
    ],
    pt: {
      name: 'Campo 10 — C e Unix',
      tagline: 'Por que o C nasceu, ponteiros, malloc, pipes: o sistema que ainda roda.',
      milestone: '1972 · Ritchie: C, a linguagem do endereço'
    },
    en: {
      name: 'Field 10 — C and Unix',
      tagline: 'Why C was born, pointers, malloc, pipes: the system still running.',
      milestone: '1972 · Ritchie: C, the language of the address'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Samsung-1GB-DDR2-Laptop-RAM.jpg/960px-Samsung-1GB-DDR2-Laptop-RAM.jpg',
      alt: { pt: 'Pente de memória RAM DDR2 de 1 GB', en: '1 GB DDR2 laptop RAM module' },
      caption: { pt: 'Um pente de memória: no C, o programa vê o endereço, e o endereço é este hardware.', en: 'A memory module: in C the program sees the address, and the address is this hardware.' },
      credit: 'Evan-Amos, domínio público / public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Samsung-1GB-DDR2-Laptop-RAM.jpg'
    }
  },
  {
    id: 'bancada',
    part: 2,
    level: 'intro',
    unlockAfter: ['c-e-unix'],
    icon: '🔧',
    blockIds: [
      'terminal-e-shell',
      'tty-e-historia-do-terminal',
      'path-e-ambiente',
      'editor-de-texto',
      'man-e-documentacao',
      'gcc-e-o-compilador',
      'linker-loader-elf',
      'build-make-cmake',
      'debug-gdb-valgrind',
      'instalacao-ambiente',
      'mini-shell-em-c'
    ],
    pt: {
      name: 'Campo 11 — A bancada',
      tagline: 'Terminal, PATH, editor, manual, gcc, build, debug e a bancada instalada: a ferramenta real, montada e provada.',
      milestone: '1971 · Thompson: o shell como linguagem'
    },
    en: {
      name: 'Field 11 — The workbench',
      tagline: 'Terminal, PATH, editor, manual, gcc, build, debug and the installed workbench: the real tool, assembled and proved.',
      milestone: '1971 · Thompson: the shell as a language'
    },
    cover: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Teletype_radio_plane_set%2C_used_by_Navy_Dept.%2C_to_receive_typewritten_radio_messages_from_Naval_airplanes_LCCN2002697173.jpg',
      alt: { pt: 'Teletipo da Marinha recebendo mensagens de rádio datilografadas', en: 'Navy teletype machine receiving typed radio messages' },
      caption: { pt: 'Teletipo da Marinha: o teclado já conversava com máquinas distantes antes de a tela existir.', en: 'Navy teletype: the keyboard already talked to distant machines before the screen existed.' },
      credit: 'Biblioteca do Congresso dos EUA (Library of Congress), domínio público / public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Teletype_radio_plane_set,_used_by_Navy_Dept.,_to_receive_typewritten_radio_messages_from_Naval_airplanes_LCCN2002697173.jpg'
    }
  },
  {
    id: 'c2',
    part: 2,
    level: 'intro',
    unlockAfter: ['bancada'],
    icon: '💡',
    blockIds: ['python-basico', 'interpretador-por-dentro', 'controle-de-fluxo', 'strings-e-texto', 'funcoes', 'estruturas-essenciais', 'tipos-memoria', 'orientacao-objetos', 'iteradores-e-geradores', 'arquivos-e-io', 'debug-erros', 'pacotes-ambientes', 'testes-design', 'regex', 'projeto-python'],
    pt: {
      name: 'Campo 12 — Do C ao Python',
      tagline: 'CPython é um programa em C: interpretador, bytecode e objetos sem mágica.',
      milestone: '1991 · Python: legível como pseudocódigo'
    },
    en: {
      name: 'Field 12 — From C to Python',
      tagline: 'CPython is a C program: interpreter, bytecode and objects without magic.',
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
    id: 'c3',
    part: 3,
    level: 'core',
    unlockAfter: ['c2'],
    icon: '🧩',
    blockIds: ['estruturas-lineares', 'pilhas-filas-deques', 'recursao', 'busca-binaria-divisao', 'two-pointers', 'hash-dinamica', 'analise-amortizada', 'ordenacao-algoritmos', 'arvores-binarias-bst', 'heaps-prioridade', 'arvores-avancadas', 'algoritmos-strings', 'grafos-travessia', 'union-find', 'grafos-avancados', 'dp-greedy', 'backtracking-e-poda', 'fluxo-np-pratica', 'benchmark-e-perfil', 'algoritmos-em-c'],
    pt: {
      name: 'Campo 13 — Algoritmos e estruturas',
      tagline: 'Em C primeiro, depois em Python: hash, heap e grafo do zero.',
      milestone: '1968 · Dijkstra: caminhos mais curtos'
    },
    en: {
      name: 'Field 13 — Algorithms and data structures',
      tagline: 'In C first, then in Python: hash table, heap and graph from scratch.',
      milestone: '1968 · Dijkstra: shortest paths'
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
    id: 'c10',
    part: 3,
    level: 'core',
    unlockAfter: ['c3'],
    icon: '♾️',
    blockIds: [
      'linguagens-regulares',
      'gramaticas-livres',
      'maquinas-turing',
      'computabilidade',
      'reducoes-chomsky',
      'complexidade-pnp',
      'np-completude',
      'aleatoriedade-aproximacao',
      'logica-computacional',
      'kolmogorov-e-compressao',
      'circuitos-e-complexidade',
      'teoria-da-informacao'
    ],
    pt: {
      name: 'Campo 14 — Teoria',
      tagline: 'Autômatos, Turing, computabilidade, P vs NP: os limites da máquina.',
      milestone: '1936 · Turing: o que dá para decidir'
    },
    en: {
      name: 'Field 14 — Theory',
      tagline: 'Automata, Turing, computability, P vs NP: the limits of the machine.',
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
    part: 3,
    level: 'core',
    unlockAfter: ['c10'],
    icon: '🔤',
    blockIds: ['sintaxe-gramaticas', 'interpretadores-ast', 'bytecode-vm', 'garbage-collection', 'compiladores', 'otimizacao-de-compilador', 'sistemas-tipos', 'genericidade-traits', 'paradigmas', 'funcional-avancado', 'programacao-logica', 'tratamento-erros', 'concorrencia-linguagens', 'metaprogramacao-macros', 'ferramentas-dsl', 'verificacao-de-tipos-pratica', 'interpretador-proprio'],
    pt: {
      name: 'Campo 15 — Linguagens e compiladores',
      tagline: 'Parsing, tipos, paradigmas e VM: um compilador de verdade, pequeno.',
      milestone: '1958 · Lisp: código é dado'
    },
    en: {
      name: 'Field 15 — Languages and compilers',
      tagline: 'Parsing, types, paradigms and VM: a real compiler, small.',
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
    id: 'c5',
    part: 4,
    level: 'core',
    unlockAfter: ['c8'],
    icon: '⚙️',
    blockIds: ['so-processos', 'chamadas-sistema', 'copy-on-write-fork', 'escalonamento', 'ipc-sinais', 'enderecos-fisicos-virtuais', 'paginacao-segmentacao', 'tlb-traducao', 'mmap-arquivos', 'alocadores-malloc', 'concorrencia', 'sincronizacao-locks', 'deadlock-livelock', 'permissoes-e-usuarios', 'escalonador-de-brinquedo', 'drivers-modulos', 'sistemas-arquivos', 'linux-admin'],
    pt: {
      name: 'Campo 16 — Sistemas operacionais',
      tagline: 'Lote, tempo compartilhado, Unix, Linux: processo, memória, arquivo.',
      milestone: '1969 · Unix: quase tudo é arquivo'
    },
    en: {
      name: 'Field 16 — Operating systems',
      tagline: 'Batch, time-sharing, Unix, Linux: process, memory, file.',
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
    id: 'controle-versao',
    part: 4,
    level: 'core',
    unlockAfter: ['c5'],
    icon: '🌿',
    blockIds: [
      'diff-e-patch',
      'rcs-cvs-svn',
      'bitkeeper-e-o-precedente',
      'git-essencial',
      'mini-git',
      'git-em-equipe',
      'git-bisect-e-historico',
      'comunidade-oss',
      'primeiro-repositorio'
    ],
    pt: {
      name: 'Campo 17 — Controle de versão',
      tagline: 'diff/patch → RCS → SVN → Git: o histórico como grafo, do diff ao mini-Git.',
      milestone: '2005 · Git: o histórico vira grafo'
    },
    en: {
      name: 'Field 17 — Version control',
      tagline: 'diff/patch → RCS → SVN → Git: history as a graph, from diff to mini-Git.',
      milestone: '2005 · Git: history becomes a graph'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Writing_Book_%28Eine_Gute_Ordnung_und_kurtze_unterucht_sic%29_MET_DP-14575-001.jpg/1920px-Writing_Book_%28Eine_Gute_Ordnung_und_kurtze_unterucht_sic%29_MET_DP-14575-001.jpg',
      alt: { pt: 'Livro de escrita aberto com caligrafia manuscrita', en: 'Open writing book with handwritten calligraphy' },
      caption: { pt: 'Um caderno de 1600: antes do commit, a versão do trabalho era a cópia à mão.', en: 'A 17th-century writing book: before the commit, the version of the work was the hand-made copy.' },
      credit: 'The Metropolitan Museum of Art (CC0), via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Writing_Book_(Eine_Gute_Ordnung_und_kurtze_unterucht_sic)_MET_DP-14575-001.jpg'
    }
  },
  {
    id: 'c6',
    part: 4,
    level: 'core',
    unlockAfter: ['controle-versao'],
    icon: '🌐',
    blockIds: ['modelos-osi', 'telegrafo-arpanet', 'camada-fisica-enlace', 'ip-subredes', 'roteamento-bgp', 'tcp-udp', 'sockets-pratica', 'dns-resolucao', 'redes-http', 'tls-certificados', 'quic-e-http3', 'websocket-grpc', 'cdn-edge', 'diagnostico-rede'],
    pt: {
      name: 'Campo 18 — Redes',
      tagline: 'Telégrafo, ARPANET, TCP/IP, DNS, HTTP, TLS: o caminho do pacote.',
      milestone: '1983 · TCP/IP: a internet liga'
    },
    en: {
      name: 'Field 18 — Networks',
      tagline: 'Telegraph, ARPANET, TCP/IP, DNS, HTTP, TLS: the packet’s path.',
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
    part: 4,
    level: 'core',
    unlockAfter: ['c6'],
    icon: '🗄️',
    blockIds: ['arquivos-e-registros', 'modelagem', 'normalizacao', 'sql-basico', 'sql-avancado', 'armazenamento-indices', 'indices-otimizacao', 'otimizador-consultas', 'transacoes-acid', 'mvcc-e-isolamento', 'wal-recuperacao', 'nosql-modelos', 'replicacao-backup', 'new-sql-distribuido', 'engenharia-dados', 'consultas-em-sql'],
    pt: {
      name: 'Campo 19 — Bancos de dados',
      tagline: 'Arquivo, Codd 1970, SQL, NoSQL: log, B-tree e transação.',
      milestone: '1970 · Codd: o modelo relacional'
    },
    en: {
      name: 'Field 19 — Databases',
      tagline: 'File, Codd 1970, SQL, NoSQL: log, B-tree and transaction.',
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
    id: 'c12',
    part: 4,
    level: 'core',
    unlockAfter: ['c7'],
    icon: '🔒',
    blockIds: ['cesar-enigma', 'seguranca', 'cripto-simetrica', 'chave-publica-rsa', 'pki-tls', 'auth-oauth', 'owasp-top10', 'seguranca-software', 'seguranca-redes', 'seguranca-de-ia', 'resposta-incidentes', 'pentest-red-team', 'privacidade-lgpd'],
    pt: {
      name: 'Campo 20 — Segurança e criptografia',
      tagline: 'César, Enigma, RSA, TLS: o que se esconde e o que se prova.',
      milestone: '1976 · Diffie-Hellman: segredo em público'
    },
    en: {
      name: 'Field 20 — Security and cryptography',
      tagline: 'Caesar, Enigma, RSA, TLS: what is hidden and what is proven.',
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
    id: 'c9',
    part: 5,
    level: 'avancado',
    unlockAfter: ['c12'],
    icon: '🧰',
    blockIds: ['crise-do-software-1968', 'clean-code', 'refatoracao-legado', 'design-patterns', 'testes-avancados', 'testes-de-contrato', 'arquitetura-software', 'adr-e-documentacao', 'code-review-com-ia', 'apis-web', 'caching-estrategias', 'mensageria-eventos', 'system-design', 'cicd-deploy', 'observabilidade-sre', 'monorepo-e-build', 'desenvolvimento-com-agentes'],
    pt: {
      name: 'Campo 21 — Engenharia de software',
      tagline: 'Crise de 1968, cascata, ágil, DevOps: software com gente e com agente.',
      milestone: '2001 · Agile: software funcionando'
    },
    en: {
      name: 'Field 21 — Software engineering',
      tagline: '1968 crisis, waterfall, agile, DevOps: software with people and with agents.',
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
    id: 'c14',
    part: 5,
    level: 'avancado',
    unlockAfter: ['c9'],
    icon: '🚀',
    blockIds: ['hipertexto-berners-lee', 'html-css', 'javascript-e-a-web', 'javascript-dom', 'bundlers-e-build', 'react-spa', 'api-rest', 'autenticacao-web', 'acessibilidade-web', 'webassembly', 'publicar-web', 'web-performance'],
    pt: {
      name: 'Campo 22 — Web',
      tagline: 'Hipertexto, Berners-Lee 1989, JS, AJAX, SPA, SSR: a camada que todo mundo vê.',
      milestone: '1991 · Web + Linux: publicar virou poder'
    },
    en: {
      name: 'Field 22 — Web',
      tagline: 'Hypertext, Berners-Lee 1989, JS, AJAX, SPA, SSR: the layer everyone sees.',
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
    id: 'c11',
    part: 5,
    level: 'avancado',
    unlockAfter: ['c14'],
    icon: '🕸️',
    blockIds: ['distribuidos', 'relogios-distribuidos', 'relogios-logicos', 'replicacao-consistencia', 'sharding-particionamento', 'consistencia-cap', 'consenso-raft', 'transacoes-saga', 'armazenamento-distribuido', 'streaming-kafka', 'tolerancia-falhas', 'observabilidade-distribuida', 'chaos-resiliencia', 'capstone-distribuido'],
    pt: {
      name: 'Campo 23 — Distribuídos',
      tagline: 'Relógios, replicação, consenso: quando a rede mente.',
      milestone: '2007 · Dynamo: disponibilidade extrema'
    },
    en: {
      name: 'Field 23 — Distributed systems',
      tagline: 'Clocks, replication, consensus: when the network lies.',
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
    id: 'c16',
    part: 5,
    level: 'avancado',
    unlockAfter: ['c11'],
    icon: '☁️',
    blockIds: ['cp40-virtualizacao', 'chroot-e-jails', 'namespaces-e-cgroups', 'virtualizacao-containers', 'docker-compose', 'dockerfile-por-dentro', 'containers-producao', 'kubernetes-basico', 'cloud-aws', 'terraform-iac', 'serverless', 'nuvem-multi-regiao', 'finops-e-custos', 'capstone-plataforma'],
    pt: {
      name: 'Campo 24 — Virtualização e cloud',
      tagline: 'CP-40, chroot, cgroups, Docker, K8s: o container com unshare na mão.',
      milestone: '2006 · AWS EC2: a máquina virou aluguel'
    },
    en: {
      name: 'Field 24 — Virtualization and cloud',
      tagline: 'CP-40, chroot, cgroups, Docker, K8s: the container built with unshare.',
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
    part: 6,
    level: 'avancado',
    unlockAfter: ['c16'],
    icon: '🧠',
    blockIds: ['ia-ml', 'perceptron-e-invernos', 'features-avaliacao', 'regressao-regularizacao', 'arvores-boosting', 'ml-probabilistico', 'deep-learning', 'otimizacao-ml', 'visao-cnn', 'nlp-embeddings', 'atencao-transformer', 'bert-gpt-pretraining', 'finetuning-alinhamento', 'difusao-e-multimodal', 'interpretabilidade', 'evals-e-benchmarks', 'rag-avaliacao-llm', 'agentes-seguranca-mlops', 'mlops-e-deploy', 'mini-gpt'],
    pt: {
      name: 'Campo 25 — IA',
      tagline: 'Perceptron, invernos, backprop, transformer, agentes: a rede do zero ao mini-GPT.',
      milestone: '2012 · AlexNet: o verão profundo'
    },
    en: {
      name: 'Field 25 — AI',
      tagline: 'Perceptron, winters, backprop, transformer, agents: the net from scratch to mini-GPT.',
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
    part: 6,
    level: 'avancado',
    unlockAfter: ['c16'],
    icon: '⚡',
    blockIds: ['arquitetura-gpu', 'gpu-vs-cpu', 'cuda-fundamentos', 'memoria-gpu-otimizacao', 'profiling-nsight', 'tensor-cores-precisao', 'triton-kernels', 'treino-distribuido', 'inferencia-vllm', 'webgpu-kernels'],
    pt: {
      name: 'Campo 26 — GPU e paralelismo',
      tagline: 'SIMT, memória, kernels: por que a GPU é rápida e onde ela trava.',
      milestone: '2006 · CUDA: a GPU deixa de ser só vídeo'
    },
    en: {
      name: 'Field 26 — GPU and parallelism',
      tagline: 'SIMT, memory, kernels: why the GPU is fast and where it stalls.',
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
    part: 6,
    level: 'avancado',
    unlockAfter: ['c18'],
    icon: '🎨',
    blockIds: ['graficos-rasterizacao', 'graficos-pipeline-3d', 'iluminacao-texturas', 'ray-tracing', 'shaders-webgl', 'animacao-interpolacao', 'hci-e-usabilidade', 'realidade-virtual-e-ar'],
    pt: {
      name: 'Campo 27 — Gráficos e interação',
      tagline: 'Rasterização, pipeline, luz, ray tracing: o pixel final e quem o usa.',
      milestone: '1963 · Sketchpad: desenhar virou interação'
    },
    en: {
      name: 'Field 27 — Graphics and interaction',
      tagline: 'Rasterization, pipeline, light, ray tracing: the final pixel and who uses it.',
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
    id: 'embarcados-iot',
    part: 6,
    level: 'avancado',
    unlockAfter: ['c16'],
    icon: '🤖',
    blockIds: ['microcontrolador', 'gpio-e-sensores', 'embarcados-tempo-real', 'firmware-e-bootloader', 'protocolos-iot', 'energia-e-consumo', 'depuracao-embarcada', 'projeto-embarcado'],
    pt: {
      name: 'Campo 28 — Embarcados e IoT',
      tagline: 'Microcontrolador, tempo real, GPIO: código que encontra o mundo físico.',
      milestone: '1971 · TMS1000: a CPU que mora no chip'
    },
    en: {
      name: 'Field 28 — Embedded and IoT',
      tagline: 'Microcontroller, real time, GPIO: code that meets the physical world.',
      milestone: '1971 · TMS1000: the CPU that lives on the chip'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Macro_photograph_of_the_RP2350_microcontroller_on_a_Raspberry_Pi_Pico_2_board.jpg/960px-Macro_photograph_of_the_RP2350_microcontroller_on_a_Raspberry_Pi_Pico_2_board.jpg',
      alt: { pt: 'Macro do chip preto RP2350 soldado na placa verde de um Raspberry Pi Pico 2, com componentes ao redor e trilhas finas de cobre', en: 'Macro of the black RP2350 chip soldered on the green board of a Raspberry Pi Pico 2, with surrounding components and fine copper traces' },
      caption: { pt: 'Um microcontrolador de verdade em macro: o chip preto concentra CPU, memória e periféricos sobre a placa, sem disco nem sistema operacional completo por baixo. É o ponto de partida do campo: código que mora no silício e encontra o mundo físico pelos pinos.', en: 'A real microcontroller in macro: the black chip concentrates CPU, memory and peripherals on the board, with no disk and no full operating system underneath. It is the starting point of the field: code that lives in silicon and meets the physical world through its pins.' },
      credit: 'Imagem: Profpcde, CC0, via Wikimedia Commons / Image: Profpcde, CC0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Macro_photograph_of_the_RP2350_microcontroller_on_a_Raspberry_Pi_Pico_2_board.jpg'
    }
  },
  {
    id: 'mobile',
    part: 6,
    level: 'avancado',
    unlockAfter: ['c14'],
    icon: '📱',
    blockIds: ['mobile-plataformas', 'android-e-ios-por-dentro', 'ui-mobile-e-ciclo-de-vida', 'offline-e-sincronizacao', 'lojas-e-distribuicao', 'testes-em-mobile', 'projeto-mobile'],
    pt: {
      name: 'Campo 29 — Mobile',
      tagline: 'Android e iOS por dentro, offline, ciclo de vida: software na mão.',
      milestone: '2007 · iPhone: o software vai para o bolso'
    },
    en: {
      name: 'Field 29 — Mobile',
      tagline: 'Android and iOS inside, offline, lifecycle: software in the hand.',
      milestone: '2007 · iPhone: software moves into the pocket'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Electronics_PCB_circuit_board_004_%2851131861131%29.jpg/960px-Electronics_PCB_circuit_board_004_%2851131861131%29.jpg',
      alt: { pt: 'Microfotografia de uma placa de circuito eletrônico de smartphone vista ao microscópio, com trilhas e componentes minúsculos', en: 'Microphotograph of a smartphone electronic circuit board under a microscope, with tiny traces and components' },
      caption: { pt: 'A placa de um smartphone ao microscópio: o aparelho que cabe na mão é uma placa densa com bateria, rádio e sensores disputando milímetros. A legenda declara o limite: a foto mostra o hardware, não o ciclo de vida nem o offline que o campo estuda por cima dela.', en: 'A smartphone board under the microscope: the device that fits in a hand is a dense board with battery, radio and sensors competing for millimeters. The caption states the limit: the photo shows the hardware, not the lifecycle or offline behavior the field studies on top of it.' },
      credit: 'Imagem: Jan Helebrant, CC0, via Wikimedia Commons / Image: Jan Helebrant, CC0, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Electronics_PCB_circuit_board_004_(51131861131).jpg'
    }
  },
  {
    id: 'computacao-quantica',
    part: 6,
    level: 'avancado',
    unlockAfter: ['c16'],
    icon: '⚛️',
    blockIds: ['qubit-e-superposicao', 'portas-quanticas', 'emaranhamento', 'algoritmos-quanticos', 'decoerencia-e-erros', 'quantica-em-2026'],
    pt: {
      name: 'Campo 30 — Computação quântica',
      tagline: 'Qubit, portas, emaranhamento, ruído: o que muda e o que não muda.',
      milestone: '1981 · Feynman: simular a natureza com a natureza'
    },
    en: {
      name: 'Field 30 — Quantum computing',
      tagline: 'Qubit, gates, entanglement, noise: what changes and what does not.',
      milestone: '1981 · Feynman: simulate nature with nature'
    },
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Trapping_Erbium_%285884303347%29.jpg/960px-Trapping_Erbium_%285884303347%29.jpg',
      alt: { pt: 'Feixe de laser roxo freando átomos de érbio que saem de um forno a 1300 graus, em preparação para armadilha e resfriamento', en: 'A purple laser beam slowing erbium atoms emerging from a 1300-degree oven, in preparation for trapping and cooling' },
      caption: { pt: 'Átomos sendo freados por laser, a caminho da armadilha fria: uma das estradas físicas para qubits de átomos neutros. A legenda declara o limite: a foto mostra preparação e resfriamento, não um computador quântico pronto nem as portas que o campo constrói sobre esses átomos.', en: 'Atoms being slowed by a laser on their way to a cold trap: one of the physical roads to neutral-atom qubits. The caption states the limit: the photo shows preparation and cooling, not a ready quantum computer nor the gates the field builds on those atoms.' },
      credit: 'Imagem: National Institute of Standards and Technology, domínio público, via Wikimedia Commons / Image: National Institute of Standards and Technology, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Trapping_Erbium_(5884303347).jpg'
    }
  },
  {
    id: 'c15',
    part: 6,
    level: 'avancado',
    papel: 'final',
    unlockAfter: ['c16'],
    icon: '🎓',
    blockIds: ['projeto-final', 'portfolio-github', 'comunicacao-tecnica', 'entrevistas-tecnicas', 'system-design-entrevista', 'carreira-junior', 'open-source-e-carreira', 'etica-tecnologia', 'futuro-tendencias'],
    pt: {
      name: 'Campo 31 — Fechamento',
      tagline: 'Projeto final, portfólio, entrevistas, ética: a jornada virando prova.',
      milestone: '2015 · Blind 75: padrões, não pânico'
    },
    en: {
      name: 'Field 31 — Closing',
      tagline: 'Final project, portfolio, interviews, ethics: the journey becoming proof.',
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

/**
 * Campos aposentados na v3: o id antigo vira redirect estático em `/campo/[id]`.
 * `c4` aponta para `eletricidade-ao-chip` desde B11, quando o campo nasceu inteiro:
 * o chão físico (eletricidade, relé, válvula, transistor, CMOS) vem antes da
 * lógica digital, que era o destino provisório do esqueleto B0.
 */
export const LEGACY_FIELD_REDIRECTS: Record<
  string,
  { to: string; why: { pt: string; en: string } }
> = {
  c0: {
    to: 'aprender-a-aprender',
    why: {
      pt: 'o Campo 0 se dividiu em Aprender a aprender, Contar e calcular, Lógica e informação, O mapa, A bancada e Controle de versão',
      en: 'Field 0 split into Learning how to learn, Counting and calculating, Logic and information, The map, The workbench and Version control'
    }
  },
  c4: {
    to: 'eletricidade-ao-chip',
    why: {
      pt: 'o Campo 3 (Sistemas digitais) se dividiu em Lógica e informação, Da eletricidade ao chip, Lógica digital e O computador de programa armazenado',
      en: 'Field 3 (Digital systems) split into Logic and information, From electricity to the chip, Digital logic and The stored-program computer'
    }
  },
  c4b: {
    to: 'programa-armazenado',
    why: {
      pt: 'o Campo 4 (Arquitetura, Assembly e C) se dividiu em Programa armazenado, Assembly e o montador, C e Unix e A bancada',
      en: 'Field 4 (Architecture, Assembly and C) split into Stored-program computer, Assembly and the assembler, C and Unix and The workbench'
    }
  }
};

/** Destino estático de um id de campo aposentado (undefined se o id é atual). */
export function legacyFieldTarget(id: string): string | undefined {
  return LEGACY_FIELD_REDIRECTS[id]?.to;
}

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

/** Ordem do trilho: campo a campo, na sequência da jornada. */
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
