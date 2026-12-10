import { isBlockDone } from './progress';
import type { ProgressState } from './types';
import type { LevelId } from './curriculum';

export interface FieldText {
  name: string;
  tagline: string;
  milestone: string;
}

/** Capa do campo: ilustração editorial própria em `/covers/fields/<id>.webp` (acervo local). */
export interface FieldCover {
  src: string;
  /** object-position do recorte no hero (retratos: '50% 22%' etc). Padrão: centro. */
  pos?: string;
  alt: { pt: string; en: string };
  caption: { pt: string; en: string };
  credit: string;
  /** Ausente nas capas editoriais próprias (`/covers/fields/*.webp`); presente nas do Commons. */
  creditUrl?: string;
  /** Moldura da capa (B3): ver `coverFit()` em `media.ts`. */
  fit?: 'cover' | 'contain';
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
 *
 * Formato X (2026-12-09): o Campo 4 — O mapa cresce de um para nove blocos com os
 * oito panorâmicos (`panorama-hardware` a `panorama-ia-fronteira`, 380 → 388 blocos),
 * e os 32 campos se reordenam em DAG paralelo real: `controle-versao` sobe para
 * Campo 12 (paralelo ao Python, Campo 13) e `c5` (Sistemas operacionais) para
 * Campo 15, antes de Teoria (18), Linguagens (19), Redes (16) e Bancos (17);
 * `embarcados-iot` abre direto após o SO (Campo 25) e `mobile` logo após Web + SO
 * (Campo 29). `unlockAfter` deixa de ser a fila única linear de 25 campos.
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
      src: '/covers/fields/aprender-a-aprender.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: mesa de estudo com luminária acesa, livros abertos com diagramas e cartões sobre a mesa, fundo escuro', en: 'Editorial illustration: a study desk with a lit lamp, open books with diagrams and cards on the desk, dark background' },
      caption: { pt: 'Antes da máquina: método, leitura e o hábito de voltar ao caderno.', en: 'Before the machine: method, reading and the habit of returning to the notebook.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      src: '/covers/fields/contar-e-calcular.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: ábaco de contas e engrenagens douradas dividindo fundo claro e escuro', en: 'Editorial illustration: an abacus and golden gears across a split light-and-dark background' },
      caption: { pt: 'Contar é mais velho que o computador: o ábaco e a engrenagem já calculavam antes de existir silício.', en: 'Counting is older than the computer: the abacus and the gear were already calculating before silicon existed.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      src: '/covers/fields/logica-e-informacao.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: onda senoidal analógica transformando-se em onda quadrada digital, com símbolos de portas lógicas abaixo', en: 'Editorial illustration: an analog sine wave turning into a digital square wave, with logic-gate symbols below' },
      caption: { pt: 'A informação nasce quando o contínuo vira degrau: dois níveis bastam para dizer sim ou não.', en: 'Information is born when the continuous becomes a step: two levels suffice to say yes or no.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      src: '/covers/fields/c1.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: poliedros sobre uma grade de desenho técnico com curvas e eixos', en: 'Editorial illustration: polyhedra over an engineering grid with curves and axes' },
      caption: { pt: 'A matemática é a língua franca do campo inteiro: geometria, álgebra e prova antes do algoritmo.', en: 'Mathematics is the lingua franca of the whole field: geometry, algebra and proof before the algorithm.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'mapa-do-predio',
    part: 0,
    level: 'intro',
    papel: 'rampa',
    unlockAfter: ['logica-e-informacao'],
    icon: '🗺️',
    blockIds: ['da-tecla-ao-pixel', 'panorama-hardware', 'panorama-linguagens', 'panorama-so', 'panorama-bancada-git', 'panorama-algoritmos', 'panorama-redes-bancos', 'panorama-seguranca-web', 'panorama-ia-fronteira'],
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
      src: '/covers/fields/mapa-do-predio.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: corte arquitetônico de um prédio de vários andares com elevadores e máquinas visíveis', en: 'Editorial illustration: an architectural cutaway of a multi-storey building with lifts and machinery visible' },
      caption: { pt: 'O computador é um prédio: cada andar — do silício ao programa — sustenta o de cima.', en: 'The computer is a building: each floor — from silicon to program — holds up the one above.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      src: '/covers/fields/eletricidade-ao-chip.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: válvulas e bobinas à esquerda ligando-se por trilhas a um wafer de silício polido à direita', en: 'Editorial illustration: vacuum tubes and coils on the left wired by traces to a polished silicon wafer on the right' },
      caption: { pt: 'Do elétron ao chip: a eletricidade aprende a obedecer a portas lógicas.', en: 'From electron to chip: electricity learns to obey logic gates.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      src: '/covers/fields/logica-digital.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: forma de onda sobre fileiras de blocos-portas em uma plataforma escura', en: 'Editorial illustration: a waveform over rows of gate blocks on a dark platform' },
      caption: { pt: 'Portas que decidem: NAND e NOR bastam para construir qualquer lógica.', en: 'Gates that decide: NAND and NOR suffice to build any logic.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      src: '/covers/fields/programa-armazenado.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: blocos cúbicos de máquina ligados por trilhas âmbar como barramentos', en: 'Editorial illustration: cubic machine blocks joined by amber traces like buses' },
      caption: { pt: 'A virada de 1945: o programa também mora na memória, ao lado dos dados.', en: 'The 1945 turning point: the program also lives in memory, beside the data.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      src: '/covers/fields/assembly-montador.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: formas geométricas entrando num cubo montador e saindo como fileiras de código binário', en: 'Editorial illustration: geometric shapes entering an assembler cube and leaving as rows of binary code' },
      caption: { pt: 'O montador traduz intenção em instrução: do mnemônico ao bit.', en: 'The assembler translates intent into instruction: from mnemonic to bit.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      src: '/covers/fields/primeira-geracao.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: máquina central com fitas de papel perfurado enroladas em rolos dos dois lados', en: 'Editorial illustration: a central machine with punched paper tapes coiling on reels at both sides' },
      caption: { pt: 'A primeira geração trocou a fiação à mão pela linguagem: a fórmula virou programa.', en: 'The first generation traded hand-wiring for language: the formula became a program.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      src: '/covers/fields/c-e-unix.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: grade de painéis e cartões com indicadores e uma linha de tendência sobre fundo claro', en: 'Editorial illustration: a grid of panels and cards with indicators and a trend line on a light background' },
      caption: { pt: 'C e Unix nasceram juntos: a linguagem que portou o sistema, o sistema que ensinou a linguagem.', en: 'C and Unix were born together: the language that ported the system, the system that taught the language.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      src: '/covers/fields/bancada.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: bancada escura vista de cima com engrenagens, eixos articulados e uma régua de medição', en: 'Editorial illustration: a dark workbench seen from above with gears, linkages and a measuring ruler' },
      caption: { pt: 'A bancada é onde o sistema deixa de ser abstração: terminal, compilador e editor lado a lado.', en: 'The workbench is where the system stops being abstraction: terminal, compiler and editor side by side.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'controle-versao',
    part: 4,
    level: 'core',
    unlockAfter: ['bancada'],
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
      name: 'Campo 12 — Controle de versão',
      tagline: 'diff/patch → RCS → SVN → Git: o histórico como grafo, do diff ao mini-Git.',
      milestone: '2005 · Git: o histórico vira grafo'
    },
    en: {
      name: 'Field 12 — Version control',
      tagline: 'diff/patch → RCS → SVN → Git: history as a graph, from diff to mini-Git.',
      milestone: '2005 · Git: history becomes a graph'
    },
    cover: {
      src: '/covers/fields/controle-versao.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: linhas de ramificação com nós-gema âmbar e cinzentos sobre fundo escuro', en: 'Editorial illustration: branching lines with amber and grey gem nodes on a dark background' },
      caption: { pt: 'Versionar é lembrar o caminho: cada ramo, um futuro que ainda pode ser escolhido.', en: 'Versioning is remembering the path: each branch, a future that can still be chosen.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      name: 'Campo 13 — Do C ao Python',
      tagline: 'CPython é um programa em C: interpretador, bytecode e objetos sem mágica.',
      milestone: '1991 · Python: legível como pseudocódigo'
    },
    en: {
      name: 'Field 13 — From C to Python',
      tagline: 'CPython is a C program: interpreter, bytecode and objects without magic.',
      milestone: '1991 · Python: readable as pseudocode'
    },
    cover: {
      src: '/covers/fields/c2.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: plataforma plana com órbitas circulares acima de uma grade de células', en: 'Editorial illustration: a flat platform with circular orbits above a grid of cells' },
      caption: { pt: 'De C a Python: a mesma máquina, outra distância do ferro — o interpretador entra em cena.', en: 'From C to Python: the same machine, a different distance from the metal — the interpreter enters the stage.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      name: 'Campo 14 — Algoritmos e estruturas',
      tagline: 'Em C primeiro, depois em Python: hash, heap e grafo do zero.',
      milestone: '1968 · Dijkstra: caminhos mais curtos'
    },
    en: {
      name: 'Field 14 — Algorithms and data structures',
      tagline: 'In C first, then in Python: hash table, heap and graph from scratch.',
      milestone: '1968 · Dijkstra: shortest paths'
    },
    cover: {
      src: '/covers/fields/c3.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: árvore de nós com gráfico de barras e escada de quadrados sobre fundo escuro', en: 'Editorial illustration: a tree of nodes with a bar chart and a staircase of squares on a dark background' },
      caption: { pt: 'Algoritmos e estruturas de dados: receita, custo e a forma certa de guardar os ingredientes.', en: 'Algorithms and data structures: recipe, cost, and the right shape to store the ingredients.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c5',
    part: 4,
    level: 'core',
    unlockAfter: ['c3'],
    icon: '⚙️',
    blockIds: ['so-processos', 'chamadas-sistema', 'copy-on-write-fork', 'escalonamento', 'ipc-sinais', 'enderecos-fisicos-virtuais', 'paginacao-segmentacao', 'tlb-traducao', 'mmap-arquivos', 'alocadores-malloc', 'concorrencia', 'sincronizacao-locks', 'deadlock-livelock', 'permissoes-e-usuarios', 'escalonador-de-brinquedo', 'drivers-modulos', 'sistemas-arquivos', 'linux-admin'],
    pt: {
      name: 'Campo 15 — Sistemas operacionais',
      tagline: 'Lote, tempo compartilhado, Unix, Linux: processo, memória, arquivo.',
      milestone: '1969 · Unix: quase tudo é arquivo'
    },
    en: {
      name: 'Field 15 — Operating systems',
      tagline: 'Batch, time-sharing, Unix, Linux: process, memory, file.',
      milestone: '1969 · Unix: almost everything is a file'
    },
    cover: {
      src: '/covers/fields/c5.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: cartões orbitando um núcleo central sobre fundo claro', en: 'Editorial illustration: cards orbiting a central core on a light background' },
      caption: { pt: 'O sistema operacional é o núcleo ao redor do qual os processos orbitam — e disputam.', en: 'The operating system is the core around which processes orbit — and compete.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c6',
    part: 4,
    level: 'core',
    unlockAfter: ['c5', 'controle-versao'],
    icon: '🌐',
    blockIds: ['modelos-osi', 'telegrafo-arpanet', 'camada-fisica-enlace', 'ip-subredes', 'roteamento-bgp', 'tcp-udp', 'sockets-pratica', 'dns-resolucao', 'redes-http', 'tls-certificados', 'quic-e-http3', 'websocket-grpc', 'cdn-edge', 'diagnostico-rede'],
    pt: {
      name: 'Campo 16 — Redes',
      tagline: 'Telégrafo, ARPANET, TCP/IP, DNS, HTTP, TLS: o caminho do pacote.',
      milestone: '1983 · TCP/IP: a internet liga'
    },
    en: {
      name: 'Field 16 — Networks',
      tagline: 'Telegraph, ARPANET, TCP/IP, DNS, HTTP, TLS: the packet’s path.',
      milestone: '1983 · TCP/IP: the internet switches on'
    },
    cover: {
      src: '/covers/fields/c6.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: pilhas de servidores dos dois lados ligadas por anéis orbitais a um losango central', en: 'Editorial illustration: stacks of servers on both sides linked by orbital rings to a central diamond' },
      caption: { pt: 'Rede é acordo sobre o fio: protocolos para máquinas que nunca se viram cara a cara.', en: 'A network is an agreement about the wire: protocols for machines that never meet face to face.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c7',
    part: 4,
    level: 'core',
    unlockAfter: ['c5'],
    icon: '🗄️',
    blockIds: ['arquivos-e-registros', 'modelagem', 'normalizacao', 'sql-basico', 'sql-avancado', 'armazenamento-indices', 'indices-otimizacao', 'otimizador-consultas', 'transacoes-acid', 'mvcc-e-isolamento', 'wal-recuperacao', 'nosql-modelos', 'replicacao-backup', 'new-sql-distribuido', 'engenharia-dados', 'consultas-em-sql'],
    pt: {
      name: 'Campo 17 — Bancos de dados',
      tagline: 'Arquivo, Codd 1970, SQL, NoSQL: log, B-tree e transação.',
      milestone: '1970 · Codd: o modelo relacional'
    },
    en: {
      name: 'Field 17 — Databases',
      tagline: 'File, Codd 1970, SQL, NoSQL: log, B-tree and transaction.',
      milestone: '1970 · Codd: the relational model'
    },
    cover: {
      src: '/covers/fields/c7.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: árvore de blocos e pilhas de discos com uma medalha ao lado, sobre fundo escuro', en: 'Editorial illustration: a tree of blocks and stacks of disks with a rosette medal beside it, dark background' },
      caption: { pt: 'Banco de dados é a árvore certa para guardar — e a pergunta certa para achar.', en: 'A database is the right tree for storing — and the right question for finding.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      name: 'Campo 18 — Teoria',
      tagline: 'Autômatos, Turing, computabilidade, P vs NP: os limites da máquina.',
      milestone: '1936 · Turing: o que dá para decidir'
    },
    en: {
      name: 'Field 18 — Theory',
      tagline: 'Automata, Turing, computability, P vs NP: the limits of the machine.',
      milestone: '1936 · Turing: what can be decided'
    },
    cover: {
      src: '/covers/fields/c10.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: fita transportadora de símbolos sob um funil, com círculos orbitais sobre fundo claro', en: 'Editorial illustration: a conveyor tape of symbols under a funnel, with orbital circles on a light background' },
      caption: { pt: 'Teoria é perguntar o que uma máquina qualquer pode — e o que nenhuma pode.', en: 'Theory asks what any machine can do — and what no machine can.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c8',
    part: 3,
    level: 'core',
    unlockAfter: ['c10', 'c5'],
    icon: '🔤',
    blockIds: ['sintaxe-gramaticas', 'interpretadores-ast', 'bytecode-vm', 'garbage-collection', 'compiladores', 'otimizacao-de-compilador', 'sistemas-tipos', 'genericidade-traits', 'paradigmas', 'funcional-avancado', 'programacao-logica', 'tratamento-erros', 'concorrencia-linguagens', 'metaprogramacao-macros', 'ferramentas-dsl', 'verificacao-de-tipos-pratica', 'interpretador-proprio'],
    pt: {
      name: 'Campo 19 — Linguagens e compiladores',
      tagline: 'Parsing, tipos, paradigmas e VM: um compilador de verdade, pequeno.',
      milestone: '1958 · Lisp: código é dado'
    },
    en: {
      name: 'Field 19 — Languages and compilers',
      tagline: 'Parsing, types, paradigms and VM: a real compiler, small.',
      milestone: '1958 · Lisp: code is data'
    },
    cover: {
      src: '/covers/fields/c8.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: feixe de luz atravessando um prisma e se dividindo em nós e blocos sobre fundo escuro', en: 'Editorial illustration: a beam of light crossing a prism and splitting into nodes and blocks on a dark background' },
      caption: { pt: 'Compiladores separam o que a linguagem mistura: ler, analisar, traduzir, gerar.', en: 'Compilers separate what language mixes together: read, analyse, translate, generate.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c12',
    part: 4,
    level: 'core',
    unlockAfter: ['c6'],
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
      src: '/covers/fields/c12.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: círculos concêntricos com mira sobre fundo claro, como um escudo-alvo', en: 'Editorial illustration: concentric circles with a sight on a light background, like a target shield' },
      caption: { pt: 'Segurança é desconfiar por desenho: criptografia, fronteiras e o adversário sempre no modelo.', en: 'Security is designed distrust: cryptography, boundaries and the adversary always in the model.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c9',
    part: 5,
    level: 'avancado',
    unlockAfter: ['c6', 'c7', 'controle-versao'],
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
      src: '/covers/fields/c9.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: hexágono central com nós ligados em rede sobre fundo escuro', en: 'Editorial illustration: a central hexagon with nodes connected in a network on a dark background' },
      caption: { pt: 'Engenharia de software é o hexágono que liga pessoas, processo e código sem quebrar.', en: 'Software engineering is the hexagon that holds people, process and code together.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c14',
    part: 5,
    level: 'avancado',
    unlockAfter: ['c6', 'c2'],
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
      src: '/covers/fields/c14.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: árvore hierárquica de blocos ligada por seta circular a uma pilha de cartões', en: 'Editorial illustration: a hierarchy tree of blocks linked by a circular arrow to a stack of cards' },
      caption: { pt: 'A web é uma conversa em camadas: pedido, resposta, e a próxima pergunta.', en: 'The web is a layered conversation: request, answer, and the next question.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c11',
    part: 5,
    level: 'avancado',
    unlockAfter: ['c5', 'c7', 'c14'],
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
      src: '/covers/fields/c11.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: cinco nós em pentágono ligados por linhas e arcos tracejados sobre fundo escuro', en: 'Editorial illustration: five nodes in a pentagon joined by lines and dashed arcs on a dark background' },
      caption: { pt: 'Distribuído é concordar sem relógio comum: nós que só trocam mensagens e mesmo assim decidem juntos.', en: 'Distributed is agreeing without a shared clock: nodes that only exchange messages and still decide together.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c16',
    part: 5,
    level: 'avancado',
    unlockAfter: ['c11', 'c9'],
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
      src: '/covers/fields/c16.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: pilha de lajes sobrepostas com uma laje âmbar no topo e blocos ao lado, fundo claro', en: 'Editorial illustration: a stack of slabs with an amber slab on top and blocks beside it, light background' },
      caption: { pt: 'Nuvem é a pilha que abstrai o ferro: máquinas sobre máquinas, cobradas por hora.', en: 'Cloud is the stack that abstracts the metal: machines upon machines, billed by the hour.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'embarcados-iot',
    part: 6,
    level: 'avancado',
    unlockAfter: ['c5'],
    icon: '🤖',
    blockIds: ['microcontrolador', 'gpio-e-sensores', 'embarcados-tempo-real', 'firmware-e-bootloader', 'protocolos-iot', 'energia-e-consumo', 'depuracao-embarcada', 'projeto-embarcado'],
    pt: {
      name: 'Campo 25 — Embarcados e IoT',
      tagline: 'Microcontrolador, tempo real, GPIO: código que encontra o mundo físico.',
      milestone: '1971 · TMS1000: a CPU que mora no chip'
    },
    en: {
      name: 'Field 25 — Embedded and IoT',
      tagline: 'Microcontroller, real time, GPIO: code that meets the physical world.',
      milestone: '1971 · TMS1000: the CPU that lives on the chip'
    },
    cover: {
      src: '/covers/fields/embarcados-iot.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: chip microcontrolador central ligado a ícones de sensor, engrenagem e sinal sem fio', en: 'Editorial illustration: a central microcontroller chip wired to sensor, gear and wireless icons' },
      caption: { pt: 'Embarcado é o computador que trabalha sem teclado: sensor dentro, decisão fora.', en: 'Embedded is the computer that works without a keyboard: sensor in, decision out.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c13',
    part: 6,
    level: 'avancado',
    unlockAfter: ['c3', 'c12'],
    icon: '🧠',
    blockIds: ['ia-ml', 'perceptron-e-invernos', 'features-avaliacao', 'regressao-regularizacao', 'arvores-boosting', 'ml-probabilistico', 'deep-learning', 'otimizacao-ml', 'visao-cnn', 'nlp-embeddings', 'atencao-transformer', 'bert-gpt-pretraining', 'finetuning-alinhamento', 'difusao-e-multimodal', 'interpretabilidade', 'evals-e-benchmarks', 'rag-avaliacao-llm', 'agentes-seguranca-mlops', 'mlops-e-deploy', 'mini-gpt'],
    pt: {
      name: 'Campo 26 — IA',
      tagline: 'Perceptron, invernos, backprop, transformer, agentes: a rede do zero ao mini-GPT.',
      milestone: '2012 · AlexNet: o verão profundo'
    },
    en: {
      name: 'Field 26 — AI',
      tagline: 'Perceptron, winters, backprop, transformer, agents: the net from scratch to mini-GPT.',
      milestone: '2012 · AlexNet: the deep summer'
    },
    cover: {
      src: '/covers/fields/c13.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: rede neural em camadas com nó superior em losango sobre fundo escuro', en: 'Editorial illustration: a layered neural network with a diamond node on top on a dark background' },
      caption: { pt: 'IA é a pirâmide que aprende pesos: camadas sobre camadas até o padrão emergir.', en: 'AI is the pyramid that learns weights: layer upon layer until the pattern emerges.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c18',
    part: 6,
    level: 'avancado',
    unlockAfter: ['c13'],
    icon: '⚡',
    blockIds: ['arquitetura-gpu', 'gpu-vs-cpu', 'cuda-fundamentos', 'memoria-gpu-otimizacao', 'profiling-nsight', 'tensor-cores-precisao', 'triton-kernels', 'treino-distribuido', 'inferencia-vllm', 'webgpu-kernels'],
    pt: {
      name: 'Campo 27 — GPU e paralelismo',
      tagline: 'SIMT, memória, kernels: por que a GPU é rápida e onde ela trava.',
      milestone: '2006 · CUDA: a GPU deixa de ser só vídeo'
    },
    en: {
      name: 'Field 27 — GPU and parallelism',
      tagline: 'SIMT, memory, kernels: why the GPU is fast and where it stalls.',
      milestone: '2006 · CUDA: the GPU stops being just video'
    },
    cover: {
      src: '/covers/fields/c18.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: grade de núcleos em âmbar e cinza sob uma onda senoidal, sobre fundo claro', en: 'Editorial illustration: a grid of cores in amber and grey under a sine wave, on a light background' },
      caption: { pt: 'A GPU troca profundidade por largura: milhares de núcleos fazendo a mesma conta pequena.', en: 'The GPU trades depth for width: thousands of cores doing the same small calculation.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
      name: 'Campo 28 — Gráficos e interação',
      tagline: 'Rasterização, pipeline, luz, ray tracing: o pixel final e quem o usa.',
      milestone: '1963 · Sketchpad: desenhar virou interação'
    },
    en: {
      name: 'Field 28 — Graphics and interaction',
      tagline: 'Rasterization, pipeline, light, ray tracing: the final pixel and who uses it.',
      milestone: '1963 · Sketchpad: drawing became interaction'
    },
    cover: {
      src: '/covers/fields/c17.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: triângulo em perspectiva preenchido por uma grade de pixels, com vértices marcados', en: 'Editorial illustration: a perspective triangle filled with a pixel grid, its vertices marked' },
      caption: { pt: 'Gráficos são geometria decidida rápido: vértices, pixels e luz a sessenta quadros por segundo.', en: 'Graphics is geometry decided fast: vertices, pixels and light at sixty frames per second.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'mobile',
    part: 6,
    level: 'avancado',
    unlockAfter: ['c14', 'c5'],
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
      src: '/covers/fields/mobile.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: tela de smartphone sobre pedestal com arcos de sinal e ícones de interface', en: 'Editorial illustration: a smartphone screen on a pedestal with signal arcs and interface icons' },
      caption: { pt: 'Mobile é o computador que cabe no bolso — e a rede que ele carrega junto.', en: 'Mobile is the computer that fits in a pocket — and the network it carries along.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'computacao-quantica',
    part: 6,
    level: 'avancado',
    unlockAfter: ['c18', 'c10'],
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
      src: '/covers/fields/computacao-quantica.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: esfera de Bloch com vetor apontado e ondas de interferência acima e abaixo', en: 'Editorial illustration: a Bloch sphere with a pointing vector and interference waves above and below' },
      caption: { pt: 'Quântica é geometria da probabilidade: o qubit mora numa esfera, não numa moeda.', en: 'Quantum is the geometry of probability: the qubit lives on a sphere, not on a coin.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
    }
  },
  {
    id: 'c15',
    part: 6,
    level: 'avancado',
    papel: 'final',
    unlockAfter: ['c16', 'computacao-quantica', 'c13'],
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
      src: '/covers/fields/c15.webp',
      fit: 'cover',
      alt: { pt: 'Ilustração editorial: arco entre dois pilares guardado por um losango luminoso no topo, sobre fundo escuro', en: 'Editorial illustration: an arch between two pillars watched by a glowing diamond on top, dark background' },
      caption: { pt: 'O fechamento é um arco, não um ponto final: o atlas termina onde a sua prática começa.', en: 'Closing is an arch, not a full stop: the atlas ends where your practice begins.' },
      credit: 'Ilustração editorial · Know Your CS / Editorial illustration · Know Your CS'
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
