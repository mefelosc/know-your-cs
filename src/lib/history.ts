import type { Locale } from './i18n';

export interface HistoryImage {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  creditUrl: string;
}

export interface HistoryVideo {
  youtubeId: string;
  title: string;
}

export interface HistorySection {
  year: string;
  title: string;
  /** Figura da seção (Commons, domínio público, só objetos/diagramas). */
  image?: HistoryImage;
  /** Vídeos da seção (YouTube verificado via oEmbed). */
  videos?: HistoryVideo[];
  /** Texto completo do capítulo. Parágrafos separados por \n\n. */
  text: string;
}

export interface HistoryText {
  kicker: string;
  title: string;
  lede: string;
  cover: HistoryImage;
  sections: HistorySection[];
}

/** Narrativa completa da página /historia (paridade pt/en: mesmos anos e ordem). */
export const HISTORY: Record<Locale, HistoryText> = {
  pt: {
    kicker: 'Do ábaco à máquina que aprende',
    title: 'História da computação',
    lede: 'Cinco milênios em dez capítulos: como contar virou calcular, calcular virou programar — e programar virou aprender. Cada capítulo explica por que a virada aconteceu, o que existia antes e o que ela destravou depois.',
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/ENIAC-changing_a_tube.jpg/960px-ENIAC-changing_a_tube.jpg',
      alt: 'Técnico trocando uma válvula do ENIAC',
      caption: 'Manutenção no ENIAC (1945): 17 mil válvulas, 30 toneladas — programar incluía lidar com o hardware.',
      credit: 'Foto do Exército dos EUA, domínio público, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:ENIAC-changing_a_tube.jpg'
    },
    sections: [
      {
        year: '≈3000 a.C.',
        title: 'Contar com as mãos, depois com contas',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Animation_of_traditional_division_%28%E5%B8%B0%E9%99%A4%E6%B3%95%29_on_a_5%2B2_abacus.gif',
          alt: 'Animação de divisão no soroban 5+2',
          caption: 'Divisão no soroban 5+2, passo a passo: cada conta deslocada é um passo do algoritmo — somar virou gesto repetível.',
          credit: 'CC0, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Animation_of_traditional_division_(%E5%B8%B0%E9%99%A4%E6%B3%95)_on_a_5%2B2_abacus.gif'
        },
        videos: [
          { youtubeId: 'zu5QvPHGU3Q', title: 'Informática - Aula 1 - A evolução dos computadores (UNIVESP)' }
        ],
        text: 'Imagine uma feira há 5 mil anos. Um comerciante precisa somar sacas de grão, mas os números passam de cabeça — então ele usa o corpo: dedos para unidades, pedrinhas para dezenas, marcas no barro para centenas. O ábaco nasce desse gesto. Na forma que chegou até nós — uma moldura com hastes e contas deslizantes — ele transforma aritmética em movimento: somar vira empurrar contas para cima, subtrair vira puxar de volta, e o vai-um do decimal vira um estalo físico que até criança escuta.\n\nA sacada não é a madeira, é a ideia: representar números fisicamente para operar sobre eles seguindo regras fixas, sem precisar “entender” o número. Isso é computação, na definição que atravessa este curso inteiro — seguir regras exatas sobre símbolos, mecanicamente. Gente, engrenagem ou chip tanto faz, desde que a regra seja cega e repetível. O ábaco nunca mais foi embora por isso: o soroban japonês ainda é ensinado em escolas porque treina exatamente essa disciplina — decompor conta grande em gestos pequenos e confiáveis.\n\nAntes do ábaco só havia memória e dedo, e conta grande era privilégio de escriba. Depois dele, o caminho estava traçado: no século XVII, Blaise Pascal constrói a Pascalina para ajudar o pai cobrador de impostos, e Gottfried Leibniz sonha com uma máquina de somar que liberte o homem da aritmética repetitiva. Eles trocam contas por engrenagens, mas a lógica é a mesma do feirante — e vai ficar valendo por 5 mil anos: toda vez que este roadmap falar de bits, portas lógicas ou registradores, é o ábaco voltando com outra roupa.'
      },
      {
        year: '1837',
        title: 'A máquina que não foi construída',
        image: {
          src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Hollerith_Punched_Card.jpg/960px-Hollerith_Punched_Card.jpg',
          alt: 'Cartão perfurado de Hollerith',
          caption: 'Cartão perfurado de Hollerith: dados e programa no mesmo pedaço de papel — furo é 1, sem furo é 0. A ideia veio do tear de Jacquard.',
          credit: 'Domínio público, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Hollerith_Punched_Card.jpg'
        },
        text: 'Em 1804, Joseph-Marie Jacquard automatiza o tear com cartões perfurados: onde há furo, o fio passa; onde não há, não passa. O padrão do tecido vira programa guardado em papel, separado da máquina. Herman Hollerith copia o truque para tabular o censo americano de 1890 — e a empresa dele, somada a outras, cresce até virar a IBM. Programa como objeto físico, independente do ferro: essa separação nasce no tecido, não no chip.\n\nÉ nesse clima que Charles Babbage, matemático inglês obcecado por tabelas sem erro, desenha primeiro a Máquina Diferencial (1822) e depois a Máquina Analítica (1837). Ela tinha tudo que um computador moderno tem: o armazém para guardar números (a memória), o moinho para operar sobre eles (o processador), entrada por cartões e saída impressa. Um século antes da eletrônica, a arquitetura já estava pronta — no papel. Por que nunca foi construída? Peças de latão com precisão de décimos de milímetro, custo altíssimo e um governo britânico que cansou de pagar. Babbage morreu em 1871 com protótipos parciais.\n\nMas a máquina teve sua programadora. Em 1843, Ada Lovelace traduz um artigo sobre a Analítica e anexa notas três vezes maiores que o texto — na Nota G, uma sequência de passos para calcular números de Bernoulli na máquina: o primeiro algoritmo da história escrito para um computador de propósito geral. E ela enxerga além do cálculo: se números podem representar notas musicais ou letras, diz ela, a máquina comporá música e desenhará. Hardware que manipula qualquer símbolo — a intuição que funda a computação como a conhecemos — nasce de uma mulher que nunca viu a máquina ligada.'
      },
      {
        year: '1936',
        title: 'O limite, no papel',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/2-state_3-symbol_Turing_Machine.png',
          alt: 'Diagrama de máquina de Turing de 2 estados e 3 símbolos',
          caption: 'Máquina de Turing de 2 estados e 3 símbolos: fita, cabeçote e tabela de regras — o computador inteiro, num desenho de 1936.',
          credit: 'Domínio público, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:2-state_3-symbol_Turing_Machine.png'
        },
        text: 'Em 1900, o matemático David Hilbert desafia o mundo: existe um procedimento mecânico que decide se qualquer afirmação matemática é verdadeira? É o chamado problema da decisão. Em 1936, um jovem de 23 anos responde que não — e, para provar, inventa o computador antes que ele exista. Alan Turing descreve uma máquina imaginária ridiculamente simples: uma fita infinita dividida em casas, um cabeçote que lê, escreve e anda para os lados seguindo uma tabelinha de regras. Só isso. E então ele mostra duas coisas enormes.\n\nPrimeiro, que essa maquininha de papel faz tudo que qualquer computador faz: se algo é computável, a máquina de Turing computa. Quando você ouvir “Turing-completo” neste curso — sobre Python, C, até planilha com macros — significa exatamente isso: equivale à maquininha de 1936. Segundo, que nem tudo é computável: o famoso problema da parada prova que nenhum programa pode prever, para todo programa, se ele termina ou trava. Antes de existir o computador, já existiam a sua teoria e o seu limite. No mesmo ano, Alonzo Church chega ao mesmo resultado por outro caminho, o cálculo lambda — que décadas depois vai inspirar as linguagens funcionais.\n\nA história boa vem depois: na Segunda Guerra, Turing vai para Bletchley Park e aplica a teoria para quebrar a cifra Enigma, com as máquinas Bombe e a experiência acumulada dos criptógrafos poloneses. Estima-se que o trabalho tenha encurtado a guerra em anos. Ele morre em 1954, sem ver o campo que fundou. Guarde a moral que volta no roadmap inteiro: teoria não é enfeite — ela diz, de antemão, o que nem adianta tentar programar.'
      },
      {
        year: '1946',
        title: 'Uma sala inteira para calcular',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/1/16/Classic_shot_of_the_ENIAC.jpg',
          alt: 'O ENIAC no Moore School em 1946',
          caption: 'O ENIAC no Moore School (1946): 17 mil válvulas, 30 toneladas — programar era plugar fios e girar chaves.',
          credit: 'Foto do Exército dos EUA, domínio público, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Classic_shot_of_the_ENIAC.jpg'
        },
        videos: [
          { youtubeId: 'r2SCpzXqmP8', title: 'ENIAC em 1946 — filmagem de época (Hagley)' },
          { youtubeId: 'dy0wpDfnpzo', title: 'A história do ENIAC (TecMundo)' }
        ],
        text: 'A guerra precisa de tabelas de tiro de artilharia, e gente calculando à mão — na época, “computador” ainda era profissão, muitas vezes feminina — não dá vazão. O exército americano financia então o ENIAC, na Universidade da Pensilvânia: 17 mil válvulas, 167 m², 30 toneladas, 5 mil somas por segundo. Ele é apresentado em 1946 calculando trajetórias. Programar o ENIAC era literalmente plugar fios e girar chaves, e quem dominava esse ritual era o grupo conhecido como ENIAC Six — seis programadoras que a história demorou décadas a creditar.\n\nSó que válvula queima, esquenta e ocupa armário. Pior: cada problema novo exigia refiação manual. A virada conceitual sai em 1945, no relatório sobre o sucessor EDVAC, associado a John von Neumann: a arquitetura de programa armazenado. Instruções e dados moram na mesma memória, escritos na mesma linguagem de zeros e uns. Trocar de programa vira trocar o conteúdo da memória, não os fios. É por isso que hoje você baixa um app em vez de soldar um aparelho novo — e é por isso que vírus existe: se código é dado, dado malicioso pode virar código.\n\nEsse desenho — CPU, memória, entrada e saída — vale até hoje e atende pelo nome de arquitetura de von Neumann. Os britânicos ligam em 1948 o Manchester Baby, primeiro programa armazenado a rodar de verdade; os americanos vêm com EDVAC e UNIVAC, que em 1952 prevê o resultado da eleição na TV. O computador sai do laboratório de guerra e vira promessa comercial. Falta só uma coisa: parar de queimar válvula.'
      },
      {
        year: '1947–1958',
        title: 'O dedo mindinho',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Replica-of-first-transistor.jpg',
          alt: 'Réplica do primeiro transistor do Bell Labs',
          caption: 'Réplica do primeiro transistor (Bell Labs, 1947): a torneirinha de corrente que aposentou a válvula — sem peça móvel, sem calor.',
          credit: 'Domínio público, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Replica-of-first-transistor.jpg'
        },
        text: 'Em dezembro de 1947, no Bell Labs, John Bardeen, Walter Brattain e William Shockley demonstram o transistor: um pedacinho de germânio (depois silício) que funciona como torneira de corrente — com um sinal pequeno na base, ele abre ou fecha a passagem de um sinal maior. É um interruptor sem peça móvel, que não esquenta como válvula, não queima a cada mil horas e cabe na ponta do dedo. A válvula tinha sido o calcanhar do ENIAC; o transistor aposenta a válvula em uma década.\n\nO passo seguinte é juntar os interruptores. Em 1958, Jack Kilby, na Texas Instruments, monta vários componentes num único pedaço de germânio; em 1959, Robert Noyce, na Fairchild, faz o mesmo no silício com processo imprimível — nasce o circuito integrado. Em 1965, Gordon Moore observa que o número de transistores por chip dobra a cada dois anos, e a frase vira profecia auto-cumprida: a indústria passa a correr atrás dela. Dezenas viram milhares, milhares viram bilhões. A máquina encolhe; o software engorda.\n\nO efeito prático: mainframes IBM e minicomputadores DEC saem do bunker militar e entram em empresas e universidades, e linguagens como Fortran, COBOL e C dão às pessoas normais acesso à máquina. Quando este roadmap falar de portas lógicas, é transistor que você está empilhando; quando falar de Lei de Moore acabando, é dessa festa de 60 anos cobrando a conta da física. Tudo que vem depois — PC, web, celular — é consequência direta de o interruptor ter ficado microscópico e barato.'
      },
      {
        year: '1969',
        title: 'Software que não podia falhar',
        image: {
          src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Agc_view.jpg/960px-Agc_view.jpg',
          alt: 'O Apollo Guidance Computer',
          caption: 'O Apollo Guidance Computer: 72 KB costurados à mão levaram gente à Lua — e o alarme 1202 provou que o software aguentava.',
          credit: 'NASA, domínio público, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Agc_view.jpg'
        },
        text: 'Em julho de 1969, o módulo lunar desce com um computador de bordo de 72 KB de memória e programa costurado fio a fio — a rope memory da NASA, tecida à mão em fábrica. No meio da descida, o alarme 1202 dispara: sobrecarga de dados do radar. O software, liderado por Margaret Hamilton no MIT, prioriza a tarefa crítica e larga o resto — pousa. Hamilton tinha cunhado o termo “engenharia de software” justamente para dar à programação a dignidade de disciplina de engenharia, com testes, revisão e tolerância a falha. Naquele dia, a expressão deixou de ser provocação e virou currículo.\n\nNo mesmo ano, quase sem manchete, nasce a outra metade do mundo moderno. Em 29 de outubro de 1969, a ARPANET transmite as primeiras letras entre a UCLA e Stanford — a rede cai no meio do “LOGIN”, e só o “LO” chega. Era um experimento de comutação de pacotes, ideia de Paul Baran e Donald Davies posta em prática: em vez de uma linha dedicada por conversa, como no telefone, cada mensagem é fatiada em pacotes que viajam por rotas independentes e se remontam no destino. Se um nó cai, os pacotes desviam. Rede feita para sobreviver a falha — filha da Guerra Fria, mãe da internet.\n\nPor que 1969 importa tanto? Porque os dois gargalos estouram juntos: o software vira o item mais caro e mais arriscado do sistema, e as máquinas começam a conversar entre si. Daqui para frente, neste roadmap, sistemas operacionais, redes e engenharia de software andam grudados — e a pergunta deixa de ser “a máquina calcula?” para ser “o sistema aguenta o mundo real?”'
      },
      {
        year: '1971–1981',
        title: 'O computador na mesa',
        image: {
          src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2019-08-04_Altair_8800_Computer.jpg/960px-2019-08-04_Altair_8800_Computer.jpg',
          alt: 'Altair 8800',
          caption: 'Altair 8800 (1975): o computador que cabia na mesa — programado por chavinhas, adorado por hobbistas, pai do PC.',
          credit: 'Via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:2019-08-04_Altair_8800_Computer.jpg'
        },
        text: 'Em 1971, a Intel — procurada para fazer chips de calculadora — entrega o 4004: uma CPU inteira de 4 bits num chip do tamanho de unha, obra de Ted Hoff, Federico Faggin e Stan Mazor. Pela primeira vez, o “cérebro” é um componente comprável. Em 1975, a capa da Popular Electronics anuncia o Altair 8800, kit de montar que se programa por chavinhas; dois garotos, Paul Allen e Bill Gates, escrevem um BASIC para ele e fundam a Microsoft. O computador sai do bunker e vira hobby — e hobby vira indústria.\n\nA sequência é veloz: Apple I e II (1976–77) de Jobs e Wozniak põem cor e simplicidade na sala; a VisiCalc (1979), primeira planilha, dá ao PC um motivo de existir no escritório — gente comprava o computador por causa do programa; o IBM PC (1981), com DOS da Microsoft, carimba o padrão aberto que clone chinês nenhum vai largar. Em paralelo, no Xerox PARC, nasce a interface gráfica com mouse, janelas e ícones — que a Apple vai popularizar no Macintosh. O padrão se repete: peça barata, abstração nova, público dez vezes maior.\n\nRepare no que muda para você, estudante: software vira produto e profissão — surgem programador contratado, licença, pirataria, manual. E a máquina que antes se pedia permissão para usar de madrugada passa a responder na hora, na sua mesa. Sistemas operacionais, compiladores, banco de dados pessoal: quase todo o “Core” deste roadmap nasce para domar essa intimidade nova entre pessoa e máquina.'
      },
      {
        year: '1991',
        title: 'A web e o pinguim',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/NCSA_Mosaic_Browser_Screenshot.png',
          alt: 'Navegador NCSA Mosaic',
          caption: 'NCSA Mosaic (1993): o navegador que pôs imagem e clique na web — publicar virou ato de qualquer um, sem pedir licença.',
          credit: 'CC0, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:NCSA_Mosaic_Browser_Screenshot.png'
        },
        text: 'No fim dos anos 1980, Tim Berners-Lee, físico no CERN, se irrita com um problema mundano: os documentos do laboratório vivem em máquinas diferentes e ninguém acha nada. Entre 1989 e 1990 ele propõe e implementa a trinca que resolve isso — URL para endereçar, HTTP para buscar, HTML para ligar um documento no outro — e em 1991 a World Wide Web é aberta ao mundo. A sacada não é técnica, é social: qualquer um pode publicar sem pedir licença, e link quebrado é tolerado. A rede que punia o erro vira a rede que cresce com o erro. Mosaic e Netscape vêm depois e põem imagem e clique na frente de todo mundo.\n\nNo mesmo ano, do outro lado do mapa, um estudante finlandês de 21 anos escreve no grupo comp.os.minix que está fazendo um sistema operacional “só como hobby”. Linus Torvalds libera o Linux com licença GPL, e ele se encaixa como tampa no caldeirão GNU — o projeto de Richard Stallman, que já tinha compilador, editor e ferramentas, mas não tinha kernel pronto. Resultado: um sistema completo, livre e de qualidade profissional, que qualquer um pode estudar, modificar e redistribuir.\n\nJunte as duas peças e você tem o chão deste roadmap: informação como bem comum e sistema operacional como bem comum. Quase todo servidor que você vai operar, todo tutorial que vai seguir e toda ferramenta que vai instalar roda sobre essa dupla. E o modelo mental fica: protocolo aberto + implementação livre = ecossistema que ninguém sozinho controla — e que por isso mesmo ninguém sozinho consegue matar.'
      },
      {
        year: '2007',
        title: 'O computador no bolso',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/IPhone_%28Original%29_von_Apple_mit_8GB.png',
          alt: 'iPhone original de 2007',
          caption: 'O iPhone original (2007): telefone, música e internet num objeto só — bilhões entraram na rede pelo bolso.',
          credit: 'CC0, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:IPhone_(Original)_von_Apple_mit_8GB.png'
        },
        text: 'Em janeiro de 2007, Steve Jobs apresenta o iPhone como três aparelhos em um — telefone, tocador de música e navegador de internet — e em junho ele chega às lojas. O Android, do Google, vem em 2008, e a loja de aplicativos transforma programa em compra de um toque. De repente, bilhões de pessoas que nunca tiveram PC entram na rede com câmera, GPS e sensores no bolso. O computador deixa de ser o destino e vira o caminho: você não “vai ao computador”, você vive dentro dele.\n\nPara atender todo mundo, o tempo todo, a computação vira nuvem. A Amazon, que tinha datacenters ociosos depois do Natal, aluga pedaços deles a partir de 2006 — S3 para guardar arquivos, EC2 para alugar máquinas por hora. Google e Microsoft seguem. O que antes era comprar servidor passa a ser chamar API: escala elástica, conta por uso, falha tratada como rotina. Redes móveis 3G e depois 4G fecham o circuito, levando banda larga para a rua, o ônibus e a roça.\n\nO preço dessa conveniência aparece no roadmap como matéria obrigatória: sistemas distribuídos, segurança, privacidade e banco de dados em escala planetária. Cada foto que você envia atravessa consenso, replicação e criptografia antes de voltar como “enviado”. O celular parece simples porque uma cidade inteira de máquinas invisíveis trabalha para ele parecer simples.'
      },
      {
        year: 'Hoje',
        title: 'A máquina que aprende',
        image: {
          src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Mark_I_Perceptron%2C_Figure_2_of_operator%27s_manual.png/960px-Mark_I_Perceptron%2C_Figure_2_of_operator%27s_manual.png',
          alt: 'Mark I Perceptron, figura do manual do operador',
          caption: 'O Mark I Perceptron (figura do manual do operador): o neurônio artificial que aprendeu a classificar — 1958, sem dados nem força bruta para ir longe.',
          credit: 'Domínio público, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron%2C_Figure_2_of_operator%27s_manual.png'
        },
        text: 'Até aqui, programar era escrever regras: se isso, faça aquilo. O capítulo atual inverte a seta — em vez de receber regras, a máquina extrai padrões de dados. A receita é antiga: em 1958, Frank Rosenblatt já demonstrava o Perceptron, um neurônio artificial que aprendia a classificar; faltavam dados e força bruta, e o campo passou por invernos de descrédito. O degelo vem em 2012, quando a rede AlexNet esmaga a competição de visão computacional usando GPUs — de repente, dado abundante mais placa de vídeo vira inteligência prática: reconhecer voz, rosto, traduzir idioma.\n\nO segundo salto é de linguagem. Em 2017, o artigo “Attention Is All You Need” apresenta o Transformer, arquitetura que aprende relações entre palavras em paralelo e escala bem com mais dados e mais parâmetros. Dela descendem os grandes modelos de linguagem, que escrevem texto, código e resumo convincentes porque comprimiram fatias enormes da escrita humana. Note a rima com Ada Lovelace: a pergunta dela — máquinas podem criar? — volta agora como debate diário, com direito a pânico moral e euforia de vendedor.\n\nE é aqui que este roadmap se posiciona com honestidade: aprendizado de máquina é o ponto de chegada, não o ponto de partida. Sem álgebra, estatística, algoritmos, sistemas e dados bem entendidos, IA vira apertar botão alheio. Com a base, vira superpoder — inclusive para apontar os limites: modelo alucina, reproduz viés do dado e não sabe quando não sabe. Turing avisou em 1936 que limites existem; este capítulo pede que você conheça os atuais antes de prometer o futuro.'
      }
    ]
  },
  en: {
    kicker: 'From the abacus to the learning machine',
    title: 'History of computing',
    lede: 'Five millennia in ten chapters: how counting became calculating, calculating became programming — and programming became learning. Each chapter explains why the turning point happened, what came before, and what it unlocked next.',
    cover: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/ENIAC-changing_a_tube.jpg/960px-ENIAC-changing_a_tube.jpg',
      alt: 'Technician replacing an ENIAC vacuum tube',
      caption: 'Maintaining ENIAC (1945): 17,000 tubes, 30 tons — programming meant dealing with hardware.',
      credit: 'U.S. Army photo, public domain, via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:ENIAC-changing_a_tube.jpg'
    },
    sections: [
      {
        year: '≈3000 BC',
        title: 'Counting on fingers, then on beads',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Animation_of_traditional_division_%28%E5%B8%B0%E9%99%A4%E6%B3%95%29_on_a_5%2B2_abacus.gif',
          alt: 'Division animation on the 5+2 soroban',
          caption: 'Division on the 5+2 soroban, step by step: every shifted bead is one algorithm step — adding became repeatable gesture.',
          credit: 'CC0, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Animation_of_traditional_division_(%E5%B8%B0%E9%99%A4%E6%B3%95)_on_a_5%2B2_abacus.gif'
        },
        videos: [
          { youtubeId: 'O5nskjZ_GoI', title: 'Early Computing: Crash Course Computer Science #1' }
        ],
        text: 'Picture a marketplace 5,000 years ago. A merchant must add up sacks of grain, but the numbers overflow the head — so he reaches for the body: fingers for units, pebbles for tens, marks in clay for hundreds. The abacus is born from that gesture. In the form that reached us — a frame with rods and sliding beads — it turns arithmetic into motion: adding becomes pushing beads up, subtracting becomes pulling them back, and the decimal carry becomes a physical click even a child can hear.\n\nThe trick is not the wood, it is the idea: representing numbers physically so you can operate on them by fixed rules, without needing to “understand” the number. That is computing, in the definition that runs through this entire course — following exact rules over symbols, mechanically. People, gears or chips, it makes no difference, as long as the rule is blind and repeatable. That is why the abacus never left: the Japanese soroban is still taught in schools because it trains exactly that discipline — breaking a big sum into small, trustworthy gestures.\n\nBefore the abacus there were only memory and fingers, and big arithmetic belonged to scribes. After it, the road was set: in the 17th century, Blaise Pascal builds the Pascaline to help his tax-collector father, and Gottfried Leibniz dreams of an adding machine that frees people from repetitive arithmetic. They swap beads for gears, but the logic is the same as the merchant’s — and it stays valid for 5,000 years: every time this roadmap talks about bits, logic gates or registers, it is the abacus coming back in a new outfit.'
      },
      {
        year: '1837',
        title: 'The machine that was never built',
        image: {
          src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Hollerith_Punched_Card.jpg/960px-Hollerith_Punched_Card.jpg',
          alt: 'Hollerith punched card',
          caption: 'Hollerith punched card: data and program on the same piece of paper — hole is 1, no hole is 0. The idea came from the Jacquard loom.',
          credit: 'Public domain, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Hollerith_Punched_Card.jpg'
        },
        text: 'In 1804, Joseph-Marie Jacquard automates the loom with punched cards: where there is a hole, the thread passes; where there is none, it does not. The fabric pattern becomes a program stored on paper, separate from the machine. Herman Hollerith copies the trick to tabulate the 1890 US census — and his company, merged with others, grows into IBM. Programs as physical objects, independent of the iron: that separation is born in cloth, not in silicon.\n\nIn that climate, Charles Babbage, an English mathematician obsessed with error-free tables, designs first the Difference Engine (1822) and then the Analytical Engine (1837). It had everything a modern computer has: the store for numbers (memory), the mill for operating on them (the processor), card input and printed output. A century before electronics, the architecture was ready — on paper. Why was it never built? Brass parts machined to fractions of a millimeter, enormous cost, and a British government tired of paying. Babbage died in 1871 with partial prototypes.\n\nBut the machine found its programmer. In 1843, Ada Lovelace translates an article about the Engine and appends notes three times longer than the text — in Note G, a sequence of steps to compute Bernoulli numbers on the machine: the first algorithm in history written for a general-purpose computer. And she sees past calculation: if numbers can stand for musical notes or letters, she says, the machine will compose music and draw. Hardware manipulating any symbol — the intuition that founds computing as we know it — comes from a woman who never saw the machine switched on.'
      },
      {
        year: '1936',
        title: 'The limit, on paper',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/2-state_3-symbol_Turing_Machine.png',
          alt: 'Diagram of a 2-state, 3-symbol Turing machine',
          caption: 'A 2-state, 3-symbol Turing machine: tape, head and rule table — the whole computer, in one 1936 drawing.',
          credit: 'Public domain, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:2-state_3-symbol_Turing_Machine.png'
        },
        text: 'In 1900, mathematician David Hilbert challenges the world: is there a mechanical procedure that decides whether any mathematical statement is true? That is the decision problem. In 1936, a 23-year-old answers no — and to prove it, invents the computer before it exists. Alan Turing describes an imaginary machine of ridiculous simplicity: an infinite tape split into cells, a head that reads, writes and moves sideways following a little rule table. That is all. And then he shows two enormous things.\n\nFirst, that this paper machine does everything any computer does: if something is computable, the Turing machine computes it. Whenever you hear “Turing-complete” in this course — about Python, C, even macro-powered spreadsheets — it means exactly this: equivalent to the 1936 machine. Second, that not everything is computable: the famous halting problem proves no program can predict, for every program, whether it finishes or hangs. Before computers existed, their theory already did — and so did their limit. In the same year, Alonzo Church reaches the same result by another road, the lambda calculus — which decades later inspires functional languages.\n\nThe good story comes later: in World War II, Turing goes to Bletchley Park and applies the theory to break the Enigma cipher, with the Bombe machines and the accumulated work of Polish cryptographers. The work is estimated to have shortened the war by years. He dies in 1954, without seeing the field he founded. Keep the moral that returns through the whole roadmap: theory is not decoration — it tells you in advance what is not even worth trying to program.'
      },
      {
        year: '1946',
        title: 'A whole room to compute',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/1/16/Classic_shot_of_the_ENIAC.jpg',
          alt: 'ENIAC at the Moore School in 1946',
          caption: 'ENIAC at the Moore School (1946): 17,000 tubes, 30 tons — programming meant plugging wires and turning dials.',
          credit: 'U.S. Army photo, public domain, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Classic_shot_of_the_ENIAC.jpg'
        },
        videos: [
          { youtubeId: 'r2SCpzXqmP8', title: 'ENIAC in 1946 — original footage (Hagley)' },
          { youtubeId: 'LN0ucKNX0hc', title: 'Electronic Computing: Crash Course Computer Science #2' }
        ],
        text: 'The war needs artillery firing tables, and humans calculating by hand — at the time, “computer” was still a job title, often held by women — cannot keep up. The US Army funds ENIAC at the University of Pennsylvania: 17,000 vacuum tubes, 167 m², 30 tons, 5,000 additions per second. It is unveiled in 1946 computing trajectories. Programming ENIAC meant literally plugging wires and turning dials, and the masters of that ritual were the group known as the ENIAC Six — six programmers whom history took decades to credit.\n\nBut tubes burn out, run hot and fill cabinets. Worse: every new problem demanded manual rewiring. The conceptual breakthrough arrives in 1945, in the report on the EDVAC successor associated with John von Neumann: the stored-program architecture. Instructions and data live in the same memory, written in the same language of zeros and ones. Switching programs becomes swapping memory contents, not wires. That is why today you download an app instead of soldering a new device — and why viruses exist: if code is data, malicious data can become code.\n\nThat blueprint — CPU, memory, input and output — holds to this day under the name von Neumann architecture. The British switch on the Manchester Baby in 1948, the first stored program to actually run; the Americans follow with EDVAC and UNIVAC, which in 1952 predicts the election result on TV. The computer leaves the war lab and becomes a commercial promise. Only one thing is missing: stop burning out tubes.'
      },
      {
        year: '1947–1958',
        title: 'The fingertip',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Replica-of-first-transistor.jpg',
          alt: 'Replica of the first Bell Labs transistor',
          caption: 'Replica of the first transistor (Bell Labs, 1947): the current faucet that retired the tube — no moving parts, no heat.',
          credit: 'Public domain, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Replica-of-first-transistor.jpg'
        },
        text: 'In December 1947, at Bell Labs, John Bardeen, Walter Brattain and William Shockley demonstrate the transistor: a speck of germanium (later silicon) that works as a current faucet — a small signal at the base opens or closes the passage of a larger one. It is a switch with no moving parts, which does not glow like a tube, does not burn out every thousand hours, and fits on a fingertip. The tube had been ENIAC’s heel; the transistor retires the tube within a decade.\n\nThe next step is packing the switches together. In 1958, Jack Kilby at Texas Instruments assembles several components on a single germanium slab; in 1959, Robert Noyce at Fairchild does the same in silicon with a printable process — the integrated circuit is born. In 1965, Gordon Moore observes that transistors per chip double every couple of years, and the remark becomes a self-fulfilling prophecy: the industry starts chasing it. Dozens become thousands, thousands become billions. Machines shrink; software fattens.\n\nThe practical effect: IBM mainframes and DEC minicomputers leave the military bunker for companies and universities, and languages like Fortran, COBOL and C give ordinary people access to the machine. When this roadmap talks about logic gates, it is transistors you are stacking; when it talks about Moore’s law ending, it is this 60-year party meeting the bill of physics. Everything after — PC, web, phone — follows directly from the switch becoming microscopic and cheap.'
      },
      {
        year: '1969',
        title: 'Software that could not fail',
        image: {
          src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Agc_view.jpg/960px-Agc_view.jpg',
          alt: 'The Apollo Guidance Computer',
          caption: 'The Apollo Guidance Computer: 72 KB hand-woven took people to the Moon — and alarm 1202 proved the software held.',
          credit: 'NASA, public domain, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Agc_view.jpg'
        },
        text: 'In July 1969, the lunar module descends with an onboard computer of 72 KB of memory and hand-woven programs — NASA’s rope memory, woven by hand in a factory. Mid-descent, alarm 1202 fires: radar data overload. The software, led by Margaret Hamilton at MIT, prioritizes the critical task and drops the rest — it lands. Hamilton had coined the term “software engineering” precisely to give programming the dignity of an engineering discipline, with testing, review and fault tolerance. That day, the phrase stopped being provocation and became curriculum.\n\nIn the same year, almost without headlines, the other half of the modern world is born. On October 29, 1969, the ARPANET transmits its first letters between UCLA and Stanford — the network crashes mid-“LOGIN”, and only “LO” arrives. It was a packet-switching experiment, the idea of Paul Baran and Donald Davies put into practice: instead of one dedicated line per conversation, as in telephony, each message is sliced into packets traveling by independent routes and reassembled at the destination. If one node falls, packets route around it. A network built to survive failure — a daughter of the Cold War, mother of the internet.\n\nWhy does 1969 matter so much? Because both bottlenecks burst together: software becomes the system’s most expensive and riskiest item, and machines start talking to each other. From here on, in this roadmap, operating systems, networks and software engineering move together — and the question stops being “does the machine compute?” and becomes “does the system survive the real world?”'
      },
      {
        year: '1971–1981',
        title: 'The computer on the desk',
        image: {
          src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2019-08-04_Altair_8800_Computer.jpg/960px-2019-08-04_Altair_8800_Computer.jpg',
          alt: 'Altair 8800',
          caption: 'Altair 8800 (1975): the computer that fit on a desk — programmed with toggle switches, loved by hobbyists, father of the PC.',
          credit: 'Via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:2019-08-04_Altair_8800_Computer.jpg'
        },
        text: 'In 1971, Intel — asked to make calculator chips — delivers the 4004: an entire 4-bit CPU on a fingernail-sized chip, the work of Ted Hoff, Federico Faggin and Stan Mazor. For the first time, the “brain” is a buyable component. In 1975, the cover of Popular Electronics announces the Altair 8800, a build-it-yourself kit programmed with toggle switches; two kids, Paul Allen and Bill Gates, write a BASIC for it and found Microsoft. The computer leaves the bunker and becomes a hobby — and hobby becomes industry.\n\nWhat follows is fast: Apple I and II (1976–77) from Jobs and Wozniak put color and simplicity in the living room; VisiCalc (1979), the first spreadsheet, gives the PC a reason to exist in the office — people bought the computer because of the program; the IBM PC (1981), with Microsoft’s DOS, stamps the open standard no clone will abandon. In parallel, at Xerox PARC, the graphical interface with mouse, windows and icons is born — which Apple will popularize with the Macintosh. The pattern repeats: cheap part, new abstraction, ten times the audience.\n\nNotice what changes for you as a student: software becomes a product and a profession — hired programmers, licenses, piracy, manuals appear. And the machine you once needed midnight permission to use answers instantly, on your desk. Operating systems, compilers, personal databases: almost the entire “Core” of this roadmap is born to tame this new intimacy between person and machine.'
      },
      {
        year: '1991',
        title: 'The web and the penguin',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/NCSA_Mosaic_Browser_Screenshot.png',
          alt: 'NCSA Mosaic browser',
          caption: 'NCSA Mosaic (1993): the browser that put images and clicks on the web — publishing became anyone’s act, no permission asked.',
          credit: 'CC0, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:NCSA_Mosaic_Browser_Screenshot.png'
        },
        text: 'In the late 1980s, Tim Berners-Lee, a physicist at CERN, is annoyed by a mundane problem: lab documents live on different machines and nobody finds anything. Between 1989 and 1990 he proposes and implements the trio that fixes it — URL for addressing, HTTP for fetching, HTML for linking one document to another — and in 1991 the World Wide Web opens to the world. The insight is not technical, it is social: anyone can publish without asking permission, and broken links are tolerated. The network that punished errors becomes the network that grows with errors. Mosaic and Netscape come later and put images and clicks in front of everyone.\n\nIn the same year, across the map, a 21-year-old Finnish student posts on comp.os.minix that he is making an operating system “just as a hobby”. Linus Torvalds releases Linux under the GPL, and it fits like a lid on the GNU pot — Richard Stallman’s project, which already had a compiler, an editor and tools, but no finished kernel. The result: a complete, free, professional-grade system anyone can study, modify and redistribute.\n\nPut the two pieces together and you have the floor of this roadmap: information as commons and operating system as commons. Nearly every server you will operate, every tutorial you will follow and every tool you will install runs on that pair. And the mental model sticks: open protocol plus free implementation equals an ecosystem nobody alone controls — and therefore nobody alone can kill.'
      },
      {
        year: '2007',
        title: 'The computer in the pocket',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/IPhone_%28Original%29_von_Apple_mit_8GB.png',
          alt: 'Original 2007 iPhone',
          caption: 'The original iPhone (2007): phone, music and internet in one object — billions joined the network through their pocket.',
          credit: 'CC0, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:IPhone_(Original)_von_Apple_mit_8GB.png'
        },
        text: 'In January 2007, Steve Jobs introduces the iPhone as three devices in one — phone, music player and internet browser — and in June it reaches stores. Google’s Android follows in 2008, and the app store turns programs into one-tap purchases. Suddenly, billions who never owned a PC join the network with a camera, GPS and sensors in their pocket. The computer stops being the destination and becomes the path: you do not “go to the computer”, you live inside it.\n\nTo serve everyone, all the time, computing becomes cloud. Amazon, sitting on idle datacenters after Christmas, starts renting slices of them from 2006 — S3 for storing files, EC2 for renting machines by the hour. Google and Microsoft follow. What used to be buying servers becomes calling APIs: elastic scale, pay-per-use, failure handled as routine. 3G and later 4G mobile networks close the loop, taking broadband to the street, the bus and the countryside.\n\nThe price of that convenience shows up in the roadmap as required subjects: distributed systems, security, privacy and planetary-scale databases. Every photo you send crosses consensus, replication and encryption before coming back as “sent”. The phone looks simple because an entire invisible city of machines works to make it look simple.'
      },
      {
        year: 'Today',
        title: 'The machine that learns',
        image: {
          src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Mark_I_Perceptron%2C_Figure_2_of_operator%27s_manual.png/960px-Mark_I_Perceptron%2C_Figure_2_of_operator%27s_manual.png',
          alt: 'Mark I Perceptron, figure from the operator’s manual',
          caption: 'The Mark I Perceptron (operator’s manual figure): the artificial neuron that learned to classify — 1958, without the data or brute force to go far.',
          credit: 'Public domain, via Wikimedia Commons',
          creditUrl: 'https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron%2C_Figure_2_of_operator%27s_manual.png'
        },
        text: 'Until now, programming meant writing rules: if this, do that. The current chapter flips the arrow — instead of receiving rules, the machine extracts patterns from data. The recipe is old: in 1958, Frank Rosenblatt already demonstrated the Perceptron, an artificial neuron that learned to classify; data and brute force were missing, and the field went through winters of discredit. The thaw arrives in 2012, when the AlexNet network crushes the computer-vision contest using GPUs — suddenly, abundant data plus graphics cards becomes practical intelligence: recognizing speech, faces, translating languages.\n\nThe second leap is language. In 2017, the paper “Attention Is All You Need” introduces the Transformer, an architecture that learns relationships between words in parallel and scales well with more data and more parameters. From it descend the large language models, which write convincing text, code and summaries because they compressed huge slices of human writing. Note the rhyme with Ada Lovelace: her question — can machines create? — returns now as daily debate, complete with moral panic and salesman hype.\n\nAnd this is where this roadmap positions itself honestly: machine learning is the destination, not the starting point. Without algebra, statistics, algorithms, systems and well-understood data, AI becomes pressing someone else’s button. With the foundation, it becomes a superpower — including for spotting the limits: models hallucinate, reproduce dataset bias and do not know when they do not know. Turing warned in 1936 that limits exist; this chapter asks you to know the current ones before promising the future.'
      }
    ]
  }
};

export function getHistory(locale: Locale): HistoryText {
  return HISTORY[locale];
}
