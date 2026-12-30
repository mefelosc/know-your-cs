<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  interface BNode {
    id: number;
    leaf: boolean;
    keys: number[];
    children: number[];
    next: number | null;
    x: number;
    y: number;
    depth: number;
    split: boolean;
  }

  interface SplitInfo {
    upKey: number;
    right: BNode;
  }

  interface Tree {
    nodes: BNode[];
    leaves: number;
    path: number[];
    events: string[];
    lastLeaf: number | null;
    lastKey: number | null;
    maxDepth: number;
    width: number;
    height: number;
  }

  $: T =
    locale === 'pt'
      ? {
          title: 'B+ tree · ordem 4',
          subtitle: 'máx. 3 chaves por nó · folhas encadeadas',
          value: 'chave',
          insert: 'Inserir chave',
          presets: 'presets',
          seq: 'sequencial',
          alt: 'alternado',
          reset: 'Reset',
          path: 'caminho percorrido',
          split: 'recém-dividido',
          internal: 'nó interno',
          inserted: 'inserir',
          splitWord: 'split',
          newRoot: 'nova raiz',
          link: 'folhas encadeadas',
          log: 'passo a passo',
          emptyLog: 'insira uma chave para ver a descida até a folha e os splits.',
          keys: 'chaves',
          leaves: 'folhas',
          levels: 'níveis',
          duplicate: 'chave repetida — a B+ tree ignora duplicatas.',
          limit: 'limite didático de 24 chaves — use Reset.',
          aria: 'Visualizador interativo de uma B+ tree de ordem 4. Cada nó mostra até três chaves; as folhas aparecem na base, ligadas por setas sequenciais. O caminho da última inserção fica em âmbar e os nós recém-divididos recebem preenchimento âmbar.',
          note: 'Quando uma folha passa de 3 chaves ela se divide e copia a primeira chave do nó da direita para cima; a divisão sobe em cascata até a raiz. As folhas continuam ligadas em lista para varreduras de intervalo.'
        }
      : {
          title: 'B+ tree · order 4',
          subtitle: 'max 3 keys per node · linked leaves',
          value: 'key',
          insert: 'Insert key',
          presets: 'presets',
          seq: 'sequential',
          alt: 'alternating',
          reset: 'Reset',
          path: 'traversed path',
          split: 'freshly split',
          internal: 'internal node',
          inserted: 'insert',
          splitWord: 'split',
          newRoot: 'new root',
          link: 'linked leaves',
          log: 'step by step',
          emptyLog: 'insert a key to see the descent to the leaf and the splits.',
          keys: 'keys',
          leaves: 'leaves',
          levels: 'levels',
          duplicate: 'duplicate key — the B+ tree ignores duplicates.',
          limit: 'didactic limit of 24 keys — use Reset.',
          aria: 'Interactive order-4 B+ tree visualizer. Each node shows up to three keys; leaves sit at the bottom, connected by sequential arrows. The path of the last insertion is amber and freshly split nodes get an amber fill.',
          note: 'When a leaf goes past 3 keys it splits and copies the first key of the right node upward; the split cascades up to the root. Leaves stay linked as a list for range scans.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
  const MAX = 3;
  const LIMIT = 24;
  const SEQ = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  const ALT = [50, 20, 80, 10, 30, 70, 90, 25, 35, 40];

  let keys: number[] = [];
  let draft = 42;
  let notice = '';

  function buildTree(input: number[]): Tree {
    const nodes: BNode[] = [];
    const events: string[] = [];
    let counter = 0;

    function make(leaf: boolean): BNode {
      const node: BNode = {
        id: counter++,
        leaf,
        keys: [],
        children: [],
        next: null,
        x: 0,
        y: 0,
        depth: 0,
        split: false
      };
      nodes.push(node);
      return node;
    }

    let root = make(true);

    function insert(node: BNode, key: number, mark: boolean): SplitInfo | null {
      if (node.leaf) {
        const at = node.keys.findIndex((k) => key < k);
        node.keys.splice(at === -1 ? node.keys.length : at, 0, key);
        if (node.keys.length <= MAX) {
          if (mark) events.push(`${T.inserted} ${key} → [${node.keys.join(', ')}]`);
          return null;
        }
        const mid = Math.ceil(node.keys.length / 2);
        const right = make(true);
        right.keys = node.keys.splice(mid);
        right.next = node.next;
        node.next = right.id;
        if (mark) {
          node.split = true;
          right.split = true;
          events.push(`${T.splitWord} · [${node.keys.join(', ')}] | [${right.keys.join(', ')}] · ↑ ${right.keys[0]}`);
        }
        return { upKey: right.keys[0], right };
      }

      let i = 0;
      while (i < node.keys.length && key >= node.keys[i]) i += 1;
      const child = nodes[node.children[i]];
      const split = child ? insert(child, key, mark) : null;
      if (!split) return null;

      node.keys.splice(i, 0, split.upKey);
      node.children.splice(i + 1, 0, split.right.id);
      if (node.keys.length <= MAX) return null;

      const midKey = Math.floor(node.keys.length / 2);
      const upKey = node.keys[midKey];
      const right = make(false);
      right.keys = node.keys.slice(midKey + 1);
      right.children = node.children.slice(midKey + 1);
      node.keys = node.keys.slice(0, midKey);
      node.children = node.children.slice(0, midKey + 1);
      if (mark) {
        node.split = true;
        right.split = true;
        events.push(`${T.splitWord} (${T.internal}) · ↑ ${upKey}`);
      }
      return { upKey, right };
    }

    for (let i = 0; i < input.length; i += 1) {
      const split = insert(root, input[i], i === input.length - 1 && input.length > 0);
      if (split) {
        const newRoot = make(false);
        newRoot.keys = [split.upKey];
        newRoot.children = [root.id, split.right.id];
        if (i === input.length - 1) {
          newRoot.split = true;
          events.push(`${T.newRoot} · ↑ ${split.upKey}`);
        }
        root = newRoot;
      }
    }

    const leaves: BNode[] = [];
    const walkLeaves = (node: BNode) => {
      if (node.leaf) {
        leaves.push(node);
        return;
      }
      for (const cid of node.children) {
        const child = nodes[cid];
        if (child) walkLeaves(child);
      }
    };
    walkLeaves(root);

    const width = Math.max(700, leaves.length * 88);
    const slot = (width - 24) / Math.max(1, leaves.length);
    leaves.forEach((leaf, i) => {
      leaf.x = 12 + slot * (i + 0.5);
    });

    let maxDepth = 0;
    const place = (node: BNode, depth: number): number => {
      node.depth = depth;
      node.y = 34 + depth * 78;
      maxDepth = Math.max(maxDepth, depth);
      if (node.leaf) return node.x;
      let sum = 0;
      let count = 0;
      for (const cid of node.children) {
        const child = nodes[cid];
        if (!child) continue;
        sum += place(child, depth + 1);
        count += 1;
      }
      node.x = sum / Math.max(1, count);
      return node.x;
    };
    place(root, 0);

    const lastKey = input.length ? input[input.length - 1] : null;
    const path: number[] = [];
    let cur: BNode | undefined = lastKey === null ? undefined : root;
    while (cur) {
      path.push(cur.id);
      if (cur.leaf) break;
      let i = 0;
      while (i < cur.keys.length && lastKey !== null && lastKey >= cur.keys[i]) i += 1;
      cur = nodes[cur.children[i]];
    }

    return {
      nodes,
      leaves: leaves.length,
      path,
      events,
      lastLeaf: path.length ? path[path.length - 1] : null,
      lastKey,
      maxDepth,
      width,
      height: Math.max(160, 34 + maxDepth * 78 + 62)
    };
  }

  function boxWidth(node: BNode): number {
    return Math.max(44, 10 + 18 * node.keys.length);
  }

  function addKey() {
    if (typeof draft !== 'number' || !Number.isFinite(draft)) return;
    const v = Math.trunc(draft);
    if (v < 0 || v > 999) return;
    if (keys.includes(v)) {
      notice = T.duplicate;
      return;
    }
    if (keys.length >= LIMIT) {
      notice = T.limit;
      return;
    }
    notice = '';
    keys = [...keys, v];
  }

  function usePreset(list: number[]) {
    notice = '';
    keys = [...list];
  }

  function reset() {
    notice = '';
    keys = [];
    draft = 42;
  }

  $: tree = buildTree(keys);
  $: byId = new Map(tree.nodes.map((node) => [node.id, node]));
  $: pathIds = new Set(tree.path);
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <div>
      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
      <p class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500 mt-0.5">{T.subtitle}</p>
    </div>
    <p class="mono text-[0.625rem] tabular-nums text-stone-500 dark:text-stone-400">
      {T.keys} <strong class={AMBER}>{keys.length}</strong> · {T.leaves} {tree.leaves} · {T.levels} {tree.maxDepth + 1}
    </p>
  </div>

  <form class="flex flex-wrap items-end gap-2" on:submit|preventDefault={addKey}>
    <label class="block">
      <span class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.value}</span>
      <input
        type="number"
        min="0"
        max="999"
        bind:value={draft}
        aria-label={T.value}
        class="mono mt-1 block w-24 rounded-md border border-stone-300 dark:border-stone-700 bg-transparent px-2 py-1.5 text-sm tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
      />
    </label>
    <button
      type="submit"
      class="mono rounded-md border border-stone-400 dark:border-stone-600 px-3 py-1.5 text-xs font-bold hover:border-stone-600 dark:hover:border-stone-400 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
    >{T.insert}</button>
    <div class="flex flex-wrap items-center gap-1.5">
      <span class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-400 dark:text-stone-500">{T.presets}</span>
      <button
        type="button"
        on:click={() => usePreset(SEQ)}
        class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.625rem] font-bold hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
      >{T.seq}</button>
      <button
        type="button"
        on:click={() => usePreset(ALT)}
        class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.625rem] font-bold hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
      >{T.alt}</button>
      <button
        type="button"
        on:click={reset}
        disabled={keys.length === 0}
        class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.625rem] font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
      >{T.reset}</button>
    </div>
  </form>

  {#if notice}
    <p class="mono mt-2 text-[0.625rem] font-bold {AMBER}" aria-live="polite">{notice}</p>
  {/if}

  <div class="mt-3 rounded-lg border border-stone-200/70 dark:border-stone-800/70 bg-stone-50/50 dark:bg-white/[0.02] overflow-x-auto">
    <svg
      viewBox="0 0 {tree.width} {tree.height}"
      class="w-full h-auto"
      role="img"
      aria-label={T.aria}
    >
      <title>{T.title}</title>
      <defs>
        <marker id="bpt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
        </marker>
        <marker id="bpt-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
        </marker>
      </defs>

      {#each tree.nodes as node}
        {#if !node.leaf}
          {#each node.children as cid}
            {@const child = byId.get(cid)}
            {#if child}
              <line
                x1={node.x}
                y1={node.y + 15}
                x2={child.x}
                y2={child.y - 15}
                stroke="currentColor"
                stroke-width={pathIds.has(node.id) && pathIds.has(child.id) ? 1.8 : 1}
                class={pathIds.has(node.id) && pathIds.has(child.id) ? AMBER : undefined}
                opacity={pathIds.has(node.id) && pathIds.has(child.id) ? 0.9 : 0.32}
              />
            {/if}
          {/each}
        {/if}
      {/each}

      {#each tree.nodes as node}
        {@const w = boxWidth(node)}
        {@const hot = node.split}
        {@const inPath = pathIds.has(node.id)}
        <rect
          x={node.x - w / 2}
          y={node.y - 15}
          width={w}
          height="30"
          rx="5"
          fill="currentColor"
          class={hot || inPath ? AMBER : undefined}
          fill-opacity={hot ? 0.14 : 0.03}
          stroke="currentColor"
          stroke-width={hot || inPath ? 1.8 : 1.1}
          stroke-opacity={hot || inPath ? 1 : 0.55}
        />
        {#each node.keys as k, ki}
          {@const cellW = (w - 8) / Math.max(1, node.keys.length)}
          {@const cx = node.x - w / 2 + 4 + cellW * (ki + 0.5)}
          {#if ki > 0}
            <line
              x1={node.x - w / 2 + 4 + cellW * ki}
              y1={node.y - 15}
              x2={node.x - w / 2 + 4 + cellW * ki}
              y2={node.y + 15}
              stroke="currentColor"
              stroke-width="0.8"
              opacity="0.25"
            />
          {/if}
          <text
            x={cx}
            y={node.y + 3.5}
            text-anchor="middle"
            font-size="10"
            font-weight="700"
            fill="currentColor"
            class="mono {node.leaf && node.id === tree.lastLeaf && k === tree.lastKey ? AMBER : ''}"
          >{k}</text>
        {/each}
        {#if node.keys.length === 0}
          <text x={node.x} y={node.y + 4} text-anchor="middle" font-size="10" fill="currentColor" opacity="0.4" font-family="monospace">∅</text>
        {/if}
        {#if hot}
          <circle cx={node.x + w / 2 - 4} cy={node.y - 11} r="2.2" fill="currentColor" class={AMBER} />
        {/if}
      {/each}

      {#each tree.nodes.filter((n) => n.leaf && n.next !== null) as leaf}
        {@const next = byId.get(leaf.next as number)}
        {#if next}
          <path
            d={`M ${leaf.x} ${leaf.y + 15} L ${leaf.x} ${leaf.y + 30} L ${next.x} ${next.y + 30} L ${next.x} ${next.y + 18}`}
            fill="none"
            stroke="currentColor"
            stroke-width="1.3"
            class={AMBER}
            opacity="0.75"
            marker-end="url(#bpt-amber)"
          />
        {/if}
      {/each}

      <text
        x={tree.width / 2}
        y={tree.height - 10}
        text-anchor="middle"
        font-size="8"
        fill="currentColor"
        class={MUTED}
        font-family="monospace"
      >{tree.nodes.filter((n) => n.leaf).length} × {T.link} →</text>
    </svg>
  </div>

  <div class="mono mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.5625rem] text-stone-500 dark:text-stone-400">
    <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm border-2 border-current {AMBER}"></span>{T.path}</span>
    <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-amber-500/30 border border-current {AMBER}"></span>{T.split}</span>
    <span class="inline-flex items-center gap-1.5"><span class="h-0.5 w-4 bg-current {AMBER}"></span>{T.link}</span>
  </div>

  <div class="mt-3" aria-live="polite">
    <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.log}</p>
    {#if tree.events.length > 0}
      <ol class="mt-1 space-y-0.5">
        {#each tree.events as line, i}
          <li class="mono text-[0.625rem] leading-relaxed text-stone-600 dark:text-stone-300">
            <span class="text-stone-400 dark:text-stone-500 tabular-nums">{i + 1}.</span> {line}
          </li>
        {/each}
      </ol>
    {:else}
      <p class="mono mt-1 text-[0.625rem] text-stone-400 dark:text-stone-500">{T.emptyLog}</p>
    {/if}
  </div>

  <p class="mt-3 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note}</p>
</div>
