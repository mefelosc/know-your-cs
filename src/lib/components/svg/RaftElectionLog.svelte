<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'consenso raft · eleição + log',
          election: '1 · TERMO E ELEIÇÃO DE LÍDER',
          electionRight: 'term 4 · maioria 3/5',
          follower: 'follower',
          candidate: 'candidate → líder',
          term: 'term',
          voteYes: '✓ vota N3',
          selfVote: '✓ self-vote',
          timeout: '✗ timeout',
          noAnswer: '✗ sem resposta',
          quorum: 'quórum 3/5 ✓',
          quorumSub: 'N1 + N2 + N3 = maioria',
          electionNote: 'timeout aleatório evita empate; quem soma maioria vira líder do termo.',
          replication: '2 · REPLICAÇÃO DE LOG · APPENDENTRIES',
          replicationRight: 'commit = maioria',
          leader: 'líder',
          append1: 'AppendEntries: term + prevLogIndex',
          append2: 'seguidor confere e confirma (matchIndex)',
          append3: 'líder avança commitIndex com maioria',
          committed: '✓ entry 5 committed',
          committedSub: 'replicada em 4/5 nós (N1, N2, N3, N4)',
          lagNote: 'N5 atrasado não bloqueia: maioria basta.',
          lagNote2: 'no próximo heartbeat o líder envia o que falta.',
          foot1: 'commit = entrada gravada na maioria durável; followers só aplicam depois.',
          foot2: 'term + index identificam cada entrada; log divergente é truncado.'
        }
      : {
          title: 'raft consensus · election + log',
          election: '1 · TERM AND LEADER ELECTION',
          electionRight: 'term 4 · majority 3/5',
          follower: 'follower',
          candidate: 'candidate → leader',
          term: 'term',
          voteYes: '✓ votes N3',
          selfVote: '✓ self-vote',
          timeout: '✗ timeout',
          noAnswer: '✗ no answer',
          quorum: 'quorum 3/5 ✓',
          quorumSub: 'N1 + N2 + N3 = majority',
          electionNote: 'randomized timeout avoids ties; whoever gets a majority becomes leader of the term.',
          replication: '2 · LOG REPLICATION · APPENDENTRIES',
          replicationRight: 'commit = majority',
          leader: 'leader',
          append1: 'AppendEntries: term + prevLogIndex',
          append2: 'follower checks and acknowledges (matchIndex)',
          append3: 'leader advances commitIndex with a majority',
          committed: '✓ entry 5 committed',
          committedSub: 'replicated on 4/5 nodes (N1, N2, N3, N4)',
          lagNote: 'N5 lagging does not block: a majority is enough.',
          lagNote2: 'the next heartbeat sends what is missing.',
          foot1: 'commit = entry stored on a durable majority; followers only apply afterwards.',
          foot2: 'term + index identify each entry; divergent logs are truncated.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const NODES = [
    { id: 'N1', x: 40, center: 100, role: T.follower, vote: T.voteYes, hot: false, voteHot: true },
    { id: 'N2', x: 210, center: 270, role: T.follower, vote: T.voteYes, hot: false, voteHot: true },
    { id: 'N3', x: 370, center: 430, role: T.candidate, vote: T.selfVote, hot: true, voteHot: true },
    { id: 'N4', x: 530, center: 590, role: T.follower, vote: T.timeout, hot: false, voteHot: false },
    { id: 'N5', x: 680, center: 740, role: T.follower, vote: T.noAnswer, hot: false, voteHot: false }
  ];

  const LOG_ROWS = [
    { id: 'N3', y: 384, leader: true, log: ['x=1', 'y=2', 'z=3', 'w=4', 'v=5'] },
    { id: 'N1', y: 414, leader: false, log: ['x=1', 'y=2', 'z=3', 'w=4', 'v=5'] },
    { id: 'N2', y: 444, leader: false, log: ['x=1', 'y=2', 'z=3', 'w=4', 'v=5'] },
    { id: 'N4', y: 474, leader: false, log: ['x=1', 'y=2', 'z=3', 'w=4', 'v=5'] },
    { id: 'N5', y: 504, leader: false, log: ['x=1', 'y=2', 'z=3'] }
  ];
</script>

<svg
  viewBox="0 0 900 620"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Raft em dois painéis. No primeiro, cinco nós votam: N1, N2 e N3 formam a maioria 3/5 em âmbar e elegem N3 como líder do termo 4; N4 e N5 não respondem. No segundo, o líder N3 envia AppendEntries para os seguidores; a entrada 5 aparece em N1, N2, N3 e N4, é confirmada por maioria 4/5 e marcada como committed em âmbar, enquanto N5 está atrasado e não bloqueia o commit'
    : 'Raft in two panels. In the first, five nodes vote: N1, N2 and N3 form the amber 3/5 majority and elect N3 as leader of term 4; N4 and N5 do not answer. In the second, leader N3 sends AppendEntries to the followers; entry 5 appears on N1, N2, N3 and N4, is acknowledged by a 4/5 majority and marked committed in amber, while N5 is lagging and does not block the commit'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="raft-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">TERM · QUORUM · COMMIT</text>

  <!-- painel 1 -->
  <rect x="16" y="48" width="868" height="262" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="72" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.election}</text>
  <text x="868" y="72" text-anchor="end" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.electionRight}</text>

  {#each NODES as node}
    <text x={node.center} y="110" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{node.hot ? '★ ' + T.leader : ''}</text>
    <rect
      x={node.x}
      y="118"
      width="120"
      height="70"
      rx="9"
      fill="currentColor"
      class={node.hot ? AMBER : undefined}
      fill-opacity={node.hot ? 0.07 : 0.03}
      stroke="currentColor"
      stroke-width={node.hot ? 1.8 : 1.2}
    />
    <text x={node.center} y="141" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{node.id}</text>
    <text x={node.center} y="158" text-anchor="middle" font-size="7.5" fill="currentColor" class={node.hot ? AMBER : MUTED} font-family="monospace">{node.role}</text>
    <text x={node.center} y="174" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.term} {node.hot ? 4 : 3}</text>
    <text x={node.center} y="208" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={node.voteHot ? AMBER : MUTED} font-family="monospace">{node.vote}</text>
  {/each}

  <line x1="40" y1="230" x2="490" y2="230" stroke="currentColor" stroke-width="1.2" class={AMBER} opacity="0.7" />
  <line x1="40" y1="225" x2="40" y2="235" stroke="currentColor" stroke-width="1.2" class={AMBER} opacity="0.7" />
  <line x1="490" y1="225" x2="490" y2="235" stroke="currentColor" stroke-width="1.2" class={AMBER} opacity="0.7" />
  <text x="265" y="250" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.quorum}</text>
  <text x="265" y="264" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.quorumSub}</text>

  <text x="32" y="292" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.electionNote}</text>

  <!-- painel 2 -->
  <rect x="16" y="326" width="868" height="264" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="350" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.replication}</text>
  <text x="868" y="350" text-anchor="end" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.replicationRight}</text>

  <!-- realce da entrada 5 -->
  <rect x="318" y="380" width="50" height="154" rx="4" fill="currentColor" class={AMBER} opacity="0.05" />

  {#each [1, 2, 3, 4, 5, 6] as index}
    <text x={151 + (index - 1) * 48} y="376" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">{index}</text>
  {/each}

  {#each LOG_ROWS as row}
    {#if row.leader}
      <rect x="30" y={row.y + 2} width="3" height="22" rx="1.5" fill="currentColor" class={AMBER} />
    {/if}
    <text x="36" y={row.y + 17} font-size="8" font-weight="700" fill="currentColor" class={row.leader ? AMBER : undefined} font-family="monospace">{row.id}{row.leader ? ' · ' + T.leader : ''}</text>

    {#each [0, 1, 2, 3, 4, 5] as slot}
      {@const entry = row.log[slot]}
      <rect
        x={130 + slot * 48}
        y={row.y}
        width="42"
        height="26"
        rx="4"
        fill="currentColor"
        class={slot === 4 && entry ? AMBER : undefined}
        fill-opacity={slot === 4 && entry ? 0.14 : 0.035}
        stroke="currentColor"
        stroke-width={slot === 4 && entry ? 1.4 : 0.8}
        stroke-dasharray={entry ? undefined : '3 2'}
        stroke-opacity={entry ? 0.45 : 0.25}
      />
      <text
        x={151 + slot * 48}
        y={row.y + 17}
        text-anchor="middle"
        font-size="7.5"
        font-weight={slot === 4 && entry ? '700' : '400'}
        fill="currentColor"
        class={slot === 4 && entry ? AMBER : undefined}
        font-family="monospace"
      >{entry ?? ''}</text>
    {/each}

    <text x="446" y={row.y + 17} text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={row.id === 'N5' ? MUTED : AMBER} font-family="monospace">{row.id === 'N5' ? '—' : '✓'}</text>
  {/each}

  <rect x="480" y="384" width="388" height="56" rx="7" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.35" />
  <text x="492" y="401" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.append1}</text>
  <text x="492" y="417" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.append2}</text>
  <text x="492" y="433" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.append3}</text>

  <rect x="480" y="452" width="388" height="48" rx="7" fill="currentColor" class={AMBER} fill-opacity="0.07" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" />
  <text x="492" y="472" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.committed}</text>
  <text x="492" y="488" font-size="7.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.committedSub}</text>

  <text x="480" y="520" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.lagNote}</text>
  <text x="480" y="536" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.lagNote2}</text>

  <text x="32" y="552" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.foot1}</text>
  <text x="32" y="568" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.foot2}</text>
</svg>
