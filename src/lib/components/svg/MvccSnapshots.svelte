<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'mvcc · leitor e escritor no mesmo instante',
          lane: 'linha da tupla saldo · versões imutáveis',
          v1: 'v1 · saldo = 100',
          v1By: 'criada por Tx1',
          v2: 'v2 · 150',
          snapshot: 'snapshot',
          tx1: 'Tx1',
          tx1Sub: 'cria v1 = 100',
          tx2: 'Tx2 · snapshot no início (t1)',
          tx3: 'Tx3 · grava v2 = 150',
          read: 'lê v1 = 100',
          readSub: 'sem esperar Tx3',
          commit: 'commit: v1 → v2',
          caption: 'cada transação enxerga a versão válida no instante do seu snapshot',
          time: 'tempo →',
          note: 'MVCC: leitor e escritor não se bloqueiam; o custo é manter versões antigas até o vacuum limpá-las.',
          dirty: 'v2 escrita mas não commitada',
          begin: 'begin',
          end: 'commit'
        }
      : {
          title: 'mvcc · reader and writer at the same instant',
          lane: 'row saldo · immutable versions',
          v1: 'v1 · balance = 100',
          v1By: 'created by Tx1',
          v2: 'v2 · 150',
          snapshot: 'snapshot',
          tx1: 'Tx1',
          tx1Sub: 'creates v1 = 100',
          tx2: 'Tx2 · snapshot at start (t1)',
          tx3: 'Tx3 · writes v2 = 150',
          read: 'reads v1 = 100',
          readSub: 'without waiting for Tx3',
          commit: 'commit: v1 → v2',
          caption: 'each transaction sees the version valid at its snapshot instant',
          time: 'time →',
          note: 'MVCC: reader and writer do not block each other; the cost is keeping old versions until vacuum cleans them.',
          dirty: 'v2 written but not committed',
          begin: 'begin',
          end: 'commit'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const TICKS = [100, 203, 306, 409, 512, 615, 718, 820];
</script>

<svg
  viewBox="0 0 900 500"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Linha do tempo MVCC: a versão v1 do saldo 100 vale do commit de Tx1 ao commit de Tx3; Tx2 lê v1 pelo seu snapshot enquanto Tx3 grava v2 150 em paralelo e só a torna visível no commit, sem bloquear o leitor'
    : 'MVCC timeline: version v1 of balance 100 is valid from Tx1 commit to Tx3 commit; Tx2 reads v1 through its snapshot while Tx3 writes v2 150 in parallel and only makes it visible at commit, without blocking the reader'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="mvcc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="mvcc-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <text x="80" y="92" font-size="8" letter-spacing="1.2" fill="currentColor" opacity="0.45" font-family="monospace">{T.lane.toUpperCase()}</text>

  <!-- versões da tupla -->
  <rect x="140" y="104" width="620" height="46" rx="6" fill="currentColor" opacity="0.05" />
  <rect x="140" y="104" width="620" height="46" rx="6" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.45" />
  <rect x="760" y="104" width="100" height="46" rx="6" fill="currentColor" class={AMBER} opacity="0.15" />
  <rect x="760" y="104" width="100" height="46" rx="6" fill="none" stroke="currentColor" stroke-width="1.6" class={AMBER} />
  <text x="156" y="132" font-size="10.5" font-weight="700" fill="currentColor" font-family="monospace">{T.v1}</text>
  <text x="742" y="132" text-anchor="end" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.v1By}</text>
  <text x="774" y="132" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.v2}</text>
  <text x="850" y="132" text-anchor="end" font-size="11" fill="currentColor" class={AMBER} font-family="monospace">∞</text>
  <line x1="760" y1="102" x2="760" y2="152" stroke="currentColor" stroke-width="2" class={AMBER} />

  <text x="180" y="168" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.caption}</text>

  <!-- Tx1 -->
  <text x="54" y="214" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.tx1}</text>
  <text x="54" y="226" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.tx1Sub}</text>
  <rect x="90" y="232" width="50" height="26" rx="5" fill="currentColor" opacity="0.05" />
  <rect x="90" y="232" width="50" height="26" rx="5" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.6" />
  <text x="115" y="249" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">Tx1</text>

  <!-- snapshot de Tx2 -->
  <line x1="160" y1="300" x2="160" y2="154" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 3" class={AMBER} marker-end="url(#mvcc-amber)" />
  <text x="152" y="276" text-anchor="end" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.snapshot}</text>

  <!-- Tx2 -->
  <text x="168" y="288" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.tx2}</text>
  <rect x="160" y="300" width="540" height="30" rx="6" fill="currentColor" opacity="0.04" />
  <rect x="160" y="300" width="540" height="30" rx="6" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.55" />
  <text x="430" y="319" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">Tx2</text>
  <text x="168" y="319" font-size="6.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.begin}</text>
  <text x="692" y="319" text-anchor="end" font-size="6.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.end}</text>

  <!-- leitura concorrente -->
  <line x1="600" y1="300" x2="600" y2="154" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 3" class={AMBER} marker-end="url(#mvcc-amber)" />
  <text x="612" y="200" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.read}</text>
  <text x="612" y="214" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.readSub}</text>

  <!-- Tx3 -->
  <text x="480" y="356" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.tx3}</text>
  <rect x="480" y="368" width="280" height="30" rx="6" fill="currentColor" class={AMBER} opacity="0.08" />
  <rect x="480" y="368" width="280" height="30" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" class={AMBER} />
  <text x="620" y="387" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">Tx3</text>
  <text x="488" y="387" font-size="6.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.begin}</text>
  <text x="752" y="387" text-anchor="end" font-size="6.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.end}</text>

  <!-- commit de Tx3 publica v2 -->
  <line x1="760" y1="368" x2="760" y2="154" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3" class={AMBER} marker-end="url(#mvcc-amber)" />
  <text x="750" y="342" text-anchor="end" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.commit}</text>

  <!-- eixo de tempo -->
  <text x="40" y="448" font-size="8" fill="currentColor" opacity="0.4" font-family="monospace">{T.time}</text>
  <line x1="80" y1="444" x2="870" y2="444" stroke="currentColor" stroke-width="1" opacity="0.25" marker-end="url(#mvcc-arrow)" />
  {#each TICKS as tick, i}
    <line x1={tick} y1="440" x2={tick} y2="448" stroke="currentColor" stroke-width="1" opacity="0.3" />
    <text x={tick} y="462" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.4" font-family="monospace">t{i}</text>
  {/each}

  <text x="450" y="492" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note}</text>
</svg>
