<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'cadeia pki · raiz → intermediária → folha',
          trust: 'TRUST STORE DO SO/NAVEGADOR',
          root: 'ROOT CA',
          rootSub: 'CN = Root CA · autoassinado',
          rootSub2: 'validade 20 anos · chave offline',
          intermediate: 'INTERMEDIATE CA',
          intermediateSub: 'CN = Intermediate CA',
          intermediateSub2: 'emitido pela Root · validade 5 anos',
          leaf: 'LEAF CERT',
          leafSub: 'CN = example.com · SAN www',
          leafSub2: 'validade 90 dias · chave do servidor',
          signs: 'assina',
          verifyTitle: 'O NAVEGADOR VERIFICA',
          verifySub: 'de baixo para cima até uma raiz confiável',
          check1: 'Assinatura da folha',
          check1Sub: 'com a chave pública da intermediária',
          check2: 'Assinatura da intermediária',
          check2Sub: 'com a chave pública da raiz',
          check3: 'Raiz no trust store',
          check3Sub: 'pré-instalada no SO/navegador',
          check4: 'Nome do host',
          check4Sub: 'SAN contém example.com',
          check5: 'Validade + revogação',
          check5Sub: 'datas, OCSP/CRL',
          trusted: '✓ cadeia confiável',
          trustedSub: 'cada elo prova a posse da chave privada',
          note1: 'uma assinatura quebrada → cadeado vermelho.',
          note2: 'revogação (OCSP) pode invalidar antes do vencimento.',
          note3: 'nome errado também derruba a conexão.',
          foot1: 'A raiz é confiada por instalação, não por uma assinatura acima dela.',
          foot2: 'Cadeia = cada certificado assina o próximo; a folha prova o domínio.',
          foot3: 'Navegador confere assinatura, hostname, validade e revogação.'
        }
      : {
          title: 'pki chain · root → intermediate → leaf',
          trust: 'OS/BROWSER TRUST STORE',
          root: 'ROOT CA',
          rootSub: 'CN = Root CA · self-signed',
          rootSub2: '20-year validity · offline key',
          intermediate: 'INTERMEDIATE CA',
          intermediateSub: 'CN = Intermediate CA',
          intermediateSub2: 'issued by Root · 5-year validity',
          leaf: 'LEAF CERT',
          leafSub: 'CN = example.com · SAN www',
          leafSub2: '90-day validity · server key',
          signs: 'signs',
          verifyTitle: 'THE BROWSER CHECKS',
          verifySub: 'bottom-up to a trusted root',
          check1: 'Leaf signature',
          check1Sub: 'with the intermediate public key',
          check2: 'Intermediate signature',
          check2Sub: 'with the root public key',
          check3: 'Root in the trust store',
          check3Sub: 'pre-installed in the OS/browser',
          check4: 'Host name',
          check4Sub: 'SAN contains example.com',
          check5: 'Validity + revocation',
          check5Sub: 'dates, OCSP/CRL',
          trusted: '✓ trusted chain',
          trustedSub: 'each link proves possession of the private key',
          note1: 'one broken signature → red padlock.',
          note2: 'revocation (OCSP) can invalidate before expiry.',
          note3: 'a wrong name also drops the connection.',
          foot1: 'The root is trusted by installation, not by a signature above it.',
          foot2: 'Chain = each certificate signs the next; the leaf proves the domain.',
          foot3: 'Browser checks signature, hostname, validity and revocation.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const CHECKS = [
    { y: 136, title: T.check1, sub: T.check1Sub, hot: true },
    { y: 178, title: T.check2, sub: T.check2Sub, hot: true },
    { y: 220, title: T.check3, sub: T.check3Sub, hot: false },
    { y: 262, title: T.check4, sub: T.check4Sub, hot: false },
    { y: 304, title: T.check5, sub: T.check5Sub, hot: false }
  ];
</script>

<svg
  viewBox="0 0 900 560"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Cadeia de confiança PKI: a Root CA, dentro do trust store do sistema, assina a Intermediate CA, que assina o certificado folha de example.com. Setas âmbar mostram as assinaturas descendo a cadeia; à direita, o navegador verifica em âmbar a assinatura da folha, a assinatura da intermediária, a raiz confiável, o nome do host e a validade, concluindo que a cadeia é confiável'
    : 'PKI trust chain: the Root CA, inside the system trust store, signs the Intermediate CA, which signs the leaf certificate for example.com. Amber arrows show signatures going down the chain; on the right, the browser verifies in amber the leaf signature, the intermediate signature, the trusted root, the host name and the validity, concluding that the chain is trusted'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="pki-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">TLS · EXAMPLE.COM</text>

  <!-- trust store -->
  <rect x="78" y="64" width="384" height="126" rx="12" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4" class={AMBER} />
  <text x="90" y="80" font-size="7.5" letter-spacing="0.8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.trust}</text>

  <!-- root -->
  <rect x="100" y="90" width="340" height="86" rx="9" fill="currentColor" class={AMBER} fill-opacity="0.06" stroke="currentColor" stroke-width="1.7" />
  <text x="116" y="114" font-size="10.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.root}</text>
  <text x="116" y="132" font-size="8" fill="currentColor" opacity="0.65" font-family="monospace">{T.rootSub}</text>
  <text x="116" y="148" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.rootSub2}</text>

  <line x1="270" y1="176" x2="270" y2="226" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#pki-amber)" />
  <text x="282" y="203" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.signs}</text>

  <!-- intermediate -->
  <rect x="100" y="230" width="340" height="86" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.2" />
  <text x="116" y="254" font-size="10.5" font-weight="700" fill="currentColor" font-family="monospace">{T.intermediate}</text>
  <text x="116" y="272" font-size="8" fill="currentColor" opacity="0.65" font-family="monospace">{T.intermediateSub}</text>
  <text x="116" y="288" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.intermediateSub2}</text>

  <line x1="270" y1="316" x2="270" y2="366" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#pki-amber)" />
  <text x="282" y="343" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.signs}</text>

  <!-- leaf -->
  <rect x="100" y="370" width="340" height="86" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.2" />
  <text x="116" y="394" font-size="10.5" font-weight="700" fill="currentColor" font-family="monospace">{T.leaf}</text>
  <text x="116" y="412" font-size="8" fill="currentColor" opacity="0.65" font-family="monospace">{T.leafSub}</text>
  <text x="116" y="428" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.leafSub2}</text>

  <!-- painel de verificação -->
  <rect x="520" y="64" width="356" height="406" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="536" y="88" font-size="9" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.verifyTitle}</text>
  <text x="536" y="104" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.verifySub}</text>

  {#each CHECKS as check}
    <circle cx="548" cy={check.y - 3} r="8" fill="currentColor" class={check.hot ? AMBER : undefined} fill-opacity={check.hot ? 0.1 : 0.03} stroke="currentColor" stroke-width={check.hot ? 1.2 : 0.9} />
    <text x="548" y={check.y + 1} text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={check.hot ? AMBER : MUTED} font-family="monospace">✓</text>
    <text x="566" y={check.y} font-size="8.5" font-weight={check.hot ? '700' : '400'} fill="currentColor" class={check.hot ? AMBER : undefined} font-family="monospace">{check.title}</text>
    <text x="566" y={check.y + 14} font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{check.sub}</text>
  {/each}

  <rect x="536" y="336" width="324" height="44" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.07" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" />
  <text x="548" y="354" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.trusted}</text>
  <text x="548" y="369" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.trustedSub}</text>

  <text x="536" y="404" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="536" y="420" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>
  <text x="536" y="436" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.note3}</text>

  <!-- notas -->
  <text x="24" y="492" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.foot1}</text>
  <text x="24" y="510" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.foot2}</text>
  <text x="24" y="528" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.foot3}</text>
</svg>
