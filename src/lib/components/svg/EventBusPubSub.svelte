<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';
</script>

<svg viewBox="0 0 640 205" class="w-full h-auto" role="img" aria-label={pt ? 'Fluxo de mensageria assíncrona com broker, consumers e DLQ' : 'Asynchronous messaging flow with broker, consumers and DLQ'}>
  <rect x="18" y="64" width="124" height="66" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.55" />
  <text x="80" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">{pt ? 'Produtor (API)' : 'Producer (API)'}</text>
  <text x="80" y="112" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">{pt ? 'responde 202 rápido' : 'returns 202 fast'}</text>

  <line x1="142" y1="97" x2="188" y2="97" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.6" />

  <rect x="190" y="48" width="170" height="98" rx="10" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="1.8" />
  <text x="275" y="74" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">{pt ? 'Fila / Tópico' : 'Queue / Topic'}</text>
  <text x="275" y="96" text-anchor="middle" font-size="10.5" font-family="ui-monospace, monospace" fill="currentColor">[msg 1] [msg 2] [msg 3]</text>
  <text x="275" y="122" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">{pt ? 'absorve pico · at-least-once' : 'absorbs spikes · at-least-once'}</text>

  <!-- Workers -->
  <line x1="360" y1="76" x2="416" y2="52" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.6" />
  <line x1="360" y1="112" x2="416" y2="128" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.6" />

  <rect x="418" y="22" width="202" height="58" rx="9" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.55" />
  <text x="519" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">{pt ? 'Consumidores (idempotentes)' : 'Consumers (idempotent)'}</text>
  <text x="519" y="64" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">{pt ? 'processam no próprio ritmo + ACK' : 'process at own pace + ACK'}</text>

  <rect x="418" y="102" width="202" height="62" rx="9" fill="none" stroke="#d97706" stroke-dasharray="5 4" stroke-width="1.5" />
  <text x="519" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">Dead-Letter Queue (DLQ)</text>
  <text x="519" y="146" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">{pt ? 'mensagens que falharam N retries' : 'messages failing N retries'}</text>
</svg>
