import { describe, it, expect } from 'vitest';
import {
  injectLoopGuards,
  matchesExpected,
  runJs
} from '$lib/runtimes/jsRunner';
import {
  CPU_EXAMPLE,
  formatMemory,
  formatRegisters,
  parseAsm,
  parseCpuExpectation,
  runCpu,
  runCpuTests
} from '$lib/runtimes/cpuSimRunner';
import { compileRegex, judgeRegex, runRegex, runRegexTests } from '$lib/runtimes/regexRunner';
import { runCLocal, runPython, runSql, runSqlTests } from '$lib/runtimes/lazyRunners';
import type { RebuildTest } from '$lib/types';

describe('jsRunner — guarda de passos', () => {
  it('injeta __tick() no começo do corpo de for e while', () => {
    expect(injectLoopGuards('for (let i = 0; i < 3; i++) { soma += i; }')).toBe(
      'for (let i = 0; i < 3; i++) {__tick(); soma += i; }'
    );
    expect(injectLoopGuards('while (x > 0) { x--; }')).toBe('while (x > 0) {__tick(); x--; }');
  });

  it('não toca laço sem bloco, string, comentário nem propriedade .for', () => {
    expect(injectLoopGuards('while (x) x--;')).toBe('while (x) x--;');
    const withStrings = 'const s = "for (;;) {"; // while (a) { b }\n/* for (;;) { */';
    expect(injectLoopGuards(withStrings)).toBe(withStrings);
    expect(injectLoopGuards('obj.for (x) { y(); }')).toBe('obj.for (x) { y(); }');
  });

  it('injeta em cada laço do código, inclusive aninhado e do..while', () => {
    const code = 'for (let i = 0; i < 2; i++) { while (i) { i--; } }';
    expect(injectLoopGuards(code).match(/__tick\(\);/g)).toHaveLength(2);
    expect(injectLoopGuards('do { x++; } while (x < 3);')).toBe('do {__tick(); x++; } while (x < 3);');
  });

  it('lida com literais regex contendo aspas sem pular laços seguintes', () => {
    const code = "const r = /'/; while (x > 0) { x--; }";
    expect(injectLoopGuards(code)).toBe("const r = /'/; while (x > 0) {__tick(); x--; }");
    const inCond = "while (/'/.test(s)) { s = s.slice(1); }";
    expect(injectLoopGuards(inCond)).toBe("while (/'/.test(s)) {__tick(); s = s.slice(1); }");
  });
});

describe('jsRunner — execução', () => {
  const hash: { code: string; tests: RebuildTest[] } = {
    code: `const buckets = new Map();
function put(k, v) { buckets.set(k, v); }
function get(k) { return buckets.get(k) ?? null; }`,
    tests: [
      { name: 'busca acha o que foi inserido', input: "put('chave', 1); get('chave')", expected: '1' },
      { name: 'ausente vira null', input: "get('nada')", expected: 'null' },
      { name: 'expectativa em prosa', input: "get('chave')", expected: 'o valor inserido' }
    ]
  };

  it('roda o código, avalia a entrada e separa pass/fail/manual', () => {
    const run = runJs(hash.code, { tests: hash.tests });
    expect(run.error).toBeNull();
    expect(run.tests.map((t) => t.status)).toEqual(['pass', 'pass', 'manual']);
    expect(run.ok).toBe(true);
  });

  it('marca fail quando o valor não bate', () => {
    const run = runJs('function soma(a, b) { return a + b; }', {
      tests: [
        { name: 'soma', input: 'soma(2, 2)', expected: '5' },
        { name: 'soma certa', input: 'soma(2, 2)', expected: '4' }
      ]
    });
    expect(run.tests[0].status).toBe('fail');
    expect(run.tests[1].status).toBe('pass');
    expect(run.ok).toBe(false);
    expect(run.tests[0].actual).toBe('4');
  });

  it('captura console.log e devolve a saída em ordem', () => {
    const run = runJs("console.log('a'); console.log(1, { x: 2 });", {});
    expect(run.logs).toEqual(['a', '1 {"x":2}']);
    expect(run.ok).toBe(true);
  });

  it('derruba loop infinito pelo orçamento de passos (sem travar), inclusive do..while', () => {
    const started = Date.now();
    const run = runJs('while (true) { }', { budget: 5_000, maxMs: 5_000 });
    expect(run.error).toContain('orçamento de passos');
    expect(run.tests).toEqual([]);
    expect(Date.now() - started).toBeLessThan(2_000);

    const doRun = runJs('do { } while (true);', { budget: 5_000, maxMs: 5_000 });
    expect(doRun.error).toContain('orçamento de passos');
  });

  it('erro de sintaxe vira mensagem, não exceção', () => {
    const run = runJs('function ( {', { tests: [{ name: 't', input: '1', expected: '1' }] });
    expect(run.ok).toBe(false);
    expect(run.error).toContain('SyntaxError');
    expect(run.tests[0].status).toBe('error');
  });

  it('exceção dentro do código aparece como erro', () => {
    const run = runJs("throw new Error('boom');", {});
    expect(run.error).toContain('boom');
  });

  it('entrada que não avalia com expectativa em prosa vira manual', () => {
    const run = runJs('const x = 1;', {
      tests: [{ name: 'prosa', input: 'duas chaves no mesmo balde', expected: 'ambas acessíveis' }]
    });
    expect(run.tests[0].status).toBe('manual');
  });

  it('teste sem input fica manual, com nota', () => {
    const run = runJs('const x = 1;', { tests: [{ name: 'sem entrada', expected: '1' }] });
    expect(run.tests[0].status).toBe('manual');
    expect(run.tests[0].note).toBeTruthy();
  });
});

describe('matchesExpected', () => {
  it('compara literais, números, booleanos e listas', () => {
    expect(matchesExpected(4, '4')).toBe(true);
    expect(matchesExpected('4', '4')).toBe(true);
    expect(matchesExpected(5, '4')).toBe(false);
    expect(matchesExpected(true, 'true')).toBe(true);
    expect(matchesExpected(false, 'true')).toBe(false);
    expect(matchesExpected(null, 'null')).toBe(true);
    expect(matchesExpected([1, 2], '[1,2]')).toBe(true);
    expect(matchesExpected([2, 1], '[1,2]')).toBe(false);
    expect(matchesExpected('abc', "'abc'")).toBe(true);
  });

  it('reconhece literais Python (True/False/None, tuplas, listas/dicts com aspas simples) e falhas determinísticas', () => {
    expect(matchesExpected('True', 'True')).toBe(true);
    expect(matchesExpected('False', 'True')).toBe(false);
    expect(matchesExpected('__WRONG__', 'True')).toBe(false);
    expect(matchesExpected('None', 'None')).toBe(true);
    expect(matchesExpected('1', 'None')).toBe(false);
    expect(matchesExpected("(2, 0)", '(2, 0)')).toBe(true);
    expect(matchesExpected("(2, 1)", '(2, 0)')).toBe(false);
    expect(matchesExpected("(['a', 'b'], 9)", "(['a', 'b'], 9)")).toBe(true);
    expect(matchesExpected("(['a'], 9)", "(['a', 'b'], 9)")).toBe(false);
    expect(matchesExpected("{'caracteres': 4, 'bytes': 6}", "{'caracteres': 4, 'bytes': 6}")).toBe(true);
    expect(matchesExpected('__WRONG__', "{'caracteres': 4, 'bytes': 6}")).toBe(false);
    expect(matchesExpected('{"a":1}', '"{\\"a\\":1}"')).toBe(true);
    expect(matchesExpected('__WRONG__', '"{\\"a\\":1}"')).toBe(false);
    expect(matchesExpected('__WRONG__', 'meta atingida')).toBe(false);
    expect(matchesExpected('meta atingida', 'meta atingida')).toBe(true);
  });

  it('regressão global: nenhum dos 367 rebuilds Python/JS retorna manual (null) para saída errada "__WRONG__"', async () => {
    const v3 = (await import('../../../data/v3-meta.json')).default as Record<
      string,
      {
        rebuild?: {
          runtime: string;
          tests?: { name: string; input?: string; expected: string }[];
          testsEn?: { name: string; input?: string; expected: string }[];
        };
      }
    >;
    const entries = Object.entries(v3).filter(([, m]) => Boolean(m?.rebuild));
    expect(entries.length).toBeGreaterThanOrEqual(327);
    const leaked: string[] = [];
    for (const [bid, m] of entries) {
      const rb = m.rebuild!;
      if (rb.runtime !== 'js' && rb.runtime !== 'pyodide') continue;
      for (const [lang, arr] of [
        ['pt', rb.tests ?? []],
        ['en', rb.testsEn ?? []]
      ] as const) {
        for (const t of arr) {
          if (!t.input?.trim()) continue;
          const verdict = matchesExpected('__WRONG__', t.expected);
          if (verdict !== false) {
            leaked.push(`${bid}[${lang}] (${rb.runtime}): expected=${JSON.stringify(t.expected)} -> ${String(verdict)}`);
          }
        }
      }
    }
    expect(leaked).toEqual([]);
  });

  it('aceita negação com ! e devolve null para prosa', () => {
    expect(matchesExpected('abc', '!def')).toBe(true);
    expect(matchesExpected('def', '!def')).toBe(false);
    expect(matchesExpected(0, 'ambas acessíveis')).toBeNull();
    expect(matchesExpected(0, '0000 com carry 1')).toBeNull();
    expect(matchesExpected(0, '')).toBeNull();
  });
});

describe('cpuSimRunner — decodificação', () => {
  it('lê rótulos, comentários e operandos imediatos', () => {
    const parsed = parseAsm(`; comentário
inicio:
  LOAD R0, #5   ; imediato
  STORE R0, 3
  JMP inicio`);
    expect(parsed.error).toBeNull();
    expect(parsed.labels.get('inicio')).toBe(0);
    expect(parsed.instructions.map((i) => i.op)).toEqual(['LOAD', 'STORE', 'JMP']);
    expect(parsed.instructions[2].operand).toBe(0);
  });

  it('reclama de instrução/registrador/rótulo inválidos com a linha', () => {
    expect(parseAsm('MOVE R0, 1').error).toContain('linha 1');
    expect(parseAsm('LOAD R9, 1').error).toContain('R0..R3');
    expect(parseAsm('JMP fim').error).toContain('rótulo inexistente');
    expect(parseAsm('HALT 1').error).toContain('HALT');
  });

  it('executa LOAD/STORE/ADD/SUB e atualiza Z/N', () => {
    const run = runCpu('LOAD R0, #3\nSUB R0, #3\nSTORE R0, 2\nHALT');
    expect(run.error).toBeNull();
    expect(run.state.regs[0]).toBe(0);
    expect(run.state.memory[2]).toBe(0);
    expect(run.state.zero).toBe(true);
    expect(run.state.halted).toBe(true);

    const negative = runCpu('LOAD R0, #0\nSUB R0, #1\nHALT');
    expect(negative.state.regs[0]).toBe(255);
    expect(negative.state.negative).toBe(true);
    expect(negative.state.zero).toBe(false);
  });

  it('lê memória com LOAD Rn, addr e volta a escrever', () => {
    const run = runCpu('LOAD R0, #7\nSTORE R0, 4\nLOAD R1, 4\nHALT');
    expect(run.state.regs[1]).toBe(7);
    expect(run.state.memory[4]).toBe(7);
  });

  it('o exemplo didático soma 5 três vezes e para em HALT', () => {
    const run = runCpu(CPU_EXAMPLE);
    expect(run.error).toBeNull();
    expect(run.state.halted).toBe(true);
    expect(run.state.regs[0]).toBe(15);
    expect(run.state.memory[12]).toBe(15);
    expect(run.trace).toHaveLength(run.state.steps + 1);
  });

  it('preserva a trilha de estados para o passo a passo', () => {
    const run = runCpu('LOAD R0, #1\nADD R0, #1\nHALT');
    expect(run.trace[0].regs[0]).toBe(0);
    expect(run.trace[1].regs[0]).toBe(1);
    expect(run.trace[2].regs[0]).toBe(2);
    expect(run.log[0]).toContain('LOAD R0, #1');
    expect(run.trace[0]).not.toBe(run.trace[1]);
  });

  it('para pelo orçamento quando o laço não termina', () => {
    const run = runCpu('loop:\nJMP loop', { maxSteps: 40 });
    expect(run.ok).toBe(false);
    expect(run.error).toContain('HALT');
    expect(run.state.steps).toBe(40);
  });

  it('programa vazio e salto para o fim não explodem', () => {
    expect(runCpu('   ').error).toBeTruthy();
    const off = runCpu('LOAD R0, #1');
    expect(off.state.halted).toBe(true);
  });

  it('formata registradores e memória em bits', () => {
    const run = runCpu('LOAD R0, #5\nSTORE R0, 1\nHALT');
    expect(formatRegisters(run.state)).toContain('R0=00000101');
    const rows = formatMemory(run.state);
    expect(rows).toHaveLength(4);
    expect(rows[0]).toContain('01:00000101');
  });
});

describe('cpuSimRunner — verificador de testes', () => {
  it('interpreta registrador, memória, flags, PC e halted (dec/hex/bin)', () => {
    expect(parseCpuExpectation('R0 = 5')).toEqual({ kind: 'reg', index: 0, value: 5 });
    expect(parseCpuExpectation('r2=0x0f')).toEqual({ kind: 'reg', index: 2, value: 15 });
    expect(parseCpuExpectation('M[3] = 0b1010')).toEqual({ kind: 'mem', index: 3, value: 10 });
    expect(parseCpuExpectation('Z = 1')).toEqual({ kind: 'zero', value: 1 });
    expect(parseCpuExpectation('N=0')).toEqual({ kind: 'negative', value: 0 });
    expect(parseCpuExpectation('PC = 4')).toEqual({ kind: 'pc', value: 4 });
    expect(parseCpuExpectation('halted')).toEqual({ kind: 'halted' });
    expect(parseCpuExpectation('as quatro combinações de a e b')).toBeNull();
    expect(parseCpuExpectation('M[99] = 1')).toBeNull();
  });

  it('confere os testes do bloco contra o estado final', () => {
    const run = runCpuTests(CPU_EXAMPLE, [
      { name: 'soma final', expected: 'R0 = 15' },
      { name: 'memória', expected: 'M[12] = 15' },
      { name: 'parou', expected: 'halted' },
      { name: 'errado', expected: 'R0 = 14' },
      { name: 'prosa', expected: 'soma e carry corretos' }
    ]);
    expect(run.tests.map((t) => t.status)).toEqual(['pass', 'pass', 'pass', 'fail', 'manual']);
    expect(run.ok).toBe(false);
    expect(run.tests[0].actual).toContain('R0=00001111');
  });

  it('erro de parse marca todos os testes com erro', () => {
    const run = runCpuTests('MOVE R0, 1', [{ name: 'x', expected: 'R0 = 1' }]);
    expect(run.ok).toBe(false);
    expect(run.tests[0].status).toBe('error');
  });

  it('sem testes, ok depende de o programa ter parado', () => {
    expect(runCpuTests(CPU_EXAMPLE).ok).toBe(true);
    expect(runCpuTests('loop:\nJMP loop', [], { maxSteps: 20 }).ok).toBe(false);
  });
});

describe('regexRunner', () => {
  it('conta casamentos, devolve grupos e força a flag global', () => {
    const run = runRegex('\\d+', 'a1 b22 c333');
    expect(run.ok).toBe(true);
    expect(run.matches.map((m) => m.text)).toEqual(['1', '22', '333']);
    expect(run.effective).toBe('/\\d+/g');
    const groups = runRegex('(\\w)(\\d)', 'a1');
    expect(groups.matches[0].groups).toEqual(['a', '1']);
  });

  it('erro de sintaxe não lança', () => {
    const run = runRegex('([a-z', 'abc');
    expect(run.ok).toBe(false);
    expect(run.error).toBeTruthy();
    expect(compileRegex('(').error).toBeTruthy();
    expect(compileRegex('').error).toContain('vazia');
  });

  it('respeita flags (i)', () => {
    const run = runRegex('abc', 'ABC abc', 'i');
    expect(run.matches).toHaveLength(2);
  });

  it('julga as convenções de expectativa', () => {
    const three = runRegex('\\d', '1 2 3');
    expect(judgeRegex(three, '3').verdict).toBe('pass');
    expect(judgeRegex(three, '2').verdict).toBe('fail');
    expect(judgeRegex(three, 'no match').verdict).toBe('fail');
    expect(judgeRegex(runRegex('\\d', 'abc'), 'no match').verdict).toBe('pass');
    expect(judgeRegex(runRegex('a\\w', 'ab ac'), 'ab|ac').verdict).toBe('pass');
    expect(judgeRegex(runRegex('a\\w', 'ab ac'), 'ab').verdict).toBe('pass');
    expect(judgeRegex(runRegex('a', 'a1'), '!a').verdict).toBe('fail');
    expect(judgeRegex(three, '').verdict).toBe('manual');
  });

  it('roda contra os tests do bloco (entrada vazia fica manual)', () => {
    const run = runRegexTests('[a-z]+', [
      { name: 'aceita', input: 'abc', expected: 'abc' },
      { name: 'rejeita', input: '123', expected: 'no match' },
      { name: 'contagem', input: 'ab cd', expected: '2' },
      { name: 'sem entrada', expected: '1' }
    ]);
    expect(run.tests.map((t) => t.status)).toEqual(['pass', 'pass', 'pass', 'manual']);
    expect(run.ok).toBe(true);
  });

  it('expressão inválida marca os testes como erro', () => {
    const run = runRegexTests('([', [{ name: 'x', input: 'a', expected: 'a' }]);
    expect(run.ok).toBe(false);
    expect(run.tests[0].status).toBe('error');
  });
});

describe('lazyRunners — sql local', () => {
  it('cria, insere e consulta com WHERE e ORDER BY', () => {
    const run = runSql(`CREATE TABLE pessoa (nome, idade);
INSERT INTO pessoa VALUES ('ada', 36);
INSERT INTO pessoa VALUES ('alan', 41);
INSERT INTO pessoa VALUES ('grace', 30);
SELECT nome FROM pessoa WHERE idade = 41;
SELECT nome FROM pessoa ORDER BY idade DESC;`);
    expect(run.ok).toBe(true);
    expect(run.headers).toEqual(['nome']);
    // a última consulta manda no resultado: idade decrescente
    expect(run.rows).toEqual([['alan'], ['ada'], ['grace']]);
  });

  it('a última consulta manda no resultado e o esquema fica visível', () => {
    const run = runSql(`CREATE TABLE t (a, b);
INSERT INTO t VALUES (1, 'x');
INSERT INTO t VALUES (2, 'y');
SELECT * FROM t ORDER BY a DESC;`);
    expect(run.schema.t).toEqual(['a', 'b']);
    expect(run.rows).toEqual([
      [2, 'y'],
      [1, 'x']
    ]);
    expect(run.logs.join('\n')).toContain('SELECT * FROM t');
  });

  it('erros viram mensagem, não exceção', () => {
    expect(runSql('SELECT * FROM nope').ok).toBe(false);
    expect(runSql('SELECT * FROM nope').error).toContain('não existe');
    expect(runSql('CREATE TABLE t (a); INSERT INTO t VALUES (1, 2);').error).toContain('valores');
    expect(runSql('DROP TABLE t').error).toContain('não suportado');
  });

  it('julga contagem de linhas e célula', () => {
    const sql = `CREATE TABLE t (a);
INSERT INTO t VALUES (1);
INSERT INTO t VALUES (2);
SELECT * FROM t;`;
    const run = runSqlTests(sql, [
      { name: 'duas linhas', expected: '2' },
      { name: 'uma linha', expected: 'rows: 1' },
      { name: 'primeiro valor', expected: 'a = 1' },
      { name: 'prosa', expected: 'a tabela fica ordenada' }
    ]);
    expect(run.tests.map((t) => t.status)).toEqual(['pass', 'fail', 'pass', 'manual']);
    expect(run.ok).toBe(false);
  });

  it('suporta JOIN, GROUP BY, HAVING, agregações, UPDATE, ROLLBACK, CREATE INDEX e EXPLAIN', () => {
    const sql = `
-- esquema relacional com pedidos
CREATE TABLE cliente (id INTEGER PRIMARY KEY, nome TEXT);
CREATE TABLE pedido (id INTEGER, cliente_id INTEGER, valor INTEGER);
INSERT INTO cliente VALUES (1, 'Ada'), (2, 'Alan'), (3, 'Grace');
INSERT INTO pedido VALUES (10, 1, 100), (11, 1, 250), (12, 2, 80);
CREATE INDEX idx_pedido_cliente ON pedido (cliente_id);
BEGIN;
UPDATE pedido SET valor = valor + 50 WHERE id = 12;
ROLLBACK;
SELECT c.nome, COUNT(p.id) AS total, SUM(p.valor) AS soma
FROM cliente c
INNER JOIN pedido p ON c.id = p.cliente_id
GROUP BY c.nome
HAVING SUM(p.valor) >= 100
ORDER BY soma DESC;`;
    const res = runSqlTests(sql, [
      { name: 'só Ada passa HAVING', expected: 'rows: 1' },
      { name: 'nome', expected: 'nome = Ada' },
      { name: 'total', expected: 'total = 2' },
      { name: 'soma', expected: 'soma = 350' },
      { name: 'índice existe', expected: 'index: pedido.cliente_id' }
    ]);
    expect(res.ok).toBe(true);
    expect(res.tests.every((t) => t.status === 'pass')).toBe(true);

    const expBefore = runSql(`CREATE TABLE u (id, email); INSERT INTO u VALUES (1, 'a@b'); EXPLAIN QUERY PLAN SELECT * FROM u WHERE email = 'a@b';`);
    expect(expBefore.rows[0][0]).toBe('SCAN u');

    const expAfter = runSql(`CREATE TABLE u (id, email); CREATE INDEX idx_email ON u (email); INSERT INTO u VALUES (1, 'a@b'); EXPLAIN QUERY PLAN SELECT * FROM u WHERE email = 'a@b';`);
    expect(String(expAfter.rows[0][0])).toContain('USING INDEX idx_email');
  });

  it('MIN/MAX comparam números numericamente, BETWEEN/NOT BETWEEN funcionam com AND, WHERE ignora = em strings e coluna ausente falha', () => {
    const agg = runSql(`
      CREATE TABLE nums (v, nome);
      INSERT INTO nums VALUES (2, 'b'), (10, 'a'), (5, 'c');
      SELECT MIN(v) AS mn, MAX(v) AS mx, MIN(nome) AS first_n, MAX(nome) AS last_n FROM nums;
    `);
    expect(agg.ok).toBe(true);
    expect(agg.rows).toEqual([[2, 10, 'a', 'c']]);

    const btw = runSql(`
      CREATE TABLE pessoas (nome, idade, ativo);
      INSERT INTO pessoas VALUES ('Ada', 20, 1), ('Alan', 40, 1), ('Grace', 70, 1), ('Linus', 30, 0);
      SELECT nome FROM pessoas WHERE ativo = 1 AND idade BETWEEN 18 AND 65 ORDER BY idade ASC;
    `);
    expect(btw.ok).toBe(true);
    expect(btw.rows).toEqual([['Ada'], ['Alan']]);

    const notBtw = runSql(`
      CREATE TABLE pessoas (nome, idade);
      INSERT INTO pessoas VALUES ('Ada', 20), ('Grace', 70);
      SELECT nome FROM pessoas WHERE idade NOT BETWEEN 18 AND 65;
    `);
    expect(notBtw.ok).toBe(true);
    expect(notBtw.rows).toEqual([['Grace']]);

    const urlQuery = runSql(`
      CREATE TABLE reqs (id, url);
      INSERT INTO reqs VALUES (1, '/api?foo=bar'), (2, '/health');
      SELECT id FROM reqs WHERE url = '/api?foo=bar';
    `);
    expect(urlQuery.ok).toBe(true);
    expect(urlQuery.rows).toEqual([[1]]);

    const missingCol = runSqlTests('CREATE TABLE t (a); INSERT INTO t VALUES (1); SELECT a FROM t;', [
      { name: 'coluna inexistente', expected: 'b = 1' }
    ]);
    expect(missingCol.ok).toBe(false);
    expect(missingCol.tests[0].status).toBe('fail');
    expect(missingCol.tests[0].actual).toBe('coluna "b" ausente');
  });

  it('todos os rebuilds runtime=sql do v3-meta.json executam limpos e os starters ainda não passam 100%', async () => {
    const v3 = (await import('../../../data/v3-meta.json')).default as Record<
      string,
      { rebuild?: { runtime: string; starterCode?: string; starterCodeEn?: string; tests?: { name: string; expected: string }[]; testsEn?: { name: string; expected: string }[] } }
    >;
    const sqlEntries = Object.entries(v3).filter(([, m]) => m?.rebuild?.runtime === 'sql');
    expect(sqlEntries.length).toBeGreaterThanOrEqual(7);
    for (const [bid, m] of sqlEntries) {
      const rb = m.rebuild!;
      const ptRun = runSqlTests(rb.starterCode ?? '', rb.tests ?? []);
      expect(ptRun.error, `${bid} PT starter error`).toBeNull();
      expect(ptRun.ok, `${bid} PT starter should not already pass 100%`).toBe(false);
      const enRun = runSqlTests(rb.starterCodeEn ?? '', rb.testsEn ?? []);
      expect(enRun.error, `${bid} EN starter error`).toBeNull();
      expect(enRun.ok, `${bid} EN starter should not already pass 100%`).toBe(false);
    }
  });
});

describe('lazyRunners — runtimes que precisam do navegador', () => {
  it('Python avisa que roda no navegador em vez de quebrar o SSR', async () => {
    const run = await runPython('print(1)', [{ name: 'x', input: '1', expected: '1' }]);
    expect(run.ok).toBe(false);
    expect(run.error).toContain('navegador');
    expect(run.tests[0].status).toBe('manual');
  });

  it('C devolve o comando local e testes manuais', () => {
    const run = runCLocal('int main(void) { return 0; }', [{ name: 'x', expected: '0' }], 'pt');
    expect(run.ok).toBe(false);
    expect(run.error).toContain('terminal');
    expect(run.logs[0]).toContain('gcc -Wall');
    expect(run.tests[0].status).toBe('manual');
  });
});
