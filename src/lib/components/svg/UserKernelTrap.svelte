<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'modo usuário ↔ modo kernel: a syscall read()',
          user: 'MODO USUÁRIO · RING 3',
          kernel: 'MODO KERNEL · RING 0',
          app: 'app / main.c',
          appSub: 'read(fd, buf, n)',
          libc: 'libc',
          libcSub: 'prepara os argumentos',
          ecall: 'ecall / syscall',
          ecallSub: 'instrução privilegiada',
          ret: 'PC de retorno',
          retSub: 'volta à linha seguinte',
          handler: 'trap handler',
          handlerSub: 'stvec · salva registros',
          table: 'tabela de syscalls',
          tableSub: '63 → read',
          driver: 'driver do dispositivo',
          driverSub: 'lê disco ou teclado',
          buffer: 'buffer do kernel',
          bufferSub: 'copia para o usuário',
          boundary: 'fronteira de privilégio',
          trap: 'trap',
          sret: 'retorno (sret)',
          userNote: 'a aplicação não vê o hardware: só vê a função read() da libc.',
          kernelNote: 'read = 63 no RISC-V · a7 leva o número e a0–a2 os argumentos.',
          kernelNote2: 'o handler roda no stack do kernel, não no stack da aplicação.',
          note: 'a troca é atômica: o hardware salva o PC, muda para o kernel e desvia para o handler.'
        }
      : {
          title: 'user mode ↔ kernel mode: the read() syscall',
          user: 'USER MODE · RING 3',
          kernel: 'KERNEL MODE · RING 0',
          app: 'app / main.c',
          appSub: 'read(fd, buf, n)',
          libc: 'libc',
          libcSub: 'sets up the arguments',
          ecall: 'ecall / syscall',
          ecallSub: 'privileged instruction',
          ret: 'return PC',
          retSub: 'back to the next line',
          handler: 'trap handler',
          handlerSub: 'stvec · saves registers',
          table: 'syscall table',
          tableSub: '63 → read',
          driver: 'device driver',
          driverSub: 'reads disk or keyboard',
          buffer: 'kernel buffer',
          bufferSub: 'copies to the user',
          boundary: 'privilege boundary',
          trap: 'trap',
          sret: 'return (sret)',
          userNote: 'the app never touches hardware: it only calls libc read().',
          kernelNote: 'read = 63 on RISC-V · a7 holds the number, a0–a2 the arguments.',
          kernelNote2: 'the handler runs on the kernel stack, not the application stack.',
          note: 'the switch is atomic: hardware saves the PC, enters the kernel, and jumps to the handler.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';

  const KERNEL_BOXES = [
    { x: 44, title: T.handler, sub: T.handlerSub },
    { x: 224, title: T.table, sub: T.tableSub },
    { x: 404, title: T.driver, sub: T.driverSub },
    { x: 564, title: T.buffer, sub: T.bufferSub }
  ];
</script>

<svg
  viewBox="0 0 760 540"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Fronteira entre modo usuário e modo kernel: a aplicação chama read() da libc, a instrução ecall dispara um trap, o handler do kernel consulta a tabela de syscalls, o driver preenche o buffer e a execução retorna ao modo usuário'
    : 'Boundary between user mode and kernel mode: the application calls libc read(), the ecall instruction traps into the kernel, the handler consults the syscall table, the driver fills the buffer, and execution returns to user mode'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="ukt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="ukt-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <!-- modo usuário -->
  <rect x="24" y="52" width="712" height="150" rx="12" fill="currentColor" opacity="0.03" />
  <rect x="24" y="52" width="712" height="150" rx="12" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.5" />
  <text x="40" y="76" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.user}</text>

  <rect x="44" y="92" width="150" height="64" rx="8" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="58" y="116" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.app}</text>
  <text x="58" y="134" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.appSub}</text>

  <rect x="224" y="92" width="150" height="64" rx="8" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="238" y="116" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.libc}</text>
  <text x="238" y="134" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.libcSub}</text>

  <rect x="404" y="92" width="130" height="64" rx="8" fill="currentColor" class={AMBER} opacity="0.08" />
  <rect x="404" y="92" width="130" height="64" rx="8" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="418" y="116" font-size="10.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.ecall}</text>
  <text x="418" y="134" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.ecallSub}</text>

  <rect x="564" y="92" width="150" height="64" rx="8" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.55" />
  <text x="578" y="116" font-size="10" font-weight="700" fill="currentColor" opacity="0.8" font-family="monospace">{T.ret}</text>
  <text x="578" y="133" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.retSub}</text>

  <line x1="194" y1="124" x2="218" y2="124" stroke="currentColor" stroke-width="1.5" opacity="0.5" marker-end="url(#ukt-arrow)" />
  <line x1="374" y1="124" x2="398" y2="124" stroke="currentColor" stroke-width="1.8" class={AMBER} marker-end="url(#ukt-amber)" />

  <text x="40" y="188" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.userNote}</text>

  <!-- fronteira -->
  <line x1="24" y1="232" x2="736" y2="232" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.4" />
  <text x="380" y="226" text-anchor="middle" font-size="8" letter-spacing="1" fill="currentColor" opacity="0.45" font-family="monospace">{T.boundary.toUpperCase()}</text>

  <!-- ecall desce e entra no handler -->
  <path d="M 469 156 L 469 284 L 120 284 L 120 292" fill="none" stroke="currentColor" stroke-width="2" class={AMBER} marker-end="url(#ukt-amber)" />
  <text x="420" y="270" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.trap}</text>

  <!-- modo kernel -->
  <rect x="24" y="252" width="712" height="220" rx="12" fill="currentColor" opacity="0.03" />
  <rect x="24" y="252" width="712" height="220" rx="12" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.5" />
  <text x="40" y="276" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.kernel}</text>

  {#each KERNEL_BOXES as box}
    <rect x={box.x} y="292" width="150" height="76" rx="8" fill="none" stroke="currentColor" stroke-width="1.6" />
    <text x={box.x + 12} y="316" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{box.title}</text>
    <text x={box.x + 12} y="334" font-size="7.8" fill="currentColor" opacity="0.55" font-family="monospace">{box.sub}</text>
  {/each}

  <line x1="194" y1="330" x2="218" y2="330" stroke="currentColor" stroke-width="1.5" marker-end="url(#ukt-arrow)" />
  <line x1="374" y1="330" x2="398" y2="330" stroke="currentColor" stroke-width="1.5" marker-end="url(#ukt-arrow)" />
  <line x1="534" y1="330" x2="558" y2="330" stroke="currentColor" stroke-width="1.5" marker-end="url(#ukt-arrow)" />

  <!-- retorno ao modo usuário -->
  <path d="M 639 292 L 639 160" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} marker-end="url(#ukt-amber)" />
  <text x="648" y="222" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.sret}</text>

  <text x="40" y="400" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.kernelNote}</text>
  <text x="40" y="416" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.kernelNote2}</text>

  <text x="380" y="512" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note}</text>
</svg>
