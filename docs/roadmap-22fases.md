# Roadmap 22 fases (F0–F21) — bottom-up, estilo NotebookLM expandido

> Plano aprovado pelo dono em 2026-09-08: 22 fases x 10 tópicos = 220 tópicos,
> do ábaco à IA em produção. Este arquivo é o ÍNDICE do plano; o detalhe vive em:
> - `docs/taxonomia-f0-f7.md` (gerado deste índice, completo),
> - `docs/taxonomia-f8-f15.md` (desenho do subagente, 59 JÁ EXISTE + 21 NOVO),
> - `docs/taxonomia-f16-f21.md` (desenho do subagente, 13 JÁ EXISTE + 47 NOVO).

Regras de execução: 1 tópico = 1 commit verde (npm test + svelte-check + build +
HTTP 200 em toda mídia nova + preview). Novos tópicos entram no currículo vivo junto
com a fase (cobertura exata fase↔currículo); obsoletos saem em commits de remoção no fim.
`data/curriculum.{pt,en}.json` segue GERADO via `tools/apply_curriculum.py`.

## Fases (22)

| Fase | Nome PT | Milestone | Tópicos (10) |
|------|---------|-----------|--------------|
| Fase 0 — História e Computabilidade | De onde vem a computação e o que significa 'computável'. | 1837 · Babbage — software antes do hardware | historia-da-computacao, babbage-ada-motores, maquinas-turing, computabilidade, von-neumann-modelo, transistor-moore, era-mainframe-pc, unix-c-historia, internet-web-origens, comunidade-oss |
| Fase 1 — Sinais e Lógica Booleana | Do mundo físico ao 0/1: a matemática que o hardware obedece. | 1854 · Boole — a matemática do bit | sinais-analogico-digital, teoria-numeros, algebra-booleana, logica-discreta, tabelas-verdade, simplificacao-karnaugh, conjuntos-funcoes, amostragem-quantizacao, relogio-clock-sincronismo, combinatoria-inducao |
| Fase 2 — Circuitos Digitais | Das portas a um computador funcionando: Nand2Tetris na prática. | 1947 · Transistor — a chave que virou lógica | portas-logica, somadores-subtratores, multiplexadores-decodificadores, flip-flops-registradores, ula-circuitos, maquinas-estado, memorias-sram-dram, cpu-hack, hardware-software, simuladores-hdl |
| Fase 3 — Representação de Dados | Números, texto, mídia: tudo que a CPU enxerga é bit. | 1948 · Shannon — tudo é bit | bits-bytes, numeros-codigos, inteiros-complemento2, ponto-flutuante-ieee, ascii-unicode, tipos-memoria, paridade-checksums, compressao-intro, criptografia-informacao, imagens-audio-digital |
| Fase 4 — CPU e Assembly | Instruções no silício: comandar hardware com texto. | 1974 · Intel 8080 — a CPU que dá para programar | arquitetura, conjunto-instrucoes-isa, assembly-riscv, registradores-pilha-chamadas, modos-enderecamento, interrupcoes-excecoes, risc-cisc-arm, syscall-abi, codigo-maquina-encoding, microarquitetura-intro |
| Fase 5 — Performance | Cache, pipeline, medição: velocidade mora aqui. | 2004 · Fim do clock crescente — meça antes de chutar | big-o, memoria-cache, pipeline-paralelismo, hierarquia-memoria, benchmark-profiling, predicao-desvios, paralelismo-simd, otimizacao-compilador, recorrencias-series, energy-power-wall |
| Fase 6 — SO e Kernel | Processos e syscalls: o kernel como gerente. | 1969 · Unix — quase tudo é arquivo | terminal-git, shell-scripting, chamadas-sistema, boot-kernel, so-processos, escalonamento, ipc-sinais, drivers-modulos, linux-admin, instalacao-ambiente |
| Fase 7 — Memória Virtual | Cada processo acha que é dono da máquina. | 1961 · Atlas — a ilusão da memória infinita | gerenciamento-memoria, enderecos-fisicos-virtuais, paginacao-segmentacao, tlb-traducao, swap-demand-paging, mmap-arquivos, protecao-isolamento, alocadores-malloc, garbage-collection, copy-on-write-fork |
| Fase 8 — Processos e Concorrência | ver docs/taxonomia | multithread correto com pools e travas | so-processos, chamadas-sistema-fork-exec, escalonamento, ipc-sinais, sincronizacao-locks, concorrencia, deadlock-livelock, concorrencia-linguagens, paralelismo-smp, virtualizacao-containers |
| Fase 9 — Toolchain e ELF | ver docs/taxonomia | ligar um binário manualmente | sintaxe-gramaticas, interpretadores-ast, bytecode-vm, compiladores, linker-loader-elf, build-make-cmake, debug-erros, perfilamento-otimizacao, ferramentas-dsl, cicd-deploy |
| Fase 10 — Paradigmas de Programação | ver docs/taxonomia | mesmo domínio em OO e funcional | paradigmas, orientacao-objetos, funcional-avancado, programacao-logica, sistemas-tipos, genericidade-traits, tratamento-erros, design-patterns, metaprogramacao-macros, clean-code |
| Fase 11 — Discreta e Autômatos | ver docs/taxonomia | provar um limite (bombeamento/redução) | logica-discreta, automatos, linguagens-regulares, gramaticas-livres, maquinas-turing, computabilidade, indecidibilidade, complexidade-pnp, np-completude, criptografia-informacao |
| Fase 12 — Estruturas de Dados e Algoritmos | ver docs/taxonomia | grafos e DP com Big-O justificada | big-o, recursao, estruturas-essenciais, two-pointers, ordenacao-grafos, hash-dinamica, arvores-heaps, algoritmos-strings, grafos-avancados, dp-greedy |
| Fase 13 — Sistemas de Arquivos | ver docs/taxonomia | caminho write→disco e recovery | disco-particoes, sistemas-arquivos, journaling-recuperacao, permissoes-acesso, armazenamento-indices, boot-kernel, shell-scripting, linux-admin, replicacao-backup, armazenamento-distribuido |
| Fase 14 — Bancos de Dados | ver docs/taxonomia | domínio normalizado + plano do otimizador | modelagem, normalizacao, sql-basico, sql-avancado, indices-otimizacao, otimizador-consultas, transacoes-nosql, nosql-documento, replicacao-sharding, engenharia-dados |
| Fase 15 — Redes | ver docs/taxonomia | rastrear um fetch DNS→TCP→TLS→HTTP | modelos-osi, ip-subredes, roteamento-bgp, tcp-udp, redes-tcp-dns, redes-http, tls-certificados, sockets-pratica, websocket-grpc, cdn-edge |
| Fase 16 — Engenharia de Software e Segurança Aplicada | ver docs/taxonomia | serviço com threat model e pipeline seguro | arquitetura-software, system-design, design-patterns-avancado, testes-mutuacao, refatoracao-legado, criptografia-informacao, cripto-aplicada-tls, seguranca-software, pentest-red-team, resposta-incidentes |
| Fase 17 — Distribuídos e Nuvem em Produção | ver docs/taxonomia | serviço multi-réplica zero-downtime | distribuidos, consenso-raft, replicacao-consistencia, mensageria-streaming, transacoes-saga, kubernetes-basico, service-mesh-observabilidade, nuvem-multi-regiao, chaos-resiliencia, capstone-plataforma |
| Fase 18 — Aceleradores: GPU, TPU e CUDA | ver docs/taxonomia | kernel CUDA com speedup medido | arquitetura-gpu, cuda-fundamentos, memoria-gpu-otimizacao, profiling-nsight, bibliotecas-aceleradas, tensor-cores-precisao, triton-kernels, treino-distribuido, tpu-xla, serving-gpu |
| Fase 19 — ML Clássico e Redes Neurais | ver docs/taxonomia | baseline clássico + rede neural com erro analisado | ml-classico, features-avaliacao, regressao-regularizacao, arvores-boosting, ml-probabilistico, otimizacao-ml, deep-learning, cnns-rnns, treino-escala, capstone-tabular |
| Fase 20 — NLP, Transformers e LLMs | ver docs/taxonomia | fine-tuning avaliado em benchmark próprio | nlp-classico, embeddings-palavras, tokenizacao-bpe, atencao-transformer, bert-gpt-pretraining, llms-pratica, finetuning-instrucao, alinhamento-rlhf, avaliacao-llm, capstone-nlp |
| Fase 21 — IA Moderna em Produção | ver docs/taxonomia | agente RAG quantizado com custo por query | embeddings-rag, rag-avancado, quantizacao-gguf, lora-peft, inferencia-vllm, agentes-react, orquestracao-agentes, agentes-mlops, seguranca-llm, capstone-agente |

## F0–F7 — tópico a tópico (80)

### Fase 0 — História e Computabilidade — De onde vem a computação e o que significa 'computável'. (milestone: 1837 · Babbage — software antes do hardware)

| # | id | PT / EN | Status | Por que aqui |
|---|----|---------|--------|--------------|
| 1 | `historia-da-computacao` | História da computação / History of computing | EXISTE | Abre o mapa: do ábaco ao smartphone, cada fase seguinte aprofunda um capítulo daqui. |
| 2 | `babbage-ada-motores` | Babbage, Ada e a máquina analítica / Babbage, Ada and the analytical engine | NOVO | Primeira separação hardware/software da história: programa (cartões) antes do computador existir. |
| 3 | `maquinas-turing` | Máquinas de Turing / Turing machines | EXISTE | O modelo teórico vem antes do ferro: define 'computar' com fita e estados, sem eletrônica. |
| 4 | `computabilidade` | Computabilidade / Computability | EXISTE | Nem tudo se computa: o limite teórico do campo, declarado já no início para guiar o resto. |
| 5 | `von-neumann-modelo` | O modelo de von Neumann / The von Neumann model | NOVO | Programa armazenado: a arquitetura que F2–F7 inteiras assumem como verdade. |
| 6 | `transistor-moore` | Transistor e lei de Moore / Transistors and Moore's law | NOVO | Do relé ao chip: por que o hardware pôde escalar e baratear — base física de tudo. |
| 7 | `era-mainframe-pc` | Dos mainframes ao PC / Mainframes to the PC | NOVO | O computador vira objeto pessoal: contexto social e econômico que justifica Unix, C e SO. |
| 8 | `unix-c-historia` | Unix e C / Unix and C | NOVO | O berço do SO moderno: filosofia 'tudo é arquivo' que a F6 vai dissecar. |
| 9 | `internet-web-origens` | Origens da internet e da web / Origins of the internet and the web | NOVO | ARPANET à web como história (não protocolo): prepara F15 sem antecipar TCP/IP. |
| 10 | `comunidade-oss` | Comunidade open source / OSS community | EXISTE | Fecha a história no presente: software livre como modo de produzir e aprender. |

### Fase 1 — Sinais e Lógica Booleana — Do mundo físico ao 0/1: a matemática que o hardware obedece. (milestone: 1854 · Boole — a matemática do bit)

| # | id | PT / EN | Status | Por que aqui |
|---|----|---------|--------|--------------|
| 1 | `sinais-analogico-digital` | Sinais analógicos vs digitais / Analog vs digital signals | NOVO | O mundo é analógico: digitalizar (discretizar) é o passo zero antes de qualquer bit. |
| 2 | `teoria-numeros` | Teoria dos números (bases) / Number theory (bases) | EXISTE | Binário, octal e hexadecimal: os alfabetos numéricos que F2 e F3 vão manipular. |
| 3 | `algebra-booleana` | Álgebra booleana / Boolean algebra | EXISTE | AND/OR/NOT como álgebra: a lei que cada porta de F2 instancia em silício. |
| 4 | `logica-discreta` | Lógica discreta / Discrete logic | EXISTE | Proposições e inferência: a linguagem de prova usada no resto do curso. |
| 5 | `tabelas-verdade` | Tabelas-verdade / Truth tables | NOVO | Ponte direta booleana→portas: especifica comportamento que F2 vai implementar. |
| 6 | `simplificacao-karnaugh` | Simplificação (Karnaugh) / Minimization (Karnaugh) | NOVO | Menos termos = menos portas: otimizar no papel antes de soldar em F2. |
| 7 | `conjuntos-funcoes` | Conjuntos e funções / Sets and functions | EXISTE | Vocabulário matemático mínimo: função como caixa que F2 vai virar circuito. |
| 8 | `amostragem-quantizacao` | Amostragem e quantização / Sampling and quantization | NOVO | Como som e imagem viram bits: prepara a representação de dados da F3. |
| 9 | `relogio-clock-sincronismo` | Clock e sincronismo / Clock and synchronization | NOVO | O que ordena o tempo nos circuitos: sem clock, F2 sequencial não faz sentido. |
| 10 | `combinatoria-inducao` | Combinatória e indução / Combinatorics and induction | EXISTE | 2^n estados possíveis: conta o espaço que circuitos e códigos precisam cobrir. |

### Fase 2 — Circuitos Digitais — Das portas a um computador funcionando: Nand2Tetris na prática. (milestone: 1947 · Transistor — a chave que virou lógica)

| # | id | PT / EN | Status | Por que aqui |
|---|----|---------|--------|--------------|
| 1 | `portas-logica` | Portas lógicas / Logic gates | EXISTE | O átomo do hardware: booleana da F1 virando chave física. |
| 2 | `somadores-subtratores` | Somadores e subtratores / Adders and subtractors | NOVO | Primeira função útil: aritmética construída só com portas. |
| 3 | `multiplexadores-decodificadores` | Multiplexadores e decodificadores / Multiplexers and decoders | NOVO | RoteAR e selecionar sinais: a base do datapath da CPU. |
| 4 | `flip-flops-registradores` | Flip-flops e registradores / Flip-flops and registers | NOVO | O bit com memória: estado nasce aqui, sem isso não há sequencial. |
| 5 | `ula-circuitos` | ULA e circuitos / ALU and circuits | EXISTE | Junta aritmética e lógica: o coração operacional que a CPU vai comandar. |
| 6 | `maquinas-estado` | Máquinas de estado / State machines | NOVO | Controle sequencial: como o circuito 'decide' o próximo passo — prepara a unidade de controle. |
| 7 | `memorias-sram-dram` | Memórias SRAM e DRAM / SRAM and DRAM memories | NOVO | Array de flip-flops vira memória: o outro pilar (dado) ao lado da lógica. |
| 8 | `cpu-hack` | CPU HACK (Nand2Tetris) / HACK CPU (Nand2Tetris) | EXISTE | Milestone construtivo: um computador completo montado de portas — prova de F0–F2. |
| 9 | `hardware-software` | Hardware vs software / Hardware vs software | EXISTE | A fronteira: onde circuito vira instrução — passagem direta para F3/F4. |
| 10 | `simuladores-hdl` | Simuladores e HDL / HDL simulators | NOVO | A ferramenta do projetista digital: descrever hardware em texto (Verilog/Logisim). |

### Fase 3 — Representação de Dados — Números, texto, mídia: tudo que a CPU enxerga é bit. (milestone: 1948 · Shannon — tudo é bit)

| # | id | PT / EN | Status | Por que aqui |
|---|----|---------|--------|--------------|
| 1 | `bits-bytes` | Bits e bytes / Bits and bytes | EXISTE | A unidade de tudo: o vocabulário que os 9 tópicos seguintes flexionam. |
| 2 | `numeros-codigos` | Números e códigos / Numbers and codes | EXISTE | Hex, BCD, Gray: códigos práticos que circuitos (F2) e CPU (F4) precisam ler. |
| 3 | `inteiros-complemento2` | Inteiros e complemento de 2 / Integers and two's complement | NOVO | Negativos e overflow: por que a soma em hardware 'simplesmente funciona'. |
| 4 | `ponto-flutuante-ieee` | Ponto flutuante IEEE / IEEE floating point | NOVO | Reais aproximados e seus erros clássicos (0.1+0.2): armadilha de toda linguagem. |
| 5 | `ascii-unicode` | ASCII e Unicode / ASCII and Unicode | NOVO | Texto como bytes: do inglês de 7 bits ao emoji — UTF-8 na prática. |
| 6 | `tipos-memoria` | Tipos e layout de memória / Types and memory layout | EXISTE | Tipos de C como bytes alinhados: struct, padding e endianness antes do assembly. |
| 7 | `paridade-checksums` | Paridade e checksums / Parity and checksums | NOVO | Detectar erro com redundância: ideia que redes (F15) e FS (F13) vão reutilizar. |
| 8 | `compressao-intro` | Introdução à compressão / Intro to compression | NOVO | Entropia na prática: tirar redundância em vez de só detectar — fecha com Shannon. |
| 9 | `criptografia-informacao` | Informação e criptografia (Shannon) / Information and cryptography (Shannon) | EXISTE | Medir informação: o fundamento teórico que justifica códigos e compressão acima. |
| 10 | `imagens-audio-digital` | Imagens e áudio digital / Digital images and audio | NOVO | Pixels e amostras: fecha 'tudo é bit' com mídia real antes de entrar na CPU. |

### Fase 4 — CPU e Assembly — Instruções no silício: comandar hardware com texto. (milestone: 1974 · Intel 8080 — a CPU que dá para programar)

| # | id | PT / EN | Status | Por que aqui |
|---|----|---------|--------|--------------|
| 1 | `arquitetura` | Visão geral de arquitetura / Computer architecture overview | EXISTE | O mapa datapath+controle: orienta os 9 tópicos antes do detalhe. |
| 2 | `conjunto-instrucoes-isa` | ISA (conjunto de instruções) / ISA (instruction set) | NOVO | ISA como contrato HW/SW: a fronteira que separa F2 (circuito) de F4 (programa). |
| 3 | `assembly-riscv` | Assembly RISC-V / RISC-V assembly | EXISTE | Ler e escrever assembly real: a habilidade central da fase. |
| 4 | `registradores-pilha-chamadas` | Registradores e chamadas / Registers and calling convention | NOVO | Função vira protocolo (registradores+pilha): como linguagem de alto nível desce ao ferro. |
| 5 | `modos-enderecamento` | Modos de endereçamento / Addressing modes | NOVO | Como a instrução alcança dado e memória: prepara F7 (endereços virtuais). |
| 6 | `interrupcoes-excecoes` | Interrupções e exceções / Interrupts and exceptions | NOVO | A CPU reage ao mundo externo: o gancho de hardware que o SO (F6) vai explorar. |
| 7 | `risc-cisc-arm` | RISC vs CISC vs ARM / RISC vs CISC vs ARM | EXISTE | Filosofias de ISA comparadas: por que RISC-V aqui e x86/ARM no mundo real. |
| 8 | `syscall-abi` | Syscalls e ABI / Syscalls and ABI | NOVO | A porta de entrada do kernel: ponte direta F4→F6. |
| 9 | `codigo-maquina-encoding` | Codificação em código de máquina / Machine code encoding | NOVO | Instrução também é bit: fecha o ciclo com F3 (decodificar é interpretar bytes). |
| 10 | `microarquitetura-intro` | Intro à microarquitetura / Intro to microarchitecture | NOVO | Single-cycle no papel: como o HW executa a instrução — prepara pipeline (F5). |

### Fase 5 — Performance — Cache, pipeline, medição: velocidade mora aqui. (milestone: 2004 · Fim do clock crescente — meça antes de chutar)

| # | id | PT / EN | Status | Por que aqui |
|---|----|---------|--------|--------------|
| 1 | `big-o` | Notação Big-O / Big-O notation | EXISTE | Medir o algoritmo antes da máquina: custo assintótico precede benchmark. |
| 2 | `memoria-cache` | Memória cache / Cache memory | EXISTE | Localidade é o gargalo nº 1: por que layout de dado (F3) decide velocidade. |
| 3 | `pipeline-paralelismo` | Pipeline e paralelismo (ILP) / Pipeline and parallelism (ILP) | EXISTE | Alternativa ao clock maior: executar instruções sobrepostas — continuação da microarquitetura. |
| 4 | `hierarquia-memoria` | Hierarquia de memória / Memory hierarchy | NOVO | Do registrador ao disco em latências: os números que todo otimização consulta. |
| 5 | `benchmark-profiling` | Benchmark e profiling / Benchmarking and profiling | NOVO | Medir de verdade: método antes de otimizar — sem isso, F5 é achismo. |
| 6 | `predicao-desvios` | Predição de desvios / Branch prediction | NOVO | O custo do 'if': bolhas do pipeline explicadas pelo comportamento do programa. |
| 7 | `paralelismo-simd` | Paralelismo SIMD/vetorial / SIMD/vector parallelism | NOVO | Dado paralelo: a ideia que a GPU (F18) vai levar ao extremo. |
| 8 | `otimizacao-compilador` | Otimização de compilador / Compiler optimization | NOVO | -O2 e inlining: software extraindo performance do hardware — ponte para F9 toolchain. |
| 9 | `recorrencias-series` | Recorrências e séries / Recurrences and series | EXISTE | A conta do custo: somas e recorrências que transformam código em número. |
| 10 | `energy-power-wall` | Power wall e multicore / Power wall and multicore | NOVO | Por que o clock parou (fim de Dennard): justifica threads e concorrência (F8). |

### Fase 6 — SO e Kernel — Processos e syscalls: o kernel como gerente. (milestone: 1969 · Unix — quase tudo é arquivo)

| # | id | PT / EN | Status | Por que aqui |
|---|----|---------|--------|--------------|
| 1 | `terminal-git` | Terminal e git / Terminal and git | EXISTE | O shell é a boca do SO: opera o sistema antes de estudá-lo por dentro. |
| 2 | `shell-scripting` | Shell scripting / Shell scripting | EXISTE | Automatizar o SO na linguagem dele: o primeiro 'programar o sistema'. |
| 3 | `chamadas-sistema` | Chamadas de sistema / System calls | NOVO | A API do kernel: o conceito que organiza boot, processos e IPC abaixo. |
| 4 | `boot-kernel` | Boot e kernel / Boot and kernel | EXISTE | Do botão ao primeiro processo: como a máquina acorda e entrega o comando. |
| 5 | `so-processos` | Processos do SO / OS processes | EXISTE | A abstração central: programa em execução isolado — base de F7 e F8. |
| 6 | `escalonamento` | Escalonamento / Scheduling | EXISTE | Quem usa a CPU e quando: justiça e prioridade sobre o recurso escasso. |
| 7 | `ipc-sinais` | IPC e sinais / IPC and signals | EXISTE | Processos conversam: pipes, sinais e o embrião da concorrência. |
| 8 | `drivers-modulos` | Drivers e módulos / Drivers and modules | NOVO | O kernel fala com o ferro: fecha o ciclo com F2/F4 (interrupções viram serviço). |
| 9 | `linux-admin` | Administração Linux / Linux administration | EXISTE | Operar o sistema real: usuários, permissões, pacotes — SO como ofício. |
| 10 | `instalacao-ambiente` | Instalação do ambiente / Environment setup | EXISTE | A oficina: VM/Linux/ferramentas prontas para mexer no sistema de verdade. |

### Fase 7 — Memória Virtual — Cada processo acha que é dono da máquina. (milestone: 1961 · Atlas — a ilusão da memória infinita)

| # | id | PT / EN | Status | Por que aqui |
|---|----|---------|--------|--------------|
| 1 | `gerenciamento-memoria` | Gerenciamento de memória / Memory management | EXISTE | O mapa da fase: alocação e o problema que a virtualização resolve. |
| 2 | `enderecos-fisicos-virtuais` | Endereços físicos vs virtuais / Physical vs virtual addresses | NOVO | A ilusão central: dois espaços de endereço, uma RAM — ideia-mãe dos 8 seguintes. |
| 3 | `paginacao-segmentacao` | Paginação e segmentação / Paging and segmentation | NOVO | O mecanismo da ilusão: tabelas de páginas traduzindo cada acesso. |
| 4 | `tlb-traducao` | TLB e custo de tradução / TLB and translation cost | NOVO | Traduzir tudo custa caro: cache de tradução (eco direto da F5). |
| 5 | `swap-demand-paging` | Swap e paginação por demanda / Swap and demand paging | NOVO | Disco como extensão da RAM: preguiça (só carrega o tocado) como estratégia. |
| 6 | `mmap-arquivos` | mmap e arquivos mapeados / mmap and mapped files | NOVO | Arquivo e memória são a mesma coisa: ponte direta para FS (F13). |
| 7 | `protecao-isolamento` | Proteção e isolamento / Protection and isolation | NOVO | Por que um processo não mata o outro: a MMU como segurança — prepara F8 e F16. |
| 8 | `alocadores-malloc` | Alocadores e malloc / Allocators and malloc | NOVO | O heap em espaço virtual: fragmentação e arenas antes do GC. |
| 9 | `garbage-collection` | Garbage collection / Garbage collection | NOVO | Gerência automática: fecha com linguagens (F10) — tradeoff pausa vs controle. |
| 10 | `copy-on-write-fork` | Copy-on-write e fork / Copy-on-write and fork | NOVO | Eficiência via preguiça: compartilha até escrever — prepara processos (F8). |

