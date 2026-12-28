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
    "duration": 44.45,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 7.54,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 14.01,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 21.51,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 36.81,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Você não precisa de mais um tutorial. Precisa de um método que faça o que você lê virar memória e prova.\n\nMétodo, inglês técnico e a IA por dentro: como estudar antes de tocar na máquina.\n\nVocê atravessa três paradas: Por que computar, Inglês técnico e Pesquisa eficaz e leitura de docs.\n\nNa era da IA, o tutor que responde tudo está no bolso; o risco é terceirizar o entendimento. Aqui você aprende a usar a IA para perguntar, testar e conferir, sem entregar a recuperação por você.\n\nCampo zero, Aprender a aprender. Comece por Por que computar. Um passo por vez.",
    "transcriptEn": "You do not need one more tutorial. You need a method that turns what you read into durable memory and proof.\n\nMethod, technical English and AI from the inside: how to study before touching the machine.\n\nYou cross three stops: Why compute, Technical English and Effective searching and reading docs.\n\nIn the AI era, a tutor that answers everything sits in your pocket; the risk is outsourcing understanding. Here you learn to use AI to question, test and verify, without handing away recall.\n\nField 0, Learning how to learn. Start with Why compute. One step at a time."
  },
  "contar-e-calcular": {
    "src": "/videos/campos/contar-e-calcular.mp4",
    "captions": "/videos/campos/contar-e-calcular.vtt",
    "captionsEn": "/videos/campos/contar-e-calcular.en.vtt",
    "duration": 45.93,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.81,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 14.88,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 24.52,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 38.69,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Antes do primeiro chip, contar um país levava quase uma década. A resposta começou com engrenagens e cartões furados.\n\nDo ábaco ao cartão perfurado: a computação antes de existir computador.\n\nVocê atravessa três paradas: O que é computação, Pascal e Leibniz e Computadores humanos.\n\nNa era da IA, modelos escrevem código e fazem contas em segundos, mas continuam presos à representação: unidade, ordem, dados. Quem entende a conta sabe quando desconfiar da resposta.\n\nCampo um, Contar e calcular. Comece por O que é computação. Um passo por vez.",
    "transcriptEn": "Before the first chip, counting a country took nearly a decade. The answer began with gears and punched cards.\n\nFrom the abacus to the punched card: computing before there was a computer.\n\nYou cross three stops: What computing is, Pascal and Leibniz and Human computers.\n\nIn the AI era, models write code and run numbers in seconds, yet remain bound to representation: units, order and data. Whoever understands the calculation knows when to doubt the answer.\n\nField 1, Counting and calculating. Start with What computing is. One step at a time."
  },
  "logica-e-informacao": {
    "src": "/videos/campos/logica-e-informacao.mp4",
    "captions": "/videos/campos/logica-e-informacao.vtt",
    "captionsEn": "/videos/campos/logica-e-informacao.en.vtt",
    "duration": 48.86,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 9.34,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 16.68,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 27.18,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 41.42,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Um furo no cartão, um bit na memória, uma letra no UTF-8: o mundo inteiro vira informação quando você escolhe uma representação.\n\nDe Boole a Shannon, do bit ao UTF-8: como o mundo vira informação e a informação vira programa.\n\nVocê atravessa três paradas: Proposições e conectivos, Bits, bytes e endianness e Pensamento computacional.\n\nNa era da IA, tudo, texto, imagem, som, vira token e vetor. Entender bits, códigos e lógica é o que permite ver o que o modelo ganha e o que ele apaga na tradução.\n\nCampo dois, Lógica e informação. Comece por Proposições e conectivos. Um passo por vez.",
    "transcriptEn": "A hole in a card, a bit in memory, a character in UTF-8: the entire world becomes information once you choose a representation.\n\nFrom Boole to Shannon, from bit to UTF-8: how the world becomes information and information becomes a program.\n\nYou cross three stops: Propositions and connectives, Bits, bytes and endianness and Computational thinking.\n\nIn the AI era, text, images and sound all become tokens and vectors. Understanding bits, encodings and logic lets you see what a model preserves and what it erases in translation.\n\nField 2, Logic and information. Start with Propositions and connectives. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da reordenação de dezembro: o primeiro bloco agora é \"Proposições e conectivos\" (transcrição e roteiro já atualizados).",
      "en": "Voiceover recorded before December reordering: the opening block is now \"Propositions and connectives\" (transcript and script already updated)."
    }
  },
  "c1": {
    "src": "/videos/campos/c1.mp4",
    "captions": "/videos/campos/c1.vtt",
    "captionsEn": "/videos/campos/c1.en.vtt",
    "duration": 40.72,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 6.74,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 12.21,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 20.38,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 33.62,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "O código não pede licença para virar matemática: ele é matemática com prazo de execução.\n\nO trilho paralelo: a matemática que o código cobra, sem virar porteira.\n\nVocê atravessa três paradas: Frações, razões e porcentagem, Indução e recursão e Cálculo e otimização.\n\nNa era da IA, modelos estimam, aproximam e alucinam números com a mesma fluência. Aqui a matemática vira o detector de erro: ordem de grandeza, prova, limite e custo.\n\nCampo três, Matemática. Comece por Frações, razões e porcentagem. Um passo por vez.",
    "transcriptEn": "Code does not ask permission to turn into mathematics: it is mathematics running on a deadline.\n\nThe parallel track: the math code charges, without becoming a gate.\n\nYou cross three stops: Fractions, ratios and percentages, Induction and recursion and Calculus and optimization.\n\nIn the AI era, models estimate, approximate and hallucinate numbers with equal fluency. Here mathematics becomes your error detector: order of magnitude, proof, limits and cost.\n\nField 3, Mathematics. Start with Fractions, ratios and percentages. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da reordenação de dezembro: o primeiro bloco agora é \"Frações, razões e porcentagem\" (transcrição e roteiro já atualizados).",
      "en": "Voiceover recorded before December reordering: the opening block is now \"Fractions, ratios and percentages\" (transcript and script already updated)."
    }
  },
  "mapa-do-predio": {
    "src": "/videos/campos/mapa-do-predio.mp4",
    "captions": "/videos/campos/mapa-do-predio.vtt",
    "captionsEn": "/videos/campos/mapa-do-predio.en.vtt",
    "duration": 46.33,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.07,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 20.21,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 25.52,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 39.29,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Toda vez que você aperta uma tecla, uma cidade inteira acorda: elétrons, portas, instruções, chamadas de sistema, pacotes, pixels.\n\nDa tecla ao pixel numa passada: dez estações, o dono de cada uma e as promissórias que as Partes 1 a 6 pagam.\n\nVocê atravessa três paradas: Da tecla ao pixel, Panorama: quando vários programas disputam a mesma máquina e Panorama: a fronteira onde a regra precisa ser aprendida.\n\nNa era da IA, o mapa fica mais importante, não menos: modelos rodam em GPU, memória, rede e cloud. Quem conhece o prédio sabe onde a IA realmente mora e onde o custo aparece.\n\nCampo quatro, O mapa. Comece por Da tecla ao pixel. Um passo por vez.",
    "transcriptEn": "Every time you press a key, an entire city wakes up: electrons, logic gates, instructions, system calls, packets and pixels.\n\nFrom keypress to pixel in one pass: ten stations, their owners and the IOUs Parts 1 to 6 pay.\n\nYou cross three stops: From keypress to pixel, Panorama: when many programs dispute the same machine and Panorama: the frontier where the rule must be learned.\n\nIn the AI era, the map matters more, not less: models run across GPUs, memory, networks and cloud clusters. Knowing the building shows where AI really lives and where cost appears.\n\nField 4, The map. Start with From keypress to pixel. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da revisão de dezembro: a lista de paradas foi detalhada na transcrição e no roteiro.",
      "en": "Voiceover recorded before December revision: the stop list has been clarified in the transcript and script."
    }
  },
  "eletricidade-ao-chip": {
    "src": "/videos/campos/eletricidade-ao-chip.mp4",
    "captions": "/videos/campos/eletricidade-ao-chip.vtt",
    "captionsEn": "/videos/campos/eletricidade-ao-chip.en.vtt",
    "duration": 45.39,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.47,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 16.21,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 23.65,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 37.69,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "O computador não é feito de ideias. É feito de silício, tensão e portas que aprendem a dizer zero e um.\n\nCircuito, relé, válvula, transistor, CMOS: o chão que não se constrói no navegador.\n\nVocê atravessa três paradas: O piso declarado, CMOS e Fotolitografia.\n\nNa era da IA, treinar e servir modelos virou uma conta de energia e silício. Entender transistor, CMOS e lei de Moore explica por que a IA escala, e por que ela tem teto físico.\n\nCampo cinco, Da eletricidade ao chip. Comece por O piso declarado. Um passo por vez.",
    "transcriptEn": "A computer is not made of ideas. It is built from silicon, voltage and switches that learn to say zero and one.\n\nCircuit, relay, tube, transistor, CMOS: the floor you do not build in a browser.\n\nYou cross three stops: The declared floor, CMOS and Photolithography.\n\nIn the AI era, training and serving models has become a bill of energy and silicon. Understanding transistors, CMOS and Moore scaling explains why AI grows and why it hits physical ceilings.\n\nField 5, From electricity to the chip. Start with The declared floor. One step at a time."
  },
  "logica-digital": {
    "src": "/videos/campos/logica-digital.mp4",
    "captions": "/videos/campos/logica-digital.vtt",
    "captionsEn": "/videos/campos/logica-digital.en.vtt",
    "duration": 45.12,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 7.87,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 13.94,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 23.51,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 35.68,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Portas que somam, flip-flops que lembram: é assim que uma máquina ganha peças e começa a pensar em binário.\n\nPortas, somadores, ULA, flip-flops, memória: a máquina ganha peças.\n\nVocê atravessa três paradas: Portas lógicas, NAND e famílias, Clock e sincronismo e Ponto flutuante IEEE 754.\n\nNa era da IA, a lógica continua embaixo: GPUs são milhões de portas fazendo somas em paralelo. Entender portas e memória evita tratar o modelo como mágica.\n\nCampo seis, Lógica digital. Comece por Portas lógicas, NAND e famílias. Um passo por vez.",
    "transcriptEn": "Gates that add, flip-flops that remember: that is how a machine gains parts and begins to compute in binary.\n\nGates, adders, ALU, flip-flops, memory: the machine gets parts.\n\nYou cross three stops: Logic gates, NAND and families, Clock and synchronism and IEEE 754 floating point.\n\nIn the AI era, digital logic still sits underneath: GPUs are millions of gates executing parallel arithmetic. Knowing gates and memory stops you from treating models as magic.\n\nField 6, Digital logic. Start with Logic gates, NAND and families. One step at a time."
  },
  "programa-armazenado": {
    "src": "/videos/campos/programa-armazenado.mp4",
    "captions": "/videos/campos/programa-armazenado.vtt",
    "captionsEn": "/videos/campos/programa-armazenado.en.vtt",
    "duration": 48.79,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 9.54,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 17.61,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 27.11,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 39.55,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Em 1949, o programa deixou de ser fios e cabos e passou a morar na memória. O computador moderno nasceu nesse gesto.\n\nvon Neumann, ENIAC → EDSAC, busca-decodifica-executa: aqui roda o primeiro programa.\n\nVocê atravessa três paradas: Arquitetura de computadores, Boot e kernel e RISC vs CISC.\n\nNa era da IA, todo modelo é um programa armazenado gigante: pesos na memória, instruções na GPU, dados no disco. A arquitetura de von Neumann ainda é o palco.\n\nCampo sete, O computador de programa armazenado. Comece por Arquitetura de computadores. Um passo por vez.",
    "transcriptEn": "In 1949, the program stopped being wires and plugs and moved into memory. The modern computer was born in that shift.\n\nvon Neumann, ENIAC → EDSAC, fetch-decode-execute: here the first program runs.\n\nYou cross three stops: Computer architecture, Boot and kernel and RISC vs CISC.\n\nIn the AI era, every model is a giant stored program: weights in memory, instructions on the GPU, data on disk. The von Neumann architecture is still the stage.\n\nField 7, The stored-program computer. Start with Computer architecture. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da reordenação de dezembro: o primeiro bloco agora é \"Arquitetura de computadores\" (transcrição e roteiro já atualizados).",
      "en": "Voiceover recorded before December reordering: the opening block is now \"Computer architecture\" (transcript and script already updated)."
    }
  },
  "assembly-montador": {
    "src": "/videos/campos/assembly-montador.mp4",
    "captions": "/videos/campos/assembly-montador.vtt",
    "captionsEn": "/videos/campos/assembly-montador.en.vtt",
    "duration": 44.19,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.0,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 16.34,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 24.98,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 37.62,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Debaixo de toda linguagem bonita existe uma CPU esperando mnemônicos, registradores e uma pilha.\n\nMnemônicos, RISC-V, pilha, chamadas e o montador que traduz: o contrato da CPU em palavras.\n\nVocê atravessa três paradas: Assembly: falar a língua da CPU, Registradores e chamadas e Projeto: um montador completo em cem linhas.\n\nNa era da IA, assistentes escrevem assembly e código de máquina, mas só quem entende chamadas, pilha e endereçamento consegue auditar o que a máquina realmente vai executar.\n\nCampo oito, Assembly e o montador. Comece por Assembly: falar a língua da CPU. Um passo por vez.",
    "transcriptEn": "Beneath every expressive language waits a CPU expecting mnemonics, registers and a call stack.\n\nMnemonics, RISC-V, stack, calls and the assembler that translates: the CPU contract in words.\n\nYou cross three stops: Assembly: speaking CPU language, Registers and calls and Project: a complete assembler in a hundred lines.\n\nIn the AI era, assistants generate assembly and machine code, yet only someone who grasps calls, stacks and addressing can audit what the processor will actually execute.\n\nField 8, Assembly and the assembler. Start with Assembly: speaking CPU language. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da revisão de dezembro: o título do bloco inicial foi completado na transcrição e no roteiro.",
      "en": "Voiceover recorded before December revision: the opening block title has been completed in the transcript and script."
    }
  },
  "primeira-geracao": {
    "src": "/videos/campos/primeira-geracao.mp4",
    "captions": "/videos/campos/primeira-geracao.vtt",
    "captionsEn": "/videos/campos/primeira-geracao.en.vtt",
    "duration": 47.06,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 9.94,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 15.74,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 24.98,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 39.22,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Em 1952, Grace Hopper propôs que o computador escrevesse o programa em vez do programador. A ideia mudou tudo.\n\nHopper, Fortran, COBOL e Lisp: por que ninguém escreve mais em Assembly.\n\nVocê atravessa três paradas: Grace Hopper e o A-0, Compilar ou interpretar e Da calculadora à máquina de pilha.\n\nNa era da IA, a pergunta de Hopper volta em escala: se a máquina escreve código, o que sobra para a pessoa é especificar, verificar e assinar. As linguagens foram a primeira camada dessa delegação.\n\nCampo nove, A primeira geração. Comece por Grace Hopper e o A-0. Um passo por vez.",
    "transcriptEn": "In 1952, Grace Hopper proposed letting the computer write the machine program instead of the programmer. That idea changed everything.\n\nHopper, Fortran, COBOL and Lisp: why nobody writes Assembly anymore.\n\nYou cross three stops: Grace Hopper and the A-0, Compiling or interpreting and From calculator to stack machine.\n\nIn the AI era, Hopper’s question returns at scale: when machines draft code, the human job is to specify, verify and sign off. High-level languages were the first layer of that delegation.\n\nField 9, The first generation. Start with Grace Hopper and the A-0. One step at a time."
  },
  "c-e-unix": {
    "src": "/videos/campos/c-e-unix.mp4",
    "captions": "/videos/campos/c-e-unix.vtt",
    "captionsEn": "/videos/campos/c-e-unix.en.vtt",
    "duration": 44.46,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.94,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 15.68,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 21.52,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 37.29,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Quase tudo que você usa roda sobre uma biblioteca escrita em C. Entender ponteiros e memória é abrir o chão do sistema.\n\nPor que o C nasceu, ponteiros, malloc, pipes: o sistema que ainda roda.\n\nVocê atravessa três paradas: Unix e o C, C: ponteiros e memória e C em 2026.\n\nNa era da IA, o C continua em toda parte: no kernel, nos interpretadores, nas bibliotecas que servem modelos. A IA gera C com facilidade, e também gera vazamentos de memória e comportamento indefinido.\n\nCampo dez, C e Unix. Comece por Unix e o C. Um passo por vez.",
    "transcriptEn": "Almost everything you run sits on top of a library written in C. Understanding pointers and memory opens the floor of the system.\n\nWhy C was born, pointers, malloc, pipes: the system still running.\n\nYou cross three stops: Unix and C, C: pointers and memory and C in 2026.\n\nIn the AI era, C stays everywhere: inside kernels, runtimes and libraries serving models. AI writes C effortlessly, and just as effortlessly introduces memory leaks and undefined behavior.\n\nField 10, C and Unix. Start with Unix and C. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da revisão de dezembro: a parada central foi detalhada como \"C: ponteiros e memória\" na transcrição e no roteiro.",
      "en": "Voiceover recorded before December revision: the middle stop has been clarified as \"C: pointers and memory\" in the transcript and script."
    }
  },
  "bancada": {
    "src": "/videos/campos/bancada.mp4",
    "captions": "/videos/campos/bancada.vtt",
    "captionsEn": "/videos/campos/bancada.en.vtt",
    "duration": 45.38,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 10.14,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 20.61,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 26.51,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 38.68,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Antes do framework, existe o terminal: PATH, editor, manual, compilador e debug. É onde o código encosta no sistema.\n\nTerminal, PATH, editor, manual, gcc, build, debug e a bancada instalada: a ferramenta real, montada e provada.\n\nVocê atravessa três paradas: Terminal e shell, gcc e Projeto: um mini-shell em C (fork, exec, pipe).\n\nNa era da IA, a bancada não desapareceu: ela virou o lugar onde se testa o que o modelo sugeriu. Quem sabe ler erro, rodar build e depurar não aceita a primeira resposta.\n\nCampo onze, A bancada. Comece por Terminal e shell. Um passo por vez.",
    "transcriptEn": "Before any framework comes the terminal: PATH, editor, manuals, compiler and debugger. That is where code touches the machine.\n\nTerminal, PATH, editor, manual, gcc, build, debug and the installed workbench: the real tool, assembled and proved.\n\nYou cross three stops: Terminal and shell, gcc and Project: a mini shell in C (fork, exec, pipe).\n\nIn the AI era, the workbench did not vanish: it became where you test what the model proposed. Whoever reads errors, runs builds and debugs never accepts the first answer blindly.\n\nField 11, The workbench. Start with Terminal and shell. One step at a time."
  },
  "controle-versao": {
    "src": "/videos/campos/controle-versao.mp4",
    "captions": "/videos/campos/controle-versao.vtt",
    "captionsEn": "/videos/campos/controle-versao.en.vtt",
    "duration": 44.25,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.87,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 16.67,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 22.77,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 37.61,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "O histórico do Git é um grafo de mudanças. Cada commit é uma fotografia que permite voltar, comparar e entender.\n\ndiff/patch → RCS → SVN → Git: o histórico como grafo, do diff ao mini-Git.\n\nVocê atravessa três paradas: diff e patch, Mini-Git e Primeiro repositório.\n\nNa era da IA, agentes editam repositórios inteiros; sem commits pequenos, diffs revisáveis e bisect, ninguém consegue dizer o que mudou. O versionamento virou a trilha de auditoria da colaboração com IA.\n\nCampo doze, Controle de versão. Comece por diff e patch. Um passo por vez.",
    "transcriptEn": "Git history is a graph of changes. Each commit is a snapshot that lets you rewind, compare and reason about how software evolved.\n\ndiff/patch → RCS → SVN → Git: history as a graph, from diff to mini-Git.\n\nYou cross three stops: diff and patch, Mini-Git and First repository.\n\nIn the AI era, agents edit whole repositories at once; without small commits, reviewable diffs and bisect, nobody can explain what changed. Version control is now the audit trail of AI collaboration.\n\nField 12, Version control. Start with diff and patch. One step at a time."
  },
  "c2": {
    "src": "/videos/campos/c2.mp4",
    "captions": "/videos/campos/c2.vtt",
    "captionsEn": "/videos/campos/c2.en.vtt",
    "duration": 47.26,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.94,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 15.54,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 24.85,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 40.02,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Quando você roda um programa em Python, não acontece mágica: um programa em C lê, compila e executa o seu texto.\n\nCPython é um programa em C: interpretador, bytecode e objetos sem mágica.\n\nVocê atravessa três paradas: Python essencial, Objetos e classes e Projeto do campo.\n\nNa era da IA, Python é a língua franca dos modelos, e o gargalo volta a ser o runtime: memória, objetos e bibliotecas em C. Entender o interpretador explica por que a IA é rápida onde é e lenta onde é.\n\nCampo treze, Do C ao Python. Comece por Python essencial. Um passo por vez.",
    "transcriptEn": "When you run a Python script, nothing magical happens: a C program reads, compiles to bytecode and executes your text.\n\nCPython is a C program: interpreter, bytecode and objects without magic.\n\nYou cross three stops: Essential Python, Objects and classes and Field project.\n\nIn the AI era, Python is the lingua franca of models, while the bottleneck moves back to the runtime: memory, objects and C extensions. Knowing the interpreter explains why AI code is fast or slow.\n\nField 13, From C to Python. Start with Essential Python. One step at a time."
  },
  "c3": {
    "src": "/videos/campos/c3.mp4",
    "captions": "/videos/campos/c3.vtt",
    "captionsEn": "/videos/campos/c3.en.vtt",
    "duration": 47.98,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 7.87,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 13.61,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 23.71,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 39.41,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Um milhão de passos ou vinte? A diferença mora na estrutura de dados e no algoritmo que você escolhe.\n\nEm C primeiro, depois em Python: hash, heap e grafo do zero.\n\nVocê atravessa três paradas: Estruturas lineares, Árvores balanceadas e Projeto: as estruturas do curso em C.\n\nNa era da IA, modelos escrevem algoritmos, mas ainda erram complexidade e escolhem a estrutura errada. A conta de tempo e memória continua sendo o teste que separa código que escala de código que só compila.\n\nCampo catorze, Algoritmos e estruturas. Comece por Estruturas lineares. Um passo por vez.",
    "transcriptEn": "A million steps or twenty? The difference lives in the data structure and algorithm you choose.\n\nIn C first, then in Python: hash table, heap and graph from scratch.\n\nYou cross three stops: Linear structures, Balanced trees and Project: the course's structures in C.\n\nIn the AI era, models write algorithms quickly yet still misjudge complexity and pick the wrong data structure. Counting time and memory remains the test between code that scales and code that merely runs.\n\nField 14, Algorithms and data structures. Start with Linear structures. One step at a time."
  },
  "c10": {
    "src": "/videos/campos/c10.mp4",
    "captions": "/videos/campos/c10.vtt",
    "captionsEn": "/videos/campos/c10.en.vtt",
    "duration": 43.11,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.6,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 14.94,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 21.64,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 36.21,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Há limites para o que qualquer máquina pode decidir. A teoria da computação é o mapa do que é possível, e do que não é.\n\nAutômatos, Turing, computabilidade, P vs NP: os limites da máquina.\n\nVocê atravessa três paradas: Linguagens regulares, NP-completude e Teoria da informação.\n\nNa era da IA, a teoria volta ao centro: modelos têm limite de contexto, problemas NP continuam caros e a pergunta “isso é computável?” vale para modelos também. Teoria é o freio contra o hype.\n\nCampo quinze, Teoria. Comece por Linguagens regulares. Um passo por vez.",
    "transcriptEn": "There are hard limits to what any machine can decide. Theory of computation is the map of what is possible and what is not.\n\nAutomata, Turing, computability, P vs NP: the limits of the machine.\n\nYou cross three stops: Regular languages, NP-completeness and Information theory.\n\nIn the AI era, theory moves back to center stage: models have context limits, NP problems stay expensive and computability still applies. Theory is the brake against hype.\n\nField 15, Theory. Start with Regular languages. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da reordenação de dezembro: este campo agora é o Campo 15 e abre por \"Linguagens regulares\" (transcrição e roteiro já atualizados).",
      "en": "Voiceover recorded before December reordering: this field is now Field 15 and opens with \"Regular languages\" (transcript and script already updated)."
    }
  },
  "c8": {
    "src": "/videos/campos/c8.mp4",
    "captions": "/videos/campos/c8.vtt",
    "captionsEn": "/videos/campos/c8.en.vtt",
    "duration": 47.91,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 9.4,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 15.6,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 23.17,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 39.54,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Toda linguagem é uma promessa: escreva isto, e o compilador transforma em algo que a máquina entende. O resto é implementação.\n\nParsing, tipos, paradigmas e VM: um compilador de verdade, pequeno.\n\nVocê atravessa três paradas: Sintaxe e gramáticas, Paradigmas de programação e Projeto: um interpretador próprio (lexer, parser e avaliador).\n\nNa era da IA, modelos geram código em dezenas de linguagens, mas errar tipo, escopo e semântica continua fácil. Entender gramática, AST e máquina virtual é o que permite revisar o que a IA escreveu.\n\nCampo dezesseis, Linguagens e compiladores. Comece por Sintaxe e gramáticas. Um passo por vez.",
    "transcriptEn": "Every programming language is a promise: write this, and the compiler turns it into machine action. Everything else is implementation.\n\nParsing, types, paradigms and VM: a real compiler, small.\n\nYou cross three stops: Syntax and grammars, Programming paradigms and Project: your own interpreter (lexer, parser and evaluator).\n\nIn the AI era, models generate code in dozens of languages, yet slipping on types, scope and semantics stays easy. Understanding grammars, ASTs and virtual machines lets you review AI output with rigor.\n\nField 16, Languages and compilers. Start with Syntax and grammars. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da reordenação de dezembro: este campo agora é o Campo 16 (transcrição e roteiro já atualizados).",
      "en": "Voiceover recorded before December reordering: this field is now Field 16 (transcript and script already updated)."
    }
  },
  "c5": {
    "src": "/videos/campos/c5.mp4",
    "captions": "/videos/campos/c5.vtt",
    "captionsEn": "/videos/campos/c5.en.vtt",
    "duration": 48.79,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 9.61,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 16.48,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 24.65,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 41.69,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Vários programas, uma CPU, memória limitada: o sistema operacional é quem arbitra a briga e mantém a máquina inteira de pé.\n\nLote, tempo compartilhado, Unix, Linux: processo, memória, arquivo.\n\nVocê atravessa três paradas: Processos, Alocadores e Linux na mão.\n\nNa era da IA, o modelo é mais um processo disputando CPU, GPU e memória. Entender processos, escalonamento e virtualização é entender por que uma inferência trava, por que o container estoura e por que o custo sobe.\n\nCampo dezessete, Sistemas operacionais. Comece por Processos. Um passo por vez.",
    "transcriptEn": "Many programs, one CPU, finite memory: the operating system arbitrates the fight and keeps the whole machine standing.\n\nBatch, time-sharing, Unix, Linux: process, memory, file.\n\nYou cross three stops: Processes, Allocators and Linux hands-on.\n\nIn the AI era, a model is another process competing for CPU, GPU and memory. Understanding processes, scheduling and virtualization explains why inference stalls, containers OOM and bills climb.\n\nField 17, Operating systems. Start with Processes. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da reordenação de dezembro: este campo agora é o Campo 17 (transcrição e roteiro já atualizados).",
      "en": "Voiceover recorded before December reordering: this field is now Field 17 (transcript and script already updated)."
    }
  },
  "c6": {
    "src": "/videos/campos/c6.mp4",
    "captions": "/videos/campos/c6.vtt",
    "captionsEn": "/videos/campos/c6.en.vtt",
    "duration": 53.05,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 10.4,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 19.47,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 29.91,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 45.61,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Do telégrafo à ARPANET: cada camada resolve um problema e usa a de baixo. O pacote só chega porque alguém fez o acordo.\n\nTelégrafo, ARPANET, TCP/IP, DNS, HTTP, TLS: o caminho do pacote.\n\nVocê atravessa três paradas: Modelos OSI e TCP/IP, DNS e Diagnóstico de rede.\n\nNa era da IA, treinar e servir modelos é tráfego pesado entre GPUs, data centers e usuários. Entender TCP, DNS, TLS e CDN é entender latência, custo e segurança da IA.\n\nCampo dezoito, Redes. Comece por Modelos OSI e TCP/IP. Um passo por vez.",
    "transcriptEn": "From the telegraph to ARPANET, every network layer solves one problem and relies on the one below. A packet arrives only because both sides keep the agreement.\n\nTelegraph, ARPANET, TCP/IP, DNS, HTTP, TLS: the packet’s path.\n\nYou cross three stops: OSI and TCP/IP models, DNS and Network diagnostics.\n\nIn the AI era, training and serving models moves massive traffic across GPUs, data centers and users. Understanding TCP, DNS, TLS and CDNs explains latency, cost and security.\n\nField 18, Networks. Start with OSI and TCP/IP models. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da reordenação de dezembro: este campo agora é o Campo 18 e abre por \"Modelos OSI e TCP/IP\" (transcrição e roteiro já atualizados).",
      "en": "Voiceover recorded before December reordering: this field is now Field 18 and opens with \"OSI and TCP/IP models\" (transcript and script already updated)."
    }
  },
  "c7": {
    "src": "/videos/campos/c7.mp4",
    "captions": "/videos/campos/c7.vtt",
    "captionsEn": "/videos/campos/c7.en.vtt",
    "duration": 48.85,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 9.74,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 17.21,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 25.98,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 41.75,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Antes do SQL, cada programa precisava saber em que byte o dado morava. O modelo relacional separou a pergunta do armazenamento.\n\nArquivo, Codd 1970, SQL, NoSQL: log, B-tree e transação.\n\nVocê atravessa três paradas: Do arquivo ao registro, Transações e ACID e Projeto: modelar.\n\nNa era da IA, bancos vetoriais e recuperação aumentada prometem memória para modelos, mas continuam dependendo de índice, transação e modelagem. Saber consultar dados e entender índices em árvore evita achar que vetor é mágica.\n\nCampo dezenove, Bancos de dados. Comece por Do arquivo ao registro. Um passo por vez.",
    "transcriptEn": "Before SQL, every program had to know which byte held each record. The relational model separated the question from storage.\n\nFile, Codd 1970, SQL, NoSQL: log, B-tree and transaction.\n\nYou cross three stops: From file to record, Transactions and ACID and Project: model.\n\nIn the AI era, vector databases and retrieval promise memory for models, yet still rely on indexes, transactions and data modeling. Knowing queries and B-trees stops you from mistaking vectors for magic.\n\nField 19, Databases. Start with From file to record. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da reordenação de dezembro: este campo agora é o Campo 19 e abre por \"Do arquivo ao registro\" (transcrição e roteiro já atualizados).",
      "en": "Voiceover recorded before December reordering: this field is now Field 19 and opens with \"From file to record\" (transcript and script already updated)."
    }
  },
  "c12": {
    "src": "/videos/campos/c12.mp4",
    "captions": "/videos/campos/c12.vtt",
    "captionsEn": "/videos/campos/c12.en.vtt",
    "duration": 47.05,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.87,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 15.07,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 23.51,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 39.08,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Esconder uma mensagem é fácil. Difícil é provar que ela é de quem diz ser, e fazer isso enquanto o adversário ouve tudo.\n\nCésar, Enigma, RSA, TLS: o que se esconde e o que se prova.\n\nVocê atravessa três paradas: De César a Enigma, OWASP Top 10 e Privacidade e LGPD na prática.\n\nNa era da IA, golpes digitais, engenharia social e código vulnerável ficaram mais baratos de produzir. Criptografia, modelagem de ameaças e verificação continuam sendo o que separa confiança de esperança.\n\nCampo vinte, Segurança e criptografia. Comece por De César a Enigma. Um passo por vez.",
    "transcriptEn": "Hiding a message is easy. Proving who sent it while an adversary listens to every byte is the real challenge.\n\nCaesar, Enigma, RSA, TLS: what is hidden and what is proven.\n\nYou cross three stops: From Caesar to Enigma, OWASP Top 10 and Privacy and LGPD in practice.\n\nIn the AI era, scams, social engineering and vulnerable code have grown cheaper to produce. Cryptography, threat modeling and verification still separate real trust from wishful thinking.\n\nField 20, Security and cryptography. Start with From Caesar to Enigma. One step at a time."
  },
  "c9": {
    "src": "/videos/campos/c9.mp4",
    "captions": "/videos/campos/c9.vtt",
    "captionsEn": "/videos/campos/c9.en.vtt",
    "duration": 49.72,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 9.94,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 18.21,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 25.98,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 41.88,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Em 1968, cinquenta pessoas se reuniram porque os sistemas prometidos não chegavam. O problema não era só técnico: era gente.\n\nCrise de 1968, cascata, ágil, DevOps: software com gente e com agente.\n\nVocê atravessa três paradas: A crise do software de 1968, Revisão de código com IA e Desenvolver com agentes.\n\nNa era da IA, programas escrevem código à velocidade da luz, mas o gargalo virou revisar, testar e manter. A engenharia de software é a disciplina que impede a IA de criar dívida técnica mais rápido do que a gente paga.\n\nCampo vinte e um, Engenharia de software. Comece por A crise do software de 1968. Um passo por vez.",
    "transcriptEn": "In 1968, fifty engineers met because promised software kept arriving late and broken. The root problem was not only technical: it was people.\n\n1968 crisis, waterfall, agile, DevOps: software with people and with agents.\n\nYou cross three stops: The 1968 software crisis, AI-assisted code review and Developing with agents.\n\nIn the AI era, tools write code at light speed, shifting the bottleneck to reviewing, testing and maintaining it. Software engineering keeps AI from creating technical debt faster than teams can pay it.\n\nField 21, Software engineering. Start with The 1968 software crisis. One step at a time.",
    "needsAudioSync": true,
    "audioSyncNote": {
      "pt": "Áudio gravado antes da reordenação de dezembro: o primeiro bloco agora é \"A crise do software de 1968\" (transcrição e roteiro já atualizados).",
      "en": "Voiceover recorded before December reordering: the opening block is now \"The 1968 software crisis\" (transcript and script already updated)."
    }
  },
  "c14": {
    "src": "/videos/campos/c14.mp4",
    "captions": "/videos/campos/c14.vtt",
    "captionsEn": "/videos/campos/c14.en.vtt",
    "duration": 49.78,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.07,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 16.88,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 25.78,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 40.88,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "A web não nasceu de um programa maior: nasceu de um acordo sobre três formatos pequenos que qualquer um podia implementar.\n\nHipertexto, Berners-Lee 1989, JS, AJAX, SPA, SSR: a camada que todo mundo vê.\n\nVocê atravessa três paradas: Berners-Lee 1989, API REST e Desempenho web.\n\nNa era da IA, a web virou interface de modelos e agentes, com renderização no servidor, streaming e APIs. Entender HTML, JavaScript e HTTP é o que separa quem constrói de quem só cola um prompt.\n\nCampo vinte e dois, Web. Comece por Berners-Lee 1989. Um passo por vez.",
    "transcriptEn": "The web was not born from a giant program: it emerged from agreement on three small formats anyone could implement.\n\nHypertext, Berners-Lee 1989, JS, AJAX, SPA, SSR: the layer everyone sees.\n\nYou cross three stops: Berners-Lee 1989, REST API and Web performance.\n\nIn the AI era, the web has become the interface for models and agents, with server rendering, streaming and APIs. Understanding HTML, JavaScript and HTTP separates builders from prompt copiers.\n\nField 22, Web. Start with Berners-Lee 1989. One step at a time."
  },
  "c11": {
    "src": "/videos/campos/c11.mp4",
    "captions": "/videos/campos/c11.vtt",
    "captionsEn": "/videos/campos/c11.en.vtt",
    "duration": 44.06,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 9.47,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 14.61,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 21.85,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 36.22,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Quando a rede mente, o relógio não concorda e uma máquina cai sem avisar, o problema deixa de ser otimizar e vira sobreviver.\n\nRelógios, replicação, consenso: quando a rede mente.\n\nVocê atravessa três paradas: Sistemas distribuídos, Transações distribuídas e Capstone distribuído.\n\nNa era da IA, treinar e servir modelos distribuídos exige consenso, replicação e tolerância a falhas. Um cluster que perde sincronia não falha bonito: ele treina errado ou serve lento.\n\nCampo vinte e três, Distribuídos. Comece por Sistemas distribuídos. Um passo por vez.",
    "transcriptEn": "When the network lies, clocks disagree and a machine dies without warning, the job stops being optimization and becomes survival.\n\nClocks, replication, consensus: when the network lies.\n\nYou cross three stops: Distributed systems, Distributed transactions and Distributed capstone.\n\nIn the AI era, distributed training and serving demand consensus, replication and fault tolerance. A cluster that loses coordination does not fail gracefully: it trains wrong or serves slowly.\n\nField 23, Distributed systems. Start with Distributed systems. One step at a time."
  },
  "c16": {
    "src": "/videos/campos/c16.mp4",
    "captions": "/videos/campos/c16.vtt",
    "captionsEn": "/videos/campos/c16.en.vtt",
    "duration": 53.85,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 10.94,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 18.74,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 27.71,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 44.61,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Antes de existir nuvem, existia uma fila para usar o computador. A virtualização transformou uma máquina em muitas, e depois alugou as muitas.\n\nCP-40, chroot, cgroups, Docker, K8s: o container com unshare na mão.\n\nVocê atravessa três paradas: CP-40 1967, Kubernetes por dentro e Capstone.\n\nNa era da inteligência artificial, quase todo treinamento e inferência roda em nuvem, contêineres e placas de vídeo alugadas. Entender isolamento de processos, limites de recursos e custo é entender por que a conta da IA chega tão rápido.\n\nCampo vinte e quatro, Virtualização e cloud. Comece por CP-40 1967. Um passo por vez.",
    "transcriptEn": "Before the cloud existed, people stood in line for one computer. Virtualization turned one machine into many, and the cloud rented those many.\n\nCP-40, chroot, cgroups, Docker, K8s: the container built with unshare.\n\nYou cross three stops: CP-40 1967, Kubernetes inside out and Capstone.\n\nIn the AI era, almost all training and inference runs on cloud clusters, containers and rented GPUs. Understanding isolation, resource limits and FinOps explains why cloud bills spike so fast.\n\nField 24, Virtualization and cloud. Start with CP-40 1967. One step at a time."
  },
  "embarcados-iot": {
    "src": "/videos/campos/embarcados-iot.mp4",
    "captions": "/videos/campos/embarcados-iot.vtt",
    "captionsEn": "/videos/campos/embarcados-iot.en.vtt",
    "duration": 46.86,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.34,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 14.48,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 22.58,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 37.42,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "O computador que mora na sua geladeira, no carro e no marca-passo não é um PC pequeno: é outro contrato com o tempo.\n\nMicrocontrolador, tempo real, GPIO: código que encontra o mundo físico.\n\nVocê atravessa três paradas: Microcontrolador, Protocolos IoT e Projeto embarcado.\n\nNa era da IA, modelos cada vez mais vão para a borda: sensores, câmeras e microcontroladores. Entender pinos de entrada e saída, tempo real e energia é o que faz a IA caber no mundo físico.\n\nCampo vinte e cinco, Embarcados e IoT. Comece por Microcontrolador. Um passo por vez.",
    "transcriptEn": "The computer inside a refrigerator, a car or a pacemaker is not a tiny PC: it operates under a strict contract with physical time.\n\nMicrocontroller, real time, GPIO: code that meets the physical world.\n\nYou cross three stops: Microcontroller, IoT protocols and Embedded project.\n\nIn the AI era, models increasingly move to the edge: sensors, cameras and microcontrollers. Understanding I/O pins, real-time deadlines and power budgets is what fits AI into the physical world.\n\nField 25, Embedded and IoT. Start with Microcontroller. One step at a time."
  },
  "c13": {
    "src": "/videos/campos/c13.mp4",
    "captions": "/videos/campos/c13.vtt",
    "captionsEn": "/videos/campos/c13.en.vtt",
    "duration": 53.06,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.74,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 16.01,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 25.98,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 42.62,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Um modelo de linguagem não consulta um banco de fatos: ele prevê o próximo pedaço de texto. Entender isso muda tudo.\n\nPerceptron, invernos, backprop, transformer, agentes: a rede do zero ao mini-GPT.\n\nVocê atravessa três paradas: IA e aprendizado de máquina, Texto em vetores e Projeto: um mini-GPT que paga a promissória da Parte 0.\n\nEstamos em 2026: agentes, modelos multimodais e recuperação avançam depressa. Este campo constrói a rede do zero até o mini-GPT para você saber onde a IA acerta, onde inventa e onde é só estatística.\n\nCampo vinte e seis, IA. Comece por IA e aprendizado de máquina. Um passo por vez.",
    "transcriptEn": "A language model does not look up a database of facts: it predicts the next token from learned statistics. Seeing that changes everything.\n\nPerceptron, winters, backprop, transformer, agents: the net from scratch to mini-GPT.\n\nYou cross three stops: AI and machine learning, Text into vectors and Project: a mini-GPT that pays the Part 0 note.\n\nIn 2026, agents, multimodal models and retrieval move fast. This field builds neural networks from scratch up to a mini-GPT so you know where AI succeeds, where it fabricates and where it is pure statistics.\n\nField 26, AI. Start with AI and machine learning. One step at a time."
  },
  "c18": {
    "src": "/videos/campos/c18.mp4",
    "captions": "/videos/campos/c18.vtt",
    "captionsEn": "/videos/campos/c18.en.vtt",
    "duration": 43.66,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.34,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 14.48,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 21.72,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 34.89,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "A CPU é boa em terminar uma coisa rápido; a GPU é boa em fazer a mesma coisa em milhares de threads ao mesmo tempo.\n\nSIMT, memória, kernels: por que a GPU é rápida e onde ela trava.\n\nVocê atravessa três paradas: Arquitetura de GPU, Profiling GPU e WebGPU.\n\nNa era da IA, a GPU virou o motor do treinamento e da inferência. Entender warps, coalescência e memória é entender por que a IA é possível, e por que ela custa tanto.\n\nCampo vinte e sete, GPU e paralelismo. Comece por Arquitetura de GPU. Um passo por vez.",
    "transcriptEn": "A CPU excels at finishing one task fast; a GPU excels at executing the same operation across thousands of threads in parallel.\n\nSIMT, memory, kernels: why the GPU is fast and where it stalls.\n\nYou cross three stops: GPU architecture, GPU profiling and WebGPU.\n\nIn the AI era, GPUs became the engine of training and inference. Understanding warps, memory coalescing and bandwidth explains why modern AI is possible and why it costs so much.\n\nField 27, GPU and parallelism. Start with GPU architecture. One step at a time."
  },
  "c17": {
    "src": "/videos/campos/c17.mp4",
    "captions": "/videos/campos/c17.vtt",
    "captionsEn": "/videos/campos/c17.en.vtt",
    "duration": 45.45,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.0,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 14.87,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 21.71,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 38.15,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Toda tela é uma grade de pixels. Todo modelo 3D é uma sequência de transformações até caber nessa grade.\n\nRasterização, pipeline, luz, ray tracing: o pixel final e quem o usa.\n\nVocê atravessa três paradas: Rasterização, Animação e interpolação e VR e AR.\n\nNa era da IA, gerar imagem e vídeo virou modelagem de ruído e atenção, mas o pixel final ainda passa por rasterização, pipeline e GPU. Entender o caminho explica o que a IA gera e o que ela ainda não controla.\n\nCampo vinte e oito, Gráficos e interação. Comece por Rasterização. Um passo por vez.",
    "transcriptEn": "Every screen is a grid of pixels. Every 3D model is a pipeline of mathematical transformations until it fits that grid.\n\nRasterization, pipeline, light, ray tracing: the final pixel and who uses it.\n\nYou cross three stops: Rasterization, Animation and interpolation and VR and AR.\n\nIn the AI era, generating images and video relies on noise and attention models, yet the final pixel still crosses rasterization, shaders and the GPU. Understanding graphics explains what AI creates and what it still cannot control.\n\nField 28, Graphics and interaction. Start with Rasterization. One step at a time."
  },
  "mobile": {
    "src": "/videos/campos/mobile.mp4",
    "captions": "/videos/campos/mobile.vtt",
    "captionsEn": "/videos/campos/mobile.en.vtt",
    "duration": 46.19,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 9.74,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 15.68,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 24.05,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 39.89,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Um smartphone não é um PC encolhido: ele vive de bateria, esquenta na mão e pode ser morto pelo sistema a qualquer momento.\n\nAndroid e iOS por dentro, offline, ciclo de vida: software na mão.\n\nVocê atravessa três paradas: Mobile, Offline e sincronização e Projeto mobile.\n\nNa era da IA, modelos vão para o celular: assistentes, câmeras e resposta offline. Entender ciclo de vida, energia e sincronização é o que separa um app que funciona de um que drena a bateria.\n\nCampo vinte e nove, Mobile. Comece por Mobile. Um passo por vez.",
    "transcriptEn": "A smartphone is not a shrunk PC: it runs on battery, warms up in your hand and can be killed by the OS at any second.\n\nAndroid and iOS inside, offline, lifecycle: software in the hand.\n\nYou cross three stops: Mobile, Offline and sync and Mobile project.\n\nIn the AI era, assistants, vision pipelines and offline models run right on phones. Understanding mobile lifecycles, battery limits and sync separates reliable apps from battery drains.\n\nField 29, Mobile. Start with Mobile. One step at a time."
  },
  "computacao-quantica": {
    "src": "/videos/campos/computacao-quantica.mp4",
    "captions": "/videos/campos/computacao-quantica.vtt",
    "captionsEn": "/videos/campos/computacao-quantica.en.vtt",
    "duration": 44.44,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.6,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 14.8,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 22.7,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 36.74,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Um bit é zero ou um. Um qubit é uma combinação de amplitudes, e isso muda o que se pode calcular, não o que se pode prometer.\n\nQubit, portas, emaranhamento, ruído: o que muda e o que não muda.\n\nVocê atravessa três paradas: Qubit e superposição, Algoritmos quânticos e Computação quântica em 2026.\n\nNa era da IA, quântica ainda é promessa e experimento, mas já inspira algoritmos e ameaça a criptografia de hoje. Entender qubits, portas e ruído evita tanto o hype quanto o descaso.\n\nCampo trinta, Computação quântica. Comece por Qubit e superposição. Um passo por vez.",
    "transcriptEn": "A classical bit is zero or one. A qubit carries a combination of amplitudes, changing what can be computed without changing physical reality.\n\nQubit, gates, entanglement, noise: what changes and what does not.\n\nYou cross three stops: Qubit and superposition, Quantum algorithms and Quantum computing in 2026.\n\nIn the AI era, quantum computing remains experimental, yet it already inspires new algorithms and challenges today’s encryption. Knowing qubits, gates and noise guards against both hype and dismissal.\n\nField 30, Quantum computing. Start with Qubit and superposition. One step at a time."
  },
  "c15": {
    "src": "/videos/campos/c15.mp4",
    "captions": "/videos/campos/c15.vtt",
    "captionsEn": "/videos/campos/c15.en.vtt",
    "duration": 44.33,
    "chapters": [
      {
        "key": "hook",
        "start": 0.0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 8.94,
        "pt": "A promessa",
        "en": "The promise"
      },
      {
        "key": "map",
        "start": 15.28,
        "pt": "Três paradas",
        "en": "Three stops"
      },
      {
        "key": "ai",
        "start": 22.52,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 37.09,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "O atlas termina com uma prova: um projeto pequeno no ar, um portfólio honesto e a capacidade de explicar o que você construiu.\n\nProjeto final, portfólio, entrevistas, ética: a jornada virando prova.\n\nVocê atravessa três paradas: Projeto final, System design na entrevista e Futuro sem hype.\n\nNa era da IA, saber usar ferramentas é o começo; o que diferencia é escopo, comunicação, ética e a capacidade de defender decisões. O fechamento transforma estudo em evidência.\n\nCampo trinta e um, Fechamento. Comece por Projeto final. Um passo por vez.",
    "transcriptEn": "The atlas ends with proof: a focused project shipped live, an honest portfolio and the ability to explain every decision you built.\n\nFinal project, portfolio, interviews, ethics: the journey becoming proof.\n\nYou cross three stops: Final project, System design interviews and Hype-free future.\n\nIn the AI era, knowing tools is only the starting line; what sets engineers apart is scope, clear writing, ethics and defending trade-offs. Closing turns study into visible evidence.\n\nField 31, Closing. Start with Final project. One step at a time."
  }
};
