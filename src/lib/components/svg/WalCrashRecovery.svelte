<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'WAL · recuperação após crash',
          normal: '1 · caminho normal',
          tx: 'Tx',
          txSub: 'BEGIN · UPDATE saldo = 150',
          sql: 'SQL',
          wal: 'WAL · append-only',
          walSub: 'log sequencial em disco',
          wal1: 'LSN 01 · BEGIN',
          wal2: 'LSN 02 · UPDATE saldo = 150',
          wal3: 'LSN 03 · COMMIT',
          fsync: 'fsync antes de confirmar o COMMIT',
          apply: 'aplica',
          buffer: 'Buffer Pool',
          bufferSub: 'páginas em RAM',
          dirty: 'suja',
          flush: 'flush',
          async: 'assíncrono',
          files: 'Data files',
          filesSub: 'páginas em disco',
          durable: 'páginas duráveis',
          crash: '2 · CRASH · energia cai',
          crashSub: 'o buffer ainda não foi flushado',
          walSafe: 'WAL em disco',
          walSafeSub: 'o log sobrevive ao crash',
          recovery: '3 · recovery ao reiniciar',
          analysis: '1 · ANALYSIS',
          analysis1: 'varre o WAL desde o último checkpoint',
          analysis2: 'monta a lista de transações ativas',
          analysis3: 'e o conjunto de páginas sujas',
          analysis4: 'não reescreve dados ainda',
          analysisFoot: 'checkpoint → fim do log',
          redo: '2 · REDO',
          redo1: 'reaplica todo o histórico do WAL',
          redo2: 'inclusive escritas de quem vai abortar',
          redo3: 'idempotente: cada página guarda seu LSN',
          redo4: 'reconstrói o buffer perdido',
          redoFoot: 'repetir a história',
          undo: '3 · UNDO',
          undo1: 'desfaz transações sem COMMIT',
          undo2: 'na ordem inversa do LSN',
          undo3: 'restaura o estado anterior',
          undo4: 'só então abre para conexões',
          undoFoot: 'rollback → estado limpo',
          rule: 'REGRA WRITE-AHEAD',
          rule1: 'grave o log no disco (fsync) antes de escrever a página; por isso o Redo consegue reconstruir o que o crash levou.',
          legend: 'âmbar = caminho crítico da durabilidade',
          aria: 'Diagrama de recuperação WAL em quatro faixas. A transação escreve no WAL um append sequencial de BEGIN, UPDATE saldo 150 e COMMIT; o WAL aplica a página no buffer pool, que fica sujo, e só depois faz flush assíncrono para os data files. Um crash no meio derruba o buffer, mas o WAL já está em disco. Ao reiniciar, a recuperação roda Analysis, que lê o último checkpoint e monta as transações ativas e as páginas sujas; depois Redo, que reaplica o histórico e reconstrói o buffer; por fim Undo, que desfaz as transações sem COMMIT. A regra write-ahead explica por que o log precisa chegar ao disco antes da página.'
        }
      : {
          title: 'WAL · crash recovery',
          normal: '1 · normal path',
          tx: 'Tx',
          txSub: 'BEGIN · UPDATE balance = 150',
          sql: 'SQL',
          wal: 'WAL · append-only',
          walSub: 'sequential log on disk',
          wal1: 'LSN 01 · BEGIN',
          wal2: 'LSN 02 · UPDATE balance = 150',
          wal3: 'LSN 03 · COMMIT',
          fsync: 'fsync before the COMMIT is acknowledged',
          apply: 'apply',
          buffer: 'Buffer Pool',
          bufferSub: 'pages in RAM',
          dirty: 'dirty',
          flush: 'flush',
          async: 'async',
          files: 'Data files',
          filesSub: 'pages on disk',
          durable: 'durable pages',
          crash: '2 · CRASH · power loss',
          crashSub: 'the buffer was not flushed yet',
          walSafe: 'WAL on disk',
          walSafeSub: 'the log survives the crash',
          recovery: '3 · recovery on restart',
          analysis: '1 · ANALYSIS',
          analysis1: 'scans the WAL from the last checkpoint',
          analysis2: 'builds the active transaction list',
          analysis3: 'and the set of dirty pages',
          analysis4: 'does not rewrite data yet',
          analysisFoot: 'checkpoint → end of log',
          redo: '2 · REDO',
          redo1: 'replays the whole WAL history',
          redo2: 'including writes from transactions that will abort',
          redo3: 'idempotent: each page stores its LSN',
          redo4: 'rebuilds the lost buffer',
          redoFoot: 'repeating history',
          undo: '3 · UNDO',
          undo1: 'rolls back transactions without COMMIT',
          undo2: 'in reverse LSN order',
          undo3: 'restores the previous state',
          undo4: 'only then accepts connections',
          undoFoot: 'rollback → clean state',
          rule: 'WRITE-AHEAD RULE',
          rule1: 'write the log to disk (fsync) before the page; that is why Redo can rebuild what the crash took.',
          legend: 'amber = critical durability path',
          aria: 'Four-band WAL recovery diagram. The transaction writes a sequential BEGIN, UPDATE balance 150 and COMMIT to the WAL; the WAL applies the page to the buffer pool, which becomes dirty, and only later flushes it asynchronously to the data files. A crash in the middle takes the buffer down, but the WAL is already on disk. On restart, recovery runs Analysis, which reads the last checkpoint and builds the active transactions and dirty pages; then Redo, which replays the history and rebuilds the buffer; finally Undo, which rolls back transactions without COMMIT. The write-ahead rule explains why the log must reach disk before the page.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 900 560"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="wal-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="wal-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="8" letter-spacing="1" fill="currentColor" opacity="0.4" font-family="monospace">{T.legend.toUpperCase()}</text>

  <text x="24" y="58" font-size="8.5" letter-spacing="1" font-weight="700" fill="currentColor" opacity="0.55" font-family="monospace">{T.normal.toUpperCase()}</text>

  <!-- transação -->
  <rect x="20" y="84" width="150" height="84" rx="8" fill="currentColor" opacity="0.03" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.5" />
  <text x="34" y="110" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.tx}</text>
  <text x="34" y="124" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.txSub}</text>
  <text x="34" y="148" font-size="7" fill="currentColor" opacity="0.4" font-family="monospace">BEGIN → UPDATE → COMMIT</text>

  <line x1="170" y1="126" x2="194" y2="126" stroke="currentColor" stroke-width="1.5" opacity="0.6" marker-end="url(#wal-arrow)" />
  <text x="182" y="118" text-anchor="middle" font-size="6.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.sql}</text>

  <!-- WAL -->
  <rect x="196" y="76" width="286" height="100" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.07" stroke="currentColor" stroke-width="1.6" />
  <text x="208" y="96" font-size="10" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.wal}</text>
  <text x="208" y="108" font-size="6.8" fill="currentColor" opacity="0.55" font-family="monospace">{T.walSub}</text>
  <text x="208" y="126" font-size="7" fill="currentColor" font-family="monospace">{T.wal1}</text>
  <text x="208" y="138" font-size="7" font-weight="700" fill="currentColor" font-family="monospace">{T.wal2}</text>
  <text x="208" y="150" font-size="7" fill="currentColor" opacity="0.55" font-family="monospace">{T.wal3}</text>
  <text x="208" y="168" font-size="6.5" fill="currentColor" class={AMBER} font-family="monospace">✓ {T.fsync}</text>
  <line x1="470" y1="86" x2="470" y2="166" stroke="currentColor" stroke-width="0.8" opacity="0.15" />

  <line x1="482" y1="126" x2="514" y2="126" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#wal-amber)" />
  <text x="498" y="118" text-anchor="middle" font-size="6.5" fill="currentColor" class={AMBER} font-family="monospace">{T.apply}</text>

  <!-- buffer pool -->
  <rect x="516" y="76" width="186" height="100" rx="8" fill="currentColor" opacity="0.03" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.5" />
  <text x="528" y="96" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.buffer}</text>
  <text x="528" y="108" font-size="6.8" fill="currentColor" opacity="0.5" font-family="monospace">{T.bufferSub}</text>
  {#each [0, 1, 2] as cell}
    {@const cx = 528 + cell * 48}
    <rect
      x={cx}
      y="118"
      width="40"
      height="32"
      rx="3"
      fill="currentColor"
      class={cell === 1 ? AMBER : undefined}
      fill-opacity={cell === 1 ? 0.2 : 0.05}
      stroke="currentColor"
      stroke-width={cell === 1 ? 1.5 : 0.8}
      stroke-opacity={cell === 1 ? 1 : 0.35}
    />
    <text x={cx + 20} y="139" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={cell === 1 ? AMBER : undefined} opacity={cell === 1 ? 1 : 0.55} font-family="monospace">P{cell + 1}</text>
  {/each}
  <text x="528" y="168" font-size="6.5" fill="currentColor" class={AMBER} font-family="monospace">P2 · {T.dirty} · LSN 02</text>

  <line x1="702" y1="126" x2="736" y2="126" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.55" marker-end="url(#wal-arrow)" />
  <text x="720" y="118" text-anchor="middle" font-size="6.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.flush}</text>
  <text x="720" y="142" text-anchor="middle" font-size="6" fill="currentColor" opacity="0.4" font-family="monospace">{T.async}</text>

  <!-- data files -->
  <rect x="738" y="76" width="144" height="100" rx="8" fill="currentColor" opacity="0.03" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.5" />
  <text x="750" y="96" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.files}</text>
  <text x="750" y="108" font-size="6.8" fill="currentColor" opacity="0.5" font-family="monospace">{T.filesSub}</text>
  <ellipse cx="810" cy="128" rx="48" ry="8" fill="currentColor" opacity="0.06" stroke="currentColor" stroke-width="1" stroke-opacity="0.45" />
  <path d="M 762 128 L 762 154 A 48 8 0 0 0 858 154 L 858 128" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.45" />
  <ellipse cx="810" cy="154" rx="48" ry="8" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.45" />
  <text x="810" y="142" text-anchor="middle" font-size="6.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.durable}</text>

  <!-- crash -->
  <line x1="20" y1="230" x2="880" y2="230" stroke="currentColor" stroke-width="0.8" stroke-dasharray="6 4" opacity="0.22" />
  <rect x="20" y="200" width="860" height="56" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.05" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.15" />
  <path d="M 64 208 L 44 236 L 58 236 L 52 254 L 78 222 L 64 222 Z" fill="currentColor" class={AMBER} />
  <text x="96" y="224" font-size="13" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.crash}</text>
  <text x="96" y="240" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.crashSub}</text>
  <text x="876" y="220" text-anchor="end" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.walSafe} ✓</text>
  <text x="876" y="234" text-anchor="end" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.walSafeSub}</text>

  <!-- recovery -->
  <text x="24" y="288" font-size="8.5" letter-spacing="1" font-weight="700" fill="currentColor" opacity="0.55" font-family="monospace">{T.recovery.toUpperCase()}</text>

  <rect x="20" y="302" width="270" height="150" rx="8" fill="currentColor" opacity="0.03" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.5" />
  <text x="34" y="326" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.analysis}</text>
  <text x="34" y="348" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.analysis1}</text>
  <text x="34" y="364" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.analysis2}</text>
  <text x="34" y="380" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.analysis3}</text>
  <text x="34" y="404" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.analysis4}</text>
  <text x="34" y="436" font-size="6.5" fill="currentColor" opacity="0.35" font-family="monospace">{T.analysisFoot}</text>

  <line x1="290" y1="376" x2="312" y2="376" stroke="currentColor" stroke-width="1.5" opacity="0.55" marker-end="url(#wal-arrow)" />

  <rect x="314" y="302" width="272" height="150" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.07" stroke="currentColor" stroke-width="1.6" />
  <text x="328" y="326" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.redo}</text>
  <text x="328" y="348" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.redo1}</text>
  <text x="328" y="364" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.redo2}</text>
  <text x="328" y="380" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.redo3}</text>
  <text x="328" y="404" font-size="7.5" fill="currentColor" class={AMBER} font-family="monospace">{T.redo4}</text>
  <text x="328" y="436" font-size="6.5" fill="currentColor" opacity="0.35" font-family="monospace">{T.redoFoot}</text>

  <line x1="586" y1="376" x2="608" y2="376" stroke="currentColor" stroke-width="1.5" opacity="0.55" marker-end="url(#wal-arrow)" />

  <rect x="610" y="302" width="270" height="150" rx="8" fill="currentColor" opacity="0.03" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.5" />
  <text x="624" y="326" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.undo}</text>
  <text x="624" y="348" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.undo1}</text>
  <text x="624" y="364" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.undo2}</text>
  <text x="624" y="380" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.undo3}</text>
  <text x="624" y="404" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.undo4}</text>
  <text x="624" y="436" font-size="6.5" fill="currentColor" opacity="0.35" font-family="monospace">{T.undoFoot}</text>

  <!-- regra -->
  <rect x="20" y="480" width="860" height="56" rx="8" fill="currentColor" opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.2" stroke-dasharray="5 3" />
  <text x="34" y="500" font-size="8" letter-spacing="1" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.rule}</text>
  <text x="34" y="516" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.rule1}</text>
  <text x="866" y="526" text-anchor="end" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.legend}</text>
</svg>
