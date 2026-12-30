<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type ThreadId = 'T1' | 'T2';
  type LockId = 'A' | 'B';

  let orderedMode = false; // false = T1(A,B) vs T2(B,A); true = T1(A,B) vs T2(A,B)
  let t1Step = 0; // 0=start, 1=got first, 2=got both (done), 3=released
  let t2Step = 0;
  let owner: Record<LockId, ThreadId | null> = { A: null, B: null };
  let waiting: Record<ThreadId, LockId | null> = { T1: null, T2: null };

  $: t1Order = ['A', 'B'] as LockId[];
  $: t2Order = (orderedMode ? ['A', 'B'] : ['B', 'A']) as LockId[];
  $: deadlocked =
    waiting.T1 !== null &&
    waiting.T2 !== null &&
    owner[waiting.T1] === 'T2' &&
    owner[waiting.T2] === 'T1';

  function stepThread(tid: ThreadId) {
    const order = tid === 'T1' ? t1Order : t2Order;
    const step = tid === 'T1' ? t1Step : t2Step;
    if (step >= 3) return;
    if (step === 2) {
      // Release both locks
      owner = {
        A: owner.A === tid ? null : owner.A,
        B: owner.B === tid ? null : owner.B
      };
      waiting = { ...waiting, [tid]: null };
      if (tid === 'T1') t1Step = 3;
      else t2Step = 3;
      return;
    }
    const want = order[step];
    if (owner[want] === null || owner[want] === tid) {
      owner = { ...owner, [want]: tid };
      waiting = { ...waiting, [tid]: null };
      if (tid === 'T1') t1Step = step + 1;
      else t2Step = step + 1;
    } else {
      waiting = { ...waiting, [tid]: want };
    }
  }

  function interleave() {
    stepThread('T1');
    stepThread('T2');
  }

  function reset() {
    t1Step = 0;
    t2Step = 0;
    owner = { A: null, B: null };
    waiting = { T1: null, T2: null };
  }

  function toggleMode() {
    orderedMode = !orderedMode;
    reset();
  }

  $: T =
    locale === 'pt'
      ? {
          kicker: 'simulador de espera circular · 2 threads × 2 locks',
          modeBad: 'Ordem trocada (T1: A→B · T2: B→A)',
          modeGood: 'Ordem global (T1: A→B · T2: A→B)',
          step1: 'Passo T1',
          step2: 'Passo T2',
          both: 'Intercalar (T1 + T2)',
          reset: 'Zerar',
          free: 'livre',
          holds: 'dono:',
          waits: 'esperando Lock',
          done: 'concluiu e soltou locks',
          ready: 'pronta para pedir Lock',
          deadlockMsg: 'DEADLOCK: T1 segura A esperando B; T2 segura B esperando A. Ciclo fechado.',
          okMsg: 'Sem ciclo: com ordem global, T2 espera A sem segurar B, então T1 termina e libera.'
        }
      : {
          kicker: 'circular wait simulator · 2 threads × 2 locks',
          modeBad: 'Inverted order (T1: A→B · T2: B→A)',
          modeGood: 'Global order (T1: A→B · T2: A→B)',
          step1: 'Step T1',
          step2: 'Step T2',
          both: 'Interleave (T1 + T2)',
          reset: 'Reset',
          free: 'free',
          holds: 'owner:',
          waits: 'waiting on Lock',
          done: 'finished and released locks',
          ready: 'next request: Lock',
          deadlockMsg: 'DEADLOCK: T1 holds A waiting for B; T2 holds B waiting for A. Cycle closed.',
          okMsg: 'No cycle: under global lock ordering, T2 waits on A while holding nothing, so T1 finishes.'
        };
</script>

<p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-3">{T.kicker}</p>

<div class="grid sm:grid-cols-2 gap-2.5 mb-3">
  {#each [{ id: 'T1', step: t1Step, order: t1Order }, { id: 'T2', step: t2Step, order: t2Order }] as th}
    {@const tid = th.id === 'T1' ? 'T1' : 'T2'}
    <div
      class="rounded-xl border p-3 text-xs {deadlocked
        ? 'border-amber-600 bg-amber-500/10 dark:border-amber-400'
        : 'border-stone-200 dark:border-stone-800'}"
    >
      <div class="mono font-bold flex items-center justify-between">
        <span>{th.id} ({th.order.join(' → ')})</span>
        <span class="text-[0.6875rem] text-stone-500 dark:text-stone-400">{th.step}/3</span>
      </div>
      <p class="mt-1.5 text-stone-600 dark:text-stone-400">
        {#if th.step === 3}
          {T.done}
        {:else if waiting[tid]}
          <span class="font-semibold text-amber-700 dark:text-amber-300">{T.waits} {waiting[tid]}</span>
        {:else if th.step === 2}
          {locale === 'pt' ? 'segura A e B (pronta para soltar)' : 'holds A and B (ready to release)'}
        {:else}
          {T.ready} {th.order[th.step]}
        {/if}
      </p>
    </div>
  {/each}
</div>

<div class="grid grid-cols-2 gap-2 mb-3 mono text-xs">
  {#each ['A', 'B'] as lid}
    {@const lock = lid === 'A' ? 'A' : 'B'}
    <div class="rounded-lg border border-stone-200 dark:border-stone-800 px-3 py-2 flex items-center justify-between">
      <span class="font-bold">Lock {lock}</span>
      <span class="text-stone-500 dark:text-stone-400">{owner[lock] ? `${T.holds} ${owner[lock]}` : T.free}</span>
    </div>
  {/each}
</div>

{#if deadlocked}
  <p class="mono text-xs font-bold text-amber-700 dark:text-amber-300 mb-3" role="alert">{T.deadlockMsg}</p>
{:else if orderedMode && (waiting.T2 === 'A' || t1Step === 3)}
  <p class="text-xs text-stone-600 dark:text-stone-400 mb-3">{T.okMsg}</p>
{/if}

<div class="mono flex flex-wrap items-center gap-2 text-xs">
  <button
    type="button"
    on:click={toggleMode}
    class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-2 font-bold hover:border-stone-500 transition-colors"
  >
    {orderedMode ? T.modeGood : T.modeBad}
  </button>
  <button
    type="button"
    on:click={() => stepThread('T1')}
    disabled={deadlocked || t1Step >= 3}
    class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold px-3 py-2 hover:opacity-90 disabled:opacity-40"
  >
    {T.step1}
  </button>
  <button
    type="button"
    on:click={() => stepThread('T2')}
    disabled={deadlocked || t2Step >= 3}
    class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold px-3 py-2 hover:opacity-90 disabled:opacity-40"
  >
    {T.step2}
  </button>
  <button
    type="button"
    on:click={interleave}
    disabled={deadlocked || (t1Step >= 3 && t2Step >= 3)}
    class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-2 font-bold hover:border-stone-500 disabled:opacity-40"
  >
    {T.both}
  </button>
  <button
    type="button"
    on:click={reset}
    class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-2 font-bold hover:border-stone-500"
  >
    {T.reset}
  </button>
</div>
