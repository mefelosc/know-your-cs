import { describe, expect, it } from 'vitest';
import { FIELDS } from './fields';
import { resourceCounts } from './curriculum';
import type { ProgressState } from './types';
import { blockLock, fieldLock, nextOpenBlock } from './unlock';

const counts = resourceCounts('pt');

function emptyProgress(): ProgressState {
  return { viewed: {}, quizBest: {}, selfCheck: {}, celebrated: [] } as unknown as ProgressState;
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
  it('abre só a rampa e a matemática (c1) com progresso vazio', () => {
    const p = emptyProgress();
    expect(fieldLock(p, counts, 'aprender-a-aprender').open).toBe(true);
    expect(fieldLock(p, counts, 'c1').open).toBe(true);
    const segundo = fieldLock(p, counts, 'contar-e-calcular');
    expect(segundo.open).toBe(false);
    expect(segundo.missing.map((f) => f.id)).toEqual(['aprender-a-aprender']);
  });

  it('o campo seguinte abre quando o anterior fecha 100%', () => {
    const p = emptyProgress();
    completeField(p, 'aprender-a-aprender');
    expect(fieldLock(p, counts, 'contar-e-calcular').open).toBe(true);
    // Um campo aberto não abre o seguinte sem ele mesmo fechar.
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
    // Sem concluir a rampa, o aluno já tinha um bloco do campo seguinte.
    p.quizBest['o-que-e-computacao'] = 100;
    for (let i = 0; i < (counts['o-que-e-computacao'] ?? 0); i++) {
      p.viewed[`o-que-e-computacao#${i}`] = true;
    }
    expect(fieldLock(p, counts, 'contar-e-calcular').open).toBe(true);
    // Campo aberto por progresso antigo continua abrindo o degrau seguinte.
    expect(blockLock(p, counts, 'historia-da-computacao').open).toBe(true);
    // Um campo sem nenhum progresso segue fechado.
    expect(fieldLock(p, counts, 'logica-e-informacao').open).toBe(false);
  });
});

describe('porta da jornada — bloco', () => {
  it('só o primeiro bloco do campo aberto está destravado', () => {
    const p = emptyProgress();
    const primeiro = blockLock(p, counts, 'por-que-computar');
    expect(primeiro.open).toBe(true);
    const segundo = blockLock(p, counts, 'como-estudar');
    expect(segundo.open).toBe(false);
    expect(segundo.reason).toBe('previous');
    expect(segundo.previousId).toBe('por-que-computar');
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

  it('com a rampa fechada aponta para o primeiro bloco do campo seguinte (c1 fica em paralelo)', () => {
    const p = emptyProgress();
    completeField(p, 'aprender-a-aprender');
    expect(nextOpenBlock(p, counts)).toBe('o-que-e-computacao');
  });

  it('modo livre abre todos os campos, blocos e aponta o próximo da ordem', () => {
    const p = emptyProgress();
    expect(fieldLock(p, counts, 'contar-e-calcular', 'free').open).toBe(true);
    expect(fieldLock(p, counts, 'c6', 'free').open).toBe(true);
    expect(blockLock(p, counts, 'numeros-e-operacoes', 'free')).toEqual({
      open: true,
      reason: null,
      field: FIELDS.find((f) => f.id === 'contar-e-calcular'),
      missingFields: [],
      previousId: null
    });
    expect(blockLock(p, counts, 'como-estudar', 'free').open).toBe(true);
    // O próximo passo segue sendo o primeiro não concluído, como orientação.
    expect(nextOpenBlock(p, counts, 'free')).toBe('por-que-computar');
  });

  it('devolve null quando tudo está concluído', () => {
    const p = emptyProgress();
    for (const f of FIELDS) completeField(p, f.id);
    expect(nextOpenBlock(p, counts)).toBeNull();
  });
});
