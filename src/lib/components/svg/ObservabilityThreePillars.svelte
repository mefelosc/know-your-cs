<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';
</script>

<svg viewBox="0 0 640 205" class="w-full h-auto" role="img" aria-label={pt ? 'Os três pilares de observabilidade ligados por trace_id' : 'Three pillars of observability connected by trace_id'}>
  {#each [
    { x: 20, title: pt ? '1. Métricas' : '1. Metrics', q: pt ? 'ALGO QUEBROU?' : 'IS IT BROKEN?', ex: 'p99 = 820 ms · 5xx = 3.2%', note: pt ? 'barato · alerta em segundos' : 'cheap · alerts in seconds' },
    { x: 226, title: pt ? '2. Traces' : '2. Traces', q: pt ? 'ONDE LENTOU?' : 'WHERE IS IT SLOW?', ex: 'API → Auth → DB (740 ms)', note: pt ? 'segue 1 pedido entre serviços' : 'follows 1 request end-to-end' },
    { x: 432, title: pt ? '3. Logs estruturados' : '3. Structured Logs', q: pt ? 'POR QUÊ?' : 'WHY DID IT FAIL?', ex: 'lock timeout · trace_id=9f2', note: pt ? 'detalhe exato do erro' : 'exact root-cause context' }
  ] as p, i}
    <rect x={p.x} y="22" width="188" height="122" rx="10" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.45" />
    <text x={p.x + 14} y="46" font-size="13" font-weight="700" fill="currentColor">{p.title}</text>
    <text x={p.x + 14} y="66" font-size="10" font-family="ui-monospace, monospace" font-weight="700" fill="#d97706">{p.q}</text>
    <text x={p.x + 14} y="96" font-size="10.5" font-family="ui-monospace, monospace" fill="currentColor" opacity="0.85">{p.ex}</text>
    <text x={p.x + 14} y="126" font-size="10" fill="currentColor" opacity="0.65">{p.note}</text>
    {#if i < 2}
      <line x1={p.x + 190} y1="82" x2={p.x + 204} y2="82" stroke="#d97706" stroke-width="1.8" />
    {/if}
  {/each}

  <rect x="20" y="158" width="600" height="32" rx="8" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-opacity="0.65" />
  <text x="320" y="178" text-anchor="middle" font-size="11" font-family="ui-monospace, monospace" font-weight="700" fill="currentColor">
    {pt ? 'Elo comum: trace_id propagado no header → liga o alerta na métrica ao span lento e ao log exato' : 'Shared key: trace_id in headers → links metric alert to slow span and exact log line'}
  </text>
</svg>
