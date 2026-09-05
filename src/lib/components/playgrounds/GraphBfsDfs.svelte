<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  interface V {
    id: number;
    x: number;
    y: number;
  }

  let nextId = 0;
  let verts: V[] = [];
  let edges: [number, number][] = [];
  let mode: 'start' | 'addV' | 'addE' = 'start';
  let algo: 'bfs' | 'dfs' = 'bfs';
  let startId: number | null = null;
  let selEdge: number | null = null;
  let visited: number[] = [];
  let frontier: number[] = [];
  let running = false;

  function resetGraph() {
    nextId = 0;
    verts = [
      { id: nextId++, x: 90, y: 60 },
      { id: nextId++, x: 230, y: 40 },
      { id: nextId++, x: 370, y: 60 },
      { id: nextId++, x: 160, y: 170 },
      { id: nextId++, x: 310, y: 170 }
    ];
    edges = [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 3],
      [1, 4],
      [2, 4],
      [3, 4]
    ];
    startId = 0;
    visited = [];
    frontier = [];
    running = false;
    selEdge = null;
  }

  resetGraph();

  function neighbors(id: number): number[] {
    const out: number[] = [];
    for (const [a, b] of edges) {
      if (a === id) out.push(b);
      else if (b === id) out.push(a);
    }
    return out.sort((x, y) => x - y);
  }

  function step() {
    if (startId === null) return;
    if (!running) {
      running = true;
      visited = [startId];
      frontier = neighbors(startId).filter((n) => !visited.includes(n));
      return;
    }
    if (!frontier.length) return;
    const cur = algo === 'bfs' ? frontier.shift()! : frontier.pop()!;
    if (visited.includes(cur)) {
      step();
      return;
    }
    visited = [...visited, cur];
    const fresh = neighbors(cur).filter((n) => !visited.includes(n) && !frontier.includes(n));
    frontier = algo === 'bfs' ? [...frontier, ...fresh] : [...frontier, ...fresh];
  }

  function fullReset() {
    resetGraph();
    mode = 'start';
  }

  function onCanvas(e: MouseEvent) {
    if (mode !== 'addV' || verts.length >= 8) return;
    const el = e.currentTarget as SVGSVGElement;
    const r = el.getBoundingClientRect();
    const x = Math.round(((e.clientX - r.left) / r.width) * 460);
    const y = Math.round(((e.clientY - r.top) / r.height) * 220);
    verts = [...verts, { id: nextId++, x: Math.min(430, Math.max(30, x)), y: Math.min(195, Math.max(25, y)) }];
    visited = [];
    frontier = [];
    running = false;
  }

  function onNode(id: number) {
    if (mode === 'start') {
      startId = id;
      visited = [];
      frontier = [];
      running = false;
    } else if (mode === 'addE') {
      if (selEdge === null) selEdge = id;
      else if (selEdge !== id) {
        const has = edges.some(([a, b]) => (a === selEdge && b === id) || (a === id && b === selEdge));
        edges = has
          ? edges.filter(([a, b]) => !((a === selEdge && b === id) || (a === id && b === selEdge)))
          : [...edges, [selEdge, id]];
        selEdge = null;
        visited = [];
        frontier = [];
        running = false;
      }
    }
  }

  const T =
    locale === 'pt'
      ? { start: 'Início', addV: '+vértice', addE: '±aresta', step: 'Passo', reset: 'Zerar', visited: 'visitados', struct: '' }
      : { start: 'Start', addV: '+vertex', addE: '±edge', step: 'Step', reset: 'Reset', visited: 'visited', struct: '' };
  $: structName = algo === 'bfs' ? 'fila' : 'pilha';
  $: structNameEn = algo === 'bfs' ? 'queue' : 'stack';
</script>

<div class="flex flex-wrap gap-1.5 mb-3" role="toolbar">
  <button on:click={() => (algo = 'bfs')} aria-pressed={algo === 'bfs'} class="mono rounded-lg border px-3 py-1.5 text-xs font-bold {algo === 'bfs' ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700'}">BFS</button>
  <button on:click={() => (algo = 'dfs')} aria-pressed={algo === 'dfs'} class="mono rounded-lg border px-3 py-1.5 text-xs font-bold {algo === 'dfs' ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700'}">DFS</button>
  <span class="w-px bg-stone-200 dark:bg-stone-800 mx-1"></span>
  <button on:click={() => (mode = 'start')} aria-pressed={mode === 'start'} title={T.start} class="mono rounded-lg border px-3 py-1.5 text-xs font-bold {mode === 'start' ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700'}">◎</button>
  <button on:click={() => (mode = 'addV')} aria-pressed={mode === 'addV'} title={T.addV} class="mono rounded-lg border px-3 py-1.5 text-xs font-bold {mode === 'addV' ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700'}">+○</button>
  <button on:click={() => (mode = 'addE')} aria-pressed={mode === 'addE'} title={T.addE} class="mono rounded-lg border px-3 py-1.5 text-xs font-bold {mode === 'addE' ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700'}">○–○</button>
</div>
<svg viewBox="0 0 460 220" class="w-full h-auto rounded-lg bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800" on:click={onCanvas} role="application" aria-label="grafo">
  {#each edges as [a, b]}
    {@const va = verts.find((v) => v.id === a)}
    {@const vb = verts.find((v) => v.id === b)}
    {#if va && vb}
      <line x1={va.x} y1={va.y} x2={vb.x} y2={vb.y} stroke="currentColor" stroke-width="2" opacity="0.5" />
    {/if}
  {/each}
  {#each verts as v}
    {@const isStart = v.id === startId}
    {@const isVisited = visited.includes(v.id)}
    {@const inFrontier = frontier.includes(v.id)}
    <g on:click|stopPropagation={() => onNode(v.id)} class="cursor-pointer" role="button" aria-label="vértice {v.id}" tabindex="0" on:keydown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onNode(v.id))}>
      {#if inFrontier && !isVisited}
        <circle cx={v.x} cy={v.y} r="21" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7" />
      {/if}
      <circle cx={v.x} cy={v.y} r="15" fill={isVisited || isStart ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2" opacity={isVisited || isStart ? 0.9 : 1} />
      <text x={v.x} y={v.y + 5} text-anchor="middle" font-size="13" font-family="monospace" fill="currentColor" class={isVisited || isStart ? 'fill-stone-100 dark:fill-stone-950' : ''}>{v.id}</text>
      {#if isStart}
        <text x={v.x} y={v.y - 22} text-anchor="middle" font-size="12" fill="currentColor">▼</text>
      {/if}
    </g>
  {/each}
</svg>
<div class="mono flex items-center gap-2 mt-3 text-xs">
  <button on:click={step} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.step}</button>
  <button on:click={fullReset} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.reset}</button>
  <span class="tabular-nums text-stone-500 dark:text-stone-400">{locale === 'pt' ? structName : structNameEn}: [{frontier.join(', ')}]</span>
  <span class="ml-auto tabular-nums text-stone-500 dark:text-stone-400">{T.visited}: {visited.length}/{verts.length}</span>
</div>
