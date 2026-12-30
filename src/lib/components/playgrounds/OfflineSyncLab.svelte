<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';

  let online = false;
  let policy: 'lww' | 'merge' = 'lww';
  let serverNote = { title: 'Lista de compras', tags: ['leite'], updatedAt: 10 };
  let localNote = { title: 'Lista de compras', tags: ['leite'], updatedAt: 10 };
  let outbox: { id: number; op: string; tag: string; ts: number }[] = [];
  let seq = 1;
  let statusMsg = '';

  function addLocalTag(tag: string) {
    const ts = Math.max(localNote.updatedAt, serverNote.updatedAt) + 2;
    if (!localNote.tags.includes(tag)) {
      localNote = { ...localNote, tags: [...localNote.tags, tag], updatedAt: ts };
    }
    if (online) {
      serverNote = { ...localNote };
      statusMsg = pt ? `Salvo direto no servidor (+${tag}).` : `Saved directly to server (+${tag}).`;
    } else {
      outbox = [...outbox, { id: seq++, op: 'ADD_TAG', tag, ts }];
      statusMsg = pt
        ? `Sem rede: ação +${tag} enfileirada no outbox local (${outbox.length}).`
        : `Offline: +${tag} queued in local outbox (${outbox.length}).`;
    }
  }

  function serverConcurrentEdit() {
    const ts = Math.max(localNote.updatedAt, serverNote.updatedAt) + 5;
    if (!serverNote.tags.includes('cafe')) {
      serverNote = { ...serverNote, tags: [...serverNote.tags, 'cafe'], updatedAt: ts };
      statusMsg = pt
        ? 'Outro aparelho adicionou "cafe" no servidor enquanto você estava offline!'
        : 'Another device added "cafe" on the server while you were offline!';
    }
  }

  function syncNow() {
    online = true;
    if (!outbox.length) {
      localNote = { ...serverNote };
      statusMsg = pt ? 'Conectado: nada pendente na fila.' : 'Online: nothing pending in queue.';
      return;
    }
    if (policy === 'lww') {
      const winner = localNote.updatedAt >= serverNote.updatedAt ? localNote : serverNote;
      serverNote = { ...winner };
      localNote = { ...winner };
      statusMsg = pt
        ? `Conflito resolvido por LWW (maior timestamp t=${winner.updatedAt}): a edição perdedora foi descartada.`
        : `Conflict resolved by LWW (highest timestamp t=${winner.updatedAt}): the losing edit was overwritten.`;
    } else {
      const merged = [...new Set([...serverNote.tags, ...localNote.tags])];
      const ts = Math.max(serverNote.updatedAt, localNote.updatedAt) + 1;
      serverNote = { ...serverNote, tags: merged, updatedAt: ts };
      localNote = { ...serverNote };
      statusMsg = pt
        ? `Conflito mesclado por união de conjunto (CRDT): nenhuma tag foi perdida (${merged.join(', ')}).`
        : `Conflict merged by set union (CRDT): no tag was lost (${merged.join(', ')}).`;
    }
    outbox = [];
  }

  function resetAll() {
    online = false;
    serverNote = { title: 'Lista de compras', tags: ['leite'], updatedAt: 10 };
    localNote = { title: 'Lista de compras', tags: ['leite'], updatedAt: 10 };
    outbox = [];
    seq = 1;
    statusMsg = '';
  }
</script>

<div class="space-y-4">
  <div class="flex flex-wrap items-center gap-2">
    <button
      type="button"
      on:click={() => (online = !online)}
      class="mono rounded-lg border px-2.5 py-1.5 text-xs font-bold {online
        ? 'border-emerald-600/50 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
        : 'border-amber-600/50 bg-amber-500/15 text-amber-900 dark:text-amber-200'}"
    >{online ? '● Online' : '✈ Offline'}</button>
    <button type="button" on:click={() => (policy = 'lww')} class="mono rounded-lg border px-2.5 py-1.5 text-xs font-semibold {policy === 'lww' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-transparent' : 'border-stone-300 dark:border-stone-700'}">LWW</button>
    <button type="button" on:click={() => (policy = 'merge')} class="mono rounded-lg border px-2.5 py-1.5 text-xs font-semibold {policy === 'merge' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-transparent' : 'border-stone-300 dark:border-stone-700'}">Merge (CRDT)</button>
    <button type="button" on:click={resetAll} class="mono ml-auto rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs text-stone-500 dark:border-stone-700">↺</button>
  </div>

  <div class="flex flex-wrap gap-2">
    <button type="button" on:click={() => addLocalTag('pao')} class="mono rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs font-semibold hover:border-stone-500 dark:border-stone-700">+ {pt ? 'Local: "pao"' : 'Local: "bread"'}</button>
    <button type="button" on:click={serverConcurrentEdit} class="mono rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs font-semibold hover:border-stone-500 dark:border-stone-700">+ {pt ? 'Servidor: "cafe"' : 'Server: "coffee"'}</button>
    <button type="button" on:click={syncNow} class="mono rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 dark:bg-stone-100 dark:text-stone-900">{pt ? 'Reconectar e sincronizar' : 'Reconnect & sync'} →</button>
  </div>

  <div class="mono grid gap-2.5 sm:grid-cols-3 text-xs">
    <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'App local' : 'Local app'} (t={localNote.updatedAt})</p>
      <p class="mt-1 font-bold">[{localNote.tags.join(', ')}]</p>
    </div>
    <div class="rounded-xl border border-amber-500/40 bg-amber-500/[0.06] p-3">
      <p class="text-[0.625rem] uppercase text-amber-800 dark:text-amber-200">Outbox ({outbox.length})</p>
      <p class="mt-1 font-bold">{outbox.length ? outbox.map((o) => `+${o.tag}`).join(', ') : (pt ? 'vazio' : 'empty')}</p>
    </div>
    <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
      <p class="text-[0.625rem] uppercase text-stone-500">{pt ? 'Servidor' : 'Server'} (t={serverNote.updatedAt})</p>
      <p class="mt-1 font-bold">[{serverNote.tags.join(', ')}]</p>
    </div>
  </div>

  {#if statusMsg}
    <p class="text-[0.78125rem] text-stone-700 dark:text-stone-300">{statusMsg}</p>
  {/if}
</div>
