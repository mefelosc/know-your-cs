import { describe, it, expect } from 'vitest';
// @ts-expect-error ambiente de teste Node (vitest); o projeto não tem @types/node
import { existsSync } from 'node:fs';
import pt from '../../data/curriculum.pt.json';
import en from '../../data/curriculum.en.json';
import artsPt from '../../data/articles.pt.json';
import artsEn from '../../data/articles.en.json';
import indexPt from './dados/index.pt.json';
import indexEn from './dados/index.en.json';
import { FIELDS } from '$lib/fields';
import type { Area, ContentBlock } from '$lib/types';

const langs = { pt: pt as unknown as Area[], en: en as unknown as Area[] };

describe('curriculum integrity', () => {
  it('generated index and runtime fields preserve the canonical area order', () => {
    const generated = [indexPt, indexEn] as unknown as Area[][];
    for (const [lang, areas] of Object.entries(langs)) {
      const index = generated[lang === 'pt' ? 0 : 1];
      expect(areas.map((a) => a.id)).toEqual(index.map((a) => a.id));
      for (let i = 0; i < areas.length; i++) {
        expect(index[i].blocks.map((b) => b.id), `${lang}/${areas[i].id}`).toEqual(areas[i].blocks.map((b) => b.id));
        expect(index[i].blocks.map((b) => b.areaId), `${lang}/${areas[i].id}`).toEqual(areas[i].blocks.map((b) => b.areaId));
      }
      for (const field of FIELDS) {
        const area = areas.find((a) => a.id === field.id)!;
        expect(area.blocks.map((b) => b.id), `${lang}/${field.id}`).toEqual(field.blockIds);
      }
    }
  });

  it('qid é único no currículo inteiro (Fase E: 0 duplicados pt/en)', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      const allIds = areas.flatMap((a) => a.blocks).flatMap((b) => b.quiz.map((q) => q.id));
      expect(new Set(allIds).size, `${lang}: ${allIds.length} questões`).toBe(allIds.length);
    }
    const byId = (areas: Area[]) => new Map(areas.flatMap((a) => a.blocks).map((b) => [b.id, b] as const));
    const ptById = byId(langs.pt);
    const enById = byId(langs.en);
    for (const [id, ptBlock] of ptById) {
      const enBlock = enById.get(id)!;
      expect(enBlock.quiz.map((q) => q.id), `${id} pt/en qids`).toEqual(ptBlock.quiz.map((q) => q.id));
    }
  });

  it('aiEra cobre 100% dos 393 blocos, é bilíngue, específico e sem travessão', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      const blocks = areas.flatMap((a) => a.blocks);
      expect(blocks.length, `${lang} total de blocos`).toBe(393);
      for (const block of blocks) {
        const era = block.aiEra;
        expect(era?.pt, `${lang}/${block.id} sem aiEra.pt`).toBeTruthy();
        expect(era?.en, `${lang}/${block.id} sem aiEra.en`).toBeTruthy();
        expect(era!.pt.length, `${lang}/${block.id} pt`).toBeGreaterThan(160);
        expect(era!.en.length, `${lang}/${block.id} en`).toBeGreaterThan(160);
        expect(era!.pt.length, `${lang}/${block.id} pt`).toBeLessThan(900);
        expect(era!.en.length, `${lang}/${block.id} en`).toBeLessThan(1000);
        expect(era!.pt, `${lang}/${block.id} pt com travessão`).not.toContain('—');
        expect(era!.en, `${lang}/${block.id} en com travessão`).not.toContain('—');
      }
    }
  });

  it('enunciados de quiz são únicos em todo o atlas (PT e EN) e sem caractere de controle', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      const seen = new Map<string, string>();
      for (const block of areas.flatMap((a) => a.blocks)) {
        for (const q of block.quiz) {
          const key = q.question.trim();
          expect(seen.has(key), `${lang} enunciado duplicado em ${block.id}/${q.id} e ${seen.get(key)}: "${key}"`).toBe(false);
          seen.set(key, `${block.id}/${q.id}`);
          expect(q.explanation.trim().length, `${lang} explicação curta em ${block.id}/${q.id}`).toBeGreaterThanOrEqual(45);
          // eslint-disable-next-line no-control-regex
          expect(q.question, `${lang} ctrl char em ${block.id}/${q.id}`).not.toMatch(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffd]/);
        }
      }
    }
  });

  it('contagem de recursos é simétrica pt/en em todo bloco (Fase E: 0/393)', () => {
    const byId = (areas: Area[]) => new Map(areas.flatMap((a) => a.blocks).map((b) => [b.id, b] as const));
    const ptById = byId(langs.pt);
    const enById = byId(langs.en);
    expect(ptById.size).toBe(393);
    for (const [id, ptBlock] of ptById) {
      const enBlock = enById.get(id)!;
      expect(enBlock.videos.length, `${id} videos`).toBe(ptBlock.videos.length);
      expect(enBlock.readings.length, `${id} readings`).toBe(ptBlock.readings.length);
      expect(enBlock.books.length, `${id} books`).toBe(ptBlock.books.length);
    }
  });

  it('a Parte 0 da v3 é rampa: aprender (7), contar (10), lógica (11) e o mapa (9 panorâmicos)', () => {
    const ids = (id: string) => langs.pt.find((a) => a.id === id)!.blocks.map((b) => b.id);
    expect(ids('aprender-a-aprender')).toEqual([
      'por-que-computar', 'como-estudar', 'estudar-com-ia', 'ingles-tecnico',
      'como-uma-ia-funciona', 'contrato-com-ia', 'pesquisa-eficaz'
    ]);
    expect(ids('contar-e-calcular')).toEqual([
      'o-que-e-computacao', 'historia-da-computacao', 'numeros-e-operacoes',
      'algoritmo-de-euclides', 'al-khwarizmi-algebra', 'pascal-leibniz-calculadoras',
      'jacquard-tear', 'babbage-lovelace', 'hollerith-tabulation', 'computadores-humanos'
    ]);
    expect(ids('logica-e-informacao')).toEqual([
      'proposicoes-e-conectivos', 'algebra-booleana', 'shannon-rele-logica',
      'numeros-codigos', 'unicode-e-texto', 'bits-bytes', 'bits-de-imagem-e-som',
      'compressao-intro', 'paridade-checksums', 'o-que-e-um-programa',
      'pensamento-computacional'
    ]);
    expect(ids('mapa-do-predio')).toEqual(['da-tecla-ao-pixel', 'panorama-hardware', 'panorama-linguagens', 'panorama-so',
      'panorama-bancada-git', 'panorama-algoritmos', 'panorama-redes-bancos',
      'panorama-seguranca-web', 'panorama-ia-fronteira']);
    for (const id of ['c0', 'c4', 'c4b', 'anatomia-do-computador']) {
      expect(langs.pt.some((a) => a.id === id) || langs.pt.some((a) => a.blocks.some((b) => b.id === id)), id).toBe(false);
    }
  });

  it('o mapa cresce para nove blocos: da tecla ao pixel e os oito panorâmicos em cadeia causal (Formato X)', () => {
    const f = langs.pt.find((a) => a.id === 'mapa-do-predio')!;
    const ids = [
      'da-tecla-ao-pixel', 'panorama-hardware', 'panorama-linguagens', 'panorama-so',
      'panorama-bancada-git', 'panorama-algoritmos', 'panorama-redes-bancos',
      'panorama-seguranca-web', 'panorama-ia-fronteira'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'mapa-do-predio')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // a cadeia causal dos panoramas: cada um pousa nos anteriores que nomeia
    expect(pc('panorama-hardware')).toEqual(['da-tecla-ao-pixel']);
    expect(pc('panorama-linguagens')).toEqual(['panorama-hardware']);
    expect(pc('panorama-so')).toEqual(['panorama-linguagens']);
    expect(pc('panorama-bancada-git')).toEqual(['panorama-so']);
    expect(pc('panorama-algoritmos')).toEqual(['panorama-linguagens', 'panorama-bancada-git']);
    expect(pc('panorama-redes-bancos')).toEqual(['panorama-so', 'panorama-algoritmos']);
    expect(pc('panorama-seguranca-web')).toEqual(['panorama-redes-bancos', 'panorama-bancada-git']);
    expect(pc('panorama-ia-fronteira')).toEqual(['panorama-seguranca-web', 'panorama-algoritmos']);
    for (const id of ids.slice(1)) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe('ideia');
      expect(block.part, id).toBe(0);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.rebuild, id).toBeUndefined();
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      expect(block.quiz.length, id).toBe(10);
      expect(block.videos.length, id).toBeGreaterThanOrEqual(1);
      expect(block.readings.length, id).toBeGreaterThanOrEqual(1);
      expect(block.books.length, id).toBeGreaterThanOrEqual(1);
      expect(block.cover?.src, id).toMatch(/^https:\/\/thumb\.wikimedia\.org\//);
    }
    // as trilhas cobrem [0, 9) sem buraco: mapa, máquina+SO, dados+fronteira
    expect(FIELDS.find((x) => x.id === 'mapa-do-predio')!.blockIds).toEqual(ids);
  });

  it('C2 é o campo de Python depois de C e da bancada (15 blocos, memória antes de arquivos)', () => {
    const c2 = langs.pt.find((a) => a.id === 'c2')!;
    expect(c2.blocks.map((b) => b.id)).toEqual([
      'python-basico', 'interpretador-por-dentro', 'controle-de-fluxo', 'strings-e-texto', 'funcoes',
      'estruturas-essenciais', 'tipos-memoria', 'orientacao-objetos', 'iteradores-e-geradores',
      'arquivos-e-io', 'debug-erros', 'pacotes-ambientes', 'testes-design', 'regex', 'projeto-python'
    ]);
    expect(langs.en.find((a) => a.id === 'c2')!.blocks.map((b) => b.id)).toEqual(
      c2.blocks.map((b) => b.id)
    );
  });

  it('C9 abre a Parte 5 em dezoito blocos, da crise de 1968 ao agente (CS2023 + requisitos)', () => {
    const f = langs.pt.find((a) => a.id === 'c9')!;
    const ids = [
      'crise-do-software-1968', 'requisitos-e-especificacao', 'clean-code', 'refatoracao-legado', 'design-patterns',
      'testes-avancados', 'testes-de-contrato', 'arquitetura-software', 'adr-e-documentacao',
      'code-review-com-ia', 'apis-web', 'caching-estrategias', 'mensageria-eventos',
      'system-design', 'cicd-deploy', 'observabilidade-sre', 'monorepo-e-build',
      'desenvolvimento-com-agentes'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c9')!.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'git-no-dia-a-dia')).toBe(false);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'testes-mutuacao')).toBe(false);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'design-patterns-avancado')).toBe(false);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // a crise abre o campo a partir do projeto Python e do primeiro repositório
    expect(pc('crise-do-software-1968')).toEqual(['projeto-python', 'primeiro-repositorio']);
    expect(pc('clean-code')).toEqual(['crise-do-software-1968', 'git-em-equipe', 'testes-design']);
    expect(pc('refatoracao-legado')).toEqual(['clean-code', 'testes-design']);
    expect(pc('design-patterns')).toEqual(['refatoracao-legado', 'clean-code', 'orientacao-objetos']);
    expect(pc('testes-avancados')).toEqual(['design-patterns', 'clean-code', 'testes-design']);
    // o contrato tem porta propria entre a piramide e a arquitetura
    expect(pc('testes-de-contrato')).toEqual(['testes-avancados']);
    expect(pc('arquitetura-software')).toEqual(['testes-de-contrato', 'design-patterns', 'orientacao-objetos']);
    expect(pc('adr-e-documentacao')).toEqual(['arquitetura-software']);
    expect(pc('code-review-com-ia')).toEqual(['adr-e-documentacao']);
    expect(pc('apis-web')).toEqual(['code-review-com-ia', 'arquitetura-software', 'redes-http']);
    expect(pc('caching-estrategias')).toEqual(['apis-web', 'indices-otimizacao']);
    expect(pc('mensageria-eventos')).toEqual(['caching-estrategias', 'apis-web', 'transacoes-acid']);
    expect(pc('system-design')).toEqual(['mensageria-eventos', 'caching-estrategias', 'transacoes-acid']);
    expect(pc('cicd-deploy')).toEqual(['system-design', 'testes-avancados', 'git-em-equipe']);
    expect(pc('observabilidade-sre')).toEqual(['cicd-deploy', 'system-design']);
    // o fecho do campo junta build em monorepo e trabalho com agente
    expect(pc('monorepo-e-build')).toEqual(['observabilidade-sre']);
    expect(pc('desenvolvimento-com-agentes')).toEqual(['monorepo-e-build']);
    const layers: Record<string, number> = {
      'crise-do-software-1968': 6, 'requisitos-e-especificacao': 7, 'clean-code': 6, 'refatoracao-legado': 6, 'design-patterns': 6,
      'testes-avancados': 6, 'testes-de-contrato': 6, 'arquitetura-software': 6, 'adr-e-documentacao': 6,
      'code-review-com-ia': 6, 'apis-web': 7, 'caching-estrategias': 7, 'mensageria-eventos': 7,
      'system-design': 7, 'cicd-deploy': 7, 'observabilidade-sre': 7, 'monorepo-e-build': 7,
      'desenvolvimento-com-agentes': 7
    };
    const kinds: Record<string, string> = {
      'crise-do-software-1968': 'ideia', 'requisitos-e-especificacao': 'ideia', 'clean-code': 'ideia', 'refatoracao-legado': 'ferramenta',
      'design-patterns': 'ideia', 'testes-avancados': 'ferramenta', 'testes-de-contrato': 'ferramenta',
      'arquitetura-software': 'ideia', 'adr-e-documentacao': 'ideia', 'code-review-com-ia': 'ferramenta',
      'apis-web': 'ferramenta', 'caching-estrategias': 'ideia', 'mensageria-eventos': 'mecanismo',
      'system-design': 'projeto', 'cicd-deploy': 'projeto', 'observabilidade-sre': 'ferramenta',
      'monorepo-e-build': 'ferramenta', 'desenvolvimento-com-agentes': 'ferramenta'
    };
    // sem rebuild: as ideias e projetos antigos do campo (blueprint: runtime none)
    const semRebuild = ['clean-code', 'design-patterns', 'arquitetura-software', 'caching-estrategias', 'system-design', 'cicd-deploy'];
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(5);
      expect(block.layer, id).toBe(layers[id]);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      if (!semRebuild.includes(id)) {
        expect(['js', 'pyodide'], id).toContain(block.rebuild?.runtime);
        const minTests = block.rebuild?.runtime === 'pyodide' ? 6 : 10;
        expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(minTests);
        expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
        expect(block.rebuild?.starterCode, id).toContain('TODO');
      } else {
        expect(block.rebuild, id).toBeUndefined();
      }
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
    }
    // a espinha cronologica do campo: 1968 abre, o contrato nao tem era
    expect(f.blocks.find((b) => b.id === 'crise-do-software-1968')!.era).toBe('1968');
    expect(f.blocks.find((b) => b.id === 'testes-de-contrato')!.era).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'monorepo-e-build')!.era).toBeUndefined();
    // a ordem plana do campo e a mesma dos dados: cobriu [0, 17) sem buraco
    expect(FIELDS.find((x) => x.id === 'c9')!.blockIds).toEqual(ids);
    // a Parte 5 abre aqui: Redes, Bancos e Git antes; a Web corre em paralelo
    expect(FIELDS.find((x) => x.id === 'c9')!.unlockAfter).toEqual(['c6', 'c7', 'controle-versao']);
    expect(FIELDS.find((x) => x.id === 'c14')!.unlockAfter).toEqual(['c6', 'c2']);
  });

  it('C10 is the 12-block theory field, from finite state to entropy (B31)', () => {
    const c10 = langs.pt.find((a) => a.id === 'c10')!;
    const ids = [
      'linguagens-regulares', 'gramaticas-livres', 'maquinas-turing', 'computabilidade',
      'reducoes-chomsky', 'complexidade-pnp', 'np-completude', 'aleatoriedade-aproximacao',
      'logica-computacional', 'kolmogorov-e-compressao', 'circuitos-e-complexidade',
      'teoria-da-informacao'
    ];
    expect(c10.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c10')!.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'automatos')).toBe(false);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'indecidibilidade')).toBe(false);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'limites-da-computacao')).toBe(false);
    const pc = (id: string) => c10.blocks.find((b) => b.id === id)!.requires ?? [];
    // a lógica é a porta do campo novo: Kolmogorov pousa nela, circuitos pousam em Kolmogorov
    expect(pc('kolmogorov-e-compressao')).toEqual(['logica-computacional']);
    expect(pc('circuitos-e-complexidade')).toEqual(['kolmogorov-e-compressao']);
    expect(pc('teoria-da-informacao')).toEqual(['circuitos-e-complexidade', 'complexidade-pnp']);
    // o trilho de matemática nunca entra em requires: só em mathJustInTime
    const c1ids = new Set(langs.pt.find((a) => a.id === 'c1')!.blocks.map((b) => b.id));
    for (const b of c10.blocks) {
      for (const m of b.mathJustInTime ?? []) expect(c1ids.has(m), `${b.id}: ${m}`).toBe(true);
    }
    for (const b of c10.blocks) {
      expect(b.kind, b.id).toBe('teoria');
      expect(b.part, b.id).toBe(3);
      expect(b.layer, b.id).toBe(5);
      expect(b.asOf, b.id).toBe('2026-12');
      expect(b.predecessor?.before.pt.length, b.id).toBeGreaterThan(80);
      expect(b.predecessor?.pain.en.length, b.id).toBeGreaterThan(80);
      expect(b.predecessor?.invention.pt.length, b.id).toBeGreaterThan(80);
      expect(b.aiLab?.pitfalls.pt.length, b.id).toBe(3);
      expect(b.aiLab?.pitfalls.en.length, b.id).toBe(3);
      expect(b.aiLab?.promptTemplate.pt, b.id).toContain('{blocos}');
      const cmd = b.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${b.id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${b.id}: require`).toBe(false);
      // a teoria de c10 também reconstrói: toda simulação roda em js com testes
      expect(b.rebuild?.runtime, b.id).toBe('js');
      expect(b.rebuild?.tests?.length, b.id).toBeGreaterThanOrEqual(10);
      expect(b.rebuild?.solutionCheck?.length, b.id).toBeGreaterThan(40);
    }
    expect(c10.blocks.find((b) => b.id === 'kolmogorov-e-compressao')!.depth).toBe(4);
    expect(c10.blocks.find((b) => b.id === 'kolmogorov-e-compressao')!.era).toBeUndefined();
    expect(c10.blocks.find((b) => b.id === 'circuitos-e-complexidade')!.era).toBeUndefined();
    expect(c10.blocks.find((b) => b.id === 'teoria-da-informacao')!.era).toBe('1948');
    expect(c10.blocks.find((b) => b.id === 'linguagens-regulares')!.era).toBe('1956');
    // a ordem plana do campo é a mesma dos dados: sem buraco e sem bloco fora
    expect(FIELDS.find((x) => x.id === 'c10')!.blockIds).toEqual(ids);
    // o campo seguinte continua atrás de Teoria inteira
    expect(FIELDS.find((x) => x.id === 'c8')!.unlockAfter).toEqual(['c10']);
  });

  it('c8 fecha a Parte 3 em dezessete blocos, do parsing ao interpretador próprio (B32)', () => {
    const f = langs.pt.find((a) => a.id === 'c8')!;
    const ids = [
      'sintaxe-gramaticas', 'interpretadores-ast', 'bytecode-vm', 'garbage-collection',
      'compiladores', 'otimizacao-de-compilador', 'sistemas-tipos', 'genericidade-traits',
      'paradigmas', 'funcional-avancado', 'programacao-logica', 'tratamento-erros',
      'concorrencia-linguagens', 'metaprogramacao-macros', 'ferramentas-dsl',
      'verificacao-de-tipos-pratica', 'interpretador-proprio'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c8')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // a otimização entra depois que o compilador inteiro existe, e os tipos pousam nela
    expect(pc('otimizacao-de-compilador')).toEqual(['compiladores']);
    expect(pc('sistemas-tipos')).toEqual(['otimizacao-de-compilador', 'compiladores']);
    // a verificação prática pousa na ferramenta; o projeto fecha a cadeia do campo
    expect(pc('verificacao-de-tipos-pratica')).toEqual(['ferramentas-dsl']);
    expect(pc('interpretador-proprio')).toEqual(['verificacao-de-tipos-pratica']);
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBeTruthy();
      expect(block.part, id).toBe(3);
      expect(block.layer, id).toBe(5);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      if (['mecanismo', 'ferramenta', 'projeto'].includes(block.kind!)) {
        expect(block.rebuild?.runtime, id).toBe('js');
        expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(10);
        expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
      }
    }
    expect(f.blocks.find((b) => b.id === 'sintaxe-gramaticas')!.kind).toBe('teoria');
    expect(f.blocks.find((b) => b.id === 'sintaxe-gramaticas')!.rebuild).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'otimizacao-de-compilador')!.kind).toBe('mecanismo');
    expect(f.blocks.find((b) => b.id === 'verificacao-de-tipos-pratica')!.kind).toBe('ferramenta');
    expect(f.blocks.find((b) => b.id === 'interpretador-proprio')!.kind).toBe('projeto');
    expect(f.blocks.find((b) => b.id === 'concorrencia-linguagens')!.rebuild).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'sintaxe-gramaticas')!.era).toBe('1959');
    expect(f.blocks.find((b) => b.id === 'otimizacao-de-compilador')!.era).toBeUndefined();
    // as promissórias do campo são emitidas antes e quitadas nos blocos certos
    expect(f.blocks.find((b) => b.id === 'interpretadores-ast')!.blackBoxesPaid).toEqual([
      'compilador-bytecode'
    ]);
    expect(f.blocks.find((b) => b.id === 'garbage-collection')!.blackBoxesPaid).toEqual([
      'gerenciamento-memoria'
    ]);
    expect(f.blocks.find((b) => b.id === 'compiladores')!.blackBoxesPaid).toEqual(['compilador-c']);
    expect(f.blocks.find((b) => b.id === 'sistemas-tipos')!.blackBoxesPaid).toEqual(['tipo-estatico']);
    // o trilho de matemática nunca entra em requires: só em mathJustInTime
    const c1ids = new Set(langs.pt.find((a) => a.id === 'c1')!.blocks.map((b) => b.id));
    for (const b of f.blocks) {
      for (const r of b.requires ?? []) expect(c1ids.has(r), `${b.id} requires ${r}`).toBe(false);
      for (const m of b.mathJustInTime ?? []) expect(c1ids.has(m), `${b.id}: ${m}`).toBe(true);
    }
    // a ordem plana do campo é a mesma dos dados: cobriu [0, 17) sem buraco
    expect(FIELDS.find((x) => x.id === 'c8')!.blockIds).toEqual(ids);
    // o SO (c5) abre direto de Algoritmos, antes de Compiladores — a Parte 3 não fecha a Parte 4
    expect(FIELDS.find((x) => x.id === 'c5')!.unlockAfter).toEqual(['c3']);
  });

  it('c5 abre a Parte 4 em dezoito blocos, do processo ao plantão (B33)', () => {
    const f = langs.pt.find((a) => a.id === 'c5')!;
    const ids = [
      'so-processos', 'chamadas-sistema', 'copy-on-write-fork', 'escalonamento',
      'ipc-sinais', 'enderecos-fisicos-virtuais', 'paginacao-segmentacao', 'tlb-traducao',
      'mmap-arquivos', 'alocadores-malloc', 'concorrencia', 'sincronizacao-locks',
      'deadlock-livelock', 'permissoes-e-usuarios', 'escalonador-de-brinquedo',
      'drivers-modulos', 'sistemas-arquivos', 'linux-admin'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c5')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // o campo abre pagando a memória do C e fecha no projeto que mede quem espera
    expect(pc('so-processos')).toEqual(['arquitetura', 'pilhas-filas-deques']);
    expect(pc('copy-on-write-fork')).toEqual(['chamadas-sistema', 'so-processos']);
    expect(pc('permissoes-e-usuarios')).toEqual(['deadlock-livelock']);
    expect(pc('escalonador-de-brinquedo')).toEqual(['permissoes-e-usuarios']);
    expect(pc('drivers-modulos')).toEqual(['escalonador-de-brinquedo', 'chamadas-sistema']);
    expect(pc('sistemas-arquivos')).toEqual(['drivers-modulos', 'alocadores-malloc']);
    expect(pc('linux-admin')).toEqual(['sistemas-arquivos', 'terminal-e-shell']);
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBeTruthy();
      expect(block.part, id).toBe(4);
      expect([5, 6], id).toContain(block.layer);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.pain.en.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.pt.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      expect(block.rebuild?.runtime, id).toBe('js');
      expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(10);
      expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
      expect(block.rebuild?.starterCode, id).toContain('TODO');
      // o trilho de matemática não entra neste campo: nada de c1 em requires
      expect(block.mathJustInTime ?? [], id).toEqual([]);
    }
    expect(f.blocks.find((b) => b.id === 'permissoes-e-usuarios')!.kind).toBe('ferramenta');
    expect(f.blocks.find((b) => b.id === 'escalonador-de-brinquedo')!.kind).toBe('projeto');
    expect(f.blocks.find((b) => b.id === 'escalonador-de-brinquedo')!.layer).toBe(6);
    expect(f.blocks.find((b) => b.id === 'linux-admin')!.kind).toBe('ferramenta');
    expect(f.blocks.find((b) => b.id === 'linux-admin')!.layer).toBe(6);
    // a espinha cronológica do campo sobrevive à migração
    expect(f.blocks.find((b) => b.id === 'so-processos')!.era).toBe('1961');
    expect(f.blocks.find((b) => b.id === 'chamadas-sistema')!.era).toBe('1964');
    expect(f.blocks.find((b) => b.id === 'alocadores-malloc')!.era).toBe('1972');
    expect(f.blocks.find((b) => b.id === 'sistemas-arquivos')!.era).toBe('1965');
    expect(f.blocks.find((b) => b.id === 'linux-admin')!.era).toBe('1991');
    expect(f.blocks.find((b) => b.id === 'permissoes-e-usuarios')!.era).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'escalonador-de-brinquedo')!.era).toBeUndefined();
    // as promissórias do campo: o processo abre namespaces e quita a si mesmo
    expect(f.blocks.find((b) => b.id === 'so-processos')!.blackBoxesOpened).toEqual(['namespace-cgroups']);
    expect(f.blocks.find((b) => b.id === 'so-processos')!.blackBoxesPaid).toEqual(['so-processo']);
    expect(f.blocks.find((b) => b.id === 'chamadas-sistema')!.blackBoxesPaid).toEqual(['so-chamadas-sistema']);
    expect(f.blocks.find((b) => b.id === 'escalonamento')!.blackBoxesOpened).toEqual(['tempo-real-escalonador']);
    expect(f.blocks.find((b) => b.id === 'sistemas-arquivos')!.blackBoxesPaid).toEqual(['sistema-arquivos-vfs']);
    // a ordem plana do campo é a mesma dos dados: cobriu [0, 18) sem buraco
    expect(FIELDS.find((x) => x.id === 'c5')!.blockIds).toEqual(ids);
    // o Git abre direto da bancada, em paralelo ao Python — antes do SO
    expect(FIELDS.find((x) => x.id === 'controle-versao')!.unlockAfter).toEqual(['bancada']);
  });

  it('controle-versao cresce de quatro para nove blocos, do diff ao mini-Git (B34)', () => {
    const f = langs.pt.find((a) => a.id === 'controle-versao')!;
    const ids = [
      'diff-e-patch', 'rcs-cvs-svn', 'bitkeeper-e-o-precedente', 'git-essencial', 'mini-git',
      'git-em-equipe', 'git-bisect-e-historico', 'comunidade-oss', 'primeiro-repositorio'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'controle-versao')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // a cadeia do campo entra pelo diff, pago pelo shell da bancada, e só então chega ao Git
    expect(pc('diff-e-patch')).toEqual(['terminal-e-shell']);
    expect(pc('rcs-cvs-svn')).toEqual(['diff-e-patch']);
    expect(pc('bitkeeper-e-o-precedente')).toEqual(['rcs-cvs-svn']);
    expect(pc('git-essencial')).toEqual(['bitkeeper-e-o-precedente', 'terminal-e-shell']);
    expect(pc('mini-git')).toEqual(['git-essencial']);
    expect(pc('git-em-equipe')).toEqual(['mini-git', 'git-essencial', 'rcs-cvs-svn']);
    expect(pc('git-bisect-e-historico')).toEqual(['git-em-equipe']);
    expect(pc('comunidade-oss')).toEqual([
      'git-bisect-e-historico', 'ingles-tecnico', 'terminal-e-shell'
    ]);
    expect(pc('primeiro-repositorio')).toEqual(['comunidade-oss', 'git-essencial']);
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBeTruthy();
      expect(block.part, id).toBe(2);
      expect(block.layer, id).toBe(6);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.pain.en.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.pt.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      expect(block.mathJustInTime ?? [], id).toEqual([]);
    }
    // ferramenta, mecanismo e o projeto que fecha o campo reconstroem em JS, com teste medido
    for (const id of [
      'diff-e-patch', 'rcs-cvs-svn', 'bitkeeper-e-o-precedente', 'git-essencial', 'mini-git',
      'git-em-equipe', 'git-bisect-e-historico', 'primeiro-repositorio'
    ]) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.rebuild?.runtime, id).toBe('js');
      expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(10);
      expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
      expect(block.rebuild?.starterCode, id).toContain('TODO');
    }
    // ...menos a ideia, que abre promissórias e paga a conta em prosa
    expect(f.blocks.find((b) => b.id === 'comunidade-oss')!.rebuild).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'mini-git')!.kind).toBe('mecanismo');
    expect(f.blocks.find((b) => b.id === 'primeiro-repositorio')!.kind).toBe('projeto');
    // a espinha cronológica do campo: 1974, 1982, 2000 e 2005
    expect(f.blocks.find((b) => b.id === 'diff-e-patch')!.era).toBe('1974');
    expect(f.blocks.find((b) => b.id === 'rcs-cvs-svn')!.era).toBe('1982');
    expect(f.blocks.find((b) => b.id === 'bitkeeper-e-o-precedente')!.era).toBe('2000');
    expect(f.blocks.find((b) => b.id === 'git-essencial')!.era).toBe('2005');
    for (const id of ['mini-git', 'git-em-equipe', 'git-bisect-e-historico', 'comunidade-oss', 'primeiro-repositorio']) {
      expect(f.blocks.find((b) => b.id === id)!.era, id).toBeUndefined();
    }
    // o livro-razão: o Git essencial emite o grafo e o objeto; o mini-Git quita o objeto
    expect(f.blocks.find((b) => b.id === 'git-essencial')!.blackBoxesOpened).toEqual([
      'git-dag', 'dns-nome-ip', 'mini-git-objeto'
    ]);
    expect(f.blocks.find((b) => b.id === 'mini-git')!.blackBoxesPaid).toEqual(['mini-git-objeto']);
    expect(f.blocks.find((b) => b.id === 'git-em-equipe')!.blackBoxesPaid).toEqual(['git-dag']);
    expect(f.blocks.find((b) => b.id === 'comunidade-oss')!.blackBoxesOpened).toEqual([
      'criptografia-chave-publica', 'tls-handshake', 'rede-tcp-ip'
    ]);
    // a ordem plana do campo é a mesma dos dados: cobriu [0, 9) sem buraco
    expect(FIELDS.find((x) => x.id === 'controle-versao')!.blockIds).toEqual(ids);
    // Redes abre com o SO e o Git — nenhum dos dois espera o outro terminar
    expect(FIELDS.find((x) => x.id === 'c6')!.unlockAfter).toEqual(['c5', 'controle-versao']);
  });

  it('C11 abre os distribuídos em quatorze blocos, da falha parcial ao capstone (reformed 2026-12-09)', () => {
    const f = langs.pt.find((a) => a.id === 'c11')!;
    const ids = [
      'distribuidos', 'relogios-distribuidos', 'relogios-logicos', 'replicacao-consistencia',
      'sharding-particionamento', 'consistencia-cap', 'consenso-raft', 'transacoes-saga',
      'armazenamento-distribuido', 'streaming-kafka', 'tolerancia-falhas',
      'observabilidade-distribuida', 'chaos-resiliencia', 'capstone-distribuido'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c11')!.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'mensageria-streaming')).toBe(false);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'replicacao-sharding')).toBe(false);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // a falha parcial abre o campo a partir da API, da concorrência e do TCP
    expect(pc('distribuidos')).toEqual(['api-rest', 'concorrencia', 'tcp-udp']);
    expect(pc('relogios-distribuidos')).toEqual(['distribuidos']);
    // Lamport e vetor ganham bloco próprio entre o tempo físico e a replicação
    expect(pc('relogios-logicos')).toEqual(['relogios-distribuidos']);
    expect(pc('replicacao-consistencia')).toEqual(['relogios-logicos', 'relogios-distribuidos']);
    expect(pc('sharding-particionamento')).toEqual(['replicacao-consistencia']);
    expect(pc('consistencia-cap')).toEqual(['sharding-particionamento']);
    expect(pc('consenso-raft')).toEqual(['consistencia-cap']);
    expect(pc('transacoes-saga')).toEqual(['consenso-raft']);
    expect(pc('armazenamento-distribuido')).toEqual(['transacoes-saga']);
    expect(pc('streaming-kafka')).toEqual(['armazenamento-distribuido']);
    expect(pc('tolerancia-falhas')).toEqual(['streaming-kafka', 'consenso-raft']);
    // o trace distribuído tem porta própria entre a tolerância e o caos
    expect(pc('observabilidade-distribuida')).toEqual(['tolerancia-falhas']);
    expect(pc('chaos-resiliencia')).toEqual(['observabilidade-distribuida', 'tolerancia-falhas']);
    expect(pc('capstone-distribuido')).toEqual(['chaos-resiliencia', 'consenso-raft', 'sharding-particionamento']);
    const kinds: Record<string, string> = {
      'distribuidos': 'ideia', 'relogios-distribuidos': 'mecanismo', 'relogios-logicos': 'mecanismo',
      'replicacao-consistencia': 'mecanismo', 'sharding-particionamento': 'mecanismo',
      'consistencia-cap': 'ideia', 'consenso-raft': 'mecanismo', 'transacoes-saga': 'mecanismo',
      'armazenamento-distribuido': 'mecanismo', 'streaming-kafka': 'ferramenta',
      'tolerancia-falhas': 'mecanismo', 'observabilidade-distribuida': 'ferramenta',
      'chaos-resiliencia': 'ferramenta', 'capstone-distribuido': 'projeto'
    };
    // sem rebuild: as ideias do campo (blueprint: runtime none); o Raft mantém o simulador e ganha o Reconstrua
    const semRebuild = ['distribuidos', 'consistencia-cap'];
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(5);
      expect(block.layer, id).toBe(7);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      if (!semRebuild.includes(id)) {
        expect(['js', 'pyodide'], id).toContain(block.rebuild?.runtime);
        const minTests = block.rebuild?.runtime === 'pyodide' ? 6 : 10;
        expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(minTests);
        expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
        expect(block.rebuild?.starterCode, id).toContain('TODO');
      } else {
        expect(block.rebuild, id).toBeUndefined();
      }
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
    }
    // a espinha do campo: Lamport abre a ordem, o Raft quita a promissória do consenso
    expect(f.blocks.find((b) => b.id === 'relogios-logicos')!.era).toBe('1978');
    expect(f.blocks.find((b) => b.id === 'consenso-raft')!.blackBoxesPaid).toEqual(['consenso-distribuido']);
    expect(f.blocks.find((b) => b.id === 'replicacao-consistencia')!.era).toBeUndefined();
    // o simulador de Raft continua no verbete, ao lado do Reconstrua
    const raft = f.blocks.find((b) => b.id === 'consenso-raft')!;
    expect((raft.content ?? []).some((b) => b.type === 'interactive' && b.id === 'raft-consensus-sim')).toBe(true);
    // a ordem plana do campo é a mesma dos dados: cobriu [0, 14) sem buraco
    expect(FIELDS.find((x) => x.id === 'c11')!.blockIds).toEqual(ids);
    // SO, Bancos e Web convergem antes; a nuvem espera Distribuídos e Engenharia
    expect(FIELDS.find((x) => x.id === 'c11')!.unlockAfter).toEqual(['c5', 'c7', 'c14']);
    expect(FIELDS.find((x) => x.id === 'c16')!.unlockAfter).toEqual(['c11', 'c9']);
  });

  it('C12 fecha a Parte 4 em treze blocos, de César a LGPD (reformed 2026-12-09)', () => {
    const f = langs.pt.find((a) => a.id === 'c12')!;
    const ids = [
      'cesar-enigma', 'seguranca', 'cripto-simetrica', 'chave-publica-rsa', 'pki-tls',
      'auth-oauth', 'owasp-top10', 'seguranca-software', 'seguranca-redes',
      'seguranca-de-ia', 'resposta-incidentes', 'pentest-red-team', 'privacidade-lgpd'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c12')!.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'cripto-aplicada-tls')).toBe(false);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'forense-incidentes')).toBe(false);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'seguranca-pratica')).toBe(false);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // a corrida entre cifra e quebra abre o campo da aritmética modular e da rede HTTP
    expect(pc('cesar-enigma')).toEqual(['teoria-numeros', 'redes-http']);
    expect(pc('seguranca')).toEqual(['cesar-enigma', 'redes-http']);
    // a chave se divide em duas: a simétrica ensina o cofre, RSA separa público e privado
    expect(pc('cripto-simetrica')).toEqual(['seguranca']);
    expect(pc('chave-publica-rsa')).toEqual(['cripto-simetrica']);
    expect(pc('pki-tls')).toEqual(['chave-publica-rsa', 'cripto-simetrica']);
    // a segurança de IA tem porta própria, e a resposta a incidentes pousa nela
    expect(pc('seguranca-de-ia')).toEqual(['seguranca-redes']);
    expect(pc('resposta-incidentes')).toEqual(['seguranca-de-ia', 'seguranca-redes']);
    expect(pc('privacidade-lgpd')).toEqual(['pentest-red-team', 'resposta-incidentes']);
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBeTruthy();
      expect(block.part, id).toBe(4);
      expect(block.layer, id).toBe(7);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      if (['mecanismo', 'ferramenta'].includes(block.kind!)) {
        expect(block.rebuild?.runtime, id).toBe('js');
        expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(10);
        expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
      }
    }
    // a espinha cronológica do campo: 1918 e 1977
    expect(f.blocks.find((b) => b.id === 'cesar-enigma')!.era).toBe('1918');
    expect(f.blocks.find((b) => b.id === 'chave-publica-rsa')!.era).toBe('1977');
    expect(f.blocks.find((b) => b.id === 'auth-oauth')!.era).toBeUndefined();
    // a matemática entra no trilho just-in-time; a única exceção é a cifra clássica,
    // que pede a aritmética modular de teoria-numeros como pré-requisito real
    expect(f.blocks.find((b) => b.id === 'chave-publica-rsa')!.mathJustInTime).toEqual(['teoria-numeros']);
    const c1ids = new Set(langs.pt.find((a) => a.id === 'c1')!.blocks.map((b) => b.id));
    for (const b of f.blocks) {
      if (b.id === 'cesar-enigma') continue;
      for (const r of b.requires ?? []) expect(c1ids.has(r), `${b.id} requires ${r}`).toBe(false);
      for (const m of b.mathJustInTime ?? []) expect(c1ids.has(m), `${b.id}: ${m}`).toBe(true);
    }
    // a promissória da chave pública, aberta no Git, é quitada em pki-tls
    expect(f.blocks.find((b) => b.id === 'pki-tls')!.blackBoxesPaid).toEqual(['criptografia-chave-publica']);
    // a ordem plana do campo é a mesma dos dados: cobriu [0, 13) sem buraco
    expect(FIELDS.find((x) => x.id === 'c12')!.blockIds).toEqual(ids);
    // a engenharia (c9) abre com Redes, Bancos e Git — a segurança corre em paralelo
    expect(FIELDS.find((x) => x.id === 'c9')!.unlockAfter).toEqual(['c6', 'c7', 'controle-versao']);
  });

  it('C14 abre a Web em doze blocos, de Berners-Lee ao desempenho (reformed 2026-12-09)', () => {
    const f = langs.pt.find((a) => a.id === 'c14')!;
    const ids = [
      'hipertexto-berners-lee', 'html-css', 'javascript-e-a-web', 'javascript-dom',
      'bundlers-e-build', 'react-spa', 'api-rest', 'autenticacao-web',
      'acessibilidade-web', 'webassembly', 'publicar-web', 'web-performance'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c14')!.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'frontend-web')).toBe(false);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'backend-rest')).toBe(false);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'hci-ux')).toBe(false);
    expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === 'docker-compose')).toBe(true);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // a proposta de 1989 abre o campo a partir da rede HTTP que ela nomeia
    expect(pc('hipertexto-berners-lee')).toEqual(['redes-http']);
    expect(pc('html-css')).toEqual(['hipertexto-berners-lee']);
    // o JavaScript de 1995 tem bloco próprio entre a página e o DOM vivo
    expect(pc('javascript-e-a-web')).toEqual(['html-css']);
    expect(pc('javascript-dom')).toEqual(['javascript-e-a-web', 'html-css', 'funcoes']);
    // o bundler entra antes do React que ele entrega ao navegador
    expect(pc('bundlers-e-build')).toEqual(['javascript-dom']);
    expect(pc('react-spa')).toEqual(['bundlers-e-build', 'javascript-dom']);
    expect(pc('api-rest')).toEqual(['react-spa', 'python-basico']);
    expect(pc('autenticacao-web')).toEqual(['api-rest']);
    expect(pc('acessibilidade-web')).toEqual(['autenticacao-web', 'html-css', 'react-spa']);
    // WebAssembly mora entre a acessibilidade e a publicação que o fecha
    expect(pc('webassembly')).toEqual(['acessibilidade-web']);
    expect(pc('publicar-web')).toEqual(['webassembly', 'acessibilidade-web', 'autenticacao-web']);
    expect(pc('web-performance')).toEqual(['publicar-web']);
    const kinds: Record<string, string> = {
      'hipertexto-berners-lee': 'ideia', 'html-css': 'ferramenta', 'javascript-e-a-web': 'ideia',
      'javascript-dom': 'ferramenta', 'bundlers-e-build': 'ferramenta', 'react-spa': 'ferramenta',
      'api-rest': 'ferramenta', 'autenticacao-web': 'ferramenta', 'acessibilidade-web': 'ideia',
      'webassembly': 'mecanismo', 'publicar-web': 'projeto', 'web-performance': 'ferramenta'
    };
    // sem rebuild: só a ideia de acessibilidade; as outras ideias nascem com reconstrução medida
    const semRebuild = ['acessibilidade-web'];
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(5);
      expect(block.layer, id).toBe(7);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      if (!semRebuild.includes(id)) {
        expect(['js', 'pyodide'], id).toContain(block.rebuild?.runtime);
        const minTests = block.rebuild?.runtime === 'pyodide' ? 6 : 10;
        expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(minTests);
        expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
        expect(block.rebuild?.starterCode, id).toContain('TODO');
      } else {
        expect(block.rebuild, id).toBeUndefined();
      }
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
    }
    // a espinha cronológica: 1989 abre, HTML e JS guardam as suas datas, o bundler não tem era
    expect(f.blocks.find((b) => b.id === 'hipertexto-berners-lee')!.era).toBe('1989');
    expect(f.blocks.find((b) => b.id === 'javascript-e-a-web')!.era).toBe('1995');
    expect(f.blocks.find((b) => b.id === 'webassembly')!.era).toBe('2017');
    expect(f.blocks.find((b) => b.id === 'bundlers-e-build')!.era).toBeUndefined();
    // a ordem plana do campo é a mesma dos dados: cobriu [0, 12) sem buraco
    expect(FIELDS.find((x) => x.id === 'c14')!.blockIds).toEqual(ids);
    // a Web abre com Redes e Python; os distribuídos convergem SO, Bancos e Web
    expect(FIELDS.find((x) => x.id === 'c14')!.unlockAfter).toEqual(['c6', 'c2']);
    expect(FIELDS.find((x) => x.id === 'c11')!.unlockAfter).toEqual(['c5', 'c7', 'c14']);
  });

  it('C18 fecha em onze blocos: da arquitetura ao WebGPU + paralelismo CPU (CS2023)', () => {
    const c18 = langs.pt.find((a) => a.id === 'c18')!;
    const ids = [
      'arquitetura-gpu', 'gpu-vs-cpu', 'programacao-paralela-cpu', 'cuda-fundamentos', 'memoria-gpu-otimizacao', 'profiling-nsight',
      'tensor-cores-precisao', 'triton-kernels', 'treino-distribuido', 'inferencia-vllm', 'webgpu-kernels'
    ];
    expect(c18.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c18')!.blocks.map((b) => b.id)).toEqual(ids);
    for (const gone of ['bibliotecas-aceleradas', 'quantizacao-gguf', 'serving-gpu', 'tpu-xla']) {
      expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === gone), gone).toBe(false);
    }
    const pc = (id: string) => c18.blocks.find((b) => b.id === id)!.requires ?? [];
    expect(pc('arquitetura-gpu')).toEqual(['mini-gpt', 'paralelismo-simd']);
    expect(pc('gpu-vs-cpu')).toEqual(['arquitetura-gpu']);
    expect(pc('cuda-fundamentos')).toEqual(['gpu-vs-cpu', 'arquitetura-gpu']);
    expect(pc('memoria-gpu-otimizacao')).toEqual(['cuda-fundamentos']);
    expect(pc('profiling-nsight')).toEqual(['memoria-gpu-otimizacao', 'cuda-fundamentos']);
    expect(pc('tensor-cores-precisao')).toEqual(['profiling-nsight', 'arquitetura-gpu']);
    expect(pc('triton-kernels')).toEqual(['tensor-cores-precisao', 'cuda-fundamentos']);
    expect(pc('treino-distribuido')).toEqual(['triton-kernels', 'otimizacao-ml', 'tensor-cores-precisao']);
    expect(pc('inferencia-vllm')).toEqual(['treino-distribuido', 'rag-avaliacao-llm']);
    expect(pc('webgpu-kernels')).toEqual(['inferencia-vllm']);
    const kinds: Record<string, string> = {
      'arquitetura-gpu': 'mecanismo', 'gpu-vs-cpu': 'ideia', 'programacao-paralela-cpu': 'mecanismo', 'cuda-fundamentos': 'ferramenta',
      'memoria-gpu-otimizacao': 'mecanismo', 'profiling-nsight': 'ferramenta', 'tensor-cores-precisao': 'mecanismo',
      'triton-kernels': 'ferramenta', 'treino-distribuido': 'ferramenta', 'inferencia-vllm': 'ferramenta',
      'webgpu-kernels': 'ferramenta'
    };
    // sem rebuild: nenhum — gpu-vs-cpu nasce com reconstrucao JS (desvio declarado do P6b)
    const semRebuild: string[] = [];
    for (const id of ids) {
      const block = c18.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(6);
      expect(block.layer, id).toBe(7);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      if (!semRebuild.includes(id)) {
        expect(['js', 'pyodide'], id).toContain(block.rebuild?.runtime);
        const minTests = block.rebuild?.runtime === 'pyodide' ? 6 : 10;
        expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(minTests);
        expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
        expect(block.rebuild?.starterCode, id).toContain('TODO');
      } else {
        expect(block.rebuild, id).toBeUndefined();
      }
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
    }
    expect(c18.blocks.find((b) => b.id === 'arquitetura-gpu')!.era).toBe('1999');
    expect(c18.blocks.find((b) => b.id === 'cuda-fundamentos')!.era).toBe('2007');
    expect(c18.blocks.find((b) => b.id === 'arquitetura-gpu')!.blackBoxesOpened).toEqual(['gpu-memoria']);
    expect(c18.blocks.find((b) => b.id === 'arquitetura-gpu')!.blackBoxesPaid).toEqual(['gpu-paralelismo']);
    expect(c18.blocks.find((b) => b.id === 'memoria-gpu-otimizacao')!.blackBoxesPaid).toEqual(['gpu-memoria']);
    expect(FIELDS.find((x) => x.id === 'c18')!.blockIds).toEqual(ids);
    expect(FIELDS.find((x) => x.id === 'c18')!.unlockAfter).toEqual(['c13']);
  });

  it('C17 fecha em dez blocos: do pixel ao visor + HCI completo (CS2023)', () => {
    const c17 = langs.pt.find((a) => a.id === 'c17')!;
    const ids = [
      'graficos-rasterizacao', 'graficos-pipeline-3d', 'iluminacao-texturas',
      'ray-tracing', 'shaders-webgl', 'animacao-interpolacao', 'hci-e-usabilidade',
      'design-de-interacao', 'usabilidade-testes', 'realidade-virtual-e-ar'
    ];
    expect(c17.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c17')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => c17.blocks.find((b) => b.id === id)!.requires ?? [];
    expect(pc('graficos-rasterizacao')).toEqual(['inferencia-vllm', 'arquitetura-gpu']);
    expect(pc('graficos-pipeline-3d')).toEqual(['graficos-rasterizacao']);
    expect(pc('iluminacao-texturas')).toEqual(['graficos-pipeline-3d']);
    expect(pc('ray-tracing')).toEqual(['iluminacao-texturas', 'graficos-pipeline-3d']);
    expect(pc('shaders-webgl')).toEqual(['ray-tracing', 'iluminacao-texturas', 'graficos-pipeline-3d']);
    expect(pc('animacao-interpolacao')).toEqual(['shaders-webgl', 'graficos-pipeline-3d']);
    expect(pc('hci-e-usabilidade')).toEqual(['animacao-interpolacao']);
    expect(pc('realidade-virtual-e-ar')).toEqual(['hci-e-usabilidade']);
    const kinds: Record<string, string> = {
      'graficos-rasterizacao': 'mecanismo', 'graficos-pipeline-3d': 'mecanismo', 'iluminacao-texturas': 'mecanismo',
      'ray-tracing': 'mecanismo', 'shaders-webgl': 'ferramenta', 'animacao-interpolacao': 'mecanismo',
      'hci-e-usabilidade': 'ideia', 'design-de-interacao': 'ideia', 'usabilidade-testes': 'ferramenta', 'realidade-virtual-e-ar': 'ferramenta'
    };
    const semRebuild: string[] = [];
    for (const id of ids) {
      const block = c17.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(6);
      expect(block.layer, id).toBe(7);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      if (!semRebuild.includes(id)) {
        expect(['js', 'pyodide'], id).toContain(block.rebuild?.runtime);
        const minTests = block.rebuild?.runtime === 'pyodide' ? 6 : 10;
        expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(minTests);
        expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
        expect(block.rebuild?.starterCode, id).toContain('TODO');
      } else {
        expect(block.rebuild, id).toBeUndefined();
      }
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
    }
    const mjit = (id: string) => c17.blocks.find((b) => b.id === id)!.mathJustInTime ?? [];
    expect(mjit('graficos-rasterizacao')).toEqual(['algebra-linear']);
    expect(c17.blocks.find((b) => b.id === 'graficos-rasterizacao')!.era).toBe('1963');
    // o playground existente continua no verbete, ao lado do Reconstrua novo
    expect((c17.blocks.find((b) => b.id === 'graficos-rasterizacao')!.content ?? []).some((b) => b.type === 'interactive' && b.id === 'triangle-rasterizer-3d')).toBe(true);
    expect(FIELDS.find((x) => x.id === 'c17')!.blockIds).toEqual(ids);
    expect(FIELDS.find((x) => x.id === 'c17')!.unlockAfter).toEqual(['c18']);
  });

  it('Embarcados e IoT abre em oito blocos: do chip unico ao projeto, com a promissoria do tempo real paga (Parte 6)', () => {
    const f = langs.pt.find((a) => a.id === 'embarcados-iot')!;
    const ids = [
      'microcontrolador', 'gpio-e-sensores', 'embarcados-tempo-real',
      'firmware-e-bootloader', 'protocolos-iot', 'energia-e-consumo',
      'depuracao-embarcada', 'projeto-embarcado'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'embarcados-iot')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // o campo entra pelo sistema de arquivos e desce em cadeia ate o projeto
    expect(pc('microcontrolador')).toEqual(['sistemas-arquivos']);
    expect(pc('gpio-e-sensores')).toEqual(['microcontrolador']);
    expect(pc('embarcados-tempo-real')).toEqual(['gpio-e-sensores']);
    expect(pc('firmware-e-bootloader')).toEqual(['embarcados-tempo-real']);
    expect(pc('protocolos-iot')).toEqual(['firmware-e-bootloader']);
    expect(pc('energia-e-consumo')).toEqual(['protocolos-iot']);
    expect(pc('depuracao-embarcada')).toEqual(['energia-e-consumo']);
    expect(pc('projeto-embarcado')).toEqual(['depuracao-embarcada']);
    const kinds: Record<string, string> = {
      'microcontrolador': 'mecanismo', 'gpio-e-sensores': 'ferramenta',
      'embarcados-tempo-real': 'mecanismo', 'firmware-e-bootloader': 'mecanismo',
      'protocolos-iot': 'ferramenta', 'energia-e-consumo': 'ideia',
      'depuracao-embarcada': 'ferramenta', 'projeto-embarcado': 'projeto'
    };
    const layers: Record<string, number> = {
      'microcontrolador': 6, 'gpio-e-sensores': 6, 'embarcados-tempo-real': 6,
      'firmware-e-bootloader': 6, 'protocolos-iot': 7, 'energia-e-consumo': 7,
      'depuracao-embarcada': 7, 'projeto-embarcado': 7
    };
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(6);
      expect(block.layer, id).toBe(layers[id]);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      expect(block.rebuild?.runtime, id).toBe('js');
      expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(10);
      expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
      expect(block.rebuild?.starterCode, id).toContain('TODO');
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
      expect(block.mathJustInTime ?? [], id).toEqual([]);
    }
    // a espinha cronologica abre no TMS1000 e o tempo real quita a promissoria do escalonador
    expect(f.blocks.find((b) => b.id === 'microcontrolador')!.era).toBe('1971');
    expect(f.blocks.find((b) => b.id === 'gpio-e-sensores')!.era).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'embarcados-tempo-real')!.blackBoxesPaid).toEqual([
      'tempo-real-escalonador'
    ]);
    expect(FIELDS.find((x) => x.id === 'embarcados-iot')!.blockIds).toEqual(ids);
    expect(FIELDS.find((x) => x.id === 'embarcados-iot')!.unlockAfter).toEqual(['c5']);
  });

  it('Mobile abre em sete blocos: do aparelho por dentro ao projeto offline-first (Parte 6)', () => {
    const f = langs.pt.find((a) => a.id === 'mobile')!;
    const ids = [
      'mobile-plataformas', 'android-e-ios-por-dentro', 'ui-mobile-e-ciclo-de-vida',
      'offline-e-sincronizacao', 'testes-em-mobile', 'lojas-e-distribuicao', 'projeto-mobile'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'mobile')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // o campo entra pela usabilidade (c17) e desce plataforma, ciclo, offline, testes antes da loja
    expect(pc('mobile-plataformas')).toEqual(['acessibilidade-web', 'so-processos']);
    expect(pc('android-e-ios-por-dentro')).toEqual(['mobile-plataformas']);
    expect(pc('ui-mobile-e-ciclo-de-vida')).toEqual(['android-e-ios-por-dentro']);
    expect(pc('offline-e-sincronizacao')).toEqual(['ui-mobile-e-ciclo-de-vida']);
    expect(pc('testes-em-mobile')).toEqual(['offline-e-sincronizacao']);
    expect(pc('lojas-e-distribuicao')).toEqual(['testes-em-mobile']);
    expect(pc('projeto-mobile')).toEqual(['lojas-e-distribuicao']);
    const kinds: Record<string, string> = {
      'mobile-plataformas': 'ideia', 'android-e-ios-por-dentro': 'mecanismo',
      'ui-mobile-e-ciclo-de-vida': 'mecanismo', 'offline-e-sincronizacao': 'mecanismo',
      'lojas-e-distribuicao': 'ferramenta', 'testes-em-mobile': 'ferramenta',
      'projeto-mobile': 'projeto'
    };
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(6);
      expect(block.layer, id).toBe(7);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      expect(block.rebuild?.runtime, id).toBe('js');
      expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(10);
      expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
      expect(block.rebuild?.starterCode, id).toContain('TODO');
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
      expect(block.mathJustInTime ?? [], id).toEqual([]);
      expect(block.era, id).toBeUndefined();
    }
    expect(FIELDS.find((x) => x.id === 'mobile')!.blockIds).toEqual(ids);
    expect(FIELDS.find((x) => x.id === 'mobile')!.unlockAfter).toEqual(['c14', 'c5']);
  });

  it('Computacao quantica fecha em seis blocos: do qubit ao panorama de 2026, com a promissoria da porta paga (Parte 6)', () => {
    const f = langs.pt.find((a) => a.id === 'computacao-quantica')!;
    const ids = [
      'qubit-e-superposicao', 'portas-quanticas', 'emaranhamento',
      'algoritmos-quanticos', 'decoerencia-e-erros', 'quantica-em-2026'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'computacao-quantica')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // o campo entra pela GPU (arquitetura-gpu) e pede algebra linear sob demanda no qubit
    expect(pc('qubit-e-superposicao')).toEqual(['arquitetura-gpu']);
    expect(pc('portas-quanticas')).toEqual(['qubit-e-superposicao']);
    expect(pc('emaranhamento')).toEqual(['portas-quanticas']);
    expect(pc('algoritmos-quanticos')).toEqual(['emaranhamento']);
    expect(pc('decoerencia-e-erros')).toEqual(['algoritmos-quanticos']);
    expect(pc('quantica-em-2026')).toEqual(['decoerencia-e-erros']);
    const kinds: Record<string, string> = {
      'qubit-e-superposicao': 'ideia', 'portas-quanticas': 'mecanismo',
      'emaranhamento': 'mecanismo', 'algoritmos-quanticos': 'teoria',
      'decoerencia-e-erros': 'mecanismo', 'quantica-em-2026': 'ferramenta'
    };
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(6);
      expect(block.layer, id).toBe(7);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      expect(block.rebuild?.runtime, id).toBe('js');
      expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(10);
      expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
      expect(block.rebuild?.starterCode, id).toContain('TODO');
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
      expect(block.era, id).toBeUndefined();
    }
    const mjit = (id: string) => f.blocks.find((b) => b.id === id)!.mathJustInTime ?? [];
    expect(mjit('qubit-e-superposicao')).toEqual(['algebra-linear']);
    for (const id of ids.slice(1)) expect(mjit(id), id).toEqual([]);
    // portas-quanticas quita a promissoria aberta na lei de Moore
    expect(f.blocks.find((b) => b.id === 'portas-quanticas')!.blackBoxesPaid).toEqual([
      'porta-quantica'
    ]);
    expect(FIELDS.find((x) => x.id === 'computacao-quantica')!.blockIds).toEqual(ids);
    expect(FIELDS.find((x) => x.id === 'computacao-quantica')!.unlockAfter).toEqual(['c18', 'c10']);
  });

  it('C15 fecha em nove blocos: do projeto final ao futuro sem hype (v3 2026-12-09)', () => {
    const c15 = langs.pt.find((a) => a.id === 'c15')!;
    const ids = [
      'projeto-final', 'portfolio-github', 'comunicacao-tecnica',
      'entrevistas-tecnicas', 'system-design-entrevista', 'carreira-junior',
      'open-source-e-carreira', 'etica-tecnologia', 'futuro-tendencias'
    ];
    expect(c15.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c15')!.blocks.map((b) => b.id)).toEqual(ids);
    for (const gone of ['entrevista-comportamental', 'contribuicao-oss']) {
      expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === gone), gone).toBe(false);
    }
    const pc = (id: string) => c15.blocks.find((b) => b.id === id)!.requires ?? [];
    // quantica-em-2026 existe desde a Parte 6 (campo computacao-quantica):
    // projeto-final volta a exigir o bloco quantico junto da privacidade
    expect(pc('projeto-final')).toEqual(['quantica-em-2026', 'privacidade-lgpd']);
    expect(pc('portfolio-github')).toEqual(['projeto-final']);
    expect(pc('comunicacao-tecnica')).toEqual(['portfolio-github']);
    expect(pc('entrevistas-tecnicas')).toEqual(['comunicacao-tecnica', 'projeto-final', 'hash-dinamica']);
    expect(pc('system-design-entrevista')).toEqual(['entrevistas-tecnicas', 'system-design']);
    expect(pc('carreira-junior')).toEqual(['system-design-entrevista', 'portfolio-github', 'entrevistas-tecnicas']);
    expect(pc('open-source-e-carreira')).toEqual(['carreira-junior']);
    expect(pc('etica-tecnologia')).toEqual(['open-source-e-carreira', 'carreira-junior', 'ia-ml']);
    expect(pc('futuro-tendencias')).toEqual(['etica-tecnologia']);
    const kinds: Record<string, string> = {
      'projeto-final': 'projeto', 'portfolio-github': 'ideia', 'comunicacao-tecnica': 'ideia',
      'entrevistas-tecnicas': 'ideia', 'system-design-entrevista': 'ideia', 'carreira-junior': 'ideia',
      'open-source-e-carreira': 'ideia', 'etica-tecnologia': 'ideia', 'futuro-tendencias': 'ideia'
    };
    // sem rebuild: as ideias antigas do campo (blueprint: runtime none);
    // projeto-final e open-source-e-carreira nascem com reconstrucao JS medida
    const semRebuild = ['portfolio-github', 'comunicacao-tecnica', 'entrevistas-tecnicas', 'system-design-entrevista', 'carreira-junior', 'etica-tecnologia', 'futuro-tendencias'];
    for (const id of ids) {
      const block = c15.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(6);
      expect(block.layer, id).toBe(7);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      if (!semRebuild.includes(id)) {
        expect(['js', 'pyodide'], id).toContain(block.rebuild?.runtime);
        const minTests = block.rebuild?.runtime === 'pyodide' ? 6 : 10;
        expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(minTests);
        expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
        expect(block.rebuild?.starterCode, id).toContain('TODO');
      } else {
        expect(block.rebuild, id).toBeUndefined();
      }
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
    }
    expect(FIELDS.find((x) => x.id === 'c15')!.blockIds).toEqual(ids);
    expect(FIELDS.find((x) => x.id === 'c15')!.unlockAfter).toEqual([
      'c8',
      'c16',
      'embarcados-iot',
      'c17',
      'mobile',
      'computacao-quantica'
    ]);
  });

  it('C16 fecha a Parte 5 em catorze blocos, do CP-40 à plataforma interna (reformed 2026-12-09)', () => {
    const c16 = langs.pt.find((a) => a.id === 'c16')!;
    const ids = [
      'cp40-virtualizacao', 'chroot-e-jails', 'namespaces-e-cgroups', 'virtualizacao-containers',
      'docker-compose', 'dockerfile-por-dentro', 'containers-producao', 'kubernetes-basico',
      'cloud-aws', 'terraform-iac', 'serverless', 'nuvem-multi-regiao', 'finops-e-custos', 'capstone-plataforma'
    ];
    expect(c16.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c16')!.blocks.map((b) => b.id)).toEqual(ids);
    for (const gone of ['nuvem-devops', 'service-mesh-observabilidade']) {
      expect(langs.pt.flatMap((a) => a.blocks).some((b) => b.id === gone), gone).toBe(false);
    }
    const pc = (id: string) => c16.blocks.find((b) => b.id === id)!.requires ?? [];
    // a escada do isolamento abre o campo e o contêiner fecha a primeira estação
    expect(pc('cp40-virtualizacao')).toEqual(['sistemas-arquivos']);
    expect(pc('chroot-e-jails')).toEqual(['cp40-virtualizacao']);
    expect(pc('namespaces-e-cgroups')).toEqual(['chroot-e-jails']);
    expect(pc('virtualizacao-containers')).toEqual(['namespaces-e-cgroups', 'sistemas-arquivos', 'so-processos']);
    expect(pc('docker-compose')).toEqual(['virtualizacao-containers', 'api-rest']);
    expect(pc('dockerfile-por-dentro')).toEqual(['docker-compose']);
    expect(pc('containers-producao')).toEqual(['dockerfile-por-dentro', 'virtualizacao-containers', 'docker-compose']);
    expect(pc('kubernetes-basico')).toEqual(['containers-producao']);
    expect(pc('cloud-aws')).toEqual(['kubernetes-basico']);
    expect(pc('terraform-iac')).toEqual(['cloud-aws', 'cicd-deploy']);
    expect(pc('serverless')).toEqual(['terraform-iac']);
    expect(pc('nuvem-multi-regiao')).toEqual(['serverless', 'cloud-aws']);
    expect(pc('finops-e-custos')).toEqual(['nuvem-multi-regiao']);
    expect(pc('capstone-plataforma')).toEqual(['finops-e-custos', 'nuvem-multi-regiao']);
    const kinds: Record<string, string> = {
      'cp40-virtualizacao': 'ideia', 'chroot-e-jails': 'mecanismo', 'namespaces-e-cgroups': 'mecanismo',
      'virtualizacao-containers': 'ferramenta', 'docker-compose': 'ferramenta', 'dockerfile-por-dentro': 'mecanismo',
      'containers-producao': 'projeto', 'kubernetes-basico': 'ferramenta', 'cloud-aws': 'ferramenta',
      'terraform-iac': 'ferramenta', 'serverless': 'ferramenta', 'nuvem-multi-regiao': 'ideia',
      'finops-e-custos': 'ideia', 'capstone-plataforma': 'projeto'
    };
    const layers: Record<string, number> = {
      'cp40-virtualizacao': 6, 'chroot-e-jails': 6, 'namespaces-e-cgroups': 6, 'virtualizacao-containers': 6,
      'docker-compose': 7, 'dockerfile-por-dentro': 7, 'containers-producao': 7, 'kubernetes-basico': 7,
      'cloud-aws': 7, 'terraform-iac': 7, 'serverless': 7, 'nuvem-multi-regiao': 7, 'finops-e-custos': 7, 'capstone-plataforma': 7
    };
    // todos os 14 blocos do campo c16 têm rebuild JS verificado (nuvem-multi-regiao incluído na revisão profunda)
    const semRebuild: string[] = [];
    for (const id of ids) {
      const block = c16.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(5);
      expect(block.layer, id).toBe(layers[id]);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      if (!semRebuild.includes(id)) {
        expect(['js', 'pyodide'], id).toContain(block.rebuild?.runtime);
        const minTests = block.rebuild?.runtime === 'pyodide' ? 6 : 10;
        expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(minTests);
        expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
        expect(block.rebuild?.starterCode, id).toContain('TODO');
      } else {
        expect(block.rebuild, id).toBeUndefined();
      }
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
    }
    // a espinha do campo: namespaces pagam a promissória do SO e o contêiner paga a da nuvem
    expect(c16.blocks.find((b) => b.id === 'cp40-virtualizacao')!.era).toBe('1967');
    expect(c16.blocks.find((b) => b.id === 'chroot-e-jails')!.era).toBe('1979');
    expect(c16.blocks.find((b) => b.id === 'namespaces-e-cgroups')!.era).toBe('2007');
    expect(c16.blocks.find((b) => b.id === 'namespaces-e-cgroups')!.blackBoxesPaid).toEqual(['namespace-cgroups']);
    expect(c16.blocks.find((b) => b.id === 'virtualizacao-containers')!.blackBoxesPaid).toEqual(['virtualizacao']);
    // a ordem plana do campo é a mesma dos dados: cobriu [0, 14) sem buraco
    expect(FIELDS.find((x) => x.id === 'c16')!.blockIds).toEqual(ids);
    // o campo continua atrás dos distribuídos inteiros e a Parte 6 só abre depois dele
    expect(FIELDS.find((x) => x.id === 'c16')!.unlockAfter).toEqual(['c11', 'c9']);
    expect(FIELDS.find((x) => x.id === 'c13')!.unlockAfter).toEqual(['c3', 'c12']);
  });

  it('c13 fecha a Parte 6 em vinte e um blocos, do perceptron ao mini-GPT + RL (CS2023)', () => {
    const c13 = langs.pt.find((a) => a.id === 'c13')!;
    const ids = [
      'ia-ml', 'perceptron-e-invernos', 'features-avaliacao', 'regressao-regularizacao',
      'arvores-boosting', 'ml-probabilistico', 'deep-learning', 'aprendizado-por-reforco', 'otimizacao-ml', 'visao-cnn',
      'nlp-embeddings', 'atencao-transformer', 'bert-gpt-pretraining', 'finetuning-alinhamento',
      'difusao-e-multimodal', 'interpretabilidade', 'evals-e-benchmarks', 'rag-avaliacao-llm',
      'agentes-seguranca-mlops', 'mlops-e-deploy', 'mini-gpt'
    ];
    expect(c13.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c13')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => c13.blocks.find((b) => b.id === id)!.requires ?? [];
    // a espinha do campo: o perceptron entra cedo, os novos blocos costuram a geração e o projeto fecha
    expect(pc('ia-ml')).toEqual(['calculo-otimizacao', 'estruturas-lineares', 'python-basico']);
    expect(pc('perceptron-e-invernos')).toEqual(['ia-ml']);
    expect(pc('features-avaliacao')).toEqual(['perceptron-e-invernos', 'ia-ml', 'python-basico']);
    expect(pc('regressao-regularizacao')).toEqual(['features-avaliacao']);
    expect(pc('arvores-boosting')).toEqual(['regressao-regularizacao', 'features-avaliacao']);
    expect(pc('ml-probabilistico')).toEqual(['arvores-boosting', 'features-avaliacao']);
    expect(pc('deep-learning')).toEqual(['ml-probabilistico', 'regressao-regularizacao']);
    expect(pc('otimizacao-ml')).toEqual(['deep-learning']);
    expect(pc('visao-cnn')).toEqual(['otimizacao-ml', 'deep-learning']);
    expect(pc('nlp-embeddings')).toEqual(['visao-cnn', 'python-basico']);
    expect(pc('atencao-transformer')).toEqual(['nlp-embeddings', 'deep-learning']);
    expect(pc('bert-gpt-pretraining')).toEqual(['atencao-transformer']);
    expect(pc('finetuning-alinhamento')).toEqual(['bert-gpt-pretraining']);
    expect(pc('difusao-e-multimodal')).toEqual(['finetuning-alinhamento']);
    expect(pc('interpretabilidade')).toEqual(['difusao-e-multimodal']);
    expect(pc('evals-e-benchmarks')).toEqual(['interpretabilidade']);
    expect(pc('rag-avaliacao-llm')).toEqual(['evals-e-benchmarks', 'bert-gpt-pretraining', 'nlp-embeddings']);
    expect(pc('agentes-seguranca-mlops')).toEqual(['rag-avaliacao-llm', 'finetuning-alinhamento', 'owasp-top10']);
    expect(pc('mlops-e-deploy')).toEqual(['agentes-seguranca-mlops']);
    expect(pc('mini-gpt')).toEqual(['mlops-e-deploy']);
    const kinds: Record<string, string> = {
      'ia-ml': 'ideia', 'perceptron-e-invernos': 'ideia', 'features-avaliacao': 'ideia',
      'regressao-regularizacao': 'mecanismo', 'arvores-boosting': 'mecanismo',
      'ml-probabilistico': 'mecanismo', 'aprendizado-por-reforco': 'mecanismo', 'deep-learning': 'mecanismo', 'otimizacao-ml': 'mecanismo',
      'visao-cnn': 'mecanismo', 'nlp-embeddings': 'mecanismo', 'atencao-transformer': 'mecanismo',
      'bert-gpt-pretraining': 'mecanismo', 'finetuning-alinhamento': 'mecanismo',
      'difusao-e-multimodal': 'mecanismo', 'interpretabilidade': 'ideia',
      'evals-e-benchmarks': 'ferramenta', 'rag-avaliacao-llm': 'ferramenta',
      'agentes-seguranca-mlops': 'ferramenta', 'mlops-e-deploy': 'ferramenta', 'mini-gpt': 'projeto'
    };
    // sem rebuild: as duas ideias antigas do campo (cláusula da rodada); perceptron e interpretabilidade
    // nascem com reconstrução JS medida, como o CP-40 e o FinOps da Parte 5
    const semRebuild = ['ia-ml', 'features-avaliacao'];
    for (const id of ids) {
      const block = c13.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBe(kinds[id]);
      expect(block.part, id).toBe(6);
      expect(block.layer, id).toBe(7);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.en.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
      if (!semRebuild.includes(id)) {
        expect(['js', 'pyodide'], id).toContain(block.rebuild?.runtime);
        const minTests = block.rebuild?.runtime === 'pyodide' ? 6 : 10;
        expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(minTests);
        expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
        expect(block.rebuild?.starterCode, id).toContain('TODO');
      } else {
        expect(block.rebuild, id).toBeUndefined();
      }
      expect(block.depth, id).toBeGreaterThanOrEqual(1);
      expect(block.depth, id).toBeLessThanOrEqual(4);
    }
    // a matemática mora no trilho sob demanda, nunca como pré-requisito do grafo
    const mjit = (id: string) => c13.blocks.find((b) => b.id === id)!.mathJustInTime ?? [];
    expect(mjit('ia-ml')).toEqual(['prob-estatistica']);
    expect(mjit('regressao-regularizacao')).toEqual(['algebra-linear', 'calculo-otimizacao']);
    expect(mjit('ml-probabilistico')).toEqual(['prob-estatistica']);
    expect(mjit('deep-learning')).toEqual(['calculo-otimizacao']);
    expect(mjit('atencao-transformer')).toEqual(['algebra-linear']);
    // as promissórias do campo são pagas onde o livro-razão manda
    expect(c13.blocks.find((b) => b.id === 'perceptron-e-invernos')!.era).toBe('1958');
    expect(c13.blocks.find((b) => b.id === 'atencao-transformer')!.era).toBe('2017');
    expect(c13.blocks.find((b) => b.id === 'atencao-transformer')!.blackBoxesPaid).toEqual(['llm-transformer', 'modelo-de-bigramas']);
    expect(c13.blocks.find((b) => b.id === 'nlp-embeddings')!.blackBoxesPaid).toEqual(['tokenizacao-bpe']);
    expect(c13.blocks.find((b) => b.id === 'finetuning-alinhamento')!.blackBoxesPaid).toEqual(['llm-alinhamento']);
    expect(c13.blocks.find((b) => b.id === 'agentes-seguranca-mlops')!.blackBoxesPaid).toEqual(['agente-llm']);
    expect(c13.blocks.find((b) => b.id === 'deep-learning')!.blackBoxesOpened).toEqual(['gpu-paralelismo']);
    // a ordem plana do campo é a mesma dos dados: cobriu [0, 20) sem buraco
    expect(FIELDS.find((x) => x.id === 'c13')!.blockIds).toEqual(ids);
    expect(FIELDS.find((x) => x.id === 'c13')!.unlockAfter).toEqual(['c3', 'c12']);
  });

  it('C1 is the 17-block math ramp (reformed 2026-09-26, cost before tools in 7A)', () => {
    const c1 = langs.pt.find((a) => a.id === 'c1')!;
    expect(c1.blocks.map((b) => b.id)).toEqual([
      'fracoes-razoes-porcentagem', 'potencias-raizes-logaritmos', 'algebra-basica',
      'funcoes-e-graficos', 'somas-e-series', 'logica-e-quantificadores',
      'provas-e-contraexemplos', 'conjuntos-relacoes-funcoes', 'inducao-e-recursao',
      'contagem-e-combinatoria', 'teoria-numeros', 'grafos-intro',
      'prob-estatistica', 'big-o', 'recorrencias-divide-conquer',
      'algebra-linear', 'calculo-otimizacao'
    ]);
  });

  it('eletricidade-ao-chip nasce em B11 com os nove blocos do chão físico (Parte 1)', () => {
    const f = langs.pt.find((a) => a.id === 'eletricidade-ao-chip')!;
    const ids = [
      'semicondutor-fisica', 'eletricidade-e-circuito', 'rele-e-valvula',
      'transistor-moore', 'transistor-cmos', 'sinais-analogico-digital',
      'circuito-integrado', 'lei-de-moore', 'fabricacao-de-chips'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'eletricidade-ao-chip')!.blocks.map((b) => b.id)).toEqual(ids);
    // o chão físico vem antes da porta lógica: lógica digital perde transistor e sinais
    expect(f.blocks.some((b) => b.id === 'portas-logica')).toBe(false);
  });

  it('logica-digital fecha em 15 blocos com as quatro peças do B12–B14', () => {
    const f = langs.pt.find((a) => a.id === 'logica-digital')!;
    const ids = [
      'portas-logica', 'portas-universais', 'inteiros-complemento2',
      'somadores-subtratores', 'multiplexadores-decodificadores', 'ula-circuitos',
      'karnaugh-minimizacao', 'relogio-clock-sincronismo', 'latches-flipflops',
      'registradores-contadores', 'memorias-sram-dram', 'memoria-associativa',
      'barramentos-e-buffers', 'maquinas-estado', 'ponto-flutuante-ieee'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'logica-digital')!.blocks.map((b) => b.id)).toEqual(ids);
  });

  it('programa-armazenado fecha a Parte 1 em treze blocos (B15–B17)', () => {
    const f = langs.pt.find((a) => a.id === 'programa-armazenado')!;
    const ids = [
      'arquitetura', 'von-neumann-edsac', 'cpu-hack', 'conjunto-instrucoes-isa',
      'codigo-maquina-encoding', 'primeiro-programa-binario', 'boot-kernel',
      'microarquitetura-intro', 'pipeline-paralelismo', 'predicao-desvios',
      'memoria-cache', 'paralelismo-simd', 'risc-cisc-arm'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'programa-armazenado')!.blocks.map((b) => b.id)).toEqual(ids);
    // os dois blocos novos da Parte 1 não se perderam e o campo não tem buraco
    expect(f.blocks.some((b) => b.id === 'von-neumann-edsac')).toBe(true);
    expect(f.blocks.some((b) => b.id === 'primeiro-programa-binario')).toBe(true);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // a escada: a ideia de 1945 antes do ciclo, o primeiro programa depois do encoding
    expect(pc('von-neumann-edsac')).toContain('arquitetura');
    expect(pc('cpu-hack')).toContain('von-neumann-edsac');
    expect(pc('primeiro-programa-binario')).toContain('codigo-maquina-encoding');
    expect(pc('boot-kernel')).toContain('primeiro-programa-binario');
  });

  it('assembly-montador fecha a Parte 2 em oito blocos (B18–B19)', () => {
    const f = langs.pt.find((a) => a.id === 'assembly-montador')!;
    const ids = [
      'assembly-riscv', 'mnemonicos-wilkes', 'registradores-pilha-chamadas',
      'modos-enderecamento', 'convencao-de-chamadas',
      'interrupcoes-excecoes', 'montador-por-dentro', 'montador-projeto'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'assembly-montador')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // do número ao nome: Wilkes vem depois do assembly, registradores/pilha antes de modos
    expect(pc('assembly-riscv')).toContain('codigo-maquina-encoding');
    expect(pc('mnemonicos-wilkes')).toContain('assembly-riscv');
    expect(pc('registradores-pilha-chamadas')).toContain('mnemonicos-wilkes');
    expect(pc('modos-enderecamento')).toContain('registradores-pilha-chamadas');
    // o montador fecha o campo: interrupções -> duas passadas -> projeto
    expect(pc('montador-por-dentro')).toContain('interrupcoes-excecoes');
    expect(pc('montador-projeto')).toContain('montador-por-dentro');
    for (const id of ids) {
      expect(f.blocks.find((b) => b.id === id)!.kind, id).toBeTruthy();
      expect(f.blocks.find((b) => b.id === id)!.layer, id).toBe(4);
      expect(f.blocks.find((b) => b.id === id)!.asOf, id).toBe('2026-12');
    }
    expect(f.blocks.find((b) => b.id === 'montador-projeto')!.kind).toBe('projeto');
    expect(f.blocks.find((b) => b.id === 'mnemonicos-wilkes')!.kind).toBe('ideia');
  });

  it('primeira-geracao abre a Parte 2 em sete blocos (B20–B21)', () => {
    const f = langs.pt.find((a) => a.id === 'primeira-geracao')!;
    const ids = [
      'hopper-a0', 'fortran-1957', 'cobol-lisp-algol', 'compilador-vs-interpretador',
      'arvore-das-linguagens', 'geracao-de-linguagens', 'calculadora-maquina-de-pilha'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'primeira-geracao')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // a fita do A-0 vem depois do montador; o projeto fecha a cadeia do campo
    expect(pc('hopper-a0')).toContain('montador-projeto');
    expect(pc('fortran-1957')).toContain('hopper-a0');
    expect(pc('cobol-lisp-algol')).toContain('fortran-1957');
    expect(pc('calculadora-maquina-de-pilha')).toContain('geracao-de-linguagens');
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBeTruthy();
      expect(block.layer, id).toBe(4);
      expect(block.part, id).toBe(2);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.rebuild?.runtime, id).toBe('js');
      expect(block.aiLab?.verifyCommand, `${id}: verifyCommand`).toBeTruthy();
    }
    expect(f.blocks.find((b) => b.id === 'fortran-1957')!.era).toBe('1957');
    expect(f.blocks.find((b) => b.id === 'calculadora-maquina-de-pilha')!.kind).toBe('projeto');
    // o campo seguinte exige este: a cadeia não pula a primeira geração
    expect(FIELDS.find((x) => x.id === 'c-e-unix')!.unlockAfter).toEqual(['primeira-geracao']);
  });

  it('c-e-unix fecha o primeiro C em doze blocos, do Unix ao C de 2026 (B22–B23)', () => {
    const f = langs.pt.find((a) => a.id === 'c-e-unix')!;
    const ids = [
      'unix-e-o-c', 'c-ponteiros-memoria', 'c-structs-alocacao', 'pre-processador-e-macros',
      'tipos-e-undefined-behavior', 'compilacao-separada', 'c-arquivos-e-io',
      'c-processos-e-pipes', 'malloc-por-dentro', 'biblioteca-padrao-c', 'cat-wc-em-c', 'c-em-2026'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c-e-unix')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // o C nasce para portar o Unix e ancora no último bloco da primeira geração
    expect(pc('unix-e-o-c')).toContain('calculadora-maquina-de-pilha');
    expect(pc('c-ponteiros-memoria')).toContain('unix-e-o-c');
    // a cadeia anda do endereço ao sistema e só então fecha no C de hoje
    expect(pc('c-structs-alocacao')).toContain('c-ponteiros-memoria');
    expect(pc('pre-processador-e-macros')).toContain('c-structs-alocacao');
    expect(pc('tipos-e-undefined-behavior')).toContain('pre-processador-e-macros');
    expect(pc('compilacao-separada')).toContain('tipos-e-undefined-behavior');
    expect(pc('c-arquivos-e-io')).toContain('compilacao-separada');
    expect(pc('c-processos-e-pipes')).toContain('c-arquivos-e-io');
    expect(pc('malloc-por-dentro')).toContain('c-processos-e-pipes');
    expect(pc('biblioteca-padrao-c')).toContain('malloc-por-dentro');
    expect(pc('cat-wc-em-c')).toContain('biblioteca-padrao-c');
    expect(pc('c-em-2026')).toContain('cat-wc-em-c');
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBeTruthy();
      expect(block.part, id).toBe(2);
      expect([4, 5], id).toContain(block.layer);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.rebuild?.runtime, id).toBe('js');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      // autocontido: o comando inline não pode depender de módulo do repositório
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
    }
    expect(f.blocks.find((b) => b.id === 'unix-e-o-c')!.era).toBe('1972');
    expect(f.blocks.find((b) => b.id === 'unix-e-o-c')!.layer).toBe(4);
    expect(f.blocks.find((b) => b.id === 'c-arquivos-e-io')!.layer).toBe(5);
    expect(f.blocks.find((b) => b.id === 'cat-wc-em-c')!.kind).toBe('projeto');
    expect(f.blocks.find((b) => b.id === 'c-em-2026')!.kind).toBe('ideia');
    // a bancada continua atrás do campo inteiro: o C vem antes da ferramenta
    expect(FIELDS.find((x) => x.id === 'bancada')!.unlockAfter).toEqual(['c-e-unix']);
  });

  it('bancada fecha a ferramenta real em onze blocos, do terminal ao mini-shell (B24–B25)', () => {
    const f = langs.pt.find((a) => a.id === 'bancada')!;
    const ids = [
      'terminal-e-shell', 'tty-e-historia-do-terminal', 'path-e-ambiente',
      'editor-de-texto', 'man-e-documentacao', 'instalacao-ambiente',
      'gcc-e-o-compilador', 'linker-loader-elf', 'build-make-cmake',
      'debug-gdb-valgrind', 'mini-shell-em-c'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'bancada')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // o shell pousa no Unix, e a instalação do ambiente abre o caminho para o toolchain
    expect(pc('terminal-e-shell')).toEqual(['unix-e-o-c']);
    expect(pc('tty-e-historia-do-terminal')).toContain('terminal-e-shell');
    expect(pc('path-e-ambiente')).toContain('tty-e-historia-do-terminal');
    expect(pc('editor-de-texto')).toContain('path-e-ambiente');
    expect(pc('man-e-documentacao')).toContain('editor-de-texto');
    expect(pc('instalacao-ambiente')).toContain('man-e-documentacao');
    expect(pc('gcc-e-o-compilador')).toContain('instalacao-ambiente');
    expect(pc('linker-loader-elf')).toContain('gcc-e-o-compilador');
    expect(pc('build-make-cmake')).toContain('linker-loader-elf');
    expect(pc('debug-gdb-valgrind')).toContain('build-make-cmake');
    expect(pc('mini-shell-em-c')).toEqual(['debug-gdb-valgrind']);
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBeTruthy();
      expect(block.part, id).toBe(2);
      expect([4, 5], id).toContain(block.layer);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.rebuild?.runtime, id).toBe('js');
      expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(10);
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
    }
    expect(f.blocks.find((b) => b.id === 'tty-e-historia-do-terminal')!.era).toBe('1950');
    expect(f.blocks.find((b) => b.id === 'gcc-e-o-compilador')!.era).toBe('1987');
    expect(f.blocks.find((b) => b.id === 'mini-shell-em-c')!.kind).toBe('projeto');
    expect(f.blocks.find((b) => b.id === 'mini-shell-em-c')!.layer).toBe(5);
    expect(f.blocks.find((b) => b.id === 'tty-e-historia-do-terminal')!.kind).toBe('ideia');
    // a bancada fica entre o C e o Python, sem atalho
    expect(FIELDS.find((x) => x.id === 'c2')!.unlockAfter).toEqual(['bancada']);
  });

  it('c2 abre o interpretador por dentro e fecha a Parte 2 em quinze blocos (B26–B28)', () => {
    const f = langs.pt.find((a) => a.id === 'c2')!;
    const ids = [
      'python-basico', 'interpretador-por-dentro', 'controle-de-fluxo',
      'strings-e-texto', 'funcoes', 'estruturas-essenciais', 'tipos-memoria',
      'orientacao-objetos', 'iteradores-e-geradores', 'arquivos-e-io',
      'debug-erros', 'pacotes-ambientes', 'testes-design', 'regex', 'projeto-python'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c2')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // o Python do campo entra depois da bancada de C, sem caixa-preta
    expect(pc('python-basico')).toEqual(['mini-shell-em-c']);
    expect(pc('interpretador-por-dentro')).toEqual(['python-basico']);
    expect(pc('controle-de-fluxo')).toEqual(['interpretador-por-dentro', 'python-basico']);
    expect(pc('funcoes')).toEqual(['strings-e-texto', 'controle-de-fluxo']);
    expect(pc('projeto-python')).toEqual(['regex', 'testes-design', 'arquivos-e-io']);
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBeTruthy();
      expect(block.part, id).toBe(2);
      expect([5, 6], id).toContain(block.layer);
      expect(block.asOf, id).toBe('2026-12');
      expect(['pyodide', 'regex'], id).toContain(block.rebuild?.runtime);
      const minTests = block.rebuild?.runtime === 'pyodide' ? 6 : 10;
      expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(minTests);
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      // autocontido: o comando inline não pode depender de módulo do repositório
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
    }
    expect(f.blocks.find((b) => b.id === 'python-basico')!.era).toBe('1991');
    expect(f.blocks.find((b) => b.id === 'interpretador-por-dentro')!.era).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'interpretador-por-dentro')!.kind).toBe('mecanismo');
    expect(f.blocks.find((b) => b.id === 'regex')!.rebuild?.runtime).toBe('regex');
    expect(f.blocks.find((b) => b.id === 'projeto-python')!.layer).toBe(6);
    // as promissórias do campo são emitidas e pagas dentro dele
    expect(f.blocks.find((b) => b.id === 'python-basico')!.blackBoxesOpened).toContain('python-sobre-c');
    expect(f.blocks.find((b) => b.id === 'funcoes')!.blackBoxesPaid).toEqual(['pilha-de-chamadas']);
    expect(
      f.blocks.find((b) => b.id === 'interpretador-por-dentro')!.blackBoxesPaid
    ).toEqual(['python-sobre-c', 'interpretador-python']);
    // o próximo campo continua atrás deste
    expect(FIELDS.find((x) => x.id === 'c3')!.unlockAfter).toEqual(['c2']);
  });

  it('c3 abre a Parte 3 em vinte blocos, do array ao projeto em C (B29–B30)', () => {
    const f = langs.pt.find((a) => a.id === 'c3')!;
    const ids = [
      'estruturas-lineares', 'pilhas-filas-deques', 'recursao', 'busca-binaria-divisao',
      'two-pointers', 'hash-dinamica', 'analise-amortizada', 'ordenacao-algoritmos',
      'arvores-binarias-bst', 'heaps-prioridade', 'arvores-avancadas', 'algoritmos-strings',
      'grafos-travessia', 'union-find', 'grafos-avancados', 'dp-greedy',
      'backtracking-e-poda', 'fluxo-np-pratica', 'benchmark-e-perfil', 'algoritmos-em-c'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c3')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // a memória explícita do C entra no primeiro bloco, e cada novo bloco tem seu pai
    expect(pc('estruturas-lineares')).toEqual(['estruturas-essenciais', 'c-ponteiros-memoria']);
    expect(pc('analise-amortizada')).toEqual(['hash-dinamica']);
    expect(pc('ordenacao-algoritmos')).toContain('analise-amortizada');
    expect(pc('backtracking-e-poda')).toEqual(['dp-greedy']);
    expect(pc('benchmark-e-perfil')).toEqual(['fluxo-np-pratica']);
    expect(pc('algoritmos-em-c')).toEqual(['benchmark-e-perfil']);
    // a matemática do c1 nunca entra em requires: o trilho é mathJustInTime
    const c1ids = new Set(langs.pt.find((a) => a.id === 'c1')!.blocks.map((b) => b.id));
    for (const b of f.blocks) {
      for (const r of b.requires ?? []) expect(c1ids.has(r), `${b.id} requires ${r}`).toBe(false);
      for (const m of b.mathJustInTime ?? []) expect(c1ids.has(m), `${b.id}: ${m}`).toBe(true);
    }
    for (const b of f.blocks) {
      expect(b.kind, b.id).toBeTruthy();
      expect(b.part, b.id).toBe(3);
      expect([5, 6], b.id).toContain(b.layer);
      expect(b.asOf, b.id).toBe('2026-12');
      expect(b.predecessor?.before.pt.length, b.id).toBeGreaterThan(80);
      expect(b.aiLab?.pitfalls.pt.length, b.id).toBe(3);
      const cmd = b.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${b.id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${b.id}: require`).toBe(false);
      if (['mecanismo', 'ferramenta', 'projeto'].includes(b.kind!)) {
        expect(['js', 'pyodide'], b.id).toContain(b.rebuild?.runtime);
        const minTests = b.rebuild?.runtime === 'pyodide' ? 6 : 10;
        expect(b.rebuild?.tests?.length, b.id).toBeGreaterThanOrEqual(minTests);
      }
    }
    // a análise amortizada é teoria, mas também reconstrói: a dobra medida
    expect(f.blocks.find((b) => b.id === 'analise-amortizada')!.rebuild?.tests?.length).toBeGreaterThanOrEqual(10);
    expect(f.blocks.find((b) => b.id === 'algoritmos-em-c')!.layer).toBe(6);
    expect(f.blocks.find((b) => b.id === 'algoritmos-em-c')!.kind).toBe('projeto');
    expect(f.blocks.find((b) => b.id === 'algoritmos-em-c')!.era).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'hash-dinamica')!.blackBoxesPaid).toEqual(['hash-conteudo']);
    // o unlocked do campo seguinte não mudou de porta
    expect(FIELDS.find((x) => x.id === 'c10')!.unlockAfter).toEqual(['c3']);
  });

  it('c6 cresce de doze para quatorze blocos, do telégrafo ao plantão da rede (P4c)', () => {
    const f = langs.pt.find((a) => a.id === 'c6')!;
    const ids = [
      'modelos-osi', 'telegrafo-arpanet', 'camada-fisica-enlace', 'ip-subredes', 'roteamento-bgp',
      'tcp-udp', 'sockets-pratica', 'dns-resolucao', 'redes-http', 'tls-certificados',
      'quic-e-http3', 'websocket-grpc', 'cdn-edge', 'diagnostico-rede'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c6')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // o campo entra pelo mapa, ganha a dor do circuito e só então desce a pilha
    expect(pc('modelos-osi')).toEqual(['primeiro-repositorio', 'sistemas-arquivos']);
    expect(pc('telegrafo-arpanet')).toEqual(['modelos-osi']);
    expect(pc('camada-fisica-enlace')).toEqual(['telegrafo-arpanet', 'modelos-osi']);
    expect(pc('tcp-udp')).toEqual(['roteamento-bgp']);
    expect(pc('quic-e-http3')).toEqual(['tls-certificados']);
    expect(pc('websocket-grpc')).toEqual(['quic-e-http3', 'tls-certificados']);
    expect(pc('cdn-edge')).toEqual(['websocket-grpc']);
    expect(pc('diagnostico-rede')).toEqual(['cdn-edge']);
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBeTruthy();
      expect(block.part, id).toBe(4);
      expect([6, 7], id).toContain(block.layer);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.pain.en.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.pt.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
    }
    // mecanismo, ferramenta e o simulador de pacotes reconstroem em JS, com teste medido
    for (const id of [
      'telegrafo-arpanet', 'camada-fisica-enlace', 'ip-subredes', 'roteamento-bgp', 'tcp-udp',
      'sockets-pratica', 'dns-resolucao', 'redes-http', 'tls-certificados', 'quic-e-http3',
      'websocket-grpc', 'diagnostico-rede'
    ]) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.rebuild?.runtime, id).toBe('js');
      expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(10);
      expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
      expect(block.rebuild?.starterCode, id).toContain('TODO');
    }
    // ...menos as duas ideias que não têm o que executar
    expect(f.blocks.find((b) => b.id === 'modelos-osi')!.rebuild).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'cdn-edge')!.rebuild).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'modelos-osi')!.kind).toBe('ideia');
    expect(f.blocks.find((b) => b.id === 'cdn-edge')!.kind).toBe('ideia');
    expect(f.blocks.find((b) => b.id === 'telegrafo-arpanet')!.kind).toBe('ideia');
    expect(f.blocks.find((b) => b.id === 'quic-e-http3')!.kind).toBe('mecanismo');
    expect(f.blocks.find((b) => b.id === 'quic-e-http3')!.layer).toBe(7);
    expect(f.blocks.find((b) => b.id === 'sockets-pratica')!.kind).toBe('ferramenta');
    // a espinha cronológica do campo: 1984, 1969, 1983, 1991 e 1999
    expect(f.blocks.find((b) => b.id === 'modelos-osi')!.era).toBe('1984');
    expect(f.blocks.find((b) => b.id === 'telegrafo-arpanet')!.era).toBe('1969');
    expect(f.blocks.find((b) => b.id === 'tcp-udp')!.era).toBe('1983');
    expect(f.blocks.find((b) => b.id === 'redes-http')!.era).toBe('1991');
    expect(f.blocks.find((b) => b.id === 'tls-certificados')!.era).toBe('1999');
    expect(f.blocks.find((b) => b.id === 'quic-e-http3')!.era).toBeUndefined();
    // as promissórias do campo: três abrem antes e são quitadas aqui
    expect(f.blocks.find((b) => b.id === 'tcp-udp')!.blackBoxesPaid).toEqual(['rede-tcp-ip']);
    expect(f.blocks.find((b) => b.id === 'dns-resolucao')!.blackBoxesPaid).toEqual(['dns-nome-ip']);
    expect(f.blocks.find((b) => b.id === 'redes-http')!.blackBoxesPaid).toEqual(['navegador-http']);
    expect(f.blocks.find((b) => b.id === 'tls-certificados')!.blackBoxesPaid).toEqual(['tls-handshake']);
    // a ordem plana do campo é a mesma dos dados: cobriu [0, 14) sem buraco
    expect(FIELDS.find((x) => x.id === 'c6')!.blockIds).toEqual(ids);
    // bancos continua atrás da rede inteira
    expect(FIELDS.find((x) => x.id === 'c7')!.unlockAfter).toEqual(['c5']);
  });

  it('c7 cresce de doze para dezesseis blocos, do arquivo ao motor de consultas (P4c/P4d)', () => {
    const f = langs.pt.find((a) => a.id === 'c7')!;
    const ids = [
      'arquivos-e-registros', 'modelagem', 'normalizacao', 'sql-basico', 'sql-avancado',
      'armazenamento-indices', 'indices-otimizacao', 'otimizador-consultas', 'transacoes-acid',
      'mvcc-e-isolamento', 'wal-recuperacao', 'nosql-modelos', 'replicacao-backup',
      'new-sql-distribuido', 'engenharia-dados', 'consultas-em-sql'
    ];
    expect(f.blocks.map((b) => b.id)).toEqual(ids);
    expect(langs.en.find((a) => a.id === 'c7')!.blocks.map((b) => b.id)).toEqual(ids);
    const pc = (id: string) => f.blocks.find((b) => b.id === id)!.requires ?? [];
    // o campo abre no arquivo de largura fixa e fecha no motor que executa o SELECT
    expect(pc('arquivos-e-registros')).toEqual(['sistemas-arquivos']);
    expect(pc('modelagem')).toEqual(['arquivos-e-registros', 'estruturas-essenciais', 'sistemas-arquivos']);
    expect(pc('indices-otimizacao')).toEqual(['armazenamento-indices']);
    expect(pc('mvcc-e-isolamento')).toEqual(['transacoes-acid']);
    expect(pc('wal-recuperacao')).toEqual(['mvcc-e-isolamento', 'transacoes-acid']);
    expect(pc('new-sql-distribuido')).toEqual(['replicacao-backup']);
    expect(pc('engenharia-dados')).toEqual(['new-sql-distribuido', 'replicacao-backup']);
    expect(pc('consultas-em-sql')).toEqual(['engenharia-dados']);
    for (const id of ids) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.kind, id).toBeTruthy();
      expect(block.part, id).toBe(4);
      expect(block.layer, id).toBe(6);
      expect(block.asOf, id).toBe('2026-12');
      expect(block.predecessor?.before.pt.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.pain.en.length, id).toBeGreaterThan(80);
      expect(block.predecessor?.invention.pt.length, id).toBeGreaterThan(80);
      expect(block.aiLab?.pitfalls.pt.length, id).toBe(3);
      expect(block.aiLab?.pitfalls.en.length, id).toBe(3);
      expect(block.aiLab?.promptTemplate.pt, id).toContain('{blocos}');
      const cmd = block.aiLab?.verifyCommand ?? '';
      expect(cmd.startsWith('node -e'), `${id}: verifyCommand`).toBe(true);
      expect(cmd.includes("require('./"), `${id}: require`).toBe(false);
    }
    // mecanismos/ferramentas/projetos reconstroem em SQL real ou JS (internos de motor)
    for (const id of [
      'arquivos-e-registros', 'sql-basico', 'sql-avancado', 'armazenamento-indices',
      'indices-otimizacao', 'otimizador-consultas', 'mvcc-e-isolamento', 'wal-recuperacao',
      'replicacao-backup', 'new-sql-distribuido', 'engenharia-dados', 'consultas-em-sql'
    ]) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(['js', 'sql'], id).toContain(block.rebuild?.runtime);
      const minTests = block.rebuild?.runtime === 'sql' ? 3 : 10;
      expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(minTests);
      expect(block.rebuild?.solutionCheck?.length, id).toBeGreaterThan(40);
      expect(block.rebuild?.starterCode, id).toContain('TODO');
    }
    // modelagem, normalização e ACID agora praticam direto em SQL real; NoSQL fica em prosa
    for (const id of ['modelagem', 'normalizacao', 'transacoes-acid']) {
      const block = f.blocks.find((b) => b.id === id)!;
      expect(block.rebuild?.runtime, id).toBe('sql');
      expect(block.rebuild?.tests?.length, id).toBeGreaterThanOrEqual(3);
      expect(block.kind, id).toBe('ideia');
    }
    expect(f.blocks.find((b) => b.id === 'nosql-modelos')!.rebuild).toBeUndefined();
    expect(f.blocks.find((b) => b.id === 'nosql-modelos')!.kind).toBe('ideia');
    expect(f.blocks.find((b) => b.id === 'arquivos-e-registros')!.kind).toBe('ideia');
    expect(f.blocks.find((b) => b.id === 'consultas-em-sql')!.kind).toBe('projeto');
    expect(f.blocks.find((b) => b.id === 'mvcc-e-isolamento')!.kind).toBe('mecanismo');
    // a espinha cronológica do campo: 1960, 1970, 1974, 1972 e 1983
    expect(f.blocks.find((b) => b.id === 'arquivos-e-registros')!.era).toBe('1960');
    expect(f.blocks.find((b) => b.id === 'modelagem')!.era).toBe('1970');
    expect(f.blocks.find((b) => b.id === 'sql-basico')!.era).toBe('1974');
    expect(f.blocks.find((b) => b.id === 'armazenamento-indices')!.era).toBe('1972');
    expect(f.blocks.find((b) => b.id === 'transacoes-acid')!.era).toBe('1983');
    for (const id of ['mvcc-e-isolamento', 'new-sql-distribuido', 'consultas-em-sql']) {
      expect(f.blocks.find((b) => b.id === id)!.era, id).toBeUndefined();
    }
    // promissórias: o índice abre no SQL e quita no armazenamento; replicação abre o consenso
    expect(f.blocks.find((b) => b.id === 'sql-basico')!.blackBoxesOpened).toEqual(['indice-btree']);
    expect(f.blocks.find((b) => b.id === 'armazenamento-indices')!.blackBoxesPaid).toEqual(['indice-btree']);
    expect(f.blocks.find((b) => b.id === 'replicacao-backup')!.blackBoxesOpened).toEqual(['consenso-distribuido']);
    // a matemática do c1 nunca entra em requires: o índice é mathJustInTime
    const c1ids = new Set(langs.pt.find((a) => a.id === 'c1')!.blocks.map((b) => b.id));
    for (const b of f.blocks) {
      for (const r of b.requires ?? []) expect(c1ids.has(r), `${b.id} requires ${r}`).toBe(false);
      for (const m of b.mathJustInTime ?? []) expect(c1ids.has(m), `${b.id}: ${m}`).toBe(true);
    }
    expect(f.blocks.find((b) => b.id === 'indices-otimizacao')!.mathJustInTime).toEqual(['big-o']);
    // a ordem plana do campo é a mesma dos dados: cobriu [0, 16) sem buraco
    expect(FIELDS.find((x) => x.id === 'c7')!.blockIds).toEqual(ids);
    // a segurança (c12) abre com Redes, em paralelo aos Bancos
    expect(FIELDS.find((x) => x.id === 'c12')!.unlockAfter).toEqual(['c6']);
  });

  it('keyTerms blocks have the documented schema and are not empty', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.blocks)) {
        for (const b of t.content ?? []) {
          if (b.type !== 'keyTerms') continue;
          expect(b.items.length, t.id).toBeGreaterThanOrEqual(3);
          for (const item of b.items) {
            expect(item.term.length, t.id).toBeGreaterThan(1);
            expect(item.text.length, t.id).toBeGreaterThan(5);
          }
        }
      }
    }
  });
  it('toda prova tem 10 questões', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.blocks)) {
        expect(t.quiz.length, t.id).toBe(10);
      }
    }
  });

  it('linhas do tempo em ordem cronológica', () => {
    const key = (y: string): number => {
      const m = y.match(/\d{3,4}/);
      if (!m) return Number.MAX_SAFE_INTEGER; // "Hoje", "Sempre" vão por último
      const n = parseInt(m[0], 10);
      return /a\.C|BC/.test(y) ? -n : n;
    };
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.blocks)) {
        for (const b of t.content ?? []) {
          if (b.type !== 'timeline') continue;
          const ks = b.items.map((i) => key(i.year));
          expect([...ks].sort((x, y) => x - y), `${t.id}: ${ks.join(',')}`).toEqual(ks);
        }
      }
    }
  });

  for (const [lang, areas] of Object.entries(langs)) {
    it(`${lang}: every question is valid for its qtype`, () => {
      for (const a of areas) {
        for (const t of a.blocks) {
          expect(t.quiz.length).toBeGreaterThanOrEqual(3);
          for (const q of t.quiz) {
            expect(q.kind, `${t.id}/${q.id}: kind explícito`).toBeTruthy();
            const kind = q.kind ?? 'multiple';
            expect((q.question ?? '').trim().length, `${t.id}/${q.id}: question`).toBeGreaterThan(5);
            expect(q.explanation.length, `${t.id}/${q.id}: explanation`).toBeGreaterThan(10);
            if (kind === 'ordering') {
              expect(q.options, `${t.id}/${q.id}: ordering sem options espúrio`).toBeUndefined();
              expect(q.correctIndex, `${t.id}/${q.id}: ordering sem correctIndex espúrio`).toBeUndefined();
              expect(q.items?.length ?? 0).toBeGreaterThanOrEqual(2);
              expect((q.items ?? []).every((item) => item.trim().length > 0), `${t.id}/${q.id}: items`).toBe(true);
            } else if (kind === 'match') {
              expect(q.options, `${t.id}/${q.id}: match sem options espúrio`).toBeUndefined();
              expect(q.correctIndex, `${t.id}/${q.id}: match sem correctIndex espúrio`).toBeUndefined();
              expect(q.pairs?.length ?? 0).toBeGreaterThanOrEqual(2);
              expect(new Set((q.pairs ?? []).map((p) => p.id)).size).toBe((q.pairs ?? []).length);
              expect((q.pairs ?? []).every((p) => p.left.trim().length > 0 && p.right.trim().length > 0), `${t.id}/${q.id}: pairs`).toBe(true);
            } else {
              expect(q.options).toHaveLength(4);
              expect(q.correctIndex).toBeGreaterThanOrEqual(0);
              expect(q.correctIndex).toBeLessThanOrEqual(3);
              expect(new Set(q.options!).size).toBe(4);
              expect(q.options!.every((option) => option.trim().length > 0), `${t.id}/${q.id}: options`).toBe(true);
            }
            if (kind === 'visual') {
              expect(q.image?.src).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//);
            }
          }
        }
      }
    });
  }

  it('correct answers are distributed across positions (no always-A)', () => {
    // só multiple/visual entram no balanço (ordering/match não têm correctIndex; editing conta como multiple)
    const counted = (q: { kind?: string }) => (q.kind ?? 'multiple') !== 'ordering' && q.kind !== 'match';
    for (const areas of Object.values(langs)) {
      const counts = [0, 0, 0, 0];
      let total = 0;
      for (const a of areas) {
        for (const t of a.blocks) {
          for (const q of t.quiz) {
            if (!counted(q)) continue;
            counts[q.correctIndex!]++;
            total++;
          }
        }
      }
      for (const c of counts) {
        expect(c / total).toBeGreaterThan(0.14);
        expect(c / total).toBeLessThan(0.4);
      }
    }
  });

  it('pt/en share the same block structure', () => {
    const ids = (areas: Area[]) => areas.flatMap((a) => a.blocks.map((t) => t.id));
    expect(ids(langs.en)).toEqual(ids(langs.pt));
  });

  it('pt/en quizzes share the same qids in the same order with the same answers', () => {
    const flat = (areas: Area[]) => areas.flatMap((a) => a.blocks);
    const ptTopics = flat(langs.pt);
    const enTopics = flat(langs.en);
    expect(ptTopics.map((t) => t.id)).toEqual(enTopics.map((t) => t.id));
    for (const ptTopic of ptTopics) {
      const enTopic = enTopics.find((t) => t.id === ptTopic.id)!;
      expect(enTopic.quiz.map((q) => q.id)).toEqual(ptTopic.quiz.map((q) => q.id));
      for (let i = 0; i < ptTopic.quiz.length; i++) {
        // ordering/match: paridade é de ids e ordem inicial (seed do qid); sem correctIndex
        const kind = ptTopic.quiz[i].kind ?? 'multiple';
        expect(enTopic.quiz[i].kind ?? 'multiple').toBe(kind);
        if (kind !== 'ordering' && kind !== 'match') {
          expect(enTopic.quiz[i].correctIndex).toBe(ptTopic.quiz[i].correctIndex);
        }
        if (kind === 'ordering') {
          expect(enTopic.quiz[i].items?.length).toBe(ptTopic.quiz[i].items?.length);
        }
        if (kind === 'match') {
          expect(enTopic.quiz[i].pairs?.map((p) => p.id)).toEqual(ptTopic.quiz[i].pairs?.map((p) => p.id));
        }
      }
    }
  });

  it('historia verbete is the full model (timeline + figures + cover + 6-question exam)', () => {
    for (const areas of Object.values(langs)) {
      const block = areas.flatMap((a) => a.blocks).find((t) => t.id === 'historia-da-computacao')!;
      const types = (block.content ?? []).map((b) => b.type);
      expect(types).toContain('timeline');
      expect(types).toContain('figures');
      expect(types).toContain('video');
      expect(types.filter((t) => t === 'heading').length).toBeGreaterThanOrEqual(3);
      expect(block.quiz.length).toBeGreaterThanOrEqual(6);
      expect(block.videos.length).toBeGreaterThanOrEqual(2);
      expect(block.cover?.src).toMatch(
        /^\/covers\/(fields|blocks)\/[a-z0-9-]+\.webp$|^https:\/\/(upload|thumb)\.wikimedia\.org\//
      );
      if (block.cover?.src.startsWith('/covers/')) {
        expect(existsSync(`static${block.cover.src}`), 'capa local ausente em static/').toBe(true);
      }
    }
  });

  it('verbete blocks are valid (timeline + figures have content)', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.blocks)) {
        for (const b of t.content ?? []) {
          if (b.type === 'timeline') {
            expect(b.items.length).toBeGreaterThanOrEqual(3);
            for (const item of b.items) {
              expect(item.year.length).toBeGreaterThan(0);
              expect(item.title.length).toBeGreaterThan(0);
              expect(item.text.length).toBeGreaterThan(10);
            }
          }
          if (b.type === 'figures') {
            expect(b.items.length).toBeGreaterThanOrEqual(3);
            for (const item of b.items) {
              expect(item.name.length).toBeGreaterThan(1);
              expect(item.role.length).toBeGreaterThan(1);
              expect(item.text.length).toBeGreaterThan(10);
              if (item.src) {
                expect(item.src).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//);
                expect(item.creditUrl).toMatch(/^https:\/\//);
              }
            }
          }
          if (b.type === 'image') {
            expect(b.src).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//);
            expect(b.creditUrl).toMatch(/^https:\/\//);
          }
          if (b.type === 'svg' || b.type === 'interactive') {
            expect(b.id.length).toBeGreaterThan(1);
          }
          const md = (b as { minDepth?: number }).minDepth;
          if (md !== undefined) expect([1, 2, 3, 4]).toContain(md);
          if (b.type === 'overview') {
            expect(b.items.length).toBeGreaterThanOrEqual(1);
            for (const item of b.items) {
              expect(item.label.length).toBeGreaterThan(1);
            }
          }
        }
        if (t.cover) {
          expect(t.cover.src).toMatch(
            /^\/covers\/(fields|blocks)\/[a-z0-9-]+\.webp$|^https:\/\/(upload|thumb)\.wikimedia\.org\//
          );
          if (t.cover.src.startsWith('/covers/')) {
            expect(existsSync(`static${t.cover.src}`), `${t.id}: capa local ausente em static/`).toBe(true);
          } else {
            expect(t.cover.creditUrl, `${t.id}: capa do Commons sem creditUrl`).toMatch(
              /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/
            );
          }
          expect(t.cover.alt.length).toBeGreaterThan(5);
        }
      }
    }
  });

  it('youtube playlists/channels carry an explicit thumb (no auto cover)', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.blocks)) {
        for (const v of t.videos) {
          if (v.url.includes('youtube.com') && !v.url.includes('watch?v=')) {
            expect((v.thumb ?? '').length, `${t.id}: ${v.title}`).toBeGreaterThan(10);
          }
        }
      }
    }
  });

  it('readings are sites about the block, never the books themselves', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.blocks)) {
        const bookTitles = t.books.map((b) => b.title.toLowerCase());
        const bookUrls = t.books.map((b) => (b.url ?? '').toLowerCase()).filter(Boolean);
        for (const r of t.readings) {
          const rt = r.title.toLowerCase();
          for (const bt of bookTitles) {
            expect(rt === bt, `${t.id}: reading == book (${r.title})`).toBe(false);
          }
          if (r.url) {
            for (const bu of bookUrls) {
              expect(r.url.toLowerCase() === bu, `${t.id}: reading url == book url`).toBe(false);
            }
          }
        }
      }
    }
  });

  it('article embeds never repeat in aprofunde-se lists', () => {
    for (const [lang, areas] of Object.entries(langs)) {
      const arts = lang === 'pt' ? artsPt : artsEn;
      for (const a of areas) {
        for (const t of a.blocks) {
          const embeds = new Set(
            ((arts as Record<string, ContentBlock[]>)[t.id] ?? [])
              .filter((b) => b.type === 'video')
              .map((b) => (b as { youtubeId: string }).youtubeId)
          );
          for (const v of t.videos) {
            const m = v.url.match(/[?&]v=([A-Za-z0-9_-]{11})/);
            if (m) expect(embeds.has(m[1]), `${t.id}: ${v.title}`).toBe(false);
          }
        }
      }
    }
  });

  it('every resource (video/reading/book) has a one-line desc', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.blocks)) {
        for (const r of [...t.videos, ...t.readings, ...t.books]) {
          expect((r.desc ?? '').length, `${t.id}: ${r.title}`).toBeGreaterThan(10);
        }
      }
    }
  });

  it('no resource URL repeats across blocks (dedup; portraits excepted)', () => {
    for (const areas of Object.values(langs)) {
      const seen = new Map<string, string>();
      for (const t of areas.flatMap((a) => a.blocks)) {
        for (const u of [...t.videos.map((v) => v.url), ...t.readings.map((r) => r.url), ...t.books.map((b) => b.url ?? '')].filter(Boolean)) {
          expect(seen.has(u), `${t.id} reuses ${u} (first in ${seen.get(u)})`).toBe(false);
          seen.set(u, t.id);
        }
      }
    }
  });

  it('requires form a valid guide graph (§4)', () => {
    for (const areas of Object.values(langs)) {
      const blocks = areas.flatMap((a) => a.blocks);
      const ids = new Set(blocks.map((t) => t.id));
      for (const t of blocks) {
        const req = t.requires ?? [];
        expect(req.length, `${t.id} requires>3`).toBeLessThanOrEqual(3);
        expect(new Set(req).size, `${t.id} requires duplicado`).toBe(req.length);
        expect(req, `${t.id} auto-require`).not.toContain(t.id);
        for (const r of req) expect(ids.has(r), `${t.id} requires ${r}?`).toBe(true);
        expect((t.buildsOn ?? '').length, `${t.id} sem buildsOn`).toBeGreaterThan(10);
      }
      // acíclico
      const indeg = new Map(blocks.map((t) => [t.id, 0]));
      const outs = new Map(blocks.map((t) => [t.id, [] as string[]]));
      for (const t of blocks) for (const r of t.requires ?? []) { outs.get(r)!.push(t.id); indeg.set(t.id, indeg.get(t.id)! + 1); }
      const q = blocks.filter((t) => indeg.get(t.id) === 0).map((t) => t.id);
      let seen = 0;
      while (q.length) { const c = q.pop()!; seen++; for (const n of outs.get(c)!) { indeg.set(n, indeg.get(n)! - 1); if (indeg.get(n) === 0) q.push(n); } }
      expect(seen).toBe(blocks.length);
    }
  });

  it('depth é 1-4 em todo bloco (§6)', () => {
    for (const areas of Object.values(langs)) {
      for (const t of areas.flatMap((a) => a.blocks)) {
        expect([1, 2, 3, 4]).toContain(t.depth ?? 2);
      }
    }
  });

  it('requires point to same-or-earlier phases (§4, sem trava futura)', () => {
    for (const areas of Object.values(langs)) {
      const blocks = areas.flatMap((a) => a.blocks);
      const byId = new Map(blocks.map((t) => [t.id, t]));
      const phaseOf = (id: string) => FIELDS.findIndex((s) => s.blockIds.includes(id));
      for (const t of blocks) {
        for (const r of t.requires ?? []) {
          expect(byId.has(r), `${t.id} requires ${r}?`).toBe(true);
          expect(phaseOf(r), `${t.id} requer ${r} de fase futura`).toBeLessThanOrEqual(phaseOf(t.id));
        }
      }
    }
  });

  it('intro blocks have covers', () => {
    for (const areas of Object.values(langs)) {
      for (const bid of ['historia-da-computacao', 'cpu-hack', 'bits-bytes', 'como-estudar']) {
        const block = areas.flatMap((a) => a.blocks).find((t) => t.id === bid);
        expect(block?.cover?.src).toMatch(/^https:\/\//);
      }
    }
  });

  it('every block has at least one video with a valid URL', () => {
    for (const areas of Object.values(langs)) {
      for (const a of areas) {
        for (const t of a.blocks) {
          expect(t.videos.length).toBeGreaterThanOrEqual(1);
          for (const v of t.videos) {
            expect(v.title.length).toBeGreaterThan(5);
            expect(v.url).toMatch(/^https:\/\//);
          }
        }
      }
    }
  });

  it('intro blocks have wiki-style articles with media', () => {
    for (const areas of Object.values(langs)) {
      for (const bid of ['historia-da-computacao', 'cpu-hack', 'bits-bytes', 'como-estudar']) {
        const block = areas.flatMap((a) => a.blocks).find((t) => t.id === bid);
        const blocks = block?.content ?? [];
        expect(blocks.length).toBeGreaterThan(4);
        expect(blocks.some((b) => b.type === 'lede')).toBe(true);
        expect(blocks.some((b) => b.type === 'heading')).toBe(true);
      }
    }
  });

  it('retratos de atores aparecem em no máx 2 blocos (sem Hopper em toda aula)', () => {
    for (const areas of Object.values(langs)) {
      const seen = new Map<string, Set<string>>();
      for (const t of areas.flatMap((a) => a.blocks)) {
        for (const b of t.content ?? []) {
          if (b.type !== 'figures') continue;
          for (const item of b.items) {
            if (!item.src) continue;
            if (!seen.has(item.src)) seen.set(item.src, new Set());
            seen.get(item.src)!.add(t.id);
          }
        }
      }
      for (const [src, tids] of seen) {
        expect(tids.size, src.slice(0, 80)).toBeLessThanOrEqual(2);
      }
    }
  });

  it('capas são únicas por bloco', () => {
    for (const areas of Object.values(langs)) {
      const seen = new Map<string, string>();
      for (const t of areas.flatMap((a) => a.blocks)) {
        const src = t.cover?.src ?? '';
        expect(seen.has(src), `${t.id} repete capa de ${seen.get(src)}`).toBe(false);
        if (src) seen.set(src, t.id);
      }
    }
  });

  it('starterCodeEn e testsEn mantêm paridade e TODO nos blocos localizados (P2-3)', () => {
    const blocks = langs.en.flatMap((a) => a.blocks);
    let localized = 0;
    for (const b of blocks) {
      const rb = b.rebuild;
      if (!rb) continue;
      if (rb.starterCodeEn || rb.testsEn) {
        localized += 1;
        expect(typeof rb.starterCodeEn, b.id).toBe('string');
        expect(rb.starterCodeEn!.length, b.id).toBeGreaterThan(20);
        if (rb.starterCode?.includes('TODO')) {
          expect(rb.starterCodeEn, b.id).toContain('TODO');
        }
        expect(rb.testsEn?.length, b.id).toBe(rb.tests?.length);
      }
    }
    expect(localized).toBeGreaterThanOrEqual(36);
  });

  it('buildsOn em EN não vaza slugs crus de blocos em PT (P2-2)', () => {
    const allIds = new Set(langs.pt.flatMap((a) => a.blocks.map((b) => b.id)));
    const leaks: string[] = [];
    for (const b of langs.en.flatMap((a) => a.blocks)) {
      const text = b.buildsOn ?? '';
      for (const m of text.matchAll(/\b[a-z0-9]+(?:-[a-z0-9]+)+\b/g)) {
        if (allIds.has(m[0])) leaks.push(`${b.id}: ${m[0]}`);
      }
    }
    expect(leaks).toEqual([]);
  });
});
