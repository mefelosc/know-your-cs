<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          cpu: 'CPU',
          uc: 'UC',
          ula: 'ULA',
          regs: 'Registradores',
          ram: 'Memória RAM',
          ramSub: 'guarda o que está em uso',
          io: 'Entrada / Saída',
          ioSub: 'teclado, tela, disco, rede',
          bus: 'barramentos',
          addr: 'endereço',
          data: 'dados',
          ctrl: 'controle',
          note: 'a CPU pergunta, a memória responde, a E/S entrega o mundo'
        }
      : {
          cpu: 'CPU',
          uc: 'CU',
          ula: 'ALU',
          regs: 'Registers',
          ram: 'RAM memory',
          ramSub: 'holds what is in use',
          io: 'Input / Output',
          ioSub: 'keyboard, screen, disk, network',
          bus: 'buses',
          addr: 'address',
          data: 'data',
          ctrl: 'control',
          note: 'the CPU asks, memory answers, I/O delivers the world'
        };
</script>

<svg
  viewBox="0 0 640 320"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Diagrama dos barramentos de endereço, dados e controle ligando CPU, memória RAM e entrada e saída'
    : 'Diagram of the address, data, and control buses linking CPU, RAM memory, and input/output'}
>
  <title>{locale === 'pt' ? 'CPU, RAM e E/S ligadas por três barramentos' : 'CPU, RAM, and I/O linked by three buses'}</title>
  <defs>
    <marker id="cpuio-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <!-- CPU -->
  <rect x="24" y="28" width="210" height="142" rx="14" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="129" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" font-family="monospace">{T.cpu}</text>
  <rect x="40" y="62" width="178" height="28" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.7" />
  <text x="129" y="81" text-anchor="middle" font-size="12" fill="currentColor" font-family="monospace">{T.uc}</text>
  <rect x="40" y="96" width="178" height="28" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.7" />
  <text x="129" y="115" text-anchor="middle" font-size="12" fill="currentColor" font-family="monospace">{T.ula}</text>
  <rect x="40" y="130" width="178" height="28" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.7" />
  <text x="129" y="149" text-anchor="middle" font-size="12" fill="currentColor" font-family="monospace">{T.regs}</text>

  <!-- RAM -->
  <rect x="406" y="28" width="210" height="100" rx="14" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="511" y="56" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" font-family="monospace">{T.ram}</text>
  <text x="511" y="78" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.65" font-family="monospace">{T.ramSub}</text>
  <rect x="432" y="90" width="158" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45" />
  <line x1="474" y1="90" x2="474" y2="110" stroke="currentColor" stroke-width="1" opacity="0.45" />
  <line x1="516" y1="90" x2="516" y2="110" stroke="currentColor" stroke-width="1" opacity="0.45" />
  <line x1="548" y1="90" x2="548" y2="110" stroke="currentColor" stroke-width="1" opacity="0.45" />

  <!-- Entrada / Saída -->
  <rect x="406" y="244" width="210" height="56" rx="14" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="511" y="268" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" font-family="monospace">{T.io}</text>
  <text x="511" y="288" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.65" font-family="monospace">{T.ioSub}</text>

  <!-- Barramentos -->
  <text x="320" y="184" text-anchor="middle" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.6" font-family="monospace">{T.bus.toUpperCase()}</text>
  <line x1="80" y1="196" x2="580" y2="196" stroke="currentColor" stroke-width="2" opacity="0.75" />
  <line x1="80" y1="212" x2="580" y2="212" stroke="currentColor" stroke-width="3" class="text-amber-600 dark:text-amber-400" />
  <line x1="80" y1="228" x2="580" y2="228" stroke="currentColor" stroke-width="2" opacity="0.75" stroke-dasharray="7 5" />

  <!-- ligações verticais: CPU desce até os três barramentos -->
  <line x1="129" y1="170" x2="129" y2="196" stroke="currentColor" stroke-width="1.5" opacity="0.7" />
  <line x1="150" y1="170" x2="150" y2="212" stroke="currentColor" stroke-width="1.5" opacity="0.7" />
  <line x1="171" y1="170" x2="171" y2="228" stroke="currentColor" stroke-width="1.5" opacity="0.7" />

  <!-- RAM desce até endereço e dados -->
  <line x1="474" y1="128" x2="474" y2="196" stroke="currentColor" stroke-width="1.5" opacity="0.7" />
  <line x1="504" y1="128" x2="504" y2="212" stroke="currentColor" stroke-width="1.5" opacity="0.7" />

  <!-- E/S sobe até dados e controle -->
  <line x1="454" y1="244" x2="454" y2="212" stroke="currentColor" stroke-width="1.5" opacity="0.7" />
  <line x1="484" y1="244" x2="484" y2="228" stroke="currentColor" stroke-width="1.5" opacity="0.7" />

  <!-- rótulos dos barramentos, à direita e fora das caixas -->
  <text x="72" y="192" text-anchor="end" font-size="9" fill="currentColor" font-family="monospace">{T.addr}</text>
  <text x="72" y="208" text-anchor="end" font-size="9" fill="currentColor" font-family="monospace">{T.data}</text>
  <text x="72" y="224" text-anchor="end" font-size="9" fill="currentColor" font-family="monospace">{T.ctrl}</text>

  <text x="320" y="316" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.65" font-family="monospace">{T.note}</text>
</svg>
