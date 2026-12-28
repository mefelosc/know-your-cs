<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  $: T =
    locale === 'pt'
      ? {
          title: 'teorema cap + pacelc',
          cap: 'CAP · A PARTIÇÃO OBRIGA UMA ESCOLHA',
          consistency: 'CONSISTÊNCIA',
          availability: 'DISPONIBILIDADE',
          partition: 'PARTIÇÃO',
          choose: 'partição',
          chooseSub: 'escolha: C ou A',
          cp: 'CP',
          ap: 'AP',
          cpNote: 'CP: recusa escritas na minoria para não divergir.',
          apNote: 'AP: aceita escritas e converge depois (conflitos).',
          capNote: 'P é o gatilho: sem partição, o CAP não decide.',
          pacelc: 'PACELC · O CUSTO FORA DA PARTIÇÃO',
          ifP: 'SE P · PARTIÇÃO',
          pCell: 'consistência primeiro',
          pCellSub: 'recusa escrita na minoria',
          aCell: 'disponibilidade primeiro',
          aCellSub: 'aceita e converge depois',
          elseLabel: 'SENÃO · E · NORMAL',
          ecCell: 'consistência > latência',
          ecCellSub: 'espera réplicas',
          elCell: 'latência > consistência',
          elCellSub: 'responde local, converge',
          raftSpanner: 'Raft · Spanner',
          dynamo: 'Dynamo · Cassandra',
          spanner: 'Spanner · etcd',
          formula: 'PACELC = P ? (A vs C) : (L vs C)',
          formulaSub: 'partição muda a pergunta; fora dela, o custo é latência.',
          note1: 'CP/EC pagam latência para não divergir.',
          note2: 'AP/EL respondem rápido e convergem depois.',
          note3: 'o E explica por que o Spanner é lento mesmo sem falha.',
          foot1: 'CAP vale durante a partição; PACELC estende a análise para a operação normal.',
          foot2: 'consistência forte custa coordenação; disponibilidade total aceita divergência temporária.'
        }
      : {
          title: 'cap theorem + pacelc',
          cap: 'CAP · A PARTITION FORCES A CHOICE',
          consistency: 'CONSISTENCY',
          availability: 'AVAILABILITY',
          partition: 'PARTITION',
          choose: 'partition',
          chooseSub: 'choice: C or A',
          cp: 'CP',
          ap: 'AP',
          cpNote: 'CP: rejects writes on the minority to avoid divergence.',
          apNote: 'AP: accepts writes and converges later (conflicts).',
          capNote: 'P is the trigger: without a partition, CAP does not decide.',
          pacelc: 'PACELC · THE COST OUTSIDE A PARTITION',
          ifP: 'IF P · PARTITION',
          pCell: 'consistency first',
          pCellSub: 'rejects writes on the minority',
          aCell: 'availability first',
          aCellSub: 'accepts and converges later',
          elseLabel: 'ELSE · E · NORMAL',
          ecCell: 'consistency > latency',
          ecCellSub: 'waits for replicas',
          elCell: 'latency > consistency',
          elCellSub: 'answers local, converges',
          raftSpanner: 'Raft · Spanner',
          dynamo: 'Dynamo · Cassandra',
          spanner: 'Spanner · etcd',
          formula: 'PACELC = P ? (A vs C) : (L vs C)',
          formulaSub: 'partition changes the question; outside it, the cost is latency.',
          note1: 'CP/EC pay latency to avoid divergence.',
          note2: 'AP/EL answer fast and converge later.',
          note3: 'the E explains why Spanner is slow even without a failure.',
          foot1: 'CAP applies during a partition; PACELC extends the analysis to normal operation.',
          foot2: 'strong consistency costs coordination; full availability accepts temporary divergence.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 900 600"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Teorema CAP e PACELC: à esquerda, o triângulo entre consistência, disponibilidade e partição mostra que a partição força escolher CP ou AP, com as arestas e os selos em âmbar. À direita, a matriz PACELC repete a escolha durante a partição (CP com Raft e Spanner, AP com Dynamo e Cassandra) e mostra que, sem partição, a disputa é entre latência e consistência (EC para Spanner, EL para Dynamo)'
    : 'CAP theorem and PACELC: on the left, the triangle between consistency, availability and partition shows that a partition forces a choice between CP or AP, with the edges and labels in amber. On the right, the PACELC matrix repeats the choice during a partition (CP with Raft and Spanner, AP with Dynamo and Cassandra) and shows that without a partition the trade-off is between latency and consistency (EC for Spanner, EL for Dynamo)'}
>
  <title>{T.title}</title>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{locale === 'pt' ? 'P → C ou A · SENÃO → L ou C' : 'P → C or A · ELSE → L or C'}</text>

  <!-- painel CAP -->
  <rect x="16" y="48" width="414" height="452" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="72" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.cap}</text>

  <line x1="216" y1="150" x2="350" y2="370" stroke="currentColor" stroke-width="1.3" opacity="0.45" />
  <line x1="216" y1="150" x2="82" y2="370" stroke="currentColor" stroke-width="1.6" class={AMBER} opacity="0.8" />
  <line x1="82" y1="370" x2="350" y2="370" stroke="currentColor" stroke-width="1.6" class={AMBER} opacity="0.8" />

  <circle cx="216" cy="150" r="24" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4" />
  <text x="216" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">C</text>
  <text x="216" y="112" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="0.8" fill="currentColor" font-family="monospace">{T.consistency}</text>

  <circle cx="350" cy="370" r="24" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4" />
  <text x="350" y="375" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">A</text>
  <text x="350" y="408" text-anchor="middle" font-size="8.5" font-weight="700" letter-spacing="0.6" fill="currentColor" font-family="monospace">{T.availability}</text>

  <circle cx="82" cy="370" r="24" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.8" />
  <text x="82" y="375" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">P</text>
  <text x="82" y="408" text-anchor="middle" font-size="8.5" font-weight="700" letter-spacing="0.6" fill="currentColor" class={AMBER} font-family="monospace">{T.partition}</text>

  <text x="216" y="290" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.choose}</text>
  <text x="216" y="306" text-anchor="middle" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.chooseSub}</text>

  <text x="128" y="254" text-anchor="end" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.cp}</text>
  <text x="216" y="352" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.ap}</text>

  <text x="32" y="440" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.cpNote}</text>
  <text x="32" y="456" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.apNote}</text>
  <text x="32" y="478" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.capNote}</text>

  <!-- painel PACELC -->
  <rect x="430" y="48" width="454" height="452" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="446" y="72" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.pacelc}</text>

  <text x="446" y="98" font-size="8" letter-spacing="0.8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.ifP}</text>

  <rect x="446" y="106" width="212" height="106" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.05" stroke="currentColor" stroke-width="1.2" />
  <text x="458" y="128" font-size="12" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">CP</text>
  <text x="458" y="146" font-size="8" fill="currentColor" font-family="monospace">{T.pCell}</text>
  <text x="458" y="160" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.pCellSub}</text>
  <text x="458" y="194" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.raftSpanner}</text>

  <rect x="666" y="106" width="202" height="106" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" />
  <text x="678" y="128" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">AP</text>
  <text x="678" y="146" font-size="8" fill="currentColor" font-family="monospace">{T.aCell}</text>
  <text x="678" y="160" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.aCellSub}</text>
  <text x="678" y="194" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.dynamo}</text>

  <text x="446" y="236" font-size="8" letter-spacing="0.8" font-weight="700" fill="currentColor" opacity="0.6" font-family="monospace">{T.elseLabel}</text>

  <rect x="446" y="244" width="212" height="106" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" />
  <text x="458" y="266" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">EC</text>
  <text x="458" y="284" font-size="8" fill="currentColor" font-family="monospace">{T.ecCell}</text>
  <text x="458" y="298" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.ecCellSub}</text>
  <text x="458" y="332" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.spanner}</text>

  <rect x="666" y="244" width="202" height="106" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" />
  <text x="678" y="266" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">EL</text>
  <text x="678" y="284" font-size="8" fill="currentColor" font-family="monospace">{T.elCell}</text>
  <text x="678" y="298" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.elCellSub}</text>
  <text x="678" y="332" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.dynamo}</text>

  <rect x="446" y="364" width="422" height="48" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.06" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" />
  <text x="657" y="386" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.formula}</text>
  <text x="657" y="402" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.formulaSub}</text>

  <text x="446" y="432" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="446" y="448" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>
  <text x="446" y="468" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.note3}</text>

  <text x="450" y="524" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.foot1}</text>
  <text x="450" y="542" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.foot2}</text>
</svg>
