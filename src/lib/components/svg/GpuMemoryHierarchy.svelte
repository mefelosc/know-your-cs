<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'cpu × gpu · onde a memória está',
          meta: 'LATÊNCIA vs LARGURA DE BANDA',
          cpu: 'CPU · LATÊNCIA BAIXA',
          core: 'CORE',
          coreSub: '4-wide · OoO',
          coreSub2: 'branch predictor',
          l1: 'L1 · 48 KB · ~4 ciclos',
          l2: 'L2 · 2 MB por núcleo',
          l2Sub: '~12 ciclos · privado',
          l3: 'L3 · 32 MB compartilhado',
          l3Sub: '~40 ciclos · todos os núcleos',
          dram: 'DRAM',
          dramSub: '~100 ns · 50 GB/s',
          dramSub2: 'fora do chip',
          cpuNote: 'cada núcleo tem cache própria; a L3 é o último nível antes da RAM.',
          gpu: 'GPU · THROUGHPUT',
          smCaption: '40 SMs desenhados · GPUs reais: 80–140 SMs · 1 warp = 32 threads',
          regs: 'REGISTERS',
          regsSub: '~1 ciclo · por thread',
          shared: 'SHARED MEMORY',
          sharedSub: '~20–30 ciclos · 100–228 KB',
          hbm: 'HBM GLOBAL',
          hbmSub: '40–80 GB · ~1–3 TB/s',
          hbmSub2: '~400–800 ciclos escondidos por milhares de warps',
          gpuNote: 'a GPU troca latência por paralelismo: quando uma warp espera a HBM, outra entra.',
          bandwidth: 'LARGURA DE BANDA',
          cpuBar: '50 GB/s',
          gpuBar: '~2.000 GB/s · 40×',
          foot: 'a GPU esconde a latência com milhares de warps; a CPU a evita com cache.',
          aria: 'Comparação entre CPU e GPU. À esquerda, a CPU tem quatro núcleos grandes, cada um com cache L1 de 48 KB e cerca de 4 ciclos, depois uma L2 por núcleo, uma L3 compartilhada e a DRAM a 100 nanossegundos. À direita, a GPU tem 40 SMs desenhados, registradores de cerca de 1 ciclo e shared memory rápida em âmbar, com 20 a 30 ciclos, sobre uma HBM global de alta largura de banda, cerca de 2 terabytes por segundo. Embaixo, barras comparam 50 GB por segundo na CPU com 2.000 GB por segundo na GPU'
        }
      : {
          title: 'cpu × gpu · where memory lives',
          meta: 'LATENCY vs BANDWIDTH',
          cpu: 'CPU · LOW LATENCY',
          core: 'CORE',
          coreSub: '4-wide · OoO',
          coreSub2: 'branch predictor',
          l1: 'L1 · 48 KB · ~4 cycles',
          l2: 'L2 · 2 MB per core',
          l2Sub: '~12 cycles · private',
          l3: 'L3 · 32 MB shared',
          l3Sub: '~40 cycles · all cores',
          dram: 'DRAM',
          dramSub: '~100 ns · 50 GB/s',
          dramSub2: 'off-chip',
          cpuNote: 'each core has its own cache; L3 is the last level before RAM.',
          gpu: 'GPU · THROUGHPUT',
          smCaption: '40 SMs drawn · real GPUs: 80–140 SMs · 1 warp = 32 threads',
          regs: 'REGISTERS',
          regsSub: '~1 cycle · per thread',
          shared: 'SHARED MEMORY',
          sharedSub: '~20–30 cycles · 100–228 KB',
          hbm: 'HBM GLOBAL',
          hbmSub: '40–80 GB · ~1–3 TB/s',
          hbmSub2: '~400–800 cycles hidden by thousands of warps',
          gpuNote: 'the GPU trades latency for parallelism: when one warp waits on HBM, another runs.',
          bandwidth: 'BANDWIDTH',
          cpuBar: '50 GB/s',
          gpuBar: '~2,000 GB/s · 40×',
          foot: 'the GPU hides latency with thousands of warps; the CPU avoids it with caches.',
          aria: 'CPU versus GPU comparison. On the left, the CPU has four big cores, each with a 48 KB L1 cache at about 4 cycles, then a per-core L2, a shared L3 and DRAM at 100 nanoseconds. On the right, the GPU has 40 SMs drawn, registers at about 1 cycle and fast shared memory in amber at 20 to 30 cycles, sitting on a high-bandwidth global HBM of about 2 terabytes per second. At the bottom, bars compare 50 GB per second on the CPU with 2,000 GB per second on the GPU'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const CORES = [
    { x: 36, y: 88, id: '0' },
    { x: 196, y: 88, id: '1' },
    { x: 36, y: 188, id: '2' },
    { x: 196, y: 188, id: '3' }
  ];

  const SMs = Array.from({ length: 40 }, (_, i) => i);
</script>

<svg
  viewBox="0 0 900 620"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="gpu-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="gpu-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  <!-- cpu -->
  <rect x="16" y="46" width="352" height="470" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="70" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.cpu}</text>

  {#each CORES as core}
    <rect x={core.x} y={core.y} width="140" height="92" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.6" />
    <text x={core.x + 70} y={core.y + 24} text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.core} {core.id}</text>
    <text x={core.x + 70} y={core.y + 40} text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.coreSub}</text>
    <text x={core.x + 70} y={core.y + 54} text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.coreSub2}</text>
    <rect x={core.x + 12} y={core.y + 62} width="116" height="20" rx="4" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.35" />
    <text x={core.x + 70} y={core.y + 76} text-anchor="middle" font-size="7" font-weight="700" fill="currentColor" opacity="0.75" font-family="monospace">{T.l1}</text>
  {/each}

  <rect x="36" y="296" width="300" height="44" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="186" y="314" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.l2}</text>
  <text x="186" y="330" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.l2Sub}</text>

  <rect x="36" y="352" width="300" height="44" rx="7" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <text x="186" y="370" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.l3}</text>
  <text x="186" y="386" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.l3Sub}</text>

  <rect x="36" y="408" width="300" height="56" rx="7" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" stroke-dasharray="5 3" />
  <text x="186" y="428" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.dram}</text>
  <text x="186" y="444" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.dramSub}</text>
  <text x="186" y="458" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.dramSub2}</text>

  <line x1="186" y1="296" x2="186" y2="282" stroke="currentColor" stroke-width="1.3" opacity="0.5" marker-end="url(#gpu-arrow)" />
  <line x1="186" y1="352" x2="186" y2="342" stroke="currentColor" stroke-width="1.3" opacity="0.5" marker-end="url(#gpu-arrow)" />
  <line x1="186" y1="408" x2="186" y2="398" stroke="currentColor" stroke-width="1.3" opacity="0.5" marker-end="url(#gpu-arrow)" />

  <text x="32" y="492" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.cpuNote}</text>

  <!-- gpu -->
  <rect x="384" y="46" width="500" height="470" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="400" y="70" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.gpu}</text>

  {#each SMs as i}
    {@const col = i % 8}
    {@const row = Math.floor(i / 8)}
    <rect x={439 + col * 50} y={88 + row * 50} width="40" height="40" rx="4" fill="currentColor" fill-opacity="0.045" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.3" />
    <text x={459 + col * 50} y={111 + row * 50} text-anchor="middle" font-size="7" fill="currentColor" opacity="0.65" font-family="monospace">SM</text>
  {/each}

  <text x="634" y="346" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.smCaption}</text>

  <rect x="424" y="358" width="196" height="40" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1" stroke-opacity="0.5" />
  <text x="522" y="376" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.regs}</text>
  <text x="522" y="391" text-anchor="middle" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.regsSub}</text>

  <rect x="636" y="358" width="228" height="40" rx="7" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.4" />
  <text x="750" y="376" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.shared}</text>
  <text x="750" y="391" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.7" font-family="monospace">{T.sharedSub}</text>

  <line x1="750" y1="398" x2="750" y2="412" stroke="currentColor" stroke-width="1.3" class={AMBER} marker-end="url(#gpu-amber)" />

  <rect x="424" y="412" width="440" height="64" rx="7" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <text x="644" y="436" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.hbm}</text>
  <text x="644" y="452" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.hbmSub}</text>
  <text x="644" y="467" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.hbmSub2}</text>

  <text x="400" y="500" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.gpuNote}</text>

  <!-- comparação -->
  <text x="24" y="534" font-size="8" letter-spacing="1" font-weight="700" fill="currentColor" opacity="0.55" font-family="monospace">{T.bandwidth}</text>
  <text x="24" y="558" font-size="8" font-weight="700" fill="currentColor" font-family="monospace">CPU</text>
  <rect x="120" y="546" width="25" height="14" rx="2" fill="currentColor" opacity="0.3" />
  <text x="156" y="558" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.cpuBar}</text>

  <text x="24" y="582" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">GPU</text>
  <rect x="120" y="570" width="500" height="14" rx="2" fill="currentColor" class={AMBER} opacity="0.6" />
  <text x="630" y="582" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.gpuBar}</text>

  <text x="24" y="606" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.foot}</text>
</svg>
