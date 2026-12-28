<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  $: T =
    locale === 'pt'
      ? {
          title: 'defesa em profundidade · camadas independentes',
          l1: '1 · BORDA · WAF',
          l1Sub: 'DDoS · SQLi · bots',
          l2: '2 · REDE · TLS + FW',
          l2Sub: 'portas mínimas · mTLS',
          l3: '3 · AUTH · RBAC + MFA',
          l3Sub: 'menor privilégio',
          l4: '4 · CÓDIGO · VALIDAÇÃO',
          l4Sub: 'injeção · XSS · IDOR',
          data: 'DADOS',
          dataSub: 'cripto + auditoria',
          attack: 'ataque',
          panelTitle: 'CADA CAMADA BLOQUEIA',
          panelSub: 'uma classe de ataque',
          i1: 'Borda · WAF',
          i1Sub: 'SQLi, DDoS, bots, rate limit',
          i2: 'Rede · TLS + firewall',
          i2Sub: 'tráfego cifrado, portas mínimas',
          i3: 'Auth · RBAC + MFA',
          i3Sub: 'identidade, menor privilégio',
          i4: 'Código · validação',
          i4Sub: 'injeção, XSS, IDOR',
          i5: 'Dados · cripto + auditoria',
          i5Sub: 'repouso cifrado, trilha de acesso',
          contained: '✗ ataque contido nas 5 camadas',
          containedSub: 'furar uma não basta: todas assumem falha',
          note: '1 camada falha ≠ comprometimento total.',
          foot: 'cada camada assume que a anterior falhou — por isso o ataque precisa furar todas.'
        }
      : {
          title: 'defense in depth · independent layers',
          l1: '1 · EDGE · WAF',
          l1Sub: 'DDoS · SQLi · bots',
          l2: '2 · NETWORK · TLS + FW',
          l2Sub: 'minimal ports · mTLS',
          l3: '3 · AUTH · RBAC + MFA',
          l3Sub: 'least privilege',
          l4: '4 · CODE · VALIDATION',
          l4Sub: 'injection · XSS · IDOR',
          data: 'DATA',
          dataSub: 'crypto + audit',
          attack: 'attack',
          panelTitle: 'EACH LAYER BLOCKS',
          panelSub: 'one attack class',
          i1: 'Edge · WAF',
          i1Sub: 'SQLi, DDoS, bots, rate limit',
          i2: 'Network · TLS + firewall',
          i2Sub: 'encrypted traffic, minimal ports',
          i3: 'Auth · RBAC + MFA',
          i3Sub: 'identity, least privilege',
          i4: 'Code · validation',
          i4Sub: 'injection, XSS, IDOR',
          i5: 'Data · crypto + audit',
          i5Sub: 'encrypted at rest, access trail',
          contained: '✗ attack contained in all 5 layers',
          containedSub: 'breaking one is not enough: all assume failure',
          note: '1 failed layer ≠ total compromise.',
          foot: 'each layer assumes the previous one failed — so the attack must break all.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  $: LAYERS = [
    { n: '1', title: T.l1, sub: T.l1Sub, y: 110 },
    { n: '2', title: T.l2, sub: T.l2Sub, y: 150 },
    { n: '3', title: T.l3, sub: T.l3Sub, y: 190 },
    { n: '4', title: T.l4, sub: T.l4Sub, y: 230 }
  ];

  const BLOCKS = [
    { x: 560, y: 300 },
    { x: 515, y: 300 },
    { x: 470, y: 300 },
    { x: 425, y: 300 },
    { x: 375, y: 300 }
  ];

  $: ITEMS = [
    { n: '1', title: T.i1, sub: T.i1Sub, y: 132 },
    { n: '2', title: T.i2, sub: T.i2Sub, y: 184 },
    { n: '3', title: T.i3, sub: T.i3Sub, y: 236 },
    { n: '4', title: T.i4, sub: T.i4Sub, y: 288 },
    { n: '5', title: T.i5, sub: T.i5Sub, y: 340 }
  ];
</script>

<svg
  viewBox="0 0 940 560"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Defesa em profundidade em cinco camadas concêntricas: borda com WAF, rede com TLS e firewall, autenticação com RBAC e MFA, código com validação e dados criptografados com auditoria. Uma seta de ataque vinda da direita é bloqueada em âmbar em cada uma das cinco barreiras antes de chegar ao centro; o painel à direita detalha a classe de ataque que cada camada contém'
    : 'Defense in depth in five concentric layers: edge with WAF, network with TLS and firewall, authentication with RBAC and MFA, code with validation, and encrypted data with audit. An attack arrow coming from the right is blocked in amber at each of the five barriers before reaching the center; the panel on the right details the attack class each layer contains'}
>
  <title>{T.title}</title>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="916" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{locale === 'pt' ? '1 FALHA ≠ TUDO PERDIDO' : '1 FAILURE ≠ TOTAL LOSS'}</text>

  <!-- camadas concêntricas -->
  <rect x="40" y="90" width="520" height="420" rx="26" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.55" />
  <rect x="85" y="130" width="430" height="340" rx="22" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <rect x="130" y="170" width="340" height="260" rx="18" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <rect x="175" y="210" width="250" height="180" rx="14" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <rect x="225" y="250" width="150" height="100" rx="10" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4" stroke-opacity="0.8" />

  {#each LAYERS as layer}
    <text x={40 + (Number(layer.n) - 1) * 45 + 12} y={layer.y} font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{layer.title}</text>
    <text x={40 + (Number(layer.n) - 1) * 45 + 12} y={layer.y + 14} font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{layer.sub}</text>
  {/each}

  <text x="300" y="292" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.data}</text>
  <text x="300" y="308" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.dataSub}</text>

  <!-- ataque contido -->
  <line x1="600" y1="300" x2="380" y2="300" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4" class={AMBER} opacity="0.6" />
  <text x="600" y="290" text-anchor="end" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.attack}</text>
  {#each BLOCKS as block}
    <circle cx={block.x} cy={block.y} r="8" fill="currentColor" class={AMBER} fill-opacity="0.12" stroke="currentColor" stroke-width="1.2" />
    <text x={block.x} y={block.y + 3} text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">✗</text>
  {/each}

  <!-- painel direito -->
  <rect x="620" y="64" width="300" height="406" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="636" y="88" font-size="9" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.panelTitle}</text>
  <text x="636" y="104" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.panelSub}</text>

  {#each ITEMS as item}
    <circle cx="646" cy={item.y - 3} r="9" fill="none" stroke="currentColor" stroke-width="1.2" class={AMBER} />
    <text x="646" y={item.y + 1} text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{item.n}</text>
    <text x="664" y={item.y} font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{item.title}</text>
    <text x="664" y={item.y + 14} font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{item.sub}</text>
  {/each}

  <rect x="636" y="372" width="268" height="44" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.07" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" />
  <text x="648" y="390" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.contained}</text>
  <text x="648" y="405" font-size="7" fill="currentColor" opacity="0.55" font-family="monospace">{T.containedSub}</text>

  <text x="636" y="438" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note}</text>

  <text x="300" y="536" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.foot}</text>
</svg>
