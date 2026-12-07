/**
 * TRILHAS — agrupamento didático DENTRO de cada campo (decisão do dono, 13/09/2026).
 *
 * O contrato do projeto continua o mesmo: `FIELDS[].blockIds` é a ordem plana que
 * governa cadeado, progresso e a lei de pré-requisitos (tools/lint_requires.py).
 * A trilha não muda nada disso: ela só diz COMO a ordem se lê — "você está na
 * trilha Memória virtual, bloco 3 de 10" — para o campo parar de parecer uma
 * fila única sem mapa.
 *
 * Regras (fiscalizadas em `trilhas.test.ts`):
 * - as trilhas de um campo são faixas [from, to) de `blockIds`, em ordem;
 * - cobrem o campo inteiro, sem buraco e sem sobreposição;
 * - têm nome e tagline nos dois idiomas.
 */
import { FIELDS, type FieldMeta } from './fields';
import { isBlockDone } from './progress';
import type { ProgressState } from './types';

export interface TrilhaRange {
  id: string;
  /** Início (inclusive) dentro de FIELDS[fieldId].blockIds. */
  from: number;
  /** Fim (exclusivo). */
  to: number;
  pt: { name: string; tagline: string };
  en: { name: string; tagline: string };
}

export interface Trilha extends TrilhaRange {
  fieldId: string;
  blockIds: string[];
}

export const TRILHAS: Record<string, TrilhaRange[]> = {
  c0: [
    { id: 'prologo', from: 0, to: 1, pt: { name: 'O porquê', tagline: 'Por que a computação existe e por que ela importa.' }, en: { name: 'The why', tagline: 'Why computing exists and why it matters.' } },
    { id: 'mapa', from: 1, to: 2, pt: { name: 'Mapa dos marcos', tagline: 'Os marcos da história antes de entrar em cada um.' }, en: { name: 'Landmark map', tagline: 'The history landmarks before entering each one.' } },
    { id: 'metodo', from: 2, to: 3, pt: { name: 'Método de estudo', tagline: 'Ritual, recuperação e revisão para transformar leitura em competência.' }, en: { name: 'Study method', tagline: 'Ritual, retrieval and review that turn reading into competence.' } },
    { id: 'computacao', from: 3, to: 4, pt: { name: 'Computação', tagline: 'Problema, regra, algoritmo e abstração: o que significa calcular.' }, en: { name: 'Computation', tagline: 'Problem, rule, algorithm and abstraction: what calculating means.' } },
    { id: 'aritmetica', from: 4, to: 5, pt: { name: 'Aritmética mínima', tagline: 'Estimativa, operação e unidade antes de automatizar a conta.' }, en: { name: 'Minimum arithmetic', tagline: 'Estimate, operation and unit before automating a calculation.' } },
    { id: 'representacao', from: 5, to: 6, pt: { name: 'Representação', tagline: 'Bits, bytes e convenções: como o mundo vira algo que a máquina guarda.' }, en: { name: 'Representation', tagline: 'Bits, bytes and conventions: how the world becomes something a machine can store.' } },
    { id: 'maquina', from: 6, to: 7, pt: { name: 'Anatomia da máquina', tagline: 'CPU, memória e I/O: as peças mínimas e a conversa entre elas.' }, en: { name: 'Machine anatomy', tagline: 'CPU, memory and I/O: the minimum parts and the conversation between them.' } },
    { id: 'programa', from: 7, to: 8, pt: { name: 'Programa', tagline: 'Do algoritmo ao código-fonte, do texto parado ao processo observável.' }, en: { name: 'Programs', tagline: 'From algorithm to source code, from still text to observable process.' } },
    { id: 'logica', from: 8, to: 9, pt: { name: 'Lógica de decisões', tagline: 'Condições, conectivos e tabelas para ler o comportamento do código.' }, en: { name: 'Decision logic', tagline: 'Conditions, connectives and tables for reading code behaviour.' } },
    { id: 'pensamento', from: 9, to: 10, pt: { name: 'Pensamento computacional', tagline: 'Decomposição e pseudocódigo antes da sintaxe.' }, en: { name: 'Computational thinking', tagline: 'Decomposition and pseudocode before syntax.' } },
    { id: 'bancada', from: 10, to: 12, pt: { name: 'Bancada', tagline: 'Editor e terminal montados e verificados no mesmo dia.' }, en: { name: 'Workbench', tagline: 'Editor and terminal assembled and verified on the same day.' } },
    { id: 'git', from: 12, to: 13, pt: { name: 'Git essencial', tagline: 'Fotos do estado do trabalho e o ciclo que protege tudo.' }, en: { name: 'Essential Git', tagline: 'Snapshots of the work and the loop that protects it.' } },
    { id: 'leitura', from: 13, to: 15, pt: { name: 'Ler e pesquisar', tagline: 'Inglês técnico, dúvida reproduzível e fonte primária.' }, en: { name: 'Read and research', tagline: 'Technical English, reproducible questions and primary sources.' } },
    { id: 'comunidade', from: 15, to: 16, pt: { name: 'Comunidade', tagline: 'Pedir ajuda com contexto e contribuir com uma mudança pequena.' }, en: { name: 'Community', tagline: 'Ask for help with context and contribute a small change.' } },
    { id: 'capstone', from: 16, to: 17, pt: { name: 'Primeiro repositório', tagline: 'Suas notas virando um repositório com história.' }, en: { name: 'First repository', tagline: 'Your notes becoming a repository with history.' } },
  ],
  c1: [
    { id: 'grandezas', from: 0, to: 3, pt: { name: 'Grandezas', tagline: 'Comparar, crescer e resolver: fração, potência e letra.' }, en: { name: 'Magnitudes', tagline: 'Compare, grow and solve: fraction, power and letter.' } },
    { id: 'funcoes', from: 3, to: 5, pt: { name: 'Funções e somas', tagline: 'A máquina de entrada e saída e a arte de somar muitos termos.' }, en: { name: 'Functions and sums', tagline: 'The input-output machine and the art of adding many terms.' } },
    { id: 'prova', from: 5, to: 7, pt: { name: 'Lógica e prova', tagline: 'Do quantificador ao argumento que convence qualquer leitor.' }, en: { name: 'Logic and proof', tagline: 'From quantifier to the argument that convinces any reader.' } },
    { id: 'discretos', from: 7, to: 10, pt: { name: 'Estruturas discretas', tagline: 'Conjuntos, indução e contagem: o vocabulário do resto do atlas.' }, en: { name: 'Discrete structures', tagline: 'Sets, induction and counting: the vocabulary of the rest of the atlas.' } },
    { id: 'numeros', from: 10, to: 11, pt: { name: 'Teoria dos números', tagline: 'Primos, congruências e o algoritmo mais antigo que ainda roda.' }, en: { name: 'Number theory', tagline: 'Primes, congruences and the oldest algorithm still running.' } },
    { id: 'grafos', from: 11, to: 12, pt: { name: 'Grafos', tagline: 'Nós, arestas e quando o problema pede um grafo.' }, en: { name: 'Graphs', tagline: 'Nodes, edges and when the problem asks for a graph.' } },
    { id: 'incerteza', from: 12, to: 13, pt: { name: 'Probabilidade e estatística', tagline: 'Descrever antes de apostar: dados, chance e a regra de Bayes.' }, en: { name: 'Probability and statistics', tagline: 'Describe before betting: data, chance and Bayes rule.' } },
    { id: 'ferramentas', from: 13, to: 15, pt: { name: 'Álgebra linear e cálculo', tagline: 'Vetores, matrizes e derivadas: as ferramentas do aprendizado de máquina.' }, en: { name: 'Linear algebra and calculus', tagline: 'Vectors, matrices and derivatives: the tools of machine learning.' } },
    { id: 'custo', from: 15, to: 17, pt: { name: 'Custo do algoritmo', tagline: 'Big-O e recorrências: precificar antes de programar.' }, en: { name: 'Algorithm cost', tagline: 'Big-O and recurrences: pricing before programming.' } },
  ],
  c2: [
    { id: 'lingua', from: 0, to: 4, pt: { name: 'A língua', tagline: 'Do pseudocódigo ao Python de verdade: guardar, decidir, repetir e decompor.' }, en: { name: 'The language', tagline: 'From pseudocode to real Python: store, decide, repeat and decompose.' } },
    { id: 'dados', from: 4, to: 9, pt: { name: 'Os dados e o que pode dar errado', tagline: 'Coleções, arquivos, erro tratado, ambiente e prova: o programa vira ferramenta.' }, en: { name: 'Data and what can go wrong', tagline: 'Collections, files, handled errors, environment and proof: the program becomes a tool.' } },
    { id: 'modelo', from: 9, to: 14, pt: { name: 'O modelo e as ferramentas', tagline: 'Classe, memória, iteração, regex e o projeto que fecha o campo.' }, en: { name: 'The model and the tools', tagline: 'Class, memory, iteration, regex and the project that closes the field.' } },
  ],
  c14: [
    { id: 'frontend', from: 0, to: 3, pt: { name: 'Frontend: HTML, CSS, JS e React', tagline: 'A página parada, a página viva e a página em componentes.' }, en: { name: 'Frontend: HTML, CSS, JS and React', tagline: 'The static page, the living page and the component page.' } },
    { id: 'fullstack', from: 3, to: 5, pt: { name: 'Do front ao back', tagline: 'O caminho completo: navegador, servidor, banco e auth.' }, en: { name: 'From front to back', tagline: 'The full path: browser, server, database and auth.' } },
    { id: 'docker', from: 5, to: 6, pt: { name: 'Docker e Compose', tagline: 'Da imagem ao multi-container: rodar igual em qualquer lugar.' }, en: { name: 'Docker and Compose', tagline: 'From image to multi-container: running the same anywhere.' } },
    { id: 'ux', from: 6, to: 7, pt: { name: 'HCI e UX', tagline: 'Acessibilidade e usabilidade que sobrevivem ao lançamento.' }, en: { name: 'HCI and UX', tagline: 'Accessibility and usability that survive the release.' } },
  ],
  c3: [
    { id: 'two-pointers', from: 0, to: 1, pt: { name: 'Padrões de varredura', tagline: 'Duas pontas e janela deslizante: varrer uma vez o que parece exigir duas.' }, en: { name: 'Scanning patterns', tagline: 'Two pointers and sliding windows: one pass where it looks like you need two.' } },
    { id: 'ordenacao', from: 1, to: 2, pt: { name: 'Ordenar e percorrer', tagline: 'Ordenação e travessia de grafos: o par que abre os problemas seguintes.' }, en: { name: 'Sorting and traversal', tagline: 'Sorting and graph traversal: the pair that opens the next problems.' } },
    { id: 'strings', from: 2, to: 3, pt: { name: 'Strings e busca em texto', tagline: 'KMP, Rabin-Karp e tries: procurar padrão sem reler tudo.' }, en: { name: 'Strings and text search', tagline: 'KMP, Rabin-Karp and tries: finding patterns without rereading everything.' } },
    { id: 'arvores', from: 3, to: 4, pt: { name: 'Árvores e heaps', tagline: 'Prioridade em O(1) e hierarquia em O(log n).' }, en: { name: 'Trees and heaps', tagline: 'Priority in O(1) and hierarchy in O(log n).' } },
    { id: 'union-find', from: 4, to: 5, pt: { name: 'Conjuntos disjuntos', tagline: 'Union-Find: juntar grupos e perguntar quem é do mesmo time, quase de graça.' }, en: { name: 'Disjoint sets', tagline: 'Union-Find: joining groups and asking who is on the same team, almost for free.' } },
    { id: 'recursao', from: 5, to: 6, pt: { name: 'Recursão e backtracking', tagline: 'Caso base, passo e desfazer: resolver explorando e voltando.' }, en: { name: 'Recursion and backtracking', tagline: 'Base case, step and undo: solving by exploring and coming back.' } },
    { id: 'hash', from: 6, to: 7, pt: { name: 'Hash e tabelas', tagline: 'A média O(1) que organiza de cache a índice de banco.' }, en: { name: 'Hashing and tables', tagline: 'The O(1) average that organises everything from caches to database indexes.' } },
    { id: 'dp', from: 7, to: 8, pt: { name: 'Programação dinâmica e gulosos', tagline: 'Guardar subresultados e escolher o melhor local: quando cada um funciona.' }, en: { name: 'Dynamic programming and greedy', tagline: 'Storing subresults and picking the local best: when each one works.' } },
    { id: 'grafos', from: 8, to: 11, pt: { name: 'Grafos: peso, cor e largura', tagline: 'Dijkstra, coloração e treewidth: do caminho mais curto ao problema NP domado por parâmetro.' }, en: { name: 'Graphs: weight, colour and width', tagline: 'Dijkstra, colouring and treewidth: from shortest path to an NP problem tamed by parameter.' } },
    { id: 'arvores-avancadas', from: 11, to: 12, pt: { name: 'Árvores balanceadas', tagline: 'Manter altura logarítmica enquanto insere e remove.' }, en: { name: 'Balanced trees', tagline: 'Keeping height logarithmic while inserting and deleting.' } },
  ],
  c4: [
    { id: 'transistor', from: 0, to: 1, pt: { name: 'Transistor', tagline: 'O componente que torna a computação pequena, confiável e barata.' }, en: { name: 'Transistor', tagline: 'The component that made computing small, reliable and cheap.' } },
    { id: 'sinais', from: 1, to: 3, pt: { name: 'Sinais', tagline: 'Do mundo analógico aos bits e à amostragem.' }, en: { name: 'Signals', tagline: 'From the analog world to bits and sampling.' } },
    { id: 'relogio', from: 3, to: 4, pt: { name: 'Relógio', tagline: 'O compasso que coordena circuitos sequenciais.' }, en: { name: 'Clock', tagline: 'The beat that coordinates sequential circuits.' } },
    { id: 'bits', from: 4, to: 11, pt: { name: 'Dados em bits', tagline: 'Inteiros, reais, texto, integridade e mídia.' }, en: { name: 'Data in bits', tagline: 'Integers, reals, text, integrity and media.' } },
    { id: 'booleana', from: 11, to: 14, pt: { name: 'Álgebra booleana', tagline: 'Verdadeiro, falso e as regras que viram circuito.' }, en: { name: 'Boolean algebra', tagline: 'True, false and the rules that become circuits.' } },
    { id: 'portas', from: 14, to: 22, pt: { name: 'Portas lógicas', tagline: 'Combinar decisões para somar, escolher e lembrar.' }, en: { name: 'Logic gates', tagline: 'Combine decisions to add, choose and remember.' } },
    { id: 'sintese', from: 22, to: 24, pt: { name: 'Máquinas de estado e HDL', tagline: 'Descrever, simular e sintetizar comportamento.' }, en: { name: 'State machines and HDL', tagline: 'Describe, simulate and synthesise behaviour.' } },
    { id: 'computador', from: 24, to: 26, pt: { name: 'Do circuito ao computador', tagline: 'Hardware, software e a primeira máquina completa.' }, en: { name: 'From circuit to computer', tagline: 'Hardware, software and the first complete machine.' } },
  ],
  c4b: [
    { id: 'origem', from: 0, to: 3, pt: { name: 'Origem da arquitetura', tagline: 'Do modelo armazenado à máquina que chega à mesa.' }, en: { name: 'Origins of architecture', tagline: 'From the stored-program model to the machine on the desk.' } },
    { id: 'isa', from: 3, to: 9, pt: { name: 'ISA e assembly', tagline: 'O contrato entre software e processador.' }, en: { name: 'ISA and assembly', tagline: 'The contract between software and processor.' } },
    { id: 'chamadas', from: 9, to: 11, pt: { name: 'Chamadas e exceções', tagline: 'Como funções e sistema conversam com o hardware.' }, en: { name: 'Calls and exceptions', tagline: 'How functions and the system talk to hardware.' } },
    { id: 'toolchain', from: 11, to: 15, pt: { name: 'Toolchain', tagline: 'Ligar, construir, depurar e perfilar: do objeto ao executável medido.' }, en: { name: 'Toolchain', tagline: 'Linking, building, debugging and profiling: from object to measured executable.' } },
    { id: 'micro', from: 15, to: 18, pt: { name: 'Microarquitetura', tagline: 'Pipeline, cache e hierarquia de memória.' }, en: { name: 'Microarchitecture', tagline: 'Pipeline, cache and the memory hierarchy.' } },
    { id: 'paralelismo', from: 18, to: 21, pt: { name: 'Paralelismo', tagline: 'Previsão, vetores e várias instruções em paralelo.' }, en: { name: 'Parallelism', tagline: 'Prediction, vectors and several instructions in parallel.' } },
    { id: 'medida', from: 21, to: 25, pt: { name: 'Medir e otimizar', tagline: 'Benchmark, compilador, energia e estilos de ISA.' }, en: { name: 'Measure and optimise', tagline: 'Benchmarks, compilers, energy and ISA styles.' } },
  ],
  c5: [
    { id: 'boot', from: 0, to: 1, pt: { name: 'Boot e kernel', tagline: 'Do botão ligado ao primeiro processo de usuário.' }, en: { name: 'Boot and kernel', tagline: 'From power button to the first user process.' } },
    { id: 'processos', from: 1, to: 3, pt: { name: 'Processos e escalonamento', tagline: 'Dividir o tempo da CPU entre tarefas que acham que são donas dela.' }, en: { name: 'Processes and scheduling', tagline: 'Sharing CPU time among tasks that think they own it.' } },
    { id: 'memoria', from: 3, to: 9, pt: { name: 'Memória virtual', tagline: 'Cada processo com o seu endereço, traduzido a cada acesso.' }, en: { name: 'Virtual memory', tagline: 'Every process with its own address, translated on each access.' } },
    { id: 'isolamento', from: 9, to: 10, pt: { name: 'Proteção e isolamento', tagline: 'Um processo não lê a memória do outro, por construção.' }, en: { name: 'Protection and isolation', tagline: 'One process cannot read another memory, by construction.' } },
    { id: 'alocacao', from: 10, to: 12, pt: { name: 'Alocação e cópia preguiçosa', tagline: 'Malloc e copy-on-write: compartilhar páginas até a primeira escrita.' }, en: { name: 'Allocation and lazy copies', tagline: 'Malloc and copy-on-write: sharing pages until the first write.' } },
    { id: 'ipc', from: 12, to: 13, pt: { name: 'Processos conversando', tagline: 'Pipes, sinais e memória compartilhada entre processos.' }, en: { name: 'Processes talking', tagline: 'Pipes, signals and shared memory between processes.' } },
    { id: 'syscalls', from: 13, to: 14, pt: { name: 'Chamadas de sistema', tagline: 'A fronteira onde o programa pede e o kernel obedece.' }, en: { name: 'System calls', tagline: 'The border where the program asks and the kernel obeys.' } },
    { id: 'dispositivos', from: 14, to: 16, pt: { name: 'Drivers e discos', tagline: 'Falar com o hardware e organizar o que está embaixo do sistema de arquivos.' }, en: { name: 'Drivers and disks', tagline: 'Talking to hardware and organising what sits under the filesystem.' } },
    { id: 'arquivos', from: 16, to: 19, pt: { name: 'Sistemas de arquivos', tagline: 'Arquivos, journaling e quem pode ler o quê.' }, en: { name: 'Filesystems', tagline: 'Files, journaling and who may read what.' } },
    { id: 'shell', from: 19, to: 20, pt: { name: 'Shell e automação', tagline: 'Automatizar o tédio com um arquivo de texto.' }, en: { name: 'Shell and automation', tagline: 'Automating boredom with a text file.' } },
    { id: 'concorrencia', from: 20, to: 24, pt: { name: 'Concorrência', tagline: 'Threads, locks, deadlock e as corridas que embaralham contas.' }, en: { name: 'Concurrency', tagline: 'Threads, locks, deadlock and the races that scramble counts.' } },
    { id: 'containers', from: 24, to: 25, pt: { name: 'Virtualização e containers', tagline: 'Uma máquina inteira dentro de um processo.' }, en: { name: 'Virtualisation and containers', tagline: 'A whole machine inside one process.' } },
    { id: 'admin', from: 25, to: 26, pt: { name: 'Linux na mão', tagline: 'Administrar, observar e diagnosticar o sistema rodando.' }, en: { name: 'Linux hands-on', tagline: 'Administering, observing and diagnosing the running system.' } },
  ],
  c6: [
    { id: 'origem', from: 0, to: 2, pt: { name: 'Origem da rede', tagline: 'Pacotes, ARPANET, TCP/IP e a Web como camadas distintas.' }, en: { name: 'Network origins', tagline: 'Packets, ARPANET, TCP/IP and the Web as distinct layers.' } },
    { id: 'camadas', from: 2, to: 4, pt: { name: 'Camadas e HTTP', tagline: 'O mapa que separa cabo, protocolo e aplicação.' }, en: { name: 'Layers and HTTP', tagline: 'The map separating cable, protocol and application.' } },
    { id: 'enderecamento', from: 4, to: 6, pt: { name: 'Endereçamento', tagline: 'IPs, sub-redes e como um pacote encontra o caminho.' }, en: { name: 'Addressing', tagline: 'IPs, subnets and how a packet finds its way.' } },
    { id: 'transporte', from: 6, to: 9, pt: { name: 'Transporte e sockets', tagline: 'DNS, TCP, UDP e o programa que fala a rede.' }, en: { name: 'Transport and sockets', tagline: 'DNS, TCP, UDP and the program that talks to the network.' } },
    { id: 'seguranca', from: 9, to: 10, pt: { name: 'Segurança de transporte', tagline: 'Certificados, chaves e o cadeado que a rede abre.' }, en: { name: 'Transport security', tagline: 'Certificates, keys and the lock the network opens.' } },
    { id: 'aplicacao', from: 10, to: 12, pt: { name: 'Aplicações de rede', tagline: 'WebSocket, gRPC e CDN depois do protocolo.' }, en: { name: 'Network applications', tagline: 'WebSocket, gRPC and CDN after the protocol.' } },
  ],
  c7: [
    { id: 'sql', from: 0, to: 2, pt: { name: 'SQL', tagline: 'Consultar dados: do SELECT simples às janelas e CTEs.' }, en: { name: 'SQL', tagline: 'Querying data: from plain SELECT to windows and CTEs.' } },
    { id: 'modelagem', from: 2, to: 4, pt: { name: 'Modelagem e normalização', tagline: 'Projetar o schema antes de escrever a primeira consulta.' }, en: { name: 'Modelling and normalisation', tagline: 'Designing the schema before writing the first query.' } },
    { id: 'armazenamento', from: 4, to: 5, pt: { name: 'Armazenamento e índices', tagline: 'Como a linha vira página em disco: B+tree e LSM.' }, en: { name: 'Storage and indexes', tagline: 'How a row becomes a page on disk: B+tree and LSM.' } },
    { id: 'otimizacao', from: 5, to: 7, pt: { name: 'Índices e otimizador', tagline: 'Fazer a consulta ler menos, e entender quem decide o plano.' }, en: { name: 'Indexes and optimiser', tagline: 'Making the query read less, and knowing who plans it.' } },
    { id: 'transacoes', from: 7, to: 8, pt: { name: 'Transações', tagline: 'ACID por dentro: o que acontece quando duas pessoas compram o último item.' }, en: { name: 'Transactions', tagline: 'ACID from the inside: what happens when two people buy the last item.' } },
    { id: 'nosql', from: 8, to: 9, pt: { name: 'NoSQL', tagline: 'Documento e chave-valor: quando abandonar a tabela.' }, en: { name: 'NoSQL', tagline: 'Document and key-value: when to drop the table.' } },
    { id: 'replicacao', from: 9, to: 10, pt: { name: 'Replicação e backup', tagline: 'Cópia, atraso e restauração no ponto certo do tempo.' }, en: { name: 'Replication and backup', tagline: 'Copies, lag and restoring at the right point in time.' } },
    { id: 'dados', from: 10, to: 11, pt: { name: 'Engenharia de dados', tagline: 'OLAP, ETL e warehouse: o dado saindo do operacional para a análise.' }, en: { name: 'Data engineering', tagline: 'OLAP, ETL and warehouse: data leaving operations for analysis.' } },
  ],
  c8: [
    { id: 'origem', from: 0, to: 1, pt: { name: 'Origem do programa', tagline: 'Ada, Babbage e a ideia de instrução guardada.' }, en: { name: 'Origins of programs', tagline: 'Ada, Babbage and the idea of stored instructions.' } },
    { id: 'traducao', from: 1, to: 4, pt: { name: 'Sintaxe, árvore e bytecode', tagline: 'Reconhecer, interpretar e executar símbolos.' }, en: { name: 'Syntax, tree and bytecode', tagline: 'Recognise, interpret and execute symbols.' } },
    { id: 'tipos', from: 4, to: 7, pt: { name: 'Memória, compilação e tipos', tagline: 'Coleta de lixo, compilador e o que o tipo garante antes de executar.' }, en: { name: 'Memory, compilation and types', tagline: 'Garbage collection, compiler and what the type guarantees before execution.' } },
    { id: 'paradigmas', from: 7, to: 15, pt: { name: 'Paradigmas', tagline: 'Funcional, lógico, concorrente e metaprogramação.' }, en: { name: 'Paradigms', tagline: 'Functional, logical, concurrent and metaprogramming.' } },
  ],
  c9: [
    { id: 'git', from: 0, to: 2, pt: { name: 'Git', tagline: 'Origem, ciclo diário, branches e recuperação.' }, en: { name: 'Git', tagline: 'Origins, daily cycle, branches and recovery.' } },
    { id: 'colaboracao', from: 2, to: 3, pt: { name: 'Colaboração', tagline: 'Revisão, leitura e trabalho em time sem cruzar limites.' }, en: { name: 'Collaboration', tagline: 'Review, reading and teamwork without stepping on boundaries.' } },
    { id: 'qualidade', from: 3, to: 5, pt: { name: 'Qualidade', tagline: 'Contrato, código legível e sinais de mutation testing.' }, en: { name: 'Quality', tagline: 'Contracts, readable code and mutation-testing signals.' } },
    { id: 'apis', from: 5, to: 8, pt: { name: 'APIs e mensageria', tagline: 'Fronteiras, filas, idempotência e cache.' }, en: { name: 'APIs and messaging', tagline: 'Boundaries, queues, idempotency and caching.' } },
    { id: 'arquitetura', from: 8, to: 12, pt: { name: 'Arquitetura e escala', tagline: 'Do desenho de sistema aos padrões que precisam de contexto.' }, en: { name: 'Architecture and scale', tagline: 'From system design to patterns that need context.' } },
    { id: 'entrega', from: 12, to: 14, pt: { name: 'Entrega e operação', tagline: 'CI/CD, observabilidade e o serviço em produção.' }, en: { name: 'Delivery and operations', tagline: 'CI/CD, observability and the service in production.' } },
    { id: 'legado', from: 14, to: 15, pt: { name: 'Legado', tagline: 'Refatorar sem parar o negócio.' }, en: { name: 'Legacy', tagline: 'Refactor without stopping the business.' } },
  ],
  c10: [
    { id: 'linguagens', from: 0, to: 3, pt: { name: 'Linguagens formais', tagline: 'Expressões regulares, autômatos e gramáticas livres: o que cada máquina reconhece.' }, en: { name: 'Formal languages', tagline: 'Regular expressions, automata and context-free grammars: what each machine recognises.' } },
    { id: 'limites', from: 3, to: 6, pt: { name: 'Limites e computabilidade', tagline: 'Onde a máquina termina e a prova encontra um muro.' }, en: { name: 'Limits and computability', tagline: 'Where the machine ends and proof meets a wall.' } },
    { id: 'complexidade', from: 6, to: 9, pt: { name: 'Complexidade', tagline: 'Indecidibilidade, P versus NP e o preço de provar ou convencer.' }, en: { name: 'Complexity', tagline: 'Undecidability, P versus NP and the cost of proving or convincing.' } },
    { id: 'aproximacao', from: 9, to: 10, pt: { name: 'Aleatoriedade', tagline: 'Aceitar respostas boas quando a exata não vem.' }, en: { name: 'Randomness', tagline: 'Accept good answers when the exact one does not come.' } },
    { id: 'logica', from: 10, to: 11, pt: { name: 'Lógica computacional', tagline: 'SAT, verificação e prova assistida por máquina.' }, en: { name: 'Computational logic', tagline: 'SAT, verification and machine-checked proof.' } },
    { id: 'criptografia', from: 11, to: 12, pt: { name: 'Informação e criptografia', tagline: 'Entropia, segredo e limites da prova.' }, en: { name: 'Information and cryptography', tagline: 'Entropy, secrets and the limits of proof.' } },
  ],
  c11: [
    { id: 'distribuidos', from: 0, to: 1, pt: { name: 'Sistemas distribuídos', tagline: 'Várias máquinas fingindo ser uma, com falha em todo lugar.' }, en: { name: 'Distributed systems', tagline: 'Several machines pretending to be one, with failure everywhere.' } },
    { id: 'consenso', from: 1, to: 2, pt: { name: 'Consenso', tagline: 'Raft e Paxos: concordar apesar de queda e atraso.' }, en: { name: 'Consensus', tagline: 'Raft and Paxos: agreeing despite crashes and delays.' } },
    { id: 'replicacao', from: 2, to: 4, pt: { name: 'Replicação e cópias', tagline: 'Manter o dado em vários lugares sem perder a conta.' }, en: { name: 'Replication and copies', tagline: 'Keeping data in several places without losing count.' } },
    { id: 'cap', from: 4, to: 5, pt: { name: 'Consistência e CAP', tagline: 'O que CAP quer dizer, sem mito.' }, en: { name: 'Consistency and CAP', tagline: 'What CAP means, without the myth.' } },
    { id: 'tempo', from: 5, to: 6, pt: { name: 'Tempo e ordem', tagline: 'Relógios lógicos: sem relógio global, quem veio antes?' }, en: { name: 'Time and order', tagline: 'Logical clocks: without a global clock, what came first?' } },
    { id: 'falhas', from: 6, to: 8, pt: { name: 'Falhas e resiliência', tagline: 'Detectar, isolar e degradar com elegância.' }, en: { name: 'Failures and resilience', tagline: 'Detecting, isolating and degrading gracefully.' } },
    { id: 'streaming', from: 8, to: 10, pt: { name: 'Streaming e mensageria', tagline: 'Kafka, offsets e semânticas de entrega.' }, en: { name: 'Streaming and messaging', tagline: 'Kafka, offsets and delivery semantics.' } },
    { id: 'armazenamento', from: 10, to: 11, pt: { name: 'Armazenamento distribuído', tagline: 'GFS, Dynamo e S3: guardar byte em escala.' }, en: { name: 'Distributed storage', tagline: 'GFS, Dynamo and S3: storing bytes at scale.' } },
    { id: 'transacoes', from: 11, to: 12, pt: { name: 'Transações distribuídas', tagline: '2PC, saga e outbox: a compra que atravessa serviços.' }, en: { name: 'Distributed transactions', tagline: '2PC, saga and outbox: the purchase crossing services.' } },
  ],
  c12: [
    { id: 'fundamentos', from: 0, to: 1, pt: { name: 'Fundamentos', tagline: 'O vocabulário da segurança: ameaça, risco e defesa em camadas.' }, en: { name: 'Foundations', tagline: 'The vocabulary of security: threat, risk and defence in layers.' } },
    { id: 'cripto', from: 1, to: 4, pt: { name: 'Criptografia', tagline: 'Simétrica, PKI e TLS: cifrar, assinar e provar identidade.' }, en: { name: 'Cryptography', tagline: 'Symmetric, PKI and TLS: encrypting, signing and proving identity.' } },
    { id: 'ataques', from: 4, to: 6, pt: { name: 'Ataques comuns', tagline: 'Hacking ético e OWASP: o que exploram contra o seu código.' }, en: { name: 'Common attacks', tagline: 'Ethical hacking and OWASP: what gets exploited against your code.' } },
    { id: 'auth', from: 6, to: 7, pt: { name: 'Autenticação e autorização', tagline: 'Senha, MFA, JWT e OAuth2 do começo ao fim.' }, en: { name: 'Authentication and authorisation', tagline: 'Password, MFA, JWT and OAuth2 end to end.' } },
    { id: 'devsecops', from: 7, to: 8, pt: { name: 'Código seguro', tagline: 'Segurança dentro do pipeline, não na véspera do lançamento.' }, en: { name: 'Secure code', tagline: 'Security inside the pipeline, not the night before launch.' } },
    { id: 'redes', from: 8, to: 9, pt: { name: 'Segurança de redes', tagline: 'Firewall, VPN e análise de tráfego.' }, en: { name: 'Network security', tagline: 'Firewall, VPN and traffic analysis.' } },
    { id: 'forense', from: 9, to: 11, pt: { name: 'Forense e resposta', tagline: 'Investigar depois do incidente e escrever o que aconteceu.' }, en: { name: 'Forensics and response', tagline: 'Investigating after the incident and writing down what happened.' } },
    { id: 'privacidade', from: 11, to: 12, pt: { name: 'Privacidade e LGPD', tagline: 'Dado pessoal como decisão de produto, não rodapé jurídico.' }, en: { name: 'Privacy and LGPD', tagline: 'Personal data as a product decision, not a legal footnote.' } },
    { id: 'pentest', from: 12, to: 13, pt: { name: 'Pentest e red team', tagline: 'Atacar por contrato, com metodologia e relatório.' }, en: { name: 'Pentest and red team', tagline: 'Attacking under contract, with method and report.' } },
  ],
  c13: [
    { id: 'mapa', from: 0, to: 1, pt: { name: 'IA: o mapa', tagline: 'O que é aprendizado de máquina e o que ele não é.' }, en: { name: 'AI: the map', tagline: 'What machine learning is and what it is not.' } },
    { id: 'fundamentos', from: 1, to: 6, pt: { name: 'Fundamentos', tagline: 'Busca, modelos clássicos e a base lexical que vem antes dos transformers.' }, en: { name: 'Foundations', tagline: 'Search, classic models and the lexical base before transformers.' } },
    { id: 'modelos', from: 6, to: 9, pt: { name: 'Modelos e validação', tagline: 'Regressão, árvores e redes: medir antes de complicar.' }, en: { name: 'Models and validation', tagline: 'Regression, trees and networks: measure before complicating.' } },
    { id: 'aplicacoes', from: 9, to: 12, pt: { name: 'Aplicações', tagline: 'Visão, modelos de linguagem e a primeira ponte para agentes.' }, en: { name: 'Applications', tagline: 'Vision, language models and the first bridge to agents.' } },
    { id: 'qualidade', from: 12, to: 19, pt: { name: 'Avaliação e treino', tagline: 'Features, regularização, otimização e escala.' }, en: { name: 'Evaluation and training', tagline: 'Features, regularisation, optimisation and scale.' } },
    { id: 'recuperacao', from: 19, to: 20, pt: { name: 'Recuperação', tagline: 'Buscar por significado antes de gerar uma resposta.' }, en: { name: 'Retrieval', tagline: 'Search by meaning before generating an answer.' } },
    { id: 'transformers', from: 20, to: 29, pt: { name: 'Transformers e LLMs', tagline: 'Atenção, pré-treino, ajuste, avaliação e inferência.' }, en: { name: 'Transformers and LLMs', tagline: 'Attention, pretraining, adaptation, evaluation and inference.' } },
    { id: 'agentes', from: 29, to: 32, pt: { name: 'Agentes', tagline: 'ReAct, ferramentas, memória e os limites de segurança.' }, en: { name: 'Agents', tagline: 'ReAct, tools, memory and safety boundaries.' } },
    { id: 'capstones', from: 32, to: 35, pt: { name: 'Capstones', tagline: 'Três provas finais: tabela, sumarização e agente local.' }, en: { name: 'Capstones', tagline: 'Three final proofs: tables, summarisation and a local agent.' } },
  ],
  c16: [
    { id: 'devops', from: 0, to: 2, pt: { name: 'DevOps e Kubernetes', tagline: 'Cultura, pipeline e cluster: operar o que foi empacotado.' }, en: { name: 'DevOps and Kubernetes', tagline: 'Culture, pipeline and cluster: operating what was packed.' } },
    { id: 'nuvem', from: 2, to: 5, pt: { name: 'Nuvem como código', tagline: 'Terraform, AWS e multi-região: infraestrutura declarada.' }, en: { name: 'Cloud as code', tagline: 'Terraform, AWS and multi-region: declared infrastructure.' } },
    { id: 'producao', from: 5, to: 7, pt: { name: 'Produção de verdade', tagline: 'Service mesh, observabilidade e a plataforma interna que fecha o campo.' }, en: { name: 'Real production', tagline: 'Service mesh, observability and the internal platform that closes the field.' } },
  ],
  c18: [
    { id: 'arquitetura', from: 0, to: 1, pt: { name: 'Arquitetura da GPU', tagline: 'SMs, warps e a hierarquia de memória antes de qualquer kernel.' }, en: { name: 'GPU architecture', tagline: 'SMs, warps and the memory hierarchy before any kernel.' } },
    { id: 'cuda', from: 1, to: 7, pt: { name: 'CUDA na mão', tagline: 'Kernels, memória, profiling, bibliotecas e precisão: medir antes de acelerar.' }, en: { name: 'CUDA hands-on', tagline: 'Kernels, memory, profiling, libraries and precision: measuring before accelerating.' } },
    { id: 'escala', from: 7, to: 10, pt: { name: 'Escala e serving', tagline: 'Treino distribuído, TPU e o custo por token em produção.' }, en: { name: 'Scale and serving', tagline: 'Distributed training, TPUs and the cost per token in production.' } },
  ],
  c15: [
    { id: 'projeto', from: 0, to: 1, pt: { name: 'Projeto final', tagline: 'Escopo, MVP e demo pública: o curso virando prova.' }, en: { name: 'Final project', tagline: 'Scope, MVP and public demo: the course becoming proof.' } },
    { id: 'entrevistas', from: 1, to: 4, pt: { name: 'Entrevistas', tagline: 'Técnica, comportamental e system design ao vivo.' }, en: { name: 'Interviews', tagline: 'Technical, behavioural and live system design.' } },
    { id: 'portfolio', from: 4, to: 6, pt: { name: 'Portfólio e open source', tagline: 'Mostrar trabalho e contribuir com o código dos outros.' }, en: { name: 'Portfolio and open source', tagline: 'Showing work and contributing to other people code.' } },
    { id: 'carreira', from: 6, to: 8, pt: { name: 'Carreira e comunicação', tagline: 'Vaga, freela, primeiros 90 dias e a escrita técnica.' }, en: { name: 'Career and communication', tagline: 'Job, freelance, first 90 days and technical writing.' } },
    { id: 'etica', from: 8, to: 10, pt: { name: 'Ética e futuro', tagline: 'Avaliar tecnologia pelo fundamento, não pelo hype.' }, en: { name: 'Ethics and future', tagline: 'Judging technology by fundamentals, not hype.' } },
  ],
};

/** Trilhas de um campo, já com os blocos resolvidos de FIELDS. */
export function fieldTrilhas(fieldId: string): Trilha[] {
  const field = FIELDS.find((f) => f.id === fieldId);
  if (!field) return [];
  return (TRILHAS[fieldId] ?? []).map((r) => ({
    ...r,
    fieldId,
    blockIds: field.blockIds.slice(r.from, r.to)
  }));
}

/** Trilhas de um campo com progresso derivado (para os rails e a barra). */
export function fieldTrilhasProgress(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  fieldId: string
): { trilha: Trilha; done: number; total: number }[] {
  return fieldTrilhas(fieldId).map((trilha) => ({
    trilha,
    ...trilhaScore(p, resourceCounts, trilha)
  }));
}

/** Progresso de uma trilha: quantos blocos concluídos (mesma regra do campo). */
export function trilhaScore(
  p: ProgressState,
  resourceCounts: Record<string, number>,
  trilha: Trilha
): { done: number; total: number } {
  const done = trilha.blockIds.filter((id) => isBlockDone(p, id, resourceCounts[id] ?? 0)).length;
  return { done, total: trilha.blockIds.length };
}

/** Onde um bloco mora: campo, trilha e posição dentro da trilha. */
export function trilhaOf(
  blockId: string
): { field: FieldMeta; trilha: Trilha; index: number; total: number } | null {
  for (const field of FIELDS) {
    for (const trilha of fieldTrilhas(field.id)) {
      const index = trilha.blockIds.indexOf(blockId);
      if (index >= 0) return { field, trilha, index, total: trilha.blockIds.length };
    }
  }
  return null;
}
