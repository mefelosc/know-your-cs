/**
 * cpuSimRunner — a CPU didática de 8 bits, determinística, para o "Reconstrua"
 * de Arquitetura e Assembly.
 *
 * Arquitetura de brinquedo (nada de ISA real: o ponto é ver o ciclo):
 * - registradores `R0..R3` (8 bits, 0–255);
 * - `PC` (ponteiro de instrução), flags `Z` (resultado zero) e `N` (bit 7);
 * - memória `M[0..15]` (endereço de 4 bits, valor de 8 bits);
 * - instruções: `LOAD`, `STORE`, `ADD`, `SUB`, `JZ`, `JMP`, `HALT`.
 *
 * O runner devolve a trilha de estados (`trace`), que é o que permite ao
 * `RebuildHost` mostrar o passo a passo de registradores e memória — o aluno
 * vê o estado mudar em vez de acreditar num resultado final.
 */
import type { RebuildTest } from '../types';
import { manualResults, truncate, type RuntimeRun, type RuntimeTestResult } from './types';

export const REGISTER_COUNT = 4;
export const MEMORY_SIZE = 16;
export const MASK8 = 0xff;

export type Op =
  | 'LOAD'
  | 'STORE'
  | 'ADD'
  | 'SUB'
  | 'JZ'
  | 'JMP'
  | 'HALT';

export interface CpuInstruction {
  op: Op;
  /** Índice do registrador quando a instrução usa um (0..3). */
  reg?: number;
  /** Operando: imediato (`#n`), endereço de memória ou destino de salto. */
  operand?: number;
  /** Operando escrito como o aluno digitou (para a listagem). */
  source: string;
  /** Linha do fonte (1-based), útil no erro. */
  line: number;
}

export interface CpuState {
  /** R0..R3 */
  regs: number[];
  pc: number;
  zero: boolean;
  negative: boolean;
  memory: number[];
  halted: boolean;
  /** Quantas instruções já rodaram. */
  steps: number;
}

export interface CpuRun {
  ok: boolean;
  error: string | null;
  /** Estado final. */
  state: CpuState;
  /** Estado antes de cada passo + o final (o último item é `state`). */
  trace: CpuState[];
  /** Instruções decodificadas (vazio quando houve erro de parse). */
  instructions: CpuInstruction[];
  /** Uma linha por passo: `PC=00 LOAD R0, 10 → R0=5`. */
  log: string[];
}

export interface CpuOptions {
  /** Memória inicial (M[0..15]); valores fora da faixa são mascarados. */
  memory?: readonly number[];
  maxSteps?: number;
}

const OPS: Op[] = ['LOAD', 'STORE', 'ADD', 'SUB', 'JZ', 'JMP', 'HALT'];

function emptyState(memory?: readonly number[]): CpuState {
  const mem = new Array<number>(MEMORY_SIZE).fill(0);
  if (memory) {
    for (let i = 0; i < Math.min(memory.length, MEMORY_SIZE); i++) mem[i] = memory[i] & MASK8;
  }
  return { regs: [0, 0, 0, 0], pc: 0, zero: false, negative: false, memory: mem, halted: false, steps: 0 };
}

export function cloneState(state: CpuState): CpuState {
  return { ...state, regs: [...state.regs], memory: [...state.memory] };
}

/** Aceita `5`, `0x1F`, `0b1010`, `#7` (imediato) e `R2`. */
function parseOperand(token: string): { value: number; immediate: boolean } | null {
  const raw = token.trim().replace(/,$/, '');
  if (!raw) return null;
  const immediate = raw.startsWith('#');
  const body = immediate ? raw.slice(1) : raw;
  if (/^R[0-3]$/i.test(body)) return { value: Number(body[1]), immediate: false };
  if (/^0x[0-9a-f]+$/i.test(body)) return { value: parseInt(body, 16), immediate };
  if (/^0b[01]+$/i.test(body)) return { value: parseInt(body.slice(2), 2), immediate };
  if (/^\d+$/.test(body)) return { value: Number(body), immediate };
  return null;
}

/**
 * Decodifica o Assembly. Sintaxe: um comando por linha, `;`/`//` comentam,
 * rótulos terminam com `:` na própria linha ou antes do comando.
 *
 * ```asm
 *   LOAD R0, #0      ; imediato
 *   LOAD R1, 10      ; M[10]
 * loop:
 *   ADD R0, R1
 *   JZ fim
 *   JMP loop
 * fim:
 *   STORE R0, 12
 *   HALT
 * ```
 */
export function parseAsm(source: string): { instructions: CpuInstruction[]; labels: Map<string, number>; error: string | null } {
  const instructions: CpuInstruction[] = [];
  const labels = new Map<string, number>();
  const lines = (source ?? '').split(/\r?\n/);

  for (let index = 0; index < lines.length; index += 1) {
    let text = lines[index].replace(/;.*$/, '').replace(/\/\/.*$/, '').trim();
    if (!text) continue;

    // rótulo no começo da linha, com ou sem comando depois
    const labelMatch = /^([A-Za-z_][\w]*)\s*:\s*(.*)$/.exec(text);
    if (labelMatch) {
      const name = labelMatch[1].toLowerCase();
      if (labels.has(name)) return { instructions, labels, error: `linha ${index + 1}: rótulo "${labelMatch[1]}" repetido` };
      labels.set(name, instructions.length);
      text = labelMatch[2].trim();
      if (!text) continue;
    }

    const parts = text.split(/\s+/);
    const opText = parts[0].toUpperCase() as Op;
    if (!OPS.includes(opText)) {
      return { instructions, labels, error: `linha ${index + 1}: instrução desconhecida "${parts[0]}"` };
    }
    const rest = text.slice(parts[0].length).trim();
    const args = rest ? rest.split(',').map((part) => part.trim()).filter(Boolean) : [];
    const instruction: CpuInstruction = { op: opText, source: text, line: index + 1 };

    if (opText === 'HALT') {
      if (args.length) return { instructions, labels, error: `linha ${index + 1}: HALT não recebe operando` };
      instructions.push(instruction);
      continue;
    }

    if (opText === 'JMP' || opText === 'JZ') {
      if (args.length !== 1) return { instructions, labels, error: `linha ${index + 1}: ${opText} espera 1 destino` };
      const target = args[0];
      const parsed = parseOperand(target);
      if (parsed) {
        instruction.operand = parsed.value;
        instruction.source = `${opText} ${target}`;
        instructions.push(instruction);
      } else if (/^[A-Za-z_][\w]*$/.test(target)) {
        // rótulo resolvido depois (pode ser para frente)
        instruction.source = `${opText} ${target}`;
        (instruction as CpuInstruction & { label?: string }).label = target.toLowerCase();
        instructions.push(instruction);
      } else {
        return { instructions, labels, error: `linha ${index + 1}: destino inválido "${target}"` };
      }
      continue;
    }

    // LOAD/STORE/ADD/SUB: registrador + operando
    if (args.length !== 2) return { instructions, labels, error: `linha ${index + 1}: ${opText} espera registrador e operando` };
    const reg = parseOperand(args[0]);
    if (!reg || !/^R[0-3]$/i.test(args[0].trim())) {
      return { instructions, labels, error: `linha ${index + 1}: registrador inválido "${args[0]}" (use R0..R3)` };
    }
    const operand = parseOperand(args[1]);
    if (!operand) return { instructions, labels, error: `linha ${index + 1}: operando inválido "${args[1]}"` };

    instruction.reg = reg.value;
    if (opText === 'STORE' && operand.immediate) {
      return { instructions, labels, error: `linha ${index + 1}: STORE precisa de endereço, não imediato` };
    }
    instruction.operand = operand.value;
    instruction.source = `${opText} R${reg.value}, ${args[1]}`;
    instructions.push(instruction);
  }

  // resolve rótulos dos saltos
  for (const instruction of instructions) {
    const label = (instruction as CpuInstruction & { label?: string }).label;
    if (label === undefined) continue;
    const target = labels.get(label);
    if (target === undefined) return { instructions, labels, error: `salto para rótulo inexistente "${label}"` };
    instruction.operand = target;
    delete (instruction as CpuInstruction & { label?: string }).label;
  }

  return { instructions, labels, error: null };
}

function fmt(value: number): string {
  return `${value.toString(2).padStart(8, '0')} (${value})`;
}

function exec(state: CpuState, instruction: CpuInstruction, instructions: CpuInstruction[]): void {
  const addr = (instruction.operand ?? 0) & (MEMORY_SIZE - 1);
  const regIndex = instruction.reg ?? 0;
  switch (instruction.op) {
    case 'LOAD': {
      const immediate = /#/.test(instruction.source.split(',')[1] ?? '');
      const value = immediate ? (instruction.operand ?? 0) & MASK8 : state.memory[addr];
      state.regs[regIndex] = value;
      state.zero = value === 0;
      state.negative = (value & 0x80) !== 0;
      state.pc += 1;
      break;
    }
    case 'STORE': {
      state.memory[addr] = state.regs[regIndex];
      state.pc += 1;
      break;
    }
    case 'ADD':
    case 'SUB': {
      const immediate = /#/.test(instruction.source.split(',')[1] ?? '');
      const raw = immediate ? (instruction.operand ?? 0) : state.regs[addr % REGISTER_COUNT];
      const value = instruction.op === 'ADD' ? state.regs[regIndex] + raw : state.regs[regIndex] - raw;
      const masked = value & MASK8;
      state.regs[regIndex] = masked;
      state.zero = masked === 0;
      state.negative = (masked & 0x80) !== 0;
      state.pc += 1;
      break;
    }
    case 'JZ': {
      state.pc = state.zero ? (instruction.operand ?? 0) : state.pc + 1;
      break;
    }
    case 'JMP': {
      state.pc = instruction.operand ?? 0;
      break;
    }
    case 'HALT': {
      state.halted = true;
      break;
    }
    default:
      state.pc += 1;
  }
  state.steps += 1;
  if (state.pc < 0 || state.pc > instructions.length) state.halted = true;
}

/**
 * Executa até `HALT` (ou até o orçamento de passos). Nunca lança: erro de
 * parse vira `{ ok: false, error }` e o host mostra a linha do problema.
 */
export function runCpu(source: string, options: CpuOptions = {}): CpuRun {
  const parsed = parseAsm(source);
  const initial = emptyState(options.memory);
  if (parsed.error) {
    return {
      ok: false,
      error: parsed.error,
      state: initial,
      trace: [cloneState(initial)],
      instructions: parsed.instructions,
      log: []
    };
  }
  if (parsed.instructions.length === 0) {
    return { ok: false, error: 'nenhuma instrução: escreva o programa antes de executar', state: initial, trace: [cloneState(initial)], instructions: [], log: [] };
  }

  const maxSteps = options.maxSteps ?? 200;
  const state = cloneState(initial);
  const trace: CpuState[] = [cloneState(state)];
  const log: string[] = [];

  while (!state.halted && state.steps < maxSteps) {
    const instruction = parsed.instructions[state.pc];
    if (!instruction) {
      state.halted = true;
      break;
    }
    const before = `PC=${String(state.pc).padStart(2, '0')} ${instruction.source}`;
    exec(state, instruction, parsed.instructions);
    log.push(`${before} → PC=${String(state.pc).padStart(2, '0')} R0=${state.regs[0]} Z=${state.zero ? 1 : 0}`);
    trace.push(cloneState(state));
  }

  const stoppedOnBudget = !state.halted && state.steps >= maxSteps;
  return {
    ok: !stoppedOnBudget,
    error: stoppedOnBudget ? `o programa não atingiu HALT em ${maxSteps} passos (loop sem saída?)` : null,
    state,
    trace,
    instructions: parsed.instructions,
    log
  };
}

/* ------------------------------------------------------------------ *
 * Verificação de `tests`: R0 = 5 · M[3] = 0x12 · Z = 1 · PC = 4 · halted
 * ------------------------------------------------------------------ */

export type CpuExpectation =
  | { kind: 'reg'; index: number; value: number }
  | { kind: 'mem'; index: number; value: number }
  | { kind: 'zero'; value: number }
  | { kind: 'negative'; value: number }
  | { kind: 'pc'; value: number }
  | { kind: 'halted' };

export function parseCpuExpectation(expected: string): CpuExpectation | null {
  const raw = expected.trim().replace(/\.$/, '');
  const lower = raw.toLowerCase();

  const reg = /^r([0-3])\s*=\s*((?:0x[0-9a-f]+)|(?:0b[01]+)|\d+)$/i.exec(raw);
  if (reg) return { kind: 'reg', index: Number(reg[1]), value: parseOperand(reg[2])?.value ?? NaN };

  const mem = /^(?:m|mem|memory)\[(\d{1,2})\]\s*=\s*((?:0x[0-9a-f]+)|(?:0b[01]+)|\d+)$/i.exec(raw);
  if (mem) {
    const index = Number(mem[1]);
    if (index >= MEMORY_SIZE) return null;
    return { kind: 'mem', index, value: parseOperand(mem[2])?.value ?? NaN };
  }

  const zero = /^(?:z|zero|flag\s*z)\s*=\s*([01])$/i.exec(raw);
  if (zero) return { kind: 'zero', value: Number(zero[1]) };

  const negative = /^(?:n|neg|negative|flag\s*n)\s*=\s*([01])$/i.exec(raw);
  if (negative) return { kind: 'negative', value: Number(negative[1]) };

  const pc = /^pc\s*=\s*(\d+)$/i.exec(raw);
  if (pc) return { kind: 'pc', value: Number(pc[1]) };

  if (lower === 'halted' || lower === 'halt' || lower === 'parou') return { kind: 'halted' };
  return null;
}

export function checkCpuExpectation(expectation: CpuExpectation, state: CpuState): { pass: boolean; actual: string } {
  switch (expectation.kind) {
    case 'reg': {
      const actual = state.regs[expectation.index];
      return { pass: actual === expectation.value, actual: `R${expectation.index}=${fmt(actual)}` };
    }
    case 'mem': {
      const actual = state.memory[expectation.index];
      return { pass: actual === expectation.value, actual: `M[${expectation.index}]=${fmt(actual)}` };
    }
    case 'zero':
      return { pass: (state.zero ? 1 : 0) === expectation.value, actual: `Z=${state.zero ? 1 : 0}` };
    case 'negative':
      return { pass: (state.negative ? 1 : 0) === expectation.value, actual: `N=${state.negative ? 1 : 0}` };
    case 'pc':
      return { pass: state.pc === expectation.value, actual: `PC=${state.pc}` };
    default:
      return { pass: state.halted, actual: state.halted ? 'halted' : `rodando (PC=${state.pc})` };
  }
}

/** Roda o programa e confere os `tests` do bloco (`R0 = 5`, `M[3] = 0x12`…). */
export function runCpuTests(
  source: string,
  tests: readonly RebuildTest[] = [],
  options: CpuOptions = {}
): RuntimeRun & { run: CpuRun } {
  const run = runCpu(source, options);
  const logs = run.log.slice(-80);

  if (run.error && run.instructions.length === 0) {
    return {
      ok: false,
      logs,
      error: run.error,
      tests: tests.map((test) => ({ name: test.name, status: 'error' as const, expected: test.expected, actual: '—', note: run.error ?? '' })),
      run
    };
  }

  const results: RuntimeTestResult[] = tests.map((test) => {
    const expectation = parseCpuExpectation(test.expected);
    if (!expectation) {
      return {
        name: test.name,
        status: 'manual' as const,
        expected: test.expected,
        actual: `R0=${run.state.regs[0]} R1=${run.state.regs[1]} M=${run.state.memory.slice(0, 8).join(',')}`,
        note: 'expectativa em prosa: confira registradores e memória abaixo'
      };
    }
    const { pass, actual } = checkCpuExpectation(expectation, run.state);
    return { name: test.name, status: pass ? ('pass' as const) : ('fail' as const), expected: test.expected, actual };
  });

  return {
    ok: !run.error && results.every((result) => result.status !== 'fail'),
    logs,
    error: run.error,
    tests: results,
    run
  };
}

/** Linha pronta para o painel de estado: `R0=00000101 R1=0 …`. */
export function formatRegisters(state: CpuState): string {
  return state.regs.map((value, index) => `R${index}=${value.toString(2).padStart(8, '0')}`).join(' ');
}

/** Memória em 4 linhas de 4 células: `00:0000 01:0000 …`. */
export function formatMemory(state: CpuState): string[] {
  const rows: string[] = [];
  for (let start = 0; start < MEMORY_SIZE; start += 4) {
    rows.push(
      Array.from({ length: 4 }, (_, offset) => {
        const addr = start + offset;
        return `${String(addr).padStart(2, '0')}:${state.memory[addr].toString(2).padStart(8, '0')}`;
      }).join(' ')
    );
  }
  return rows;
}

/** Programa de exemplo quando o bloco não traz `starterCode` (cpu-sim puro). */
export const CPU_EXAMPLE = `; Some 5 três vezes em R0 e guarde o total em M[12]
LOAD R0, #0
LOAD R1, #3
LOAD R2, #5
loop:
ADD R0, R2
SUB R1, #1
JZ fim
JMP loop
fim:
STORE R0, 12
HALT`;

export function describeCpu(state: CpuState): string {
  return `${formatRegisters(state)} PC=${state.pc} Z=${state.zero ? 1 : 0} N=${state.negative ? 1 : 0}`;
}

export function defaultCpuResults(tests: readonly RebuildTest[] | undefined): RuntimeTestResult[] {
  return manualResults(tests, `execute para ver o resultado (${truncate(describeCpu(emptyState()), 48)})`);
}
