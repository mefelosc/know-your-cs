# Taxonomia F0–F7 (desenho bottom-up, 80 tópicos)

## Fase 0 — História e Computabilidade / Phase 0 — History and Computability
Tagline PT: De onde vem a computação e o que significa 'computável'. / EN: Where computing comes from and what 'computable' means.
Milestone PT: 1837 · Babbage — software antes do hardware / EN: 1837 · Babbage — software before hardware

1. `historia-da-computacao` [EXISTE] — História da computação / History of computing
   Porquê: Abre o mapa: do ábaco ao smartphone, cada fase seguinte aprofunda um capítulo daqui.
2. `babbage-ada-motores` [NOVO] — Babbage, Ada e a máquina analítica / Babbage, Ada and the analytical engine
   Porquê: Primeira separação hardware/software da história: programa (cartões) antes do computador existir.
3. `maquinas-turing` [EXISTE] — Máquinas de Turing / Turing machines
   Porquê: O modelo teórico vem antes do ferro: define 'computar' com fita e estados, sem eletrônica.
4. `computabilidade` [EXISTE] — Computabilidade / Computability
   Porquê: Nem tudo se computa: o limite teórico do campo, declarado já no início para guiar o resto.
5. `von-neumann-modelo` [NOVO] — O modelo de von Neumann / The von Neumann model
   Porquê: Programa armazenado: a arquitetura que F2–F7 inteiras assumem como verdade.
6. `transistor-moore` [NOVO] — Transistor e lei de Moore / Transistors and Moore's law
   Porquê: Do relé ao chip: por que o hardware pôde escalar e baratear — base física de tudo.
7. `era-mainframe-pc` [NOVO] — Dos mainframes ao PC / Mainframes to the PC
   Porquê: O computador vira objeto pessoal: contexto social e econômico que justifica Unix, C e SO.
8. `unix-c-historia` [NOVO] — Unix e C / Unix and C
   Porquê: O berço do SO moderno: filosofia 'tudo é arquivo' que a F6 vai dissecar.
9. `internet-web-origens` [NOVO] — Origens da internet e da web / Origins of the internet and the web
   Porquê: ARPANET à web como história (não protocolo): prepara F15 sem antecipar TCP/IP.
10. `comunidade-oss` [EXISTE] — Comunidade open source / OSS community
   Porquê: Fecha a história no presente: software livre como modo de produzir e aprender.

## Fase 1 — Sinais e Lógica Booleana / Phase 1 — Signals and Boolean Logic
Tagline PT: Do mundo físico ao 0/1: a matemática que o hardware obedece. / EN: From the physical world to 0/1: the math hardware obeys.
Milestone PT: 1854 · Boole — a matemática do bit / EN: 1854 · Boole — the mathematics of the bit

1. `sinais-analogico-digital` [NOVO] — Sinais analógicos vs digitais / Analog vs digital signals
   Porquê: O mundo é analógico: digitalizar (discretizar) é o passo zero antes de qualquer bit.
2. `teoria-numeros` [EXISTE] — Teoria dos números (bases) / Number theory (bases)
   Porquê: Binário, octal e hexadecimal: os alfabetos numéricos que F2 e F3 vão manipular.
3. `algebra-booleana` [EXISTE] — Álgebra booleana / Boolean algebra
   Porquê: AND/OR/NOT como álgebra: a lei que cada porta de F2 instancia em silício.
4. `logica-discreta` [EXISTE] — Lógica discreta / Discrete logic
   Porquê: Proposições e inferência: a linguagem de prova usada no resto do curso.
5. `tabelas-verdade` [NOVO] — Tabelas-verdade / Truth tables
   Porquê: Ponte direta booleana→portas: especifica comportamento que F2 vai implementar.
6. `simplificacao-karnaugh` [NOVO] — Simplificação (Karnaugh) / Minimization (Karnaugh)
   Porquê: Menos termos = menos portas: otimizar no papel antes de soldar em F2.
7. `conjuntos-funcoes` [EXISTE] — Conjuntos e funções / Sets and functions
   Porquê: Vocabulário matemático mínimo: função como caixa que F2 vai virar circuito.
8. `amostragem-quantizacao` [NOVO] — Amostragem e quantização / Sampling and quantization
   Porquê: Como som e imagem viram bits: prepara a representação de dados da F3.
9. `relogio-clock-sincronismo` [NOVO] — Clock e sincronismo / Clock and synchronization
   Porquê: O que ordena o tempo nos circuitos: sem clock, F2 sequencial não faz sentido.
10. `combinatoria-inducao` [EXISTE] — Combinatória e indução / Combinatorics and induction
   Porquê: 2^n estados possíveis: conta o espaço que circuitos e códigos precisam cobrir.

## Fase 2 — Circuitos Digitais / Phase 2 — Digital Circuits
Tagline PT: Das portas a um computador funcionando: Nand2Tetris na prática. / EN: From gates to a working computer: Nand2Tetris in practice.
Milestone PT: 1947 · Transistor — a chave que virou lógica / EN: 1947 · Transistor — the switch that became logic

1. `portas-logica` [EXISTE] — Portas lógicas / Logic gates
   Porquê: O átomo do hardware: booleana da F1 virando chave física.
2. `somadores-subtratores` [NOVO] — Somadores e subtratores / Adders and subtractors
   Porquê: Primeira função útil: aritmética construída só com portas.
3. `multiplexadores-decodificadores` [NOVO] — Multiplexadores e decodificadores / Multiplexers and decoders
   Porquê: RoteAR e selecionar sinais: a base do datapath da CPU.
4. `flip-flops-registradores` [NOVO] — Flip-flops e registradores / Flip-flops and registers
   Porquê: O bit com memória: estado nasce aqui, sem isso não há sequencial.
5. `ula-circuitos` [EXISTE] — ULA e circuitos / ALU and circuits
   Porquê: Junta aritmética e lógica: o coração operacional que a CPU vai comandar.
6. `maquinas-estado` [NOVO] — Máquinas de estado / State machines
   Porquê: Controle sequencial: como o circuito 'decide' o próximo passo — prepara a unidade de controle.
7. `memorias-sram-dram` [NOVO] — Memórias SRAM e DRAM / SRAM and DRAM memories
   Porquê: Array de flip-flops vira memória: o outro pilar (dado) ao lado da lógica.
8. `cpu-hack` [EXISTE] — CPU HACK (Nand2Tetris) / HACK CPU (Nand2Tetris)
   Porquê: Milestone construtivo: um computador completo montado de portas — prova de F0–F2.
9. `hardware-software` [EXISTE] — Hardware vs software / Hardware vs software
   Porquê: A fronteira: onde circuito vira instrução — passagem direta para F3/F4.
10. `simuladores-hdl` [NOVO] — Simuladores e HDL / HDL simulators
   Porquê: A ferramenta do projetista digital: descrever hardware em texto (Verilog/Logisim).

## Fase 3 — Representação de Dados / Phase 3 — Data Representation
Tagline PT: Números, texto, mídia: tudo que a CPU enxerga é bit. / EN: Numbers, text, media: everything the CPU sees is bits.
Milestone PT: 1948 · Shannon — tudo é bit / EN: 1948 · Shannon — everything is bits

1. `bits-bytes` [EXISTE] — Bits e bytes / Bits and bytes
   Porquê: A unidade de tudo: o vocabulário que os 9 tópicos seguintes flexionam.
2. `numeros-codigos` [EXISTE] — Números e códigos / Numbers and codes
   Porquê: Hex, BCD, Gray: códigos práticos que circuitos (F2) e CPU (F4) precisam ler.
3. `inteiros-complemento2` [NOVO] — Inteiros e complemento de 2 / Integers and two's complement
   Porquê: Negativos e overflow: por que a soma em hardware 'simplesmente funciona'.
4. `ponto-flutuante-ieee` [NOVO] — Ponto flutuante IEEE / IEEE floating point
   Porquê: Reais aproximados e seus erros clássicos (0.1+0.2): armadilha de toda linguagem.
5. `ascii-unicode` [NOVO] — ASCII e Unicode / ASCII and Unicode
   Porquê: Texto como bytes: do inglês de 7 bits ao emoji — UTF-8 na prática.
6. `tipos-memoria` [EXISTE] — Tipos e layout de memória / Types and memory layout
   Porquê: Tipos de C como bytes alinhados: struct, padding e endianness antes do assembly.
7. `paridade-checksums` [NOVO] — Paridade e checksums / Parity and checksums
   Porquê: Detectar erro com redundância: ideia que redes (F15) e FS (F13) vão reutilizar.
8. `compressao-intro` [NOVO] — Introdução à compressão / Intro to compression
   Porquê: Entropia na prática: tirar redundância em vez de só detectar — fecha com Shannon.
9. `criptografia-informacao` [EXISTE] — Informação e criptografia (Shannon) / Information and cryptography (Shannon)
   Porquê: Medir informação: o fundamento teórico que justifica códigos e compressão acima.
10. `imagens-audio-digital` [NOVO] — Imagens e áudio digital / Digital images and audio
   Porquê: Pixels e amostras: fecha 'tudo é bit' com mídia real antes de entrar na CPU.

## Fase 4 — CPU e Assembly / Phase 4 — CPU and Assembly
Tagline PT: Instruções no silício: comandar hardware com texto. / EN: Instructions in silicon: commanding hardware with text.
Milestone PT: 1974 · Intel 8080 — a CPU que dá para programar / EN: 1974 · Intel 8080 — the CPU you can program

1. `arquitetura` [EXISTE] — Visão geral de arquitetura / Computer architecture overview
   Porquê: O mapa datapath+controle: orienta os 9 tópicos antes do detalhe.
2. `conjunto-instrucoes-isa` [NOVO] — ISA (conjunto de instruções) / ISA (instruction set)
   Porquê: ISA como contrato HW/SW: a fronteira que separa F2 (circuito) de F4 (programa).
3. `assembly-riscv` [EXISTE] — Assembly RISC-V / RISC-V assembly
   Porquê: Ler e escrever assembly real: a habilidade central da fase.
4. `registradores-pilha-chamadas` [NOVO] — Registradores e chamadas / Registers and calling convention
   Porquê: Função vira protocolo (registradores+pilha): como linguagem de alto nível desce ao ferro.
5. `modos-enderecamento` [NOVO] — Modos de endereçamento / Addressing modes
   Porquê: Como a instrução alcança dado e memória: prepara F7 (endereços virtuais).
6. `interrupcoes-excecoes` [NOVO] — Interrupções e exceções / Interrupts and exceptions
   Porquê: A CPU reage ao mundo externo: o gancho de hardware que o SO (F6) vai explorar.
7. `risc-cisc-arm` [EXISTE] — RISC vs CISC vs ARM / RISC vs CISC vs ARM
   Porquê: Filosofias de ISA comparadas: por que RISC-V aqui e x86/ARM no mundo real.
8. `syscall-abi` [NOVO] — Syscalls e ABI / Syscalls and ABI
   Porquê: A porta de entrada do kernel: ponte direta F4→F6.
9. `codigo-maquina-encoding` [NOVO] — Codificação em código de máquina / Machine code encoding
   Porquê: Instrução também é bit: fecha o ciclo com F3 (decodificar é interpretar bytes).
10. `microarquitetura-intro` [NOVO] — Intro à microarquitetura / Intro to microarchitecture
   Porquê: Single-cycle no papel: como o HW executa a instrução — prepara pipeline (F5).

## Fase 5 — Performance / Phase 5 — Performance
Tagline PT: Cache, pipeline, medição: velocidade mora aqui. / EN: Cache, pipeline, measure: speed lives here.
Milestone PT: 2004 · Fim do clock crescente — meça antes de chutar / EN: 2004 · End of frequency scaling — measure before guessing

1. `big-o` [EXISTE] — Notação Big-O / Big-O notation
   Porquê: Medir o algoritmo antes da máquina: custo assintótico precede benchmark.
2. `memoria-cache` [EXISTE] — Memória cache / Cache memory
   Porquê: Localidade é o gargalo nº 1: por que layout de dado (F3) decide velocidade.
3. `pipeline-paralelismo` [EXISTE] — Pipeline e paralelismo (ILP) / Pipeline and parallelism (ILP)
   Porquê: Alternativa ao clock maior: executar instruções sobrepostas — continuação da microarquitetura.
4. `hierarquia-memoria` [NOVO] — Hierarquia de memória / Memory hierarchy
   Porquê: Do registrador ao disco em latências: os números que todo otimização consulta.
5. `benchmark-profiling` [NOVO] — Benchmark e profiling / Benchmarking and profiling
   Porquê: Medir de verdade: método antes de otimizar — sem isso, F5 é achismo.
6. `predicao-desvios` [NOVO] — Predição de desvios / Branch prediction
   Porquê: O custo do 'if': bolhas do pipeline explicadas pelo comportamento do programa.
7. `paralelismo-simd` [NOVO] — Paralelismo SIMD/vetorial / SIMD/vector parallelism
   Porquê: Dado paralelo: a ideia que a GPU (F18) vai levar ao extremo.
8. `otimizacao-compilador` [NOVO] — Otimização de compilador / Compiler optimization
   Porquê: -O2 e inlining: software extraindo performance do hardware — ponte para F9 toolchain.
9. `recorrencias-series` [EXISTE] — Recorrências e séries / Recurrences and series
   Porquê: A conta do custo: somas e recorrências que transformam código em número.
10. `energy-power-wall` [NOVO] — Power wall e multicore / Power wall and multicore
   Porquê: Por que o clock parou (fim de Dennard): justifica threads e concorrência (F8).

## Fase 6 — SO e Kernel / Phase 6 — OS and Kernel
Tagline PT: Processos e syscalls: o kernel como gerente. / EN: Processes and syscalls: the kernel as manager.
Milestone PT: 1969 · Unix — quase tudo é arquivo / EN: 1969 · Unix — almost everything is a file

1. `terminal-git` [EXISTE] — Terminal e git / Terminal and git
   Porquê: O shell é a boca do SO: opera o sistema antes de estudá-lo por dentro.
2. `shell-scripting` [EXISTE] — Shell scripting / Shell scripting
   Porquê: Automatizar o SO na linguagem dele: o primeiro 'programar o sistema'.
3. `chamadas-sistema` [NOVO] — Chamadas de sistema / System calls
   Porquê: A API do kernel: o conceito que organiza boot, processos e IPC abaixo.
4. `boot-kernel` [EXISTE] — Boot e kernel / Boot and kernel
   Porquê: Do botão ao primeiro processo: como a máquina acorda e entrega o comando.
5. `so-processos` [EXISTE] — Processos do SO / OS processes
   Porquê: A abstração central: programa em execução isolado — base de F7 e F8.
6. `escalonamento` [EXISTE] — Escalonamento / Scheduling
   Porquê: Quem usa a CPU e quando: justiça e prioridade sobre o recurso escasso.
7. `ipc-sinais` [EXISTE] — IPC e sinais / IPC and signals
   Porquê: Processos conversam: pipes, sinais e o embrião da concorrência.
8. `drivers-modulos` [NOVO] — Drivers e módulos / Drivers and modules
   Porquê: O kernel fala com o ferro: fecha o ciclo com F2/F4 (interrupções viram serviço).
9. `linux-admin` [EXISTE] — Administração Linux / Linux administration
   Porquê: Operar o sistema real: usuários, permissões, pacotes — SO como ofício.
10. `instalacao-ambiente` [EXISTE] — Instalação do ambiente / Environment setup
   Porquê: A oficina: VM/Linux/ferramentas prontas para mexer no sistema de verdade.

## Fase 7 — Memória Virtual / Phase 7 — Virtual Memory
Tagline PT: Cada processo acha que é dono da máquina. / EN: Every process thinks it owns the machine.
Milestone PT: 1961 · Atlas — a ilusão da memória infinita / EN: 1961 · Atlas — the illusion of infinite memory

1. `gerenciamento-memoria` [EXISTE] — Gerenciamento de memória / Memory management
   Porquê: O mapa da fase: alocação e o problema que a virtualização resolve.
2. `enderecos-fisicos-virtuais` [NOVO] — Endereços físicos vs virtuais / Physical vs virtual addresses
   Porquê: A ilusão central: dois espaços de endereço, uma RAM — ideia-mãe dos 8 seguintes.
3. `paginacao-segmentacao` [NOVO] — Paginação e segmentação / Paging and segmentation
   Porquê: O mecanismo da ilusão: tabelas de páginas traduzindo cada acesso.
4. `tlb-traducao` [NOVO] — TLB e custo de tradução / TLB and translation cost
   Porquê: Traduzir tudo custa caro: cache de tradução (eco direto da F5).
5. `swap-demand-paging` [NOVO] — Swap e paginação por demanda / Swap and demand paging
   Porquê: Disco como extensão da RAM: preguiça (só carrega o tocado) como estratégia.
6. `mmap-arquivos` [NOVO] — mmap e arquivos mapeados / mmap and mapped files
   Porquê: Arquivo e memória são a mesma coisa: ponte direta para FS (F13).
7. `protecao-isolamento` [NOVO] — Proteção e isolamento / Protection and isolation
   Porquê: Por que um processo não mata o outro: a MMU como segurança — prepara F8 e F16.
8. `alocadores-malloc` [NOVO] — Alocadores e malloc / Allocators and malloc
   Porquê: O heap em espaço virtual: fragmentação e arenas antes do GC.
9. `garbage-collection` [NOVO] — Garbage collection / Garbage collection
   Porquê: Gerência automática: fecha com linguagens (F10) — tradeoff pausa vs controle.
10. `copy-on-write-fork` [NOVO] — Copy-on-write e fork / Copy-on-write and fork
   Porquê: Eficiência via preguiça: compartilha até escrever — prepara processos (F8).
