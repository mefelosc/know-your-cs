<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';

  let algo: 'rr' | 'least' = 'rr';
  let rrIdx = 0;
  let nodes = [
    { id: 'pod-1', alive: true, inflight: 0, total: 0 },
    { id: 'pod-2', alive: true, inflight: 2, total: 0 },
    { id: 'pod-3', alive: true, inflight: 0, total: 0 }
  ];
  let lastTarget = '';

  function sendReq() {
    const healthy = nodes.filter((n) => n.alive);
    if (!healthy.length) {
      lastTarget = '503 Service Unavailable';
      return;
    }
    let chosen = healthy[0];
    if (algo === 'rr') {
      chosen = healthy[rrIdx % healthy.length];
      rrIdx += 1;
    } else {
      chosen = healthy.reduce((a, b) => (b.inflight < a.inflight ? b : a));
    }
    nodes = nodes.map((n) =>
      n.id === chosen.id ? { ...n, inflight: n.inflight + 1, total: n.total + 1 } : n
    );
    lastTarget = chosen.id;
  }

  function finishOne(id: string) {
    nodes = nodes.map((n) => (n.id === id ? { ...n, inflight: Math.max(0, n.inflight - 1) } : n));
  }

  function toggleAlive(id: string) {
    nodes = nodes.map((n) => (n.id === id ? { ...n, alive: !n.alive, inflight: n.alive ? 0 : n.inflight } : n));
  }

  $: healthyCount = nodes.filter((n) => n.alive).length;
</script>

<div class="space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2">
    <div class="flex gap-1.5">
      <button
        type="button"
        on:click={() => (algo = 'rr')}
        class="mono rounded-lg border px-2.5 py-1.5 text-xs font-semibold {algo === 'rr'
          ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
          : 'border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-400'}"
      >Round-Robin</button>
      <button
        type="button"
        on:click={() => (algo = 'least')}
        class="mono rounded-lg border px-2.5 py-1.5 text-xs font-semibold {algo === 'least'
          ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
          : 'border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-400'}"
      >{pt ? 'Menos conexões' : 'Least-Connections'}</button>
    </div>
    <button
      type="button"
      on:click={sendReq}
      class="mono rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white hover:opacity-90"
    >+ {pt ? 'Enviar requisição' : 'Send request'}</button>
  </div>

  <p class="mono text-xs text-stone-600 dark:text-stone-400">
    {pt ? 'Saudáveis:' : 'Healthy:'} {healthyCount}/3 {#if lastTarget}· {pt ? 'Último destino:' : 'Last target:'} <strong class="text-stone-900 dark:text-stone-100">{lastTarget}</strong>{/if}
  </p>

  <div class="grid gap-2.5 sm:grid-cols-3">
    {#each nodes as n (n.id)}
      <div class="rounded-xl border p-3.5 {n.alive
        ? 'border-stone-200 bg-white/80 dark:border-stone-800 dark:bg-stone-950/60'
        : 'border-dashed border-stone-300 opacity-55 dark:border-stone-700'}">
        <div class="mono flex items-center justify-between text-xs font-bold">
          <span>{n.id}</span>
          <span class={n.alive ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}>
            {n.alive ? 'UP' : 'DOWN'}
          </span>
        </div>
        <p class="mono mt-2 text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
          {pt ? 'Em voo:' : 'In-flight:'} <strong>{n.inflight}</strong> · Total: {n.total}
        </p>
        <div class="mt-2.5 flex gap-1.5">
          <button
            type="button"
            on:click={() => toggleAlive(n.id)}
            class="mono flex-1 rounded-md border border-stone-300 px-2 py-1 text-[0.65625rem] font-semibold dark:border-stone-700"
          >{n.alive ? (pt ? 'Derrubar' : 'Kill') : (pt ? 'Subir' : 'Revive')}</button>
          {#if n.alive && n.inflight > 0}
            <button
              type="button"
              on:click={() => finishOne(n.id)}
              class="mono rounded-md border border-stone-300 px-2 py-1 text-[0.65625rem] dark:border-stone-700"
              title={pt ? 'Concluir 1 requisição' : 'Complete 1 request'}
            >-1</button>
          {/if}
        </div>
      </div>
    {/each}
  </div>
</div>
