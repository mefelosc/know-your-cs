import type { Locale } from './i18n';

export interface HistorySection {
  year: string;
  title: string;
  text: string;
}

export interface HistoryText {
  kicker: string;
  title: string;
  lede: string;
  sections: HistorySection[];
}

/** Narrativa completa da página /historia (paridade pt/en: mesmos anos e ordem). */
export const HISTORY: Record<Locale, HistoryText> = {
  pt: {
    kicker: 'Do ábaco à máquina que aprende',
    title: 'História da computação',
    lede: 'Cinco milênios em dez capítulos: como contar virou calcular, calcular virou programar — e programar virou aprender.',
    sections: [
      {
        year: '≈3000 a.C.',
        title: 'Contar com as mãos, depois com contas',
        text: 'O ábaco transforma aritmética em movimento: somar vira deslizar peças. A ideia central já está lá — representar números fisicamente para operar sobre eles — e nunca mais vai embora.'
      },
      {
        year: '1837',
        title: 'A máquina que não foi construída',
        text: 'Charles Babbage desenha a Máquina Analítica: memória, processador, entrada e saída — a arquitetura de todo computador moderno, um século antes da eletrônica. Ada Lovelace escreve para ela um algoritmo e enxerga além dos números: máquinas manipulando qualquer símbolo.'
      },
      {
        year: '1936',
        title: 'O limite, no papel',
        text: 'Alan Turing descreve uma máquina imaginária e prova que existem problemas que nenhuma máquina jamais resolverá. Antes de existir o computador, já existia a sua teoria — e o seu limite.'
      },
      {
        year: '1946',
        title: 'Uma sala inteira para calcular',
        text: 'O ENIAC ocupa 167 m², pesa 30 toneladas e calcula trajetórias de artilharia. Von Neumann documenta a arquitetura programa-armazenado: instruções e dados na mesma memória. O desenho vale até hoje.'
      },
      {
        year: '1947–1958',
        title: 'O dedo mindinho',
        text: 'O transistor troca a válvula: menor, frio, confiável. Depois, o circuito integrado coloca dezenas — logo bilhões — de transistores num chip. A máquina encolhe; o software engorda.'
      },
      {
        year: '1969',
        title: 'Software que não podia falhar',
        text: 'A Apollo chega à Lua com 72 KB de memória e código liderado por Margaret Hamilton — que cunha o termo "engenharia de software". No mesmo ano nasce a ARPANET, embrião da internet.'
      },
      {
        year: '1971–1981',
        title: 'O computador na mesa',
        text: 'O Intel 4004 põe a CPU num chip. Altair, Apple, IBM PC: a computação sai do bunker e entra na casa e no escritório. Software vira produto — e profissão.'
      },
      {
        year: '1991',
        title: 'A web e o pinguim',
        text: 'Tim Berners-Lee libera a World Wide Web; Linus Torvalds libera o Linux. Informação e sistema operacional viram bens comuns — a base sobre a qual quase tudo deste roadmap foi construído.'
      },
      {
        year: '2007',
        title: 'O computador no bolso',
        text: 'O smartphone junta telefone, câmera, GPS e internet num objeto só. Bilhões de pessoas entram na rede — e a computação vira nuvem para atender todo mundo, o tempo todo.'
      },
      {
        year: 'Hoje',
        title: 'A máquina que aprende',
        text: 'Em vez de receber regras, a máquina extrai padrões de dados: reconhece voz, traduz idiomas, escreve código. É o capítulo atual — e o ponto de chegada deste roadmap, não o ponto de partida.'
      }
    ]
  },
  en: {
    kicker: 'From the abacus to the learning machine',
    title: 'History of computing',
    lede: 'Five millennia in ten chapters: how counting became calculating, calculating became programming — and programming became learning.',
    sections: [
      {
        year: '≈3000 BC',
        title: 'Counting on fingers, then on beads',
        text: 'The abacus turns arithmetic into motion: adding becomes sliding beads. The core idea is already there — representing numbers physically to operate on them — and it never leaves.'
      },
      {
        year: '1837',
        title: 'The machine that was never built',
        text: 'Charles Babbage designs the Analytical Engine: memory, processor, input and output — the architecture of every modern computer, a century before electronics. Ada Lovelace writes an algorithm for it and sees past numbers: machines manipulating any symbol.'
      },
      {
        year: '1936',
        title: 'The limit, on paper',
        text: 'Alan Turing describes an imaginary machine and proves some problems no machine will ever solve. Before computers existed, their theory already did — and so did their limit.'
      },
      {
        year: '1946',
        title: 'A whole room to compute',
        text: 'ENIAC fills 167 m², weighs 30 tons and computes artillery trajectories. Von Neumann documents the stored-program architecture: instructions and data in one memory. The design holds to this day.'
      },
      {
        year: '1947–1958',
        title: 'The fingertip',
        text: 'The transistor replaces the valve: smaller, cool, reliable. Then the integrated circuit packs dozens — soon billions — of transistors on a chip. Machines shrink; software fattens.'
      },
      {
        year: '1969',
        title: 'Software that could not fail',
        text: 'Apollo reaches the Moon on 72 KB of memory with code led by Margaret Hamilton — who coins "software engineering". That same year ARPANET is born, the internet’s embryo.'
      },
      {
        year: '1971–1981',
        title: 'The computer on the desk',
        text: 'The Intel 4004 puts the CPU on a chip. Altair, Apple, IBM PC: computing leaves the bunker for homes and offices. Software becomes a product — and a profession.'
      },
      {
        year: '1991',
        title: 'The web and the penguin',
        text: 'Tim Berners-Lee releases the World Wide Web; Linus Torvalds releases Linux. Information and operating systems become commons — the base nearly everything in this roadmap is built on.'
      },
      {
        year: '2007',
        title: 'The computer in the pocket',
        text: 'The smartphone fuses phone, camera, GPS and internet in one object. Billions join the network — and computing becomes cloud to serve everyone, all the time.'
      },
      {
        year: 'Today',
        title: 'The machine that learns',
        text: 'Instead of receiving rules, machines extract patterns from data: they recognize speech, translate languages, write code. This is the current chapter — this roadmap’s destination, not its start.'
      }
    ]
  }
};

export function getHistory(locale: Locale): HistoryText {
  return HISTORY[locale];
}
