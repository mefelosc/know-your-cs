<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type BreakerState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

  const THRESHOLD = 3;
  const COOLDOWN_TICKS = 3;

  let state: BreakerState = 'CLOSED';
  let backendDown = false;
  let consecutiveFails = 0;
  let cooldown = 0;
  let okCount = 0;
  let failCount = 0;
  let fastFailCount = 0;
  let log: string[] = [];

  function sendRequest() {
    if (state === 'OPEN') {
      fastFailCount += 1;
      log = [...log.slice(-6), locale === 'pt' ? '⚡ bloqueado (OPEN)' : '⚡ fast-fail (OPEN)'];
      return;
    }
    if (backendDown) {
      failCount += 1;
      consecutiveFails += 1;
      if (state === 'HALF_OPEN' || consecutiveFails >= THRESHOLD) {
        state = 'OPEN';
        cooldown = COOLDOWN_TICKS;
        log = [...log.slice(-6), locale === 'pt' ? '✗ erro → abriu disjuntor' : '✗ fail → tripped OPEN'];
      } else {
        log = [...log.slice(-6), `✗ erro (${consecutiveFails}/${THRESHOLD})`];
      }
    } else {
      okCount += 1;
      consecutiveFails = 0;
      if (state === 'HALF_OPEN') {
        state = 'CLOSED';
        log = [...log.slice(-6), locale === 'pt' ? '✓ sonda OK → CLOSED' : '✓ probe OK → CLOSED'];
      } else {
        log = [...log.slice(-6), '✓ 200 OK'];
      }
    }
  }

  function advanceTick() {
    if (state !== 'OPEN') return;
    cooldown = Math.max(0, cooldown - 1);
    if (cooldown === 0) {
      state = 'HALF_OPEN';
      log = [...log.slice(-6), locale === 'pt' ? '⏱ cooldown zerou → HALF-OPEN' : '⏱ cooldown ended → HALF-OPEN'];
    }
  }

  function reset() {
    state = 'CLOSED';
    backendDown = false;
    consecutiveFails = 0;
    cooldown = 0;
    okCount = 0;
    failCount = 0;
    fastFailCount = 0;
    log = [];
  }

  $: T =
    locale === 'pt'
      ? {
          kicker: `disjuntor · abre após ${THRESHOLD} falhas · espera ${COOLDOWN_TICKS} ticks`,
          dep: 'Dependência',
          healthy: 'Saudável',
          down: 'Fora do ar',
          send: 'Enviar requisição',
          tick: 'Avançar relógio (+1 tick)',
          reset: 'Zerar',
          ok: 'OK',
          fail: 'falhas',
          saved: 'fast-fail',
          closedDesc: 'Tráfego normal passa até atingir o limite de falhas seguidas.',
          openDesc: `Circuito aberto (${cooldown} tick(s) restantes): falha imediata sem sobrecarregar o destino.`,
          halfDesc: 'Meio-aberto: 1 sonda passa para testar se a dependência voltou.'
        }
      : {
          kicker: `circuit breaker · trips after ${THRESHOLD} fails · cooldown ${COOLDOWN_TICKS} ticks`,
          dep: 'Dependency',
          healthy: 'Healthy',
          down: 'Down',
          send: 'Send request',
          tick: 'Advance clock (+1 tick)',
          reset: 'Reset',
          ok: 'OK',
          fail: 'fails',
          saved: 'fast-fails',
          closedDesc: 'Normal traffic flows through until consecutive failures hit the threshold.',
          openDesc: `Circuit open (${cooldown} tick(s) left): fails fast without hammering the dependency.`,
          halfDesc: 'Half-open: one probe request tests whether the dependency recovered.'
        };
</script>

<p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-3">{T.kicker}</p>

<div class="grid grid-cols-3 gap-2 mb-3" role="status" aria-live="polite">
  {#each ['CLOSED', 'OPEN', 'HALF_OPEN'] as st}
    <div
      class="rounded-xl border px-3 py-2.5 text-center mono text-xs font-bold transition-colors {state === st
        ? 'border-amber-600 bg-amber-500/15 text-amber-800 dark:border-amber-400 dark:text-amber-200'
        : 'border-stone-200 text-stone-400 dark:border-stone-800 dark:text-stone-600'}"
    >
      {st.replace('_', '-')}
    </div>
  {/each}
</div>

<p class="text-xs text-stone-600 dark:text-stone-400 mb-3">
  {state === 'CLOSED' ? T.closedDesc : state === 'OPEN' ? T.openDesc : T.halfDesc}
</p>

<div class="mono flex flex-wrap items-center gap-2 text-xs">
  <button
    type="button"
    on:click={() => (backendDown = !backendDown)}
    aria-pressed={backendDown}
    class="rounded-lg border px-3 py-2 font-bold transition-colors {backendDown
      ? 'border-amber-600 bg-amber-600 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-stone-950'
      : 'border-stone-300 dark:border-stone-700 hover:border-stone-500'}"
  >
    {T.dep}: {backendDown ? T.down : T.healthy}
  </button>
  <button
    type="button"
    on:click={sendRequest}
    class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold px-3.5 py-2 hover:opacity-90 transition-opacity"
  >
    {T.send}
  </button>
  <button
    type="button"
    on:click={advanceTick}
    disabled={state !== 'OPEN'}
    class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-3 py-2 hover:border-stone-500 transition-colors disabled:opacity-40"
  >
    {T.tick}
  </button>
  <button
    type="button"
    on:click={reset}
    class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-3 py-2 hover:border-stone-500 transition-colors"
  >
    {T.reset}
  </button>
</div>

<div class="mono mt-3 flex flex-wrap items-center justify-between gap-2 text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
  <span>{okCount} {T.ok} · {failCount} {T.fail} · {fastFailCount} {T.saved}</span>
  {#if log.length}
    <span>{log.slice(-3).join(' · ')}</span>
  {/if}
</div>
