<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Role = 'follower' | 'candidate' | 'leader' | 'down';
  type Entry = { term: number; cmd: string; committed: boolean };
  type Node = { id: string; role: Role; term: number; alive: boolean; log: Entry[] };
  type EvCode =
    | 'ready'
    | 'elected'
    | 'noquorum'
    | 'committed'
    | 'nocommit'
    | 'heartbeat'
    | 'heartbeatAll'
    | 'killed'
    | 'revived'
    | 'partition'
    | 'healed'
    | 'cmd'
    | 'noLeader'
    | 'reset';
  type Ev = { code: EvCode; node?: string; term?: number; cmd?: string; n?: number };

  $: T =
    locale === 'pt'
      ? {
          title: 'Simulador de consenso Raft',
          subtitle: '5 nós · eleição · log replicado',
          term: 'termo',
          commit: 'commit',
          tick: 'Avançar tick',
          kill: 'Derrubar líder',
          revive: 'Reviver líder',
          command: 'Enviar comando',
          partition: 'Simular partição 2 vs 3',
          partitionShort: 'partição',
          heal: 'Curar partição',
          reset: 'Reiniciar',
          log: 'log',
          noLeaderLog: 'sem líder — avance um tick para tentar eleição',
          sideA: 'Lado A',
          sideB: 'Lado B',
          minority: 'minoria · sem quórum',
          majority: 'maioria · mantém consenso',
          note: 'A minoria 2/5 não elege nem commita; a maioria 3/5 continua elegendo e confirmando entradas. Cure a partição e veja o log divergente ser truncado.',
          aria: 'Rede Raft com cinco nós. N1, N2, N3, N4 e N5 aparecem em cartões com papel, termo e tamanho do log; o líder fica em âmbar. Quando há partição, as ligações entre os lados ficam cortadas e os grupos minoria e maioria são destacados',
          roles: { follower: 'follower', candidate: 'candidate', leader: 'leader', down: 'fora' },
          evReady: 'Estado inicial: N1 é líder do termo 3; x=1 e y=2 já estão commitados.',
          evElected: '{node} eleito líder do termo {term} com {n}/5 nós no lado.',
          evNoQuorum: '{node} tenta eleição no termo {term}, mas só {n}/5 nós estão vivos.',
          evCommitted: '{node} commitou {cmd} após maioria ({n}/5) confirmar.',
          evNoCommit: '{node} tem entrada pendente, mas o lado só tem {n}/5 nós — sem commit.',
          evHeartbeat: '{node} enviou heartbeat; nada novo para replicar.',
          evHeartbeatAll: 'Nada novo no log; os líderes seguem mandando heartbeats.',
          evKilled: '{node} caiu. O termo {term} fica sem esse líder até a próxima eleição.',
          evRevived: '{node} voltou como follower no termo {term}.',
          evPartition: 'Partição ativa: N1/N2 de um lado, N3/N4/N5 do outro.',
          evHealed: 'Partição curada: {node} vence pelo maior termo; entradas divergentes foram truncadas.',
          evCmd: 'Comando {cmd} anexado ao log do líder. Avance um tick para replicar.',
          evNoLeader: 'Não há líder vivo. Avance um tick para tentar eleição.',
          evReset: 'Simulação reiniciada no estado inicial.'
        }
      : {
          title: 'Raft consensus simulator',
          subtitle: '5 nodes · election · replicated log',
          term: 'term',
          commit: 'commit',
          tick: 'Advance tick',
          kill: 'Take down leader',
          revive: 'Revive leader',
          command: 'Send command',
          partition: 'Simulate 2 vs 3 partition',
          partitionShort: 'partition',
          heal: 'Heal partition',
          reset: 'Reset',
          log: 'log',
          noLeaderLog: 'no leader — advance a tick to try an election',
          sideA: 'Side A',
          sideB: 'Side B',
          minority: 'minority · no quorum',
          majority: 'majority · keeps consensus',
          note: 'The 2/5 minority can neither elect nor commit; the 3/5 majority keeps electing and acknowledging entries. Heal the partition and watch the divergent log get truncated.',
          aria: 'Raft network with five nodes. N1, N2, N3, N4 and N5 appear as cards with role, term and log size; the leader is amber. During a partition, links between the sides are cut and the minority and majority groups are highlighted',
          roles: { follower: 'follower', candidate: 'candidate', leader: 'leader', down: 'down' },
          evReady: 'Initial state: N1 is leader for term 3; x=1 and y=2 are already committed.',
          evElected: '{node} elected leader for term {term} with {n}/5 nodes on its side.',
          evNoQuorum: '{node} tries an election in term {term}, but only {n}/5 nodes are alive.',
          evCommitted: '{node} committed {cmd} after a majority ({n}/5) acknowledged.',
          evNoCommit: '{node} has a pending entry, but its side only has {n}/5 nodes — no commit.',
          evHeartbeat: '{node} sent a heartbeat; nothing new to replicate.',
          evHeartbeatAll: 'Nothing new in the log; leaders keep sending heartbeats.',
          evKilled: '{node} went down. Term {term} loses that leader until the next election.',
          evRevived: '{node} came back as a follower in term {term}.',
          evPartition: 'Partition active: N1/N2 on one side, N3/N4/N5 on the other.',
          evHealed: 'Partition healed: {node} wins by higher term; divergent entries were truncated.',
          evCmd: 'Command {cmd} appended to the leader log. Advance a tick to replicate.',
          evNoLeader: 'There is no live leader. Advance a tick to try an election.',
          evReset: 'Simulation reset to the initial state.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const ALL = ['N1', 'N2', 'N3', 'N4', 'N5'];
  const SIDE_A = ['N1', 'N2'];
  const SIDE_B = ['N3', 'N4', 'N5'];
  const CMDS = ['x', 'y', 'z', 'w', 'v', 'u', 't', 's', 'r', 'q'];
  const POS: Record<string, { x: number; y: number }> = {
    N1: { x: 260, y: 65 },
    N2: { x: 398, y: 165 },
    N3: { x: 345, y: 327 },
    N4: { x: 175, y: 327 },
    N5: { x: 122, y: 165 }
  };
  const EDGES: [string, string][] = [
    ['N1', 'N2'],
    ['N2', 'N3'],
    ['N3', 'N4'],
    ['N4', 'N5'],
    ['N5', 'N1']
  ];

  function baseLog(): Entry[] {
    return [
      { term: 3, cmd: 'x=1', committed: true },
      { term: 3, cmd: 'y=2', committed: true }
    ];
  }

  function initialNodes(): Node[] {
    return ALL.map((id) => ({
      id,
      role: id === 'N1' ? 'leader' : 'follower',
      term: 3,
      alive: true,
      log: baseLog()
    }));
  }

  let nodes: Node[] = initialNodes();
  let partitioned = false;
  let commandSeq = 3;
  let lastKilled: string | null = null;
  let event: Ev = { code: 'ready' };

  function cloneNodes(): Node[] {
    return nodes.map((node) => ({ ...node, log: node.log.map((entry) => ({ ...entry })) }));
  }

  function elect(list: Node[], ids: string[]): Ev | null {
    const alive = list.filter((node) => ids.includes(node.id) && node.alive);
    if (!alive.length) return null;
    if (alive.some((node) => node.role === 'leader')) return null;
    const term = Math.max(...list.map((node) => node.term), 0) + 1;
    if (alive.length >= 3) {
      const winner = alive[0];
      for (const node of list) {
        if (!ids.includes(node.id) || !node.alive) continue;
        node.role = node.id === winner.id ? 'leader' : 'follower';
        node.term = term;
      }
      return { code: 'elected', node: winner.id, term, n: alive.length };
    }
    const candidate = alive[0];
    candidate.role = 'candidate';
    candidate.term = term;
    return { code: 'noquorum', node: candidate.id, term, n: alive.length };
  }

  function replicate(list: Node[], ids: string[]): Ev | null {
    const leader = list.find(
      (node) => ids.includes(node.id) && node.alive && node.role === 'leader'
    );
    if (!leader) return null;
    const alive = list.filter((node) => ids.includes(node.id) && node.alive);
    for (const node of alive) {
      if (node.id === leader.id) continue;
      node.log = leader.log.map((entry) => ({ ...entry }));
      node.term = leader.term;
      node.role = 'follower';
    }
    const pending = leader.log.some((entry) => !entry.committed);
    if (!pending) return { code: 'heartbeat', node: leader.id, n: alive.length };
    if (alive.length >= 3) {
      leader.log = leader.log.map((entry) => ({ ...entry, committed: true }));
      for (const node of alive) {
        if (node.id === leader.id) continue;
        node.log = leader.log.map((entry) => ({ ...entry }));
      }
      return {
        code: 'committed',
        node: leader.id,
        cmd: leader.log[leader.log.length - 1].cmd,
        n: alive.length
      };
    }
    return { code: 'nocommit', node: leader.id, n: alive.length };
  }

  function tick() {
    const list = cloneNodes();
    const groups = partitioned ? [SIDE_A, SIDE_B] : [ALL];
    const events: Ev[] = [];
    for (const group of groups) {
      const elected = elect(list, group);
      if (elected) events.push(elected);
      const replicated = replicate(list, group);
      if (replicated) events.push(replicated);
    }
    const rank: Record<string, number> = {
      committed: 6,
      nocommit: 5,
      elected: 4,
      noquorum: 3,
      heartbeat: 2,
      heartbeatAll: 1
    };
    events.sort((a, b) => (rank[b.code] ?? 0) - (rank[a.code] ?? 0));
    event = events[0] ?? { code: 'heartbeatAll' };
    nodes = list;
  }

  function toggleLeader() {
    const list = cloneNodes();
    const leaders = list
      .filter((node) => node.alive && node.role === 'leader')
      .sort((a, b) => b.term - a.term);
    if (leaders.length) {
      const target = leaders[0];
      target.alive = false;
      target.role = 'down';
      lastKilled = target.id;
      event = { code: 'killed', node: target.id, term: target.term };
    } else {
      const target = list.find((node) => node.id === lastKilled) ?? list.find((node) => !node.alive);
      if (target) {
        target.alive = true;
        target.role = 'follower';
        target.term = Math.max(...list.map((node) => node.term), 0);
        lastKilled = null;
        event = { code: 'revived', node: target.id, term: target.term };
      } else {
        event = { code: 'noLeader' };
      }
    }
    nodes = list;
  }

  function sendCommand() {
    const list = cloneNodes();
    const leaders = list.filter((node) => node.alive && node.role === 'leader');
    if (!leaders.length) {
      event = { code: 'noLeader' };
      nodes = list;
      return;
    }
    const seq = commandSeq++;
    const cmd = `${CMDS[seq - 1] ?? 'q'}=${seq}`;
    for (const leader of leaders) {
      leader.log.push({ term: leader.term, cmd, committed: false });
    }
    event = { code: 'cmd', cmd, n: leaders.length };
    nodes = list;
  }

  function togglePartition() {
    const list = cloneNodes();
    if (!partitioned) {
      partitioned = true;
      event = { code: 'partition' };
      nodes = list;
      return;
    }
    partitioned = false;
    const alive = list.filter((node) => node.alive);
    const leaders = alive
      .filter((node) => node.role === 'leader')
      .sort((a, b) => b.term - a.term);
    const winner = leaders[0] ?? alive.sort((a, b) => b.term - a.term)[0];
    if (winner) {
      const canonical = winner.log.map((entry) => ({ ...entry }));
      for (const node of alive) {
        node.role = node.id === winner.id ? 'leader' : 'follower';
        node.term = winner.term;
        node.log = canonical.map((entry) => ({ ...entry }));
      }
      event = { code: 'healed', node: winner.id, n: canonical.length };
    } else {
      event = { code: 'healed' };
    }
    nodes = list;
  }

  function reset() {
    nodes = initialNodes();
    partitioned = false;
    commandSeq = 3;
    lastKilled = null;
    event = { code: 'reset' };
  }

  function formatEvent(ev: Ev): string {
    const template =
      ev.code === 'ready'
        ? T.evReady
        : ev.code === 'elected'
          ? T.evElected
          : ev.code === 'noquorum'
            ? T.evNoQuorum
            : ev.code === 'committed'
              ? T.evCommitted
              : ev.code === 'nocommit'
                ? T.evNoCommit
                : ev.code === 'heartbeat'
                  ? T.evHeartbeat
                  : ev.code === 'heartbeatAll'
                    ? T.evHeartbeatAll
                    : ev.code === 'killed'
                      ? T.evKilled
                      : ev.code === 'revived'
                        ? T.evRevived
                        : ev.code === 'partition'
                          ? T.evPartition
                          : ev.code === 'healed'
                            ? T.evHealed
                            : ev.code === 'cmd'
                              ? T.evCmd
                              : ev.code === 'noLeader'
                                ? T.evNoLeader
                                : T.evReset;
    return template
      .replace('{node}', ev.node ?? '')
      .replace('{term}', String(ev.term ?? ''))
      .replace('{cmd}', ev.cmd ?? '')
      .replace('{n}', String(ev.n ?? 0));
  }

  $: leaders = nodes.filter((node) => node.alive && node.role === 'leader');
  $: hasLeader = leaders.length > 0;
  $: topTerm = Math.max(...nodes.map((node) => node.term), 0);
  $: commitCount = Math.max(
    0,
    ...nodes.map((node) => node.log.filter((entry) => entry.committed).length)
  );
  $: leaderAction = hasLeader ? T.kill : T.revive;
  $: eventText = formatEvent(event);
  $: sideAAlive = nodes.filter((node) => node.alive && SIDE_A.includes(node.id)).length;
  $: sideBAlive = nodes.filter((node) => node.alive && SIDE_B.includes(node.id)).length;
  $: nodeViews = nodes.map((node) => ({
    ...node,
    pos: POS[node.id],
    roleText: T.roles[node.role]
  }));
  $: edgeViews = EDGES.map(([a, b]) => {
    const from = POS[a];
    const to = POS[b];
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const t = 1 / Math.max(Math.abs(dx) / 52, Math.abs(dy) / 37);
    const cut = partitioned && SIDE_A.includes(a) !== SIDE_A.includes(b);
    return {
      x1: from.x + dx * t,
      y1: from.y + dy * t,
      x2: to.x - dx * t,
      y2: to.y - dy * t,
      cut
    };
  });
  $: leaderLogs = leaders.map((leader) => ({ id: leader.id, entries: leader.log }));
  $: sideAText = SIDE_A.join(', ');
  $: sideBText = SIDE_B.join(', ');
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <div>
      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
      <p class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500 mt-0.5">{T.subtitle}</p>
    </div>
    <p class="mono text-sm font-bold tabular-nums {AMBER}">{T.term} {topTerm} · {T.commit} {commitCount}</p>
  </div>

  <div class="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px] md:items-start">
    <div>
      <svg
        viewBox="0 0 520 420"
        class="w-full h-auto"
        role="img"
        aria-label={T.aria}
      >
        <title>{T.title}</title>

        {#each edgeViews as edge}
          <line
            x1={edge.x1}
            y1={edge.y1}
            x2={edge.x2}
            y2={edge.y2}
            stroke="currentColor"
            stroke-width={edge.cut ? 1.4 : 1}
            stroke-dasharray={edge.cut ? '5 4' : undefined}
            class={edge.cut ? AMBER : undefined}
            opacity={edge.cut ? 0.8 : 0.15}
          />
        {/each}

        {#if partitioned}
          <line x1="185" y1="110" x2="375" y2="250" stroke="currentColor" stroke-width="1.4" stroke-dasharray="6 4" class={AMBER} opacity="0.65" />
          <text x="278" y="176" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.partitionShort.toUpperCase()}</text>
        {/if}

        {#each nodeViews as node}
          <g opacity={node.alive ? 1 : 0.38}>
            <rect
              x={node.pos.x - 52}
              y={node.pos.y - 37}
              width="104"
              height="74"
              rx="10"
              fill="currentColor"
              fill-opacity={node.role === 'leader' ? 0.08 : 0.03}
              stroke="currentColor"
              stroke-width={node.role === 'leader' ? 1.8 : 1.1}
              stroke-opacity={node.alive ? 0.7 : 0.4}
              stroke-dasharray={node.role === 'candidate' ? '4 3' : undefined}
              class={node.role === 'leader' || node.role === 'candidate' ? AMBER : undefined}
            />
            {#if node.role === 'leader'}
              <text x={node.pos.x + 38} y={node.pos.y - 25} text-anchor="middle" font-size="8" fill="currentColor" class={AMBER} font-family="monospace">★</text>
            {/if}
            <text x={node.pos.x} y={node.pos.y - 18} text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" class={node.role === 'leader' || node.role === 'candidate' ? AMBER : undefined} font-family="monospace">{node.id}</text>
            <text x={node.pos.x} y={node.pos.y - 2} text-anchor="middle" font-size="7.5" fill="currentColor" class={node.role === 'leader' || node.role === 'candidate' ? AMBER : MUTED} font-family="monospace">{node.roleText}</text>
            <text x={node.pos.x} y={node.pos.y + 14} text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.term} {node.term}</text>
            <text x={node.pos.x} y={node.pos.y + 28} text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.log} {node.log.length}</text>
          </g>
        {/each}
      </svg>

      <div class="mt-2 space-y-1">
        {#if leaderLogs.length}
          {#each leaderLogs as leaderLog}
            <div class="mono flex flex-wrap items-center gap-1 text-[0.625rem]">
              <span class="font-bold {AMBER}">{leaderLog.id}</span>
              <span class="text-stone-500 dark:text-stone-400">{T.log}:</span>
              {#each leaderLog.entries as entry}
                <span class="rounded border px-1.5 py-0.5 tabular-nums {entry.committed ? 'border-amber-600/60 text-amber-700 dark:text-amber-300' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400'}">{entry.cmd}{entry.committed ? ' ✓' : ' …'}</span>
              {/each}
            </div>
          {/each}
        {:else}
          <p class="mono text-[0.625rem] text-stone-400 dark:text-stone-500">{T.noLeaderLog}</p>
        {/if}
      </div>
    </div>

    <div class="flex flex-col gap-2">
      <button
        type="button"
        on:click={tick}
        class="mono rounded-lg border border-amber-600/70 bg-amber-500/10 px-3 py-2 text-[0.6875rem] font-bold text-stone-800 dark:text-stone-100 hover:bg-amber-500/20 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
      >{T.tick}</button>
      <button
        type="button"
        on:click={toggleLeader}
        class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-2 text-[0.6875rem] font-bold hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
      >{leaderAction}</button>
      <button
        type="button"
        on:click={sendCommand}
        disabled={!hasLeader}
        class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-2 text-[0.6875rem] font-bold hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-40 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
      >{T.command}</button>
      <button
        type="button"
        on:click={togglePartition}
        aria-pressed={partitioned}
        class="mono rounded-lg border px-3 py-2 text-[0.6875rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {partitioned ? 'border-amber-600 bg-amber-500/10 text-amber-700 dark:text-amber-300' : 'border-stone-300 dark:border-stone-700 hover:border-stone-500'}"
      >{partitioned ? T.heal : T.partition}</button>
      <button
        type="button"
        on:click={reset}
        class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-2 text-[0.6875rem] hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
      >{T.reset}</button>
    </div>
  </div>

  {#if partitioned}
    <div class="mt-3 flex flex-wrap gap-2">
      <span class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-2.5 py-1.5 text-[0.625rem] text-stone-500 dark:text-stone-400">
        {T.sideA}: {sideAText} · {sideAAlive}/5 · {T.minority} ✗
      </span>
      <span class="mono rounded-lg border border-amber-600/70 bg-amber-500/10 px-2.5 py-1.5 text-[0.625rem] font-bold text-amber-700 dark:text-amber-300">
        {T.sideB}: {sideBText} · {sideBAlive}/5 · {T.majority} ✓
      </span>
    </div>
  {/if}

  <p class="mono mt-3 min-h-5 text-[0.625rem] leading-relaxed text-stone-500 dark:text-stone-400" aria-live="polite">{eventText}</p>
  <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note}</p>
</div>
