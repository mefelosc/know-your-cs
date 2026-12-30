<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  interface Tok {
    kind: 'num' | 'op' | 'paren';
    text: string;
  }

  interface Shot {
    consumed: number;
    tree: string[];
  }

  function tokenize(src: string): Tok[] {
    const out: Tok[] = [];
    let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (ch === ' ' || ch === '\t') {
        i++;
        continue;
      }
      if (/[0-9]/.test(ch)) {
        let n = ch;
        i++;
        while (i < src.length && /[0-9]/.test(src[i])) {
          n += src[i];
          i++;
        }
        out.push({ kind: 'num', text: n });
      } else if ('+-*/'.includes(ch)) {
        out.push({ kind: 'op', text: ch });
        i++;
      } else if ('()'.includes(ch)) {
        out.push({ kind: 'paren', text: ch });
        i++;
      } else {
        i++;
      }
    }
    return out.slice(0, 12);
  }

  // parser recursivo ingênuo (+,- menor precedência) registrando a árvore parcial
  function parseShots(toks: Tok[], groupLabel: string): Shot[] {
    const shots: Shot[] = [];
    let pos = 0;
    const lines: string[] = [];
    function snap() {
      shots.push({ consumed: pos, tree: [...lines] });
    }
    function expr(depth: number): string {
      let left = term(depth + 1);
      while (pos < toks.length && (toks[pos].text === '+' || toks[pos].text === '-')) {
        const op = toks[pos].text;
        pos++;
        const right = term(depth + 1);
        left = `(${left} ${op} ${right})`;
        lines.push(`${'  '.repeat(depth)}${op} ← ${left}`);
        snap();
      }
      return left;
    }
    function term(depth: number): string {
      let left = factor(depth + 1);
      while (pos < toks.length && (toks[pos].text === '*' || toks[pos].text === '/')) {
        const op = toks[pos].text;
        pos++;
        const right = factor(depth + 1);
        left = `(${left} ${op} ${right})`;
        lines.push(`${'  '.repeat(depth)}${op} ← ${left}`);
        snap();
      }
      return left;
    }
    function factor(depth: number): string {
      const t = toks[pos];
      if (!t) return '?';
      if (t.kind === 'num') {
        pos++;
        lines.push(`${'  '.repeat(depth)}num(${t.text})`);
        snap();
        return t.text;
      }
      if (t.text === '(') {
        pos++;
        const inner = expr(depth + 1);
        if (toks[pos]?.text === ')') pos++;
        lines.push(`${'  '.repeat(depth)}${groupLabel} ${inner}`);
        snap();
        return inner;
      }
      pos++;
      return '?';
    }
    snap();
    expr(0);
    return shots;
  }

  let src = '3 + 4 * (2 - 1)';
  $: toks = tokenize(src);
  $: shots = parseShots(toks, locale === 'pt' ? 'grupo' : 'group');
  let step = 0;
  $: shot = shots[Math.min(step, shots.length - 1)] ?? { consumed: 0, tree: [] };

  function reset() {
    step = 0;
  }

  $: T =
    locale === 'pt'
      ? { step: 'Passo', reset: 'Zerar', tokens: 'tokens', tree: 'AST crescendo', exprLabel: 'expressão' }
      : { step: 'Step', reset: 'Reset', tokens: 'tokens', tree: 'growing AST', exprLabel: 'expression' };

  function tokClass(k: string): string {
    if (k === 'num') return 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100';
    if (k === 'op') return 'border-stone-900 dark:border-stone-100 font-bold';
    return 'border-dashed border-stone-400 dark:border-stone-600';
  }
</script>

<div class="flex gap-2 mb-3">
  <input
    value={src}
    on:input={(e) => {
      src = (e.target as HTMLInputElement).value;
      reset();
    }}
    aria-label={T.exprLabel}
    spellcheck="false"
    class="mono flex-1 min-w-0 rounded-lg border border-stone-300 dark:border-stone-700 bg-transparent px-3 py-2 text-sm"
  />
  <button on:click={reset} class="mono rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.reset}</button>
</div>
<p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1.5">{T.tokens}</p>
<div class="flex flex-wrap gap-1.5 mb-3">
  {#each toks as t, i}
    <span
      class="mono rounded-lg border px-2.5 py-1 text-sm tabular-nums transition-opacity {i < shot.consumed ? '' : 'opacity-40'} {tokClass(t.kind)}"
    >{t.text}</span>
  {/each}
  {#if !toks.length}<span class="mono text-xs text-stone-500 dark:text-stone-400">···</span>{/if}
</div>
<p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1.5">{T.tree}</p>
<pre class="mono rounded-xl bg-stone-900 text-stone-100 dark:bg-black dark:border dark:border-stone-800 px-4 py-3 text-xs leading-relaxed overflow-x-auto min-h-[96px]">{shot.tree.length ? shot.tree.join('\n') : '···'}</pre>
<div class="mono mt-3 text-xs">
  <button on:click={() => step < shots.length - 1 && (step += 1)} disabled={step >= shots.length - 1} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 disabled:opacity-30 transition-colors">{T.step}</button>
  <span class="ml-2 tabular-nums text-stone-500 dark:text-stone-400">{step}/{shots.length - 1}</span>
</div>
