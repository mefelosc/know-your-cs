<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';

  let serverVersion = 1;
  let clientEtag: string | null = null;
  let requestsSent = 0;
  let bytesSaved = 0;
  let ordersCreated = 0;
  let log: { method: string; status: string; detail: string }[] = [];

  function sendGet() {
    requestsSent += 1;
    const srvTag = `"v${serverVersion}"`;
    if (clientEtag === srvTag) {
      bytesSaved += 42;
      log = [
        {
          method: `GET /catalogo (If-None-Match: ${clientEtag})`,
          status: '304 Not Modified',
          detail: pt ? '0 KB de corpo: navegador reutiliza cache local.' : '0 KB body: browser reuses cached payload.'
        },
        ...log.slice(0, 4)
      ];
    } else {
      clientEtag = srvTag;
      log = [
        {
          method: 'GET /catalogo',
          status: `200 OK (ETag: ${srvTag})`,
          detail: pt ? '42 KB baixados e guardados com ETag.' : '42 KB downloaded and cached with ETag.'
        },
        ...log.slice(0, 4)
      ];
    }
  }

  function mutateResource() {
    serverVersion += 1;
    log = [
      {
        method: 'PUT /catalogo/item-1',
        status: `200 OK (nova versão v${serverVersion})`,
        detail: pt ? 'Idempotente: repetir o mesmo PUT deixa o mesmo estado.' : 'Idempotent: repeating the same PUT leaves the same state.'
      },
      ...log.slice(0, 4)
    ];
  }

  function sendPost() {
    ordersCreated += 1;
    log = [
      {
        method: 'POST /pedidos (sem Idempotency-Key)',
        status: `201 Created (#${ordersCreated})`,
        detail: pt ? `Não idempotente: retry sem chave duplicou para ${ordersCreated} pedido(s)!` : `Non-idempotent: retry without key created order #${ordersCreated}!`
      },
      ...log.slice(0, 4)
    ];
  }

  function resetAll() {
    serverVersion = 1;
    clientEtag = null;
    requestsSent = 0;
    bytesSaved = 0;
    ordersCreated = 0;
    log = [];
  }
</script>

<div class="space-y-4">
  <div class="flex flex-wrap gap-2">
    <button type="button" on:click={sendGet} class="mono rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 dark:bg-stone-100 dark:text-stone-900">
      GET /catalogo
    </button>
    <button type="button" on:click={mutateResource} class="mono rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold hover:border-stone-500 dark:border-stone-700">
      PUT ({pt ? 'atualizar' : 'update'})
    </button>
    <button type="button" on:click={sendPost} class="mono rounded-lg border border-amber-600/50 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-500/20 dark:text-amber-200">
      POST ({pt ? 'criar pedido' : 'create order'})
    </button>
    <button type="button" on:click={resetAll} class="mono ml-auto rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs text-stone-500 dark:border-stone-700">
      ↺
    </button>
  </div>

  <div class="mono grid grid-cols-3 gap-2 text-xs">
    <div class="rounded-xl border border-stone-200 bg-white/80 p-2.5 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'ETag no cliente' : 'Client ETag'}</p>
      <p class="mt-0.5 font-bold">{clientEtag ?? '—'}</p>
    </div>
    <div class="rounded-xl border border-stone-200 bg-white/80 p-2.5 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'Banda economizada' : 'Bandwidth saved'}</p>
      <p class="mt-0.5 font-bold text-amber-800 dark:text-amber-200">{bytesSaved} KB</p>
    </div>
    <div class="rounded-xl border border-stone-200 bg-white/80 p-2.5 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'Pedidos (POST)' : 'Orders (POST)'}</p>
      <p class="mt-0.5 font-bold">{ordersCreated}</p>
    </div>
  </div>

  <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
    <p class="mono text-[0.625rem] font-bold uppercase tracking-[0.16em] text-stone-500">
      {pt ? 'Histórico HTTP (clique GET 2× seguidas para ver 304)' : 'HTTP log (click GET twice in a row to see 304)'}
    </p>
    {#if log.length === 0}
      <p class="mt-2 text-xs text-stone-500">{pt ? 'Nenhuma requisição enviada ainda.' : 'No requests sent yet.'}</p>
    {:else}
      <ul class="mt-2 space-y-1.5 text-xs">
        {#each log as entry}
          <li class="rounded-lg border border-stone-200/80 px-2.5 py-2 dark:border-stone-800">
            <div class="mono flex flex-wrap justify-between gap-2 font-bold">
              <span>{entry.method}</span>
              <span class="text-amber-800 dark:text-amber-200">{entry.status}</span>
            </div>
            <p class="mt-0.5 text-stone-600 dark:text-stone-400">{entry.detail}</p>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</div>
