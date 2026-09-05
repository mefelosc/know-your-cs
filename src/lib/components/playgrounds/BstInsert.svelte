<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const SEQ = [8, 3, 10, 1, 6, 14, 4];

  interface N {
    v: number;
    l: number | null;
    r: number | null;
    x: number;
    y: number;
  }

  let nodes: N[] = [];
  let step = 0;
  let lastPath: number[] = [];

  function layout() {
    // posições por percurso: índice inorder -> x, profundidade -> y
    const inorder: number[] = [];
    (function walk(i: number | null) {
      if (i === null) return;
      walk(nodes[i].l);
      inorder.push(i);
      walk(nodes[i].r);
    })(nodes.length ? 0 : null);
    const depth = (i: number | null, d: number, acc: Map<number, number>) => {
      if (i === null) return;
      acc.set(i, d);
      depth(nodes[i].l, d + 1, acc);
      depth(nodes[i].r, d + 1, acc);
    };
    const dm = new Map<number, number>();
    if (nodes.length) depth(0, 0, dm);
    nodes = nodes.map((n) => ({
      ...n,
      x: 40 + inorder.indexOf(nodes.indexOf(n)) * 70,
      y: 40 + (dm.get(nodes.indexOf(n)) ?? 0) * 52
    }));
  }

  function insertVal(v: number) {
    const path: number[] = [];
    if (!nodes.length) {
      nodes = [{ v, l: null, r: null, x: 0, y: 0 }];
      lastPath = [v];
      layout();
      return;
    }
    let i = 0;
    for (;;) {
      path.push(nodes[i].v);
      const l = nodes[i].l;
      const r = nodes[i].r;
      if (v < nodes[i].v) {
        if (l === null) {
          nodes[i].l = nodes.length;
          break;
        }
        i = l;
      } else if (v > nodes[i].v) {
        if (r === null) {
          nodes[i].r = nodes.length;
          break;
        }
        i = r;
      } else break;
    }
    nodes = [...nodes, { v, l: null, r: null, x: 0, y: 0 }];
    lastPath = [...path, v];
    layout();
  }

  function stepFn() {
    if (step < SEQ.length) {
      insertVal(SEQ[step]);
      step += 1;
    }
  }

  function reset() {
    nodes = [];
    step = 0;
    lastPath = [];
  }

  const T =
    locale === 'pt'
      ? { step: 'Inserir próximo', reset: 'Zerar', path: 'caminho' }
      : { step: 'Insert next', reset: 'Reset', path: 'path' };
</script>

<svg viewBox="0 0 500 220" class="w-full h-auto rounded-lg bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800" role="img" aria-label="BST">
  {#each nodes as n, i}
    {#if n.l !== null && nodes[n.l]}
      <line x1={n.x} y1={n.y} x2={nodes[n.l].x} y2={nodes[n.l].y} stroke="currentColor" stroke-width="2" opacity="0.5" />
    {/if}
    {#if n.r !== null && nodes[n.r]}
      <line x1={n.x} y1={n.y} x2={nodes[n.r].x} y2={nodes[n.r].y} stroke="currentColor" stroke-width="2" opacity="0.5" />
    {/if}
  {/each}
  {#each nodes as n}
    {@const hot = lastPath.includes(n.v)}
    <circle cx={n.x} cy={n.y} r="17" fill={hot ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2" opacity={hot ? 0.9 : 1} />
    <text x={n.x} y={n.y + 5} text-anchor="middle" font-size="14" font-family="monospace" fill="currentColor" class={hot ? 'fill-stone-100 dark:fill-stone-950' : ''}>{n.v}</text>
  {/each}
  {#if !nodes.length}
    <text x="250" y="115" text-anchor="middle" font-size="15" fill="currentColor" opacity="0.5" font-family="monospace">∅</text>
  {/if}
</svg>
<div class="mono flex items-center gap-2 mt-3 text-xs">
  <button on:click={stepFn} disabled={step >= SEQ.length} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 disabled:opacity-30 transition-colors">{T.step}</button>
  <button on:click={reset} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.reset}</button>
  <span class="tabular-nums text-stone-500 dark:text-stone-400">[{SEQ.slice(0, step).join(', ')}]</span>
  {#if lastPath.length}
    <span class="ml-auto tabular-nums text-stone-500 dark:text-stone-400">{T.path}: {lastPath.join(' → ')}</span>
  {/if}
</div>
