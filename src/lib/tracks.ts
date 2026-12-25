/**
 * Portas de entrada por objetivo (inspirado nas trilhas nomeadas do facul.dev,
 * 2026-12-24: currículos MIT/Stanford/Berkeley/CMU como caminhos com nome).
 *
 * NÃO são atalhos de desbloqueio: cada porta aponta para o primeiro campo da
 * trilha e o cadeado sequencial continua mandando (campo travado mostra a
 * tela de cadeado). São orientação — "por onde começar" conforme o objetivo —
 * sem diagnóstico pontuado, sem rank e sem afrouxar a esteira.
 */

export interface TrackText {
  title: string;
  desc: string;
}

export interface Track {
  id: string;
  pt: TrackText;
  en: TrackText;
  /** Campos da trilha em ordem de estudo (ids de FIELDS). */
  fieldIds: string[];
}

export const TRACKS: Track[] = [
  {
    id: 'base',
    pt: {
      title: 'Base de CS do zero',
      desc: 'A ordem inteira da Jornada, da rampa pré-código ao fechamento — um passo por vez, sem atalho.'
    },
    en: {
      title: 'CS foundations from zero',
      desc: 'The whole Journey order, from the pre-code ramp to the finale — one step at a time, no shortcuts.'
    },
    fieldIds: ['aprender-a-aprender', 'contar-e-calcular', 'logica-e-informacao', 'c1', 'mapa-do-predio']
  },
  {
    id: 'entrevista',
    pt: {
      title: 'Entrevista & engenharia',
      desc: 'Estruturas de dados, linguagens, engenharia e web no ritmo de quem vai prestar prova e trabalhar com isso.'
    },
    en: {
      title: 'Interview & engineering',
      desc: 'Data structures, languages, engineering and web at the pace of someone preparing for exams and real work.'
    },
    fieldIds: ['c3', 'c8', 'c9', 'c14']
  },
  {
    id: 'dados-ia',
    pt: {
      title: 'Dados & IA',
      desc: 'Matemática aplicada, bancos de dados, aprendizado de máquina e aceleração em GPU.'
    },
    en: {
      title: 'Data & AI',
      desc: 'Applied math, databases, machine learning and GPU acceleration.'
    },
    fieldIds: ['c1', 'c7', 'c13', 'c18']
  },
  {
    id: 'sistemas',
    pt: {
      title: 'Sistemas, redes & nuvem',
      desc: 'Do sistema operacional ao distribuído e à nuvem: o caminho de quem opera software.'
    },
    en: {
      title: 'Systems, networks & cloud',
      desc: 'From operating systems to distributed systems and the cloud: the path for whoever operates software.'
    },
    fieldIds: ['c5', 'c6', 'c11', 'c16']
  }
];

/** Primeiro campo da trilha (a porta): o link respeita o cadeado daquele campo. */
export function trackEntryField(track: Track): string {
  return track.fieldIds[0];
}
