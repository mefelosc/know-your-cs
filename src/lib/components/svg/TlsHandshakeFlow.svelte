<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'handshake tls 1.3 · 1-rtt até a primeira chave',
          client: 'CLIENTE',
          clientSub: 'navegador',
          server: 'SERVIDOR',
          serverSub: 'site · exemplo.com',
          time: 'tempo',
          rtt: '1 RTT',
          hello: 'ClientHello',
          helloSub: 'key_share X25519 · random',
          serverHello: 'ServerHello + key_share',
          cert: 'Certificate + CertificateVerify',
          finished: 'Finished (MAC)',
          keys: 'HKDF → chaves de sessão',
          keysSub: 'AEAD: AES-GCM / ChaCha20',
          certOk: '✓ certificado válido',
          certOkSub: 'CA + nome do host',
          finishedOk: '✓ Finished confere',
          dataOutSub: 'dados cifrados (AEAD)',
          dataIn: 'dados cifrados (AEAD)',
          note1: 'TLS 1.3 fecha o handshake em 1 ida e volta: as chaves saem do key_share já na primeira volta, antes de qualquer dado da aplicação.',
          note2: 'o certificado prova a identidade do servidor; o key_share efêmero garante sigilo futuro (forward secrecy).',
          app: 'aplicação'
        }
      : {
          title: 'tls 1.3 handshake · 1-rtt to the first key',
          client: 'CLIENT',
          clientSub: 'browser',
          server: 'SERVER',
          serverSub: 'site · example.com',
          time: 'time',
          rtt: '1 RTT',
          hello: 'ClientHello',
          helloSub: 'key_share X25519 · random',
          serverHello: 'ServerHello + key_share',
          cert: 'Certificate + CertificateVerify',
          finished: 'Finished (MAC)',
          keys: 'HKDF → session keys',
          keysSub: 'AEAD: AES-GCM / ChaCha20',
          certOk: '✓ certificate valid',
          certOkSub: 'CA + hostname',
          finishedOk: '✓ Finished matches',
          dataOutSub: 'encrypted data (AEAD)',
          dataIn: 'encrypted data (AEAD)',
          note1: 'TLS 1.3 finishes the handshake in one round trip: keys come from key_share on the first flight, before any application data.',
          note2: 'the certificate proves the server identity; the ephemeral key_share gives forward secrecy.',
          app: 'application'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 760 520"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Diagrama de sequência do TLS 1.3 entre cliente e servidor: ClientHello com key_share, ServerHello com certificado e Finished, derivação das chaves de sessão, depois Finished e dados cifrados; a troca de chaves e a verificação do certificado aparecem em âmbar'
    : 'TLS 1.3 sequence diagram between client and server: ClientHello with key_share, ServerHello with certificate and Finished, session key derivation, then Finished and encrypted data; the key exchange and certificate verification are highlighted in amber'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="tls-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="tls-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="736" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">TLS 1.3 · RFC 8446</text>

  <!-- cabeçalhos dos pares -->
  <rect x="80" y="52" width="200" height="46" rx="9" fill="currentColor" opacity="0.03" />
  <rect x="80" y="52" width="200" height="46" rx="9" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="180" y="72" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.client}</text>
  <text x="180" y="87" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">{T.clientSub}</text>

  <rect x="480" y="52" width="200" height="46" rx="9" fill="currentColor" opacity="0.03" />
  <rect x="480" y="52" width="200" height="46" rx="9" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="580" y="72" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.server}</text>
  <text x="580" y="87" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">{T.serverSub}</text>

  <!-- linhas de vida -->
  <line x1="180" y1="98" x2="180" y2="444" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />
  <line x1="580" y1="98" x2="580" y2="444" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />
  <text x="44" y="112" font-size="8" fill="currentColor" opacity="0.4" font-family="monospace">{T.time} ↓</text>

  <!-- 1 RTT -->
  <line x1="68" y1="150" x2="68" y2="240" stroke="currentColor" stroke-width="1.2" class={AMBER} opacity="0.7" />
  <line x1="64" y1="150" x2="72" y2="150" stroke="currentColor" stroke-width="1.2" class={AMBER} opacity="0.7" />
  <line x1="64" y1="240" x2="72" y2="240" stroke="currentColor" stroke-width="1.2" class={AMBER} opacity="0.7" />
  <text x="58" y="199" text-anchor="end" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.rtt}</text>

  <!-- ClientHello -->
  <text x="192" y="122" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.hello}</text>
  <text x="192" y="136" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.helloSub}</text>
  <line x1="180" y1="150" x2="572" y2="150" stroke="currentColor" stroke-width="1.5" marker-end="url(#tls-arrow)" />

  <!-- ServerHello + certificado + Finished -->
  <text x="568" y="198" text-anchor="end" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.serverHello}</text>
  <text x="568" y="212" text-anchor="end" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.cert}</text>
  <text x="568" y="226" text-anchor="end" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{T.finished}</text>
  <line x1="580" y1="240" x2="188" y2="240" stroke="currentColor" stroke-width="1.5" marker-end="url(#tls-arrow)" />

  <!-- verificação e chaves -->
  <text x="192" y="256" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.certOk}</text>
  <text x="192" y="268" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.certOkSub}</text>
  <text x="568" y="256" text-anchor="end" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.finishedOk}</text>

  <rect x="300" y="278" width="180" height="46" rx="8" fill="currentColor" class={AMBER} opacity="0.08" />
  <rect x="300" y="278" width="180" height="46" rx="8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" class={AMBER} />
  <text x="390" y="298" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.keys}</text>
  <text x="390" y="313" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.keysSub}</text>

  <!-- dados da aplicação -->
  <text x="192" y="318" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.finished}</text>
  <text x="192" y="332" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.dataOutSub}</text>
  <line x1="180" y1="346" x2="572" y2="346" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#tls-amber)" />

  <text x="568" y="392" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.dataIn}</text>
  <line x1="580" y1="406" x2="188" y2="406" stroke="currentColor" stroke-width="1.3" opacity="0.6" marker-end="url(#tls-arrow)" />
  <text x="380" y="398" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.app}</text>

  <!-- chaves em uso -->
  <line x1="480" y1="300" x2="576" y2="300" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 3" class={AMBER} opacity="0.6" />
  <line x1="300" y1="300" x2="184" y2="300" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 3" class={AMBER} opacity="0.6" />

  <text x="380" y="456" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="380" y="474" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>
</svg>
