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
    "duration": 72.67,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.8,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.34,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 36.28,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.72,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 61.28,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Grifar um parágrafo inteiro em amarelo dá uma sensação gostosa de progresso, mas engana o cérebro. Reconhecer frases na página aberta não significa reconstruir a ideia sozinho.\n\nFechar o livro e forçar a lembrança incomoda, e justamente aí nasce o aprendizado. Errar sem disfarce revela qual elo do raciocínio ainda está solto na mente.\n\nDepois de uma leitura única, a curva de retenção despenca em poucos dias. Cada revisão ativa no momento certo puxa a linha para cima e achata a próxima queda.\n\nAntes do código vêm o inglês técnico, a busca cirúrgica em manuais e um acordo firme com ferramentas automáticas: exigir verificação, testar hipóteses e recusar respostas decoradas.\n\nEngenheiros maduros não decoram receitas. Eles montam modelos mentais sólidos, registram dúvidas em fichas claras e conferem a fonte primária sempre que um sistema estranho falha.\n\nAprender a aprender prepara o terreno antes do primeiro circuito ou comando. A caminhada inteira começa em Por que computar, entendendo a necessidade que criou nossa área.",
    "transcriptEn": "Neon ink across every paragraph feels productive, yet your brain barely stores a thing. Recognizing words on an open page is nothing like rebuilding the idea from scratch.\n\nShutting the notebook and pulling an answer out of thin air feels awkward, and that exact friction does the lasting work. Honest mistakes expose every missing link.\n\nAfter one passive reading, retention falls off a cliff within days. Each timed retrieval lifts the line back up and flattens the slope until the concept holds.\n\nTechnical English, sharp searches inside official manuals, and strict verification habits turn study into investigation. Never mistake confident prose from any tool for tested proof.\n\nStrong engineers rarely copy ready answers. They keep crisp notes on cards, read primary manuals directly, and test every assumption before trusting a system in front of them.\n\nLearning to learn sets the study discipline that carries you through circuits, kernels, and networks alike. Open the journey with Why compute, discovering why this craft began.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Library Organization (Coronet Instructional Films, 1951). Prelinger Archives, Internet Archive. Public domain. · How to Study (Coronet Instructional Films, 1946). Prelinger Archives, Internet Archive. Public domain. · Why Study Science? (Centron Productions, 1955). Prelinger Archives, Internet Archive. Public domain (Creative Commons Public Domain Mark). · Carol M. Highsmith / Library of Congress (PD) · Michiel Streijger / Zettelkästen (CC BY 4.0) · Frances Benjamin Johnston 1899 / Library of Congress (PD)",
    "srcEn": "/videos/campos/aprender-a-aprender.en.mp4",
    "durationEn": 70.37,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.9,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.2,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.3,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.41,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 60.03,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "contar-e-calcular": {
    "src": "/videos/campos/contar-e-calcular.mp4",
    "captions": "/videos/campos/contar-e-calcular.vtt",
    "captionsEn": "/videos/campos/contar-e-calcular.en.vtt",
    "duration": 77.62,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 15.34,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.32,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.6,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.5,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 66.43,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Dente de latão toca dente de latão, completa uma volta inteira e empurra a roda vizinha um único passo. Esse estalo discreto materializou o vai um antes da eletricidade.\n\nPascal e Leibniz colocaram a soma no metal. Mas o salto decisivo nasceu em seda: cartões perfurados de Jacquard trocaram o desenho inteiro sem reconstruir o tear.\n\nCada roda posicional carrega dez símbolos e um único ressalto. Quando a unidade passa do nove, o dente acopla a dezena e propaga o transporte em cadeia.\n\nRegras antigas como o laço de Euclides e os livros de al-Khwarizmi inspiraram os planos de Babbage, as notas de Lovelace e a indústria censitária de Hollerith.\n\nAritmética exata ainda decide missões críticas todos os dias. Em órbitas aeroespaciais e livros financeiros, um arredondamento silencioso acumulado em milhares de passos pode desviar foguetes ou quebrar balanços.\n\nContar e calcular mostra que a computação existiu em madeira, papel e bronze muito antes do silício. Tudo se abre em O que é computação.",
    "transcriptEn": "Brass tooth catches brass tooth, completes a full circle, and nudges the next wheel by one notch. That quiet click turned the arithmetic carry into solid metal.\n\nPascal and Leibniz put addition inside gears, yet silk looms sparked the deeper leap. Jacquard cards swapped an entire woven pattern without rebuilding a single wooden beam.\n\nEach positional wheel holds ten digits and one raised cam. When units roll past nine, that cam trips the tens dial and cascades the carry across every column.\n\nRules from Euclid and al-Khwarizmi led straight to Babbage's blueprints, Lovelace's notes, rooms of human computers, and Hollerith's card tabulators tallying an entire nation at industrial speed.\n\nNumerical precision still anchors high stakes engineering. In orbital telemetry and financial ledgers, one tiny rounding error repeated over millions of updates bends trajectories and breaks accounts.\n\nCounting and calculating proves computing lived in wood, punched card stock, and spinning brass long before silicon existed. Begin the entire sequence with What is computing.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Babbage Engine Demonstration pt. 1.webm — Seth Ladd (CC BY 3.0), via Wikimedia Commons · Difference Engine.webm — Wolff Dobson (CC BY 3.0), via Wikimedia Commons · Uitwerken van de volkstelling-516144.ogv — Polygoon-Profilti (producent) / Nederlands Instituut voor Beeld en Geluid (beheerder) (CC BY-SA 3.0 nl), via Wikimedia Commons · Babbage Engine Demonstration pt. 2.webm — Seth Ladd (CC BY 3.0), via Wikimedia Commons · NASA (FD 17 RTC-1), Public Domain · User:geni, CC BY-SA 4.0, via Wikimedia Commons · Deinodactyla / Wikimedia Commons, CC0 · J. A. V. Turck / Wikimedia Commons, domínio público · Slashme (Wikimedia Commons, CC0)",
    "srcEn": "/videos/campos/contar-e-calcular.en.mp4",
    "durationEn": 80.39,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.6,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.87,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 40.09,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 53.87,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 67.57,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "logica-e-informacao": {
    "src": "/videos/campos/logica-e-informacao.mp4",
    "captions": "/videos/campos/logica-e-informacao.vtt",
    "captionsEn": "/videos/campos/logica-e-informacao.en.vtt",
    "duration": 76.39,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.75,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.09,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.13,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.73,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 64.61,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Tire a cor, o sotaque, o timbre e a textura até sobrar só sim ou não. Toda fotografia, canção ou palavra cruza essa porta estreita antes de virar dado.\n\nBoole transformou argumentos em equações. Décadas depois, Shannon percebeu que relés elétricos executam exatamente essas fórmulas, soldando raciocínio e corrente elétrica no mesmo alfabeto binário.\n\nO funil negocia cada detalhe: mede o sinal em instantes discretos, traduz caracteres em bytes UTF oito, enxuga repetições com Huffman e acrescenta paridade contra ruído.\n\nAmostrar decide o que descartar de propósito. A entropia mede quanta surpresa real existe em cada símbolo, e a ordem dos bytes garante leitura igual em qualquer máquina.\n\nUm filme em quatro K cruza oceanos por fibra porque UTF oito, compressão moderna e códigos corretores de erro capturam bits invertidos muito antes de a imagem piscar.\n\nLógica e informação entrega a língua comum que todo hardware e software falam por baixo dos panos. O ponto de partida exato é Proposições e conectivos.",
    "transcriptEn": "Strip away color, accent, pitch, and texture until only yes or no survives. Every photograph, song, and sentence must cross that narrow doorway to become data.\n\nBoole turned careful reasoning into algebra. Shannon realized switching relays obey those exact rules, fusing logic and electric current inside one clean binary alphabet.\n\nAn encoding funnel negotiates each layer: measure the wave at discrete ticks, map text into UTF eight bytes, shrink repetition with Huffman codes, and wrap parity around noise.\n\nSampling chooses what vanishes on purpose, quantization rounds each measurement to fixed steps, entropy prices surprise, and agreed byte order lets distant machines decode messages without guessing.\n\nLive 4K video crosses oceans along glass fibers because UTF eight, tight compression, and error correction catch flipped bits long before a frame glitches on your screen.\n\nLogic and information hands you the exact binary alphabet every hardware and software layer relies on. Step into the first lesson with Propositions and connectives.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Wikimedia Commons (1963 Tube Oscilloscope), CC BY 4.0 · Charles & Ray Eames — A Communications Primer (1953), Internet Archive Public Domain · Fiber optic cables — How they work.webm — engineerguy (Bill Hammack, Nick Ziech &amp; Patrick Ryan) (CC BY-SA 3.0), via Wikimedia Commons · Erik Pitti, CC BY 2.0, via Wikimedia Commons · Nicole, Pierre; Arnauld, Antoine / Wikimedia Commons, domínio público · George Boole (Wikimedia Commons, domínio público) · HouboHe / CC BY-SA 4.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/logica-e-informacao.en.mp4",
    "durationEn": 72.6,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.95,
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
        "start": 37.82,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.79,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 62.45,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c1": {
    "src": "/videos/campos/c1.mp4",
    "captions": "/videos/campos/c1.vtt",
    "captionsEn": "/videos/campos/c1.en.vtt",
    "duration": 70.02,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.15,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.59,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 37.06,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 47.06,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 58.75,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Cansou de decorar fórmulas cuja utilidade só aparece no fim da prova? Vire a pergunta: descubra qual gargalo, aposta errada ou falha cara cada equação impede.\n\nA máquina já multiplica milhões de valores sozinha em segundos. O que ela não faz por você é provar correção, encontrar um contraexemplo ou medir incerteza antes do desastre.\n\nCada ramo encaixa em um bloco real: aritmética modular fecha cofres digitais, grafos calculam rotas, Big O estima lentidão, probabilidade mede riscos e matrizes giram mundos tridimensionais.\n\nEste campo nunca vira porteira. Ele corre em paralelo desde o primeiro dia para você puxar indução, logaritmos ou recorrências exatamente quando o algoritmo cobrar.\n\nAssinaturas digitais dependem de restos de primos, motores de busca pontuam páginas como grafos conectados e matrizes recalculam cada quadro suave da tela dezenas de vezes por segundo.\n\nMatemática acompanha sua jornada inteira sem travar nenhum passo adiante. Comece pelo chão seguro de Frações, razões e porcentagem e volte sempre que precisar.",
    "transcriptEn": "Tired of memorizing formulas whose point only shows up on exam day? Flip the question around and ask which bug, delay, or bad bet each equation prevents.\n\nHardware already crunches millions of numbers faster than any hand ever could. What machines cannot do alone is construct a rigorous proof, spot a counterexample, or price uncertainty.\n\nEvery branch wires directly into computing: modular clocks guard encryption, graphs trace routes, Big O predicts slowdowns, probability weighs risk, and matrices spin virtual worlds.\n\nNothing here blocks your climb. This lane stays open in parallel so you grab induction, logarithms, or recurrences the exact moment real code asks for them.\n\nPublic key locks rely on prime remainders, search engines rank pages through graph structure, and matrix algebra refreshes smooth frames sixty times every second across displays.\n\nMathematics walks beside the entire atlas instead of locking the door. Start calmly with Fractions, ratios and percentages and return whenever a new problem asks.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Pendulum wave.webm — Animations for Physics and Astronomy (CC BY 3.0), via Wikimedia Commons · Simulation of Two-Gyro Gravity-Gradient Attitude Control System, Prelinger Archives / Internet Archive, Public Domain · Rodrigo.Arg, CC BY-SA 4.0, via Wikimedia Commons · Mair, John / Wikimedia Commons, domínio público · HB / Wikimedia Commons, domínio público · Marsupium (Whipple Museum), public domain, via Wikimedia Commons",
    "srcEn": "/videos/campos/c1.en.mp4",
    "durationEn": 69.02,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.02,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.35,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 36.93,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 47.18,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 58.56,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "mapa-do-predio": {
    "src": "/videos/campos/mapa-do-predio.mp4",
    "captions": "/videos/campos/mapa-do-predio.vtt",
    "captionsEn": "/videos/campos/mapa-do-predio.en.vtt",
    "duration": 75.08,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.31,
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
        "start": 41.47,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 53.3,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 63.62,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Aperte uma letra qualquer e congele o tempo antes de piscar. Sob o vidro, um pulso corre por cobre, firmware, kernel, memória e placa de vídeo até acender a tela.\n\nQuase todo curso isola cada andar em um semestre diferente e esconde os elevadores. Aqui você percorre a viagem completa primeiro para nunca mais se perder nos detalhes.\n\nAcompanhe o elevador: mola e contato, código de varredura, interrupção, driver do kernel, fila de eventos, layout, buffer de imagem, GPU, sinal de vídeo e subpixels RGB acesos.\n\nCada andar deixa uma promissória honesta: como portas comutam, por que ninguém programa em binário cru, como processos disputam RAM e como pacotes cruzam o mundo.\n\nQuem domina o mapa inteiro encontra falhas reais mais depressa. Um atraso discreto no navegador vira trilha clara até uma trava no sistema operacional ou espera na memória.\n\nO mapa abre a cortina do prédio completo antes de descermos até o alicerce físico. A viagem inteira começa em Da tecla ao pixel, acompanhando uma letra ganhar vida.",
    "transcriptEn": "Press a single letter and freeze time before your eyelid drops. Beneath the glass, a pulse sprints through copper, firmware, kernel, memory, and silicon to paint one glyph.\n\nTraditional classes lock each layer inside a separate textbook and hide the stairwell. Seeing the entire trip first stops every later concept from floating loose in midair.\n\nRide all ten stations: mechanical switch, scan code, interrupt line, kernel driver, event queue, layout pass, frame buffer, GPU sweep, display scanout, and glowing RGB subpixels.\n\nEach floor leaves an explicit IOU: how gates switch, why assembly beats raw binary, how kernels share cores, and how distant databases survive sudden power loss.\n\nReal debugging rewards engineers who move cleanly between floors, tracing a sluggish screen pixel straight down past browser scripts, operating system stalls, and waiting memory lines.\n\nThe map lifts the curtain across the entire machine before we dig down to bedrock. Open the ten-stop ride today with From keystroke to pixel.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Troubleshooting Electric Circuits (U.S. DoD, 1968), Internet Archive Public Domain · Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · Wikimedia Commons (1963 Tube Oscilloscope), CC BY 4.0 · Sharp ELSI-8 Electronic Calculator (1970), Internet Archive Public Domain · Kurt Kaiser, CC0, via Wikimedia Commons · Alexander-design, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/mapa-do-predio.en.mp4",
    "durationEn": 69.88,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.57,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.62,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 49.88,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 60.52,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "eletricidade-ao-chip": {
    "src": "/videos/campos/eletricidade-ao-chip.mp4",
    "captions": "/videos/campos/eletricidade-ao-chip.vtt",
    "captionsEn": "/videos/campos/eletricidade-ao-chip.en.vtt",
    "duration": 76.28,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.76,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.05,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.42,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 50.34,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 64.16,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Tente enfiar cinquenta bilhões de interruptores na área de uma unha humana. Essa multidão invisível trabalha silenciosa atrás da tela fria que você segura todo dia.\n\nRelés barulhentos e válvulas quentes exigiam dezenas de soldas à mão por porta lógica. A saída real não foi soldar mais rápido, e sim imprimir tudo unido em silício.\n\nDesça quatro escalas: do wafer espelhado até o par CMOS. Quando um transistor abre passagem, o parceiro bloqueia o caminho e quase nenhuma corrente escapa em repouso.\n\nBaixar a tensão de cinco volts para menos de um alimentou o ritmo de Moore e Dennard por gerações. Quando o vazamento cresceu, surgiram chiplets e blocos empilhados.\n\nMáquinas de litografia ultravioleta extrema gravam máscaras em salas limpas cada vez mais rigorosas, levando portas à escala de dois nanômetros onde defeitos raros decidem o preço final.\n\nDa eletricidade ao chip respeita a fronteira com a física do estado sólido antes de subir às portas lógicas. A travessia começa diretamente em O piso declarado.",
    "transcriptEn": "Try squeezing fifty billion tiny light switches onto the surface of a single fingernail. That quiet crowd hides behind the cool glass screen sitting in your pocket.\n\nClicking relays and glowing vacuum tubes needed dozens of hand solder joints per single gate. The real leap was not soldering faster, but printing every wire together in silicon.\n\nStep down four scales from mirror wafer to the CMOS pair. As one transistor opens, its partner shuts tight, starving idle current so power concentrates on switching.\n\nShrinking supply rails from five volts below one powered Moore and Dennard gains for decades. Once leakage fought back, chipmakers turned to chiplets and stacked silicon.\n\nExtreme ultraviolet lithography prints layered masks inside spotless cleanrooms, carving transistor features toward two nanometers where Poisson wafer yield decides the real price of every good die.\n\nFrom electricity to the chip draws an honest boundary above solid-state physics before climbing upward into digital logic. Begin your climb firmly at The declared floor.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · Vacuum Tubes - U.S. Army training film (1943).webm — United States Army Signal Corps (Public domain), via Wikimedia Commons · Vista Stock Shots: Fairchild Semiconductor (Roll F-11) (1960), Prelinger Archives / Internet Archive, Public Domain · Sebastian Wallroth, public domain, via Wikimedia Commons · Sebastian Wallroth, lingote de silício monocristalino, domínio público, via Wikimedia Commons · Disco de silício de 4 polegadas com franjas de interferência, autor não identificado, domínio público, via Wikimedia Commons · 2007siddharthsingh2006, bancada de ensaio da curva característica de um diodo de junção PN, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/eletricidade-ao-chip.en.mp4",
    "durationEn": 73.08,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.88,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.21,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 36.92,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.5,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 61.25,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "logica-digital": {
    "src": "/videos/campos/logica-digital.mp4",
    "captions": "/videos/campos/logica-digital.vtt",
    "captionsEn": "/videos/campos/logica-digital.en.vtt",
    "duration": 77.86,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.49,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.41,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.54,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.68,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 65.01,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Entregue a um construtor apenas um tipo de tijolo idêntico e proíba todos os outros. Dá para erguer um computador de bordo inteiro? A lógica digital garante que sim.\n\nA porta NAND sozinha fabrica negação, soma e seleção. Quando um clock entra para ditar a borda certa, o circuito para de correr às cegas e aprende a lembrar.\n\nSuba degrau por degrau: chaves formam NAND, NAND monta portas básicas, somadores e multiplexadores se unem na ULA, e flip-flops travam cada resultado em registradores síncronos.\n\nMapas de Karnaugh enxugam portas sobrando, complemento de dois subtrai somando, células associativas buscam pelo conteúdo em um ciclo e IEEE setecentos e cinquenta e quatro aproxima reais.\n\nNinguém monta bilhões de portas com fios soltos. Máquinas de estado escritas em Verilog e SystemVerilog viram síntese automática em placas FPGA e pastilhas de produção.\n\nLógica digital entrega as engrenagens invisíveis que toda unidade central comanda mais tarde. Seu primeiro degrau exato na trilha se chama Portas lógicas, NAND e famílias.",
    "transcriptEn": "Hand a builder just one identical brick and ban every other shape. Could you still assemble a spacecraft guidance computer? Digital logic answers yes without blinking.\n\nNAND alone builds negation, addition, and routing. Once a steady clock marks each rising edge, racing voltages fall into step and circuits gain reliable memory.\n\nClimb the ladder: switches form NAND, NAND weaves logic gates, adders and multiplexers fuse into an ALU, and flip-flops lock results inside registers on every clock tick.\n\nKarnaugh maps erase spare gates, two's complement turns subtraction into addition, associative cells match content in one cycle, and IEEE seven fifty four packs decimals into bits.\n\nNobody solders billions of gates by hand. Engineers write state machines in Verilog and SystemVerilog, letting synthesis tools compile text straight onto FPGAs and custom silicon.\n\nDigital logic hands you every building block that real processors wire together next. Take your first concrete step inside Logic gates, NAND and families.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Troubleshooting Electric Circuits (U.S. DoD, 1968), Internet Archive Public Domain · Bill Hammack (engineerguy), CC BY 3.0, via Wikimedia Commons · Principles of Electricity (GE, 1945), Internet Archive Public Domain · Vista Stock Shots: Fairchild Semiconductor (Roll F-11) (1960), Prelinger Archives / Internet Archive, Public Domain · Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · Martijn Boer, public domain, via Wikimedia Commons · Foto do U.S. Census Bureau, domínio público / U.S. Census Bureau photo, public domain, via Wikimedia Commons · cole8888, CC BY-SA 2.0, via Wikimedia Commons · Semleon, diagrama de multiplexador com portas NAND, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/logica-digital.en.mp4",
    "durationEn": 69.8,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.2,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.09,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.41,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 47.97,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 59.41,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "programa-armazenado": {
    "src": "/videos/campos/programa-armazenado.mp4",
    "captions": "/videos/campos/programa-armazenado.vtt",
    "captionsEn": "/videos/campos/programa-armazenado.en.vtt",
    "duration": 71.19,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.93,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.28,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 36.18,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.34,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 60.36,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Imagine trocar de música no celular desligando centenas de cabos grossos e girando chaves por dois dias inteiros. Computar de verdade começou exatamente assim.\n\nReprogramar o ENIAC custava mais tempo que somar. A virada de von Neumann e do EDSAC pôs instruções ao lado dos números, transformando troca de tarefa em carga de bits.\n\nO coração da CPU gira um anel implacável: busca os bits apontados pelo contador, decodifica o opcode, executa a conta na unidade lógica e aponta o próximo endereço.\n\nA partir desse contrato, o boot acorda o kernel, caches guardam dados quentes perto da ULA, SIMD acelera vetores e arquiteturas RISC e CISC disputam simplicidade.\n\nNúcleos superescalares atuais sobrepõem dezenas de instruções em pipelines profundos, prevendo desvios antes mesmo da condição terminar para sustentar bilhões de operações por segundo.\n\nO computador de programa armazenado une todas as peças da Parte um em uma máquina programável viva. A entrada oficial acontece agora em Arquitetura de computadores.",
    "transcriptEn": "Picture changing songs on your phone by unplugging hundreds of heavy cords and turning physical dials for two straight days. Electronic computing genuinely started that way.\n\nRewiring ENIAC took longer than doing the math. von Neumann and EDSAC placed instructions inside the very same memory as numbers, turning setup into loading fresh bits.\n\nInside the processor spins one relentless loop: fetch the instruction word pointed by the program counter, decode its opcode fields, execute the work, and step onward.\n\nBuilt atop that contract, firmware wakes kernels, fast caches keep hot bytes nearby, SIMD sweeps data stripes, and RISC competes with CISC over decoding cost.\n\nSuperscalar cores overlap dozens of instructions inside deep pipelines, guessing branch outcomes ahead of time so billions of useful operations finish smoothly every single second.\n\nThe stored-program computer snaps every piece of Part one into living, programmable hardware. Step inside through Computer architecture and watch raw binary instructions finally run.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · On Guard! The Story of SAGE (1956), Prelinger Archives / Internet Archive, Public Domain · Electronics at Work (Westinghouse, 1943), Internet Archive Public Domain · DieShot GK110 (27492263911).webm — Fritzchens Fritz from Berlin (CC0), via Wikimedia Commons · U.S. Army photo, public domain, via Wikimedia Commons · Via Wikimedia Commons · Domínio público / Public domain (U.S. Army), via Wikimedia Commons",
    "srcEn": "/videos/campos/programa-armazenado.en.mp4",
    "durationEn": 69.06,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.69,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.2,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 34.16,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 45.92,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 57.25,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "assembly-montador": {
    "src": "/videos/campos/assembly-montador.mp4",
    "captions": "/videos/campos/assembly-montador.vtt",
    "captionsEn": "/videos/campos/assembly-montador.en.vtt",
    "duration": 82.83,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.34,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.43,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 43.32,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 57.21,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 70.13,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "A CPU não entende funções, laços nem variáveis. Só correm números binários, e um bit errado vira outra instrução. Assembly é a última janela humana para o metal.\n\nCansados de revisar fitas com dígitos cegos, Maurice Wilkes e David Wheeler criaram um programa de trinta e uma palavras no EDSAC. Cada operação ganhou uma letra: nascia o primeiro montador.\n\nToda chamada de função arma um quadro na pilha: argumentos entram em registradores combinados e o endereço de retorno fica salvo. Em duas passadas, o montador conta bytes e transforma cada rótulo num salto exato.\n\nEssa mesma convenção permite que bibliotecas em Rust conversem com código em C sem tradutor. Quando um registrador escapa fora do acordo, ou uma interrupção chega, o depurador expõe o endereço nu.\n\nPerf e objdump abrem o disassembly direto do binário em produção. Diante de um laço lento, ler registradores e saltos revela gargalos invisíveis no código de alto nível.\n\nMontar seu próprio tradutor de cem linhas tira o medo da caixa preta. Aqui começa Assembly e o montador, abrindo pelo bloco Assembly: falar a língua da CPU.",
    "transcriptEn": "CPUs never see functions, loops, or variable names. Inside the silicon run pure binary numbers, and one flipped bit becomes a completely different instruction. Assembly is the last human window onto bare metal.\n\nTired of proofreading tapes full of blind digits, Maurice Wilkes and David Wheeler wrote a thirty-one-word program on the EDSAC. Each opcode earned a letter, giving birth to the very first assembler.\n\nEvery function call builds a frame on the stack: arguments travel in agreed registers while the return address waits safely. Across two passes, the assembler counts bytes and swaps every label for an exact jump.\n\nThat quiet calling convention lets Rust libraries shake hands with C binaries without a translator. Whenever one callee breaks the pact, or an interrupt fires, the debugger exposes the naked address underneath.\n\nPerf and objdump pull live disassembly straight from production binaries. When a hot loop resists guesswork, reading registers and branches reveals hidden bottlenecks no high-level source ever shows.\n\nWriting a hundred-line translator strips away the black box for good. Step into Assembly and the assembler, starting right at Assembly: speaking CPU language.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Commodore 64 Home Computer (1983).webm — Maximilian Schönherr (CC BY-SA 4.0), via Wikimedia Commons · Arduino RFID lock.webm — LKorhonen (CC BY-SA 4.0), via Wikimedia Commons · Troubleshooting Electric Circuits (U.S. DoD, 1968), Internet Archive Public Domain · DieShot GK110 (27492263911).webm — Fritzchens Fritz from Berlin (CC0), via Wikimedia Commons · David Patterson, public domain, via Wikimedia Commons · cole8888, https://flickr.com/photos/187597251@N05/ (aka Cole L) / CC BY-SA 2.0, via Wikimedia Commons · Michael Holley (Wikimedia Commons, domínio público) · Popolon, CC BY-SA 4.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/assembly-montador.en.mp4",
    "durationEn": 74.44,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 15.04,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.19,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 40.2,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.19,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 63.86,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "primeira-geracao": {
    "src": "/videos/campos/primeira-geracao.mp4",
    "captions": "/videos/campos/primeira-geracao.vtt",
    "captionsEn": "/videos/campos/primeira-geracao.en.vtt",
    "duration": 81.51,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 15,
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
        "start": 44.9,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 57.67,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 71.14,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "“Um computador só serve para aritmética”, garantiam os veteranos do UNIVAC. Mesmo quando o A-0 já buscava sub-rotinas na fita magnética, poucos acreditaram que uma máquina pudesse montar outro programa.\n\nCinco anos depois, o Fortran apostou alto: traduzir fórmulas matemáticas para código quase tão rápido quanto um especialista em Assembly. Venceu a aposta, e o laço contado virou o nosso for.\n\nLogo brotaram três troncos rivais. COBOL descreveu negócios sobre registros; Lisp avaliou listas como código; Algol organizou blocos com gramática formal. Quase toda linguagem moderna ainda herda um desses galhos.\n\nEssa escolha também decidiu como o código ganha vida: compilado antes de rodar, interpretado direto da árvore, transformado em bytecode numa máquina virtual ou acelerado no instante da execução.\n\nNenhuma dessas apostas dos anos cinquenta envelheceu de verdade. SQL carrega o DNA legível do COBOL, closures descendem do Lisp, e as especificações de linguagem seguem a gramática nascida no Algol.\n\nDe compiladores a máquinas de pilha, entender o tronco encurta qualquer nova sintaxe. Abra A primeira geração pelo bloco Grace Hopper e o A-0.",
    "transcriptEn": "“Computers are only for arithmetic,” UNIVAC veterans insisted. Even when A-0 was already fetching subroutines off magnetic tape, almost nobody believed a machine could assemble another program itself.\n\nFive years later, Fortran risked its entire reputation on translating formulas almost as fast as a hand-tuned Assembly expert. It won, handing every language afterward the counted loop.\n\nThree rival trunks quickly branched out. COBOL framed business around records; Lisp evaluated lists as living code; Algol structured blocks with formal grammar. Nearly every modern language still inherits their genes.\n\nThose roots also forked how programs come alive: compiled ahead of time, walked directly as a tree, lowered to bytecode inside a virtual machine, or compiled right during execution.\n\nNot one of those nineteen-fifties bets ever truly retired. SQL echoes COBOL readability, JavaScript closures descend from Lisp, and language specifications still speak the grammar Algol put on paper.\n\nKnowing the trunk makes every new syntax feel familiar on sight. Step into The first generation with Grace Hopper and A-0.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "UNIVAC (1956), Internet Archive Public Domain · Uitwerken van de volkstelling-516144.ogv — Polygoon-Profilti (producent) / Nederlands Instituut voor Beeld en Geluid (beheerder) (CC BY-SA 3.0 nl), via Wikimedia Commons · AV Tape Record A Play Flim And Tape Splice, Prelinger Archives / Internet Archive, Public Domain · On Guard! The Story of SAGE (1956), Prelinger Archives / Internet Archive, Public Domain · American Engineer (Part I) (1956), Prelinger Archives / Internet Archive, Public Domain · Erik Pitti, CC BY 2.0, via Wikimedia Commons · ArnoldReinhold — CC BY-SA 3.0, via Wikimedia Commons · Matthias Kirschner, UNIVAC I do Deutsches Museum, domínio público, via Wikimedia Commons · Anthony Atkielski (Agateller), folha de codificação FORTRAN, domínio público, via Wikimedia Commons",
    "srcEn": "/videos/campos/primeira-geracao.en.mp4",
    "durationEn": 74.62,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.66,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.07,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.86,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 53.62,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 66.15,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c-e-unix": {
    "src": "/videos/campos/c-e-unix.mp4",
    "captions": "/videos/campos/c-e-unix.vtt",
    "captionsEn": "/videos/campos/c-e-unix.en.vtt",
    "duration": 80.55,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.29,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.76,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 43.76,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 58.15,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 70.76,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Reescrever um sistema inteiro cada vez que a máquina mudava era insustentável. No Bell Labs nasceu a aposta ousada: criar uma linguagem enxuta capaz de reescrever o Unix e viajar entre arquiteturas.\n\nO preço dessa liberdade é mexer direto no endereço. Ponteiros, structs alinhadas e pré-processador literal deixam zero custo escondido, mas cobram caro por cada erro silencioso.\n\nCada processo reparte a memória em faixas: código, dados globais, pilha e heap. No heap, malloc guarda cabeçalhos ocultos; um byte fora da borda corrompe metadados longe da falha.\n\nComo o Unix trata quase tudo como bytes, quatro chamadas sustentam qualquer filtro: criar processo, trocar imagem, ligar pipe e esperar o filho. A libc mantém o núcleo portátil.\n\nMeio século depois, essa fundação segue de pé. O kernel Linux, SQLite, Redis, Git e os motores dos navegadores ainda confiam em C para segurar velocidade e memória.\n\nEnxergar cada byte e descritor desfaz o mistério de quase todo runtime moderno. Comece C e Unix pelo primeiro bloco, Unix e o C.",
    "transcriptEn": "Rewriting an entire operating system every time hardware changed bordered on madness. Inside Bell Labs emerged a bold bet: build a lean language close enough to silicon to rewrite Unix and travel across machines.\n\nFreedom came with a sharp edge: direct contact with raw addresses. Pointers, padded structs, and a literal text preprocessor hide zero overhead, yet leave undefined behavior waiting whenever assumptions slip.\n\nEvery running process splits memory into strict bands: code, static data, stack, and heap. Inside that heap, malloc hides bookkeeping headers; overwriting one stray byte breaks metadata far from the original bug.\n\nBecause Unix treats almost everything as a byte stream, four system calls wire entire pipelines together: fork, exec, pipe, and wait. Meanwhile, libc ships the portable library contract outside the tiny core.\n\nHalf a century later, that bedrock still carries the load. The Linux kernel, SQLite, Redis, Git, and modern browser engines keep trusting C whenever predictable memory and raw speed matter most.\n\nSeeing every byte and file descriptor demystifies nearly every runtime above it. Open C and Unix right at Unix and C.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "On Guard! The Story of SAGE (1956), Prelinger Archives / Internet Archive, Public Domain · Threads of Technology (1970), Prelinger Archives / Internet Archive, Public Domain · We Learn About the Telephone I (1965), Prelinger Archives / Internet Archive, Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · MBisanz, CC BY-SA 2.0, via Wikimedia Commons · Douglas W. Jones, bobinas DECtape do sistema Astrotype, CC0 / CC0, via Wikimedia Commons · Aurelien Croc, Unix Versão 6 no emulador SIMH, CC0 / CC0, via Wikimedia Commons · Jacek Halicki — CC BY-SA 4.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c-e-unix.en.mp4",
    "durationEn": 82.05,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 15.26,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.43,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 44.48,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 59.3,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 72.76,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "bancada": {
    "src": "/videos/campos/bancada.mp4",
    "captions": "/videos/campos/bancada.vtt",
    "captionsEn": "/videos/campos/bancada.en.vtt",
    "duration": 83.3,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 17.02,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.1,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 46.44,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 61.62,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 74.69,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Mouse e janela escondem o trabalho; o terminal expõe as engrenagens. Por trás do emulador colorido ainda respira um teletipo de texto, onde cada tecla, erro e sinal responde sem intermediários.\n\nQuando você digita um comando curto, o shell varre diretórios do PATH, consulta manuais locais em vez de boatos e descobre qual programa chamar antes mesmo de abrir o editor.\n\nChamar gcc parece um gesto único, mas aciona quatro ferramentas em fila: pré-processador expande texto, compilador gera Assembly, montador cria objetos e o vinculador monta o executável ELF. Cada etapa reclama com voz própria.\n\nCom projetos maiores, entram Make, CMake e Ninja para recompilar apenas o que mudou no grafo de dependências. Depois, GDB interroga programas vivos enquanto Valgrind vigia vazamentos byte a byte.\n\nNa madrugada de um incidente remoto via SSH, a interface gráfica desaparece. Restam pipelines no shell, leitura fria de erro, GDB e Valgrind segurando a pressão até o serviço voltar.\n\nMontar e provar sua caixa de ferramentas muda tudo o que vem depois. A bancada começa direto no bloco Terminal e shell.",
    "transcriptEn": "Buttons hide the machinery; plain text exposes every gear. Beneath every glossy terminal window still breathes a classic teletype, where keystrokes, exit codes, and signals arrive without a single disguise.\n\nType a three-letter command and the shell walks every directory in PATH, picks the matching binary, and leans on local manual pages instead of guesses before you even open an editor.\n\nCalling gcc looks like one step, yet triggers four tools in a pipe: preprocessor expands headers, compiler emits Assembly, assembler builds objects, and the linker binds an ELF executable. Each stage reports its own errors.\n\nAs projects multiply, Make, CMake, and Ninja rebuild only changed nodes in the dependency graph. Then GDB interrogates live processes while Valgrind watches every heap byte for leaks and stray reads.\n\nDuring a remote outage over SSH, friendly dashboards stop helping. Shell pipelines, crisp error reading, GDB, and Valgrind take over under real production pressure until the service stands back up.\n\nAssembling and proving your own toolset transforms every layer ahead. Enter The workbench starting right at Terminal and shell.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Threads of Technology (1970), Prelinger Archives / Internet Archive, Public Domain · Troubleshooting Electric Circuits (U.S. DoD, 1968), Internet Archive Public Domain · Electronics at Work (Westinghouse, 1943), Internet Archive Public Domain · NASA (jsc2026m000422), Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · Radarvector, CC BY-SA 4.0, via Wikimedia Commons · NairobiPapel — CC BY-SA 4.0, via Wikimedia Commons · Wolfgang Stief (Wikimedia Commons, CC0) · Shimodax (Wikimedia Commons, CC0)",
    "srcEn": "/videos/campos/bancada.en.mp4",
    "durationEn": 78.04,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.97,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.46,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.49,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 55.9,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 68.74,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "controle-versao": {
    "src": "/videos/campos/controle-versao.mp4",
    "captions": "/videos/campos/controle-versao.vtt",
    "captionsEn": "/videos/campos/controle-versao.en.vtt",
    "duration": 81.54,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 16.63,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 32.88,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 45.35,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 58.49,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 72.25,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "“Final, agora vai, versão dois, cópia definitiva”. Quem nunca perdeu uma tarde tentando descobrir qual arquivo tinha o conserto certo? Sem histórico confiável, uma mudança boba apaga dias inteiros de esforço.\n\nPrimeiro vieram diff e patch, mandando diferenças por e-mail. Depois RCS, CVS e SVN centralizaram tudo num servidor. Até abril de dois mil e cinco, quando o kernel Linux perdeu acesso ao BitKeeper.\n\nA resposta virou um grafo acíclico dentro da pasta oculta do Git. Em vez de guardar só diferenças, cada commit fotografa o estado inteiro com blobs, árvores e hashes ligados aos pais.\n\nComo cada nó carrega o hash do que veio antes, mudar uma única vírgula quebra a cadeia inteira. Branches deixam de custar cópias pesadas e viram apenas etiquetas móveis sobre o grafo.\n\nTimes espalhados pelo planeta agora revisam diffs atômicos sem trancar ninguém. E diante de um defeito perdido em mil commits, git bisect corta o histórico ao meio e aponta o culpado em dez testes.\n\nDomine o tempo antes de escrever código em equipe. Abra Controle de versão começando pelas ferramentas originais: diff e patch.",
    "transcriptEn": "“Final, really final, version two, backup.” Almost everyone has burned an afternoon hunting for the one file holding yesterday's fix. Without trustworthy history, one careless overwrite erases whole days of work.\n\nFirst came diff and patch, mailing line changes across lists. RCS, CVS, and SVN then kept one central server, until April two thousand five when Linux lost access to BitKeeper.\n\nThe replacement became a directed graph hidden inside Git. Instead of storing bare patches, every commit snapshots the whole tree out of content-addressed blobs, trees, and hashes pointing straight back to parents.\n\nBecause every node hashes everything behind it, tweaking one comma shatters the chain. Branches stop copying whole folders around and shrink into lightweight labels sliding over shared history.\n\nGlobal teams now integrate atomic diffs without locking files on anyone's desk. When a defect hides inside a thousand commits, git bisect halves the graph and catches the culprit in ten checks.\n\nMastering history turns solo experiments into real teamwork. Enter Version control right at its smallest roots: diff and patch.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Linotype operators.webm — The Ford Motor Corporation (Public domain), via Wikimedia Commons · Making Books (1947), Prelinger Archives / Internet Archive, Public Domain · When black is read.webm — Ford Motor Company (Public domain), via Wikimedia Commons · Printing (1947), Prelinger Archives / Internet Archive Public Domain · Books: From Manuscript to Classroom, Prelinger Archives / Internet Archive, Public Domain · USFWS Mountain Prairie, public domain, via Wikimedia Commons · Wikimedia Commons, telescritor com perfurador de fita do National Electronics Museum, CC0 / Wikimedia Commons, teletype with tape punch at the National Electronics Museum, CC0 · Wikimedia Commons, manuscrito de Marcel Proust com correções, domínio público · Wikimedia Commons, postal da biblioteca encadeada da Catedral de Hereford, domínio público / Wikimedia Commons, postcard of the chained library of Hereford Cathedral, public domain",
    "srcEn": "/videos/campos/controle-versao.en.mp4",
    "durationEn": 74.93,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 15.44,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.46,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42.95,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 54.72,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 66.24,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c2": {
    "src": "/videos/campos/c2.mp4",
    "captions": "/videos/campos/c2.vtt",
    "captionsEn": "/videos/campos/c2.en.vtt",
    "duration": 77.8,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.47,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.58,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.23,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 55.81,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 69.52,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Escrever cinco linhas em Python parece mágico até o código ficar lento ou uma lista mudar sem aviso. O segredo está no acordo: você ganha velocidade humana, mas paga memória e checagens dinâmicas.\n\nO comando python não abandona o que veio antes: é um programa em C, o CPython, com nomes como etiquetas para objetos no heap contados por referência.\n\nAo rodar um script, o interpretador lê o texto, monta a árvore sintática, compila bytecode e executa tudo numa pilha. Esse cache oculto acelera as próximas partidas.\n\nEssa fronteira clara explica erros traiçoeiros: identidade contra igualdade, duas variáveis dividindo a mesma lista, iteradores preguiçosos que poupam memória e ambientes isolados que evitam o famoso funciona na minha máquina.\n\nPor falar tão bem com código nativo, o Python virou cola universal. Ele orquestra automação, ciência, pipelines de dados e extensões rápidas escritas em C ou Rust sem perder leitura limpa.\n\nCruzar essa ponte revela o motor escondido em cada script. Entre em Do C ao Python começando por Python essencial.",
    "transcriptEn": "Five lines of Python feel effortless right until loops slow down or a shared list mutates by surprise. That is the bargain: human speed up front, extra memory and dynamic checks underneath.\n\nRunning python never leaves the systems world behind. CPython is itself a C executable, where variable names act like sticky labels on heap objects carrying their own types and reference counts.\n\nWhen you launch a script, the interpreter parses source into a syntax tree, compiles bytecode, and runs instructions on a stack machine. That cached bytecode is why repeat startups feel brisk.\n\nSeeing that boundary kills quiet bugs: identity versus equality, aliases sharing one list, lazy generators that spare RAM, and isolated environments that retire the old works on my machine excuse.\n\nBecause it wraps native binaries so smoothly, Python became the universal glue layer, driving automation, lab science, data pipelines, and heavy extensions forged in C or Rust.\n\nCrossing this bridge turns black-box scripts into transparent machinery. Begin From C to Python right at Essential Python.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Printing (1947), Prelinger Archives / Internet Archive Public Domain · How to Study (Coronet Instructional Films, 1946). Prelinger Archives, Internet Archive. Public domain. · Arduino Semaforos Interactivos.ogv — ExpertsEnRobòticaUOC (CC BY-SA 4.0), via Wikimedia Commons · NASA (JPL-20220622-MARSRf-0001-Mars_Report), Public Domain · NASA Astrobee Autonomous Robotics, Public Domain · Markus Spiske, CC0, via Wikimedia Commons · MikeRun — CC BY-SA 4.0, via Wikimedia Commons · Python Software Foundation, GPL, via Wikimedia Commons · 9002Jack",
    "srcEn": "/videos/campos/c2.en.mp4",
    "durationEn": 75.05,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.05,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.03,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.76,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 53.78,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 66.13,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c3": {
    "src": "/videos/campos/c3.mp4",
    "captions": "/videos/campos/c3.vtt",
    "captionsEn": "/videos/campos/c3.en.vtt",
    "duration": 74.17,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.93,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.7,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.69,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.96,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 64.64,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Um milhão de nomes fora de ordem pede um milhão de palpites no escuro. Ordene a lista uma vez e a busca binária acha qualquer pessoa em vinte comparações. Mesmo computador, resultado abissal.\n\nQuando os dados crescem, hardware mais rápido apenas empurra o muro alguns metros. Um algoritmo quadrático explode enquanto outro logarítmico quase não sente o tamanho novo da entrada.\n\nEstruturas de dados decidem esse custo antes da primeira linha: arrays vizinhos na memória, tabelas hash quase instantâneas, heaps para prioridades, árvores balanceadas para buscas e grafos para mapas e dependências.\n\nTrocar uma busca cega por programação dinâmica, poda ou caminhos mínimos transforma problemas gigantes em passos curtos. E medir com perfilamento real evita desperdiçar tardes otimizando a função errada.\n\nNuma operação real, a escolha certa derruba um processamento de quatro horas para quarenta milissegundos. Não é truque de linguagem: é arquitetura de dados segurando o crescimento sob controle.\n\nDomine os formatos em C primeiro, depois em Python. O salto começa em Algoritmos e estruturas, no bloco Estruturas lineares.",
    "transcriptEn": "Searching a million unsorted names can take a million blind guesses. Sort them once and binary search pins down any single record in just twenty comparisons. Same silicon, wildly different math.\n\nAs inputs scale up, faster processors only nudge the wall back a few inches. A quadratic loop explodes upward while a logarithmic curve barely notices the crowd doubling.\n\nData structures lock in that cost early: contiguous arrays for cache speed, hash tables for instant lookup, heaps for priority, balanced trees for order, and graphs for networks and dependencies.\n\nReplacing brute force with dynamic programming, pruning, or shortest paths shrinks monstrous workloads into tidy steps. Real profiling then stops teams from tuning the wrong function all afternoon.\n\nOut in production, one algorithmic swap shrinks a four-hour batch job down to forty milliseconds. That gain never comes from trendy syntax; it comes from taming growth curves.\n\nBuild each structure in C first, then compare it cleanly in Python. Begin Algorithms and data structures right at Linear structures.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Uitwerken van de volkstelling-516144.ogv — Polygoon-Profilti (producent) / Nederlands Instituut voor Beeld en Geluid (beheerder) (CC BY-SA 3.0 nl), via Wikimedia Commons · Babbage Engine Demonstration pt. 3.webm — Seth Ladd (CC BY 3.0), via Wikimedia Commons · Babbage Engine Demonstration pt. 1.webm — Seth Ladd (CC BY 3.0), via Wikimedia Commons · Simulation of Two-Gyro Gravity-Gradient Attitude Control System, Prelinger Archives / Internet Archive, Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · Ancient papyrus, public domain, via Wikimedia Commons · Foto de LR0725, CC BY-SA 4.0, via Wikimedia Commons · CC0, via Wikimedia Commons · CC BY-SA 3.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c3.en.mp4",
    "durationEn": 73.44,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.88,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.95,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.1,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.89,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 64.33,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c10": {
    "src": "/videos/campos/c10.mp4",
    "captions": "/videos/campos/c10.vtt",
    "captionsEn": "/videos/campos/c10.en.vtt",
    "duration": 86.02,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.56,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.63,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 43.39,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 58.97,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 76.88,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Existe um programa que olha qualquer outro código e avisa, sem errar, se ele vai parar ou travar num laço eterno? A lógica prova que não. Nem com memória infinita essa máquina pode existir.\n\nAlan Turing mostrou o teto com uma fita simples, uma cabeça de leitura e uma tabela de regras. Já a diagonal de Cantor derruba sonhos impossíveis antes de alguém gastar anos programando.\n\nA hierarquia de Chomsky empilha poderes em anéis concêntricos: linguagens regulares de memória fixa, gramáticas com pilha para blocos e parênteses, e máquinas de Turing fora delas. Acima moram as classes de custo.\n\nReduzir um problema a outro prova dureza de uma vez só. Entropia mede quanto uma mensagem comprime, circuitos booleanos contam profundidade em paralelo e Kolmogorov pergunta qual menor programa escreve cada objeto.\n\nNa prática, reconhecer um problema NP completo muda toda a estratégia. Em vez de perseguir perfeição eterna em rotas ou escalas gigantes, engenheiros escolhem solvers modernos, sorteio dirigido e aproximações com garantia provada.\n\nConhecer o muro economiza anos de código inútil. O percurso de Teoria começa no anel mais interno: Linguagens regulares.",
    "transcriptEn": "Could a program inspect any other code and guarantee whether it finishes or loops forever? Logic proves the answer is no. Not even infinite speed or infinite tape can build that oracle.\n\nAlan Turing drew that ceiling using a plain tape, a moving head, and a rule table. Diagonalization then collapses impossible wishes cleanly before teams burn years chasing code that cannot exist.\n\nChomsky rings stack computational power outward: regular languages with fixed memory, grammars with a stack for nested syntax, and full Turing machines outside them. Complexity classes then price every solvable task.\n\nReducing one puzzle to another transfers hardness in one sweep. Entropy sets compression floors, Boolean circuits bound parallel depth, and Kolmogorov asks for the shortest program reproducing a single string.\n\nIn real engineering, spotting an NP complete core rewrites the plan. Instead of waiting ages for exact routes or schedules, teams turn to solvers, controlled randomness, and approximations backed by proven bounds.\n\nKnowing the hard wall spares years of wasted tuning. Theory of computation opens at its innermost ring: Regular languages.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "AV Tape Record A Play Flim And Tape Splice, Prelinger Archives / Internet Archive, Public Domain · Babbage Engine Demonstration pt. 1.webm — Seth Ladd (CC BY 3.0), via Wikimedia Commons · Charles & Ray Eames — A Communications Primer (1953), Internet Archive Public Domain · Vacuum Tubes - U.S. Army training film (1943).webm — United States Army Signal Corps (Public domain), via Wikimedia Commons · American Engineer (Part I) (1956), Prelinger Archives / Internet Archive, Public Domain · GabrielF, CC BY-SA 3.0, via Wikimedia Commons · Foto da NSA, domínio público / NSA photo, public domain, via Wikimedia Commons · Rama, CC BY-SA 2.0 fr, via Wikimedia Commons / Rama, CC BY-SA 2.0 fr, via Wikimedia Commons · GabrielF — CC BY-SA 3.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c10.en.mp4",
    "durationEn": 78.23,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.14,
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
        "start": 41.7,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 55.29,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 68.86,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c8": {
    "src": "/videos/campos/c8.mp4",
    "captions": "/videos/campos/c8.vtt",
    "captionsEn": "/videos/campos/c8.en.vtt",
    "duration": 91.17,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.95,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.02,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 45.56,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 60.53,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 77,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Nenhuma CPU entende um comando escrito em palavras. O silício só alterna tensões elétricas. Entre o texto claro e o circuito bruto existe uma caixa preta traduzindo intenções o tempo todo.\n\nAbra a caixa com regras de gramática EBNF e um analisador léxico. Letras soltas se agrupam em tokens, e tokens dobram em uma árvore sintática que programas finalmente conseguem inspecionar.\n\nDa árvore nasce uma representação intermediária neutra. Passes silenciosos dobram contas constantes, expandem funções curtas e descartam código morto, gerando bytecode para máquina virtual ou instruções nativas enxutas.\n\nSistemas de tipos provam invariantes antes do programa abrir, enquanto coletores de lixo rastreiam raízes na pilha e limpam memória sozinhos. Paradigmas viram lentes diferentes para modelar o mesmo problema.\n\nCompiladores modernos compartilham o otimizador LLVM entre dezenas de linguagens. Motores JIT dentro do navegador recompilam laços quentes em tempo real, e checadores estáticos barram falhas graves antes da publicação.\n\nQuem domina o tradutor constrói linters, macros e linguagens próprias sem mistério. Comece Linguagens e compiladores por Sintaxe e gramáticas, e transforme cada mensagem de erro em um mapa claro.",
    "transcriptEn": "Zero CPUs understand an instruction written in plain words. Silicon only flips voltage levels. Between readable source code and raw circuitry sits a black box rewriting intent relentlessly.\n\nCrack that box open with EBNF grammar rules and a lexer. Loose characters bundle into tokens, and tokens fold into an abstract syntax tree programs can finally verify.\n\nFrom that tree emerges a neutral intermediate representation. Silent passes fold constant math, inline tiny calls, and drop dead branches before emitting stack bytecode or lean machine instructions.\n\nType systems prove invariants before code ever launches, while garbage collectors trace stack roots and reclaim dead memory automatically. Programming paradigms become sharp lenses for the same problem.\n\nShared LLVM optimizers now serve dozens of languages from one backbone. Browser JIT engines compile hot JavaScript loops mid-flight, and static type checkers catch costly bugs before deploy.\n\nUnderstanding translation lets you craft linters, macros, and custom languages without magic. Enter Languages and compilers at Syntax and grammars, and read every compiler message as a working proof.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "When black is read.webm — Ford Motor Company (Public domain), via Wikimedia Commons · Making Books (1947), Prelinger Archives / Internet Archive, Public Domain · Books: From Manuscript to Classroom, Prelinger Archives / Internet Archive, Public Domain · Commodore 64 Home Computer (1983).webm — Maximilian Schönherr (CC BY-SA 4.0), via Wikimedia Commons · Threads of Technology (1970), Prelinger Archives / Internet Archive, Public Domain · Tangopaso, public domain, via Wikimedia Commons · Foto de Tangopaso, domínio público / Photo by Tangopaso, public domain, via Wikimedia Commons · Cartão FORTRAN da NYU, domínio público, via Wikimedia Commons · Wikimedia Commons, caixa de tipos tipográfica com maiúsculas e minúsculas, domínio público / Wikimedia Commons, letterpress type case with upper and lower case compartments, public domain",
    "srcEn": "/videos/campos/c8.en.mp4",
    "durationEn": 77.54,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 15.04,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 26.61,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.82,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.24,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 64.66,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c5": {
    "src": "/videos/campos/c5.mp4",
    "captions": "/videos/campos/c5.vtt",
    "captionsEn": "/videos/campos/c5.en.vtt",
    "duration": 84.98,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.72,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.81,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.83,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.23,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 70.55,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Seu notebook encena um truque silencioso a cada milissegundo. Todo programa aberto jura que comanda a CPU inteira e um oceano privado de memória, enquanto cinquenta vizinhos disputam fôlego.\n\nUm árbitro invisível sustenta essa paz: o kernel do sistema operacional. Processos isolados pedem arquivos, portas e páginas via chamadas de sistema, sempre vigiados por anéis rígidos de permissão.\n\nA memória virtual traduz endereços falsos em molduras reais usando tabelas de páginas e cache TLB. Ao mesmo tempo, o escalonador reparte tempo de CPU com filas justas e trocas rápidas.\n\nQuando threads dividem memória, a pressa cobra caro: corridas corrompem contadores sem aviso e travas mal ordenadas geram impasse. No disco, inodes, permissões e diários protegem arquivos após quedas.\n\nNo Linux, containers isolam processos com namespaces e limites de recursos, a memória virtual protege inquilinos distintos e sondas eBPF leem eventos do kernel em nanossegundos sem pausar nada.\n\nAtrás de cada terminal, aba e servidor existe um gerente incansável decidindo quem espera. Abra Sistemas operacionais em Processos, e enxergue como uma máquina simula cem salas tranquilas.",
    "transcriptEn": "Your laptop stages a quiet magic trick every millisecond. Every running program swears it owns the whole CPU and an ocean of private memory, even while fifty rivals gasp.\n\nOne unseen referee sustains that calm: the operating system kernel. Isolated processes beg for files, sockets, and memory through system calls, walled off by strict hardware privilege rings.\n\nVirtual memory translates private addresses onto physical frames using page tables and the TLB cache. Alongside it, the scheduler carves processor time into fair slices with rapid context switches.\n\nWhen threads share memory, speed buys chaos: race conditions corrupt counters silently and tangled locks freeze into deadlocks. On disk, inodes, permission bits, and journals keep files durable.\n\nLinux containers slice namespaces and control groups around workloads, virtual memory isolates competing tenants cleanly, and eBPF probes observe live kernel calls in nanoseconds without halting production traffic.\n\nBehind every terminal, tab, and server stands a tireless manager choosing who waits next. Start Operating systems with Processes, and see how one machine pretends to be a hundred quiet rooms.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · Loading and Unloading a Disk Pack (CelGenStudios).webm — CelGenStudios (CC BY 3.0), via Wikimedia Commons · NASA (jsc2021m000184__Artemis-1_Flight-Control-Room_Simulation_B-roll_211101), Public Domain · Loz Pycock, CC BY-SA 2.0, via Wikimedia Commons · Via Wikimedia Commons · Domínio público / Public domain, via Wikimedia Commons",
    "srcEn": "/videos/campos/c5.en.mp4",
    "durationEn": 83.61,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.02,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.38,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.15,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 55.36,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 69.55,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c6": {
    "src": "/videos/campos/c6.mp4",
    "captions": "/videos/campos/c6.vtt",
    "captionsEn": "/videos/campos/c6.en.vtt",
    "duration": 82.84,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.57,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 26.79,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.5,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 53.07,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 68.3,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Um toque vira luz, mergulha sob o Atlântico em vidro mais fino que um fio de cabelo, atravessa repetidores no abismo e alcança outro continente antes do seu próximo piscar.\n\nAntigas mesas telefônicas prendiam um par de fios inteiro por chamada, cobrando até pelo silêncio. Os pacotes quebraram a fala em fragmentos independentes que desviam de enlaces rompidos.\n\nCada protocolo veste o dado com uma capa nova: transporte ordena com TCP ou corre com UDP, rede anota o endereço IP e enlace entrega o quadro ao próximo salto.\n\nO DNS traduz nomes em endereços usando caches globais. O BGP costura redes independentes entre países, enquanto o TLS lacra o conteúdo e sockets viram conversas reais.\n\nCabos submarinos bombeiam terabits por segundo sob os oceanos. Rotas BGP contornam fibras partidas em segundos, e QUIC com HTTP 3 reconstrói o transporte rápido direto sobre UDP.\n\nDa placa de rede ao oceano profundo, camadas pequenas transformam pulsos frágeis em conversa confiável. Abra Redes em Modelos OSI e TCP/IP, e siga cada pacote pela espinha do planeta.",
    "transcriptEn": "One tap turns into light, plunges under the Atlantic inside glass thinner than hair, clears deep-sea repeaters, and lands on another continent before you blink twice.\n\nHistoric telephone switchboards held one wire pair hostage per call, charging even for silence. Packet switching sliced messages into independent chunks that dodge failed links on shared lines.\n\nLayered protocols dress each chunk in nested jackets: transport ensures order with TCP or speed with UDP, network stamps the IP target, and link frames bridge each local hop.\n\nDNS turns readable names into numeric addresses via global caches. BGP stitches competing carriers across borders, while TLS seals payloads and sockets turn byte streams into live speech.\n\nSubsea cables pump terabits per second across dark ocean basins. Global BGP steers traffic around broken fiber quickly, and QUIC with HTTP 3 rebuilds nimble transport right over UDP.\n\nFrom Wi-Fi radio to seabed glass, crisp layers turn fragile light into dependable global speech. Start Computer networks with OSI and TCP/IP models, and trace the path under your screen.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Operator Toll Dialing: Teamwork (ca. ), Prelinger Archives / Internet Archive, Public Domain · How to Use the Dial Phone (1927), Prelinger Archives / Internet Archive, Public Domain · NASA Space Communications and Navigation (SCaN), Public Domain · How to build an Ethernet Frame.webm — Renepick (CC BY-SA 3.0), via Wikimedia Commons · Fiber optic cables — How they work.webm — engineerguy (Bill Hammack, Nick Ziech &amp; Patrick Ryan) (CC BY-SA 3.0), via Wikimedia Commons · Syced, CC0, via Wikimedia Commons · Mapa da ARPANET, domínio público / ARPANET map, public domain, via Wikimedia Commons · Yngvar (Wikimedia Commons, public domain) · FastLizard4 — CC BY-SA 3.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c6.en.mp4",
    "durationEn": 77.92,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.25,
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
        "start": 37.45,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 50.63,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 64.64,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c7": {
    "src": "/videos/campos/c7.mp4",
    "captions": "/videos/campos/c7.vtt",
    "captionsEn": "/videos/campos/c7.en.vtt",
    "duration": 83.91,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.08,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.56,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 41.38,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 55.97,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 71.02,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Puxe o cabo de energia no meio de uma transferência bancária. Tudo apaga, o disco para, mas na volta nenhum centavo sumiu nem duplicou. Como o metal se recusa a esquecer?\n\nArquivos de largura fixa quebravam quando uma única coluna mudava de lugar, obrigando a recompilar todo leitor. O modelo relacional criou um catálogo próprio, e o SQL passou a descrever o resultado.\n\nAntes de alterar qualquer página, o motor anota a mudança em um diário sequencial de escrita antecipada. Árvores B mais ordenam bilhões de chaves para encontrar a folha em poucos saltos.\n\nTravas simples congelavam relatórios inteiros atrás de escritas. O controle por múltiplas versões carimba cada linha, deixando leitores verem uma foto limpa enquanto transações ACID mantêm integridade sob carga.\n\nPlanejadores SQL pesam seletividade e custo de leitura para pescar uma única linha entre bilhões em milissegundos, unindo snapshots MVCC, recuperação pelo diário e formatos colunares para análise rápida.\n\nGuardar dados exige projetar para a queda antes de comemorar a velocidade. Comece Bancos de dados em Do arquivo ao registro, e descubra por que o apagão não reescreve a verdade.",
    "transcriptEn": "Yank the power cord halfway through a bank transfer. Lights die and platters stop, yet on reboot zero dollars vanished and zero doubled. How does steel refuse to forget?\n\nFixed width files shattered whenever one column moved, forcing every reader to recompile. Relational databases introduced a self-describing catalog, letting SQL declare what you want instead of byte offsets.\n\nBefore editing any page, the engine appends each step to a sequential write-ahead log on disk. B plus trees keep billions of sorted keys reachable in a handful of hops.\n\nClassic locks trapped long reports behind active writers. Multi-version concurrency control stamps every row version, letting readers see consistent snapshots while ACID transactions guard integrity under heavy load.\n\nModern query planners weigh cardinality and index selectivity to pull one row from billions in milliseconds, pairing MVCC snapshots with log recovery and columnar warehouses for analytics.\n\nReal storage designs for failure before celebrating speed. Begin Databases with From file to record, and learn why yanking the power cord never gets to rewrite the ledger.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Wikimedia Commons (Quantum Empire Hard Drive 1994), CC BY-SA 4.0 · SureStore 2000 LP harddrive – 2 GB storage with SCSI interface (2001).webm — Maximilian Schönherr (CC BY-SA 4.0), via Wikimedia Commons · Loading and Unloading a Disk Pack (CelGenStudios).webm — CelGenStudios (CC BY 3.0), via Wikimedia Commons · Library Organization (Coronet Instructional Films, 1951). Prelinger Archives, Internet Archive. Public domain. · Michael Holley, public domain, via Wikimedia Commons · Michael Holley, domínio público / public domain, via Wikimedia Commons · Imagem: Domínio público, via Wikimedia Commons · Via Wikimedia Commons — CC BY-SA 4.0",
    "srcEn": "/videos/campos/c7.en.mp4",
    "durationEn": 70.61,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.52,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.9,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 35.26,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 48.29,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 59.74,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c12": {
    "src": "/videos/campos/c12.mp4",
    "captions": "/videos/campos/c12.vtt",
    "captionsEn": "/videos/campos/c12.en.vtt",
    "duration": 90.09,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.68,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.42,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 44.67,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 60.54,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 75.72,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Dois estranhos atravessam um salão lotado onde cada ouvinte anota todas as palavras. Mesmo assim, fecham um segredo comum sem sussurrar. Como a matemática pública esconde uma mensagem?\n\nCifras clássicas embaralhavam letras em rotores mecânicos como a Enigma, mas padrões de repetição as traíam. A criptografia moderna abandonou o segredo da máquina e apostou em aritmética difícil.\n\nDiffie Hellman e RSA criam chaves que se dividem em duas: multiplicar primos é barato, fatorar leva séculos. Certificados assinados provam identidades e fecham o handshake TLS em um salto.\n\nDepois da troca, cifras simétricas rápidas protegem gigabytes e hashes lentos defendem senhas. Ainda assim, modelar ameaças continua vital contra injeções em SQL, dependências comprometidas e prompts maliciosos.\n\nHandshakes TLS 1.3, passkeys resistentes a phishing e redes zero trust protegem cada clique e pagamento moderno, verificando origem e permissão a cada passo em vez de confiar no perímetro.\n\nProteger sistemas mistura aritmética elegante com desconfiança humilde contra falhas humanas. Comece Segurança e criptografia em De César a Enigma, e descubra o que se esconde e o que se prova.",
    "transcriptEn": "Two strangers stand inside a crowded hall where eavesdroppers transcribe every word. Somehow they lock onto one shared secret without whispering once. How can open math hide anything?\n\nClassical ciphers shuffled letters with brass rotors like Enigma, yet statistical repetition exposed them. Modern cryptography stopped hiding the machine and placed trust inside hard arithmetic instead.\n\nDiffie Hellman and RSA split keys in two: multiplying huge primes stays effortless while factoring resists centuries. Signed certificates bind those keys to owners inside a brisk TLS handshake.\n\nOnce aligned, fast symmetric ciphers guard gigabytes while slow hashes shield passwords. Threat modeling still rules daily defense against SQL injection, tainted software packages, and poisoned prompts.\n\nEvery checkout rides TLS 1.3 handshakes, phishing-proof passkeys, and zero trust architectures that verify each request and permission instead of trusting the office wall blindly.\n\nReal security pairs unbreakable math with sober checks against everyday human slips. Enter Security and cryptography at From Caesar to Enigma, and learn what stays hidden and what gets proven.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Opening a padlock.webm — Wasiul Bahar (CC BY-SA 4.0), via Wikimedia Commons · Ethernet Carrier sense multiple access with collision detection.ogv — Renepick (CC BY-SA 3.0), via Wikimedia Commons · Network Broadcasting (1934), Prelinger Archives / Internet Archive, Public Domain · Wikimedia Commons (Quantum Key Distribution), CC BY 3.0 · Dave Ley, public domain, via Wikimedia Commons · Imagem: Nicoleon, CC0, via Wikimedia Commons · Imagem: Matt Crypto, domínio público, via Wikimedia Commons · Imagem: Hubert Berberich (HubiB), domínio público, via Wikimedia Commons",
    "srcEn": "/videos/campos/c12.en.mp4",
    "durationEn": 78.19,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.4,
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
        "start": 40.76,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 53.91,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 65.24,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c9": {
    "src": "/videos/campos/c9.mp4",
    "captions": "/videos/campos/c9.vtt",
    "captionsEn": "/videos/campos/c9.en.vtt",
    "duration": 76.83,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.36,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.62,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 37.48,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 50.41,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 63.46,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Foguetes obedecem cálculos de aço e túneis de vento, mas projetos de software estouram prazos mesmo dobrando a equipe. Por que contratar mais pessoas atrasa ainda mais a entrega?\n\nCinquenta engenheiros reunidos em Garmisch em mil novecentos e sessenta e oito viram o salto do hardware deixar o software artesanal para trás. Linhas de comunicação explodiram junto com os defeitos.\n\nA disciplina respondeu com requisitos testáveis e a pirâmide de testes. Checagens unitárias cobrem a base em milissegundos, contratos validam acordos entre serviços e esteiras barram regressões cedo.\n\nArquitetura modular isola regras de negócio, registros ADR guardam decisões descartadas e revisões rigorosas validam cada diff assinado, seja escrito por colegas veteranos ou por agentes rápidos.\n\nEquipes maduras liberam mudanças pequenas por entrega contínua e chaves de ativação. Observabilidade mede exatamente o que o usuário sente, e postmortems sem culpa transformam falhas em prevenção duradoura.\n\nBom código sobrevive muito depois da saída de quem escreveu a primeira linha. Entre em Engenharia de software por A crise do software de 1968, e projete para pessoas reais.",
    "transcriptEn": "Rockets obey steel calculations and wind tunnels, yet software projects still slip years after doubling headcount. Why does adding smart programmers sometimes make a late schedule even later?\n\nFifty engineers met inside Garmisch in nineteen sixty-eight because leaping hardware left software dangerously artisanal. Team communication paths exploded quadratically, fueling blown budgets and cascading software bugs.\n\nDiscipline struck back with testable requirements and a layered test pyramid. Fast unit checks anchor the base, contract tests lock service deals, and pipelines catch regressions early.\n\nClean boundaries keep business logic independent from databases, decision records preserve forgotten trade-offs, and sharp review checks every signed diff written by teammates or rapid coding agents.\n\nMature engineering teams ship tiny slices behind automated pipelines and feature flags. Observability tracks what users genuinely feel, and blameless postmortems turn outages into lasting safeguards.\n\nGreat software survives long after the first author walks out the door. Step into Software engineering at The 1968 software crisis, and build systems designed for real teams.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "NASA Apollo 11 Mission Control B-roll (1969), Public Domain · NASA (April 2020 SLS Resource Reel Long Form(V2)), Public Domain · NASA (2018-10-31 - RS-25 Engine Test - 4K Full Duration), Public Domain · NASA (February 2021 SLS Resource Reel(V2)), Public Domain · NASA (jsc2019m00562_HistoricMCC_Timelapse_1), Public Domain · UrusHyby, CC0, via Wikimedia Commons · Imagem: NASA Ames Research Center / Emerson Shaw, domínio público, via Wikimedia Commons · Imagem: NASA, domínio público, via Wikimedia Commons · Foto: Andrea Piacquadio (Pexels), domínio público / Photo: Andrea Piacquadio (Pexels), public domain, via Wikimedia Commons",
    "srcEn": "/videos/campos/c9.en.mp4",
    "durationEn": 78.27,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.13,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 28.25,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 40.65,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.87,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 66.33,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c14": {
    "src": "/videos/campos/c14.mp4",
    "captions": "/videos/campos/c14.vtt",
    "captionsEn": "/videos/campos/c14.en.vtt",
    "duration": 77.28,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.59,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 26.43,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.83,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.14,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 64.52,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Ninguém planejou rodar planilhas, filmes ou editores inteiros dentro de um leitor de memorandos. Uma proposta modesta para ligar artigos no CERN acabou engolindo quase todo aplicativo pessoal.\n\nTrês padrões minúsculos deram a partida: URL para nomear, HTTP para buscar e HTML para ligar documentos. Em dez dias apressados surgiu o JavaScript, animando formulários simples.\n\nCada quadro trava uma corrida curta: HTML constrói o DOM, CSS define estilos, layout mede caixas e pintura vira pixels enquanto o event loop responde em dezesseis milissegundos.\n\nBundlers eliminam código morto e dividem rotas. Interfaces modernas derivam a tela direto do estado, enquanto APIs REST, cookies seguros e acessibilidade mantêm a porta aberta a todos.\n\nNavegadores modernos combinam interfaces reativas com WebAssembly rodando código compilado quase em velocidade nativa. Redes de borda entregam páginas e APIs a poucos milissegundos de cada visitante.\n\nO que começou como texto com links virou a vitrine diária da computação inteira. Comece Web em Berners-Lee 1989, e veja três padrões simples construírem um runtime global.",
    "transcriptEn": "Nobody planned to run spreadsheets, films, or full editors inside a physics memo viewer. One modest proposal for linking CERN papers accidentally swallowed nearly every desktop app.\n\nThree compact standards unlocked everything: URLs to name files, HTTP to fetch them, and HTML to link pages. Ten rushed days later, JavaScript arrived just to animate forms.\n\nEvery painted frame fights a ruthless clock: HTML forms the DOM, CSS shapes styles, layout places boxes, and paint draws pixels while JavaScript ticks inside sixteen milliseconds.\n\nBundlers trim dead exports and split heavy routes cleanly. Modern frameworks derive screens straight from state, while REST APIs, safe sessions, and accessibility welcome every browser and body.\n\nModern browsers pair reactive interfaces with WebAssembly executing compiled code near native speed. Global edge networks place dynamic APIs and cached pages milliseconds from every visitor.\n\nWhat began as linked text grew into the daily glass of modern computing. Open The Web with Berners-Lee 1989, and watch three small ideas evolve into a universal runtime.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Network Broadcasting (1934), Prelinger Archives / Internet Archive, Public Domain · We Learn About the Telephone I (1965), Prelinger Archives / Internet Archive, Public Domain · How to build an Ethernet Frame.webm — Renepick (CC BY-SA 3.0), via Wikimedia Commons · Fiber optic cables — How they work.webm — engineerguy (Bill Hammack, Nick Ziech &amp; Patrick Ryan) (CC BY-SA 3.0), via Wikimedia Commons · NASA (jsc2021m000184__Artemis-1_Flight-Control-Room_Simulation_B-roll_211101), Public Domain · Robert Scoble, CC BY 2.0, via Wikimedia Commons · Imagem: Tim Berners-Lee, domínio público, via Wikimedia Commons · Imagem: Mramoeba, CC0, via Wikimedia Commons · Captura do primeiro site, domínio público / First website screenshot, public domain, via Wikimedia Commons",
    "srcEn": "/videos/campos/c14.en.mp4",
    "durationEn": 80.23,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.09,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.09,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42.07,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 54.44,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 67.8,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c11": {
    "src": "/videos/campos/c11.mp4",
    "captions": "/videos/campos/c11.vtt",
    "captionsEn": "/videos/campos/c11.en.vtt",
    "duration": 79.94,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.75,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 26.26,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.97,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 54.4,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 67.73,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Rompa um único cabo entre dois centros de dados e nasce o pesadelo. Ambas as metades escutam silêncio, julgam a outra morta e escrevem verdades conflitantes no mesmo registro.\n\nNum computador isolado, cair é óbvio porque a tela apaga. Numa frota conectada, relógios derivam, pacotes somem sem aviso e um vizinho lento imita perfeitamente um vizinho morto.\n\nAlgoritmos de consenso como o Raft travam o cérebro dividido pela raiz. Cada eleição exige maioria estrita em um termo numerado, e gravações só fecham depois de replicadas.\n\nSem hora global confiável, relógios lógicos e vetoriais distinguem causa de coincidência. Sharding reparte chaves quentes, tentativas idempotentes evitam cobrança dupla e traços seguem pedidos por dez serviços.\n\nLogs replicados e clusters Raft seguram serviços essenciais mesmo quando uma região inteira cai. Engenharia do caos derruba enlaces de propósito para provar o failover antes da crise real.\n\nAcordar sem centro começa aceitando que a rede vai mentir algum dia. Entre em Distribuídos por Sistemas distribuídos, e veja máquinas falíveis construírem uma única história confiável.",
    "transcriptEn": "Snap one fiber link between data centers and the nightmare starts. Both halves hear pure silence, pronounce the other dead, and start overwriting the same truth independently.\n\nOn a single machine, crashing is obvious because the screen goes dark. Across a fleet, quartz clocks drift, packets vanish quietly, and slow neighbors look identical to dead ones.\n\nConsensus algorithms like Raft stop split brain cold. Nodes vote in numbered terms, require a strict majority quorum for leadership, and commit writes only after replicating the log.\n\nWithout universal time, logical and vector clocks tell cause from coincidence. Consistent hashing spreads hot keys, idempotent retries dodge duplicate charges, and traces stitch ten services into one view.\n\nReplicated logs and Raft clusters keep critical registries coherent across severed regions. Chaos engineering drills pull live links on purpose so failover stays proven before real emergencies strike.\n\nAgreement without a center begins by expecting the wire to lie eventually. Open Distributed systems at its founding block, Distributed systems, and watch flawed machines uphold one history.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "CERN White Rabbit Clock Sync, CC BY-SA 4.0, via Wikimedia Commons · NASA (jsc2021m000184__Artemis-1_Flight-Control-Room_Simulation_B-roll_211101), Public Domain · NASA (jsc2026m000422), Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · NASA Ames Research Center, public domain, via Wikimedia Commons · Foto da NASA, domínio público / NASA photo, public domain, via Wikimedia Commons · Domínio público / Public domain, via Wikimedia Commons · Dietmar Rabich, CC BY-SA 4.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c11.en.mp4",
    "durationEn": 76.98,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.12,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.44,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 36.69,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.1,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 64.08,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c16": {
    "src": "/videos/campos/c16.mp4",
    "captions": "/videos/campos/c16.vtt",
    "captionsEn": "/videos/campos/c16.en.vtt",
    "duration": 80.04,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 23.87,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.12,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.33,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 66.29,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Caixas de aço padronizadas acabaram com navios travados nos portos esperando cargas tortas. O software enfrentou exatamente a mesma dor até aprender a viajar com o próprio ambiente lacrado.\n\nQuando a fila do mainframe crescia, a IBM fatiou o hardware em máquinas virtuais com o CP-40. Anos depois, o comando chroot escondeu pastas e abriu caminho para o isolamento leve.\n\nUma máquina virtual emula um computador inteiro e carrega seu próprio kernel. Um container é apenas um processo comum: namespaces escondem vizinhos, cgroups impõem limites e camadas em hash garantem reprodutibilidade.\n\nDo laptop para a nuvem, arquivos declarativos substituem rituais manuais. O Kubernetes agenda pods em várias zonas, o Terraform controla drift de estado e microVMs serverless cobram cada segundo real.\n\nEquipes modernas operam clusters distribuídos entre regiões com implantação GitOps, malha de serviço e políticas rígidas de rede. Com FinOps, cada linha da fatura revela exatamente qual escolha arquitetural desperdiça dinheiro.\n\nAssim funciona Virtualização e cloud: empacotar, isolar e operar sistemas sem depender da sorte de uma máquina única. Sua travessia começa no bloco CP-40 1967: virtualização.",
    "transcriptEn": "Standardized steel shipping boxes ended days of docks jamming over awkward cargo. Software wrestled with the exact same chaos until teams learned to seal code inside its own portable environment.\n\nAs mainframe queues backed up, IBM sliced physical iron into virtual machines running CP-40. Later, Unix chroot masked the root folder and quietly opened the door to lightweight process isolation.\n\nA virtual machine emulates whole hardware and boots a separate kernel. A container is an ordinary process instead: namespaces hide neighbors, cgroups throttle resources, and hashed layers reproduce builds reliably.\n\nMoving past one laptop, declarative manifests replace manual checklists. Kubernetes schedules pods across separated failure zones, Terraform locks state against accidental drift, and serverless microVMs bill every second used.\n\nEngineering teams run clusters spanning multiple regions with GitOps rollouts, service meshes, and tight network boundaries. With FinOps discipline, every billing line points directly at the architectural choice behind it.\n\nThat is the core of Virtualization and cloud: packing, isolating, and running software without praying one machine stays healthy. Your journey starts at CP-40 1967: virtualization.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Miracle on the Delaware (1953), Prelinger Archives / Internet Archive, Public Domain · NASA Ames Aitken Modular Supercomputer B-roll, Public Domain · Ethernet Carrier sense multiple access with collision detection.ogv — Renepick (CC BY-SA 3.0), via Wikimedia Commons · H. Zell, CC BY-SA 3.0, via Wikimedia Commons · John Sauter, domínio público, via Wikimedia Commons · IBM, domínio público, via Wikimedia Commons · Anônimo, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c16.en.mp4",
    "durationEn": 93.57,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.56,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 30.37,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 46.41,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 63.71,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 78.18,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "embarcados-iot": {
    "src": "/videos/campos/embarcados-iot.mp4",
    "captions": "/videos/campos/embarcados-iot.vtt",
    "captionsEn": "/videos/campos/embarcados-iot.en.vtt",
    "duration": 89.08,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 15.93,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 31.39,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 44.36,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 60.95,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 77.31,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Bilhões de cérebros silenciosos dirigem freios de carro, marcapassos, válvulas agrícolas e estações meteorológicas sem teclado nem tela. Ali, um travamento não irrita o usuário: ele para o mundo físico.\n\nUm microcontrolador não é um PC encolhido. CPU, Flash, SRAM e temporizadores dividem uma única pastilha, e um bootloader copia a memória inicial antes mesmo de a função main rodar.\n\nTempo real exige previsibilidade no pior caso, não pressa. Quando um pino interrompe o fluxo, a herança de prioridade evita bloqueios como o do Mars Pathfinder e protege o prazo.\n\nBarramentos I2C e SPI traduzem tensão em números usando poucos fios. Já no rádio, HTTP drena a carga rápido: MQTT, CoAP, BLE e LoRaWAN enviam bytes mínimos e silenciam logo.\n\nFirmware determinístico, atualização remota com rollback automático e depuração por SWD sem pausar a execução sustentam sensores remotos. Dormindo em microampères, uma célula moeda atravessa anos inteiros sem visita humana.\n\nEm Embarcados e IoT, cada bit negocia diretamente com voltagem, rádio, tempo e bateria. O ponto de partida dessa bancada real é o bloco Microcontrolador.",
    "transcriptEn": "Billions of silent brains guide car brakes, pacemakers, irrigation valves, and weather stations without keyboards or monitors. Inside those shells, a crash never merely annoys someone: it halts physical hardware.\n\nA microcontroller is not a miniature laptop. CPU, Flash, SRAM, and timers share one silicon die, and a tiny bootloader initializes memory directly before the main function even begins.\n\nReal time promises worst-case predictability rather than raw speed. When a pin triggers an interrupt, priority inheritance prevents freezes like Mars Pathfinder suffered and holds every hard deadline steady.\n\nI2C and SPI buses translate analog volts into readings over minimal wires. On wireless links, heavy HTTP drains cells quickly, so MQTT, CoAP, BLE, and LoRaWAN transmit tiny bursts.\n\nDeterministic firmware, safe dual-bank updates with rollback, and non-intrusive SWD debugging sustain remote nodes reliably. Resting in microampere deep sleep, a single coin cell lasts years without field visits.\n\nInside Embedded systems and IoT, every instruction bargains directly with voltage, radio waves, time, and batteries. Your first step onto the bench starts with Microcontroller.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Wikimedia Commons (Arduino Robotic Arm), CC BY-SA 4.0 · Arduino RFID lock.webm — LKorhonen (CC BY-SA 4.0), via Wikimedia Commons · NASA Astrobee Autonomous Robotics, Public Domain · Arduino Semaforos Interactivos.ogv — ExpertsEnRobòticaUOC (CC BY-SA 4.0), via Wikimedia Commons · NASA (JPL-20220622-MARSRf-0001-Mars_Report), Public Domain · DustyDingo, public domain, via Wikimedia Commons · DustyDingo, domínio público, via Wikimedia Commons · via Wikimedia Commons, CC0",
    "srcEn": "/videos/campos/embarcados-iot.en.mp4",
    "durationEn": 85.49,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 15.42,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.07,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 57.9,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 72.85,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c13": {
    "src": "/videos/campos/c13.mp4",
    "captions": "/videos/campos/c13.vtt",
    "captionsEn": "/videos/campos/c13.en.vtt",
    "duration": 78.58,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.95,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 26.73,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.79,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 52.65,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 67,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Programar sempre significou escrever regras explícitas para o computador obedecer. O aprendizado de máquina inverteu essa lógica: entregue exemplos e resultados medidos, e deixe a própria matemática ajustar a regra.\n\nO Perceptron prometeu aprender sozinho, mas uma camada simples esbarrou em provas geométricas e congelou a área. Camadas escondidas, dados abundantes, splits honestos e GPUs finalmente encerraram o inverno.\n\nNo deep learning, cada neurônio soma pesos e ativações até calcular uma perda. O backpropagation devolve esse erro pela regra da cadeia, enquanto a atenção conecta todos os tokens em paralelo.\n\nÁrvores com boosting ainda vencem tabelas, enquanto reforço, difusão e RAG ampliam o repertório. Sem avaliação rigorosa, contaminação de dados engana métricas e transforma palpites bonitos em risco real.\n\nClusters multi GPU com NVIDIA Grace Hopper treinam transformers imensos enquanto ajuste fino, alinhamento e MLOps blindam produção. Construir um mini GPT do zero retira o véu mágico desses sistemas.\n\nEstudar IA de verdade é trocar feitiçaria por álgebra, experimento e engenharia responsável. A subida do tabuleiro até as redes profundas abre no bloco IA e aprendizado de máquina.",
    "transcriptEn": "Programming always meant handing computers strict rules to execute faithfully. Machine learning flipped that contract completely: supply examples and measured outcomes, then let mathematics carve out the rule itself.\n\nRosenblatt's Perceptron dazzled headlines before geometric proofs sank single-layer hopes and triggered bitter winters. Hidden layers, clean evaluation splits, vast datasets, and parallel GPUs finally broke through that wall.\n\nDeep learning stacks differentiable transforms aiming to shrink loss. Backpropagation runs the chain rule backward to nudge every weight, while attention lets every token consult every neighbor in parallel.\n\nBoosted trees still dominate spreadsheets, while reinforcement, diffusion, and retrieval broaden what models accomplish. Without disciplined evaluations, data leakage inflates scores and disguises fragile guesswork as dependable engineering.\n\nMulti GPU clusters built around NVIDIA Grace Hopper train towering transformers, while alignment, fine tuning, and MLOps steady production endpoints. Coding a tiny GPT removes every trace of mystique.\n\nStudying Artificial intelligence swaps magic tricks for linear algebra, honest tests, and reliable engineering. Your climb from search trees to transformers begins at AI and machine learning.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Vacuum Tubes - U.S. Army training film (1943).webm — United States Army Signal Corps (Public domain), via Wikimedia Commons · NASA/JPL Perseverance Autonomous Navigation, Public Domain · Video: Charbax, \"QCT shows Nvidia Grace Hopper Arm with Nvidia GPU Server\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · John C. Hay & Albert E. Murray (Cornell Aeronautical Laboratory, 1960), public domain, via Wikimedia Commons · John C. Hay e Albert E. Murray, domínio público, via Wikimedia Commons · AmazemNet, CC0, via Wikimedia Commons · Herbert Glarner, CC BY 3.0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c13.en.mp4",
    "durationEn": 88.11,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.75,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 30.86,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 44.44,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 60.16,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 75.05,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c18": {
    "src": "/videos/campos/c18.mp4",
    "captions": "/videos/campos/c18.vtt",
    "captionsEn": "/videos/campos/c18.en.vtt",
    "duration": 73.37,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.17,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 22.99,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 34.79,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 47.21,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 61.26,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Uma Ferrari atravessa qualquer pista vazia mais rápido que um ônibus, mas levar cinco mil pessoas pede uma frota andando junto. Essa troca simples explica CPUs e GPUs.\n\nA CPU dedica transístores a caches gigantes e previsão de desvio para acelerar uma tarefa difícil. A GPU simplifica o controle e empilha milhares de núcleos operando em paralelo.\n\nNo modelo CUDA, grades agrupam blocos e warps de trinta e duas threads em compasso. Leituras coalescidas alimentam todas as faixas, enquanto memória compartilhada reduz conflitos de banco.\n\nFLOPs impressionam até a memória engasgar. Perfis roofline, lei de Amdahl e o custo da cópia PCIe revelam quando simulações de fluidos e kernels Triton realmente superam a CPU.\n\nTensor Cores, precisão mista, CUDA e WebGPU levam aceleração de física científica, render e tensores desde clusters NVIDIA Grace Hopper até navegadores comuns. Medir sempre supera adivinhar.\n\nEm GPU e paralelismo, otimizar significa respeitar banda, sincronização e hierarquia de memória antes de escrever código. A largada dessa travessia está em Arquitetura de GPU.",
    "transcriptEn": "One race car sprints an empty track faster than any bus, yet moving five thousand commuters takes a fleet rolling together. That single tradeoff explains CPUs and GPUs.\n\nCPUs spend silicon on huge caches and branch prediction to accelerate one complex thread. GPUs trim control logic away, packing thousands of slender cores firing math simultaneously.\n\nUnder CUDA, grids bundle blocks and warps of thirty two threads marching together. Coalesced global reads keep every lane fed, while fast shared memory eliminates stubborn bank conflicts.\n\nPeak FLOPs dazzle until memory chokes. Roofline charts, Amdahl ceilings, and PCIe copy overhead show why fluid simulations and custom Triton kernels only beat CPUs on wide data.\n\nTensor Cores, mixed precision, CUDA, and WebGPU compute shaders power physics, rendering, and tensor math from NVIDIA Grace Hopper clusters down to ordinary laptops. Measure before optimizing.\n\nInside GPUs and parallelism, speed means honoring bandwidth, synchronization, and memory hierarchies before chasing tricks. Your path into massive concurrency starts with GPU architecture.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Timelapse of I-285 and SR 400 interchange construction in Georgia USA.webm — Georgia DOT (CC BY 3.0), via Wikimedia Commons · MKAD–Kashirskoye Highway interchange 2008-04 1207483200.webm — Artyom Svetlov (CC BY 4.0), via Wikimedia Commons · NASA Supercomputer Simulation (Orion Escape Viz), Public Domain · Video: Charbax, \"Supermicro Ampere Server and Nvidia Grace Hopper Super Chip\" (Computex 2023), CC BY 3.0, via Wikimedia Commons. · Martijn Boer, public domain, via Wikimedia Commons · Evan-Amos, public domain, via Wikimedia Commons · Hellisp (Wikimedia Commons, public domain) · Warmglow (Wikimedia Commons, CC0)",
    "srcEn": "/videos/campos/c18.en.mp4",
    "durationEn": 76.45,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.17,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.68,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 38.17,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 50.82,
        "pt": "Na era da IA",
        "en": "In the AI era"
      },
      {
        "key": "close",
        "start": 64.58,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c17": {
    "src": "/videos/campos/c17.mp4",
    "captions": "/videos/campos/c17.vtt",
    "captionsEn": "/videos/campos/c17.en.vtt",
    "duration": 83.57,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.8,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.95,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 43.05,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.44,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 70.92,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Luz real cruza uma sala em feixes, rebate na poeira e pinta nossa retina. Uma tela não possui profundidade alguma: apenas milhões de quadrados planos encenando física rápido demais.\n\nO Sketchpad transformou um tubo luminoso em prancheta interativa. Logo matrizes passaram a projetar cenas em grades, enquanto leis de interação humana mediram o esforço da mão e da atenção.\n\nNo pipeline tridimensional, matrizes posicionam vértices, a rasterização recorta triângulos na grade de pixels e shaders calculam cor por vetores de luz. Cada escolha separa plástico barato de metal realista.\n\nPara reflexos e vidro convincentes, o ray tracing percorre o raio ao contrário através de árvores BVH. Ao lado da matemática óptica, leis de Fitts e testes de usabilidade evitam frustração.\n\nShaders PBR, ray tracing acelerado por hardware, animação com delta time e WebGPU sustentam mundos fluidos a cento e vinte quadros por segundo. Em realidade virtual, cada milissegundo protege o conforto.\n\nDominar Gráficos e interação une álgebra, óptica e cuidado real com percepção humana em cada quadro entregue. Todo esse caminho luminoso nasce em Rasterização.",
    "transcriptEn": "Real light crosses every room in straight beams, bounces off dust, and paints our retinas. A monitor holds zero actual depth: just tiny flat squares acting out physics rapidly.\n\nSketchpad turned a glowing tube into an interactive drafting desk. Matrices soon mapped whole worlds onto flat pixel grids, while human factors laws grounded interfaces in hands and attention.\n\nInside the 3D pipeline, vertex matrices project points, rasterization trims triangles into fragments, and shaders compute surface reflectance from light vectors. Clean math separates dull plastic from convincing metal.\n\nFor honest reflections and glass, ray tracing fires beams backward through bounding volume hierarchies instead of flattening triangles. Paired with Fitts law and usability tests, scenes stay legible and calm.\n\nPhysically based shaders, hardware ray tracing, delta time animation, and WebGPU deliver worlds gliding at one hundred twenty frames per second. Inside VR headsets, every lost millisecond risks motion sickness.\n\nMastering Graphics and interaction fuses algebra, light physics, and respect for human perception across every rendered frame. That bright trail starts with Rasterization.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Exploring the Spectrum (Part 2), Prelinger Archives / Internet Archive, Public Domain · Three-dimensional-reconstruction-of-surface-nanoarchitecture-from-two-dimensional-datasets-2191-0855-4-3-S1.ogv — Boshkovikj V, Webb H, Pham V, Fluke C, Crawford R, Ivanova E (CC BY 2.0), via Wikimedia Commons · NASA Johnson Space Center VR Laboratory, Public Domain · NASA (APACHE - Spacewalking in Virtual Reality), Public Domain · NASA (jsc2025m000026_What’s_Behind_This_Door–Prototype_Immersive_Technologies), Public Domain · BadgersCP, CC0, via Wikimedia Commons · Morn, CC0, via Wikimedia Commons · Teewurzler, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/c17.en.mp4",
    "durationEn": 81.17,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 14.34,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 27.53,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 43.79,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.5,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 70.32,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "mobile": {
    "src": "/videos/campos/mobile.mp4",
    "captions": "/videos/campos/mobile.vtt",
    "captionsEn": "/videos/campos/mobile.en.vtt",
    "duration": 84.04,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.36,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.55,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 40.33,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.06,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 71.3,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Coloque um computador inteiro no bolso de um casaco e toda certeza de mesa desmorona. Não há tomada, não há ventoinha, a rede some no túnel e um dedo substitui o mouse.\n\nA obsessão por encolher eletrônica começou em rádios portáteis e culminou em placas sanduíche presas à bateria. Hoje Android e iOS erguem sandboxes rígidas para proteger cada miliwatt disponível.\n\nO Android clona aplicativos do Zygote na ART; o iOS roda sobre Darwin usando contagem de referências ARC. Ambos matam apps no fundo sem cerimônia, exigindo estado salvo e listas recicladas.\n\nNo elevador ou metrô, o sinal cai por minutos. Bancos SQLite embutidos, filas outbox idempotentes, testes em aparelho real, assinatura criptográfica e rollout gradual mantêm o aplicativo confiável.\n\nApps maduros tratam bateria, calor, rádio intermitente e tempo de quadro como orçamentos inegociáveis. Arquitetura offline first mantém listas respondendo a cento e vinte quadros por segundo longe do Wi Fi.\n\nCompreender Mobile é projetar software gentil com a bateria, resistente à queda de rede e firme sob o dedo. Tudo começa na pergunta Por que um smartphone é diferente.",
    "transcriptEn": "Slip a full computer into a jacket pocket and every desktop comfort vanishes. There is no wall outlet, no spinning fan, spotty tunnel radio, and only a thumb for precision.\n\nShrinking electronics began with pocket transistor radios and evolved into dense sandwich boards glued to flat batteries. Today Android and iOS build firm sandboxes guarding every scarce milliwatt.\n\nAndroid forks apps from Zygote into ART bytecode, while iOS rides Darwin with ARC reference counting. Both terminate background apps abruptly, forcing saved state and lean view recycling.\n\nElevators and subway tunnels erase connectivity for minutes. Embedded SQLite stores, idempotent outbox queues, real-device tests, cryptographic store signing, and staged rollouts protect user trust when bars disappear.\n\nGreat mobile teams treat battery life, skin temperature, flaky radios, and frame pacing as hard budgets. Offline first apps keep gliding at one hundred twenty frames per second everywhere.\n\nMobile computing means building software gentle on batteries, calm without signal, and crisp beneath human thumbs. Your journey starts with the block Why a smartphone is different.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Wikimedia Commons (1960s Transistor Radio), CC BY-SA 4.0 · Ezh3 metro train in a tunnel.webm — Анриал Путешествия (CC BY 3.0), via Wikimedia Commons · Glasgow Subway 2nd generation train.ogg — Pete (Public domain), via Wikimedia Commons · [Bay Area Rapid Transit] (1972), Prelinger Archives / Internet Archive, Public Domain · Skitterphoto, CC0, via Wikimedia Commons · Jan Helebrant, CC0, via Wikimedia Commons · Syced, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/mobile.en.mp4",
    "durationEn": 74.93,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 11.58,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 24.45,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 37.55,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.37,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 64.17,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "computacao-quantica": {
    "src": "/videos/campos/computacao-quantica.mp4",
    "captions": "/videos/campos/computacao-quantica.vtt",
    "captionsEn": "/videos/campos/computacao-quantica.en.vtt",
    "duration": 77.4,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 13.04,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 25.58,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.19,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 51.96,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 66.27,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Encolha um transístor até a escala atômica e elétrons começam a atravessar paredes sólidas. Diante desse limite, Richard Feynman perguntou se poderíamos computar usando a própria mecânica quântica.\n\nUm bit clássico vale zero ou um. Um qubit carrega amplitudes complexas que se reforçam ou se cancelam, enquanto o emaranhamento sincroniza pares sem burlar a velocidade da luz.\n\nPortas clássicas como AND destroem informação ao juntar entradas. Portas quânticas são giros unitários reversíveis na esfera de Bloch: Hadamard cria superposição e CNOT constrói interferência mensurável.\n\nNão existe paralelismo mágico universal. Grover acelera buscas de forma quadrática e Shor fatora inteiros ameaçando RSA, mas o ruído térmico apaga a fase rápido sem correção.\n\nCódigos de superfície e qLDPC combinam muitos qubits ruidosos em qubits lógicos estáveis. Enquanto o hardware amadurece, padrões pós quânticos como ML KEM e ML DSA blindam dados hoje.\n\nEstudar Computação quântica ensina exatamente o que muda, o que não muda e por que a interferência importa. Sua exploração começa no bloco Qubit e superposição.",
    "transcriptEn": "Shrink a silicon transistor down toward atomic spacing and electrons start tunneling straight through walls. Facing that barrier, Richard Feynman asked if machines could compute with quantum physics itself.\n\nClassical bits hold strictly zero or one. Qubits carry complex amplitudes that reinforce or cancel out, while entanglement links distant pairs without ever sending faster-than-light messages.\n\nClassical gates like AND erase history forever. Quantum gates perform reversible unitary rotations on the Bloch sphere: Hadamard sparks superposition while CNOT weaves interference you finally measure.\n\nNo magical infinite parallelism exists here. Grover speeds unsorted search quadratically and Shor factors integers threatening RSA, yet thermal noise erases fragile phase before long programs finish.\n\nSurface codes and qLDPC merge noisy physical elements into stable logical qubits. While labs mature hardware, NIST post-quantum standards like ML KEM and ML DSA defend secrets right now.\n\nQuantum computing teaches exactly what changes, what stays impossible, and why phase interference powers every genuine advantage. Your study opens with Qubits and superposition.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Exploring the Spectrum (Part 2), Prelinger Archives / Internet Archive, Public Domain · IBM Research (Quantum Computer Assembly), CC BY 3.0, via Wikimedia Commons · Wikimedia Commons (Quantum Key Distribution), CC BY 3.0 · Three-dimensional-reconstruction-of-surface-nanoarchitecture-from-two-dimensional-datasets-2191-0855-4-3-S1.ogv — Boshkovikj V, Webb H, Pham V, Fluke C, Crawford R, Ivanova E (CC BY 2.0), via Wikimedia Commons · Daderot, CC0, via Wikimedia Commons · Sakurai, domínio público, via Wikimedia Commons · National Institute of Standards and Technology, domínio público, via Wikimedia Commons · JavaFXpert, CC0, via Wikimedia Commons",
    "srcEn": "/videos/campos/computacao-quantica.en.mp4",
    "durationEn": 79.29,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 12.96,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 26.02,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 39.53,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 53.17,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 67.92,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  },
  "c15": {
    "src": "/videos/campos/c15.mp4",
    "captions": "/videos/campos/c15.vtt",
    "captionsEn": "/videos/campos/c15.en.vtt",
    "duration": 85.14,
    "chapters": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 15.99,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.9,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 43.66,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 58.44,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 73.44,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ],
    "transcript": "Acompanhe uma única tecla pressionada: luz no pixel, browser, pacote de rede, kernel do sistema e instruções binárias descem até elétrons virando portas no silício. Cada mistério agora se conecta.\n\nTeoria isolada não entrega software confiável. Chegar ao fim transforma trinta e dois campos em critério prático: escolher desenhos simples, medir gargalos reais e defender cada troca com clareza.\n\nEngenharia sólida empilha camadas com contratos limpos: lógica sobre física, sistemas sobre dados, serviços sobre rede. Quando algo quebra, você desce a pilha sabendo exatamente onde procurar.\n\nTrinta repositórios vazios não valem três sistemas rodando com testes e demo pública. RFCs curtas, decisões registradas em ADR, código aberto revisado e entrevistas estruturadas tornam seu domínio visível.\n\nFerramentas novas surgem toda estação, mas rigor técnico, ética, privacidade por desenho e depuração honesta nunca envelhecem. Entregue sistemas de ponta a ponta, meça impacto humano e siga curioso.\n\nNo Fechamento, o conhecimento estudado vira prova pública, responsabilidade e autonomia para seguir evoluindo sozinho. Seu próximo desafio começa no bloco Projeto final.",
    "transcriptEn": "Trace one single keystroke downward: glowing pixel, browser, network packet, kernel interrupt, and binary instruction dive until electrons flip gates etched in silicon. Every mystery connects at last.\n\nIsolated theory never ships dependable software. Reaching the end turns thirty two fields into steady judgment: favor simple architecture, measure real bottlenecks, and state every painful tradeoff clearly.\n\nSound engineering stacks clean contracts upward: logic atop physics, systems atop data, services atop networks. Whenever something breaks in production, you walk downward knowing precisely where to look.\n\nThirty idle repositories pale beside three live systems backed by tests and public demos. Crisp RFCs, architecture decision records, thoughtful open source reviews, and calm interviews prove true mastery.\n\nShiny tooling rotates every season, yet rigor, ethics, privacy by design, and honest debugging never expire. Ship end to end systems, measure real human impact, and keep questioning assumptions.\n\nClosing and mastery transforms everything studied into public proof, shared responsibility, and the autonomy to keep growing. Your next test begins at Final capstone project.",
    "voiceCredit": "Google Gemini TTS (Alnilam)",
    "archiveCredit": "Wikimedia Commons (Zoom Into a Microchip), CC BY 3.0 · Operator Toll Dialing: Teamwork (ca. ), Prelinger Archives / Internet Archive, Public Domain · NASA (jsc2019m00562_HistoricMCC_Timelapse_1), Public Domain · NASA (2018-10-31 - RS-25 Engine Test - 4K Full Duration), Public Domain · Arteries of New York City (1941), Prelinger Archives / Internet Archive, Public Domain · Daniel L. Lu, CC BY-SA 4.0, via Wikimedia Commons · Globalroamer, CC BY-SA 3.0, via Wikimedia Commons · New Zealand Railways, 1880 (Wikimedia Commons, domínio público) · MAUOSREEGU DAVMUR (Wikimedia Commons, CC0)",
    "srcEn": "/videos/campos/c15.en.mp4",
    "durationEn": 80.83,
    "chaptersEn": [
      {
        "key": "hook",
        "start": 0,
        "pt": "Abertura",
        "en": "Opening"
      },
      {
        "key": "promise",
        "start": 15.58,
        "pt": "A virada",
        "en": "The breakthrough"
      },
      {
        "key": "mechanism",
        "start": 29.31,
        "pt": "Por dentro",
        "en": "Under the hood"
      },
      {
        "key": "scale",
        "start": 42.91,
        "pt": "Escala e engenharia",
        "en": "Scale & craft"
      },
      {
        "key": "ai",
        "start": 56.63,
        "pt": "Hoje na prática",
        "en": "Today in practice"
      },
      {
        "key": "close",
        "start": 69.89,
        "pt": "Por onde começar",
        "en": "Where to start"
      }
    ]
  }
};
