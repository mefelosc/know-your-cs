<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'cidr /24 e nat: onde acaba a rede e começa a tradução',
          bits: '32 bits do endereço 192.168.1.42 em quatro octetos',
          networkBits: '24 bits de rede · máscara /24',
          hostBits: '8 bits de host · 256 endereços',
          summary: 'rede 192.168.1.0 · máscara 255.255.255.0 · broadcast 192.168.1.255 · hosts úteis .1–.254',
          natTitle: 'NAT · tradução de endereços',
          lan: 'LAN PRIVADA',
          router: 'ROTEADOR NAT',
          internet: 'INTERNET',
          table: 'tabela NAT',
          stateful: 'conntrack',
          client: 'cliente',
          port: 'porta',
          publicIp: 'IP público',
          ports: '3 portas, 1 endereço',
          snat: 'SNAT',
          note1: 'NAT reescreve IP e porta de origem e guarda o mapeamento por conexão.',
          note2: 'por isso uma conexão de fora não entra sem port forwarding.',
          octetIndex: 'bits'
        }
      : {
          title: 'cidr /24 and nat: where the network ends and translation begins',
          bits: '32 bits of address 192.168.1.42 in four octets',
          networkBits: '24 network bits · /24 mask',
          hostBits: '8 host bits · 256 addresses',
          summary: 'network 192.168.1.0 · mask 255.255.255.0 · broadcast 192.168.1.255 · usable hosts .1–.254',
          natTitle: 'NAT · address translation',
          lan: 'PRIVATE LAN',
          router: 'NAT ROUTER',
          internet: 'INTERNET',
          table: 'NAT table',
          stateful: 'conntrack',
          client: 'client',
          port: 'port',
          publicIp: 'public IP',
          ports: '3 ports, 1 address',
          snat: 'SNAT',
          note1: 'NAT rewrites the source IP and port and keeps a per-connection mapping.',
          note2: 'that is why an inbound connection needs port forwarding.',
          octetIndex: 'bits'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const BITS = [
    { value: '192', bits: '11000000', first: 0 },
    { value: '168', bits: '10101000', first: 8 },
    { value: '1', bits: '00000001', first: 16 },
    { value: '42', bits: '00101010', first: 24 }
  ];

  const HOSTS = [
    { priv: '192.168.1.10:5001', pub: '203.0.113.7:62001' },
    { priv: '192.168.1.11:5002', pub: '203.0.113.7:62002' },
    { priv: '192.168.1.42:5003', pub: '203.0.113.7:62003' }
  ];

  const CELL = 17;
  const GAP = 3;
  const GROUP_W = CELL * 8 + GAP * 7;
  const GROUP_START = 70;
  const GROUP_GAP = 18;

  $: networkEnd = GROUP_START + GROUP_W * 3 + GROUP_GAP * 2;
  $: hostStart = networkEnd;
</script>

<svg
  viewBox="0 0 820 560"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Diagrama em duas partes: no alto, os 32 bits de 192.168.1.42 divididos em 24 bits de rede em âmbar e 8 bits de host; embaixo, um roteador NAT traduzindo três clientes 192.168.1.x para o mesmo IP público 203.0.113.7 em portas diferentes'
    : 'Two-part diagram: on top, the 32 bits of 192.168.1.42 split into 24 amber network bits and 8 host bits; below, a NAT router translating three 192.168.1.x clients into the same public IP 203.0.113.7 on different ports'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="csn-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="csn-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <rect x="24" y="46" width="772" height="184" rx="12" fill="currentColor" opacity="0.02" />
  <rect x="24" y="46" width="772" height="184" rx="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.18" />

  <text x="40" y="68" font-size="9" fill="currentColor" opacity="0.5" font-family="monospace">{T.bits}</text>

  <!-- octetos e bits -->
  {#each BITS as octet, o}
    {@const gx = GROUP_START + o * (GROUP_W + GROUP_GAP)}
    <text x={gx + GROUP_W / 2} y="98" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{octet.value}</text>
    {#each octet.bits.split('') as bit, i}
      {@const bx = gx + i * (CELL + GAP)}
      {@const isNetwork = octet.first + i < 24}
      <rect
        x={bx}
        y="110"
        width={CELL}
        height="32"
        rx="4"
        fill="currentColor"
        class={isNetwork ? AMBER : undefined}
        opacity={isNetwork ? 0.16 : 0.04}
      />
      <rect
        x={bx}
        y="110"
        width={CELL}
        height="32"
        rx="4"
        fill="none"
        stroke="currentColor"
        stroke-width={isNetwork ? 1.3 : 1}
        class={isNetwork ? AMBER : undefined}
        opacity={isNetwork ? 1 : 0.4}
      />
      <text
        x={bx + CELL / 2}
        y="131"
        text-anchor="middle"
        font-size="8.5"
        font-weight="700"
        fill="currentColor"
        class={isNetwork ? AMBER : undefined}
        opacity={isNetwork ? 1 : 0.65}
        font-family="monospace"
      >{bit}</text>
    {/each}
    <text x={gx + GROUP_W / 2} y="157" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.octetIndex} {octet.first}–{octet.first + 7}</text>
  {/each}

  <!-- colchetes rede x host -->
  <path d={`M ${GROUP_START} 174 L ${GROUP_START} 180 L ${networkEnd} 180 L ${networkEnd} 174`} fill="none" stroke="currentColor" stroke-width="1.6" class={AMBER} />
  <text x={(GROUP_START + networkEnd) / 2} y="196" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.networkBits}</text>
  <path d={`M ${hostStart} 174 L ${hostStart} 180 L ${GROUP_START + GROUP_W * 4 + GROUP_GAP * 3} 180 L ${GROUP_START + GROUP_W * 4 + GROUP_GAP * 3} 174`} fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.55" />
  <text x={(hostStart + GROUP_START + GROUP_W * 4 + GROUP_GAP * 3) / 2} y="196" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.65" font-family="monospace">{T.hostBits}</text>

  <text x="40" y="220" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">{T.summary}</text>

  <!-- divisor -->
  <line x1="24" y1="242" x2="796" y2="242" stroke="currentColor" stroke-width="1" stroke-dasharray="5 5" opacity="0.25" />
  <text x="40" y="264" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.natTitle.toUpperCase()}</text>

  <text x="40" y="286" font-size="7.5" letter-spacing="1.2" fill="currentColor" opacity="0.4" font-family="monospace">{T.lan}</text>
  <text x="296" y="286" font-size="7.5" letter-spacing="1.2" fill="currentColor" opacity="0.4" font-family="monospace">{T.router}</text>
  <text x="660" y="286" font-size="7.5" letter-spacing="1.2" fill="currentColor" opacity="0.4" font-family="monospace">{T.internet}</text>

  <!-- clientes privados -->
  {#each HOSTS as host, i}
    {@const cy = 329 + i * 46}
    <rect x="36" y={cy} width="192" height="42" rx="8" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.55" />
    <text x="48" y={cy + 18} font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{host.priv.split(':')[0]}</text>
    <text x="48" y={cy + 32} font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.client} {String.fromCharCode(65 + i)} · {T.port} {host.priv.split(':')[1]}</text>
    <line x1="228" y1={cy + 21} x2="288" y2={cy + 21} stroke="currentColor" stroke-width="1.4" class={AMBER} marker-end="url(#csn-amber)" />
  {/each}

  <!-- caixa NAT com tabela -->
  <rect x="286" y="298" width="286" height="186" rx="10" fill="currentColor" opacity="0.03" />
  <rect x="286" y="298" width="286" height="186" rx="10" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6" />
  <text x="300" y="320" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.table}</text>
  <text x="558" y="320" text-anchor="end" font-size="7.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.stateful}</text>

  {#each HOSTS as host, i}
    {@const ry = 355 + i * 44}
    {#if i > 0}
      <line x1="298" y1={ry - 24} x2="560" y2={ry - 24} stroke="currentColor" stroke-width="1" opacity="0.12" />
    {/if}
    <text x="300" y={ry} font-size="7.8" fill="currentColor" opacity="0.75" font-family="monospace">{host.priv}</text>
    <text x="430" y={ry} text-anchor="middle" font-size="9" fill="currentColor" class={AMBER} font-family="monospace">→</text>
    <text x="448" y={ry} font-size="7.8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{host.pub}</text>
  {/each}

  <!-- IP público único -->
  <line x1="572" y1="399" x2="646" y2="399" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#csn-amber)" />
  <text x="609" y="391" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.snat}</text>

  <rect x="648" y="298" width="140" height="186" rx="10" fill="none" stroke="currentColor" stroke-width="1.5" class={AMBER} />
  <text x="718" y="326" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">203.0.113.7</text>
  <text x="718" y="342" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.publicIp}</text>

  {#each HOSTS as host, i}
    {@const py = 350 + i * 44}
    <rect x="668" y={py} width="100" height="24" rx="5" fill="currentColor" class={AMBER} opacity="0.09" />
    <rect x="668" y={py} width="100" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="1" class={AMBER} opacity="0.7" />
    <text x="718" y={py + 16} text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">:{host.pub.split(':')[1]}</text>
  {/each}
  <text x="718" y="472" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.ports}</text>

  <text x="410" y="510" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="410" y="528" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>
</svg>
