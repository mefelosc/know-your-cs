import { describe, it, expect } from 'vitest';
import { activeSegment, chainBlockCount, chainGlobalIndex } from './chain';
import type { ChainSegment } from './chain';
import { FIELDS } from './fields';
import { fieldTrilhas } from './trilhas';
import { LEVELS } from './curriculum';
import type { Trilha } from './trilhas';

function seg(id: string, bids: string[]) {
  return {
    trilha: { id, fieldId: 'aprender-a-aprender', blockIds: bids, from: 0, to: bids.length } as Trilha,
    done: 0,
    total: bids.length
  };
}

describe('chain', () => {
  const items = [seg('hist', ['a', 'b', 'c']), seg('intro', ['d', 'e']), seg('metodo', ['f'])];

  it('conta os blocos costurados e a posição global 1-based', () => {
    expect(chainBlockCount(items)).toBe(6);
    expect(chainGlobalIndex(items, 'a')).toBe(1);
    expect(chainGlobalIndex(items, 'd')).toBe(4);
    expect(chainGlobalIndex(items, 'f')).toBe(6);
    expect(chainGlobalIndex(items, 'zzz')).toBe(-1);
  });

  it('segmento ativo é a última estação que passou da borda (+ tolerância)', () => {
    const offsets = [0, 900, 1500];
    expect(activeSegment(offsets, 0)).toBe(0);
    expect(activeSegment(offsets, 880)).toBe(1);
    expect(activeSegment(offsets, 2000)).toBe(2);
    expect(activeSegment([], 500)).toBe(-1);
  });

  it('a cadeia de cada campo costura todos os blocos em estações não vazias', () => {
    for (const field of FIELDS) {
      const items: ChainSegment[] = fieldTrilhas(field.id).map((trilha) => ({
        trilha,
        done: 0,
        total: trilha.blockIds.length
      }));
      expect(items.length, `${field.id}: sem estações`).toBeGreaterThan(0);
      for (const s of items) {
        expect(s.trilha.blockIds.length, `${field.id}/${s.trilha.id}: estação vazia`).toBeGreaterThan(0);
      }
      expect(chainBlockCount(items), `${field.id}: blocos fora da cadeia`).toBe(field.blockIds.length);
      expect(chainGlobalIndex(items, field.blockIds[0]), `${field.id}: primeiro bloco`).toBe(1);
      expect(chainGlobalIndex(items, field.blockIds[field.blockIds.length - 1]), `${field.id}: último bloco`).toBe(
        field.blockIds.length
      );
    }
  });

  it('assembly-montador costura oito blocos em quatro estações', () => {
    const field = FIELDS.find((f) => f.id === 'assembly-montador')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([2, 3, 1, 2]);
    expect(trilhas.map((t) => t.to)).toEqual([2, 5, 6, 8]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[0].blockIds).toEqual(['assembly-riscv', 'mnemonicos-wilkes']);
    expect(trilhas[3].blockIds).toEqual(['montador-por-dentro', 'montador-projeto']);
  });

  it('primeira-geracao costura sete blocos em três estações', () => {
    const field = FIELDS.find((f) => f.id === 'primeira-geracao')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([3, 2, 2]);
    expect(trilhas.map((t) => t.to)).toEqual([3, 5, 7]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[0].blockIds).toEqual(['hopper-a0', 'fortran-1957', 'cobol-lisp-algol']);
    expect(trilhas[2].blockIds).toEqual(['geracao-de-linguagens', 'calculadora-maquina-de-pilha']);
  });

  it('c-e-unix costura doze blocos em quatro estações', () => {
    const field = FIELDS.find((f) => f.id === 'c-e-unix')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([3, 3, 3, 3]);
    expect(trilhas.map((t) => t.to)).toEqual([3, 6, 9, 12]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[0].blockIds).toEqual(['unix-e-o-c', 'c-ponteiros-memoria', 'c-structs-alocacao']);
    expect(trilhas[3].blockIds).toEqual(['biblioteca-padrao-c', 'cat-wc-em-c', 'c-em-2026']);
  });

  it('bancada costura onze blocos em quatro estações', () => {
    const field = FIELDS.find((f) => f.id === 'bancada')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([2, 4, 3, 2]);
    expect(trilhas.map((t) => t.to)).toEqual([2, 6, 9, 11]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[0].blockIds).toEqual(['terminal-e-shell', 'tty-e-historia-do-terminal']);
    expect(trilhas[3].blockIds).toEqual(['instalacao-ambiente', 'mini-shell-em-c']);
  });

  it('c2 costura quinze blocos em três estações, com o interpretador na primeira', () => {
    const field = FIELDS.find((f) => f.id === 'c2')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([5, 4, 6]);
    expect(trilhas.map((t) => t.to)).toEqual([5, 9, 15]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[0].blockIds).toEqual([
      'python-basico',
      'interpretador-por-dentro',
      'controle-de-fluxo',
      'strings-e-texto',
      'funcoes'
    ]);
    expect(trilhas[2].blockIds).toEqual([
      'arquivos-e-io',
      'debug-erros',
      'pacotes-ambientes',
      'testes-design',
      'regex',
      'projeto-python'
    ]);
  });

  it('c3 costura vinte blocos em oito estações, do array ao projeto em C', () => {
    const field = FIELDS.find((f) => f.id === 'c3')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([2, 3, 3, 3, 1, 3, 3, 2]);
    expect(trilhas.map((t) => t.to)).toEqual([2, 5, 8, 11, 12, 15, 18, 20]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[2].blockIds).toEqual([
      'hash-dinamica',
      'analise-amortizada',
      'ordenacao-algoritmos'
    ]);
    expect(trilhas[6].blockIds).toEqual(['dp-greedy', 'backtracking-e-poda', 'fluxo-np-pratica']);
    expect(trilhas[7].blockIds).toEqual(['benchmark-e-perfil', 'algoritmos-em-c']);
  });

  it('c10 costura doze blocos em cinco estações, da linguagem formal à informação', () => {
    const field = FIELDS.find((f) => f.id === 'c10')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([3, 2, 3, 1, 3]);
    expect(trilhas.map((t) => t.to)).toEqual([3, 5, 8, 9, 12]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[3].blockIds).toEqual(['logica-computacional']);
    // a estação nova fecha o campo com as três medidas: programa, porta e entropia
    expect(trilhas[4].blockIds).toEqual([
      'kolmogorov-e-compressao',
      'circuitos-e-complexidade',
      'teoria-da-informacao'
    ]);
  });

  it('c8 costura dezessete blocos em seis estações, do parsing ao interpretador', () => {
    const field = FIELDS.find((f) => f.id === 'c8')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([3, 3, 2, 4, 3, 2]);
    expect(trilhas.map((t) => t.to)).toEqual([3, 6, 8, 12, 15, 17]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    // a esteira nova fecha a tradução com o otimizador na estação de compilação
    expect(trilhas[1].blockIds).toEqual(['garbage-collection', 'compiladores', 'otimizacao-de-compilador']);
    expect(trilhas[5].blockIds).toEqual(['verificacao-de-tipos-pratica', 'interpretador-proprio']);
  });

  it('c5 costura dezoito blocos em seis estações, do processo ao plantão', () => {
    const field = FIELDS.find((f) => f.id === 'c5')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([5, 5, 3, 2, 2, 1]);
    expect(trilhas.map((t) => t.to)).toEqual([5, 10, 13, 15, 17, 18]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    // a estação nova junta identidade e tempo: permissão antes do projeto do escalonador
    expect(trilhas[3].blockIds).toEqual(['permissoes-e-usuarios', 'escalonador-de-brinquedo']);
    // drivers e arquivos ficam juntos, e o plantão fecha o campo sozinho
    expect(trilhas[4].blockIds).toEqual(['drivers-modulos', 'sistemas-arquivos']);
    expect(trilhas[5].blockIds).toEqual(['linux-admin']);
  });

  it('controle-versao costura nove blocos em três estações, do diff ao repositório', () => {
    const field = FIELDS.find((f) => f.id === 'controle-versao')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([3, 4, 2]);
    expect(trilhas.map((t) => t.to)).toEqual([3, 7, 9]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[0].blockIds).toEqual([
      'diff-e-patch',
      'rcs-cvs-svn',
      'bitkeeper-e-o-precedente'
    ]);
    // a estação do meio começa no Git essencial e termina no histórico como depurador
    expect(trilhas[1].blockIds).toEqual([
      'git-essencial',
      'mini-git',
      'git-em-equipe',
      'git-bisect-e-historico'
    ]);
    expect(trilhas[2].blockIds).toEqual(['comunidade-oss', 'primeiro-repositorio']);
  });

  it('c6 costura quatorze blocos em cinco estações, do mapa ao plantão', () => {
    const field = FIELDS.find((f) => f.id === 'c6')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([3, 2, 2, 4, 3]);
    expect(trilhas.map((t) => t.to)).toEqual([3, 5, 7, 11, 14]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[0].blockIds).toEqual(['modelos-osi', 'telegrafo-arpanet', 'camada-fisica-enlace']);
    // a estação nova junta DNS, HTTP, TLS e o QUIC que reescreveu o transporte
    expect(trilhas[3].blockIds).toEqual([
      'dns-resolucao',
      'redes-http',
      'tls-certificados',
      'quic-e-http3'
    ]);
    expect(trilhas[4].blockIds).toEqual(['websocket-grpc', 'cdn-edge', 'diagnostico-rede']);
  });

  it('c7 costura dezesseis blocos em seis estações, do arquivo ao motor de consultas', () => {
    const field = FIELDS.find((f) => f.id === 'c7')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([3, 2, 3, 3, 3, 2]);
    expect(trilhas.map((t) => t.to)).toEqual([3, 5, 8, 11, 14, 16]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    // a estação de abertura começa no arquivo de largura fixa
    expect(trilhas[0].blockIds).toEqual(['arquivos-e-registros', 'modelagem', 'normalizacao']);
    // o otimizador entra na estação de armazenamento: é lá que o plano é decidido
    expect(trilhas[2].blockIds).toEqual([
      'armazenamento-indices',
      'indices-otimizacao',
      'otimizador-consultas'
    ]);
    expect(trilhas[4].blockIds).toEqual([
      'nosql-modelos',
      'replicacao-backup',
      'new-sql-distribuido'
    ]);
    expect(trilhas[5].blockIds).toEqual(['engenharia-dados', 'consultas-em-sql']);
  });

  it('c12 costura treze blocos em nove estações, de César à LGPD', () => {
    const field = FIELDS.find((f) => f.id === 'c12')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([2, 3, 1, 1, 1, 2, 1, 1, 1]);
    expect(trilhas.map((t) => t.to)).toEqual([2, 5, 6, 7, 8, 10, 11, 12, 13]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    // a porta do campo junta a cifra quebrada e a modelagem de ameaça
    expect(trilhas[0].blockIds).toEqual(['cesar-enigma', 'seguranca']);
    // a estação da criptografia vai da simétrica ao TLS, passando pela chave dividida
    expect(trilhas[1].blockIds).toEqual(['cripto-simetrica', 'chave-publica-rsa', 'pki-tls']);
    expect(trilhas[5].blockIds).toEqual(['seguranca-redes', 'seguranca-de-ia']);
  });

  it('c9 abre a Parte 5 com dezessete blocos em quatro estações, da crise ao agente', () => {
    const field = FIELDS.find((f) => f.id === 'c9')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([4, 5, 4, 4]);
    expect(trilhas.map((t) => t.to)).toEqual([4, 9, 13, 17]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    // a crise de 1968 abre o campo e a qualidade responde no mesmo movimento
    expect(trilhas[0].blockIds).toEqual(['crise-do-software-1968', 'clean-code', 'refatoracao-legado', 'design-patterns']);
    // a estação do meio costura prova, fronteira e registro da decisão
    expect(trilhas[1].blockIds).toEqual([
      'testes-avancados', 'testes-de-contrato', 'arquitetura-software', 'adr-e-documentacao', 'code-review-com-ia'
    ]);
    // o fecho junta entrega e operação com o trabalho feito com agente
    expect(trilhas[3].blockIds).toEqual([
      'cicd-deploy', 'observabilidade-sre', 'monorepo-e-build', 'desenvolvimento-com-agentes'
    ]);
    // a Web abre com Redes e Python, em paralelo à engenharia
    expect(FIELDS.find((x) => x.id === 'c14')!.unlockAfter).toEqual(['c6', 'c2']);
  });

  it('c14 continua a Parte 5 com doze blocos em três estações, de Berners-Lee ao desempenho', () => {
    const field = FIELDS.find((f) => f.id === 'c14')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([5, 4, 3]);
    expect(trilhas.map((t) => t.to)).toEqual([5, 9, 12]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    // a origem de 1989 abre e o bundler fecha o frontend antes dos componentes
    expect(trilhas[0].blockIds).toEqual([
      'hipertexto-berners-lee', 'html-css', 'javascript-e-a-web', 'javascript-dom', 'bundlers-e-build'
    ]);
    expect(trilhas[1].blockIds).toEqual(['react-spa', 'api-rest', 'autenticacao-web', 'acessibilidade-web']);
    // o fecho junta a segunda máquina do navegador, a publicação e a métrica
    expect(trilhas[2].blockIds).toEqual(['webassembly', 'publicar-web', 'web-performance']);
    // os distribuídos convergem SO, Bancos e Web
    expect(FIELDS.find((x) => x.id === 'c11')!.unlockAfter).toEqual(['c5', 'c7', 'c14']);
  });

  it('c11 fecha a sequência com catorze blocos em quatro estações, da falha parcial ao capstone', () => {
    const field = FIELDS.find((f) => f.id === 'c11')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([3, 3, 4, 4]);
    expect(trilhas.map((t) => t.to)).toEqual([3, 6, 10, 14]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    // os relógios lógicos fecham os fundamentos antes da replicação
    expect(trilhas[0].blockIds).toEqual(['distribuidos', 'relogios-distribuidos', 'relogios-logicos']);
    expect(trilhas[1].blockIds).toEqual(['replicacao-consistencia', 'sharding-particionamento', 'consistencia-cap']);
    expect(trilhas[2].blockIds).toEqual(['consenso-raft', 'transacoes-saga', 'armazenamento-distribuido', 'streaming-kafka']);
    // o trace distribuído entra entre a tolerância e o caos, e o capstone fecha
    expect(trilhas[3].blockIds).toEqual([
      'tolerancia-falhas', 'observabilidade-distribuida', 'chaos-resiliencia', 'capstone-distribuido'
    ]);
    // a nuvem espera Distribuídos e Engenharia
    expect(FIELDS.find((x) => x.id === 'c16')!.unlockAfter).toEqual(['c11', 'c9']);
  });

  it('c16 fecha a Parte 5 com catorze blocos em quatro estações, do CP-40 à plataforma', () => {
    const field = FIELDS.find((f) => f.id === 'c16')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([4, 3, 4, 3]);
    expect(trilhas.map((t) => t.to)).toEqual([4, 7, 11, 14]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    // o CP-40 abre e o contêiner fecha a primeira estação, pagando as promissórias
    expect(trilhas[0].blockIds).toEqual([
      'cp40-virtualizacao', 'chroot-e-jails', 'namespaces-e-cgroups', 'virtualizacao-containers'
    ]);
    expect(trilhas[1].blockIds).toEqual(['docker-compose', 'dockerfile-por-dentro', 'containers-producao']);
    expect(trilhas[2].blockIds).toEqual(['kubernetes-basico', 'cloud-aws', 'terraform-iac', 'serverless']);
    // a escala fecha com a fatura lida como arquitetura e a plataforma interna
    expect(trilhas[3].blockIds).toEqual(['nuvem-multi-regiao', 'finops-e-custos', 'capstone-plataforma']);
    // IA abre com Algoritmos+Segurança; GPU atrás da IA; Fechamento converge os três
    expect(FIELDS.find((x) => x.id === 'c13')!.unlockAfter).toEqual(['c3', 'c12']);
    expect(FIELDS.find((x) => x.id === 'c18')!.unlockAfter).toEqual(['c13']);
    expect(FIELDS.find((x) => x.id === 'c15')!.unlockAfter).toEqual(['c16', 'computacao-quantica', 'c13']);
  });

  it('embarcados-iot costura oito blocos em quatro estações, do chip ao projeto', () => {
    const field = FIELDS.find((f) => f.id === 'embarcados-iot')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([2, 2, 2, 2]);
    expect(trilhas.map((t) => t.to)).toEqual([2, 4, 6, 8]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[0].blockIds).toEqual(['microcontrolador', 'gpio-e-sensores']);
    expect(trilhas[1].blockIds).toEqual(['embarcados-tempo-real', 'firmware-e-bootloader']);
    expect(trilhas[3].blockIds).toEqual(['depuracao-embarcada', 'projeto-embarcado']);
    // o campo abre direto após o SO, sem esperar redes, bancos ou nuvem
    expect(field.unlockAfter).toEqual(['c5']);
  });

  it('mobile costura sete blocos em quatro estações, do aparelho à entrega', () => {
    const field = FIELDS.find((f) => f.id === 'mobile')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([2, 2, 1, 2]);
    expect(trilhas.map((t) => t.to)).toEqual([2, 4, 5, 7]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[0].blockIds).toEqual(['mobile-plataformas', 'android-e-ios-por-dentro']);
    expect(trilhas[2].blockIds).toEqual(['lojas-e-distribuicao']);
    expect(trilhas[3].blockIds).toEqual(['testes-em-mobile', 'projeto-mobile']);
    // mobile abre com Web + SO, sem exigir GPU, gráficos ou nuvem
    expect(field.unlockAfter).toEqual(['c14', 'c5']);
  });

  it('computacao-quantica costura seis blocos em três estações, do qubit a 2026', () => {
    const field = FIELDS.find((f) => f.id === 'computacao-quantica')!;
    const trilhas = fieldTrilhas(field.id);
    expect(trilhas.map((t) => t.blockIds.length)).toEqual([2, 2, 2]);
    expect(trilhas.map((t) => t.to)).toEqual([2, 4, 6]);
    expect(trilhas.flatMap((t) => t.blockIds)).toEqual(field.blockIds);
    expect(trilhas[0].blockIds).toEqual(['qubit-e-superposicao', 'portas-quanticas']);
    expect(trilhas[2].blockIds).toEqual(['decoerencia-e-erros', 'quantica-em-2026']);
    // a quântica abre com GPU + Teoria; o Fechamento converge Cloud, Quântica e IA
    expect(field.unlockAfter).toEqual(['c18', 'c10']);
    expect(FIELDS.find((x) => x.id === 'c15')!.unlockAfter).toEqual(['c16', 'computacao-quantica', 'c13']);
  });

  it('os níveis costuram os 32 campos sem buraco nem repetição', () => {
    const ids = LEVELS.flatMap((l) => l.fieldIds);
    expect(ids.length).toBe(FIELDS.length);
    expect(new Set(ids).size).toBe(FIELDS.length);
    for (const f of FIELDS) {
      expect(ids, `campo ${f.id} fora de nível`).toContain(f.id);
    }
    for (const l of LEVELS) {
      expect(l.pt.name.trim().length, `nível ${l.id} sem nome pt`).toBeGreaterThan(0);
      expect(l.en.name.trim().length, `nível ${l.id} sem nome en`).toBeGreaterThan(0);
    }
  });
});
