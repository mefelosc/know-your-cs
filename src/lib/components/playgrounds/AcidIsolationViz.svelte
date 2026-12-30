<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Level = 'ru' | 'rc' | 'rr' | 'serial';
  type Status = 'idle' | 'active' | 'committed' | 'aborted';
  type Tag = 'dirty' | 'nonrepeat' | 'writeskew' | 'serial' | 'mvcc';

  interface Frame {
    op: string;
    detail: string;
    note: string;
    x: number;
    y: number;
    bufX: number | null;
    bufY: number | null;
    tx1: Status;
    tx2: Status;
    readY: number | null;
    tag: Tag | null;
    active: 'tx1' | 'tx2' | null;
  }

  $: T =
    locale === 'pt'
      ? {
          title: 'ACID · isolamento entre transações',
          subtitle: 'dois saques de 90 · invariante x + y ≥ 100',
          level: 'nível de isolamento',
          ru: 'Read Uncommitted',
          rc: 'Read Committed',
          rr: 'Repeatable Read',
          serial: 'Serializable',
          ruDesc: 'vê escrita não commitada',
          rcDesc: 'cada SELECT pega o último commit',
          rrDesc: 'snapshot fixo no BEGIN (MVCC)',
          serialDesc: 'snapshot + SSI; conflito aborta',
          tx1: 'Tx1 · saca 90 de x',
          tx2: 'Tx2 · saca 90 de y',
          idle: 'ociosa',
          active: 'ativa',
          committed: 'commit',
          aborted: 'abortada',
          readY: 'y lido por Tx1',
          snapshot: 'snapshot de Tx1',
          total: 'total x + y',
          invariant: 'invariante',
          holds: 'preservado',
          broken: 'violado',
          pending: 'não commitado',
          step: 'passo',
          prev: 'Anterior',
          next: 'Próximo',
          reset: 'Reiniciar',
          anomalies: 'anomalias observadas',
          noAnomaly: 'nenhuma ainda',
          dirty: 'Dirty Read',
          nonrepeat: 'Leitura não repetível',
          writeskew: 'Write Skew',
          serialTag: 'Falha de serialização',
          mvcc: 'Snapshot MVCC',
          levelNotes: {
            ru: 'Read Uncommitted quase não existe na prática: permite dirty read e não impede nenhum dos outros fenômenos.',
            rc: 'Read Committed é o padrão do PostgreSQL: sem dirty read, mas duas leituras iguais podem devolver valores diferentes.',
            rr: 'Repeatable Read usa snapshot MVCC: leituras estáveis, sem bloquear leitor e escritor.',
            serial: 'Serializable adiciona detecção de conflitos (SSI): prefere abortar com erro de serialização a aceitar uma história impossível.'
          },
          ops: [
            'Tx1 · BEGIN + SELECT',
            'Tx2 · BEGIN + SELECT',
            'Tx2 · UPDATE y = 10',
            'Tx1 · SELECT y (2ª)',
            'Tx2 · COMMIT',
            'Tx1 · SELECT y (3ª)',
            'Tx1 · UPDATE x = 10',
            'Tx1 · COMMIT'
          ],
          details: [
            'Tx1 lê x = 100 e y = 100 · total = 200. Plano: sacar 90 de x.',
            'Tx2 lê o mesmo estado e planeja sacar 90 de y.',
            'A escrita vai para o WAL e para o buffer pool; ainda não há COMMIT.',
            'Tx1 relê y antes do COMMIT de Tx2.',
            'Tx2 publica y = 10; a partir daqui o total real é 110.',
            'Tx1 relê y depois do COMMIT de Tx2.',
            'Tx1 grava x = 10 com base na decisão tomada no primeiro SELECT.',
            'Tx1 tenta publicar x = 10.'
          ],
          notes: {
            start: 'nenhuma escrita ainda; o estado inicial é limpo.',
            both: 'as duas transações enxergam o mesmo total de 200.',
            pending: 'existe uma versão não commitada de y; quem pode vê-la?',
            dirty: 'RU permite ler y = 10 antes do COMMIT: dirty read.',
            rc: 'RC ignora a versão não commitada; Tx1 continua vendo 100.',
            snapshot: 'o snapshot do BEGIN esconde a escrita; Tx1 vê 100.',
            committed: 'COMMIT torna y = 10 durável, mas Tx1 ainda pode estar presa ao passado.',
            nonrepeat: 'a mesma consulta mudou de 100 para 10: leitura não repetível.',
            rcAgain: 'cada SELECT em RC pega o commit mais novo: 100 → 10.',
            repeatable: 'o snapshot devolve 100 de novo: leitura repetível.',
            write: 'a escrita de Tx1 ainda está pendente; o conflito é invisível para ela.',
            serializeFail: 'Serializable detecta a dependência de leitura/escrita e aborta Tx1: o invariante sobrevive.',
            skew: 'as duas escritas commitam: x + y = 20 < 100 — write skew. Nenhum lock impediu a soma de mudar.'
          },
          footer: 'write skew não corrompe uma linha: são duas escritas corretas que, juntas, quebram o invariante. Só Serializable (ou um lock explícito) o impede.',
          aria: 'Simulador de níveis de isolamento ACID. Tx1 e Tx2 leem x igual a 100 e y igual a 100 e cada uma planeja sacar 90 de uma conta diferente. Passo a passo, o painel mostra o valor commitado, a escrita não commitada, o que Tx1 lê em cada nível e as anomalias dirty read, leitura não repetível e write skew, além do snapshot MVCC e do aborto por falha de serialização.'
        }
      : {
          title: 'ACID · isolation between transactions',
          subtitle: 'two withdrawals of 90 · invariant x + y ≥ 100',
          level: 'isolation level',
          ru: 'Read Uncommitted',
          rc: 'Read Committed',
          rr: 'Repeatable Read',
          serial: 'Serializable',
          ruDesc: 'sees uncommitted writes',
          rcDesc: 'every SELECT takes the latest commit',
          rrDesc: 'fixed snapshot at BEGIN (MVCC)',
          serialDesc: 'snapshot + SSI; conflicts abort',
          tx1: 'Tx1 · withdraws 90 from x',
          tx2: 'Tx2 · withdraws 90 from y',
          idle: 'idle',
          active: 'active',
          committed: 'commit',
          aborted: 'aborted',
          readY: 'y read by Tx1',
          snapshot: 'Tx1 snapshot',
          total: 'total x + y',
          invariant: 'invariant',
          holds: 'preserved',
          broken: 'violated',
          pending: 'uncommitted',
          step: 'step',
          prev: 'Previous',
          next: 'Next',
          reset: 'Restart',
          anomalies: 'observed anomalies',
          noAnomaly: 'none yet',
          dirty: 'Dirty Read',
          nonrepeat: 'Non-repeatable read',
          writeskew: 'Write Skew',
          serialTag: 'Serialization failure',
          mvcc: 'MVCC snapshot',
          levelNotes: {
            ru: 'Read Uncommitted barely exists in practice: it allows dirty reads and prevents none of the other phenomena.',
            rc: 'Read Committed is the PostgreSQL default: no dirty reads, but two equal queries can return different values.',
            rr: 'Repeatable Read uses an MVCC snapshot: stable reads, without blocking reader and writer.',
            serial: 'Serializable adds conflict detection (SSI): it prefers aborting with a serialization error over accepting an impossible history.'
          },
          ops: [
            'Tx1 · BEGIN + SELECT',
            'Tx2 · BEGIN + SELECT',
            'Tx2 · UPDATE y = 10',
            'Tx1 · SELECT y (2nd)',
            'Tx2 · COMMIT',
            'Tx1 · SELECT y (3rd)',
            'Tx1 · UPDATE x = 10',
            'Tx1 · COMMIT'
          ],
          details: [
            'Tx1 reads x = 100 and y = 100 · total = 200. Plan: withdraw 90 from x.',
            'Tx2 reads the same state and plans to withdraw 90 from y.',
            'The write goes to the WAL and the buffer pool; there is no COMMIT yet.',
            'Tx1 reads y again before Tx2 commits.',
            'Tx2 publishes y = 10; from here the real total is 110.',
            'Tx1 reads y again after Tx2 committed.',
            'Tx1 writes x = 10 based on the decision made in its first SELECT.',
            'Tx1 tries to publish x = 10.'
          ],
          notes: {
            start: 'no writes yet; the initial state is clean.',
            both: 'both transactions see the same total of 200.',
            pending: 'an uncommitted version of y exists; who can see it?',
            dirty: 'RU lets Tx1 read y = 10 before COMMIT: dirty read.',
            rc: 'RC ignores the uncommitted version; Tx1 keeps seeing 100.',
            snapshot: 'the BEGIN snapshot hides the write; Tx1 sees 100.',
            committed: 'COMMIT makes y = 10 durable, but Tx1 may still be stuck in the past.',
            nonrepeat: 'the same query changed from 100 to 10: non-repeatable read.',
            rcAgain: 'every SELECT under RC takes the newest commit: 100 → 10.',
            repeatable: 'the snapshot returns 100 again: repeatable read.',
            write: 'the write by Tx1 is still pending; the conflict is invisible to it.',
            serializeFail: 'Serializable detects the read/write dependency and aborts Tx1: the invariant survives.',
            skew: 'both writes commit: x + y = 20 < 100 — write skew. No lock stopped the sum from changing.'
          },
          footer: 'write skew does not corrupt one row: it is two correct writes that together break the invariant. Only Serializable (or an explicit lock) prevents it.',
          aria: 'ACID isolation-level simulator. Tx1 and Tx2 read x equal to 100 and y equal to 100, and each plans to withdraw 90 from a different account. Step by step, the panel shows the committed value, the uncommitted write, what Tx1 reads at each level, and the anomalies dirty read, non-repeatable read, and write skew, besides the MVCC snapshot and the abort caused by a serialization failure.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const LEVELS: Level[] = ['ru', 'rc', 'rr', 'serial'];

  let level: Level = 'rr';
  let cursor = 0;

  function buildFrames(lv: Level): Frame[] {
    const dirty = lv === 'ru';
    const snap = lv === 'rr' || lv === 'serial';
    const ops = T.ops;
    const details = T.details;
    const notes = T.notes;

    const base = { x: 100, y: 100, bufX: null as number | null, bufY: null as number | null };
    const frames: Frame[] = [
      { ...base, op: ops[0], detail: details[0], note: notes.start, tx1: 'active', tx2: 'idle', readY: 100, tag: null, active: 'tx1' },
      { ...base, op: ops[1], detail: details[1], note: notes.both, tx1: 'active', tx2: 'active', readY: 100, tag: null, active: 'tx2' },
      { ...base, bufY: 10, op: ops[2], detail: details[2], note: notes.pending, tx1: 'active', tx2: 'active', readY: 100, tag: null, active: 'tx2' },
      {
        ...base,
        bufY: 10,
        op: ops[3],
        detail: details[3],
        note: dirty ? notes.dirty : lv === 'rc' ? notes.rc : notes.snapshot,
        tx1: 'active',
        tx2: 'active',
        readY: dirty ? 10 : 100,
        tag: dirty ? 'dirty' : snap ? 'mvcc' : null,
        active: 'tx1'
      },
      {
        x: 100,
        y: 10,
        bufX: null,
        bufY: null,
        op: ops[4],
        detail: details[4],
        note: notes.committed,
        tx1: 'active',
        tx2: 'committed',
        readY: dirty ? 10 : 100,
        tag: null,
        active: 'tx2'
      },
      {
        x: 100,
        y: 10,
        bufX: null,
        bufY: null,
        op: ops[5],
        detail: details[5],
        note: dirty || lv === 'rc' ? notes.nonrepeat : notes.repeatable,
        tx1: 'active',
        tx2: 'committed',
        readY: dirty || lv === 'rc' ? 10 : 100,
        tag: dirty || lv === 'rc' ? 'nonrepeat' : 'mvcc',
        active: 'tx1'
      },
      {
        x: 100,
        y: 10,
        bufX: 10,
        bufY: null,
        op: ops[6],
        detail: details[6],
        note: notes.write,
        tx1: 'active',
        tx2: 'committed',
        readY: dirty || lv === 'rc' ? 10 : 100,
        tag: null,
        active: 'tx1'
      },
      {
        x: lv === 'serial' ? 100 : 10,
        y: 10,
        bufX: null,
        bufY: null,
        op: ops[7],
        detail: details[7],
        note: lv === 'serial' ? notes.serializeFail : notes.skew,
        tx1: lv === 'serial' ? 'aborted' : 'committed',
        tx2: 'committed',
        readY: dirty || lv === 'rc' ? 10 : 100,
        tag: lv === 'serial' ? 'serial' : 'writeskew',
        active: 'tx1'
      }
    ];

    return frames;
  }

  function go(delta: number) {
    cursor = Math.max(0, Math.min(frames.length - 1, cursor + delta));
  }

  function choose(lv: Level) {
    level = lv;
    cursor = 0;
  }

  $: frames = buildFrames(level);
  $: at = Math.min(cursor, frames.length - 1);
  $: frame = frames[at];
  $: total = frame.x + frame.y;
  $: violated = total < 100;
  $: seen = frames
    .slice(0, at + 1)
    .map((f) => f.tag)
    .filter((tag): tag is Tag => tag !== null);
  $: observed = [...new Set(seen)];
  $: tagLabel = {
    dirty: T.dirty,
    nonrepeat: T.nonrepeat,
    writeskew: T.writeskew,
    serial: T.serialTag,
    mvcc: T.mvcc
  };
  $: statusLabel = { idle: T.idle, active: T.active, committed: T.committed, aborted: T.aborted };
  $: levelDesc = {
    ru: T.ruDesc,
    rc: T.rcDesc,
    rr: T.rrDesc,
    serial: T.serialDesc
  };
  $: levelName = { ru: T.ru, rc: T.rc, rr: T.rr, serial: T.serial };
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <div>
      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
      <p class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500 mt-0.5">{T.subtitle}</p>
    </div>
    <p class="mono text-[0.625rem] font-bold {AMBER}">{levelName[level]}</p>
  </div>

  <div role="group" aria-label={T.level} class="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
    {#each LEVELS as lv}
      <button
        type="button"
        aria-pressed={level === lv}
        on:click={() => choose(lv)}
        class="mono rounded-lg border px-2 py-1.5 text-left text-[0.625rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {level === lv ? 'border-stone-500 bg-stone-100 dark:bg-white/10 text-stone-900 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
      >
        {levelName[lv]}
        <span class="mt-0.5 block text-[0.5rem] font-normal normal-case tracking-normal text-stone-400 dark:text-stone-500">{levelDesc[lv]}</span>
      </button>
    {/each}
  </div>

  <p class="mono mt-2 text-[0.625rem] text-stone-500 dark:text-stone-400">{T.levelNotes[level]}</p>

  <div class="mt-3 grid gap-2 sm:grid-cols-2">
    <div class="rounded-lg border px-2.5 py-2 motion-safe:transition-colors {frame.active === 'tx1' ? 'border-amber-600/70 dark:border-amber-400/70' : 'border-stone-200 dark:border-stone-800'}">
      <div class="mono flex items-center justify-between gap-2 text-[0.625rem]">
        <span class="font-bold text-stone-700 dark:text-stone-200">{T.tx1}</span>
        <span class="rounded border border-stone-300 dark:border-stone-700 px-1.5 py-0.5 text-[0.5625rem] {frame.tx1 === 'aborted' ? AMBER + ' font-bold' : 'text-stone-500 dark:text-stone-400'}">{statusLabel[frame.tx1]}</span>
      </div>
      <div class="mono mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[0.625rem] text-stone-500 dark:text-stone-400">
        <span>{T.readY}: <strong class="tabular-nums text-stone-700 dark:text-stone-200">{frame.readY}</strong></span>
        {#if level === 'rr' || level === 'serial'}
          <span>{T.snapshot}: <strong class="tabular-nums {AMBER}">x 100 · y 100</strong></span>
        {/if}
      </div>
    </div>

    <div class="rounded-lg border px-2.5 py-2 motion-safe:transition-colors {frame.active === 'tx2' ? 'border-amber-600/70 dark:border-amber-400/70' : 'border-stone-200 dark:border-stone-800'}">
      <div class="mono flex items-center justify-between gap-2 text-[0.625rem]">
        <span class="font-bold text-stone-700 dark:text-stone-200">{T.tx2}</span>
        <span class="rounded border border-stone-300 dark:border-stone-700 px-1.5 py-0.5 text-[0.5625rem] text-stone-500 dark:text-stone-400">{statusLabel[frame.tx2]}</span>
      </div>
      <div class="mono mt-1 text-[0.625rem] text-stone-500 dark:text-stone-400">
        {#if frame.bufY !== null}
          <span>{T.pending}: <strong class="{AMBER} tabular-nums">y* = {frame.bufY}</strong></span>
        {:else}
          <span>y = {frame.y} · {T.committed}</span>
        {/if}
      </div>
    </div>
  </div>

  <div class="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
    <div class="mono rounded-lg border border-stone-200 dark:border-stone-800 px-2 py-1.5">
      <p class="text-[0.5rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">x</p>
      <p class="text-sm font-bold tabular-nums">{frame.x}</p>
    </div>
    <div class="mono rounded-lg border border-stone-200 dark:border-stone-800 px-2 py-1.5">
      <p class="text-[0.5rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">y</p>
      <p class="text-sm font-bold tabular-nums">{frame.y}</p>
    </div>
    <div class="mono rounded-lg border border-stone-200 dark:border-stone-800 px-2 py-1.5">
      <p class="text-[0.5rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">{T.total}</p>
      <p class="text-sm font-bold tabular-nums {violated ? AMBER : ''}">{total}</p>
    </div>
    <div class="mono rounded-lg border px-2 py-1.5 {violated ? 'border-amber-600 dark:border-amber-400' : 'border-stone-200 dark:border-stone-800'}">
      <p class="text-[0.5rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">{T.invariant}</p>
      <p class="text-[0.625rem] font-bold leading-tight {violated ? AMBER : 'text-stone-600 dark:text-stone-300'}">{violated ? T.broken : T.holds}</p>
    </div>
  </div>

  {#if frame.bufY !== null || frame.bufX !== null}
    <p class="mono mt-1.5 text-[0.5625rem] text-stone-400 dark:text-stone-500">
      {T.pending}: {frame.bufX !== null ? `x* = ${frame.bufX}` : ''}{frame.bufX !== null && frame.bufY !== null ? ' · ' : ''}{frame.bufY !== null ? `y* = ${frame.bufY}` : ''}
    </p>
  {/if}

  <div class="mt-3 flex flex-wrap items-center gap-1.5">
    <button
      type="button"
      on:click={() => go(-1)}
      disabled={at === 0}
      class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2.5 py-1 text-[0.625rem] font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
    >{T.prev}</button>
    <button
      type="button"
      on:click={() => go(1)}
      disabled={at === frames.length - 1}
      class="mono rounded-md border border-stone-400 dark:border-stone-600 px-2.5 py-1 text-[0.625rem] font-bold hover:border-stone-600 dark:hover:border-stone-400 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
    >{T.next}</button>
    <button
      type="button"
      on:click={() => (cursor = 0)}
      disabled={at === 0}
      class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2.5 py-1 text-[0.625rem] font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
    >{T.reset}</button>
    <span class="mono text-[0.625rem] tabular-nums text-stone-400 dark:text-stone-500">{T.step} {at + 1}/{frames.length}</span>
    {#each observed as tag}
      <span class="mono rounded-md border border-amber-600/70 dark:border-amber-400/70 px-1.5 py-0.5 text-[0.5625rem] font-bold {AMBER}">{tagLabel[tag]}</span>
    {/each}
    {#if observed.length === 0}
      <span class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.anomalies}: {T.noAnomaly}</span>
    {/if}
  </div>

  <div class="mt-2 rounded-lg border border-stone-200 dark:border-stone-800 px-2.5 py-2" aria-live="polite">
    <p class="mono text-[0.625rem] font-bold text-stone-700 dark:text-stone-200">
      <span class="text-stone-400 dark:text-stone-500">{at + 1}.</span> {frame.op}
    </p>
    <p class="mono mt-0.5 text-[0.625rem] text-stone-500 dark:text-stone-400">{frame.detail}</p>
    <p class="mono mt-1 text-[0.625rem] leading-relaxed {frame.tag ? AMBER + ' font-bold' : 'text-stone-600 dark:text-stone-300'}">{frame.note}</p>
  </div>

  <ol class="mt-2 space-y-0.5" aria-label={T.step}>
    {#each frames as item, i}
      <li>
        <button
          type="button"
          on:click={() => (cursor = i)}
          aria-current={i === at ? 'step' : undefined}
          class="mono flex w-full items-baseline gap-2 rounded px-1.5 py-0.5 text-left text-[0.5625rem] motion-safe:transition-colors hover:bg-stone-100 dark:hover:bg-white/5 {i === at ? 'font-bold text-stone-800 dark:text-stone-100' : i < at ? 'text-stone-500 dark:text-stone-400' : 'text-stone-300 dark:text-stone-600'} focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
        >
          <span class="tabular-nums">{i + 1}.</span>
          <span>{item.op}</span>
          {#if item.tag && i <= at}
            <span class="ml-auto {AMBER}">{tagLabel[item.tag]}</span>
          {/if}
        </button>
      </li>
    {/each}
  </ol>

  <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.footer}</p>
</div>
