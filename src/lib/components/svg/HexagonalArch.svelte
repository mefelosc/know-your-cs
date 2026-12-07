<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'arquitetura hexagonal · ports & adapters',
          domain: 'DOMÍNIO',
          domainSub: 'regras de negócio',
          domainSub2: 'zero I/O',
          portHttp: 'PORTA HTTP',
          portCli: 'PORTA CLI',
          portSql: 'PORTA SQL',
          portMq: 'PORTA MQ',
          rest: 'ADAPTADOR REST',
          restSub: 'HTTP · JSON',
          cli: 'ADAPTADOR CLI',
          cliSub: 'argv · stdout',
          sql: 'ADAPTADOR SQL',
          sqlSub: 'Postgres · DAO',
          mq: 'ADAPTADOR MQ',
          mqSub: 'Kafka · eventos',
          note: 'o núcleo não importa HTTP, SQL ou Kafka: conhece só as portas.',
          legendArrow: 'dependência aponta para dentro',
          legendPort: 'porta = interface',
          legendAdapter: 'adaptador = detalhe',
          legendDomain: 'domínio puro'
        }
      : {
          title: 'hexagonal architecture · ports & adapters',
          domain: 'DOMAIN',
          domainSub: 'business rules',
          domainSub2: 'zero I/O',
          portHttp: 'HTTP PORT',
          portCli: 'CLI PORT',
          portSql: 'SQL PORT',
          portMq: 'MQ PORT',
          rest: 'REST ADAPTER',
          restSub: 'HTTP · JSON',
          cli: 'CLI ADAPTER',
          cliSub: 'argv · stdout',
          sql: 'SQL ADAPTER',
          sqlSub: 'Postgres · DAO',
          mq: 'MQ ADAPTER',
          mqSub: 'Kafka · events',
          note: 'the core does not import HTTP, SQL or Kafka: it only knows the ports.',
          legendArrow: 'dependencies point inward',
          legendPort: 'port = interface',
          legendAdapter: 'adapter = detail',
          legendDomain: 'pure domain'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 860 620"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Arquitetura hexagonal: o domínio fica no centro do hexágono, cercado por quatro portas que são interfaces, e quatro adaptadores externos (REST, CLI, SQL e mensageria) com setas âmbar apontando para dentro, mostrando que as dependências apontam para o núcleo'
    : 'Hexagonal architecture: the domain sits at the center of the hexagon, surrounded by four ports that are interfaces, and four external adapters (REST, CLI, SQL and messaging) with amber arrows pointing inward, showing that dependencies point toward the core'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="hex-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="836" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">ALISTAIR COCKBURN · 2005</text>

  <!-- hexágono: fronteira do núcleo -->
  <path
    d="M 620 300 L 525 135 L 335 135 L 240 300 L 335 465 L 525 465 Z"
    fill="currentColor"
    fill-opacity="0.03"
    stroke="currentColor"
    stroke-width="1.2"
    stroke-dasharray="6 5"
    stroke-opacity="0.35"
  />

  <!-- adaptadores externos -->
  <rect x="330" y="52" width="200" height="58" rx="9" fill="currentColor" opacity="0.04" />
  <rect x="330" y="52" width="200" height="58" rx="9" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.65" />
  <text x="430" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.rest}</text>
  <text x="430" y="93" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.restSub}</text>

  <rect x="48" y="272" width="160" height="56" rx="9" fill="currentColor" opacity="0.04" />
  <rect x="48" y="272" width="160" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.65" />
  <text x="128" y="295" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.cli}</text>
  <text x="128" y="312" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.cliSub}</text>

  <rect x="652" y="272" width="160" height="56" rx="9" fill="currentColor" opacity="0.04" />
  <rect x="652" y="272" width="160" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.65" />
  <text x="732" y="295" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.sql}</text>
  <text x="732" y="312" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.sqlSub}</text>

  <rect x="330" y="490" width="200" height="58" rx="9" fill="currentColor" opacity="0.04" />
  <rect x="330" y="490" width="200" height="58" rx="9" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.65" />
  <text x="430" y="514" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.mq}</text>
  <text x="430" y="531" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.mqSub}</text>

  <!-- portas: interfaces na fronteira -->
  <rect x="352" y="160" width="156" height="40" rx="8" fill="currentColor" class={AMBER} opacity="0.06" />
  <rect x="352" y="160" width="156" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" class={AMBER} />
  <text x="430" y="184" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1" fill="currentColor" class={AMBER} font-family="monospace">{T.portHttp}</text>

  <rect x="252" y="280" width="92" height="40" rx="8" fill="currentColor" class={AMBER} opacity="0.06" />
  <rect x="252" y="280" width="92" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" class={AMBER} />
  <text x="298" y="304" text-anchor="middle" font-size="8.5" font-weight="700" letter-spacing="0.5" fill="currentColor" class={AMBER} font-family="monospace">{T.portCli}</text>

  <rect x="512" y="280" width="100" height="40" rx="8" fill="currentColor" class={AMBER} opacity="0.06" />
  <rect x="512" y="280" width="100" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" class={AMBER} />
  <text x="562" y="304" text-anchor="middle" font-size="8.5" font-weight="700" letter-spacing="0.5" fill="currentColor" class={AMBER} font-family="monospace">{T.portSql}</text>

  <rect x="352" y="400" width="156" height="40" rx="8" fill="currentColor" class={AMBER} opacity="0.06" />
  <rect x="352" y="400" width="156" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" class={AMBER} />
  <text x="430" y="424" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1" fill="currentColor" class={AMBER} font-family="monospace">{T.portMq}</text>

  <!-- domínio -->
  <rect x="356" y="252" width="148" height="96" rx="10" fill="currentColor" opacity="0.05" />
  <rect x="356" y="252" width="148" height="96" rx="10" fill="none" stroke="currentColor" stroke-width="1.8" />
  <rect x="356" y="252" width="148" height="3" fill="currentColor" class={AMBER} opacity="0.8" />
  <text x="430" y="288" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.domain}</text>
  <text x="430" y="306" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.domainSub}</text>
  <text x="430" y="322" text-anchor="middle" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.domainSub2}</text>

  <!-- setas de dependência: de fora para dentro -->
  <line x1="430" y1="112" x2="430" y2="154" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#hex-amber)" />
  <line x1="430" y1="488" x2="430" y2="446" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#hex-amber)" />
  <line x1="210" y1="300" x2="246" y2="300" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#hex-amber)" />
  <line x1="650" y1="300" x2="618" y2="300" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#hex-amber)" />

  <text x="430" y="566" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note}</text>

  <!-- legenda -->
  <line x1="60" y1="592" x2="100" y2="592" stroke="currentColor" stroke-width="1.4" class={AMBER} marker-end="url(#hex-amber)" />
  <text x="110" y="596" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.legendArrow}</text>

  <rect x="330" y="586" width="12" height="12" rx="2" fill="currentColor" class={AMBER} opacity="0.08" />
  <rect x="330" y="586" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2" class={AMBER} />
  <text x="348" y="596" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.legendPort}</text>

  <rect x="510" y="586" width="12" height="12" rx="2" fill="currentColor" opacity="0.04" />
  <rect x="510" y="586" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1" opacity="0.65" />
  <text x="528" y="596" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.legendAdapter}</text>

  <rect x="700" y="586" width="12" height="12" rx="2" fill="currentColor" opacity="0.08" />
  <rect x="700" y="586" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.4" />
  <text x="718" y="596" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.legendDomain}</text>
</svg>
