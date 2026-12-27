<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  $: layers =
    locale === 'pt'
      ? [
          ['7 · Aplicação', 'HTTP, dados'],
          ['6 · Apresentação', 'TLS, formato'],
          ['5 · Sessão', 'conexão'],
          ['4 · Transporte', 'TCP/UDP'],
          ['3 · Rede', 'IP, rotas'],
          ['2 · Enlace', 'MAC, switch'],
          ['1 · Física', 'cabos, bits']
        ]
      : [
          ['7 · Application', 'HTTP, data'],
          ['6 · Presentation', 'TLS, format'],
          ['5 · Session', 'connection'],
          ['4 · Transport', 'TCP/UDP'],
          ['3 · Network', 'IP, routes'],
          ['2 · Data Link', 'MAC, switch'],
          ['1 · Physical', 'cables, bits']
        ];
</script>

<svg viewBox="0 0 600 340" class="w-full h-auto" role="presentation" data-locale={locale}>
  <title>{locale === 'pt' ? 'Modelo OSI com 7 camadas' : '7-layer OSI model'}</title>
  {#each layers as layer, i}
    {@const y = 10 + i * 44}
    {@const w = 560 - i * 36}
    {@const x = 20 + i * 18}
    <rect x={x} y={y} width={w} height="36" rx="9" fill="none" stroke="currentColor" stroke-width="2" opacity={1 - i * 0.06} />
    <text x={x + 16} y={y + 24} font-size="16" fill="currentColor" font-family="monospace">{layer[0]}</text>
    <text x={x + w - 16} y={y + 24} text-anchor="end" font-size="13" fill="currentColor" opacity="0.6">{layer[1]}</text>
  {/each}
  <text x="300" y="330" text-anchor="middle" font-size="15" fill="currentColor" opacity="0.7">{locale === 'pt' ? 'cada camada ignora as outras, por isso escala' : 'each layer ignores the others, which is why it scales'}</text>
</svg>
