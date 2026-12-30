<script lang="ts">
  import { onDestroy } from 'svelte';

  export let locale: 'pt' | 'en' = 'pt';

  const CAP = 5;

  let tokens = CAP;
  let allowed = 0;
  let rejected = 0;
  let auto = false;
  let timer: ReturnType<typeof setInterval> | null = null;
  let tick = 0;
  let lastRefill = Date.now();
  let log: string[] = [];
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  function stop() {
    auto = false;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function send() {
    // recarga passiva: 1 token / 2s desde o último acréscimo
    const now = Date.now();
    const earned = Math.floor((now - lastRefill) / 2000);
    if (earned > 0) {
      tokens = Math.min(CAP, tokens + earned);
      lastRefill += earned * 2000;
    }
    if (tokens > 0) {
      tokens -= 1;
      allowed += 1;
      log = [...log.slice(-5), '✓'];
    } else {
      rejected += 1;
      log = [...log.slice(-5), '✗ 429'];
    }
  }

  function toggleAuto() {
    if (reduceMotion) return;
    if (auto) {
      stop();
      return;
    }
    auto = true;
    timer = setInterval(() => {
      tick += 1;
      if (tick % 2 === 0 && tokens < CAP) tokens += 1; // recarga: 1 token / 2s
      send();
      send(); // rajada: 2 req/s (mais que a recarga)
    }, 1000);
  }

  function reset() {
    stop();
    tick = 0;
    tokens = CAP;
    allowed = 0;
    rejected = 0;
    log = [];
  }

  onDestroy(stop);

  $: T =
    locale === 'pt'
      ? { bucket: 'balde: 1 token / 2s, teto 5', send: 'Enviar requisição', auto: 'Rajadas auto', reset: 'Zerar', ok: 'passaram', no: '429 (sem token)' }
      : { bucket: 'bucket: 1 token / 2s, cap 5', send: 'Send request', auto: 'Auto bursts', reset: 'Reset', ok: 'passed', no: '429 (no token)' };
</script>

<p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-2">{T.bucket}</p>
<div class="flex gap-1.5 mb-3" role="img" aria-label="tokens">
  {#each Array(CAP) as _, i}
    <div class="flex-1 h-10 rounded-lg border transition-colors {i < tokens ? 'bg-stone-900 border-stone-900 dark:bg-stone-100 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700'}"></div>
  {/each}
</div>
<div class="mono flex flex-wrap items-center gap-2 text-xs">
  <button on:click={send} class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold px-4 py-2 hover:opacity-90 transition-opacity">{T.send}</button>
  {#if !reduceMotion}
    <button on:click={toggleAuto} aria-pressed={auto} class="rounded-lg border px-4 py-2 font-bold {auto ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 hover:border-stone-500'} transition-colors">{T.auto}</button>
  {/if}
  <button on:click={reset} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.reset}</button>
  <span class="tabular-nums text-stone-500 dark:text-stone-400 ml-auto">{allowed} {T.ok} · {rejected} {T.no}</span>
</div>
{#if log.length}
  <p class="mono text-xs tabular-nums text-stone-500 dark:text-stone-400 mt-2">{log.join(' ')}</p>
{/if}
