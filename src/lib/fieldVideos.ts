// Catálogo dos 32 trailers de campo (atualizado 2026-12-27).
// Fonte: ~/Videos/kyc-aula/campos/source/{scripts.json,projects_timings.json}.
// MP4/VTT finais ficam fora do git em ~/Videos/kyc-aula/campos/out e são servidos em /videos/campos/.

export interface FieldVideoChapter {
  key: 'hook' | 'promise' | 'map' | 'mechanism' | 'scale' | 'ai' | 'close';
  start: number;
  pt: string;
  en: string;
}

export interface FieldVideo {
  src: string;
  srcEn?: string;
  captions: string;
  captionsEn: string;
  duration: number;
  durationEn?: number;
  chapters: FieldVideoChapter[];
  chaptersEn?: FieldVideoChapter[];
  transcript: string;
  transcriptEn: string;
  voiceCredit?: string;
  archiveCredit?: string;
  needsAudioSync?: boolean;
  audioSyncNote?: { pt: string; en: string };
}

export const FIELD_VIDEOS: Record<string, FieldVideo> = {
  "aprender-a-aprender": {
    "src": "/videos/campos/aprender-a-aprender.mp4",
    "captions": "/videos/campos/aprender-a-aprender.vtt",
    "captionsEn": "/videos/campos/aprender-a-aprender.en.vtt",
    "duration": 66.83,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 11.74,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 21.79,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 34.14,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 45.34,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 56.81,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Em mil oitocentos e oitenta e cinco, Hermann Ebbinghaus mediu o esquecimento humano e provou algo incômodo: reler um texto parece produtivo, mas quase tudo se apaga em poucos dias.\n\nA virada do estudo sério é simples e exigente. Você só cria memória duradoura quando fecha o livro e força o cérebro a reconstruir a ideia sozinho.\n\nÉ assim que a curva funciona: só reler derruba sua retenção em dias. Mas cada revisão no limite, no dia um, cinco, vinte e um e sessenta, fixa o conhecimento.\n\nDominar computação inteira sem se perder exige três hábitos concretos: recordação ativa sem cola, revisão espaçada no tempo certo e prática real em cada camada.\n\nNa era da inteligência artificial, com grandes servidores de IA gerando respostas prontas em segundos, quem entende os fundamentos enxerga o que a máquina não explica.\n\nEste é o Campo Zero: Aprender a Aprender. Antes de escrever código, domine o método. Comece pelo bloco Por que computar.",
    "transcriptEn": "In eighteen eighty-five, Hermann Ebbinghaus measured human forgetting and proved something uncomfortable: rereading feels productive, yet almost everything fades within days.\n\nSerious study turns simple and demanding: lasting memory grows only when you close the book and force your brain to rebuild the idea alone.\n\nHow the curve works: rereading drops retention in days, yet review on days one, five, twenty-one and sixty locks knowledge in.\n\nMastering all of computing demands three concrete habits: active recall without notes, spaced review on time, and real practice at every layer.\n\nIn the age of artificial intelligence, with large AI servers producing answers in seconds, whoever understands the fundamentals sees what the machine cannot explain.\n\nThis is Field Zero: Learning to Learn. Before writing code, master the method. Start with the block Why compute.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Library Organization (Coronet Instructional Films, 1951). Prelinger Archives, Internet Archive. Public domain. · How to Study (Coronet Instructional Films, 1946). Prelinger Archives, Internet Archive. Public domain. · Why Study Science? (Centron Productions, 1955). Prelinger Archives, Internet Archive. Public domain (Creative Commons Public Domain Mark). · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Carol M. Highsmith / Library of Congress (PD) · Michiel Streijger / Zettelkästen (CC BY 4.0) · Frances Benjamin Johnston 1899 / Library of Congress (PD)",
    "srcEn": "/videos/campos/aprender-a-aprender.en.mp4",
    "durationEn": 53.67,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 9.46,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 17.77,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 26.11,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 35.91,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 45.53,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "contar-e-calcular": {
    "src": "/videos/campos/contar-e-calcular.mp4",
    "captions": "/videos/campos/contar-e-calcular.vtt",
    "captionsEn": "/videos/campos/contar-e-calcular.en.vtt",
    "duration": 67.45,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.04,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 26.83,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.62,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 49.91,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 62.04,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Antes de existir eletricidade ou silício, computar era uma profissão humana. Em mil seiscentos e quarenta e dois, Blaise Pascal provou que uma engrenagem podia somar e carregar o vai-um sozinha.\n\nDois séculos depois, o censo americano de mil oitocentos e noventa ameaçava levar uma década inteira. Herman Hollerith resolveu o problema furando cartões de papel para contar milhões de pessoas mecanicamente.\n\nO segredo estava em três peças que atravessam toda a história: a notação posicional, a propagação exata do vai-um e um registro físico que qualquer máquina consegue ler sem ambiguidade.\n\nDe Charles Babbage e Ada Lovelace às primeiras calculadoras eletrônicas, a computação evoluiu quando aprendemos a separar os números das regras passo a passo que operam sobre eles.\n\nMesmo hoje, na era da inteligência artificial, nenhum sistema escapa da base que nasceu aqui: unidade, escala, precisão numérica e representação fiel da realidade.\n\nCampo um: contar e calcular. Comece por O que é computação.",
    "transcriptEn": "Before electricity or silicon existed, a computer was a human job title. In sixteen forty-two, Blaise Pascal proved that brass gears could add numbers and carry the tens digit on their own.\n\nTwo centuries later, the eighteen ninety United States census threatened to take a full decade. Herman Hollerith solved it by punching holes in paper cards to tabulate millions mechanically.\n\nThe breakthrough rested on three pieces that still run everything: positional notation, automatic carry propagation, and a physical record a machine can read without ambiguity.\n\nFrom Charles Babbage and Ada Lovelace to the first electronic calculators, computing leapt forward once humans separated raw numbers from the step-by-step rules operating on them.\n\nEven today, in the age of artificial intelligence, no system escapes the foundation forged here: units, numerical scale, precision, and faithful representation of reality.\n\nField one: counting and calculating. Start with What is computing.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Printing (1947), Prelinger Archives / Internet Archive Public Domain · UNIVAC (1956), Internet Archive Public Domain · Sharp ELSI-8 Electronic Calculator (1970), Internet Archive Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · User:geni, CC BY-SA 4.0, via Wikimedia Commons · Deinodactyla / Wikimedia Commons, CC0 · J. A. V. Turck / Wikimedia Commons, domínio público · Slashme (Wikimedia Commons, CC0)",
    "srcEn": "/videos/campos/contar-e-calcular.en.mp4",
    "durationEn": 62.95,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.6,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.57,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 34.47,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 44.35,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 57.19,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "logica-e-informacao": {
    "src": "/videos/campos/logica-e-informacao.mp4",
    "captions": "/videos/campos/logica-e-informacao.vtt",
    "captionsEn": "/videos/campos/logica-e-informacao.en.vtt",
    "duration": 70.89,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.89,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.32,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.35,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.57,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 64.09,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Em mil novecentos e trinta e sete, um estudante de vinte e um anos chamado Claude Shannon uniu a lógica de George Boole aos circuitos de relés. De repente, raciocinar virou ligar e desligar interruptores.\n\nOnze anos depois, Shannon deu nome à unidade universal da nossa era: o bit. Texto, música, fotografia ou comando de máquina passaram a caber no mesmo alfabeto de zeros e uns.\n\nTodo canal digital segue o modelo que ele desenhou: primeiro codifica o mundo em bits, depois mede a entropia para comprimir redundâncias e protege os dados contra o ruído do fio.\n\nSobre essa fundação nasceram os padrões que permitem a máquinas diferentes se entenderem: álgebra booleana para decidir, Unicode para escrever em qualquer idioma e somas de verificação para confiar no arquivo.\n\nHoje, treinar um grande modelo de linguagem é literalmente minimizar entropia cruzada sobre bilhões de sequências de bits. Quem entende informação entende o coração da computação moderna.\n\nCampo dois: lógica e informação. Comece por Proposições e conectivos.",
    "transcriptEn": "In nineteen thirty-seven, a twenty-one-year-old student named Claude Shannon connected George Boole's logic to relay circuits. Overnight, logical reasoning became flipping electrical switches on and off.\n\nEleven years later, Shannon popularized the universal unit of our era: the bit. Text, music, photographs, and machine instructions all fit inside the same alphabet of zeros and ones.\n\nEvery digital channel follows the model he drew: first encode reality into bits, then measure entropy to compress redundancy, and finally guard the stream against physical noise.\n\nOn that foundation stand the standards that let every machine speak the same language: Boolean algebra for decisions, Unicode for every script on Earth, and checksums to prove a file arrived intact.\n\nToday, training a large language model is literally minimizing cross-entropy over billions of bit sequences. Understanding information means understanding the core of modern computing.\n\nField two: logic and information. Start with Propositions and connectives.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Charles & Ray Eames — A Communications Primer (1953), Internet Archive Public Domain · UNIVAC (1956), Internet Archive Public Domain · NASA Space Communications and Navigation (SCaN), Public Domain · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Erik Pitti, CC BY 2.0, via Wikimedia Commons · Nicole, Pierre; Arnauld, Antoine / Wikimedia Commons, domínio público · George Boole (Wikimedia Commons, domínio público) · HouboHe / CC BY-SA 4.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/logica-e-informacao.en.mp4",
    "durationEn": 64.45,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 11.97,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.56,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.67,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 46.82,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 58.31,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c1": {
    "src": "/videos/campos/c1.mp4",
    "captions": "/videos/campos/c1.vtt",
    "captionsEn": "/videos/campos/c1.en.vtt",
    "duration": 72.44,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.62,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.99,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 40.74,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 53.44,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 65.65,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Muita gente trava em computação porque tenta decorar fórmulas longe de qualquer problema real. Na prática, cada ramo da matemática nasceu para responder uma pergunta concreta de engenharia.\n\nPor isso, neste atlas, a matemática fica aberta em paralelo desde o primeiro dia. Você consulta na hora certa: logaritmos para algoritmos, aritmética modular para criptografia, matrizes para gráficos e inteligência artificial.\n\nO papel dela segue três passos firmes: modelar um sistema confuso com símbolos limpos, provar que uma propriedade vale para qualquer entrada e prever como o custo cresce em grande escala.\n\nAritmética modular sustenta toda transação segura na internet, álgebra linear gira mundos tridimensionais e treina redes neurais, e probabilidade permite raciocinar quando os dados têm ruído.\n\nEm dois mil e vinte e seis, quando uma inteligência artificial gera código em segundos, quem domina a matemática sabe medir complexidade, auditar previsões e fugir de resultados ilusórios.\n\nCampo três: matemática. Comece por Frações, razões e porcentagem.",
    "transcriptEn": "Many learners stall in computer science because they memorize formulas stripped of any real problem. In truth, every branch of math was built to answer a concrete engineering question.\n\nThat is why mathematics stays open in parallel from day one in this atlas. You reach for it right when needed: logarithms for algorithms, modular arithmetic for cryptography, matrices for graphics and AI.\n\nIts role follows three steady moves: model a messy system with clean symbols, prove a property holds for every input, and predict how cost grows at massive scale.\n\nModular arithmetic protects every secure transaction online, linear algebra renders three-dimensional worlds and trains neural networks, and probability lets engineers reason under uncertainty.\n\nIn twenty twenty-six, when artificial intelligence writes code in seconds, mathematical fluency lets you measure complexity, audit forecasts, and spot plausible nonsense.\n\nField three: mathematics. Start with Fractions, ratios and percentages.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Charles & Ray Eames — A Communications Primer (1953), Internet Archive Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · NASA Supercomputer Simulation (Orion Escape Viz), Public Domain · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Rodrigo.Arg, CC BY-SA 4.0, via Wikimedia Commons · Mair, John / Wikimedia Commons, domínio público · HB / Wikimedia Commons, domínio público · Marsupium (Whipple Museum), public domain, via Wikimedia Commons",
    "srcEn": "/videos/campos/c1.en.mp4",
    "durationEn": 63.21,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 10.98,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.92,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 34.44,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 46.45,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 57.3,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "mapa-do-predio": {
    "src": "/videos/campos/mapa-do-predio.mp4",
    "captions": "/videos/campos/mapa-do-predio.vtt",
    "captionsEn": "/videos/campos/mapa-do-predio.en.vtt",
    "duration": 67.98,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.28,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.7,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.3,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 50.43,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 62.74,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Você pressiona uma única tecla no teclado e, menos de dez milissegundos depois, a letra aparece acesa na tela. Parece simples, mas essa viagem atravessa toda a ciência da computação.\n\nAntes de mergulhar em cada peça, precisamos abrir a planta do prédio inteiro. Um computador moderno só funciona porque foi empilhado em oito camadas onde cada andar conversa com o vizinho.\n\nDa base para o topo, o caminho é contínuo: primeiro o silício converte um pulso elétrico em sinal digital, depois o sistema operacional acorda o programa certo e o navegador pinta os pixels na tela.\n\nEsse percurso explica três peças que costumam parecer mágica: interrupções de hardware que avisam a CPU, chamadas de sistema que protegem a memória e a pilha gráfica que atualiza o monitor.\n\nEm dois mil e vinte e seis, ferramentas de alto nível escondem ainda mais andares. Conhecer o mapa do prédio inteiro garante que você sempre saiba em qual andar procurar quando algo falha.\n\nCampo quatro: o mapa. Comece por Da tecla ao pixel.",
    "transcriptEn": "You press a single key on your keyboard, and less than ten milliseconds later the letter lights up on screen. It feels effortless, yet that journey crosses all of computer science.\n\nBefore diving into each piece, we open the blueprint of the entire building. A modern computer works only because it is stacked into eight layers where every floor speaks to its neighbor.\n\nFrom bottom to top, the path is unbroken: first silicon turns an electrical pulse into a digital code, then the operating system wakes the right program, and the graphics stack paints the pixels.\n\nThat single path demystifies three mechanisms that often feel like magic: hardware interrupts alerting the processor, system calls guarding memory, and the display pipeline refreshing the screen.\n\nIn twenty twenty-six, high-level tools hide even more floors than before. Holding the map of the whole building ensures you always know which floor to inspect when a real system breaks.\n\nField four: the map. Start with From keystroke to pixel.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Kurt Kaiser, CC0, via Wikimedia Commons · Alexander-design, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/mapa-do-predio.en.mp4",
    "durationEn": 61.36,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 11.1,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 21.68,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 33.82,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 46.1,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 56.85,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "eletricidade-ao-chip": {
    "src": "/videos/campos/eletricidade-ao-chip.mp4",
    "captions": "/videos/campos/eletricidade-ao-chip.vtt",
    "captionsEn": "/videos/campos/eletricidade-ao-chip.en.vtt",
    "duration": 72.92,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 15.52,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.99,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.37,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 54.69,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 67.13,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Os primeiros computadores eletrônicos usavam relés mecânicos e válvulas de vidro que queimavam como lâmpadas. Em mil novecentos e quarenta e sete, nos laboratórios Bell, o transistor mudou tudo ao chavear corrente sem nenhuma peça móvel.\n\nLogo depois veio o salto do circuito integrado: em vez de soldar componentes separados, engenheiros passaram a esculpir milhões e depois bilhões de transistores juntos sobre uma única lâmina de silício.\n\nDentro de um transistor moderno, a lógica nasce em três instantes físicos: uma pequena tensão carrega a porta, o campo elétrico abre um canal condutor no silício e a chave comuta em trilionésimos de segundo.\n\nPor trás desse milagre cabem três grandes ideias da engenharia física: dopagem controlada do semicondutor, transistores complementares de baixo consumo e litografia que imprime circuitos menores que um vírus.\n\nEm dois mil e vinte e seis, o gargalo dos maiores centros de inteligência artificial não é só algoritmo: é energia elétrica, dissipação térmica e física de silício chegando ao limite dos átomos.\n\nCampo cinco: da eletricidade ao chip. Comece por O piso declarado.",
    "transcriptEn": "The earliest electronic computers relied on mechanical relays and glass vacuum tubes that burned out like light bulbs. In nineteen forty-seven at Bell Labs, the transistor changed history by switching current with zero moving parts.\n\nSoon came the integrated circuit: instead of wiring separate parts by hand, engineers began printing millions and later billions of transistors together onto a single wafer of pure silicon.\n\nInside a modern transistor, digital logic emerges in three physical moments: a tiny voltage charges the gate, an electric field opens a conductive channel in silicon, and the switch flips in picoseconds.\n\nBehind that feat sit three pillars of physical engineering: precisely doped semiconductors, complementary low-power CMOS gates, and photolithography printing features smaller than a virus.\n\nIn twenty twenty-six, the hardest constraint on massive artificial intelligence clusters is not just software: it is electrical power, heat dissipation, and silicon physics nearing the atomic limit.\n\nField five: from electricity to the chip. Start with The declared floor.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Principles of Electricity (GE, 1945), Internet Archive Public Domain · Bill Hammack (engineerguy), CC BY 3.0, via Wikimedia Commons · Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Sebastian Wallroth, public domain, via Wikimedia Commons · Sebastian Wallroth, lingote de silício monocristalino, domínio público, via Wikimedia Commons · Disco de silício de 4 polegadas com franjas de interferência, autor não identificado, domínio público, via Wikimedia Commons · 2007siddharthsingh2006, bancada de ensaio da curva característica de um diodo de junção PN, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/eletricidade-ao-chip.en.mp4",
    "durationEn": 68.5,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.67,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.92,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.62,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 50.82,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 62.44,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "logica-digital": {
    "src": "/videos/campos/logica-digital.mp4",
    "captions": "/videos/campos/logica-digital.vtt",
    "captionsEn": "/videos/campos/logica-digital.en.vtt",
    "duration": 72.48,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 14.71,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.67,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 40.96,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 53.29,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 65.5,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Com alguns transistores ligados juntos, a tensão deixa de ser eletricidade bruta e vira lógica pura. Surpreendentemente, uma única porta chamada NAND basta para construir qualquer circuito digital imaginável.\n\nMas somar dois números não cria um computador se o resultado some no instante seguinte. A virada acontece quando realimentamos a saída na entrada e sincronizamos tudo com o pulso regular de um relógio.\n\nAssim sobe a escada da lógica digital: portas combinacionais resolvem decisões instantâneas, somadores encadeados executam aritmética binária e flip-flops travam cada bit na batida exata do clock.\n\nEmpilhando esses blocos surgem três peças indispensáveis de todo chip: a porta universal NAND, o somador que dá vida à unidade lógica e o flip-flop que transforma sinal passageiro em memória.\n\nMesmo em dois mil e vinte e seis, cada acelerador moderno de inteligência artificial começa descrito em linguagem de hardware e termina sintetizado nessas mesmas portas lógicas sincronizadas por clock.\n\nCampo seis: lógica digital. Comece por Portas lógicas, NAND e famílias.",
    "transcriptEn": "Wire a handful of transistors together, and raw voltage turns into pure logic. Remarkably, a single building block called the NAND gate is enough to build every digital circuit imaginable.\n\nYet adding two numbers cannot make a computer if the answer vanishes a nanosecond later. The breakthrough arrives when outputs feed back into inputs, paced by the steady tick of a clock.\n\nThat builds the digital ladder in three steps: combinational gates resolve instant decisions, chained adders perform binary arithmetic, and flip-flops lock each bit on the exact rising edge of the clock.\n\nStack those pieces together and three pillars emerge inside every chip: the universal NAND gate, the binary adder powering the arithmetic unit, and the flip-flop turning fleeting voltage into memory.\n\nEven in twenty twenty-six, every modern artificial intelligence accelerator begins as hardware description code and ends synthesized into these exact clocked logic gates.\n\nField six: digital logic. Start with Logic gates, NAND and families.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Electronics at Work (Westinghouse, 1943), Internet Archive Public Domain · Troubleshooting Electric Circuits (U.S. DoD, 1968), Internet Archive Public Domain · Wikimedia Commons (1963 Tube Oscilloscope), CC BY 4.0 · Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Martijn Boer, public domain, via Wikimedia Commons · Foto do U.S. Census Bureau, domínio público / U.S. Census Bureau photo, public domain, via Wikimedia Commons · cole8888, CC BY-SA 2.0, via Wikimedia Commons · Semleon, diagrama de multiplexador com portas NAND, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/logica-digital.en.mp4",
    "durationEn": 64.87,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.28,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.77,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 36.51,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.06,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 58.25,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "programa-armazenado": {
    "src": "/videos/campos/programa-armazenado.mp4",
    "captions": "/videos/campos/programa-armazenado.vtt",
    "captionsEn": "/videos/campos/programa-armazenado.en.vtt",
    "duration": 51.15,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 7.96,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 14.81,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 24.3,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 34.04,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 43.54,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Em mil novecentos e quarenta e seis, reprogramar o ENIAC significava desligar a máquina e trocar centenas de cabos à mão.\n\nBastou uma virada para encerrar essa era: guardar o programa na mesma memória onde moram os dados.\n\nDesde então, todo processador vive o mesmo pulso: busca uma instrução na memória, decodifica o comando e executa na unidade lógica.\n\nA memória lenta virou o grande gargalo. Para vencê lo, engenheiros inventaram caches em camadas, pipeline e previsão de desvios.\n\nMesmo hoje, na era da inteligência artificial, cada modelo gigante ainda obedece ao mesmo ciclo, disputando banda de memória em silício.\n\nCampo sete: o computador de programa armazenado. Comece por Arquitetura de computadores.",
    "transcriptEn": "In nineteen forty-six, reprogramming ENIAC meant shutting down the room and rewiring hundreds of cables by hand.\n\nOne breakthrough ended that era forever: storing the program inside the very same memory that holds the data.\n\nEver since, every processor has lived by one pulse: fetch an instruction from memory, decode the command, and execute it inside the arithmetic unit.\n\nSlow memory became the great bottleneck. To beat it, engineers invented layered caches, deep pipelines, and branch prediction.\n\nEven today, in the age of artificial intelligence, every massive model still obeys that cycle, fighting for memory bandwidth on silicon.\n\nField seven: the stored-program computer. Start with Computer architecture.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · U.S. Army photo, public domain, via Wikimedia Commons · Via Wikimedia Commons · Domínio público / Public domain (U.S. Army), via Wikimedia Commons",
    "srcEn": "/videos/campos/programa-armazenado.en.mp4",
    "durationEn": 47.42,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 6.65,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 13.5,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 23.6,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 32.44,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 41.16,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "assembly-montador": {
    "src": "/videos/campos/assembly-montador.mp4",
    "captions": "/videos/campos/assembly-montador.vtt",
    "captionsEn": "/videos/campos/assembly-montador.en.vtt",
    "duration": 70.2,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.83,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.56,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 37.71,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 50.24,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 62.87,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Nos primeiros computadores de programa armazenado, programar significava escrever tabelas inteiras de números binários. Inserir uma única instrução no meio obrigava a recalcular dezenas de endereços na mão.\n\nA saída foi ensinar o próprio computador a fazer a tradução: nasceu o assembly, trocando códigos numéricos por palavras curtas e usando um programa montador para gerar os bits exatos.\n\nEsse passo inaugura a primeira abstração de software: o humano escreve mnemônicos claros, o montador resolve rótulos em endereços reais e a máquina executa palavras binárias sem desperdício.\n\nAo descer até o assembly, desaparece o mistério de três mecanismos centrais: registradores dentro do núcleo, a pilha que guarda chamadas de função e os modos como o processador endereça a memória.\n\nEm dois mil e vinte e seis, quase ninguém escreve aplicativos inteiros em assembly. Mas quem sabe ler o assembly gerado entende desempenho, segurança e falhas sutis onde outros só chutam.\n\nCampo oito: assembly e o montador. Comece por Assembly: falar a língua da CPU.",
    "transcriptEn": "On the earliest stored-program computers, programming meant writing pages of raw binary numbers. Inserting one single instruction forced engineers to recalculate dozens of memory addresses by hand.\n\nThe fix was teaching the computer itself to translate: assembly language replaced raw opcodes with short mnemonics, and an assembler turned them into exact machine bits.\n\nThat step launched the first software abstraction: humans write clear mnemonics, the assembler resolves labels into real addresses, and the processor runs compact binary instructions with zero waste.\n\nDropping down to assembly removes the mystery from three core mechanics: registers inside the core, the call stack tracking every function frame, and the modes used to reach memory.\n\nIn twenty twenty-six, almost nobody writes whole apps in assembly. Yet engineers who can read emitted assembly diagnose performance, security, and subtle bugs where everyone else guesses.\n\nField eight: assembly and the assembler. Start with Assembly: speaking CPU language.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · David Patterson, public domain, via Wikimedia Commons · cole8888, https://flickr.com/photos/187597251@N05/ (aka Cole L) / CC BY-SA 2.0, via Wikimedia Commons · Michael Holley (Wikimedia Commons, domínio público) · Popolon, CC BY-SA 4.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/assembly-montador.en.mp4",
    "durationEn": 63.49,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.44,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 22.41,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 33.73,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 43.92,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 55.6,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "primeira-geracao": {
    "src": "/videos/campos/primeira-geracao.mp4",
    "captions": "/videos/campos/primeira-geracao.vtt",
    "captionsEn": "/videos/campos/primeira-geracao.en.vtt",
    "duration": 68.32,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.51,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.03,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 37.66,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 49.87,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 62.0,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "No começo dos anos cinquenta, quase ninguém acreditava que um computador pudesse traduzir fórmulas matemáticas para código rápido. Grace Hopper provou o contrário ao construir o sistema A zero no UNIVAC.\n\nLogo vieram Fortran, Lisp, Algol e Cobol. Pela primeira vez na história, um programa podia sobreviver à aposentadoria do computador onde foi escrito.\n\nEssa revolução mudou o trabalho de programar em três etapas: o autor escreve a intenção em linguagem legível, o compilador traduz e otimiza cada laço e o executável nasce adaptado à máquina alvo.\n\nNessa década nasceram três linhagens que ainda dividem o mundo: compilação numérica veloz com Fortran, listas e funções recursivas com Lisp e o princípio de portabilidade entre fabricantes.\n\nEm dois mil e vinte e seis, quando uma inteligência artificial escreve Python, Rust ou TypeScript, cada bloco de código ainda carrega estruturas sintáticas criadas naquela primeira geração.\n\nCampo nove: a primeira geração. Comece por Grace Hopper e o A zero.",
    "transcriptEn": "In the early nineteen fifties, almost nobody believed a computer could turn math formulas into fast machine code. Grace Hopper proved them wrong by building the A-zero system on UNIVAC.\n\nWithin years came Fortran, Lisp, Algol, and Cobol. For the first time in history, a program could outlive the physical computer it was written on.\n\nThat shift reshaped software in three steps: authors state clear intent in readable syntax, the compiler translates and optimizes every loop, and the binary adapts to the target hardware.\n\nThat single decade seeded three lineages that still shape computing: high-speed numeric compilation in Fortran, symbolic recursion in Lisp, and true portability across vendors.\n\nIn twenty twenty-six, whenever artificial intelligence outputs Python, Rust, or TypeScript, every control structure still echoes choices made by that first generation.\n\nField nine: the first generation. Start with Grace Hopper and A-zero.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Erik Pitti, CC BY 2.0, via Wikimedia Commons · ArnoldReinhold — CC BY-SA 3.0, via Wikimedia Commons · Matthias Kirschner, UNIVAC I do Deutsches Museum, domínio público, via Wikimedia Commons · Anthony Atkielski (Agateller), folha de codificação FORTRAN, domínio público, via Wikimedia Commons",
    "srcEn": "/videos/campos/primeira-geracao.en.mp4",
    "durationEn": 59.98,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 10.56,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 21.09,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 33.26,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 44.34,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 54.31,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c-e-unix": {
    "src": "/videos/campos/c-e-unix.mp4",
    "captions": "/videos/campos/c-e-unix.vtt",
    "captionsEn": "/videos/campos/c-e-unix.en.vtt",
    "duration": 71.76,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 14.44,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.01,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 40.2,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.49,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 66.41,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "No início dos anos setenta, sistemas operacionais inteiros eram presos ao assembly de uma única máquina. Nos laboratórios Bell, Dennis Ritchie criou a linguagem C para reescrever o Unix e libertá lo de um único hardware.\n\nA força do C está no equilíbrio raro: sintaxe enxuta de alto nível com acesso direto aos bytes reais da memória. Não existe rede de segurança escondendo o custo de cada operação.\n\nEntender C significa visualizar o mapa de memória em três zonas vivas: a pilha rápida para chamadas de função, ponteiros que carregam endereços exatos e o heap onde você pede e devolve blocos ao sistema.\n\nTrês ideias deste campo transformam qualquer programador: aritmética de ponteiros, a diferença real entre pilha e heap, e a compilação separada que liga arquivos em binários nativos.\n\nEm dois mil e vinte e seis, Linux, bancos de dados, interpretadores de Python e motores de inteligência artificial continuam apoiados em C. Quem entende C deixa de temer o que existe abaixo do framework.\n\nCampo dez: C e Unix. Comece por Unix e o C.",
    "transcriptEn": "In the early nineteen seventies, operating systems were locked to the assembly code of one machine. At Bell Labs, Dennis Ritchie created C to rewrite Unix and free it from any single processor.\n\nThe power of C is a rare balance: concise high-level syntax with direct access to real bytes in RAM. Nothing sits in the middle hiding the true cost of an operation.\n\nUnderstanding C means seeing memory in three live regions: the fast call stack for active functions, pointers carrying raw addresses, and the heap where you allocate and free blocks yourself.\n\nThree ideas here permanently upgrade any engineer: pointer arithmetic, the real boundary between stack and heap, and separate compilation linking object files into native binaries.\n\nIn twenty twenty-six, Linux, databases, Python runtimes, and artificial intelligence engines still stand on C. Understanding C removes the fear of what lives beneath every framework.\n\nField ten: C and Unix. Start with Unix and C.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · Wikimedia Commons (Quantum Empire Hard Drive 1994), CC BY-SA 4.0 · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · MBisanz, CC BY-SA 2.0, via Wikimedia Commons · Douglas W. Jones, bobinas DECtape do sistema Astrotype, CC0 / CC0, via Wikimedia Commons · Aurelien Croc, Unix Versão 6 no emulador SIMH, CC0 / CC0, via Wikimedia Commons · Jacek Halicki — CC BY-SA 4.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c-e-unix.en.mp4",
    "durationEn": 61.4,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.18,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.16,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 34.4,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 44.87,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 56.11,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "bancada": {
    "src": "/videos/campos/bancada.mp4",
    "captions": "/videos/campos/bancada.vtt",
    "captionsEn": "/videos/campos/bancada.en.vtt",
    "duration": 69.44,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.98,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.38,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.42,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.67,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 64.2,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Antes de existir mouse ou janela gráfica, engenheiros conversavam com o computador digitando comandos num teletipo. Cinquenta anos depois, o terminal continua sendo a bancada mais rápida já inventada.\n\nO segredo não é decorar truques obscuros, mas entender a filosofia Unix: cada ferramenta faz uma coisa bem feita e entrega sua saída direto para a próxima através de um pipe.\n\nNo fluxo real do terminal, três peças conversam o tempo todo: a entrada padrão alimenta o comando, filtros encadeados transformam os dados na memória e o código de saída confirma se tudo funcionou.\n\nDominar a bancada significa sair do improviso em três frentes: compor fluxos com pipes e redirecionamento, inspecionar falhas com depurador real e controlar ambiente, permissões e variáveis de caminho.\n\nEm dois mil e vinte e seis, servidores na nuvem, contêineres e agentes de inteligência artificial operam na linha de comando. Quem domina a bancada trabalha com precisão em qualquer máquina.\n\nCampo onze: a bancada. Comece por Terminal e shell.",
    "transcriptEn": "Long before mice or windows existed, engineers talked to computers through a teletype. Fifty years later, the terminal remains the fastest engineering workbench ever built.\n\nThe secret is not memorizing obscure flags, but understanding the Unix philosophy: each tool does one job cleanly and hands its output straight to the next tool through a pipe.\n\nInside every shell pipeline, three pieces work in concert: standard input feeds the stream, chained filters transform text in memory, and the exit status proves whether the command succeeded.\n\nOwning your workbench ends guesswork on three fronts: composing streams with pipes, inspecting crashes with a real debugger, and controlling environments, permissions, and executable paths.\n\nIn twenty twenty-six, cloud servers, containers, and AI coding agents all act through the command line. Master the workbench and you can work with precision on any machine.\n\nField eleven: the workbench. Start with Terminal and shell.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Wikimedia Commons (1963 Tube Oscilloscope), CC BY 4.0 · NASA/JPL Voyager 1 Engineering Data, Public Domain · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Radarvector, CC BY-SA 4.0, via Wikimedia Commons · NairobiPapel — CC BY-SA 4.0, via Wikimedia Commons · Wolfgang Stief (Wikimedia Commons, CC0) · Shimodax (Wikimedia Commons, CC0)",
    "srcEn": "/videos/campos/bancada.en.mp4",
    "durationEn": 60.47,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 11.71,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 22.18,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 34.38,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 45.49,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 55.81,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "controle-versao": {
    "src": "/videos/campos/controle-versao.mp4",
    "captions": "/videos/campos/controle-versao.vtt",
    "captionsEn": "/videos/campos/controle-versao.en.vtt",
    "duration": 72.84,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 15.72,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.08,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42.25,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 55.67,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 67.45,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Antes do controle de versão, times salvavam pastas com nomes como final dois ou cópia nova, sobrescrevendo trabalho alheio toda semana. Em mil novecentos e setenta e quatro, diff e patch inauguraram o registro exato de cada alteração.\n\nEm dois mil e cinco, Linus Torvalds levou essa ideia ao limite ao criar o Git para coordenar milhares de desenvolvedores do Linux: um banco de dados imutável onde cada estado do projeto ganha uma assinatura matemática.\n\nPor baixo dos comandos que parecem misteriosos, o Git guarda apenas três objetos simples: blobs com o conteúdo dos arquivos, árvores que mapeiam diretórios e commits encadeados apontando para seus pais.\n\nQuando você enxerga esse grafo, perde o medo do histórico e domina três superpoderes: hashes que garantem integridade, ramos leves para experimentar em paralelo e busca binária para isolar o commit exato de um bug.\n\nEm dois mil e vinte e seis, com agentes editando dezenas de arquivos por minuto, controle de versão deixou de ser burocracia: é a única garantia de auditoria e reversão segura.\n\nCampo doze: controle de versão. Comece por diff e patch.",
    "transcriptEn": "Before version control, teams saved folders named final-two and copy-new, overwriting each other every week. In nineteen seventy-four, diff and patch introduced an exact record of every line changed.\n\nIn two thousand and five, Linus Torvalds pushed that idea to the limit by building Git for thousands of Linux contributors: an immutable database where every snapshot earns a mathematical fingerprint.\n\nBeneath commands that often feel cryptic, Git stores just three simple objects: blobs holding file content, trees mapping directories, and commits chained to their parents.\n\nOnce you see that graph, fear disappears and three superpowers unlock: hashes guaranteeing integrity, cheap branches for parallel work, and binary search to pinpoint the exact commit that broke the build.\n\nIn twenty twenty-six, with AI agents editing dozens of files per minute, version control is no longer paperwork: it is your audit trail and instant rollback switch.\n\nField twelve: version control. Start with diff and patch.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "NASA/JPL Voyager 1 Engineering Data, Public Domain · Printing (1947), Prelinger Archives / Internet Archive Public Domain · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · USFWS Mountain Prairie, public domain, via Wikimedia Commons · Wikimedia Commons, telescritor com perfurador de fita do National Electronics Museum, CC0 / Wikimedia Commons, teletype with tape punch at the National Electronics Museum, CC0 · Wikimedia Commons, manuscrito de Marcel Proust com correções, domínio público · Wikimedia Commons, postal da biblioteca encadeada da Catedral de Hereford, domínio público / Wikimedia Commons, postcard of the chained library of Hereford Cathedral, public domain",
    "srcEn": "/videos/campos/controle-versao.en.mp4",
    "durationEn": 63.04,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.42,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.59,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.85,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.34,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 58.36,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c2": {
    "src": "/videos/campos/c2.mp4",
    "captions": "/videos/campos/c2.vtt",
    "captionsEn": "/videos/campos/c2.en.vtt",
    "duration": 73.24,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 15.32,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.53,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42.69,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.26,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 67.82,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Depois de descer até ponteiros e memória manual em C, surge a pergunta natural: precisamos gerenciar cada byte toda vez que queremos testar uma ideia? Em mil novecentos e noventa e um, Guido van Rossum respondeu criando o Python.\n\nO grande acerto do Python não foi abandonar o C, mas construir uma camada expressiva diretamente em cima dele. Você ganha legibilidade imediata enquanto estruturas pesadas continuam rodando em código nativo.\n\nQuando você executa um arquivo Python, acontecem três passos invisíveis: o texto é analisado em árvore sintática, compilado para instruções de bytecode e executado por uma máquina virtual escrita em C.\n\nQuem chega ao Python já conhecendo C enxerga três detalhes que a maioria ignora: o custo real do interpretador de bytecode, a coleta automática por contagem de referências e por que listas e dicionários são tão rápidos.\n\nEm dois mil e vinte e seis, Python é a língua franca da ciência de dados e da inteligência artificial, orquestrando bibliotecas pesadas escritas em C e executadas em placas gráficas.\n\nCampo treze: do C ao Python. Comece por Python essencial.",
    "transcriptEn": "After working down at raw pointers and manual memory in C, one question stands out: must we manage every byte just to test a new idea? In nineteen ninety-one, Guido van Rossum answered by releasing Python.\n\nPython's masterstroke was not abandoning C, but building an expressive layer straight on top of it. You gain immediate readability while heavy number-crunching still runs in native machine code.\n\nWhenever you run a Python file, three quiet stages unfold: source code parses into a syntax tree, compiles into compact bytecode, and runs inside a virtual machine written in C.\n\nArriving at Python after learning C reveals three truths most learners miss: the real cost of bytecode dispatch, automatic reference counting, and why built-in lists and hash maps fly.\n\nIn twenty twenty-six, Python is the lingua franca of data science and artificial intelligence, driving heavy numerical libraries written in C and executed across clusters of GPUs.\n\nField thirteen: from C to Python. Start with Essential Python.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · NASA/JPL Voyager 1 Engineering Data, Public Domain · NASA Supercomputer Simulation (Orion Escape Viz), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Markus Spiske, CC0, via Wikimedia Commons · MikeRun — CC BY-SA 4.0, via Wikimedia Commons · Python Software Foundation, GPL, via Wikimedia Commons · 9002Jack",
    "srcEn": "/videos/campos/c2.en.mp4",
    "durationEn": 66.98,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.94,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 26.09,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.51,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 50.03,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 61.17,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c3": {
    "src": "/videos/campos/c3.mp4",
    "captions": "/videos/campos/c3.vtt",
    "captionsEn": "/videos/campos/c3.en.vtt",
    "duration": 71.07,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.04,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.42,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 37.73,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.14,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 64.35,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Um computador moderno faz bilhões de operações por segundo, mas ainda trava em minutos diante de um algoritmo quadrático mal escolhido. Hardware mais rápido nunca conserta crescimento explosivo.\n\nA grande lição de pioneiros como Edsger Dijkstra e Donald Knuth é direta: a forma como você organiza os dados na memória determina quantos passos o problema exige para ser resolvido.\n\nPense em buscar um item entre um milhão de registros: primeiro você mede o crescimento com notação assintótica, depois organiza os dados numa árvore ou tabela hash e reduz um milhão de tentativas a apenas vinte passos.\n\nAo dominar algoritmos e estruturas, você passa a reconhecer três divisores de água no código real: análise de complexidade Big O, estruturas balanceadas e tabelas hash, e grafos que resolvem rotas e dependências.\n\nEm dois mil e vinte e seis, de buscas vetoriais em inteligência artificial a roteadores globais, escolher a estrutura certa continua sendo a diferença entre um serviço fluido e um gargalo fatal.\n\nCampo catorze: algoritmos e estruturas. Comece por Estruturas lineares.",
    "transcriptEn": "A modern computer performs billions of operations per second, yet still stalls within minutes on a poorly chosen quadratic algorithm. Faster silicon never cures explosive growth.\n\nThe lasting lesson from pioneers like Edsger Dijkstra and Donald Knuth is direct: how you arrange data in memory decides how many steps a problem demands.\n\nPicture finding one record among a million: first you bound growth with Big O notation, then you structure the data in a tree or hash map, and a million checks collapse into twenty.\n\nMastering algorithms and structures hands you three decisive tools in real engineering: asymptotic Big O analysis, balanced trees and hash tables, and graph algorithms solving routing and dependencies.\n\nIn twenty twenty-six, from vector retrieval in artificial intelligence to global routing tables, choosing the right structure remains the line between instant response and total collapse.\n\nField fourteen: algorithms and data structures. Start with Linear structures.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "NASA/JPL Perseverance Autonomous Navigation, Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · NASA Supercomputer Simulation (Orion Escape Viz), Public Domain · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Ancient papyrus, public domain, via Wikimedia Commons · Foto de LR0725, CC BY-SA 4.0, via Wikimedia Commons · CC0, via Wikimedia Commons · CC BY-SA 3.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c3.en.mp4",
    "durationEn": 58.9,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 11.33,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 20.56,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 31.03,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 42.4,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 52.64,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c10": {
    "src": "/videos/campos/c10.mp4",
    "captions": "/videos/campos/c10.vtt",
    "captionsEn": "/videos/campos/c10.en.vtt",
    "duration": 71.99,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.74,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.87,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.72,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.49,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 65.47,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Antes do primeiro computador eletrônico ser ligado, Alan Turing publicou em mil novecentos e trinta e seis um artigo matemático que definiu o que significa computar usando apenas uma fita, símbolos e regras.\n\nMais espantoso ainda: com esse modelo simples, Turing provou que existem problemas bem definidos, como decidir se qualquer programa vai parar ou entrar em laço eterno, que nenhum computador jamais resolverá.\n\nA máquina de Turing opera em três gestos elementares: lê um símbolo na fita, consulta sua tabela de estados para gravar e mover a cabeça e traça a fronteira exata entre o que é computável e o que é impossível.\n\nA teoria da computação organiza o mapa inteiro da área em três camadas: autômatos finitos que alimentam buscas e protocolos, o problema da parada que prova limites absolutos e a fronteira entre as classes P e NP.\n\nEm dois mil e vinte e seis, mesmo diante de modelos gigantes de inteligência artificial, os teoremas de Turing e da complexidade continuam inquebráveis: nenhum truque estatístico elimina um problema indecidível.\n\nCampo quinze: teoria. Comece por Linguagens regulares e autômatos.",
    "transcriptEn": "Before the first electronic computer was ever switched on, Alan Turing published a nineteen thirty-six paper defining computation using nothing more than a tape, symbols, and transition rules.\n\nEven more astonishing: with that tiny model, Turing proved there are crisp questions, such as deciding whether any arbitrary program will halt, that no computer will ever solve.\n\nA Turing machine moves in three elementary steps: it reads a symbol on the tape, consults its state table to write and step forward, and draws the exact border between the computable and the impossible.\n\nTheory of computation maps the whole discipline into three tiers: finite automata powering search and protocols, the halting problem proving absolute limits, and the frontier between P and NP.\n\nIn twenty twenty-six, even beside giant artificial intelligence models, the theorems of Turing and complexity remain unbreakable: no statistical trick erases an undecidable problem.\n\nField fifteen: theory of computation. Start with Regular languages and automata.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Charles & Ray Eames — A Communications Primer (1953), Internet Archive Public Domain · UNIVAC (1956), Internet Archive Public Domain · IBM Research (Quantum Computer Assembly), CC BY 3.0, via Wikimedia Commons · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · GabrielF, CC BY-SA 3.0, via Wikimedia Commons · Foto da NSA, domínio público / NSA photo, public domain, via Wikimedia Commons · Rama, CC BY-SA 2.0 fr, via Wikimedia Commons / Rama, CC BY-SA 2.0 fr, via Wikimedia Commons · GabrielF — CC BY-SA 3.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c10.en.mp4",
    "durationEn": 63.37,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 10.71,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 20.27,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 32.41,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 44.03,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 56.28,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c8": {
    "src": "/videos/campos/c8.mp4",
    "captions": "/videos/campos/c8.vtt",
    "captionsEn": "/videos/campos/c8.en.vtt",
    "duration": 71.17,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.07,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.56,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 37.52,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.01,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 63.67,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Para muitos programadores, o compilador parece uma caixa mágica que aceita texto e cospe um executável. Na verdade, ele é um dos projetos mais elegantes e bem estruturados da computação.\n\nA virada aconteceu quando gramáticas formais permitiram descrever linguagens sem ambiguidade, dividindo a tradução em etapas independentes ligadas por uma representação intermediária.\n\nTodo compilador moderno transforma seu código em três grandes movimentos: primeiro quebra caracteres em tokens, depois valida a árvore sintática e os tipos e por fim otimiza e gera instruções nativas.\n\nAbrir essa caixa revela três mecanismos que você usa todo dia sem perceber: a árvore sintática abstrata, o sistema de tipos que captura erros antes da execução e o otimizador que transforma laços em código de máquina veloz.\n\nEm dois mil e vinte e seis, compiladores modernos não traduzem apenas C ou Rust: eles compilam grafos inteiros de inteligência artificial diretamente para núcleos de placas gráficas.\n\nCampo dezesseis: linguagens e compiladores. Comece por Sintaxe e gramáticas.",
    "transcriptEn": "To many developers, a compiler feels like a magic box that swallows source text and spits out a binary. In reality, it is one of the cleanest, most well-structured machines in computer science.\n\nThe turning point came when formal grammars described languages without ambiguity, splitting translation into independent stages linked by an intermediate representation.\n\nEvery modern compiler transforms your program in three clear acts: first slice characters into tokens, then verify the syntax tree and types, and finally optimize and emit native machine instructions.\n\nOpening that box exposes three mechanisms you lean on daily: the abstract syntax tree, type checkers catching bugs before launch, and optimizers turning clean loops into blazing machine code.\n\nIn twenty twenty-six, modern compilers do far more than translate C or Rust: they compile entire neural network graphs straight onto GPU tensor hardware.\n\nField sixteen: languages and compilers. Start with Syntax and grammars.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Tangopaso, public domain, via Wikimedia Commons · Foto de Tangopaso, domínio público / Photo by Tangopaso, public domain, via Wikimedia Commons · Cartão FORTRAN da NYU, domínio público, via Wikimedia Commons · Wikimedia Commons, caixa de tipos tipográfica com maiúsculas e minúsculas, domínio público / Wikimedia Commons, letterpress type case with upper and lower case compartments, public domain",
    "srcEn": "/videos/campos/c8.en.mp4",
    "durationEn": 62.79,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.26,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 22.4,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.14,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 46.98,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 56.26,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c5": {
    "src": "/videos/campos/c5.mp4",
    "captions": "/videos/campos/c5.vtt",
    "captionsEn": "/videos/campos/c5.en.vtt",
    "duration": 72.07,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 14.92,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.86,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42.25,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 54.26,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 65.32,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Nos primeiros mainframes, apenas um programa rodava de cada vez; se ele travasse, a sala inteira parava. A virada veio com os sistemas de tempo compartilhado, dividindo o processador em fatias de milissegundos.\n\nPara que dezenas de programas convivam sem corromper uns aos outros, o sistema operacional cria duas ilusões poderosas: cada processo acredita ter a CPU só para si e enxerga sua própria memória privada.\n\nPor dentro do núcleo, o equilíbrio acontece em três engrenagens: o escalonador alterna processos em alta velocidade, a tabela de páginas traduz endereços virtuais em memória física e o kernel arbitra cada acesso ao disco.\n\nConhecer sistemas operacionais resolve mistérios que assombram qualquer equipe em produção: o custo real da troca de contexto, falhas de página em memória virtual e travamentos de concorrência.\n\nEm dois mil e vinte e seis, cada servidor na nuvem e cada contêiner Docker funciona porque o kernel Linux isola processos, memória e rede usando exatamente esses mecanismos.\n\nCampo dezessete: sistemas operacionais. Comece por Processos e contexto.",
    "transcriptEn": "On early mainframes, only one program ran at a time; if it crashed, the whole room stopped. The breakthrough came with time-sharing systems, slicing one processor into millisecond turns.\n\nSo dozens of programs can coexist without corrupting each other, the operating system builds two illusions: each process thinks it owns the CPU and sees its own private memory.\n\nInside the kernel, balance rests on three gears: the scheduler swaps processes at high speed, page tables translate virtual addresses into physical RAM, and the kernel mediates every touch of disk.\n\nKnowing operating systems clears up mysteries that haunt real production teams: the true cost of context switches, page faults in virtual memory, and deadlocks under concurrency.\n\nIn twenty twenty-six, every cloud server and every container runs because the Linux kernel isolates processes, memory, and networking using these exact mechanisms.\n\nField seventeen: operating systems. Start with Processes and context.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Wikimedia Commons (Quantum Empire Hard Drive 1994), CC BY-SA 4.0 · UNIVAC (1956), Internet Archive Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Loz Pycock, CC BY-SA 2.0, via Wikimedia Commons · Via Wikimedia Commons · Domínio público / Public domain, via Wikimedia Commons",
    "srcEn": "/videos/campos/c5.en.mp4",
    "durationEn": 62.96,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.33,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.25,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.61,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 46.99,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 56.77,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c6": {
    "src": "/videos/campos/c6.mp4",
    "captions": "/videos/campos/c6.vtt",
    "captionsEn": "/videos/campos/c6.en.vtt",
    "duration": 76.37,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 15.39,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.35,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42.91,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.52,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 69.63,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "No sistema telefônico antigo, uma ligação reservava um fio exclusivo de ponta a ponta. Em mil novecentos e sessenta e nove, a ARPANET provou uma ideia mais resiliente: fatiar mensagens em pequenos pacotes independentes.\n\nPoucos anos depois, Vint Cerf e Bob Kahn desenharam o conjunto TCP IP para unir redes completamente diferentes, garantindo que pacotes perdidos no caminho fossem reenviados e remontados na ordem certa.\n\nToda requisição na internet atravessa três estágios claros: o aplicativo consulta o DNS e monta o pedido, as camadas TCP e IP empacotam cada fatia com endereços e roteadores encaminham o pacote salto a salto pelo globo.\n\nEntender redes de verdade passa por dominar três engrenagens invisíveis: roteamento por pacotes, o aperto de mão e o controle de congestionamento do TCP, e a resolução hierárquica de nomes no DNS.\n\nEm dois mil e vinte e seis, mesmo com fibra óptica submarina e HTTP três sobre QUIC, nenhum aplicativo foge da física: latência, perda de pacotes e banda ainda decidem a experiência real.\n\nCampo dezoito: redes. Comece por Modelos OSI e TCP IP.",
    "transcriptEn": "In the old telephone network, every call reserved an exclusive wire end to end. In nineteen sixty-nine, ARPANET proved a far tougher idea: slice messages into small independent packets.\n\nA few years later, Vint Cerf and Bob Kahn designed TCP IP to link completely different networks, ensuring packets lost in transit get resent and reassembled in exact order.\n\nEvery request on the internet moves through three clear layers: your app resolves DNS and crafts the message, TCP and IP wrap each slice with addresses, and routers forward packets hop by hop around the globe.\n\nTruly understanding networks comes down to three invisible gears: packet routing across borders, TCP's handshake and congestion control, and the global hierarchy of DNS.\n\nIn twenty twenty-six, even with subsea fiber optics and HTTP three over QUIC, no software escapes physics: latency, packet loss, and bandwidth still govern every real user click.\n\nField eighteen: computer networks. Start with OSI and TCP IP models.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Charles & Ray Eames — A Communications Primer (1953), Internet Archive Public Domain · NASA Space Communications and Navigation (SCaN), Public Domain · CERN White Rabbit Clock Sync, CC BY-SA 4.0, via Wikimedia Commons · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Syced, CC0, via Wikimedia Commons · Mapa da ARPANET, domínio público / ARPANET map, public domain, via Wikimedia Commons · Yngvar (Wikimedia Commons, public domain) · FastLizard4 — CC BY-SA 3.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c6.en.mp4",
    "durationEn": 65.12,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.56,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 22.91,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.29,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 46.21,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 58.48,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c7": {
    "src": "/videos/campos/c7.mp4",
    "captions": "/videos/campos/c7.vtt",
    "captionsEn": "/videos/campos/c7.en.vtt",
    "duration": 73.83,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 15.39,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.66,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.06,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 54.48,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 67.59,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Antes de mil novecentos e setenta, consultar dados exigia escrever código que navegava fisicamente pelas trilhas do disco. Edgar Codd mudou a história propondo o modelo relacional: diga o que você quer, não onde está gravado.\n\nMas transformar essa elegância em velocidade exigiu duas armas de engenharia: índices em árvore B para achar um registro entre milhões e um log sequencial para nunca corromper dados se a energia cair.\n\nPor dentro de um banco de dados, cada operação segura segue três marcos: a consulta desce o índice em poucos saltos, lê apenas a página necessária no disco e grava a mudança no log antes de confirmar o commit.\n\nDominar bancos de dados vai muito além de decorar comandos SQL: significa ler planos de execução, desenhar índices em árvore B que evitem varreduras lentas e respeitar transações ACID sob concorrência.\n\nEm dois mil e vinte e seis, mesmo com buscas vetoriais para inteligência artificial e nuvem distribuída, o motor de armazenamento, os índices e as transações continuam decidindo se o sistema aguenta carga.\n\nCampo dezenove: bancos de dados. Comece por Do arquivo ao registro.",
    "transcriptEn": "Before nineteen seventy, querying data meant writing code tied to the physical layout of disk tracks. Edgar Codd changed history with the relational model: state what you want, not where the bytes sit.\n\nTurning that elegance into speed required two engineering breakthroughs: B-tree indexes to pinpoint one row out of millions, and a write-ahead log so a sudden power cut never corrupts state.\n\nInside a real database engine, every safe operation follows three steps: the query descends the index in a few hops, reads only the target page from disk, and flushes the change to the log before committing.\n\nMastering databases goes far beyond writing SQL queries: it means reading execution plans, designing B-tree indexes that avoid full scans, and upholding ACID transactions under concurrency.\n\nIn twenty twenty-six, even with vector search for artificial intelligence and global clouds, storage engines, indexes, and transaction isolation still decide whether a system survives scale.\n\nField nineteen: databases. Start with From file to record.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · Wikimedia Commons (Quantum Empire Hard Drive 1994), CC BY-SA 4.0 · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Michael Holley, public domain, via Wikimedia Commons · Michael Holley, domínio público / public domain, via Wikimedia Commons · Imagem: Domínio público, via Wikimedia Commons · Via Wikimedia Commons — CC BY-SA 4.0",
    "srcEn": "/videos/campos/c7.en.mp4",
    "durationEn": 65.09,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.21,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 22.98,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.71,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.6,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 59.5,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c12": {
    "src": "/videos/campos/c12.mp4",
    "captions": "/videos/campos/c12.vtt",
    "captionsEn": "/videos/campos/c12.en.vtt",
    "duration": 72.66,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 14.46,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.69,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.88,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 55.75,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 66.37,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Por milênios, enviar uma mensagem secreta exigia encontrar o destinatário antes para combinar a chave. Em Bletchley Park, a quebra da máquina Enigma provou que segurança escondida em segredo de projeto sempre falha.\n\nEm mil novecentos e setenta e seis, a criptografia de chave pública virou o jogo: usando problemas matemáticos assimétricos, dois estranhos passaram a criar um segredo compartilhado sobre uma rede aberta.\n\nToda vez que o cadeado aparece no navegador, três atos acontecem em fração de segundo: cliente e servidor trocam chaves sem expor o segredo, certificados provam a identidade e um túnel simétrico cifra cada pacote.\n\nSegurança séria combina três disciplinas inseparáveis: criptografia moderna correta, certificados e autenticação sem brechas, e disciplina no código contra vulnerabilidades clássicas como injeção e vazamento.\n\nEm dois mil e vinte e seis, com ataques automatizados e transição para criptografia pós quântica, entender os fundamentos impede que você confie em promessas frágeis.\n\nCampo vinte: segurança e criptografia. Comece por De César a Enigma.",
    "transcriptEn": "For millennia, sending a secret meant meeting beforehand to share a key. At Bletchley Park, breaking the Enigma machine proved that hiding how a system works always fails under scrutiny.\n\nIn nineteen seventy-six, public-key cryptography flipped the rules: built on asymmetric math, two strangers could establish a shared secret across a completely open network.\n\nEvery time the padlock appears in your browser, three acts finish in milliseconds: client and server derive a shared secret without exposing it, certificates prove identity, and a fast cipher seals every packet.\n\nReal security blends three inseparable habits: sound modern cryptography, airtight authentication and TLS, and coding discipline against classic flaws like injection and leaks.\n\nIn twenty twenty-six, facing automated attacks and the shift toward post-quantum cryptography, understanding the math keeps you from trusting fragile illusions.\n\nField twenty: security and cryptography. Start with From Caesar to Enigma.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Wikimedia Commons (Quantum Key Distribution), CC BY 3.0 · Charles & Ray Eames — A Communications Primer (1953), Internet Archive Public Domain · NASA Space Communications and Navigation (SCaN), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Dave Ley, public domain, via Wikimedia Commons · Imagem: Nicoleon, CC0, via Wikimedia Commons · Imagem: Matt Crypto, domínio público, via Wikimedia Commons · Imagem: Hubert Berberich (HubiB), domínio público, via Wikimedia Commons",
    "srcEn": "/videos/campos/c12.en.mp4",
    "durationEn": 62.97,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 10.93,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 21.86,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.42,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 47.24,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 56.89,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c9": {
    "src": "/videos/campos/c9.mp4",
    "captions": "/videos/campos/c9.vtt",
    "captionsEn": "/videos/campos/c9.en.vtt",
    "duration": 75.98,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 16.07,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.26,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.92,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 54.86,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 67.57,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Em mil novecentos e sessenta e oito, projetos grandes de software atrasavam anos, estouravam orçamentos e falhavam em produção. Ali nasceu o termo engenharia de software: programar sozinho é diferente de sustentar sistemas por décadas.\n\nUm ano depois, o software de voo da missão Apollo mostrou o caminho ao lidar com sobrecarga em tempo real durante o pouso lunar. Confiabilidade não nasce por sorte, mas por desenho e disciplina.\n\nEngenharia sólida gira em torno de três pilares práticos: definir contratos e fronteiras claras antes de codar, blindar regras com testes automatizados e entregar em produção medindo falhas reais.\n\nAo dominar essa disciplina, você controla três forças que decidem o sucesso de qualquer projeto: modularidade limpa, suítes de testes confiáveis e desenho de sistemas que respeita gargalos reais.\n\nEm dois mil e vinte e seis, quando agentes de inteligência artificial geram milhares de linhas em minutos, o valor do engenheiro está em especificar bem, revisar criticamente e manter a arquitetura saudável.\n\nCampo vinte e um: engenharia de software. Comece por A crise do software de mil novecentos e sessenta e oito.",
    "transcriptEn": "By nineteen sixty-eight, major software projects were slipping years behind schedule and failing in the field. That crisis gave birth to software engineering: writing code alone is nothing like sustaining systems for decades.\n\nOne year later, Apollo flight software proved what discipline achieves by recovering from live overload during the lunar landing. Reliability never happens by accident; it is designed in.\n\nSound engineering turns on three practical pillars: crisp contracts and module boundaries up front, automated tests guarding every rule, and incremental delivery backed by real production metrics.\n\nMastering this craft puts you in command of three forces that decide every project: clean modularity, trustworthy test suites, and system design grounded in measured bottlenecks.\n\nIn twenty twenty-six, when AI agents generate thousands of lines in minutes, an engineer's true value lies in specifying clearly, reviewing rigorously, and keeping architecture healthy.\n\nField twenty-one: software engineering. Start with The nineteen sixty-eight software crisis.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "NASA Apollo 11 Mission Control B-roll (1969), Public Domain · NASA/JPL Voyager 1 Engineering Data, Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · UrusHyby, CC0, via Wikimedia Commons · Imagem: NASA Ames Research Center / Emerson Shaw, domínio público, via Wikimedia Commons · Imagem: NASA, domínio público, via Wikimedia Commons · Foto: Andrea Piacquadio (Pexels), domínio público / Photo: Andrea Piacquadio (Pexels), public domain, via Wikimedia Commons",
    "srcEn": "/videos/campos/c9.en.mp4",
    "durationEn": 67.0,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.18,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.56,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 37.47,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.95,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 60.0,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c14": {
    "src": "/videos/campos/c14.mp4",
    "captions": "/videos/campos/c14.vtt",
    "captionsEn": "/videos/campos/c14.en.vtt",
    "duration": 73.75,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 16.23,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.25,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42.95,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 55.72,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 66.89,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Em mil novecentos e oitenta e nove, no CERN, Tim Berners-Lee propôs uma forma simples de ligar documentos entre computadores incompatíveis. Nasciam a URL para localizar, o HTTP para buscar e o HTML para estruturar.\n\nTrês décadas depois, aquela rede de documentos científicos virou a maior plataforma de software do planeta: um navegador hoje roda editores, jogos, bancos e aplicações inteiras sem instalação.\n\nA cada página aberta, o navegador executa uma coreografia exata em três etapas: negocia dados e cache via HTTP, constrói as árvores de documento e estilo e pinta cada quadro em dezesseis milissegundos.\n\nConstruir para a web sem depender de sorte exige entender três alicerces: a semântica e o cache do HTTP, o custo real de layout no navegador e o modelo de segurança que protege cada aba.\n\nEm dois mil e vinte e seis, frameworks trocam de nome todos os anos, mas quem domina HTTP, o motor do navegador e WebAssembly atravessa qualquer moda com segurança.\n\nCampo vinte e dois: web. Comece por Berners-Lee mil novecentos e oitenta e nove.",
    "transcriptEn": "In nineteen eighty-nine at CERN, Tim Berners-Lee sketched a simple way to link documents across incompatible computers. Out came URLs to locate, HTTP to fetch, and HTML to structure.\n\nThree decades later, that scientific document network grew into Earth's largest software platform: one browser now runs editors, banks, games, and full applications with zero installation.\n\nEvery time a page opens, the browser runs a tight three-stage pipeline: negotiate data and cache over HTTP, build the document and style trees, and composite every frame inside sixteen milliseconds.\n\nBuilding reliably for the web rests on three durable foundations: HTTP semantics and caching, the real cost of browser layout, and the origin security model guarding every tab.\n\nIn twenty twenty-six, frameworks come and go every year, yet engineers who truly understand HTTP, browser engines, and WebAssembly navigate every shift effortlessly.\n\nField twenty-two: the web. Start with Berners-Lee nineteen eighty-nine.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Charles & Ray Eames — A Communications Primer (1953), Internet Archive Public Domain · CERN White Rabbit Clock Sync, CC BY-SA 4.0, via Wikimedia Commons · NASA Space Communications and Navigation (SCaN), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Robert Scoble, CC BY 2.0, via Wikimedia Commons · Imagem: Tim Berners-Lee, domínio público, via Wikimedia Commons · Imagem: Mramoeba, CC0, via Wikimedia Commons · Captura do primeiro site, domínio público / First website screenshot, public domain, via Wikimedia Commons",
    "srcEn": "/videos/campos/c14.en.mp4",
    "durationEn": 66.86,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.73,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.81,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.53,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 50.92,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 61.02,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c11": {
    "src": "/videos/campos/c11.mp4",
    "captions": "/videos/campos/c11.vtt",
    "captionsEn": "/videos/campos/c11.en.vtt",
    "duration": 71.58,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 15.42,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.94,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.3,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 55.32,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 65.46,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Num único computador, ou tudo funciona ou a máquina desliga. Quando espalhamos um serviço por dezenas de servidores, entra o pesadelo da falha parcial: um nó trava, a rede atrasa e ninguém sabe se o outro ainda está vivo.\n\nDesde mil novecentos e setenta e oito, com os relógios lógicos de Leslie Lamport e depois os algoritmos de consenso como Paxos e Raft, a computação aprendeu a manter acordo mesmo quando cabos rompem.\n\nNum cluster com consenso Raft, toda gravação respeita três passos rígidos: o líder numera a operação no log, replica o registro pela rede e só confirma sucesso ao cliente depois de conquistar uma maioria.\n\nConstruir sistemas distribuídos sérios exige dominar três verdades duras: relógios físicos derivam e exigem ordem lógica, consenso por quórum protege contra divisão do cluster e idempotência torna reenvios seguros.\n\nEm dois mil e vinte e seis, cada banco global, fila de eventos e serviço de inteligência artificial em larga escala opera sob essas leis físicas imutáveis.\n\nCampo vinte e três: distribuídos. Comece por Sistemas distribuídos.",
    "transcriptEn": "On a single computer, either everything runs or the machine stops. Spread a service across dozens of servers and partial failure enters: one node freezes, packets lag, and nobody knows who is still alive.\n\nStarting in nineteen seventy-eight with Leslie Lamport's logical clocks and later consensus protocols like Paxos and Raft, computing learned how to hold agreement even while links break.\n\nInside a Raft cluster, every write obeys three strict steps: the leader numbers the entry in its log, replicates it across peers, and confirms success only after winning a majority quorum.\n\nBuilding real distributed systems rests on three hard truths: physical clocks drift and need logical order, quorum consensus prevents split-brain corruption, and idempotency makes retries safe.\n\nIn twenty twenty-six, every global database, event stream, and large-scale AI service still lives under these exact physical laws.\n\nField twenty-three: distributed systems. Start with Distributed systems.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "CERN White Rabbit Clock Sync, CC BY-SA 4.0, via Wikimedia Commons · NASA Space Communications and Navigation (SCaN), Public Domain · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · NASA Ames Research Center, public domain, via Wikimedia Commons · Foto da NASA, domínio público / NASA photo, public domain, via Wikimedia Commons · Domínio público / Public domain, via Wikimedia Commons · Dietmar Rabich, CC BY-SA 4.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c11.en.mp4",
    "durationEn": 62.91,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.94,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 22.92,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.44,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.17,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 56.58,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c16": {
    "src": "/videos/campos/c16.mp4",
    "captions": "/videos/campos/c16.vtt",
    "captionsEn": "/videos/campos/c16.en.vtt",
    "duration": 75.47,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.36,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.93,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 40.34,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 53.85,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 66.95,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "A computação em nuvem parece uma invenção recente, mas sua raiz nasceu em mil novecentos e sessenta e sete, quando a IBM construiu o CP quarenta para fatiar um único mainframe em várias máquinas virtuais isoladas.\n\nDécadas depois, contêineres no kernel Linux tornaram esse isolamento leve o bastante para empacotar código e dependências juntos, rodando da mesma forma no seu notebook e em milhares de servidores.\n\nNa arquitetura de nuvem moderna, três camadas trabalham em sintonia: o contêiner isola processo e recursos, o orquestrador distribui réplicas pelos servidores físicos e sensores de saúde redirecionam o tráfego quando um nó cai.\n\nOperar sistemas em produção sem surpresas depende de três pilares: isolamento real com namespaces e cgroups, infraestrutura versionada como código e observabilidade que mostra métricas, logs e rastros.\n\nEm dois mil e vinte e seis, a nuvem não elimina o hardware: ela transforma servidores físicos, discos e placas gráficas em recursos faturados por segundo, exigindo disciplina técnica e financeira.\n\nCampo vinte e quatro: virtualização e cloud. Comece por CP quarenta mil novecentos e sessenta e sete.",
    "transcriptEn": "Cloud computing sounds brand new, yet its root dates back to nineteen sixty-seven, when IBM built the CP-forty to slice one mainframe into multiple isolated virtual machines.\n\nDecades later, Linux containers made isolation light enough to bundle code and dependencies together, running identically on your laptop and across thousands of production servers.\n\nIn modern cloud infrastructure, three layers work together: containers isolate processes and resources, orchestrators schedule replicas across physical hosts, and health checks reroute traffic whenever a node fails.\n\nOperating production smoothly rests on three disciplines: real kernel isolation via namespaces and cgroups, infrastructure versioned as code, and observability combining metrics, logs, and traces.\n\nIn twenty twenty-six, the cloud does not erase hardware: it turns physical servers, disks, and GPUs into resources metered by the second, demanding both engineering and cost discipline.\n\nField twenty-four: virtualization and cloud. Start with CP-forty nineteen sixty-seven.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · CERN White Rabbit Clock Sync, CC BY-SA 4.0, via Wikimedia Commons · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · H. Zell, CC BY-SA 3.0, via Wikimedia Commons · John Sauter, domínio público, via Wikimedia Commons · IBM, domínio público, via Wikimedia Commons · Anônimo, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c16.en.mp4",
    "durationEn": 68.44,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 10.41,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 21.16,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 34.92,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.32,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 60.86,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "embarcados-iot": {
    "src": "/videos/campos/embarcados-iot.mp4",
    "captions": "/videos/campos/embarcados-iot.vtt",
    "captionsEn": "/videos/campos/embarcados-iot.en.vtt",
    "duration": 74.25,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 15.47,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.73,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 43.16,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.39,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 67.31,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Para cada notebook ou celular fabricado hoje, existem dezenas de computadores invisíveis dentro de carros, marcapassos, satélites e sensores industriais. A maioria absoluta dos processadores do mundo nunca verá um teclado.\n\nNo universo embarcado, as regras mudam radicalmente: a memória se mede em quilobytes, o código conversa direto com pinos elétricos e um atraso de poucos milissegundos pode significar falha física real.\n\nUm dispositivo bem projetado vive num ritmo econômico de três batidas: o sensor captura o sinal do ambiente, uma interrupção acorda o microcontrolador para agir dentro do prazo e o chip volta ao sono profundo para poupar bateria.\n\nDominar embarcados e internet das coisas exige atenção a três restrições reais: interrupções sem travamentos, escalonamento de tempo real determinístico e gestão rígida de consumo entre CPU e rádio.\n\nEm dois mil e vinte e seis, sensores e robôs já executam modelos enxutos de inteligência artificial direto na borda, reagindo ao ambiente sem esperar resposta da nuvem.\n\nCampo vinte e cinco: embarcados e internet das coisas. Comece por Microcontrolador.",
    "transcriptEn": "For every laptop or phone sold today, dozens of invisible computers run inside cars, pacemakers, satellites, and factory sensors. The vast majority of processors on Earth will never see a keyboard.\n\nIn embedded engineering, every rule shifts: memory is measured in kilobytes, code talks directly to electrical pins, and missing a deadline by a few milliseconds can cause a physical failure.\n\nA well-built device lives by a disciplined three-beat cycle: a sensor samples the physical world, a hardware interrupt wakes the microcontroller to act on deadline, and the chip drops back into deep sleep.\n\nMastering embedded systems and IoT means respecting three real constraints: clean non-blocking interrupts, deterministic real-time scheduling, and strict energy budgets across processor and radio.\n\nIn twenty twenty-six, robots and field sensors already run compact AI models right at the edge, reacting to the physical world without waiting for the cloud.\n\nField twenty-five: embedded systems and IoT. Start with Microcontroller.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Wikimedia Commons (Arduino Robotic Arm), CC BY-SA 4.0 · NASA Astrobee Autonomous Robotics, Public Domain · Troubleshooting Electric Circuits (U.S. DoD, 1968), Internet Archive Public Domain · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · DustyDingo, public domain, via Wikimedia Commons · DustyDingo, domínio público, via Wikimedia Commons · via Wikimedia Commons, CC0",
    "srcEn": "/videos/campos/embarcados-iot.en.mp4",
    "durationEn": 65.39,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.82,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.82,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 36.54,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 49.32,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 58.64,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c13": {
    "src": "/videos/campos/c13.mp4",
    "captions": "/videos/campos/c13.vtt",
    "captionsEn": "/videos/campos/c13.en.vtt",
    "duration": 78.51,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 15.2,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.41,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42.72,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.34,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 69.89,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Durante décadas, tentar programar a inteligência humana com regras manuais esbarrou na complexidade do mundo real. A grande virada foi o aprendizado de máquina: ajustar parâmetros matemáticos diretamente a partir de exemplos.\n\nDe redes neurais clássicas até a arquitetura Transformer de dois mil e dezessete, o salto não veio de mágica: veio de unir álgebra linear massiva, cálculo de gradientes e dados em escala sem precedentes.\n\nPor dentro de um modelo moderno, tudo gira em três operações concretas: entradas viram vetores numéricos, camadas de atenção ponderam o contexto relevante e a retropropagação corrige cada peso na direção de menor erro.\n\nSair do encantamento superficial exige dominar três alicerces: otimização por gradiente, o mecanismo matemático de atenção e avaliação rigorosa para detectar alucinações e falhas de generalização.\n\nEm dois mil e vinte e seis, inteligência artificial deixou de ser demonstração isolada e entrou em cada produto. Quem entende a matemática por dentro constrói, avalia e audita sistemas de verdade.\n\nCampo vinte e seis: inteligência artificial. Comece por IA e aprendizado de máquina.",
    "transcriptEn": "For decades, hand-coding human intelligence into explicit rules shattered against the messiness of reality. Machine learning flipped the problem: tune mathematical parameters directly from data.\n\nFrom early neural nets to the two thousand seventeen Transformer, the leap was never magic: it fused massive linear algebra, gradient calculus, and data at unprecedented scale.\n\nInside a modern model, everything turns on three concrete operations: inputs map into numerical vectors, attention layers weigh relevant context, and backpropagation nudges every weight to reduce error.\n\nMoving past surface-level hype requires three solid foundations: gradient-based optimization, the math of self-attention, and rigorous evaluation to catch hallucinations and weak generalization.\n\nIn twenty twenty-six, artificial intelligence sits inside nearly every product. Engineers who understand the math underneath build, benchmark, and audit systems that actually hold up.\n\nField twenty-six: artificial intelligence. Start with AI and machine learning.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "NASA/JPL Perseverance Autonomous Navigation, Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · NASA Supercomputer Simulation (Orion Escape Viz), Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · John C. Hay & Albert E. Murray (Cornell Aeronautical Laboratory, 1960), public domain, via Wikimedia Commons · John C. Hay e Albert E. Murray, domínio público, via Wikimedia Commons · AmazemNet, CC0, via Wikimedia Commons · Herbert Glarner, CC BY 3.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c13.en.mp4",
    "durationEn": 67.14,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.66,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.19,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 37.37,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.91,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 60.47,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c18": {
    "src": "/videos/campos/c18.mp4",
    "captions": "/videos/campos/c18.vtt",
    "captionsEn": "/videos/campos/c18.en.vtt",
    "duration": 77.71,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 14.69,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.13,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.48,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.59,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 69.55,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "No fim dos anos noventa, placas gráficas nasceram para calcular cor e sombra de milhões de pixels ao mesmo tempo. Engenheiros perceberam rápido que a mesma arquitetura acelerava física, clima e matrizes gigantes.\n\nA diferença para uma CPU tradicional é de filosofia: enquanto a CPU aposta em poucos núcleos sofisticados para responder rápido a uma tarefa, a GPU empilha milhares de núcleos simples para maximizar vazão total.\n\nProgramar em GPU exige enxergar a máquina em três camadas: dividir o problema em grades paralelas, manter grupos de execução avançando juntos sem divergência e reaproveitar dados na memória rápida do próprio chip.\n\nNa prática, velocidade em GPU se ganha entendendo três fatores físicos: execução sincronizada em grupos paralelos, coalescência e hierarquia de memória, e núcleos especializados em multiplicação matricial de baixa precisão.\n\nEm dois mil e vinte e seis, o custo de treinar e servir modelos de inteligência artificial depende diretamente dessa engenharia paralela: um kernel bem desenhado pode cortar custos pela metade no mesmo silício.\n\nEste é o Campo vinte e sete: GPU e paralelismo. Comece pelo bloco Arquitetura de GPU.",
    "transcriptEn": "In the late nineteen nineties, graphics cards were built to shade millions of pixels at once. Researchers quickly realized that same architecture accelerated physics, climate simulations, and giant matrix math.\n\nThe divide from a classic CPU is pure philosophy: a CPU invests silicon in a few clever cores for low latency, while a GPU packs thousands of lean cores to maximize total throughput.\n\nProgramming a GPU means thinking in three layers: launch massive grids of threads, keep warps marching without branch divergence, and reuse data inside fast on-chip memory.\n\nReal GPU speed comes from mastering three hardware truths: synchronized warp execution, coalesced memory hierarchy, and low-precision tensor cores built for matrix multiplication.\n\nIn twenty twenty-six, the cost of training and serving artificial intelligence depends directly on parallel hardware craft: one well-fused kernel can halve compute bills on the exact same silicon.\n\nField twenty-seven: GPUs and parallelism. Start with GPU architecture.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "NASA Supercomputer Simulation (Orion Escape Viz), Public Domain · Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Martijn Boer, public domain, via Wikimedia Commons · Evan-Amos, public domain, via Wikimedia Commons · Hellisp (Wikimedia Commons, public domain) · Warmglow (Wikimedia Commons, CC0)",
    "srcEn": "/videos/campos/c18.en.mp4",
    "durationEn": 65.85,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.61,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.85,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.9,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 47.94,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 58.84,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c17": {
    "src": "/videos/campos/c17.mp4",
    "captions": "/videos/campos/c17.vtt",
    "captionsEn": "/videos/campos/c17.en.vtt",
    "duration": 72.36,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 14.1,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.05,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42.1,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 54.65,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 66.5,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Em mil novecentos e sessenta e três, Ivan Sutherland desenhou linhas diretamente numa tela usando uma caneta luminosa no sistema Sketchpad. Ali nasceram juntos a computação gráfica e a interação humano computador.\n\nTransformar um mundo tridimensional numa imagem plana parece cinema, mas é geometria pura: vértices passam por matrizes de câmera, triângulos viram pixels e equações de luz calculam cada reflexo.\n\nNo pipeline gráfico, cada quadro percorre três estações sessenta vezes por segundo: vértices são projetados em perspectiva, o rasterizador descobre quais pixels cada triângulo cobre e shaders calculam cor, sombra e textura.\n\nDominar essa fronteira une três habilidades raras: geometria de projeção, programação de shaders e ray tracing, e rigor em design de interação e testes de usabilidade com pessoas reais.\n\nEm dois mil e vinte e seis, de simuladores científicos e realidade virtual a interfaces interativas na web, unir rigor matemático a clareza humana continua sendo um diferencial enorme.\n\nCampo vinte e oito: gráficos e interação. Comece por Rasterização.",
    "transcriptEn": "In nineteen sixty-three, Ivan Sutherland drew shapes directly onto a screen with a light pen in Sketchpad. In one stroke, both computer graphics and human-computer interaction were born.\n\nTurning a three-dimensional world into a flat picture feels like cinema, yet it is pure geometry: vertices pass through camera matrices, triangles map onto pixels, and lighting equations compute every reflection.\n\nSixty times every second, each frame crosses three stages: vertices project into perspective, the rasterizer finds which pixels each triangle covers, and shaders compute color, texture, and shadow.\n\nMastering this frontier unites three rare crafts: projective geometry, shader programming and ray tracing, and disciplined interaction design tested on real human users.\n\nIn twenty twenty-six, from scientific simulators and virtual reality to crisp web interfaces, combining mathematical rigor with human clarity remains an extraordinary edge.\n\nField twenty-eight: graphics and interaction. Start with Rasterization.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "NASA Johnson Space Center VR Laboratory, Public Domain · NASA Supercomputer Simulation (Orion Escape Viz), Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · BadgersCP, CC0, via Wikimedia Commons · Morn, CC0, via Wikimedia Commons · Teewurzler, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c17.en.mp4",
    "durationEn": 68.63,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 11.47,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.69,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 40.15,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.54,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 62.51,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "mobile": {
    "src": "/videos/campos/mobile.mp4",
    "captions": "/videos/campos/mobile.vtt",
    "captionsEn": "/videos/campos/mobile.en.vtt",
    "duration": 69.66,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.38,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.36,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.15,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.82,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 63.17,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Um smartphone atual carrega no bolso mais poder de cálculo do que salas inteiras de supercomputadores do passado. Mesmo assim, programar para ele quebra premissas que funcionam tranquilamente no servidor.\n\nNo bolso do usuário, a bateria é finita, a rede cai dentro do elevador e o sistema operacional pode suspender ou encerrar seu aplicativo em segundo plano sem aviso prévio.\n\nPor isso, aplicações móveis bem feitas seguem três passos simples: respondem ao toque gravando primeiro no banco local, enfileiram operações pendentes fora de linha e sincronizam com segurança assim que o sinal retorna.\n\nConstruir software móvel de alto nível exige respeitar três pilares: o ciclo de vida rígido do sistema, sincronização offline resistente a conflitos e economia disciplinada de rádio, tela e bateria.\n\nEm dois mil e vinte e seis, processadores móveis já rodam modelos compactos de inteligência artificial dentro do próprio aparelho, combinando resposta instantânea com privacidade real.\n\nCampo vinte e nove: mobile. Comece por Por que um smartphone é diferente.",
    "transcriptEn": "A modern smartphone carries more computing power in one hand than entire rooms of past supercomputers. Even so, engineering for it breaks assumptions that hold effortlessly on servers.\n\nIn a user's pocket, battery is finite, signal vanishes inside elevators, and the operating system can freeze or kill your app in the background without warning.\n\nThat is why resilient mobile apps follow three clear moves: respond immediately by writing to local storage, queue pending actions offline, and reconcile cleanly the moment connectivity returns.\n\nShipping first-rate mobile software demands respect for three constraints: strict OS lifecycle transitions, conflict-safe offline sync, and disciplined power budgets across radio, screen, and chip.\n\nIn twenty twenty-six, mobile chips run compact artificial intelligence models directly on the handset, pairing instant responsiveness with genuine user privacy.\n\nField twenty-nine: mobile computing. Start with Why a smartphone is different.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "Wikimedia Commons (1960s Transistor Radio), CC BY-SA 4.0 · NASA Astrobee Autonomous Robotics, Public Domain · Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Skitterphoto, CC0, via Wikimedia Commons · Jan Helebrant, CC0, via Wikimedia Commons · Syced, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/mobile.en.mp4",
    "durationEn": 62.7,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 11.84,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 21.21,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 33.59,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 47.08,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 56.9,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "computacao-quantica": {
    "src": "/videos/campos/computacao-quantica.mp4",
    "captions": "/videos/campos/computacao-quantica.vtt",
    "captionsEn": "/videos/campos/computacao-quantica.en.vtt",
    "duration": 76.52,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 15.2,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 30.5,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 44.29,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.74,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 70.03,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Em mil novecentos e oitenta e dois, o físico Richard Feynman apontou um limite fundamental: computadores clássicos sofrem crescimento exponencial ao simular moléculas quânticas. A saída seria usar sistemas quânticos para computar.\n\nAo contrário do mito popular, um computador quântico não testa todas as respostas mágica e instantaneamente. Seu poder vem da interferência de amplitudes: reforçar caminhos corretos e cancelar caminhos errados antes da medição.\n\nNum circuito fundamental de dois qubits, o processo corre em três passos precisos: partimos do estado zero zero, a porta Hadamard coloca o primeiro qubit em superposição e a porta CNOT emaranha os dois num estado de Bell.\n\nEntender computação quântica com pé no chão exige três conceitos claros: amplitudes com fase, emaranhamento em circuitos reversíveis e o enorme desafio físico da correção de erros contra ruído.\n\nEm dois mil e vinte e seis, computadores quânticos ainda não substituem CPUs ou GPUs comuns, mas já exigem preparar a internet com criptografia pós quântica e abrir fronteiras em química e materiais.\n\nCampo trinta: computação quântica. Comece por Qubit e superposição.",
    "transcriptEn": "In nineteen eighty-two, physicist Richard Feynman noted a deep limit: classical computers hit exponential blowups simulating quantum molecules. The answer was building computers out of quantum systems themselves.\n\nContrary to popular myth, a quantum computer does not magically check every answer at once. Its power comes from wave interference: amplifying correct amplitudes while canceling wrong paths before measurement.\n\nIn the classic two-qubit circuit, three crisp steps tell the story: begin in state zero zero, apply a Hadamard gate to put the first qubit in superposition, and link both with a CNOT gate to form a Bell state.\n\nApproaching quantum computing with clear eyes rests on three real ideas: complex amplitudes with phase, entanglement through reversible gates, and the immense engineering challenge of error correction.\n\nIn twenty twenty-six, quantum processors do not replace everyday CPUs or GPUs, yet they already drive the transition to post-quantum cryptography and open new frontiers in chemistry and materials.\n\nField thirty: quantum computing. Start with Qubits and superposition.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "IBM Research (Quantum Computer Assembly), CC BY 3.0, via Wikimedia Commons · Wikimedia Commons (Quantum Key Distribution), CC BY 3.0 · Wikimedia Commons (1963 Tube Oscilloscope), CC BY 4.0 · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Daderot, CC0, via Wikimedia Commons · Sakurai, domínio público, via Wikimedia Commons · National Institute of Standards and Technology, domínio público, via Wikimedia Commons · JavaFXpert, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/computacao-quantica.en.mp4",
    "durationEn": 69.74,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 13.42,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 26.8,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.23,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.24,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 63.97,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c15": {
    "src": "/videos/campos/c15.mp4",
    "captions": "/videos/campos/c15.vtt",
    "captionsEn": "/videos/campos/c15.en.vtt",
    "duration": 67.42,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 12.51,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.63,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 37.44,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 50.82,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 61.88,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Você atravessou a história inteira da computação: do cartão perfurado e dos primeiros transistores até processadores, redes globais, bancos de dados, inteligência artificial e qubits.\n\nO último campo não serve para decorar mais teoria, mas para fechar o ciclo construindo: escolher um projeto integrador real, documentar decisões difíceis e colocar código testado de pé.\n\nA síntese da jornada se completa em três movimentos: unir os alicerces de hardware e algoritmos, erguer um sistema real de ponta a ponta e assumir o ofício com critério próprio diante de problemas abertos.\n\nAqui você prepara o salto definitivo para o mercado e para o código aberto: projeto final bem especificado, portfólio que prova domínio de verdade e preparo sólido para entrevistas técnicas e desenho de sistemas.\n\nFerramentas vão continuar mudando em alta velocidade em dois mil e vinte e seis e além. Quem domina o prédio inteiro da computação nunca mais fica refém da moda do momento.\n\nCampo trinta e um: fechamento. Comece por Projeto final.",
    "transcriptEn": "You have traveled across the entire history of computing: from punched cards and early transistors through processors, global networks, databases, artificial intelligence, and quantum bits.\n\nThis final field is not about memorizing more theory, but closing the loop by building: scoping a real end-to-end capstone, documenting hard trade-offs, and shipping tested software.\n\nThe journey finishes in three deliberate moves: connect your foundations in hardware and algorithms, ship a complete system end to end, and step into the craft with independent engineering judgment.\n\nHere you prepare the leap into real work and open source: a well-scoped capstone project, a portfolio proving real depth, and sharp preparation for technical and system-design interviews.\n\nTools will keep shifting fast in twenty twenty-six and beyond. Once you understand the entire building of computer science, you are never trapped by the latest trend.\n\nField thirty-one: closing and mastery. Start with Final capstone project.",
    "voiceCredit": "Microsoft Neural (Brian Multilingual)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · NASA Apollo 11 Mission Control B-roll (1969), Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Daniel L. Lu, CC BY-SA 4.0, via Wikimedia Commons · Globalroamer, CC BY-SA 3.0, via Wikimedia Commons · New Zealand Railways, 1880 (Wikimedia Commons, domínio público) · MAUOSREEGU DAVMUR (Wikimedia Commons, CC0)",
    "srcEn": "/videos/campos/c15.en.mp4",
    "durationEn": 61.96,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura histórica",
        "en": "Historical opening"
      },
      {
        "key": "promise",
        "start": 10.74,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 22.03,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 33.74,
        "pt": "Engenharia e escala",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 45.28,
        "pt": "Em 2026",
        "en": "In 2026"
      },
      {
        "key": "close",
        "start": 55.56,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  }
};
