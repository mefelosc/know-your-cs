import { describe, it, expect } from 'vitest';
// @ts-expect-error ambiente de teste Node (vitest); o projeto não tem @types/node
import { existsSync } from 'node:fs';
import {
  FIELDS,
  LEGACY_FIELD_REDIRECTS,
  allFieldIds,
  getField,
  legacyFieldTarget,
  blockField,
  fieldScore,
  isFieldDone,
  isFieldOpen,
  isBlockOpen,
  unlockDependencies,
  fieldOrder,
  fieldLabel,
  blockNeighbors
} from '$lib/fields';
import { allBlockIds, resourceCounts } from '$lib/curriculum';
import type { ProgressState } from '$lib/types';

const blank: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };
const counts = resourceCounts('pt');

function doneState(ids: string[]): ProgressState {
  const viewed: Record<string, true> = {};
  const quizBest: Record<string, number> = {};
  for (const id of ids) {
    quizBest[id] = 100;
    const n = counts[id] ?? 0;
    for (let i = 0; i < n; i++) viewed[`${id}#${i}`] = true;
  }
  return { quizBest, selfCheck: {}, viewed };
}

describe('field layer (32 campos ativos, B25 da v3)', () => {
  // B0 entrega o esqueleto: alguns campos nascem pequenos e crescem na Fase B.
  // Exceção declarada (blueprint §6): o campo-mapa nasceu com UM bloco e ganhou
  // os oito panorâmicos no Formato X (blocos 388); o mínimo dele é 9.
  // `c-e-unix` saiu da lista em B22–B23, quando fechou os doze blocos de C.
  const MIN_BLOCKS: Record<string, number> = { 'mapa-do-predio': 9 };
  it('cada campo tem o mínimo declarado de blocos (campo-mapa é 9, o resto 3)', () => {
    const min = (id: string) => MIN_BLOCKS[id] ?? 3;
    FIELDS.forEach((s) => {
      expect(s.blockIds.length, s.id).toBeGreaterThanOrEqual(min(s.id));
    });
  });

  it('covers exactly the curriculum blocks, no repeats', () => {
    const flat = FIELDS.flatMap((s) => s.blockIds);
    expect(new Set(flat).size).toBe(flat.length);
    expect(new Set(flat)).toEqual(new Set(allBlockIds()));
    expect(flat.length).toBe(388);
  });

  it('exposes stable field ids na ordem da jornada', () => {
    expect(allFieldIds()).toEqual([
      'aprender-a-aprender',
      'contar-e-calcular',
      'logica-e-informacao',
      'c1',
      'mapa-do-predio',
      'eletricidade-ao-chip',
      'logica-digital',
      'programa-armazenado',
      'assembly-montador',
      'primeira-geracao',
      'c-e-unix',
      'bancada',
      'controle-versao',
      'c2',
      'c3',
      'c5',
      'c6',
      'c7',
      'c10',
      'c8',
      'c12',
      'c9',
      'c14',
      'c11',
      'c16',
      'embarcados-iot',
      'c13',
      'c18',
      'c17',
      'mobile',
      'computacao-quantica',
      'c15'
    ]);
    expect(getField('aprender-a-aprender')?.blockIds).toContain('por-que-computar');
    expect(getField('c15')?.blockIds).toContain('etica-tecnologia');
    expect(getField('nope')).toBeUndefined();
    expect(getField('c0')).toBeUndefined();
    expect(getField('c4')).toBeUndefined();
    expect(getField('c4b')).toBeUndefined();
  });

  it('declara part (0–6), level, papel e icon em todo campo', () => {
    for (const f of FIELDS) {
      expect(Number.isInteger(f.part), f.id).toBe(true);
      expect(f.part, f.id).toBeGreaterThanOrEqual(0);
      expect(f.part, f.id).toBeLessThanOrEqual(6);
      expect(['intro', 'core', 'avancado'], f.id).toContain(f.level);
      expect(f.icon.length, f.id).toBeGreaterThan(0);
      if (f.papel !== undefined) expect(['rampa', 'final'], f.id).toContain(f.papel);
    }
    const rampa = FIELDS.filter((f) => f.papel === 'rampa').map((f) => f.id);
    expect(rampa).toEqual([
      'aprender-a-aprender',
      'contar-e-calcular',
      'logica-e-informacao',
      'mapa-do-predio'
    ]);
    expect(FIELDS.filter((f) => f.papel === 'final').map((f) => f.id)).toEqual(['c15']);
    // A Parte 0 é a rampa: nenhum campo dela pode ser `final`.
    for (const f of FIELDS) if (f.part === 0) expect(f.papel, f.id).not.toBe('final');
  });

  it('field score counts done blocks', () => {
    expect(fieldScore(blank, counts, 'aprender-a-aprender')).toEqual({
      done: 0,
      total: getField('aprender-a-aprender')!.blockIds.length
    });
    const one = doneState(['por-que-computar']);
    expect(fieldScore(one, counts, 'aprender-a-aprender').done).toBe(1);
    expect(isFieldDone(one, counts, 'aprender-a-aprender')).toBe(false);
  });

  it('paralelismo real: aprendizagem e matemática abrem com progresso vazio', () => {
    expect(isFieldOpen(blank, counts, 'aprender-a-aprender')).toBe(true);
    expect(isFieldOpen(blank, counts, 'c1')).toBe(true);
    expect(isFieldOpen(blank, counts, 'contar-e-calcular')).toBe(false);
    expect(isFieldOpen(blank, counts, 'bancada')).toBe(false);
  });

  it('a rampa anda em cadeia: contar espera aprender, lógica espera contar', () => {
    const aprender = doneState(getField('aprender-a-aprender')!.blockIds);
    expect(isFieldOpen(aprender, counts, 'contar-e-calcular')).toBe(true);
    expect(isFieldOpen(aprender, counts, 'logica-e-informacao')).toBe(false);
    const contar = doneState([
      ...getField('aprender-a-aprender')!.blockIds,
      ...getField('contar-e-calcular')!.blockIds
    ]);
    expect(isFieldOpen(contar, counts, 'logica-e-informacao')).toBe(true);
    expect(isFieldOpen(contar, counts, 'mapa-do-predio')).toBe(false);
  });

  it('bancada cobre os onze blocos da bancada real, do terminal ao mini-shell', () => {
    const ids = [
      'terminal-e-shell', 'tty-e-historia-do-terminal', 'path-e-ambiente',
      'editor-de-texto', 'man-e-documentacao', 'gcc-e-o-compilador',
      'linker-loader-elf', 'build-make-cmake', 'debug-gdb-valgrind',
      'instalacao-ambiente', 'mini-shell-em-c'
    ];
    expect(getField('bancada')!.blockIds).toEqual(ids);
    expect(blockField('mini-shell-em-c')?.field.id).toBe('bancada');
  });

  it('C vem antes de Python: a bancada abre o Campo 10, não a rampa', () => {
    const aprender = doneState(getField('aprender-a-aprender')!.blockIds);
    expect(isFieldOpen(aprender, counts, 'c2')).toBe(false);
    expect(isFieldOpen(doneState(getField('c1')!.blockIds), counts, 'c2')).toBe(false);
    // bancada 100% abre Python (o campo anterior na cadeia é a bancada, não c-e-unix)
    const bancada = doneState(getField('bancada')!.blockIds);
    expect(isFieldOpen(bancada, counts, 'c2')).toBe(true);
    // e a bancada só abre com C e Unix fechado.
    expect(isFieldOpen(bancada, counts, 'c-e-unix')).toBe(false);
  });

  it('a escada de unlockAfter é a escada real (B0 da v3)', () => {
    const ladder: Record<string, string[]> = {
      'aprender-a-aprender': [],
      'contar-e-calcular': ['aprender-a-aprender'],
      'logica-e-informacao': ['contar-e-calcular'],
      c1: [],
      'mapa-do-predio': ['logica-e-informacao'],
      'eletricidade-ao-chip': ['mapa-do-predio'],
      'logica-digital': ['eletricidade-ao-chip'],
      'programa-armazenado': ['logica-digital'],
      'assembly-montador': ['programa-armazenado'],
      'primeira-geracao': ['assembly-montador'],
      'c-e-unix': ['primeira-geracao'],
      bancada: ['c-e-unix'],
      'controle-versao': ['bancada'],
      c2: ['bancada'],
      c3: ['c2'],
      c5: ['c3'],
      c6: ['c5', 'controle-versao'],
      c7: ['c5'],
      c10: ['c3'],
      c8: ['c10', 'c5'],
      c12: ['c6'],
      c9: ['c6', 'c7', 'controle-versao'],
      c14: ['c6', 'c2'],
      c11: ['c5', 'c7', 'c14'],
      c16: ['c11', 'c9'],
      'embarcados-iot': ['c5'],
      c13: ['c3', 'c12'],
      c18: ['c13'],
      c17: ['c18'],
      mobile: ['c14', 'c5'],
      'computacao-quantica': ['c18', 'c10'],
      c15: ['c16', 'computacao-quantica', 'c13']
    };
    for (const f of FIELDS) expect(f.unlockAfter, f.id).toEqual(ladder[f.id]);
  });

  it('o DAG destrava em paralelo: SO abre Redes/Bancos/Embarcados; IA não espera a nuvem', () => {
    expect(isFieldOpen(blank, counts, 'c13')).toBe(false);
    expect(isFieldOpen(blank, counts, 'c15')).toBe(false);
    expect(isFieldOpen(blank, counts, 'controle-versao')).toBe(false);
    // fechar Algoritmos (c3) abre SO e Teoria, mas não Compiladores (precisa dos dois)
    const c3done = doneState(getField('c3')!.blockIds);
    expect(isFieldOpen(c3done, counts, 'c5')).toBe(true);
    expect(isFieldOpen(c3done, counts, 'c10')).toBe(true);
    expect(isFieldOpen(c3done, counts, 'c8')).toBe(false);
    expect(isFieldOpen(c3done, counts, 'c13')).toBe(false);
    // fechar o SO abre Bancos e Embarcados na hora; Redes ainda espera o Git
    const c5done = doneState([...getField('c3')!.blockIds, ...getField('c5')!.blockIds]);
    expect(isFieldOpen(c5done, counts, 'c7')).toBe(true);
    expect(isFieldOpen(c5done, counts, 'embarcados-iot')).toBe(true);
    expect(isFieldOpen(c5done, counts, 'c6')).toBe(false);
    expect(isFieldOpen(c5done, counts, 'mobile')).toBe(false);
    // Git + SO abrem Redes; Bancada abre Git e Python em paralelo
    const gitdone = doneState(getField('controle-versao')!.blockIds);
    expect(isFieldOpen(gitdone, counts, 'c6')).toBe(false);
    const soGit = doneState([
      ...getField('c3')!.blockIds, ...getField('c5')!.blockIds, ...getField('controle-versao')!.blockIds
    ]);
    expect(isFieldOpen(soGit, counts, 'c6')).toBe(true);
    const bancadaDone = doneState(getField('bancada')!.blockIds);
    expect(isFieldOpen(bancadaDone, counts, 'controle-versao')).toBe(true);
    expect(isFieldOpen(bancadaDone, counts, 'c2')).toBe(true);
    // Distribuídos convergem SO + Bancos + Web; Cloud espera Distribuídos e Engenharia
    const c11done = doneState(getField('c11')!.blockIds);
    expect(isFieldOpen(c11done, counts, 'c16')).toBe(false);
    // Mobile abre com Web + SO, sem GPU nem nuvem
    const webSo = doneState([
      ...getField('c3')!.blockIds, ...getField('c5')!.blockIds, ...getField('c14')!.blockIds
    ]);
    expect(isFieldOpen(webSo, counts, 'mobile')).toBe(true);
    // o Fechamento espera Cloud, Quântica e IA — fechar só a Cloud não basta
    const c16 = doneState(getField('c16')!.blockIds);
    for (const id of ['c15', 'mobile', 'c13', 'embarcados-iot']) {
      expect(isFieldOpen(c16, counts, id), id).toBe(false);
    }
    // IA abre com Algoritmos + Segurança, sem depender de Cloud/Distribuídos
    const iaPortas = doneState([...getField('c3')!.blockIds, ...getField('c12')!.blockIds]);
    expect(isFieldOpen(iaPortas, counts, 'c13')).toBe(true);
    // A escada não destrava por vizinhança linear: c1 não abre programação.
    expect(isFieldOpen(doneState(getField('c1')!.blockIds), counts, 'c2')).toBe(false);
  });

  it('Parte 6 ganha embarcados, mobile e quântica antes do Fechamento renumerado', () => {
    expect(getField('embarcados-iot')!.blockIds).toEqual([
      'microcontrolador', 'gpio-e-sensores', 'embarcados-tempo-real',
      'firmware-e-bootloader', 'protocolos-iot', 'energia-e-consumo',
      'depuracao-embarcada', 'projeto-embarcado'
    ]);
    expect(getField('mobile')!.blockIds).toEqual([
      'mobile-plataformas', 'android-e-ios-por-dentro', 'ui-mobile-e-ciclo-de-vida',
      'offline-e-sincronizacao', 'lojas-e-distribuicao', 'testes-em-mobile', 'projeto-mobile'
    ]);
    expect(getField('computacao-quantica')!.blockIds).toEqual([
      'qubit-e-superposicao', 'portas-quanticas', 'emaranhamento',
      'algoritmos-quanticos', 'decoerencia-e-erros', 'quantica-em-2026'
    ]);
    for (const f of FIELDS) {
      expect(f.part, f.id).toBeGreaterThanOrEqual(0);
      if (['embarcados-iot', 'mobile', 'computacao-quantica'].includes(f.id)) {
        expect(f.part, f.id).toBe(6);
        expect(f.level, f.id).toBe('avancado');
      }
    }
    expect(fieldLabel(getField('embarcados-iot')!, 'pt')).toEqual({
      num: '25',
      title: 'Embarcados e IoT'
    });
    expect(fieldLabel(getField('mobile')!, 'en')).toEqual({ num: '29', title: 'Mobile' });
    expect(fieldLabel(getField('computacao-quantica')!, 'pt')).toEqual({
      num: '30',
      title: 'Computação quântica'
    });
    // o trilho costura os três campos novos entre c17 e o Fechamento
    expect(blockField('microcontrolador')?.field.id).toBe('embarcados-iot');
    expect(blockField('projeto-mobile')?.field.id).toBe('mobile');
    expect(blockField('quantica-em-2026')?.field.id).toBe('computacao-quantica');
    expect(blockNeighbors('projeto-embarcado').nextId).toBe('ia-ml');
    expect(blockNeighbors('quantica-em-2026').nextId).toBe('projeto-final');
  });

  it('unlockDependencies devolve os campos que abrem cada campo', () => {
    expect(unlockDependencies('aprender-a-aprender')).toEqual([]);
    expect(unlockDependencies('c1')).toEqual([]);
    expect(unlockDependencies('contar-e-calcular').map((f) => f.id)).toEqual([
      'aprender-a-aprender'
    ]);
    expect(unlockDependencies('logica-e-informacao').map((f) => f.id)).toEqual([
      'contar-e-calcular'
    ]);
    expect(unlockDependencies('mapa-do-predio').map((f) => f.id)).toEqual(['logica-e-informacao']);
    expect(unlockDependencies('eletricidade-ao-chip').map((f) => f.id)).toEqual(['mapa-do-predio']);
    expect(unlockDependencies('logica-digital').map((f) => f.id)).toEqual(['eletricidade-ao-chip']);
    expect(unlockDependencies('programa-armazenado').map((f) => f.id)).toEqual(['logica-digital']);
    expect(unlockDependencies('assembly-montador').map((f) => f.id)).toEqual([
      'programa-armazenado'
    ]);
    expect(unlockDependencies('primeira-geracao').map((f) => f.id)).toEqual(['assembly-montador']);
    expect(unlockDependencies('c-e-unix').map((f) => f.id)).toEqual(['primeira-geracao']);
    expect(unlockDependencies('bancada').map((f) => f.id)).toEqual(['c-e-unix']);
    expect(unlockDependencies('c2').map((f) => f.id)).toEqual(['bancada']);
    expect(unlockDependencies('controle-versao').map((f) => f.id)).toEqual(['bancada']);
    expect(unlockDependencies('c5').map((f) => f.id)).toEqual(['c3']);
    expect(unlockDependencies('c10').map((f) => f.id)).toEqual(['c3']);
    expect(unlockDependencies('c8').map((f) => f.id)).toEqual(['c10', 'c5']);
    expect(unlockDependencies('nope')).toEqual([]);
    for (const f of FIELDS) {
      expect(f.unlockAfter, f.id).toBeDefined();
      for (const dep of f.unlockAfter ?? []) expect(getField(dep), `${f.id} -> ${dep}`).toBeDefined();
    }
  });

  it('cadeado entre aulas: aula abre com 100% da anterior', () => {
    const f0 = getField('aprender-a-aprender')!;
    const [first, second, third] = f0.blockIds;
    expect(isBlockOpen(blank, counts, first)).toBe(true);
    expect(isBlockOpen(blank, counts, second)).toBe(false);
    const one = doneState([first]);
    expect(isBlockOpen(one, counts, second)).toBe(true);
    expect(isBlockOpen(one, counts, third)).toBe(false);
    // aula da fase trancada segue trancada mesmo com anterior feita
    expect(isBlockOpen(one, counts, getField('c2')!.blockIds[0])).toBe(false);
    expect(isBlockOpen(blank, counts, 'nope')).toBe(false);
  });

  it('blockField localiza a aula', () => {
    expect(blockField('bits-bytes')).toMatchObject({
      fieldIdx: 2,
      blockIdx: getField('logica-e-informacao')!.blockIds.indexOf('bits-bytes')
    });
    expect(blockField('sockets-pratica')).toMatchObject({
      fieldIdx: 16,
      blockIdx: getField('c6')!.blockIds.indexOf('sockets-pratica')
    });
    expect(blockField('cuda-fundamentos')).toMatchObject({ fieldIdx: 27, blockIdx: 2 });
    expect(blockField('unix-e-o-c')).toMatchObject({ fieldIdx: 10, blockIdx: 0 });
    expect(blockField('c-ponteiros-memoria')).toMatchObject({ fieldIdx: 10, blockIdx: 1 });
    expect(blockField('c-em-2026')).toMatchObject({ fieldIdx: 10, blockIdx: 11 });
    expect(blockField('calculadora-maquina-de-pilha')).toMatchObject({ fieldIdx: 9, blockIdx: 6 });
    expect(blockField('nope')).toBeNull();
  });

  it('fieldOrder cobre tudo e neighbors navegam o trilho', () => {
    const flat = fieldOrder();
    expect(new Set(flat)).toEqual(new Set(allBlockIds()));
    expect(blockNeighbors('por-que-computar')).toMatchObject({
      prevId: null,
      nextId: 'como-estudar',
      index: 0,
      total: flat.length
    });
    expect(blockNeighbors('como-estudar')).toMatchObject({
      prevId: 'por-que-computar',
      nextId: 'estudar-com-ia',
      index: 1,
      total: flat.length
    });
    expect(blockNeighbors('etica-tecnologia').nextId).toBe('futuro-tendencias');
    expect(blockNeighbors('futuro-tendencias').nextId).toBeNull(); // último bloco da jornada
    expect(blockNeighbors(flat[flat.length - 1]).nextId).toBeNull();
    expect(blockNeighbors('nope')).toMatchObject({ prevId: null, nextId: null, index: -1 });
  });

  it('unknown field is closed with zero score', () => {
    expect(isFieldOpen(blank, counts, 'nope')).toBe(false);
    expect(fieldScore(blank, counts, 'nope')).toEqual({ done: 0, total: 0 });
  });

  it('fieldLabel separa número e nome nos dois idiomas (número vem do nome, não do id)', () => {
    expect(fieldLabel(getField('c1')!, 'pt')).toEqual({ num: '3', title: 'Matemática' });
    expect(fieldLabel(getField('c2')!, 'pt')).toEqual({ num: '13', title: 'Do C ao Python' });
    expect(fieldLabel(getField('primeira-geracao')!, 'pt')).toEqual({
      num: '9',
      title: 'A primeira geração'
    });
    expect(fieldLabel(getField('programa-armazenado')!, 'pt')).toEqual({
      num: '7',
      title: 'O computador de programa armazenado'
    });
    expect(fieldLabel(getField('c3')!, 'pt')).toEqual({ num: '14', title: 'Algoritmos e estruturas' });
    expect(fieldLabel(getField('c10')!, 'pt')).toEqual({ num: '18', title: 'Teoria' });
    expect(fieldLabel(getField('c8')!, 'pt')).toEqual({ num: '19', title: 'Linguagens e compiladores' });
    expect(fieldLabel(getField('c6')!, 'pt')).toEqual({ num: '16', title: 'Redes' });
    expect(fieldLabel(getField('c7')!, 'pt')).toEqual({ num: '17', title: 'Bancos de dados' });
    expect(fieldLabel(getField('c14')!, 'pt')).toEqual({ num: '22', title: 'Web' });
    expect(fieldLabel(getField('c14')!, 'en')).toEqual({ num: '22', title: 'Web' });
    expect(fieldLabel(getField('c18')!, 'pt')).toEqual({ num: '27', title: 'GPU e paralelismo' });
    expect(fieldLabel(getField('c17')!, 'pt')).toEqual({ num: '28', title: 'Gráficos e interação' });
    expect(fieldLabel(getField('c15')!, 'pt')).toEqual({ num: '31', title: 'Fechamento' });
    expect(fieldLabel(getField('c15')!, 'en')).toEqual({ num: '31', title: 'Closing' });

    for (const f of FIELDS) {
      for (const l of ['pt', 'en'] as const) {
        const { num, title } = fieldLabel(f, l);
        expect(num).toMatch(/^\d+$/);
        expect(title.trim().length).toBeGreaterThan(1); // 'AI' (EN) tem 2 letras e é legítimo
        expect(title).not.toMatch(/^(Campo|Field)\b/);
      }
    }
  });

  it('fieldLabel numera os campos em sequência na ordem da jornada', () => {
    const nums = FIELDS.map((f) => Number(fieldLabel(f, 'pt').num));
    expect(nums).toEqual(nums.map((_, i) => i));
  });

  it('campos aposentados apontam para campos ativos (redirect estático)', () => {
    expect(Object.keys(LEGACY_FIELD_REDIRECTS).sort()).toEqual(['c0', 'c4', 'c4b']);
    expect(legacyFieldTarget('c0')).toBe('aprender-a-aprender');
    expect(legacyFieldTarget('c4')).toBe('eletricidade-ao-chip');
    expect(legacyFieldTarget('c4b')).toBe('programa-armazenado');
    expect(legacyFieldTarget('c1')).toBeUndefined();
    expect(legacyFieldTarget('nope')).toBeUndefined();
    for (const [legacy, alvo] of Object.entries(LEGACY_FIELD_REDIRECTS)) {
      expect(getField(alvo.to), legacy).toBeDefined();
      expect(alvo.why.pt.length, legacy).toBeGreaterThan(20);
      expect(alvo.why.en.length, legacy).toBeGreaterThan(20);
    }
  });

  it('cada campo tem capa editorial local ou do Commons (com crédito)', () => {
    const vistas = new Set<string>();
    for (const f of FIELDS) {
      const c = f.cover;
      const local = c.src.startsWith('/covers/');
      expect(c.src, f.id).toMatch(
        local
          ? /^\/covers\/(fields|blocks)\/[a-z0-9-]+\.webp$/
          : /^https:\/\/(thumb|upload)\.wikimedia\.org\//
      );
      if (local) {
        expect(existsSync(`static${c.src}`), `${f.id}: capa local ausente em static/`).toBe(true);
      } else {
        expect(c.creditUrl, f.id).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      }
      expect(c.credit.length, f.id).toBeGreaterThan(20);
      // duas capas de campo iguais é descuido de curadoria, não decoração
      expect(vistas.has(c.src), `${f.id} repete a capa de campo`).toBe(false);
      vistas.add(c.src);
      for (const l of ['pt', 'en'] as const) {
        expect(c.alt[l].length, `${f.id}/alt/${l}`).toBeGreaterThan(8);
        expect(c.caption[l].length, `${f.id}/caption/${l}`).toBeGreaterThan(20);
      }
    }
  });
});
