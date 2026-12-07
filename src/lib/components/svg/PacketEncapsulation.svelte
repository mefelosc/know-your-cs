<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'encapsulamento tcp/ip · descer a pilha',
          l1: 'APLICAÇÃO',
          a1: 'dados',
          l2: 'TRANSPORTE',
          a2: '+ cabeçalho TCP · 20 B',
          l3: 'REDE',
          a3: '+ cabeçalho IP · 20 B',
          l4: 'ENLACE',
          a4: '+ Ethernet · 14 B + FCS 4 B',
          payload: 'HTTP',
          payloadSub: 'GET /index.html',
          tcp: 'TCP',
          tcpSub: 'portas · seq/ack',
          ip: 'IP',
          ipSub: 'src/dst · TTL',
          eth: 'Ethernet',
          ethSub: 'MACs · tipo',
          fcs: 'FCS',
          fcsSub: '4 B',
          legendPayload: 'payload (âmbar)',
          legendHeader: 'cabeçalhos',
          note1: 'cada camada só enxerga o próprio cabeçalho: o payload viaja intacto.',
          note2: 'o MTU de 1500 B força a fragmentação quando o quadro não cabe no enlace.',
          mtu: 'MTU 1500 B'
        }
      : {
          title: 'tcp/ip encapsulation · down the stack',
          l1: 'APPLICATION',
          a1: 'data',
          l2: 'TRANSPORT',
          a2: '+ TCP header · 20 B',
          l3: 'NETWORK',
          a3: '+ IP header · 20 B',
          l4: 'LINK',
          a4: '+ Ethernet · 14 B + FCS 4 B',
          payload: 'HTTP',
          payloadSub: 'GET /index.html',
          tcp: 'TCP',
          tcpSub: 'ports · seq/ack',
          ip: 'IP',
          ipSub: 'src/dst · TTL',
          eth: 'Ethernet',
          ethSub: 'MACs · type',
          fcs: 'FCS',
          fcsSub: '4 B',
          legendPayload: 'payload (amber)',
          legendHeader: 'headers',
          note1: 'each layer only sees its own header: the payload travels untouched.',
          note2: 'the 1500 B MTU forces fragmentation when the frame does not fit the link.',
          mtu: 'MTU 1500 B'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const ROWS = [
    { y: 92, x: 470, w: 230, label: T.l1, action: T.a1, actionAmber: false },
    { y: 180, x: 370, w: 330, label: T.l2, action: T.a2, actionAmber: true },
    { y: 268, x: 270, w: 430, label: T.l3, action: T.a3, actionAmber: true },
    { y: 356, x: 170, w: 590, label: T.l4, action: T.a4, actionAmber: true }
  ];

  const CELLS = [
    { x: 170, w: 100, main: T.eth, sub: T.ethSub },
    { x: 270, w: 100, main: T.ip, sub: T.ipSub },
    { x: 370, w: 100, main: T.tcp, sub: T.tcpSub }
  ];
</script>

<svg
  viewBox="0 0 820 520"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Encapsulamento TCP/IP em quatro linhas: o payload HTTP ganha o cabeçalho TCP e vira segmento, depois o cabeçalho IP e vira pacote, depois o cabeçalho e o trailer Ethernet e vira quadro; os cabeçalhos se acumulam à esquerda e o payload em âmbar permanece no mesmo lugar'
    : 'TCP/IP encapsulation in four rows: the HTTP payload gains a TCP header and becomes a segment, then an IP header and becomes a packet, then an Ethernet header and trailer and becomes a frame; headers accumulate on the left while the amber payload stays in place'}
>
  <title>{T.title}</title>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="796" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.mtu}</text>

  {#each ROWS as row, i}
    <text x={row.x} y={row.y - 10} font-size="8.5" letter-spacing="1.2" fill="currentColor" opacity="0.55" font-family="monospace">
      {row.label} · <tspan fill="currentColor" class={row.actionAmber ? AMBER : MUTED}>{row.action}</tspan>
    </text>

    <circle cx={row.x - 18} cy={row.y + 30} r="9" fill="none" stroke="currentColor" stroke-width="1.2" class={AMBER} />
    <text x={row.x - 18} y={row.y + 34} text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{i + 1}</text>

    <rect x={row.x} y={row.y} width={row.w} height="60" rx="8" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.75" />
  {/each}

  <!-- linha 1: carga útil da aplicação -->
  <rect x="470" y="92" width="230" height="60" rx="7" fill="currentColor" class={AMBER} opacity="0.1" />
  <rect x="470" y="92" width="230" height="60" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="585" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.payload}</text>
  <text x="585" y="134" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.payloadSub}</text>

  <!-- linha 2: TCP + payload -->
  <rect x="370" y="180" width="100" height="60" rx="7" fill="currentColor" opacity="0.05" />
  <rect x="370" y="180" width="100" height="60" rx="7" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.45" />
  <text x="420" y="204" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.tcp}</text>
  <text x="420" y="219" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.tcpSub}</text>
  <rect x="470" y="180" width="230" height="60" rx="7" fill="currentColor" class={AMBER} opacity="0.1" />
  <rect x="470" y="180" width="230" height="60" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="585" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.payload}</text>
  <text x="585" y="222" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.payloadSub}</text>

  <!-- linha 3: IP + TCP + payload -->
  <rect x="270" y="268" width="100" height="60" rx="7" fill="currentColor" opacity="0.05" />
  <rect x="270" y="268" width="100" height="60" rx="7" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.45" />
  <text x="320" y="292" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.ip}</text>
  <text x="320" y="307" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.ipSub}</text>
  <rect x="370" y="268" width="100" height="60" rx="7" fill="currentColor" opacity="0.05" />
  <rect x="370" y="268" width="100" height="60" rx="7" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.45" />
  <text x="420" y="292" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.tcp}</text>
  <text x="420" y="307" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.tcpSub}</text>
  <rect x="470" y="268" width="230" height="60" rx="7" fill="currentColor" class={AMBER} opacity="0.1" />
  <rect x="470" y="268" width="230" height="60" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="585" y="292" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.payload}</text>
  <text x="585" y="310" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.payloadSub}</text>

  <!-- linha 4: Ethernet + tudo + FCS -->
  {#each CELLS as cell}
    <rect x={cell.x} y="356" width={cell.w} height="60" rx="7" fill="currentColor" opacity="0.05" />
    <rect x={cell.x} y="356" width={cell.w} height="60" rx="7" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.45" />
    <text x={cell.x + cell.w / 2} y="380" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{cell.main}</text>
    <text x={cell.x + cell.w / 2} y="395" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{cell.sub}</text>
  {/each}
  <rect x="470" y="356" width="230" height="60" rx="7" fill="currentColor" class={AMBER} opacity="0.1" />
  <rect x="470" y="356" width="230" height="60" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="585" y="380" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.payload}</text>
  <text x="585" y="398" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.payloadSub}</text>
  <rect x="700" y="356" width="60" height="60" rx="7" fill="currentColor" opacity="0.05" />
  <rect x="700" y="356" width="60" height="60" rx="7" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.45" />
  <text x="730" y="382" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.fcs}</text>
  <text x="730" y="396" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.fcsSub}</text>

  <!-- progressão: os números e a borda esquerda escalonada mostram a pilha -->
  <text x="330" y="456" text-anchor="middle" font-size="9" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="330" y="474" text-anchor="middle" font-size="9" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>

  <rect x="270" y="496" width="10" height="10" rx="2" fill="currentColor" class={AMBER} opacity="0.15" />
  <rect x="270" y="496" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.4" class={AMBER} />
  <text x="286" y="505" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.legendPayload}</text>
  <rect x="410" y="496" width="10" height="10" rx="2" fill="currentColor" opacity="0.05" />
  <rect x="410" y="496" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45" />
  <text x="426" y="505" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.legendHeader}</text>
</svg>
