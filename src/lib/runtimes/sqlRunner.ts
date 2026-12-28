/**
 * Motor SQL determinístico em memória (zero CDN, 100% offline, < 2 ms).
 * Suporta o subconjunto real de SQL didático usado no Campo 19 (Bancos de Dados):
 * - Comentários `--` e `/* ... *\/`
 * - CREATE TABLE (ignora tipos/constraints como INTEGER, PRIMARY KEY, REFERENCES)
 * - CREATE [UNIQUE] INDEX idx ON tabela (coluna)
 * - INSERT INTO (1 linha ou várias linhas)
 * - UPDATE tabela SET col = expr [WHERE ...]
 * - DELETE FROM tabela [WHERE ...]
 * - BEGIN / COMMIT / ROLLBACK (snapshot transacional real)
 * - SELECT [DISTINCT] ... FROM t [INNER|LEFT JOIN t2 ON ...] [WHERE ...]
 *   [GROUP BY ...] [HAVING ...] [ORDER BY ...] [LIMIT n]
 * - Agregações COUNT(*), COUNT(col), SUM, AVG, MIN, MAX, ROUND e aliases AS
 * - EXPLAIN QUERY PLAN SELECT ... (mostra SCAN vs SEARCH USING INDEX)
 */
import type { RebuildTest } from '../types';
import { truncate, type RuntimeRun, type RuntimeTestResult } from './types';

export type SqlValue = string | number | null;

export interface SqlIndex {
  name: string;
  table: string;
  columns: string[];
  unique: boolean;
}

export interface SqlResult {
  ok: boolean;
  error: string | null;
  logs: string[];
  /** Esquema das tabelas criadas nesta execução. */
  schema: Record<string, string[]>;
  /** Índices criados nesta execução. */
  indexes?: SqlIndex[];
  /** Cabeçalho + linhas do último SELECT / EXPLAIN. */
  headers: string[];
  rows: SqlValue[][];
}

type RowObj = Record<string, SqlValue>;

interface TableState {
  columns: string[];
  rows: SqlValue[][];
}

function stripComments(sql: string): string {
  let out = '';
  let i = 0;
  let quote: string | null = null;
  while (i < sql.length) {
    const ch = sql[i];
    const nxt = sql[i + 1];
    if (quote) {
      out += ch;
      if (ch === quote) {
        if (nxt === quote) {
          out += nxt;
          i += 2;
          continue;
        }
        quote = null;
      }
      i += 1;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      out += ch;
      i += 1;
      continue;
    }
    if (ch === '-' && nxt === '-') {
      while (i < sql.length && sql[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '/' && nxt === '*') {
      i += 2;
      while (i < sql.length && !(sql[i] === '*' && sql[i + 1] === '/')) i += 1;
      i += 2;
      out += ' ';
      continue;
    }
    out += ch;
    i += 1;
  }
  return out;
}

function splitStatements(sql: string): string[] {
  const clean = stripComments(sql ?? '');
  const out: string[] = [];
  let current = '';
  let quote: string | null = null;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (quote) {
      current += ch;
      if (ch === quote) {
        if (clean[i + 1] === quote) {
          current += clean[i + 1];
          i += 1;
        } else {
          quote = null;
        }
      }
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === ';') {
      if (current.trim()) out.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  if (current.trim()) out.push(current.trim());
  return out;
}

export function parseSqlValue(token: string): SqlValue {
  const raw = token.trim();
  if (!raw || /^null$/i.test(raw)) return null;
  if (/^'[\s\S]*'$/.test(raw)) return raw.slice(1, -1).replace(/''/g, "'");
  if (/^"[\s\S]*"$/.test(raw)) return raw.slice(1, -1).replace(/""/g, '"');
  const num = Number(raw);
  return Number.isNaN(num) ? raw : num;
}

function splitTopLevel(text: string, sep = ','): string[] {
  const out: string[] = [];
  let depth = 0;
  let current = '';
  let quote: string | null = null;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      current += ch;
      if (ch === quote) {
        if (text[i + 1] === quote) {
          current += text[i + 1];
          i += 1;
        } else {
          quote = null;
        }
      }
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    if (ch === sep && depth === 0) {
      out.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  if (current.trim()) out.push(current.trim());
  return out;
}

/** Split by top-level keyword (e.g., AND / OR), case-insensitive, outside quotes/parens. */
function splitByKeyword(expr: string, kw: 'and' | 'or'): string[] {
  const out: string[] = [];
  let depth = 0;
  let quote: string | null = null;
  let start = 0;
  let awaitingBetweenAnd = false;
  const len = kw.length;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (quote) {
      if (ch === quote) {
        if (expr[i + 1] === quote) i += 1;
        else quote = null;
      }
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      continue;
    }
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    if (depth === 0) {
      const prev = i === 0 ? ' ' : expr[i - 1];
      if (kw === 'and') {
        const bNext = i + 7 >= expr.length ? ' ' : expr[i + 7];
        if (
          expr.slice(i, i + 7).toLowerCase() === 'between' &&
          /[\s()]/.test(prev) &&
          /[\s()]/.test(bNext)
        ) {
          awaitingBetweenAnd = true;
          i += 6;
          continue;
        }
      }
      const slice = expr.slice(i, i + len).toLowerCase();
      const next = i + len >= expr.length ? ' ' : expr[i + len];
      if (slice === kw && /[\s()]/.test(prev) && /[\s()]/.test(next)) {
        if (kw === 'and' && awaitingBetweenAnd) {
          awaitingBetweenAnd = false;
          i += len - 1;
          continue;
        }
        out.push(expr.slice(start, i).trim());
        start = i + len;
        i += len - 1;
      }
    }
  }
  out.push(expr.slice(start).trim());
  return out;
}

function stripOuterParens(expr: string): string {
  let s = expr.trim();
  while (s.startsWith('(') && s.endsWith(')')) {
    let depth = 0;
    let quote: string | null = null;
    let wraps = true;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (quote) {
        if (ch === quote) quote = null;
        continue;
      }
      if (ch === "'" || ch === '"') {
        quote = ch;
        continue;
      }
      if (ch === '(') depth += 1;
      if (ch === ')') depth -= 1;
      if (depth === 0 && i < s.length - 1) {
        wraps = false;
        break;
      }
    }
    if (!wraps) break;
    s = s.slice(1, -1).trim();
  }
  return s;
}

function lookupColumn(row: RowObj, name: string): { found: boolean; value: SqlValue } {
  const key = name.trim().toLowerCase();
  if (key in row) return { found: true, value: row[key] };
  const suffix = `.${key}`;
  for (const k of Object.keys(row)) {
    if (k.endsWith(suffix)) return { found: true, value: row[k] };
  }
  return { found: false, value: null };
}

function evalScalar(expr: string, row: RowObj): SqlValue {
  const s = stripOuterParens(expr);
  if (/^null$/i.test(s)) return null;
  if (/^'[\s\S]*'$/.test(s) || /^"[\s\S]*"$/.test(s)) return parseSqlValue(s);
  if (/^-?\d+(?:\.\d+)?$/.test(s)) return Number(s);

  const roundM = /^round\s*\(([\s\S]+)\)$/i.exec(s);
  if (roundM) {
    const args = splitTopLevel(roundM[1]);
    const val = Number(evalScalar(args[0], row));
    const dec = args[1] !== undefined ? Number(evalScalar(args[1], row)) : 0;
    if (Number.isNaN(val)) return null;
    const f = 10 ** (Number.isNaN(dec) ? 0 : dec);
    return Math.round(val * f) / f;
  }

  // Binary arithmetic (+, -, *, /) at top level (left-to-right, +/- lower precedence)
  for (const ops of [['+', '-'], ['*', '/']]) {
    let depth = 0;
    let quote: string | null = null;
    for (let i = s.length - 1; i >= 1; i--) {
      const ch = s[i];
      if (quote) {
        if (ch === quote) quote = null;
        continue;
      }
      if (ch === "'" || ch === '"') {
        quote = ch;
        continue;
      }
      if (ch === ')') depth += 1;
      if (ch === '(') depth -= 1;
      if (depth === 0 && ops.includes(ch)) {
        const left = s.slice(0, i).trim();
        const right = s.slice(i + 1).trim();
        if (!left || /[+\-*/(]$/.test(left)) continue;
        const lv = evalScalar(left, row);
        const rv = evalScalar(right, row);
        if (lv === null || rv === null) return null;
        const ln = Number(lv);
        const rn = Number(rv);
        if (ch === '+') return ln + rn;
        if (ch === '-') return ln - rn;
        if (ch === '*') return ln * rn;
        if (ch === '/') return rn === 0 ? null : ln / rn;
      }
    }
  }

  const col = lookupColumn(row, s);
  if (col.found) return col.value;
  return parseSqlValue(s);
}

function matchLike(value: string, pattern: string): boolean {
  const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.');
  return new RegExp(`^${escaped}$`, 'i').test(value);
}

function evalCondition(expr: string, row: RowObj): boolean {
  const s = stripOuterParens(expr);
  if (!s) return true;

  const orParts = splitByKeyword(s, 'or');
  if (orParts.length > 1) return orParts.some((p) => evalCondition(p, row));

  const andParts = splitByKeyword(s, 'and');
  if (andParts.length > 1) return andParts.every((p) => evalCondition(p, row));

  const notM = /^not\s+([\s\S]+)$/i.exec(s);
  if (notM) return !evalCondition(notM[1], row);

  const betweenM = /^([\s\S]+?)\s+(not\s+)?between\s+([\s\S]+?)\s+and\s+([\s\S]+)$/i.exec(s);
  if (betweenM) {
    const val = evalScalar(betweenM[1], row);
    const lo = evalScalar(betweenM[3], row);
    const hi = evalScalar(betweenM[4], row);
    if (val === null || lo === null || hi === null) return false;
    const hit =
      typeof val === 'number' && typeof lo === 'number' && typeof hi === 'number'
        ? val >= lo && val <= hi
        : String(val) >= String(lo) && String(val) <= String(hi);
    return betweenM[2] ? !hit : hit;
  }

  const isNullM = /^([\s\S]+?)\s+is\s+(not\s+)?null$/i.exec(s);
  if (isNullM) {
    const val = evalScalar(isNullM[1], row);
    return isNullM[2] ? val !== null : val === null;
  }

  const inM = /^([\s\S]+?)\s+(not\s+)?in\s*\(([\s\S]+)\)$/i.exec(s);
  if (inM) {
    const val = evalScalar(inM[1], row);
    const items = splitTopLevel(inM[3]).map((t) => evalScalar(t, row));
    const hit = items.some((x) => x === val);
    return inM[2] ? !hit : hit;
  }

  const likeM = /^([\s\S]+?)\s+(not\s+)?like\s+([\s\S]+)$/i.exec(s);
  if (likeM) {
    const lv = evalScalar(likeM[1], row);
    const rv = evalScalar(likeM[3], row);
    if (lv === null || rv === null) return false;
    const hit = matchLike(String(lv), String(rv));
    return likeM[2] ? !hit : hit;
  }

  const cmpM = /^([\s\S]+?)\s*(!=|<>|<=|>=|=|<|>)\s*([\s\S]+)$/.exec(s);
  if (cmpM) {
    const lv = evalScalar(cmpM[1], row);
    const op = cmpM[2];
    const rv = evalScalar(cmpM[3], row);
    if (lv === null || rv === null) return false;
    if (op === '=') return lv === rv;
    if (op === '!=' || op === '<>') return lv !== rv;
    if (typeof lv === 'number' && typeof rv === 'number') {
      if (op === '<') return lv < rv;
      if (op === '<=') return lv <= rv;
      if (op === '>') return lv > rv;
      if (op === '>=') return lv >= rv;
    }
    const ls = String(lv);
    const rs = String(rv);
    if (op === '<') return ls < rs;
    if (op === '<=') return ls <= rs;
    if (op === '>') return ls > rs;
    if (op === '>=') return ls >= rs;
  }

  return Boolean(evalScalar(s, row));
}

interface SelectItem {
  raw: string;
  expr: string;
  alias: string;
  isAggregate: boolean;
}

function parseSelectItem(raw: string): SelectItem {
  const m = /^([\s\S]+?)\s+as\s+(\w+)$/i.exec(raw.trim());
  const expr = (m ? m[1] : raw).trim();
  const isAggregate = /\b(count|sum|avg|min|max)\s*\(/i.test(expr);
  const alias = (m ? m[2] : expr.includes('.') && !isAggregate ? expr.split('.').pop()! : expr).trim().toLowerCase();
  return { raw: raw.trim(), expr, alias, isAggregate };
}

function evalAggregateOrScalar(expr: string, groupRows: RowObj[]): SqlValue {
  const s = stripOuterParens(expr);
  const roundM = /^round\s*\(([\s\S]+)\)$/i.exec(s);
  if (roundM) {
    const args = splitTopLevel(roundM[1]);
    const val = Number(evalAggregateOrScalar(args[0], groupRows));
    const dec = args[1] !== undefined ? Number(evalAggregateOrScalar(args[1], groupRows)) : 0;
    if (Number.isNaN(val)) return null;
    const f = 10 ** (Number.isNaN(dec) ? 0 : dec);
    return Math.round(val * f) / f;
  }

  const aggM = /^(count|sum|avg|min|max)\s*\(([\s\S]+)\)$/i.exec(s);
  if (aggM) {
    const fn = aggM[1].toLowerCase();
    const arg = aggM[2].trim();
    if (fn === 'count') {
      if (arg === '*') return groupRows.length;
      const distinctM = /^distinct\s+([\s\S]+)$/i.exec(arg);
      if (distinctM) {
        const vals = groupRows.map((r) => evalScalar(distinctM[1], r)).filter((v) => v !== null);
        return new Set(vals.map((v) => `${typeof v}:${String(v)}`)).size;
      }
      return groupRows.filter((r) => evalScalar(arg, r) !== null).length;
    }
    const vals = groupRows.map((r) => evalScalar(arg, r)).filter((v): v is SqlValue => v !== null);
    if (!vals.length) return null;
    if (fn === 'sum') return vals.reduce<number>((acc, v) => acc + Number(v), 0);
    if (fn === 'avg') {
      const sum = vals.reduce<number>((acc, v) => acc + Number(v), 0);
      return Math.round((sum / vals.length) * 100) / 100;
    }
    if (fn === 'min') {
      return vals.reduce((best, v) => {
        if (typeof v === 'number' && typeof best === 'number') return v < best ? v : best;
        return String(v) < String(best) ? v : best;
      });
    }
    if (fn === 'max') {
      return vals.reduce((best, v) => {
        if (typeof v === 'number' && typeof best === 'number') return v > best ? v : best;
        return String(v) > String(best) ? v : best;
      });
    }
  }
  return groupRows.length ? evalScalar(s, groupRows[0]) : null;
}

function buildRowObj(table: string, alias: string, cols: string[], values: SqlValue[]): RowObj {
  const obj: RowObj = {};
  cols.forEach((c, i) => {
    const val = values[i] ?? null;
    obj[c] = val;
    obj[`${table}.${c}`] = val;
    if (alias !== table) obj[`${alias}.${c}`] = val;
  });
  return obj;
}

function parseSelectClauses(stmt: string) {
  const m = /^select\s+(distinct\s+)?([\s\S]+?)\s+from\s+([\s\S]+)$/i.exec(stmt.trim());
  if (!m) return null;
  const distinct = Boolean(m[1]);
  const selectRaw = m[2].trim();
  const rest = m[3].trim();

  // Extract trailing clauses in reverse order safely at top level
  let tail = rest;
  let limit: number | null = null;
  let orderByRaw = '';
  let havingRaw = '';
  let groupByRaw = '';
  let whereRaw = '';

  const cut = (rx: RegExp): string => {
    const hit = rx.exec(tail);
    if (!hit) return '';
    tail = tail.slice(0, hit.index).trim();
    return hit[1].trim();
  };

  const lim = cut(/\s+limit\s+(\d+)\s*$/i);
  if (lim) limit = Number(lim);
  orderByRaw = cut(/\s+order\s+by\s+([\s\S]+)$/i);
  havingRaw = cut(/\s+having\s+([\s\S]+)$/i);
  groupByRaw = cut(/\s+group\s+by\s+([\s\S]+)$/i);
  whereRaw = cut(/\s+where\s+([\s\S]+)$/i);

  return { distinct, selectRaw, fromRaw: tail, whereRaw, groupByRaw, havingRaw, orderByRaw, limit };
}

function stripSqlStringLiterals(text: string): string {
  return text.replace(/'(?:''|[^'])*'|"(?:""|[^"])*"/g, "''");
}

function extractWhereColumns(whereRaw: string): string[] {
  const scrubbed = stripSqlStringLiterals(whereRaw);
  const cols: string[] = [];
  const rx = /(?:\b\w+\.)?(\w+)\s*(?:=|!=|<>|<|<=|>|>=)/g;
  let m: RegExpExecArray | null;
  while ((m = rx.exec(scrubbed)) !== null) {
    cols.push(m[1].toLowerCase());
  }
  return cols;
}

/**
 * Executa um roteiro SQL didático. Cada chamada começa com o banco vazio, então
 * o resultado é determinístico (sem estado escondido entre cliques).
 */
export function runSql(sql: string): SqlResult {
  let tables: Record<string, TableState> = {};
  let indexes: SqlIndex[] = [];
  let txSnapshot: { tables: Record<string, TableState>; indexes: SqlIndex[] } | null = null;
  let headers: string[] = [];
  let rows: SqlValue[][] = [];
  const logs: string[] = [];

  const toSchema = () =>
    Object.fromEntries(Object.entries(tables).map(([k, v]) => [k, [...v.columns]]));
  const fail = (message: string): SqlResult => ({
    ok: false,
    error: message,
    logs,
    schema: toSchema(),
    indexes,
    headers,
    rows
  });

  const executeSelect = (selectStmt: string): { ok: true; headers: string[]; rows: SqlValue[][]; baseTable: string; whereRaw: string } | { ok: false; error: string } => {
    const parsed = parseSelectClauses(selectStmt);
    if (!parsed) return { ok: false, error: `SELECT inválido: ${truncate(selectStmt, 60)}` };

    // Parse FROM table [alias] [INNER|LEFT JOIN table2 [alias2] ON a = b]*
    const joinRx = /\s+(?:(inner|left(?:\s+outer)?)\s+)?join\s+/i;
    const fromParts = parsed.fromRaw.split(joinRx);
    const firstMatch = /^(\w+)(?:\s+(?:as\s+)?(\w+))?$/i.exec(fromParts[0].trim());
    if (!firstMatch) return { ok: false, error: `FROM inválido: ${fromParts[0]}` };
    const baseTable = firstMatch[1].toLowerCase();
    const baseAlias = (firstMatch[2] ?? baseTable).toLowerCase();
    if (!tables[baseTable]) return { ok: false, error: `SELECT: tabela "${baseTable}" não existe` };

    let working: RowObj[] = tables[baseTable].rows.map((r) =>
      buildRowObj(baseTable, baseAlias, tables[baseTable].columns, r)
    );
    const allPlainColumns: { key: string; label: string }[] = tables[baseTable].columns.map((c) => ({
      key: `${baseAlias}.${c}`,
      label: c
    }));

    for (let j = 1; j < fromParts.length; j += 2) {
      const joinKind = (fromParts[j] ?? 'inner').toLowerCase();
      const joinSpec = fromParts[j + 1]?.trim() ?? '';
      const jm = /^(\w+)(?:\s+(?:as\s+)?(\w+))?\s+on\s+([\s\S]+)$/i.exec(joinSpec);
      if (!jm) return { ok: false, error: `JOIN inválido: ${joinSpec}` };
      const jTable = jm[1].toLowerCase();
      const jAlias = (jm[2] ?? jTable).toLowerCase();
      const onExpr = jm[3].trim();
      if (!tables[jTable]) return { ok: false, error: `JOIN: tabela "${jTable}" não existe` };

      const rightRows = tables[jTable].rows.map((r) =>
        buildRowObj(jTable, jAlias, tables[jTable].columns, r)
      );
      const nullRight = buildRowObj(
        jTable,
        jAlias,
        tables[jTable].columns,
        tables[jTable].columns.map(() => null)
      );
      const nextWorking: RowObj[] = [];
      for (const lrow of working) {
        let matched = false;
        for (const rrow of rightRows) {
          const combined: RowObj = { ...lrow, ...rrow };
          // Keep explicit qualified keys intact for both sides
          for (const k of Object.keys(lrow)) {
            if (k.includes('.')) combined[k] = lrow[k];
          }
          if (evalCondition(onExpr, combined)) {
            nextWorking.push(combined);
            matched = true;
          }
        }
        if (!matched && joinKind.startsWith('left')) {
          const combined: RowObj = { ...nullRight, ...lrow };
          for (const k of Object.keys(nullRight)) {
            if (k.includes('.')) combined[k] = null;
          }
          nextWorking.push(combined);
        }
      }
      working = nextWorking;
      tables[jTable].columns.forEach((c) => allPlainColumns.push({ key: `${jAlias}.${c}`, label: c }));
    }

    // WHERE
    if (parsed.whereRaw) {
      // Validate plain column names if single table and simple equality
      const whereCols = extractWhereColumns(parsed.whereRaw);
      const knownCols = new Set(allPlainColumns.map((c) => c.label));
      for (const wc of whereCols) {
        if (!knownCols.has(wc) && !working.some((r) => wc in r)) {
          return { ok: false, error: `WHERE: coluna "${wc}" não existe` };
        }
      }
      working = working.filter((r) => evalCondition(parsed.whereRaw, r));
    }

    // Select items
    const rawItems = parsed.selectRaw === '*' ? ['*'] : splitTopLevel(parsed.selectRaw);
    const items: SelectItem[] = [];
    for (const raw of rawItems) {
      if (raw === '*') {
        for (const c of allPlainColumns) {
          items.push({ raw: c.key, expr: c.key, alias: c.label, isAggregate: false });
        }
      } else {
        items.push(parseSelectItem(raw));
      }
    }

    // Validate plain column references in SELECT when not aggregate
    if (parsed.selectRaw !== '*') {
      const knownCols = new Set(allPlainColumns.map((c) => c.label));
      const knownQual = new Set(allPlainColumns.map((c) => c.key));
      for (const it of items) {
        if (!it.isAggregate && /^[a-z_]\w*(?:\.[a-z_]\w*)?$/i.test(it.expr)) {
          const k = it.expr.toLowerCase();
          const bare = k.includes('.') ? k.split('.').pop()! : k;
          if (!knownCols.has(bare) && !knownQual.has(k)) {
            return { ok: false, error: `SELECT: coluna "${it.expr}" não existe` };
          }
        }
      }
    }

    const hasAgg = items.some((it) => it.isAggregate) || Boolean(parsed.groupByRaw);
    let projectedObjs: { row: RowObj; values: SqlValue[] }[] = [];

    if (hasAgg) {
      const groupCols = parsed.groupByRaw
        ? splitTopLevel(parsed.groupByRaw).map((c) => c.trim().toLowerCase())
        : [];
      const groups = new Map<string, RowObj[]>();
      if (!working.length && !groupCols.length) {
        groups.set('__all__', []);
      } else {
        for (const r of working) {
          const gKey = groupCols.length
            ? JSON.stringify(groupCols.map((gc) => lookupColumn(r, gc).value))
            : '__all__';
          const bucket = groups.get(gKey) ?? [];
          bucket.push(r);
          groups.set(gKey, bucket);
        }
      }
      for (const bucket of groups.values()) {
        const outObj: RowObj = bucket[0] ? { ...bucket[0] } : {};
        const values = items.map((it) => {
          const v = evalAggregateOrScalar(it.expr, bucket);
          outObj[it.alias] = v;
          outObj[it.expr.toLowerCase()] = v;
          return v;
        });
        if (parsed.havingRaw) {
          // Evaluate HAVING with aggregated aliases + direct aggregate expressions
          const havingWithAgg = parsed.havingRaw.replace(
            /\b(count|sum|avg|min|max)\s*\([^)]+\)/gi,
            (match) => {
              const v = evalAggregateOrScalar(match, bucket);
              return v === null ? 'NULL' : typeof v === 'string' ? `'${v}'` : String(v);
            }
          );
          if (!evalCondition(havingWithAgg, outObj)) continue;
        }
        projectedObjs.push({ row: outObj, values });
      }
    } else {
      for (const r of working) {
        const outObj: RowObj = { ...r };
        const values = items.map((it) => {
          const v = evalScalar(it.expr, r);
          outObj[it.alias] = v;
          return v;
        });
        projectedObjs.push({ row: outObj, values });
      }
    }

    // DISTINCT
    if (parsed.distinct) {
      const seen = new Set<string>();
      projectedObjs = projectedObjs.filter((p) => {
        const k = JSON.stringify(p.values);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }

    // ORDER BY
    if (parsed.orderByRaw) {
      const specs = splitTopLevel(parsed.orderByRaw).map((s) => {
        const om = /^([\s\S]+?)(?:\s+(asc|desc))?$/i.exec(s.trim());
        return {
          expr: (om ? om[1] : s).trim().toLowerCase(),
          dir: (om?.[2] ?? 'asc').toLowerCase() === 'desc' ? -1 : 1
        };
      });
      projectedObjs.sort((a, b) => {
        for (const sp of specs) {
          const lv = evalScalar(sp.expr, a.row);
          const rv = evalScalar(sp.expr, b.row);
          if (lv === rv) continue;
          if (lv === null) return 1;
          if (rv === null) return -1;
          if (typeof lv === 'number' && typeof rv === 'number') return (lv - rv) * sp.dir;
          const c = String(lv).localeCompare(String(rv));
          if (c !== 0) return c * sp.dir;
        }
        return 0;
      });
    }

    // LIMIT
    if (parsed.limit !== null) {
      projectedObjs = projectedObjs.slice(0, parsed.limit);
    }

    return {
      ok: true,
      headers: items.map((i) => i.alias),
      rows: projectedObjs.map((p) => p.values),
      baseTable,
      whereRaw: parsed.whereRaw
    };
  };

  for (const statement of splitStatements(sql ?? '')) {
    // Transaction commands
    if (/^begin(?:\s+transaction)?$/i.test(statement)) {
      txSnapshot = {
        tables: structuredClone(tables),
        indexes: structuredClone(indexes)
      };
      logs.push('BEGIN TRANSACTION');
      continue;
    }
    if (/^commit(?:\s+transaction)?$/i.test(statement)) {
      txSnapshot = null;
      logs.push('COMMIT');
      continue;
    }
    if (/^rollback(?:\s+transaction)?$/i.test(statement)) {
      if (txSnapshot) {
        tables = txSnapshot.tables;
        indexes = txSnapshot.indexes;
        txSnapshot = null;
      }
      logs.push('ROLLBACK');
      continue;
    }

    // CREATE TABLE
    const create = /^create\s+table\s+(?:if\s+not\s+exists\s+)?(\w+)\s*\(([\s\S]+)\)$/i.exec(statement);
    if (create) {
      const table = create[1].toLowerCase();
      const rawCols = splitTopLevel(create[2]);
      const columns = rawCols
        .filter((def) => !/^(primary\s+key|foreign\s+key|unique|check|constraint)\b/i.test(def.trim()))
        .map((col) => col.trim().split(/\s+/)[0].replace(/["`]/g, '').toLowerCase())
        .filter(Boolean);
      if (!columns.length) return fail(`CREATE TABLE ${table}: nenhuma coluna`);
      tables[table] = { columns, rows: [] };
      logs.push(`CREATE TABLE ${table} (${columns.join(', ')})`);
      continue;
    }

    // CREATE INDEX
    const cidx = /^create\s+(unique\s+)?index\s+(?:if\s+not\s+exists\s+)?(\w+)\s+on\s+(\w+)\s*\(([\s\S]+)\)$/i.exec(
      statement
    );
    if (cidx) {
      const unique = Boolean(cidx[1]);
      const name = cidx[2].toLowerCase();
      const table = cidx[3].toLowerCase();
      if (!tables[table]) return fail(`CREATE INDEX: tabela "${table}" não existe`);
      const columns = splitTopLevel(cidx[4]).map((c) => c.trim().split(/\s+/)[0].toLowerCase());
      for (const c of columns) {
        if (!tables[table].columns.includes(c)) return fail(`CREATE INDEX: coluna "${c}" não existe em ${table}`);
      }
      indexes = [...indexes.filter((idx) => idx.name !== name), { name, table, columns, unique }];
      logs.push(`CREATE ${unique ? 'UNIQUE ' : ''}INDEX ${name} ON ${table} (${columns.join(', ')})`);
      continue;
    }

    // INSERT INTO (supports single or multi-row VALUES)
    const insert = /^insert\s+into\s+(\w+)\s*(?:\(([^)]*)\))?\s*values\s*([\s\S]+)$/i.exec(statement);
    if (insert) {
      const table = insert[1].toLowerCase();
      if (!tables[table]) return fail(`INSERT: tabela "${table}" não existe`);
      const columns = insert[2]
        ? splitTopLevel(insert[2]).map((col) => col.trim().toLowerCase())
        : tables[table].columns;
      for (const column of columns) {
        if (!tables[table].columns.includes(column)) {
          return fail(`INSERT: coluna "${column}" não existe em ${table}`);
        }
      }
      const tuples = splitTopLevel(insert[3]);
      for (const tup of tuples) {
        const inner = tup.trim();
        if (!inner.startsWith('(') || !inner.endsWith(')')) {
          return fail(`INSERT em ${table}: sintaxe de VALUES inválida`);
        }
        const values = splitTopLevel(inner.slice(1, -1)).map(parseSqlValue);
        if (values.length !== columns.length) {
          return fail(`INSERT em ${table}: ${values.length} valores para ${columns.length} colunas`);
        }
        const row = tables[table].columns.map(() => null as SqlValue);
        columns.forEach((column, index) => {
          row[tables[table].columns.indexOf(column)] = values[index];
        });
        tables[table].rows.push(row);
      }
      logs.push(`INSERT ${table}: ${tuples.length} linha(s)`);
      continue;
    }

    // UPDATE
    const upd = /^update\s+(\w+)\s+set\s+([\s\S]+?)(?:\s+where\s+([\s\S]+))?$/i.exec(statement);
    if (upd) {
      const table = upd[1].toLowerCase();
      if (!tables[table]) return fail(`UPDATE: tabela "${table}" não existe`);
      const assignments = splitTopLevel(upd[2]).map((a) => {
        const eq = a.indexOf('=');
        return eq > 0 ? { col: a.slice(0, eq).trim().toLowerCase(), expr: a.slice(eq + 1).trim() } : null;
      });
      if (assignments.some((a) => !a)) return fail(`UPDATE em ${table}: SET inválido`);
      const whereRaw = upd[3]?.trim() ?? '';
      let touched = 0;
      for (const row of tables[table].rows) {
        const obj = buildRowObj(table, table, tables[table].columns, row);
        if (!whereRaw || evalCondition(whereRaw, obj)) {
          for (const a of assignments) {
            if (!a) continue;
            const ci = tables[table].columns.indexOf(a.col);
            if (ci < 0) return fail(`UPDATE: coluna "${a.col}" não existe em ${table}`);
            row[ci] = evalScalar(a.expr, obj);
          }
          touched += 1;
        }
      }
      logs.push(`UPDATE ${table}: ${touched} linha(s)`);
      continue;
    }

    // DELETE
    const del = /^delete\s+from\s+(\w+)(?:\s+where\s+([\s\S]+))?$/i.exec(statement);
    if (del) {
      const table = del[1].toLowerCase();
      if (!tables[table]) return fail(`DELETE: tabela "${table}" não existe`);
      const whereRaw = del[2]?.trim() ?? '';
      const before = tables[table].rows.length;
      tables[table].rows = tables[table].rows.filter((row) => {
        if (!whereRaw) return false;
        const obj = buildRowObj(table, table, tables[table].columns, row);
        return !evalCondition(whereRaw, obj);
      });
      logs.push(`DELETE ${table}: ${before - tables[table].rows.length} linha(s)`);
      continue;
    }

    // EXPLAIN QUERY PLAN SELECT ...
    const expM = /^explain(?:\s+query\s+plan)?\s+(select[\s\S]+)$/i.exec(statement);
    if (expM) {
      const res = executeSelect(expM[1]);
      if (!res.ok) return fail(res.error);
      const whereCols = extractWhereColumns(res.whereRaw);
      const matchingIdx = indexes.find(
        (idx) => idx.table === res.baseTable && whereCols.includes(idx.columns[0])
      );
      headers = ['plan'];
      const planText = matchingIdx
        ? `SEARCH ${res.baseTable} USING INDEX ${matchingIdx.name} (${matchingIdx.columns[0]}=?)`
        : `SCAN ${res.baseTable}`;
      rows = [[planText]];
      logs.push(`EXPLAIN: ${planText}`);
      continue;
    }

    // SELECT
    if (/^select\b/i.test(statement)) {
      const res = executeSelect(statement);
      if (!res.ok) return fail(res.error);
      headers = res.headers;
      rows = res.rows;
      logs.push(`${truncate(statement.replace(/\s+/g, ' '), 54)}: ${rows.length} linha(s)`);
      continue;
    }

    return fail(
      `comando não suportado neste motor SQL: ${truncate(statement, 60)} (use CREATE TABLE, CREATE INDEX, INSERT, UPDATE, DELETE, BEGIN/COMMIT/ROLLBACK, SELECT, EXPLAIN)`
    );
  }

  return { ok: true, error: null, logs, schema: toSchema(), indexes, headers, rows };
}

/**
 * Testes de SQL:
 * - `3` ou `rows: 3` → confere contagem de linhas;
 * - `coluna = valor` → confere a 1ª linha;
 * - `row[i].coluna = valor` → confere a linha i (0-based);
 * - `contains: texto` → confere se alguma célula do resultado contém `texto`;
 * - `index: tabela.coluna` → confere se existe índice criado sobre `tabela(coluna)`;
 * - demais strings em prosa → `manual`.
 */
export function runSqlTests(sql: string, tests: readonly RebuildTest[] = []): RuntimeRun & { result: SqlResult } {
  const parsed = runSql(sql);
  if (!parsed.ok) {
    return {
      ok: false,
      logs: parsed.logs,
      error: parsed.error,
      tests: tests.map((test) => ({
        name: test.name,
        status: 'error' as const,
        expected: test.expected,
        actual: '—',
        note: parsed.error ?? ''
      })),
      result: parsed
    };
  }

  const results: RuntimeTestResult[] = tests.map((test) => {
    const raw = test.expected.trim();

    // index: table.col
    const idxM = /^index:\s*(\w+)\.(\w+)$/i.exec(raw);
    if (idxM) {
      const tbl = idxM[1].toLowerCase();
      const col = idxM[2].toLowerCase();
      const hit = (parsed.indexes ?? []).find((i) => i.table === tbl && i.columns.includes(col));
      return {
        name: test.name,
        status: hit ? ('pass' as const) : ('fail' as const),
        expected: test.expected,
        actual: hit ? `${hit.name} (${hit.table}.${hit.columns.join(',')})` : 'nenhum índice'
      };
    }

    // contains: text
    const contM = /^contains:\s*(.+)$/i.exec(raw);
    if (contM) {
      const needle = contM[1].trim().toLowerCase();
      const flat = parsed.rows.flat().map((v) => String(v ?? ''));
      const hit = flat.some((v) => v.toLowerCase().includes(needle));
      return {
        name: test.name,
        status: hit ? ('pass' as const) : ('fail' as const),
        expected: test.expected,
        actual: flat.length ? truncate(flat.join(' | '), 100) : 'sem linhas'
      };
    }

    // row[i].col = val
    const rowCell = /^row\[(\d+)\]\.(\w+)\s*=\s*(.+)$/i.exec(raw);
    if (rowCell) {
      const ri = Number(rowCell[1]);
      const col = rowCell[2].toLowerCase();
      const ci = parsed.headers.indexOf(col);
      if (ci < 0 || ri >= parsed.rows.length) {
        return {
          name: test.name,
          status: 'fail' as const,
          expected: test.expected,
          actual: ci < 0 ? `coluna "${col}" ausente` : `só ${parsed.rows.length} linha(s)`
        };
      }
      const actual = parsed.rows[ri]?.[ci];
      const wanted = parseSqlValue(rowCell[3]);
      const pass = actual === wanted || String(actual ?? '') === String(wanted);
      return {
        name: test.name,
        status: pass ? ('pass' as const) : ('fail' as const),
        expected: test.expected,
        actual: String(actual ?? 'NULL')
      };
    }

    // N or rows: N
    const countRaw = raw.replace(/^rows:\s*/i, '');
    const count = Number.isInteger(Number(countRaw)) && countRaw !== '' ? Number(countRaw) : null;
    if (count !== null) {
      return {
        name: test.name,
        status: parsed.rows.length === count ? ('pass' as const) : ('fail' as const),
        expected: test.expected,
        actual: `${parsed.rows.length} linha(s)`
      };
    }

    // col = val (row 0)
    const cell = /^(\w+)\s*=\s*(.+)$/.exec(raw);
    if (cell) {
      const col = cell[1].toLowerCase();
      const index = parsed.headers.indexOf(col);
      if (index < 0) {
        return {
          name: test.name,
          status: 'fail' as const,
          expected: test.expected,
          actual: `coluna "${col}" ausente`
        };
      }
      const actual = parsed.rows[0]?.[index];
      const wanted = parseSqlValue(cell[2]);
      const pass = actual === wanted || String(actual ?? '') === String(wanted);
      return {
        name: test.name,
        status: pass ? ('pass' as const) : ('fail' as const),
        expected: test.expected,
        actual: parsed.rows.length ? String(actual ?? 'NULL') : 'sem linhas'
      };
    }

    return {
      name: test.name,
      status: 'manual' as const,
      expected: test.expected,
      actual: `${parsed.rows.length} linha(s): ${truncate(JSON.stringify(parsed.rows), 90)}`,
      note: 'expectativa em prosa: confira a tabela abaixo'
    };
  });

  return {
    ok: results.every((result) => result.status !== 'fail' && result.status !== 'error'),
    logs: parsed.logs,
    error: null,
    tests: results,
    result: parsed
  };
}
