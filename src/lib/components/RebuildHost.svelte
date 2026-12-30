<script lang="ts">
  /**
   * Movimento 5 — Reconstrua.
   *
   * Editor mínimo + "Executar e testar" + console + tabela de testes. Cada
   * runtime carrega sob demanda: JS/CPU/Regex/SQL rodam na hora; Python
   * (Pyodide) baixa do CDN no clique; C devolve o comando local em vez de
   * fingir que compila. Verde/vermelho só aqui e no quiz, como manda a paleta.
   */
  import { onDestroy } from 'svelte';
  import { browser } from '$app/environment';
  import { tt } from '$lib/i18n';
  import type { Locale } from '$lib/i18n';
  import type { BlockRebuild, RebuildTest } from '$lib/types';
  import { runJs } from '$lib/runtimes/jsRunner';
  import {
    CPU_EXAMPLE,
    formatMemory,
    runCpuTests,
    type CpuRun
  } from '$lib/runtimes/cpuSimRunner';
  import { runRegexTests, type RegexResult } from '$lib/runtimes/regexRunner';
  import { runCLocal, runPython, runSqlTests, type SqlResult } from '$lib/runtimes/lazyRunners';
  import { manualResults, type RuntimeRun } from '$lib/runtimes/types';
  import {
    rebuildProgress,
    markRebuildDone,
    isRebuildDone,
    loadRebuildDraft,
    saveRebuildDraft
  } from '$lib/rebuildProgress';
  import { todayLocal } from '$lib/gamification';

  export let rebuild: BlockRebuild;
  export let blockId: string = '';
  export let locale: Locale = 'pt';

  const DEFAULTS: Record<string, string> = {
    js: 'function brinquedo(entrada) {\n  // seu código aqui\n  return entrada;\n}\n',
    'cpu-sim': CPU_EXAMPLE,
    pyodide: 'def tokenize(src):\n    return src.split()\n',
    'c-wasm': '#include <stdio.h>\n\nint main(void) {\n  printf("oi\\n");\n  return 0;\n}\n',
    sql: "CREATE TABLE pessoa (nome, idade);\nINSERT INTO pessoa VALUES ('ada', 36);\nINSERT INTO pessoa VALUES ('alan', 41);\nSELECT nome FROM pessoa WHERE idade = 41;\n",
    regex: '\\d+',
    none: ''
  };

  $: starter =
    (locale === 'en' && rebuild.starterCodeEn ? rebuild.starterCodeEn : rebuild.starterCode) ??
    DEFAULTS[rebuild.runtime] ??
    '';
  $: draftKey = `kyc-rebuild-draft:${blockId}:${locale}`;
  let lastDraftKey = '';
  let code = starter;
  let failedRuns = 0;
  $: doneBefore = isRebuildDone($rebuildProgress, blockId);
  // Trocar de bloco ou idioma carrega rascunho persistido em localStorage (ou starter).
  $: if (draftKey !== lastDraftKey) {
    lastDraftKey = draftKey;
    const saved = browser ? loadRebuildDraft(blockId, locale) : null;
    code = saved !== null ? saved : starter;
    run = null;
    cpuRun = null;
    stepIdx = 0;
    sqlResult = null;
    regexResult = null;
    showLocal = false;
    copiedLocal = false;
    failedRuns = 0;
  }

  function saveDraft(val: string) {
    if (!browser) return;
    saveRebuildDraft(blockId, locale, val === starter ? null : val);
  }

  function onEditorKeydown(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      void execute();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget as HTMLTextAreaElement;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      code = code.slice(0, start) + '  ' + code.slice(end);
      saveDraft(code);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2;
      });
    }
  }

  // "Rodar no seu PC": o mesmo código, fora do navegador, com o comando local.
  let showLocal = false;
  let copiedLocal = false;
  let copyTimer: ReturnType<typeof setTimeout> | null = null;
  let runSeq = 0;

  onDestroy(() => {
    if (copyTimer) clearTimeout(copyTimer);
  });
  const LOCAL_LABELS = {
    pt: {
      tab: 'Rodar no seu PC',
      copy: 'Copiar comando',
      copied: 'Copiado!',
      saveCode: 'Salve o código acima num arquivo e rode no terminal:',
      noneHint: 'Reconstrução no papel: exercite à mão e confira a saída esperada.'
    },
    en: {
      tab: 'Run on your PC',
      copy: 'Copy command',
      copied: 'Copied!',
      saveCode: 'Save the code above to a file and run it in the terminal:',
      noneHint: 'Rebuild on paper: work it by hand and check the expected output.'
    }
  } as const;
  $: localLabels = LOCAL_LABELS[locale];
  $: slug = (blockId || 'reconstrucao').replace(/[^a-z0-9-_]+/gi, '-');
  $: localCmd = ((): string => {
    switch (rebuild.runtime) {
      case 'pyodide':
        return `python3 ${slug}.py`;
      case 'c-wasm':
        return `gcc -Wall -o ${slug} ${slug}.c && ./${slug}`;
      case 'sql':
        return `sqlite3 :memory: < ${slug}.sql`;
      case 'regex':
        return `grep -Eo '${code.trim() || '\\d+'}' arquivo.txt`;
      case 'cpu-sim':
        return `node cpu-sim.js ${slug}.asm`;
      case 'none':
        return '';
      default:
        return `node ${slug}.js`;
    }
  })();
  $: localFile = ((): string => {
    switch (rebuild.runtime) {
      case 'pyodide':
        return `${slug}.py`;
      case 'c-wasm':
        return `${slug}.c`;
      case 'sql':
        return `${slug}.sql`;
      case 'regex':
        return 'arquivo.txt';
      case 'cpu-sim':
        return `${slug}.asm`;
      default:
        return `${slug}.js`;
    }
  })();

  async function copyLocalCmd() {
    try {
      await navigator.clipboard.writeText(localCmd);
      copiedLocal = true;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copiedLocal = false;
      }, 2000);
    } catch {
      copiedLocal = false;
    }
  }

  let running = false;
  let run: RuntimeRun | null = null;
  let cpuRun: CpuRun | null = null;
  let stepIdx = 0;
  let sqlResult: SqlResult | null = null;
  let regexResult: RegexResult | null = null;

  $: tests = (locale === 'en' && rebuild.testsEn ? rebuild.testsEn : rebuild.tests) ?? [];
  $: cpuState = cpuRun ? cpuRun.trace[Math.max(0, Math.min(stepIdx, cpuRun.trace.length - 1))] : null;
  $: isCpu = rebuild.runtime === 'cpu-sim';
  $: rows = (code.match(/\n/g)?.length ?? 0) > 14 ? 18 : 10;

  const RUNTIME_LABEL: Record<string, 'v3_rebuild_runtime_js' | 'v3_rebuild_runtime_cpu' | 'v3_rebuild_runtime_py' | 'v3_rebuild_runtime_c' | 'v3_rebuild_runtime_sql' | 'v3_rebuild_runtime_regex' | 'v3_rebuild_runtime_none'> = {
    js: 'v3_rebuild_runtime_js',
    'cpu-sim': 'v3_rebuild_runtime_cpu',
    pyodide: 'v3_rebuild_runtime_py',
    'c-wasm': 'v3_rebuild_runtime_c',
    sql: 'v3_rebuild_runtime_sql',
    regex: 'v3_rebuild_runtime_regex',
    none: 'v3_rebuild_runtime_none'
  };

  $: labels = {
    kicker: tt(locale, 'v3_rebuild_kicker'),
    editor: tt(locale, 'v3_rebuild_editor'),
    run: tt(locale, 'v3_rebuild_run'),
    running: tt(locale, 'v3_rebuild_running'),
    reset: tt(locale, 'v3_rebuild_reset'),
    console: tt(locale, 'v3_rebuild_console'),
    noOutput: tt(locale, 'v3_rebuild_no_output'),
    tests: tt(locale, 'v3_rebuild_tests'),
    noTests: tt(locale, 'v3_rebuild_no_tests'),
    pendingRun:
      locale === 'pt'
        ? `Clique em ▶ Executar e testar para rodar os ${tests.length} testes automáticos.`
        : `Click ▶ Run & test to execute the ${tests.length} automated checks.`,
    pass: tt(locale, 'v3_rebuild_pass'),
    fail: tt(locale, 'v3_rebuild_fail'),
    manual: tt(locale, 'v3_rebuild_manual'),
    error: tt(locale, 'v3_rebuild_error'),
    solution: tt(locale, 'v3_rebuild_solution'),
    expected: tt(locale, 'v3_rebuild_expected'),
    got: tt(locale, 'v3_rebuild_got'),
    regs: tt(locale, 'v3_cpu_regs'),
    mem: tt(locale, 'v3_cpu_mem'),
    flags: tt(locale, 'v3_cpu_flags'),
    pc: tt(locale, 'v3_cpu_pc'),
    steps: tt(locale, 'v3_cpu_steps'),
    prev: tt(locale, 'v3_cpu_prev'),
    next: tt(locale, 'v3_cpu_next'),
    halted: tt(locale, 'v3_cpu_halted'),
    cpuRunning: tt(locale, 'v3_cpu_running'),
    first: tt(locale, 'v3_cpu_first'),
    runtime: tt(locale, RUNTIME_LABEL[rebuild.runtime] ?? 'v3_rebuild_runtime_none')
  };

  function reset() {
    code = starter;
    saveDraft(starter);
    run = null;
    cpuRun = null;
    stepIdx = 0;
    sqlResult = null;
    regexResult = null;
  }

  async function execute() {
    if (running) return;
    const targetBlockId = blockId;
    const targetDraftKey = draftKey;
    const seq = ++runSeq;
    running = true;
    cpuRun = null;
    sqlResult = null;
    regexResult = null;
    let nextRun: RuntimeRun | null = null;
    let nextCpuRun: CpuRun | null = null;
    let nextSqlResult: SqlResult | null = null;
    let nextRegexResult: RegexResult | null = null;
    try {
      switch (rebuild.runtime) {
        case 'cpu-sim': {
          const result = runCpuTests(code, tests);
          nextRun = result;
          nextCpuRun = result.run;
          break;
        }
        case 'regex': {
          const result = runRegexTests(code, tests);
          nextRun = result;
          nextRegexResult = result.result;
          break;
        }
        case 'sql': {
          const result = runSqlTests(code, tests);
          nextRun = result;
          nextSqlResult = result.result;
          break;
        }
        case 'pyodide': {
          nextRun = await runPython(code, tests, locale);
          break;
        }
        case 'c-wasm': {
          nextRun = runCLocal(code, tests, locale);
          break;
        }
        case 'none': {
          nextRun = {
            ok: false,
            logs: [],
            error: null,
            tests: manualResults(tests, locale === 'pt' ? 'confira no papel' : 'check it on paper')
          };
          break;
        }
        default: {
          nextRun = runJs(code, { tests });
        }
      }
      if (seq !== runSeq || draftKey !== targetDraftKey) return;
      run = nextRun;
      cpuRun = nextCpuRun;
      if (nextCpuRun) stepIdx = nextCpuRun.trace.length - 1;
      sqlResult = nextSqlResult;
      regexResult = nextRegexResult;
      const evaluated = nextRun?.tests ?? [];
      if (evaluated.length > 0 && evaluated.every((t) => t.status === 'pass')) {
        markRebuildDone(targetBlockId, todayLocal());
        failedRuns = 0;
      } else if (evaluated.length > 0 || nextRun?.error) {
        failedRuns += 1;
      }
    } finally {
      if (seq === runSeq) running = false;
    }
  }

  /** Antes da 1ª execução: contador e nomes pendentes vêm de `tests` (não de `run`). */
  $: pendingTests = !run && tests.length > 0 ? tests : [];
  $: testPassed = rowsForTests.filter((r) => r.status === 'pass').length;
  $: testTotal = run ? rowsForTests.length : tests.length;

  $: debugHint = ((): string => {
    if (locale === 'pt') {
      switch (rebuild.runtime) {
        case 'pyodide':
          return 'Use print(...) dentro da função para inspecionar os valores intermediários, compare sua saída com o gabarito abaixo e comece fazendo passar o 1º teste antes dos casos de borda.';
        case 'sql':
          return 'Teste um SELECT intermediário por vez (primeiro o FROM/JOIN, depois o WHERE, depois o GROUP BY/ORDER BY) para conferir as linhas antes da consulta final.';
        case 'regex':
          return 'Monte o padrão um passo por vez: confirme primeiro um literal ou classe simples, observe onde os casamentos começam (@índice) e só então adicione quantificadores e âncoras.';
        case 'cpu-sim':
          return 'Use os botões ‹ e › no rastreador da CPU para avançar instrução por instrução, conferindo R0–R3, PC e as flags Z/N em cada ciclo.';
        default:
          return 'Use console.log(...) dentro da função para inspecionar os valores intermediários, compare sua saída com o gabarito abaixo e comece fazendo passar o 1º teste antes dos casos de borda.';
      }
    }
    switch (rebuild.runtime) {
      case 'pyodide':
        return 'Add print(...) inside your function to inspect intermediate values, compare against the check summary below, and get test #1 passing before handling edge cases.';
      case 'sql':
        return 'Test one intermediate SELECT at a time (FROM/JOIN first, then WHERE, then GROUP BY/ORDER BY) to verify rows before the final query.';
      case 'regex':
        return 'Build the pattern one step at a time: match a simple literal or character class first, check the match offsets (@index), then add quantifiers and anchors.';
      case 'cpu-sim':
        return 'Use the ‹ and › controls in the CPU trace to step one instruction at a time, checking R0–R3, PC and the Z/N flags at each cycle.';
      default:
        return 'Add console.log(...) inside your function to inspect intermediate values, compare against the check summary below, and get test #1 passing before handling edge cases.';
    }
  })();

  /** Rótulos e cores prontos por linha: o template não chama função que lê estado. */
  $: rowsForTests = (run?.tests ?? []).map((test) => ({
    ...test,
    label:
      test.status === 'pass'
        ? labels.pass
        : test.status === 'manual'
          ? labels.manual
          : test.status === 'error'
            ? labels.error
            : labels.fail,
    box:
      test.status === 'pass'
        ? 'border-emerald-600/50 bg-emerald-50/70 dark:border-emerald-400/40 dark:bg-emerald-950/30'
        : test.status === 'manual'
          ? 'border-amber-500/50 bg-amber-50/60 dark:border-amber-400/30 dark:bg-amber-950/20'
          : 'border-red-600/50 bg-red-50/70 dark:border-red-400/40 dark:bg-red-950/30',
    badge:
      test.status === 'pass'
        ? 'text-emerald-700 dark:text-emerald-300'
        : test.status === 'manual'
          ? 'text-amber-700 dark:text-amber-200'
          : 'text-red-700 dark:text-red-300'
  }));
</script>

<section
  id="rebuild"
  class="min-w-0 max-w-full overflow-x-hidden scroll-mt-28 rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-4 sm:p-6"
  aria-labelledby="rebuild-title-{blockId}"
>
  <div class="flex items-start justify-between gap-3 flex-wrap">
    <div class="min-w-0">
      <p class="mono text-[0.625rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{labels.kicker}</p>
      <h2 id="rebuild-title-{blockId}" class="serif text-xl font-bold mt-0.5">{rebuild.title[locale]}</h2>
    </div>
    <div class="flex shrink-0 items-center gap-1.5">
      {#if doneBefore}
        <span class="mono rounded-full bg-emerald-600/15 px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
          ✓ {locale === 'pt' ? 'Resolvido' : 'Solved'}
        </span>
      {/if}
      <span class="mono rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-2.5 py-1 text-[0.625rem] uppercase tracking-[0.12em] text-stone-600 dark:text-stone-400">
        {labels.runtime}
      </span>
    </div>
  </div>

  <p class="mt-2 text-[0.875rem] leading-relaxed text-stone-700 dark:text-stone-300">{rebuild.prompt[locale]}</p>

  {#if rebuild.runtime === 'js'}
    <details class="mt-3 rounded-xl border border-stone-200/90 bg-white/50 dark:border-stone-800 dark:bg-white/[0.02]">
      <summary class="flex cursor-pointer list-none items-center gap-2 px-3 py-2 text-[0.75rem] font-semibold text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100">
        <span>{locale === 'pt' ? 'Mini-cola de sintaxe JS (para quem vem de C/Python)' : 'Quick JS syntax cheat sheet (if coming from C/Python)'}</span>
        <span class="mono ml-auto text-[0.625rem] opacity-60">▸</span>
      </summary>
      <pre class="mono overflow-x-auto border-t border-stone-200/80 px-3 py-2 text-[0.71875rem] leading-relaxed text-stone-700 dark:border-stone-800 dark:text-stone-300">const x = 10; let soma = 0;          // variáveis
for (const item of lista) &#123; ... &#125;    // laço em array
lista.push(v); lista.length;         // adicionar e tamanho
Math.floor(a / b); Math.round(v);    // divisão inteira e arredondamento
&#123; chave: valor &#125; / new Map()         // objeto e mapa</pre>
    </details>
  {:else if rebuild.runtime === 'pyodide'}
    <p class="mt-2.5 rounded-xl border border-stone-200/90 bg-white/50 px-3 py-2 text-[0.75rem] leading-snug text-stone-600 dark:border-stone-800 dark:bg-white/[0.02] dark:text-stone-400">
      {locale === 'pt'
        ? 'Python real no navegador via Pyodide (baixa ~12 MB só no primeiro clique). Sem rede ou no celular lento, clique em “Rodar no seu PC” abaixo.'
        : 'Real Python in the browser via Pyodide (~12 MB download on first click only). Offline or on slow mobile, use “Run on your PC” below.'}
    </p>
  {:else if rebuild.runtime === 'sql'}
    <details class="mt-3 rounded-xl border border-stone-200/90 bg-white/50 dark:border-stone-800 dark:bg-white/[0.02]">
      <summary class="flex cursor-pointer list-none items-center gap-2 px-3 py-2 text-[0.75rem] font-semibold text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100">
        <span>{locale === 'pt' ? 'Motor SQL offline (cláusulas suportadas)' : 'Offline SQL engine (supported clauses)'}</span>
        <span class="mono ml-auto text-[0.625rem] opacity-60">▸</span>
      </summary>
      <pre class="mono overflow-x-auto border-t border-stone-200/80 px-3 py-2 text-[0.71875rem] leading-relaxed text-stone-700 dark:border-stone-800 dark:text-stone-300">CREATE TABLE / CREATE INDEX / INSERT / UPDATE / DELETE
BEGIN / COMMIT / ROLLBACK
SELECT [DISTINCT] col, COUNT(*), SUM(), AVG(), MIN(), MAX()
FROM t INNER|LEFT JOIN t2 ON ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT n
EXPLAIN QUERY PLAN SELECT ...</pre>
    </details>
  {/if}

  <label for="rebuild-code-{blockId}" class="mono mt-4 flex items-baseline justify-between gap-2 text-[0.625rem] uppercase tracking-[0.18em] text-stone-600 dark:text-stone-400">
    <span>{labels.editor}</span>
    <span class="hidden sm:inline opacity-75">Tab · Ctrl/Cmd+Enter</span>
  </label>
  <textarea
    id="rebuild-code-{blockId}"
    bind:value={code}
    on:input={() => saveDraft(code)}
    on:keydown={onEditorKeydown}
    rows={rows}
    spellcheck="false"
    autocomplete="off"
    autocapitalize="off"
    class="mono mt-1 w-full resize-y rounded-2xl border border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-stone-950/60 px-3 py-2.5 text-[0.8125rem] leading-relaxed tabular-nums focus:outline-none focus:ring-2 focus:ring-stone-500/60"
  ></textarea>

  <div class="mt-3 flex flex-wrap items-center gap-2">
    <button
      type="button"
      on:click={execute}
      disabled={running}
      class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-sm px-4 py-2.5 hover:opacity-90 disabled:opacity-60 transition-opacity"
    >
      {running ? labels.running : `▶ ${labels.run}`}
    </button>
    <button
      type="button"
      on:click={reset}
      class="rounded-xl ring-1 ring-stone-300 dark:ring-stone-700 font-semibold text-sm px-4 py-2.5 hover:ring-stone-500 transition-colors"
    >
      {labels.reset}
    </button>
    <button
      type="button"
      on:click={() => (showLocal = !showLocal)}
      aria-expanded={showLocal}
      aria-pressed={showLocal}
      class="rounded-xl ring-1 ring-stone-300 dark:ring-stone-700 font-semibold text-sm px-4 py-2.5 hover:ring-stone-500 transition-colors"
    >
      <span aria-hidden="true">⌘</span> {localLabels.tab}
    </button>
  </div>

  {#if showLocal}
    <div class="mt-3 rounded-2xl border border-stone-200 dark:border-stone-800 px-3.5 py-3">
      {#if rebuild.runtime === 'none'}
        <p class="text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">{localLabels.noneHint}</p>
      {:else}
        <p class="text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
          {localLabels.saveCode} <span class="mono font-semibold text-stone-800 dark:text-stone-200">{localFile}</span>
        </p>
        <div class="mt-2 flex flex-wrap items-center gap-2">
          <pre class="mono min-w-0 flex-1 overflow-x-auto rounded-xl bg-stone-950 text-stone-100 px-3 py-2 text-[0.78125rem] leading-relaxed whitespace-pre">{localCmd}</pre>
          <button
            type="button"
            on:click={copyLocalCmd}
            class="shrink-0 rounded-xl ring-1 ring-stone-300 dark:ring-stone-700 font-semibold text-[0.8125rem] px-3 py-2 hover:ring-stone-500 transition-colors"
          >
            {copiedLocal ? localLabels.copied : localLabels.copy}
          </button>
        </div>
      {/if}
    </div>
  {/if}

  {#if run?.error}
    <p class="mt-3 rounded-xl border border-amber-500/50 bg-amber-50/60 dark:border-amber-400/30 dark:bg-amber-950/20 px-3 py-2 text-[0.8125rem] leading-relaxed text-amber-800 dark:text-amber-200">
      {run.error}
    </p>
  {/if}

  {#if isCpu && cpuState}
    <div class="mt-4 grid gap-3 sm:grid-cols-2">
      <div class="rounded-2xl border border-stone-200 dark:border-stone-800 px-3 py-2.5">
        <p class="mono text-[0.625rem] uppercase tracking-[0.16em] text-stone-600 dark:text-stone-400">{labels.regs}</p>
        <div class="mono mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 text-[0.75rem] tabular-nums">
          {#each cpuState.regs as value, index (index)}
            <p><span class="text-stone-500 dark:text-stone-400">R{index}</span> {value.toString(2).padStart(8, '0')} <span class="opacity-60">({value})</span></p>
          {/each}
        </div>
        <p class="mono mt-2 text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
          {labels.pc}={cpuState.pc} · {labels.steps}={cpuState.steps}
        </p>
        <p class="mono mt-0.5 text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
          {labels.flags}: Z={cpuState.zero ? 1 : 0} N={cpuState.negative ? 1 : 0} · {cpuState.halted ? labels.halted : labels.cpuRunning}
        </p>
        <div class="mt-2 flex items-center gap-1.5">
          <button
            type="button"
            on:click={() => (stepIdx = Math.max(0, stepIdx - 1))}
            disabled={stepIdx <= 0}
            aria-label={labels.prev}
            class="mono rounded-lg ring-1 ring-stone-300 dark:ring-stone-700 w-8 h-7 text-[0.75rem] font-bold disabled:opacity-40 hover:ring-stone-500"
          >‹</button>
          <span class="mono text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
            {stepIdx === 0 ? labels.first : `${labels.steps} ${stepIdx}/${cpuRun ? cpuRun.trace.length - 1 : 0}`}
          </span>
          <button
            type="button"
            on:click={() => (stepIdx = cpuRun ? Math.min(cpuRun.trace.length - 1, stepIdx + 1) : 0)}
            disabled={!cpuRun || stepIdx >= cpuRun.trace.length - 1}
            aria-label={labels.next}
            class="mono rounded-lg ring-1 ring-stone-300 dark:ring-stone-700 w-8 h-7 text-[0.75rem] font-bold disabled:opacity-40 hover:ring-stone-500"
          >›</button>
        </div>
      </div>
      <div class="rounded-2xl border border-stone-200 dark:border-stone-800 px-3 py-2.5">
        <p class="mono text-[0.625rem] uppercase tracking-[0.16em] text-stone-600 dark:text-stone-400">{labels.mem}</p>
        <div class="mono mt-1.5 space-y-0.5 text-[0.6875rem] tabular-nums leading-snug">
          {#each formatMemory(cpuState) as line, index (index)}
            <p>{line}</p>
          {/each}
        </div>
      </div>
    </div>
  {/if}

  {#if sqlResult && sqlResult.ok && sqlResult.headers.length}
    <div class="mt-4 overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800">
      <table class="w-full text-left text-[0.8125rem]">
        <caption class="sr-only">{labels.tests}</caption>
        <thead class="bg-stone-100/70 dark:bg-white/[0.04]">
          <tr>
            {#each sqlResult.headers as header (header)}
              <th scope="col" class="mono px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em]">{header}</th>
            {/each}
          </tr>
        </thead>
        <tbody>
          {#each sqlResult.rows as row, rowIndex (rowIndex)}
            <tr class="border-t border-stone-200 dark:border-stone-800">
              {#each row as cell, cellIndex (cellIndex)}
                <td class="mono px-3 py-1.5 tabular-nums">{cell === null ? 'NULL' : cell}</td>
              {/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}

  {#if regexResult && regexResult.matches.length}
    <div class="mono mt-4 flex flex-wrap gap-1.5 text-[0.6875rem]">
      {#each regexResult.matches.slice(0, 40) as match, index (index)}
        <span class="rounded-md bg-stone-100 dark:bg-white/[0.06] px-2 py-1 tabular-nums">{match.text} <span class="opacity-60">@{match.index}</span></span>
      {/each}
    </div>
  {/if}

  <div class="mt-4">
    <p class="mono text-[0.625rem] uppercase tracking-[0.18em] text-stone-600 dark:text-stone-400">{labels.console}</p>
    <pre class="mono mt-1 max-h-52 overflow-auto rounded-2xl bg-stone-950 text-stone-100 px-3 py-2.5 text-[0.75rem] leading-relaxed whitespace-pre-wrap break-words">{#if run?.logs.length}{run.logs.join('\n')}{:else}<span class="text-stone-400">{labels.noOutput}</span>{/if}</pre>
  </div>

  <div class="mt-4">
    <div class="flex items-baseline justify-between gap-2">
      <p class="mono text-[0.625rem] uppercase tracking-[0.18em] text-stone-600 dark:text-stone-400">{labels.tests}</p>
      <span class="mono text-[0.625rem] tabular-nums text-stone-500 dark:text-stone-400">{testPassed}/{testTotal}</span>
    </div>
    {#if rowsForTests.length === 0 && pendingTests.length > 0}
      <p class="mt-1 text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">{labels.pendingRun}</p>
      <ul class="mono mt-1.5 space-y-0.5 text-[0.6875rem] leading-snug text-stone-500 dark:text-stone-400">
        {#each pendingTests as t, index (index)}
          <li class="break-words">· {t.name}</li>
        {/each}
      </ul>
    {:else if rowsForTests.length === 0}
      <p class="mt-1 text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">{labels.noTests}</p>
    {:else}
      <ul class="mt-1.5 space-y-1.5">
        {#each rowsForTests as row, index (index)}
          <li class="rounded-xl border px-3 py-2 {row.box}">
            <div class="flex items-start justify-between gap-2">
              <p class="min-w-0 text-[0.8125rem] font-semibold leading-snug">{row.name}</p>
              <span class="mono shrink-0 text-[0.625rem] font-bold uppercase tracking-[0.12em] {row.badge}">{row.label}</span>
            </div>
            <p class="mono mt-0.5 text-[0.6875rem] leading-snug text-stone-600 dark:text-stone-400 break-words">
              {labels.expected}: {row.expected} · {labels.got}: {row.actual}
            </p>
            {#if row.note}
              <p class="mono mt-0.5 text-[0.625rem] leading-snug text-stone-500 dark:text-stone-400">{row.note}</p>
            {/if}
          </li>
        {/each}
      </ul>
    {/if}
  </div>

  {#if failedRuns >= 2 && (rebuild.solutionCheck || rebuild.solutionCheckEn)}
    <div class="mt-3 rounded-xl border border-amber-500/40 bg-amber-50/70 px-3.5 py-2.5 text-[0.78125rem] leading-relaxed text-amber-950 dark:border-amber-400/30 dark:bg-amber-950/25 dark:text-amber-200">
      <p class="mono text-[0.625rem] font-bold uppercase tracking-[0.16em]">
        {locale === 'pt' ? 'Dica de depuração' : 'Debugging hint'}
      </p>
      <p class="mt-1">{debugHint}</p>
    </div>
  {/if}

  {#if rebuild.solutionCheck || rebuild.solutionCheckEn}
    {@const checkText = locale === 'en' && rebuild.solutionCheckEn ? rebuild.solutionCheckEn : rebuild.solutionCheck}
    {#if checkText}
      <p class="mt-4 rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2 text-[0.75rem] leading-relaxed text-stone-600 dark:text-stone-400">
        <span class="mono uppercase tracking-[0.14em] text-[0.625rem]">{labels.solution}:</span> {checkText}
      </p>
    {/if}
  {/if}
</section>
