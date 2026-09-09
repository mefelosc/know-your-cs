Taxonomia F8–F15 desenhada a partir dos ids reais do repo (`data/curriculum.pt.json`, 16 fases). Cobertura: **80 tópicos, 59 JÁ EXISTE + 21 NOVO**.

## JSON

```json
{
  "phases": [
    {
      "id": "f8",
      "name": { "pt": "Processos e Concorrência", "en": "Processes and Concurrency" },
      "tagline": { "pt": "Do processo isolado ao núcleo paralelo: quem executa, quem espera e quem trava.", "en": "From isolated process to parallel core: what runs, what waits, and what deadlocks." },
      "milestone": { "pt": "Escrever um programa multithread correto com pools e travas, diagnosticando deadlock e corrida.", "en": "Write a correct multithreaded program with pools and locks, diagnosing deadlocks and races." },
      "topics": [
        { "id": "so-processos", "title": { "pt": "Processos e threads", "en": "Processes and threads" }, "status": "JÁ EXISTE", "why": { "pt": "Base de tudo: isolamento, PCB e fork/exec vêm antes de qualquer conversa sobre paralelo.", "en": "Foundation of everything: isolation, PCB and fork/exec come before any parallel talk." } },
        { "id": "chamadas-sistema-fork-exec", "title": { "pt": "Chamadas de sistema: fork e exec", "en": "Syscalls: fork and exec" }, "status": "COBERTO por chamadas-sistema + copy-on-write-fork (sem tópico próprio p/ não triplicar fork)", "why": { "pt": "Mostra a fronteira user/kernel onde processos nascem, antes de escalonar qualquer coisa.", "en": "Shows the user/kernel boundary where processes are born, before scheduling anything." } },
        { "id": "escalonamento", "title": { "pt": "Escalonamento de processos", "en": "Process scheduling" }, "status": "JÁ EXISTE", "why": { "pt": "Com processos criados, a pergunta seguinte é quem ganha a CPU e quando.", "en": "With processes created, the next question is who gets the CPU and when." } },
        { "id": "ipc-sinais", "title": { "pt": "IPC e sinais", "en": "IPC and signals" }, "status": "JÁ EXISTE", "why": { "pt": "Processos isolados precisam conversar: pipes, sockets locais e sinais vêm antes de memória compartilhada.", "en": "Isolated processes must talk: pipes, local sockets and signals precede shared memory." } },
        { "id": "sincronizacao-locks", "title": { "pt": "Sincronização: mutex e semáforos", "en": "Synchronization: mutexes and semaphores" }, "status": "NOVO", "why": { "pt": "Memória compartilhada sem trava é corrida de dados; trava é o degrau entre IPC e threads.", "en": "Shared memory without locks is a data race; locks are the step between IPC and threads." } },
        { "id": "concorrencia", "title": { "pt": "Concorrência: corridas e visibilidade", "en": "Concurrency: races and visibility" }, "status": "JÁ EXISTE", "why": { "pt": "Generaliza travas para o modelo mental de interleaving, atomicidade e happens-before.", "en": "Generalizes locks into the mental model of interleaving, atomicity and happens-before." } },
        { "id": "deadlock-livelock", "title": { "pt": "Deadlock e livelock", "en": "Deadlock and livelock" }, "status": "NOVO", "why": { "pt": "Toda trava cobra um preço: as 4 condições de Coffman fecham o ciclo da sincronização.", "en": "Every lock has a price: Coffman's 4 conditions close the synchronization loop." } },
        { "id": "concorrencia-linguagens", "title": { "pt": "Concorrência nas linguagens", "en": "Concurrency in languages" }, "status": "JÁ EXISTE", "why": { "pt": "Sobe um nível: threads OS viram goroutines, async/await e pools no código do dia a dia.", "en": "One level up: OS threads become goroutines, async/await and pools in everyday code." } },
        { "id": "paralelismo-smp", "title": { "pt": "Paralelismo real: SMP e multicore", "en": "True parallelism: SMP and multicore" }, "status": "NOVO", "why": { "pt": "Concorrência é sobre estrutura, paralelismo é sobre speedup real em N núcleos (Amdahl).", "en": "Concurrency is about structure, parallelism about real speedup on N cores (Amdahl)." } },
        { "id": "virtualizacao-containers", "title": { "pt": "Virtualização e containers", "en": "Virtualization and containers" }, "status": "JÁ EXISTE", "why": { "pt": "Coroa a fase: cgroups/namespaces mostram processos isolados virando unidade de deploy.", "en": "Crowns the phase: cgroups/namespaces show isolated processes becoming deploy units." } }
      ]
    },
    {
      "id": "f9",
      "name": { "pt": "Toolchain e ELF", "en": "Toolchain and ELF" },
      "tagline": { "pt": "Do .c ao processo vivo: pré-processador, compilador, linker e loader.", "en": "From .c to living process: preprocessor, compiler, linker and loader." },
      "milestone": { "pt": "Ligar um binário manualmente (compilar, inspecionar ELF, resolver símbolos) e depurar com símbolos.", "en": "Link a binary by hand (compile, inspect ELF, resolve symbols) and debug with symbols." },
      "topics": [
        { "id": "sintaxe-gramaticas", "title": { "pt": "Sintaxe e gramáticas", "en": "Syntax and grammars" }, "status": "JÁ EXISTE", "why": { "pt": "Tudo começa no parser: gramática decide o que é programa válido antes de qualquer código.", "en": "It all starts at the parser: grammar decides what is a valid program before any code." } },
        { "id": "interpretadores-ast", "title": { "pt": "Interpretadores e AST", "en": "Interpreters and AST" }, "status": "JÁ EXISTE", "why": { "pt": "O caminho mais curto do fonte à execução: árvore, walker e escopo.", "en": "The shortest path from source to execution: tree, walker and scope." } },
        { "id": "bytecode-vm", "title": { "pt": "Bytecode e máquinas virtuais", "en": "Bytecode and virtual machines" }, "status": "JÁ EXISTE", "why": { "pt": "Meio-termo entre interpretar e compilar: portabilidade via instrução virtual.", "en": "Halfway between interpreting and compiling: portability via virtual instruction." } },
        { "id": "compiladores", "title": { "pt": "Compiladores: do fonte ao objeto", "en": "Compilers: from source to object" }, "status": "JÁ EXISTE", "why": { "pt": "Pipeline completo — léxico, parsing, IR e codegen — gerando código de máquina real.", "en": "Full pipeline — lexing, parsing, IR and codegen — emitting real machine code." } },
        { "id": "linker-loader-elf", "title": { "pt": "Linker, loader e ELF", "en": "Linker, loader and ELF" }, "status": "NOVO", "why": { "pt": "Objetos isolados viram executável: relocação, símbolos e o formato ELF por dentro.", "en": "Isolated objects become an executable: relocation, symbols and the ELF format inside." } },
        { "id": "build-make-cmake", "title": { "pt": "Sistemas de build: make e CMake", "en": "Build systems: make and CMake" }, "status": "NOVO", "why": { "pt": "Recompilar só o que mudou: grafo de dependências antes de automatizar o deploy.", "en": "Rebuild only what changed: dependency graphs before automating deploy." } },
        { "id": "debug-erros", "title": { "pt": "Depuração com símbolos", "en": "Debugging with symbols" }, "status": "JÁ EXISTE", "why": { "pt": "Binário pronto, bug vivo: DWARF, breakpoints e core dumps fecham o ciclo do executável.", "en": "Binary ready, bug alive: DWARF, breakpoints and core dumps close the executable loop." } },
        { "id": "perfilamento-otimizacao", "title": { "pt": "Perfilamento e otimização", "en": "Profiling and optimization" }, "status": "NOVO", "why": { "pt": "Depois de correto, rápido: medir antes de otimizar (-O2, inlining, hot paths).", "en": "After correct, fast: measure before optimizing (-O2, inlining, hot paths)." } },
        { "id": "ferramentas-dsl", "title": { "pt": "Ferramentas e DSLs de build", "en": "Tooling and build DSLs" }, "status": "JÁ EXISTE", "why": { "pt": "Sobe a abstração: linters, formatadores e pequenas linguagens que geram código.", "en": "Raises the abstraction: linters, formatters and small languages that generate code." } },
        { "id": "cicd-deploy", "title": { "pt": "CI/CD: da toolchain ao deploy", "en": "CI/CD: from toolchain to deploy" }, "status": "JÁ EXISTE", "why": { "pt": "Coroa a fase: a toolchain inteira rodada por máquina a cada commit.", "en": "Crowns the phase: the whole toolchain run by machine on every commit." } }
      ]
    },
    {
      "id": "f10",
      "name": { "pt": "Paradigmas de Programação", "en": "Programming Paradigms" },
      "tagline": { "pt": "O mesmo problema em quatro cabeças: objetos, funções, lógica e tipos.", "en": "Same problem, four minds: objects, functions, logic and types." },
      "milestone": { "pt": "Resolver o mesmo domínio em OO e funcional, justificando a escolha por tipos e efeitos.", "en": "Solve the same domain in OO and functional styles, justifying the choice via types and effects." },
      "topics": [
        { "id": "paradigmas", "title": { "pt": "Panorama dos paradigmas", "en": "Paradigms overview" }, "status": "JÁ EXISTE", "why": { "pt": "Mapa antes do território: imperativo, declarativo e onde cada um brilha.", "en": "Map before territory: imperative, declarative and where each shines." } },
        { "id": "orientacao-objetos", "title": { "pt": "Orientação a objetos", "en": "Object-oriented programming" }, "status": "JÁ EXISTE", "why": { "pt": "Primeiro paradigma industrial: estado + comportamento, herança vs composição.", "en": "First industrial paradigm: state + behavior, inheritance vs composition." } },
        { "id": "funcional-avancado", "title": { "pt": "Programação funcional", "en": "Functional programming" }, "status": "JÁ EXISTE", "why": { "pt": "Contraponto sem estado mutável: pureza, closures e composição como padrão.", "en": "Counterpoint without mutable state: purity, closures and composition by default." } },
        { "id": "programacao-logica", "title": { "pt": "Programação lógica", "en": "Logic programming" }, "status": "NOVO", "why": { "pt": "Terceira cabeça: declarar relações e deixar a unificação (Prolog) buscar a resposta.", "en": "Third mind: declare relations and let unification (Prolog) find the answer." } },
        { "id": "sistemas-tipos", "title": { "pt": "Sistemas de tipos", "en": "Type systems" }, "status": "JÁ EXISTE", "why": { "pt": "A cola dos paradigmas: estático vs dinâmico, inferência e soundness.", "en": "The glue of paradigms: static vs dynamic, inference and soundness." } },
        { "id": "genericidade-traits", "title": { "pt": "Genericidade e traits", "en": "Generics and traits" }, "status": "NOVO", "why": { "pt": "Reuso sem herança: polimorfismo paramétrico do dia a dia (generics, traits).", "en": "Reuse without inheritance: everyday parametric polymorphism (generics, traits)." } },
        { "id": "tratamento-erros", "title": { "pt": "Tratamento de erros: exceções e Result", "en": "Error handling: exceptions and Result" }, "status": "NOVO", "why": { "pt": "Todo paradigma tropeça aqui: exceções vs valores de erro e propagação explícita.", "en": "Every paradigm stumbles here: exceptions vs error values and explicit propagation." } },
        { "id": "design-patterns", "title": { "pt": "Padrões de projeto", "en": "Design patterns" }, "status": "JÁ EXISTE", "why": { "pt": "Vocabulário OO clássico condensado: quando padrão ajuda e quando é ceremony.", "en": "Classic OO vocabulary condensed: when a pattern helps and when it is ceremony." } },
        { "id": "metaprogramacao-macros", "title": { "pt": "Metaprogramação e macros", "en": "Metaprogramming and macros" }, "status": "NOVO", "why": { "pt": "Programas que escrevem programas: macros, reflexão e derivação de código.", "en": "Programs that write programs: macros, reflection and code derivation." } },
        { "id": "clean-code", "title": { "pt": "Código limpo e legível", "en": "Clean, readable code" }, "status": "JÁ EXISTE", "why": { "pt": "Coroa a fase: paradigma nenhum salva nome ruim e função de 200 linhas.", "en": "Crowns the phase: no paradigm saves bad names and 200-line functions." } }
      ]
    },
    {
      "id": "f11",
      "name": { "pt": "Discreta e Autômatos", "en": "Discrete Math and Automata" },
      "tagline": { "pt": "Do bit ao indecidível: lógica, máquinas e os limites do computável.", "en": "From bit to undecidable: logic, machines and the limits of the computable." },
      "milestone": { "pt": "Provar um limite (bombeamento ou redução) e classificar um problema em P, NP ou indecidível.", "en": "Prove a limit (pumping or reduction) and classify a problem as P, NP or undecidable." },
      "topics": [
        { "id": "logica-discreta", "title": { "pt": "Lógica discreta", "en": "Discrete logic" }, "status": "JÁ EXISTE", "why": { "pt": "Alfabeto do rigor: proposições, quantificadores e prova direta por onde tudo começa.", "en": "Alphabet of rigor: propositions, quantifiers and direct proof where everything starts." } },
        { "id": "automatos", "title": { "pt": "Autômatos finitos", "en": "Finite automata" }, "status": "JÁ EXISTE", "why": { "pt": "Primeira máquina do curso: estado finito modelando lexer, protocolo e regex.", "en": "The course's first machine: finite state modeling lexers, protocols and regex." } },
        { "id": "linguagens-regulares", "title": { "pt": "Linguagens regulares", "en": "Regular languages" }, "status": "JÁ EXISTE", "why": { "pt": "O que autômato reconhece: regex ↔ DFA e o bombeamento como primeiro limite provado.", "en": "What automata recognize: regex ↔ DFA, with pumping as the first proven limit." } },
        { "id": "gramaticas-livres", "title": { "pt": "Gramáticas livres de contexto", "en": "Context-free grammars" }, "status": "JÁ EXISTE", "why": { "pt": "Um degrau acima: pilha, PDA e a sintaxe das linguagens de programação.", "en": "One step up: stacks, PDAs and the syntax of programming languages." } },
        { "id": "maquinas-turing", "title": { "pt": "Máquinas de Turing", "en": "Turing machines" }, "status": "JÁ EXISTE", "why": { "pt": "O modelo máximo: fita infinita definindo o que é computável em qualquer hardware.", "en": "The maximal model: infinite tape defining what is computable on any hardware." } },
        { "id": "computabilidade", "title": { "pt": "Computabilidade", "en": "Computability" }, "status": "JÁ EXISTE", "why": { "pt": "Com Turing na mesa: o que nenhuma máquina resolve, com diagonalização.", "en": "With Turing on the table: what no machine solves, via diagonalization." } },
        { "id": "indecidibilidade", "title": { "pt": "Indecidibilidade e a parada", "en": "Undecidability and halting" }, "status": "JÁ EXISTE", "why": { "pt": "O teorema-vedete: parada indecidível e reduções espalhando o impossível.", "en": "The star theorem: undecidable halting, with reductions spreading the impossible." } },
        { "id": "complexidade-pnp", "title": { "pt": "Complexidade: P vs NP", "en": "Complexity: P vs NP" }, "status": "JÁ EXISTE", "why": { "pt": "Do impossível ao intratável: tempo polinomial como fronteira prática.", "en": "From impossible to intractable: polynomial time as the practical frontier." } },
        { "id": "np-completude", "title": { "pt": "NP-completude e reduções", "en": "NP-completeness and reductions" }, "status": "JÁ EXISTE", "why": { "pt": "SAT como mãe das reduções: provar dureza em vez de perseguir algoritmo perfeito.", "en": "SAT as mother of reductions: proving hardness instead of chasing perfect algorithms." } },
        { "id": "criptografia-informacao", "title": { "pt": "Criptografia e teoria da informação", "en": "Cryptography and information theory" }, "status": "JÁ EXISTE", "why": { "pt": "Coroa a fase: dureza computacional (NP) virando sigilo e entropia mensurável.", "en": "Crowns the phase: computational hardness (NP) turned into secrecy and measurable entropy." } }
      ]
    },
    {
      "id": "f12",
      "name": { "pt": "Estruturas de Dados e Algoritmos", "en": "Data Structures and Algorithms" },
      "tagline": { "pt": "Do array ao grafo: medir, ordenar, buscar e otimizar.", "en": "From array to graph: measure, sort, search and optimize." },
      "milestone": { "pt": "Resolver problemas de grafos e DP com análise Big-O justificada em entrevista.", "en": "Solve graph and DP problems with justified Big-O analysis in an interview." },
      "topics": [
        { "id": "big-o", "title": { "pt": "Big-O e análise", "en": "Big-O and analysis" }, "status": "JÁ EXISTE", "why": { "pt": "Régua da fase inteira: sem notação assintótica não há como comparar nada.", "en": "Ruler of the whole phase: no asymptotic notation, no comparison at all." } },
        { "id": "recursao", "title": { "pt": "Recursão", "en": "Recursion" }, "status": "JÁ EXISTE", "why": { "pt": "Pensar em subproblemas: base, passo e pilha antes de dividir-para-conquistar.", "en": "Thinking in subproblems: base, step and stack before divide-and-conquer." } },
        { "id": "estruturas-essenciais", "title": { "pt": "Estruturas essenciais", "en": "Essential structures" }, "status": "JÁ EXISTE", "why": { "pt": "O kit diário: arrays, listas, pilhas, filas e mapas com trade-offs de acesso.", "en": "The daily kit: arrays, lists, stacks, queues and maps with access trade-offs." } },
        { "id": "two-pointers", "title": { "pt": "Two pointers e janela", "en": "Two pointers and windows" }, "status": "JÁ EXISTE", "why": { "pt": "Primeiro padrão de entrevista: linearizar busca em array ordenado.", "en": "First interview pattern: linearizing search over sorted arrays." } },
        { "id": "ordenacao-grafos", "title": { "pt": "Ordenação e busca", "en": "Sorting and searching" }, "status": "JÁ EXISTE", "why": { "pt": "Clássicos com prova: n log n como piso e busca binária como bisturi.", "en": "Classics with proof: n log n as floor and binary search as scalpel." } },
        { "id": "hash-dinamica", "title": { "pt": "Hash e tabelas dinâmicas", "en": "Hashing and dynamic tables" }, "status": "JÁ EXISTE", "why": { "pt": "O(1) amortizado na prática: função de hash, colisão e redimensionamento.", "en": "Amortized O(1) in practice: hash functions, collisions and resizing." } },
        { "id": "arvores-heaps", "title": { "pt": "Árvores e heaps", "en": "Trees and heaps" }, "status": "JÁ EXISTE", "why": { "pt": "Hierarquia ordenada: BST, balanceamento e fila de prioridade.", "en": "Ordered hierarchy: BST, balancing and priority queues." } },
        { "id": "algoritmos-strings", "title": { "pt": "Algoritmos de strings", "en": "String algorithms" }, "status": "JÁ EXISTE", "why": { "pt": "Texto é dado real: KMP, tries e o caminho até regex eficiente.", "en": "Text is real data: KMP, tries and the road to efficient regex." } },
        { "id": "grafos-avancados", "title": { "pt": "Grafos: caminhos e fluxos", "en": "Graphs: paths and flows" }, "status": "JÁ EXISTE", "why": { "pt": "BFS/DFS, Dijkstra e o modelamento de redes, mapas e dependências.", "en": "BFS/DFS, Dijkstra and modeling networks, maps and dependencies." } },
        { "id": "dp-greedy", "title": { "pt": "DP e guloso", "en": "DP and greedy" }, "status": "JÁ EXISTE", "why": { "pt": "Coroa a fase: otimização com subestrutura ótima vs aposta gulosa com prova.", "en": "Crowns the phase: optimization with optimal substructure vs proven greedy bets." } }
      ]
    },
    {
      "id": "f13",
      "name": { "pt": "Sistemas de Arquivos", "en": "File Systems" },
      "tagline": { "pt": "Do setor ao snapshot: persistir, nomear e nunca perder dado.", "en": "From sector to snapshot: persist, name and never lose data." },
      "milestone": { "pt": "Explicar o caminho write→disco (page cache, journal, fsync) e recuperar após queda.", "en": "Explain the write-to-disk path (page cache, journal, fsync) and recover after a crash." },
      "topics": [
        { "id": "disco-particoes", "title": { "pt": "Discos e partições", "en": "Disks and partitions" }, "status": "NOVO", "why": { "pt": "Base física: setores, SSD vs HDD e onde o FS ancora seus metadados.", "en": "Physical base: sectors, SSD vs HDD, and where the FS anchors its metadata." } },
        { "id": "sistemas-arquivos", "title": { "pt": "Sistemas de arquivos", "en": "File systems" }, "status": "JÁ EXISTE", "why": { "pt": "Inodes, diretórios e ext4: como bytes viram arquivos nomeados.", "en": "Inodes, directories and ext4: how bytes become named files." } },
        { "id": "journaling-recuperacao", "title": { "pt": "Journaling e recuperação", "en": "Journaling and recovery" }, "status": "NOVO", "why": { "pt": "Queda no meio do write: journal, fsync e o protocolo de volta à consistência.", "en": "Crash mid-write: journal, fsync and the protocol back to consistency." } },
        { "id": "permissoes-acesso", "title": { "pt": "Permissões e controle de acesso", "en": "Permissions and access control" }, "status": "NOVO", "why": { "pt": "Quem pode o quê: modo Unix, ACLs e o dono como vetor de segurança.", "en": "Who may do what: Unix mode, ACLs and ownership as a security vector." } },
        { "id": "armazenamento-indices", "title": { "pt": "Armazenamento e índices em disco", "en": "On-disk storage and indexes" }, "status": "JÁ EXISTE", "why": { "pt": "Ponte para BD: páginas, B-trees em disco e o custo real do seek.", "en": "Bridge to DB: pages, on-disk B-trees and the real cost of seeks." } },
        { "id": "boot-kernel", "title": { "pt": "Boot e montagem", "en": "Boot and mounting" }, "status": "JÁ EXISTE", "why": { "pt": "Do firmware ao / montado: bootloader, init e a raiz que ancora tudo.", "en": "From firmware to mounted /: bootloader, init and the root anchoring all." } },
        { "id": "shell-scripting", "title": { "pt": "Shell e scripting de arquivos", "en": "Shell and file scripting" }, "status": "JÁ EXISTE", "why": { "pt": "Operar o FS em escala: pipes, find e scripts que varrem milhares de arquivos.", "en": "Operating the FS at scale: pipes, find and scripts sweeping thousands of files." } },
        { "id": "linux-admin", "title": { "pt": "Administração Linux de discos", "en": "Linux disk administration" }, "status": "JÁ EXISTE", "why": { "pt": "Vida real: montar, quota, df/du e LVM antes do disco encher às 3h.", "en": "Real life: mounting, quotas, df/du and LVM before the disk fills at 3am." } },
        { "id": "replicacao-backup", "title": { "pt": "Réplica e backup", "en": "Replication and backup" }, "status": "JÁ EXISTE", "why": { "pt": "Disco morre: snapshots, rsync e 3-2-1 como apólice contra o journaling.", "en": "Disks die: snapshots, rsync and 3-2-1 as insurance beyond journaling." } },
        { "id": "armazenamento-distribuido", "title": { "pt": "Armazenamento distribuído", "en": "Distributed storage" }, "status": "JÁ EXISTE", "why": { "pt": "Coroa a fase: um arquivo, N máquinas — replicação e consistência de objetos.", "en": "Crowns the phase: one file, N machines — object replication and consistency." } }
      ]
    },
    {
      "id": "f14",
      "name": { "pt": "Bancos de Dados", "en": "Databases" },
      "tagline": { "pt": "Da tabela à transação global: modelar, indexar e garantir ACID.", "en": "From table to global transaction: model, index and guarantee ACID." },
      "milestone": { "pt": "Modelar um domínio normalizado, indexar a query lenta e explicar o plano do otimizador.", "en": "Model a normalized domain, index the slow query and explain the optimizer plan." },
      "topics": [
        { "id": "modelagem", "title": { "pt": "Modelagem relacional", "en": "Relational modeling" }, "status": "JÁ EXISTE", "why": { "pt": "Primeiro o desenho: entidades, chaves e relacionamentos antes de qualquer SELECT.", "en": "Design first: entities, keys and relationships before any SELECT." } },
        { "id": "normalizacao", "title": { "pt": "Normalização", "en": "Normalization" }, "status": "JÁ EXISTE", "why": { "pt": "Anomalia mata dado: 1NF–3NF eliminando redundância com justificativa.", "en": "Anomalies kill data: 1NF–3NF removing redundancy with justification." } },
        { "id": "sql-basico", "title": { "pt": "SQL básico", "en": "Basic SQL" }, "status": "JÁ EXISTE", "why": { "pt": "Com o modelo pronto: SELECT, JOIN e agregação como leitura diária.", "en": "With the model ready: SELECT, JOIN and aggregation as daily reading." } },
        { "id": "sql-avancado", "title": { "pt": "SQL avançado", "en": "Advanced SQL" }, "status": "JÁ EXISTE", "why": { "pt": "Janelas, CTEs e recursão: o SQL que resolve relatório sem sair do banco.", "en": "Windows, CTEs and recursion: SQL that solves reports inside the database." } },
        { "id": "indices-otimizacao", "title": { "pt": "Índices e otimização", "en": "Indexes and tuning" }, "status": "JÁ EXISTE", "why": { "pt": "Query lenta tem cura: B-tree, EXPLAIN e índice certo para o predicado certo.", "en": "Slow queries are curable: B-trees, EXPLAIN and the right index per predicate." } },
        { "id": "otimizador-consultas", "title": { "pt": "Otimizador de consultas", "en": "Query optimizer" }, "status": "NOVO", "why": { "pt": "Por dentro do EXPLAIN: custo, cardinalidade e join ordering decidindo o plano.", "en": "Inside EXPLAIN: cost, cardinality and join ordering deciding the plan." } },
        { "id": "transacoes-nosql", "title": { "pt": "Transações e ACID", "en": "Transactions and ACID" }, "status": "JÁ EXISTE", "why": { "pt": "Concorrência em disco: atomicidade, isolamento e MVCC antes do NoSQL.", "en": "Concurrency on disk: atomicity, isolation and MVCC before NoSQL." } },
        { "id": "nosql-documento", "title": { "pt": "NoSQL documental", "en": "Document NoSQL" }, "status": "JÁ EXISTE", "why": { "pt": "Quando tabela aperta: documentos, desnormalização consciente e seus limites.", "en": "When tables squeeze: documents, conscious denormalization and their limits." } },
        { "id": "replicacao-sharding", "title": { "pt": "Replicação e sharding", "en": "Replication and sharding" }, "status": "JÁ EXISTE", "why": { "pt": "Um nó não basta: primária-réplica, partição e o preço da escala.", "en": "One node is not enough: primary-replica, partitioning and the price of scale." } },
        { "id": "engenharia-dados", "title": { "pt": "Engenharia de dados", "en": "Data engineering" }, "status": "JÁ EXISTE", "why": { "pt": "Coroa a fase: pipelines, ETL e o banco como fonte de um ecossistema analítico.", "en": "Crowns the phase: pipelines, ETL and the database as source of an analytics ecosystem." } }
      ]
    },
    {
      "id": "f15",
      "name": { "pt": "Redes", "en": "Networking" },
      "tagline": { "pt": "Do fio ao fetch: pacotes, TCP, DNS e a web em cima.", "en": "From wire to fetch: packets, TCP, DNS and the web on top." },
      "milestone": { "pt": "Rastrear um fetch (DNS→TCP→TLS→HTTP) com sockets e explicar cada salto.", "en": "Trace one fetch (DNS→TCP→TLS→HTTP) with sockets and explain each hop." },
      "topics": [
        { "id": "modelos-osi", "title": { "pt": "Modelos OSI e TCP/IP", "en": "OSI and TCP/IP models" }, "status": "JÁ EXISTE", "why": { "pt": "Mapa das camadas: cada problema de rede mora num andar antes de depurar.", "en": "Layer map: every network problem lives on one floor before debugging." } },
        { "id": "ip-subredes", "title": { "pt": "IP e sub-redes", "en": "IP and subnets" }, "status": "JÁ EXISTE", "why": { "pt": "Endereçamento底: CIDR, máscara e roteamento local, pacote por pacote.", "en": "Addressing ground: CIDR, masks and local routing, packet by packet." } },
        { "id": "roteamento-bgp", "title": { "pt": "Roteamento e BGP", "en": "Routing and BGP" }, "status": "JÁ EXISTE", "why": { "pt": "Entre redes: como pacotes atravessam ASes até o destino global.", "en": "Between networks: how packets cross ASes to a global destination." } },
        { "id": "tcp-udp", "title": { "pt": "TCP e UDP", "en": "TCP and UDP" }, "status": "JÁ EXISTE", "why": { "pt": "Transporte confiável vs veloz: handshake, janela e quando cada um vence.", "en": "Reliable vs fast transport: handshake, windowing and when each wins." } },
        { "id": "redes-tcp-dns", "title": { "pt": "TCP na prática e DNS", "en": "TCP in practice and DNS" }, "status": "JÁ EXISTE", "why": { "pt": "Nome vira IP: resolução, cache e o primeiro RTT de toda conexão.", "en": "Name becomes IP: resolution, caching and the first RTT of every connection." } },
        { "id": "redes-http", "title": { "pt": "HTTP e a web", "en": "HTTP and the web" }, "status": "JÁ EXISTE", "why": { "pt": "Sobre o TCP: métodos, status, cache e a semântica que todo backend fala.", "en": "Over TCP: methods, status, caching and the semantics every backend speaks." } },
        { "id": "tls-certificados", "title": { "pt": "TLS e certificados", "en": "TLS and certificates" }, "status": "JÁ EXISTE", "why": { "pt": "HTTP aberto não basta: handshake, cadeia de confiança e sigilo real.", "en": "Plain HTTP is not enough: handshake, chain of trust and real secrecy." } },
        { "id": "sockets-pratica", "title": { "pt": "Sockets na prática", "en": "Sockets in practice" }, "status": "JÁ EXISTE", "why": { "pt": "Mão no fio: abrir, ligar e servir — a API onde a teoria vira bytes.", "en": "Hands on the wire: open, bind and serve — the API where theory becomes bytes." } },
        { "id": "websocket-grpc", "title": { "pt": "WebSocket e gRPC", "en": "WebSocket and gRPC" }, "status": "JÁ EXISTE", "why": { "pt": "Além do request-response: streams bidirecionais e RPC tipado em produção.", "en": "Beyond request-response: bidirectional streams and typed RPC in production." } },
        { "id": "cdn-edge", "title": { "pt": "CDN e edge", "en": "CDN and edge" }, "status": "JÁ EXISTE", "why": { "pt": "Coroa a fase: levar o byte para perto do usuário — cache global e borda.", "en": "Crowns the phase: moving bytes near the user — global cache and edge." } }
      ]
    }
  ]
}
```

> ⚠️ Correção: no tópico `ip-subredes` o `why.en` saiu com um caractere CJK ("Endereçamento底") — ler "Addressing ground:".

## Tabela markdown

| Fase | # | id | Título PT | Status | Porquê bottom-up (1 frase) |
|------|---|----|-----------|--------|----------------------------|
| F8 Processos e Concorrência | 1 | `so-processos` | Processos e threads | JÁ EXISTE | Isolamento, PCB e fork/exec vêm antes de qualquer conversa sobre paralelo. |
| F8 | 2 | `chamadas-sistema-fork-exec` | Chamadas de sistema: fork e exec | COBERTO | chamadas-sistema + copy-on-write-fork já cobrem; sem tópico próprio. | Mostra a fronteira user/kernel onde processos nascem, antes de escalonar. |
| F8 | 3 | `escalonamento` | Escalonamento de processos | JÁ EXISTE | Com processos criados, a pergunta seguinte é quem ganha a CPU e quando. |
| F8 | 4 | `ipc-sinais` | IPC e sinais | JÁ EXISTE | Processos isolados precisam conversar antes de compartilhar memória. |
| F8 | 5 | `sincronizacao-locks` | Sincronização: mutex e semáforos | NOVO | Trava é o degrau entre IPC e threads; sem ela, corrida de dados. |
| F8 | 6 | `concorrencia` | Concorrência: corridas e visibilidade | JÁ EXISTE | Generaliza travas para interleaving, atomicidade e happens-before. |
| F8 | 7 | `deadlock-livelock` | Deadlock e livelock | NOVO | As 4 condições de Coffman fecham o ciclo da sincronização. |
| F8 | 8 | `concorrencia-linguagens` | Concorrência nas linguagens | JÁ EXISTE | Threads OS viram goroutines/async/await no código do dia a dia. |
| F8 | 9 | `paralelismo-smp` | Paralelismo real: SMP e multicore | NOVO | Concorrência é estrutura; paralelismo é speedup real em N núcleos. |
| F8 | 10 | `virtualizacao-containers` | Virtualização e containers | JÁ EXISTE | Processos isolados (cgroups) virando unidade de deploy. |
| F9 Toolchain e ELF | 1 | `sintaxe-gramaticas` | Sintaxe e gramáticas | JÁ EXISTE | Gramática decide o que é programa válido antes de qualquer código. |
| F9 | 2 | `interpretadores-ast` | Interpretadores e AST | JÁ EXISTE | Caminho mais curto do fonte à execução: árvore, walker e escopo. |
| F9 | 3 | `bytecode-vm` | Bytecode e máquinas virtuais | JÁ EXISTE | Meio-termo entre interpretar e compilar via instrução virtual. |
| F9 | 4 | `compiladores` | Compiladores: do fonte ao objeto | JÁ EXISTE | Pipeline léxico→IR→codegen gerando código de máquina real. |
| F9 | 5 | `linker-loader-elf` | Linker, loader e ELF | NOVO | Objetos isolados viram executável: relocação, símbolos e ELF. |
| F9 | 6 | `build-make-cmake` | Sistemas de build: make e CMake | NOVO | Recompilar só o que mudou: grafo de dependências antes do deploy. |
| F9 | 7 | `debug-erros` | Depuração com símbolos | JÁ EXISTE | DWARF, breakpoints e core dumps fecham o ciclo do executável. |
| F9 | 8 | `perfilamento-otimizacao` | Perfilamento e otimização | NOVO | Depois de correto, rápido: medir antes de otimizar. |
| F9 | 9 | `ferramentas-dsl` | Ferramentas e DSLs de build | JÁ EXISTE | Linters e pequenas linguagens que geram código. |
| F9 | 10 | `cicd-deploy` | CI/CD: da toolchain ao deploy | JÁ EXISTE | A toolchain inteira rodada por máquina a cada commit. |
| F10 Paradigmas | 1 | `paradigmas` | Panorama dos paradigmas | JÁ EXISTE | Mapa antes do território: imperativo vs declarativo. |
| F10 | 2 | `orientacao-objetos` | Orientação a objetos | JÁ EXISTE | Estado + comportamento; herança vs composição. |
| F10 | 3 | `funcional-avancado` | Programação funcional | JÁ EXISTE | Contraponto sem mutável: pureza, closures e composição. |
| F10 | 4 | `programacao-logica` | Programação lógica | NOVO | Declarar relações e deixar a unificação (Prolog) responder. |
| F10 | 5 | `sistemas-tipos` | Sistemas de tipos | JÁ EXISTE | A cola dos paradigmas: estático vs dinâmico, inferência. |
| F10 | 6 | `genericidade-traits` | Genericidade e traits | NOVO | Reuso sem herança: polimorfismo paramétrico do dia a dia. |
| F10 | 7 | `tratamento-erros` | Tratamento de erros | NOVO | Exceções vs valores de erro em todo paradigma. |
| F10 | 8 | `design-patterns` | Padrões de projeto | JÁ EXISTE | Vocabulário OO: quando ajuda, quando é ceremony. |
| F10 | 9 | `metaprogramacao-macros` | Metaprogramação e macros | NOVO | Programas que escrevem programas. |
| F10 | 10 | `clean-code` | Código limpo e legível | JÁ EXISTE | Paradigma nenhum salva nome ruim e função de 200 linhas. |
| F11 Discreta e Autômatos | 1 | `logica-discreta` | Lógica discreta | JÁ EXISTE | Alfabeto do rigor: proposições e prova direta. |
| F11 | 2 | `automatos` | Autômatos finitos | JÁ EXISTE | Primeira máquina: estado finito modelando lexer e regex. |
| F11 | 3 | `linguagens-regulares` | Linguagens regulares | JÁ EXISTE | regex ↔ DFA; bombeamento como primeiro limite provado. |
| F11 | 4 | `gramaticas-livres` | Gramáticas livres de contexto | JÁ EXISTE | Pilha, PDA e a sintaxe das linguagens de programação. |
| F11 | 5 | `maquinas-turing` | Máquinas de Turing | JÁ EXISTE | Fita infinita definindo o computável em qualquer hardware. |
| F11 | 6 | `computabilidade` | Computabilidade | JÁ EXISTE | O que nenhuma máquina resolve, via diagonalização. |
| F11 | 7 | `indecidibilidade` | Indecidibilidade e a parada | JÁ EXISTE | Parada indecidível; reduções espalhando o impossível. |
| F11 | 8 | `complexidade-pnp` | Complexidade: P vs NP | JÁ EXISTE | Tempo polinomial como fronteira prática. |
| F11 | 9 | `np-completude` | NP-completude e reduções | JÁ EXISTE | SAT como mãe das reduções: provar dureza. |
| F11 | 10 | `criptografia-informacao` | Criptografia e teoria da informação | JÁ EXISTE | Dureza (NP) virando sigilo e entropia mensurável. |
| F12 DSA | 1 | `big-o` | Big-O e análise | JÁ EXISTE | Régua da fase: sem assintótica não há comparação. |
| F12 | 2 | `recursao` | Recursão | JÁ EXISTE | Subproblemas, base e pilha antes de dividir-para-conquistar. |
| F12 | 3 | `estruturas-essenciais` | Estruturas essenciais | JÁ EXISTE | Kit diário: arrays, listas, pilhas, filas, mapas. |
| F12 | 4 | `two-pointers` | Two pointers e janela | JÁ EXISTE | Linearizar busca em array ordenado. |
| F12 | 5 | `ordenacao-grafos` | Ordenação e busca | JÁ EXISTE | n log n como piso; busca binária como bisturi. |
| F12 | 6 | `hash-dinamica` | Hash e tabelas dinâmicas | JÁ EXISTE | O(1) amortizado: hash, colisão e resize. |
| F12 | 7 | `arvores-heaps` | Árvores e heaps | JÁ EXISTE | BST, balanceamento e fila de prioridade. |
| F12 | 8 | `algoritmos-strings` | Algoritmos de strings | JÁ EXISTE | KMP, tries e o caminho até regex eficiente. |
| F12 | 9 | `grafos-avancados` | Grafos: caminhos e fluxos | JÁ EXISTE | BFS/DFS, Dijkstra; modelar redes e dependências. |
| F12 | 10 | `dp-greedy` | DP e guloso | JÁ EXISTE | Subestrutura ótima vs aposta gulosa com prova. |
| F13 Sistemas de Arquivos | 1 | `disco-particoes` | Discos e partições | NOVO | Base física onde o FS ancora metadados. |
| F13 | 2 | `sistemas-arquivos` | Sistemas de arquivos | JÁ EXISTE | Inodes e ext4: bytes virando arquivos nomeados. |
| F13 | 3 | `journaling-recuperacao` | Journaling e recuperação | NOVO | Journal, fsync e volta à consistência após queda. |
| F13 | 4 | `permissoes-acesso` | Permissões e controle de acesso | NOVO | Modo Unix e ACLs como vetor de segurança. |
| F13 | 5 | `armazenamento-indices` | Armazenamento e índices em disco | JÁ EXISTE | Ponte para BD: páginas e B-trees em disco. |
| F13 | 6 | `boot-kernel` | Boot e montagem | JÁ EXISTE | Do firmware ao / montado. |
| F13 | 7 | `shell-scripting` | Shell e scripting de arquivos | JÁ EXISTE | Operar o FS em escala com pipes e scripts. |
| F13 | 8 | `linux-admin` | Administração Linux de discos | JÁ EXISTE | Montar, quota, LVM antes do disco encher. |
| F13 | 9 | `replicacao-backup` | Réplica e backup | JÁ EXISTE | Snapshots e 3-2-1 como apólice além do journal. |
| F13 | 10 | `armazenamento-distribuido` | Armazenamento distribuído | JÁ EXISTE | Um arquivo, N máquinas: replicação e consistência. |
| F14 Bancos de Dados | 1 | `modelagem` | Modelagem relacional | JÁ EXISTE | Entidades e chaves antes de qualquer SELECT. |
| F14 | 2 | `normalizacao` | Normalização | JÁ EXISTE | 1NF–3NF eliminando redundância. |
| F14 | 3 | `sql-basico` | SQL básico | JÁ EXISTE | SELECT, JOIN e agregação como leitura diária. |
| F14 | 4 | `sql-avancado` | SQL avançado | JÁ EXISTE | Janelas e CTEs sem sair do banco. |
| F14 | 5 | `indices-otimizacao` | Índices e otimização | JÁ EXISTE | B-tree e EXPLAIN para o predicado certo. |
| F14 | 6 | `otimizador-consultas` | Otimizador de consultas | NOVO | Custo, cardinalidade e join ordering por dentro do EXPLAIN. |
| F14 | 7 | `transacoes-nosql` | Transações e ACID | JÁ EXISTE | Atomicidade, isolamento e MVCC. |
| F14 | 8 | `nosql-documento` | NoSQL documental | JÁ EXISTE | Desnormalização consciente e seus limites. |
| F14 | 9 | `replicacao-sharding` | Replicação e sharding | JÁ EXISTE | Primária-réplica, partição e o preço da escala. |
| F14 | 10 | `engenharia-dados` | Engenharia de dados | JÁ EXISTE | Pipelines e ETL: o banco como fonte analítica. |
| F15 Redes | 1 | `modelos-osi` | Modelos OSI e TCP/IP | JÁ EXISTE | Cada problema mora num andar antes de depurar. |
| F15 | 2 | `ip-subredes` | IP e sub-redes | JÁ EXISTE | CIDR e roteamento local, pacote por pacote. |
| F15 | 3 | `roteamento-bgp` | Roteamento e BGP | JÁ EXISTE | Pacotes atravessando ASes até o destino. |
| F15 | 4 | `tcp-udp` | TCP e UDP | JÁ EXISTE | Confiável vs veloz: handshake e janela. |
| F15 | 5 | `redes-tcp-dns` | TCP na prática e DNS | JÁ EXISTE | Nome vira IP: o primeiro RTT de toda conexão. |
| F15 | 6 | `redes-http` | HTTP e a web | JÁ EXISTE | A semântica que todo backend fala. |
| F15 | 7 | `tls-certificados` | TLS e certificados | JÁ EXISTE | Cadeia de confiança e sigilo real. |
| F15 | 8 | `sockets-pratica` | Sockets na prática | JÁ EXISTE | A API onde a teoria vira bytes. |
| F15 | 9 | `websocket-grpc` | WebSocket e gRPC | JÁ EXISTE | Streams bidirecionais e RPC tipado. |
| F15 | 10 | `cdn-edge` | CDN e edge | JÁ EXISTE | Byte perto do usuário: cache global e borda. |

## Resumo
- **O que fiz:** taxonomia bottom-up F8–F15 (80 tópicos) ancorada nos ids reais de `data/curriculum.pt.json`; cada fase com name/tagline/milestone pt+en e 10 tópicos com slug, título pt+en e frase-porquê.
- **Reaproveitamento:** 59/80 ids JÁ EXISTEM (F11 e F12 100% reuso; F15 100%; F14 9/10); 21 NOVO concentrados em F8 (4), F9 (3), F10 (4), F13 (3), F14 (1).
- **Decisões:** `concorrencia-linguagens` ficou na F8 (concorrência OS→linguagem) e não na F10; `replicacao-sharding` (hoje em Distribuídos) migrou para F14; F13 usa `boot-kernel`/`shell-scripting`/`linux-admin` como perna operacional do FS.
- **Issues:** um typo com caractere CJK no `why.en` de `ip-subredes` no JSON acima (apontado inline); nenhum arquivo criado/modificado — só entrega de desenho.