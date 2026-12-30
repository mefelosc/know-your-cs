export interface QuizQuestion {
  id: string;
  question: string;
  /** multiple = 4 opções; visual/editing usam options+correctIndex; ordering/match usam items/pairs. */
  kind?: 'multiple' | 'ordering' | 'match' | 'visual' | 'editing';
  options?: [string, string, string, string];
  correctIndex?: 0 | 1 | 2 | 3;
  explanation: string;
  /** Dica nível 1 (2.4): keyTerm relacionado. Nível 2 = 1ª frase da explanation. */
  /** ordering: ORDEM CORRETA (player embaralha com seed do qid, igual pt/en). */
  items?: string[];
  /** match: pares com id estável (embaralha com seed do qid). */
  pairs?: { id: string; left: string; right: string }[];
  /** visual: imagem do enunciado (Commons verificada). */
  image?: { src: string; alt: string; credit?: string; creditUrl?: string };
  /** editing: código com 1 linha errada (opções = correções). */
  code?: string;
  language?: string;
}

/** Nível de profundidade (§6): 1 Fácil → 2 Normal → 3 Difícil → 4 Hardcore. */
export type DepthLevel = 1 | 2 | 3 | 4;

/** Camada mínima para exibir o bloco (§6): ausente = superfície, visível em todos. */
export interface BlockDepth {
  minDepth?: DepthLevel;
}

/* ------------------------------------------------------------------ *
 * Metodologia v3 (docs/metodologia-v3.md) — schema ADITIVO.
 * Todo campo abaixo é opcional: os 250 blocos atuais seguem válidos sem
 * nenhuma entrada em data/v3-meta.json. Quem preenche é a Fase B/C/D.
 * ------------------------------------------------------------------ */

/** Texto bilíngue (mesma chave nos dois idiomas). */
export interface L10nText {
  pt: string;
  en: string;
}

/** Lista bilíngue com a MESMA quantidade de itens em pt e en. */
export interface L10nList {
  pt: string[];
  en: string[];
}

/** Tipo de bloco v3: cada um tem uma régua própria dos 8 movimentos. */
export type BlockKind = 'ideia' | 'mecanismo' | 'ferramenta' | 'teoria' | 'projeto';

/** Promissória em aberto (a pessoa usa sem entender) ou paga (mecanismo aberto). */
export type BlackBoxStatus = 'aberta' | 'paga';

/**
 * Registro de caixa-preta — item de `data/caixas-pretas.json`.
 * `openedIn` emite a promissória (o bloco passa a USAR o conceito);
 * `paidIn` a paga (o bloco abre o mecanismo). Pagar antes de abrir é dívida inválida.
 */
export interface BlackBoxNote {
  id: string;
  term: L10nText;
  /** Bloco que emite a promissória. */
  openedIn: string;
  /** Bloco que abre o mecanismo e quita a promissória. */
  paidIn: string;
  description: L10nText;
  /** true quando os blocos das fases B/C/D ainda não existem no currículo. */
  planned?: boolean;
}

/** Livro-razão completo: piso declarado + promissórias. */
export interface BlackBoxLedgerFile {
  version: number;
  /** Abaixo deste piso o guia não promete descer (física dos semicondutores). */
  piso: { term: L10nText; note: L10nText };
  boxes: BlackBoxNote[];
}

/** Lei do predecessor: como era antes, qual era a dor e o que a invenção trocou. */
export interface BlockPredecessor {
  /** Década/ano da gambiarra anterior (não da invenção). */
  era?: string;
  before: L10nText;
  pain: L10nText;
  invention: L10nText;
}

/** Runtime do "Reconstrua": tudo estático no navegador, carregado sob demanda. */
export type RebuildRuntime = 'js' | 'cpu-sim' | 'c-wasm' | 'pyodide' | 'sql' | 'regex' | 'none';

export interface RebuildTest {
  name: string;
  input?: string;
  expected: string;
}

/** Lei da reconstrução: uma versão de brinquedo (20–200 linhas) com testes no cliente. */
export interface BlockRebuild {
  runtime: RebuildRuntime;
  title: L10nText;
  prompt: L10nText;
  starterCode?: string;
  /** Versão em inglês do código inicial, quando localizado por idioma. */
  starterCodeEn?: string;
  /** Frase objetiva: o que prova que a reconstrução funciona. */
  solutionCheck?: string;
  /** Versão em inglês de `solutionCheck`. */
  solutionCheckEn?: string;
  tests?: RebuildTest[];
  /** Testes em inglês pareados com `starterCodeEn`. */
  testsEn?: RebuildTest[];
}

/** Laboratório com IA: prompt montado a partir do progresso salvo (sem backend). */
export interface BlockAiLab {
  conceptKey: string;
  goal: L10nText;
  /** Aceita `{blocos}`: o componente troca pelos blocos concluídos no localStorage. */
  promptTemplate: L10nText;
  pitfalls: L10nList;
  verifyCommand?: string;
}

/** Guia prático de domínio real (Onda 1): produção, 3 treinos e sinal de maestria. */
export interface BlockMastery {
  /** O que olhar ou aplicar primeiro em um problema real / produção. */
  inProduction: L10nText;
  /** Três treinos progressivos (papel/mental, código/terminal, depuração). */
  drills: L10nList;
  /** Critério honesto de domínio real. */
  masteryCheck: L10nText;
}

/**
 * Metadados estruturais v3 de um bloco — entrada de `data/v3-meta.json`,
 * mesclada em `curriculum.{pt,en}.json` por tools/apply_curriculum.py.
 * `layer` = andar do prédio (0 física → 7 aplicação); `part` = 0–6 da Jornada.
 */
export interface BlockV3Meta {
  /** Andar do prédio: 0 física · 1 lógica · 2 circuito · 3 máquina · 4 linguagem · 5 sistema · 6 serviço · 7 aplicação. */
  layer?: number;
  /** Ano-âncora da invenção (espinha cronológica). */
  era?: string;
  kind?: BlockKind;
  /** Parte da Jornada (0–6), ver docs/metodologia-v3.md. */
  part?: number;
  /** Promissórias que este bloco emite. */
  blackBoxesOpened?: string[];
  /** Promissórias que este bloco quita. */
  blackBoxesPaid?: string[];
  predecessor?: BlockPredecessor;
  rebuild?: BlockRebuild;
  aiLab?: BlockAiLab;
  /**
   * Conexão com a era da IA (2026): 2–4 frases específicas do bloco, exibidas
   * como painel "IA hoje" no fim do verbete. Não é uma etapa da escada; é a
   * leitura contemporânea do conceito, com oportunidade, limite e risco.
   */
  aiEra?: L10nText;
  /** Guia prático "Como dominar na prática" exibido no fechamento do bloco. */
  mastery?: BlockMastery;
  /** Carimbo do conteúdo perecível, `YYYY-MM`; o lint alerta acima de 12 meses. */
  asOf?: string;
  /** Chave do conceito matemático que o bloco cobra do trilho just-in-time. */
  mathRole?: string;
  /**
   * Blocos de `c1` (Matemática) que este bloco chama no momento do uso.
   * Trilho paralelo: nunca vira `requires` — o cartão "Matemática usada aqui"
   * é um atalho, não um cadeado.
   */
  mathJustInTime?: string[];
}

/** Recorte leve do v3 que entra no índice (sem predecessor/rebuild/aiLab). */
export type BlockV3Index = Pick<
  BlockV3Meta,
  | 'layer'
  | 'kind'
  | 'part'
  | 'era'
  | 'asOf'
  | 'mathRole'
  | 'mathJustInTime'
  | 'blackBoxesOpened'
  | 'blackBoxesPaid'
>;

/** Apelido do metadado por bloco (entrada de `data/v3-meta.json`). */
export type TopicMeta = BlockV3Meta;

export type ContentBlock =
  | ({ type: 'lede'; text: string } & BlockDepth)
  | ({ type: 'heading'; text: string } & BlockDepth)
  | ({ type: 'paragraph'; text: string } & BlockDepth)
  | ({ type: 'list'; ordered?: boolean; items: string[] } & BlockDepth)
  | ({ type: 'image'; src: string; alt: string; caption: string; credit?: string; creditUrl?: string } & BlockDepth)
  | ({ type: 'video'; youtubeId: string; title: string } & BlockDepth)
  | ({ type: 'callout'; title?: string; text: string } & BlockDepth)
  | ({ type: 'code'; language?: string; code: string } & BlockDepth)
  | ({ type: 'timeline'; title?: string; items: { year: string; title: string; text: string }[] } & BlockDepth)
  | ({ type: 'figures'; title?: string; items: FigureItem[] } & BlockDepth)
  | ({ type: 'keyTerms'; title?: string; items: { term: string; text: string }[] } & BlockDepth)
  | ({ type: 'links'; title?: string; items: { title: string; url: string }[] } & BlockDepth)
  /** Diagrama inline (código do app, tema-aware) — exceção à regra Commons. */
  | ({ type: 'svg'; id: string; alt: string; caption?: string } & BlockDepth)
  /** Simulação interativa (registry de playgrounds). */
  | ({ type: 'interactive'; id: string; title: string; caption?: string } & BlockDepth)
  /** Mapa mental do bloco (P2): grade compacta antes do lede. */
  | ({ type: 'overview'; title?: string; items: OverviewItem[] } & BlockDepth)
  /** Tabela comparativa ou rastreio passo a passo ("quando usar X vs Y"). */
  | ({ type: 'table'; title?: string; headers: string[]; rows: string[][]; caption?: string } & BlockDepth)
  /** Camada extra recolhida ("Quer ir mais fundo?"): derivações, contas e casos avançados. */
  | ({
      type: 'deepDive';
      title: string;
      summary?: string;
      paragraphs: string[];
      code?: { language?: string; code: string };
    } & BlockDepth);

export interface FigureItem {
  name: string;
  years?: string;
  role: string;
  text: string;
  src?: string;
  alt?: string;
  credit?: string;
  creditUrl?: string;
}

export interface OverviewItem {
  label: string;
  kind: 'term' | 'image' | 'year';
  value?: string;
  src?: string;
  alt?: string;
}

export interface BlockCover {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  creditUrl?: string;
  /**
   * Moldura da capa (B3): `'contain'` = diagrama/ilustração técnica, exibido
   * inteiro sobre fundo editorial com padding (bordas nunca cortadas);
   * `'cover'` = fotografia, recortada em 21/9. Ausente = heurística de
   * `coverFit()` em `media.ts` (SVG/diagrama no nome do arquivo → contain).
   */
  fit?: 'cover' | 'contain';
}

export interface BlockResource {
  title: string;
  url: string;
  meta?: string;
  /** Uma linha: o que este recurso cobre e por que vale o tempo. */
  desc?: string;
  /** Capa explícita (playlists/canais não têm thumb automática). */
  thumb?: string;
}

export interface BlockBook {
  title: string;
  author: string;
  chapter: string;
  url?: string;
  /** Uma linha: o que estes capítulos entregam. */
  desc?: string;
}

export interface Block extends BlockV3Meta {
  id: string;
  areaId: string;
  title: string;
  why: string;
  explainPrompt: string;
  /** Pré-requisitos explícitos (§4): ids de blocos, máx 3. Vazio = ponto de partida. */
  requires?: string[];
  /** 1 frase: o que este bloco usa dos pré-reqs (§4). Localizada por arquivo. */
  buildsOn?: string;
  /** Profundidade (§6): 1 Fácil → 4 Hardcore. Default 2 (Normal). */
  depth?: DepthLevel;
  /** Lição estilo wiki (blocos). Ausente = bloco ainda sem lição escrita. */
  content?: ContentBlock[];
  /** Imagem de capa do verbete (16:9). Ausente = bloco ainda sem capa. */
  cover?: BlockCover;
  videos: BlockResource[];
  readings: BlockResource[];
  books: BlockBook[];
  quiz: QuizQuestion[];
}

export interface Area {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  description: string;
  blocks: Block[];
}

export type SelfCheck = 'yes' | 'maybe' | 'no';

/** Bloco do índice leve: tudo do bloco, MENOS content/quiz/listas de recursos. */
export interface SlimBlock extends BlockV3Index {
  id: string;
  areaId: string;
  title: string;
  why: string;
  explainPrompt: string;
  requires?: string[];
  buildsOn?: string;
  depth?: DepthLevel;
  cover?: BlockCover;
  /** Contagens dos recursos (nv/nr/nb) e do quiz (nq) — o progresso usa contagens, não as listas. */
  nv: number;
  nr: number;
  nb: number;
  nq: number;
}

export interface SlimArea extends Omit<Area, 'blocks'> {
  blocks: SlimBlock[];
}

export interface OpenModelAnswer {
  summary: string;
  criteria: [string, string, string];
}

export interface BlockMinimumPath {
  readingUrl: string;
  videoUrl?: string;
  modelAnswer?: OpenModelAnswer;
}

/**
 * Payload pesado do bloco, carregado sob demanda de /dados/t/<id>.json (pt e en juntos).
 * O `v3` daqui é só o recorte estrutural; o metadado completo vem no `TopicBundle`.
 */
export interface TopicPayload extends BlockV3Index {
  content: ContentBlock[];
  quiz: QuizQuestion[];
  videos: BlockResource[];
  readings: BlockResource[];
  books: BlockBook[];
  minimumPath?: BlockMinimumPath;
}

export interface TopicBundle {
  pt: TopicPayload;
  en: TopicPayload;
  /** Metadados v3 completos (language-neutral), quando o bloco já foi migrado. */
  v3?: BlockV3Meta;
}

export interface ProgressState {
  quizBest: Record<string, number>; // blockId -> best score 0..100
  selfCheck: Record<string, SelfCheck>;
  viewed: Record<string, true>; // `${blockId}#${resourceIndex}` -> visto
}
