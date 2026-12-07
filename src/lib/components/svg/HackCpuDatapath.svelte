<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'cpu hack · caminho de dados',
          pc: 'PC',
          pcSub: 'endereço',
          rom: 'ROM',
          romSub: 'instrução',
          decoder: 'Decodificador',
          decoderSub: 'opcode → sinais',
          registers: 'Registradores',
          registersSub: 'A · D',
          alu: 'ULA',
          aluSub: 'soma · lógica',
          ram: 'RAM',
          ramSub: 'dados (M)',
          fetch: 'fetch',
          decode: 'decode',
          execute: 'execute',
          outM: 'outM',
          note: 'o PC aponta para a ROM; o decodificador escolhe a instrução; a ULA lê A e D e devolve o resultado para A, D ou RAM.'
        }
      : {
          title: 'hack cpu · datapath',
          pc: 'PC',
          pcSub: 'address',
          rom: 'ROM',
          romSub: 'instruction',
          decoder: 'Decoder',
          decoderSub: 'opcode → signals',
          registers: 'Registers',
          registersSub: 'A · D',
          alu: 'ALU',
          aluSub: 'add · logic',
          ram: 'RAM',
          ramSub: 'data (M)',
          fetch: 'fetch',
          decode: 'decode',
          execute: 'execute',
          outM: 'outM',
          note: 'the PC points at the ROM; the decoder picks the instruction; the ALU reads A and D and writes the result back to A, D, or RAM.'
        };
</script>

<svg
  viewBox="0 0 720 360"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Caminho de dados de uma CPU estilo Hack: PC, ROM, decodificador, registradores A e D, ULA e RAM, com as fases fetch, decode e execute'
    : 'Datapath of a Hack-style CPU: PC, ROM, decoder, A and D registers, ALU, and RAM, with the fetch, decode, and execute phases'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="hack-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <text x="30" y="44" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <!-- setas da fase -->
  <line x1="118" y1="114" x2="170" y2="114" stroke="currentColor" stroke-width="1.8" marker-end="url(#hack-arrow)" />
  <line x1="290" y1="114" x2="336" y2="114" stroke="currentColor" stroke-width="1.8" marker-end="url(#hack-arrow)" />
  <line x1="456" y1="114" x2="500" y2="114" stroke="currentColor" stroke-width="1.8" marker-end="url(#hack-arrow)" />
  <line x1="575" y1="144" x2="575" y2="206" stroke="currentColor" stroke-width="1.8" marker-end="url(#hack-arrow)" />
  <line x1="500" y1="236" x2="456" y2="236" stroke="currentColor" stroke-width="1.8" marker-end="url(#hack-arrow)" />

  <text x="144" y="106" text-anchor="middle" font-size="9" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">{T.fetch.toUpperCase()}</text>
  <text x="313" y="106" text-anchor="middle" font-size="9" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">{T.decode.toUpperCase()}</text>
  <text x="585" y="180" font-size="9" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">{T.execute.toUpperCase()}</text>
  <text x="478" y="228" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.outM}</text>

  <!-- linha 1: busca e decodificação -->
  <rect x="30" y="84" width="88" height="60" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="74" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" font-family="monospace">{T.pc}</text>
  <text x="74" y="134" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.pcSub}</text>

  <rect x="170" y="84" width="120" height="60" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="230" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" font-family="monospace">{T.rom}</text>
  <text x="230" y="132" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.romSub}</text>

  <rect x="336" y="84" width="120" height="60" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="396" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.decoder}</text>
  <text x="396" y="130" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.decoderSub}</text>

  <rect x="500" y="84" width="150" height="60" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="575" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.registers}</text>
  <text x="575" y="130" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.registersSub}</text>

  <!-- linha 2: execução -->
  <rect x="500" y="206" width="150" height="60" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="575" y="232" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" font-family="monospace">{T.alu}</text>
  <text x="575" y="250" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.aluSub}</text>

  <rect x="336" y="206" width="120" height="60" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="396" y="232" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" font-family="monospace">{T.ram}</text>
  <text x="396" y="250" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.ramSub}</text>

  <text x="360" y="336" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
