import { describe, expect, it } from 'vitest';
import { FIELDS } from './fields';
import { resourceCounts } from './curriculum';
import type { ProgressState } from './types';
import {
  blockLock,
  fieldLock,
  isOnDemandBlock,
  isOnDemandField,
  nextOpenBlock
} from './unlock';

const counts = resourceCounts('pt');

function emptyProgress(): ProgressState {
  return { viewed: {}, quizBest: {}, selfCheck: {} };
}

function completeField(progress: ProgressState, fieldId: string): void {
  const field = FIELDS.find((f) => f.id === fieldId);
  if (!field) throw new Error(`campo inexistente: ${fieldId}`);
  for (const bid of field.blockIds) {
    progress.quizBest[bid] = 100;
    const n = counts[bid] ?? 0;
    for (let i = 0; i < n; i++) progress.viewed[`${bid}#${i}`] = true;
  }
}

describe('porta da jornada — campo', () => {
  it('abre só a rampa e a matemática sob demanda (c1) com progresso vazio', () => {
    const p = emptyProgress();
    expect(fieldLock(p, counts, 'aprender-a-aprender').open).toBe(true);
    expect(fieldLock(p, counts, 'c1').open).toBe(true);
    expect(isOnDemandField('c1')).toBe(true);
    expect(isOnDemandField('aprender-a-aprender')).toBe(false);
    const segundo = fieldLock(p, counts, 'contar-e-calcular');
    expect(segundo.open).toBe(false);
    expect(segundo.missing.map((f) => f.id)).toEqual(['aprender-a-aprender']);
  });

  it('o campo seguinte abre quando o anterior fecha 100%', () => {
    const p = emptyProgress();
    completeField(p, 'aprender-a-aprender');
    expect(fieldLock(p, counts, 'contar-e-calcular').open).toBe(true);
    expect(fieldLock(p, counts, 'logica-e-informacao').open).toBe(false);
  });

  it('campo com duas dependências só abre com as duas fechadas', () => {
    const p = emptyProgress();
    // c6 (Redes) exige c5 (SO) e controle-versao.
    expect(fieldLock(p, counts, 'c6').open).toBe(false);
    expect(fieldLock(p, counts, 'c6').missing.length).toBe(2);
  });

  it('campo inexistente abre (rota antiga não vira cadeado)', () => {
    expect(fieldLock(emptyProgress(), counts, 'campo-que-nao-existe').open).toBe(true);
  });

  it('progresso antigo num campo travado não é confiscado (grandfathering)', () => {
    const p = emptyProgress();
    p.quizBest['o-que-e-computacao'] = 100;
    for (let i = 0; i < (counts['o-que-e-computacao'] ?? 0); i++) {
      p.viewed[`o-que-e-computacao#${i}`] = true;
    }
    expect(fieldLock(p, counts, 'contar-e-calcular').open).toBe(true);
    expect(blockLock(p, counts, 'historia-da-computacao').open).toBe(true);
    expect(fieldLock(p, counts, 'logica-e-informacao').open).toBe(false);
  });
});

describe('porta da jornada — bloco', () => {
  it('só o primeiro bloco do campo sequencial aberto está destravado', () => {
    const p = emptyProgress();
    expect(blockLock(p, counts, 'por-que-computar').open).toBe(true);
    const segundo = blockLock(p, counts, 'como-estudar');
    expect(segundo.open).toBe(false);
    expect(segundo.reason).toBe('previous');
    expect(segundo.previousId).toBe('por-que-computar');
  });

  it('todos os 17 blocos de Matemática (c1) ficam abertos sob demanda para MathJustInTime', () => {
    const p = emptyProgress();
    const mathField = FIELDS.find((f) => f.id === 'c1')!;
    for (const bid of mathField.blockIds) {
      expect(blockLock(p, counts, bid).open, bid).toBe(true);
    }
    // Em especial blocos lá no fim de c1 chamados por c3, c10, c12, c13:
    expect(blockLock(p, counts, 'big-o').open).toBe(true);
    expect(blockLock(p, counts, 'prob-estatistica').open).toBe(true);
    expect(blockLock(p, counts, 'algebra-linear').open).toBe(true);
    expect(blockLock(p, counts, 'calculo-otimizacao').open).toBe(true);
  });

  it('bloco de campo fechado responde com reason "field" e dependências', () => {
    const p = emptyProgress();
    const travado = blockLock(p, counts, 'numeros-e-operacoes');
    expect(travado.open).toBe(false);
    expect(travado.reason).toBe('field');
    expect(travado.missingFields.map((f) => f.id)).toContain('aprender-a-aprender');
  });

  it('concluir o bloco destrava o seguinte do campo', () => {
    const p = emptyProgress();
    p.quizBest['por-que-computar'] = 100;
    for (let i = 0; i < (counts['por-que-computar'] ?? 0); i++) {
      p.viewed[`por-que-computar#${i}`] = true;
    }
    expect(blockLock(p, counts, 'como-estudar').open).toBe(true);
    expect(blockLock(p, counts, 'estudar-com-ia').open).toBe(false);
  });

  it('bloco desconhecido abre', () => {
    expect(blockLock(emptyProgress(), counts, 'nao-existe').open).toBe(true);
  });
});

describe('próximo passo', () => {
  it('com progresso vazio aponta para o primeiro bloco da jornada', () => {
    expect(nextOpenBlock(emptyProgress(), counts)).toBe('por-que-computar');
  });

  it('avança dentro do campo conforme conclui', () => {
    const p = emptyProgress();
    p.quizBest['por-que-computar'] = 100;
    for (let i = 0; i < (counts['por-que-computar'] ?? 0); i++) {
      p.viewed[`por-que-computar#${i}`] = true;
    }
    expect(nextOpenBlock(p, counts)).toBe('como-estudar');
  });

  it('pula Matemática sob demanda (c1) ao terminar Campo 2 e segue direto para O mapa (Campo 4)', () => {
    const p = emptyProgress();
    completeField(p, 'aprender-a-aprender');
    completeField(p, 'contar-e-calcular');
    completeField(p, 'logica-e-informacao');
    expect(nextOpenBlock(p, counts)).toBe('da-tecla-ao-pixel');
  });

  it('cai nos blocos restantes de c1 apenas quando toda a trilha principal termina', () => {
    const p = emptyProgress();
    for (const f of FIELDS) {
      if (f.id !== 'c1') completeField(p, f.id);
    }
    expect(nextOpenBlock(p, counts)).toBe('fracoes-razoes-porcentagem');
  });

  it('devolve null quando tudo (inclusive c1) está concluído', () => {
    const p = emptyProgress();
    for (const f of FIELDS) completeField(p, f.id);
    expect(nextOpenBlock(p, counts)).toBeNull();
  });

  it('Caixa de Ferramentas do Campo 0 fica aberta sob demanda e Campo 1 abre após os 3 blocos essenciais (D8-A)', () => {
    const p = emptyProgress();
    for (const toolId of ['ingles-tecnico', 'como-uma-ia-funciona', 'contrato-com-ia', 'pesquisa-eficaz']) {
      expect(isOnDemandBlock(toolId)).toBe(true);
      expect(blockLock(p, counts, toolId).open, toolId).toBe(true);
    }
    p.quizBest['por-que-computar'] = 100;
    p.quizBest['como-estudar'] = 100;
    p.quizBest['estudar-com-ia'] = 100;
    expect(fieldLock(p, counts, 'contar-e-calcular').open).toBe(true);
    expect(nextOpenBlock(p, counts)).toBe('o-que-e-computacao');
  });

  it('navegação livre (free = true) abre qualquer campo e bloco sem alterar progresso (D4)', () => {
    const p = emptyProgress();
    expect(fieldLock(p, counts, 'c5', false).open).toBe(false);
    expect(fieldLock(p, counts, 'c5', true).open).toBe(true);
    expect(blockLock(p, counts, 'so-processos', false).open).toBe(false);
    expect(blockLock(p, counts, 'so-processos', true).open).toBe(true);
  });
});
