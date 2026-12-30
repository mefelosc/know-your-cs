<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  interface Pkt {
    from: 'C' | 'S';
    text: string;
  }

  const SCRIPT: Pkt[] = [
    { from: 'C', text: 'SYN · seq=100' },
    { from: 'S', text: 'SYN-ACK · seq=300 ack=101' },
    { from: 'C', text: 'ACK · ack=301' }
  ];
  const CSTATE = ['CLOSED', 'SYN-SENT', 'SYN-SENT', 'ESTABLISHED'];
  const SSTATE = ['LISTEN', 'LISTEN', 'SYN-RCVD', 'ESTABLISHED'];

  let step = 0;

  function advance() {
    if (step < 3) step += 1;
  }

  function reset() {
    step = 0;
  }

  $: T =
    locale === 'pt'
      ? { step: 'Enviar próximo', reset: 'Zerar', client: 'cliente', server: 'servidor', done: 'Conexão estabelecida: os dois lados concordam nos números.' }
      : { step: 'Send next', reset: 'Reset', client: 'client', server: 'server', done: 'Connection established: both sides agree on numbers.' };
</script>

<div class="grid grid-cols-[1fr_auto_1fr] gap-2 items-start">
  <div class="text-center">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1">{T.client}</p>
    <p class="mono text-xs font-bold rounded-lg border border-stone-300 dark:border-stone-700 px-2 py-1.5 tabular-nums">{CSTATE[step]}</p>
  </div>
  <div class="mono text-xs text-stone-400 pt-8">⇄</div>
  <div class="text-center">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1">{T.server}</p>
    <p class="mono text-xs font-bold rounded-lg border border-stone-300 dark:border-stone-700 px-2 py-1.5 tabular-nums">{SSTATE[step]}</p>
  </div>
</div>
<div class="grid gap-1.5 mt-3 min-h-[118px]">
  {#each SCRIPT.slice(0, step) as p}
    <div class="flex {p.from === 'C' ? 'justify-start' : 'justify-end'}">
      <span class="mono rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-xs px-3 py-1.5 tabular-nums">
        {p.from === 'C' ? 'C → S' : 'S → C'} · {p.text}
      </span>
    </div>
  {/each}
  {#if step === 0}
    <p class="mono text-xs text-stone-400 text-center py-4">···</p>
  {/if}
</div>
{#if step >= 3}
  <p class="text-[0.8125rem] font-semibold mt-1">✓ {T.done}</p>
{/if}
<div class="mono mt-3 text-xs">
  <button on:click={advance} disabled={step >= 3} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 disabled:opacity-30 transition-colors">{T.step}</button>
  <button on:click={reset} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors ml-2">{T.reset}</button>
  <span class="ml-2 tabular-nums text-stone-500 dark:text-stone-400">{step}/3</span>
</div>
