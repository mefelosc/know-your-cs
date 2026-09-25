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
    { id: 'aritmetica', from: 0, to: 1, pt: { name: 'Aritmética', tagline: 'Do número inteiro à fração e ao percentual que aparece no mundo real.' }, en: { name: 'Arithmetic', tagline: 'From integers to fractions and the percentages of real life.' } },
    { id: 'potencias', from: 1, to: 2, pt: { name: 'Potências', tagline: 'Repetição, expoentes e raízes como atalhos para crescimento.' }, en: { name: 'Powers', tagline: 'Repetition, exponents and roots as shortcuts for growth.' } },
    { id: 'algebra', from: 2, to: 3, pt: { name: 'Álgebra', tagline: 'Letras, equações e o valor que ainda não conhecemos.' }, en: { name: 'Algebra', tagline: 'Letters, equations and the value we do not know yet.' } },
    { id: 'funcoes', from: 3, to: 4, pt: { name: 'Funções', tagline: 'Relacionar entradas e saídas, depois desenhar a relação.' }, en: { name: 'Functions', tagline: 'Relate inputs and outputs, then draw the relationship.' } },
    { id: 'notacao', from: 4, to: 5, pt: { name: 'Notação', tagline: 'Ler símbolos, índices e somatórios em voz alta.' }, en: { name: 'Notation', tagline: 'Read symbols, indices and summations out loud.' } },
    { id: 'logica', from: 5, to: 6, pt: { name: 'Lógica discreta', tagline: 'Conjuntos, quantificadores e provas que a computação formaliza.' }, en: { name: 'Discrete logic', tagline: 'Sets, quantifiers and proofs that computing formalises.' } },
    { id: 'conjuntos', from: 6, to: 7, pt: { name: 'Conjuntos e funções', tagline: 'Pertencer, relacionar e transformar coleções sem perder a definição.' }, en: { name: 'Sets and functions', tagline: 'Membership, relations and transformations without losing the definition.' } },
    { id: 'teoria-numeros', from: 7, to: 8, pt: { name: 'Teoria dos números', tagline: 'Divisibilidade, primos e aritmética modular.' }, en: { name: 'Number theory', tagline: 'Divisibility, primes and modular arithmetic.' } },
    { id: 'probabilidade', from: 8, to: 9, pt: { name: 'Probabilidade', tagline: 'Modelar incerteza antes de olhar os dados.' }, en: { name: 'Probability', tagline: 'Model uncertainty before looking at data.' } },
    { id: 'algebra-linear', from: 9, to: 10, pt: { name: 'Álgebra linear', tagline: 'Vetores e matrizes como transformações.' }, en: { name: 'Linear algebra', tagline: 'Vectors and matrices as transformations.' } },
    { id: 'calculo', from: 10, to: 11, pt: { name: 'Cálculo e otimização', tagline: 'Mudança, derivada e o caminho para um mínimo.' }, en: { name: 'Calculus and optimisation', tagline: 'Change, derivatives and the path to a minimum.' } },
    { id: 'combinatoria', from: 11, to: 12, pt: { name: 'Contagem', tagline: 'Escolher e ordenar sem enumerar tudo.' }, en: { name: 'Counting', tagline: 'Choose and order without enumerating everything.' } },
    { id: 'recorrencias', from: 12, to: 13, pt: { name: 'Recorrências e séries', tagline: 'Resolver o presente com o que veio antes e o que ainda não termina.' }, en: { name: 'Recurrences and series', tagline: 'Solve the present with what came before and what does not end.' } },
    { id: 'grafos', from: 13, to: 14, pt: { name: 'Grafos', tagline: 'Nós, arestas e caminhos como modelo de relações.' }, en: { name: 'Graphs', tagline: 'Nodes, edges and paths as a model of relationships.' } },
    { id: 'complexidade', from: 14, to: 15, pt: { name: 'Complexidade', tagline: 'Big-O para comparar custo sem depender de um cronômetro.' }, en: { name: 'Complexity', tagline: 'Big-O compares cost without relying on a stopwatch.' } },
  ],
  c2: [
    { id: 'python', from: 0, to: 2, pt: { name: 'Python e ambientes', tagline: 'A primeira linha, dependências e um projeto que sai da máquina.' }, en: { name: 'Python and environments', tagline: 'The first line, dependencies and a project that leaves the machine.' } },
    { id: 'estruturas', from: 2, to: 3, pt: { name: 'Estruturas de dados', tagline: 'Escolher a representação certa e medir o custo da escolha.' }, en: { name: 'Data structures', tagline: 'Choose the right representation and measure its cost.' } },
    { id: 'objetos', from: 3, to: 5, pt: { name: 'Objetos e memória', tagline: 'Estado, identidade, stack, heap e coleta.' }, en: { name: 'Objects and memory', tagline: 'State, identity, stack, heap and collection.' } },
    { id: 'qualidade', from: 5, to: 7, pt: { name: 'Evidência de qualidade', tagline: 'Depurar com método e testar para transformar uma correção em proteção.' }, en: { name: 'Evidence of quality', tagline: 'Debug with method and test to turn a fix into protection.' } },
    { id: 'texto', from: 7, to: 8, pt: { name: 'Ferramentas de texto', tagline: 'Expressões regulares e scripts para transformar dados.' }, en: { name: 'Text tools', tagline: 'Regular expressions and scripts to transform data.' } },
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
    { id: 'micro', from: 11, to: 14, pt: { name: 'Microarquitetura', tagline: 'Pipeline, cache e hierarquia de memória.' }, en: { name: 'Microarchitecture', tagline: 'Pipeline, cache and the memory hierarchy.' } },
    { id: 'paralelismo', from: 14, to: 17, pt: { name: 'Paralelismo', tagline: 'Previsão, vetores e várias instruções em paralelo.' }, en: { name: 'Parallelism', tagline: 'Prediction, vectors and several instructions in parallel.' } },
    { id: 'medida', from: 17, to: 21, pt: { name: 'Medir e otimizar', tagline: 'Benchmark, compilador, energia e estilos de ISA.' }, en: { name: 'Measure and optimise', tagline: 'Benchmarks, compilers, energy and ISA styles.' } },
  ],
  c5: [
    { id: 'boot', from: 0, to: 1, pt: { name: 'Boot e kernel', tagline: 'Do botão ligado ao primeiro processo de usuário.' }, en: { name: 'Boot and kernel', tagline: 'From power button to the first user process.' } },
    { id: 'processos', from: 1, to: 3, pt: { name: 'Processos e escalonamento', tagline: 'Dividir o tempo da CPU entre tarefas que acham que são donas dela.' }, en: { name: 'Processes and scheduling', tagline: 'Sharing CPU time among tasks that think they own it.' } },
    { id: 'memoria', from: 3, to: 9, pt: { name: 'Memória virtual', tagline: 'Cada processo com o seu endereço, traduzido a cada acesso.' }, en: { name: 'Virtual memory', tagline: 'Every process with its own address, translated on each access.' } },
    { id: 'isolamento', from: 9, to: 10, pt: { name: 'Proteção e isolamento', tagline: 'Um processo não lê a memória do outro, por construção.' }, en: { name: 'Protection and isolation', tagline: 'One process cannot read another memory, by construction.' } },
    { id: 'alocacao', from: 10, to: 13, pt: { name: 'Alocação e reciclagem', tagline: 'Malloc, coletor de lixo e copy-on-write em ação.' }, en: { name: 'Allocation and recycling', tagline: 'Malloc, garbage collector and copy-on-write at work.' } },
    { id: 'ipc', from: 13, to: 14, pt: { name: 'Processos conversando', tagline: 'Pipes, sinais e memória compartilhada entre processos.' }, en: { name: 'Processes talking', tagline: 'Pipes, signals and shared memory between processes.' } },
    { id: 'syscalls', from: 14, to: 15, pt: { name: 'Chamadas de sistema', tagline: 'A fronteira onde o programa pede e o kernel obedece.' }, en: { name: 'System calls', tagline: 'The border where the program asks and the kernel obeys.' } },
    { id: 'dispositivos', from: 15, to: 17, pt: { name: 'Drivers e discos', tagline: 'Falar com o hardware e organizar o que está embaixo do sistema de arquivos.' }, en: { name: 'Drivers and disks', tagline: 'Talking to hardware and organising what sits under the filesystem.' } },
    { id: 'arquivos', from: 17, to: 20, pt: { name: 'Sistemas de arquivos', tagline: 'Arquivos, journaling e quem pode ler o quê.' }, en: { name: 'Filesystems', tagline: 'Files, journaling and who may read what.' } },
    { id: 'shell', from: 20, to: 21, pt: { name: 'Shell e automação', tagline: 'Automatizar o tédio com um arquivo de texto.' }, en: { name: 'Shell and automation', tagline: 'Automating boredom with a text file.' } },
    { id: 'concorrencia', from: 21, to: 25, pt: { name: 'Concorrência', tagline: 'Threads, locks, deadlock e as corridas que embaralham contas.' }, en: { name: 'Concurrency', tagline: 'Threads, locks, deadlock and the races that scramble counts.' } },
    { id: 'containers', from: 25, to: 26, pt: { name: 'Virtualização e containers', tagline: 'Uma máquina inteira dentro de um processo.' }, en: { name: 'Virtualisation and containers', tagline: 'A whole machine inside one process.' } },
    { id: 'admin', from: 26, to: 27, pt: { name: 'Linux na mão', tagline: 'Administrar, observar e diagnosticar o sistema rodando.' }, en: { name: 'Linux hands-on', tagline: 'Administering, observing and diagnosing the running system.' } },
  ],
  c6: [
    { id: 'origem', from: 0, to: 2, pt: { name: 'Origem da rede', tagline: 'Pacotes, ARPANET, TCP/IP e a Web como camadas distintas.' }, en: { name: 'Network origins', tagline: 'Packets, ARPANET, TCP/IP and the Web as distinct layers.' } },
    { id: 'camadas', from: 2, to: 4, pt: { name: 'Camadas e HTTP', tagline: 'O mapa que separa cabo, protocolo e aplicação.' }, en: { name: 'Layers and HTTP', tagline: 'The map separating cable, protocol and application.' } },
    { id: 'enderecamento', from: 4, to: 6, pt: { name: 'Endereçamento', tagline: 'IPs, sub-redes e como um pacote encontra o caminho.' }, en: { name: 'Addressing', tagline: 'IPs, subnets and how a packet finds its way.' } },
    { id: 'transporte', from: 6, to: 8, pt: { name: 'Transporte', tagline: 'DNS, TCP e UDP: nome, garantia e velocidade.' }, en: { name: 'Transport', tagline: 'DNS, TCP and UDP: names, guarantees and speed.' } },
    { id: 'seguranca', from: 8, to: 9, pt: { name: 'Segurança de transporte', tagline: 'Certificados, chaves e o cadeado que a rede abre.' }, en: { name: 'Transport security', tagline: 'Certificates, keys and the lock the network opens.' } },
    { id: 'aplicacao', from: 9, to: 12, pt: { name: 'Aplicações de rede', tagline: 'WebSocket, sockets e CDN depois do protocolo.' }, en: { name: 'Network applications', tagline: 'WebSocket, sockets and CDN after the protocol.' } },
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
    { id: 'origem', from: 0, to: 2, pt: { name: 'Origem do programa', tagline: 'Ada, Babbage e a ideia de instrução guardada.' }, en: { name: 'Origins of programs', tagline: 'Ada, Babbage and the idea of stored instructions.' } },
    { id: 'automatos', from: 2, to: 5, pt: { name: 'Autômatos e interpreters', tagline: 'Reconhecer, interpretar e executar símbolos.' }, en: { name: 'Automata and interpreters', tagline: 'Recognise, interpret and execute symbols.' } },
    { id: 'traducao', from: 5, to: 8, pt: { name: 'Tradução e build', tagline: 'Compilador, linker e o caminho até o executável.' }, en: { name: 'Translation and build', tagline: 'Compiler, linker and the path to an executable.' } },
    { id: 'ferramentas', from: 8, to: 10, pt: { name: 'Ferramentas de linguagem', tagline: 'Debug, profiling e leitura de um programa compilado.' }, en: { name: 'Language tools', tagline: 'Debugging, profiling and reading a compiled program.' } },
    { id: 'tipos', from: 10, to: 11, pt: { name: 'Sistemas de tipos', tagline: 'O que o compilador pode garantir antes de executar.' }, en: { name: 'Type systems', tagline: 'What the compiler can guarantee before execution.' } },
    { id: 'paradigmas', from: 11, to: 19, pt: { name: 'Paradigmas', tagline: 'Funcional, lógico, concorrente e metaprogramação.' }, en: { name: 'Paradigms', tagline: 'Functional, logical, concurrent and metaprogramming.' } },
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
    { id: 'linguagens', from: 0, to: 3, pt: { name: 'Linguagens formais', tagline: 'Expressões regulares, gramáticas e máquinas de Turing.' }, en: { name: 'Formal languages', tagline: 'Regular expressions, grammars and Turing machines.' } },
    { id: 'limites', from: 3, to: 6, pt: { name: 'Limites e computabilidade', tagline: 'Onde a máquina termina e a prova encontra um muro.' }, en: { name: 'Limits and computability', tagline: 'Where the machine ends and proof meets a wall.' } },
    { id: 'complexidade', from: 6, to: 8, pt: { name: 'Complexidade', tagline: 'P versus NP e o preço de provar ou convencer.' }, en: { name: 'Complexity', tagline: 'P versus NP and the cost of proving or convincing.' } },
    { id: 'aproximacao', from: 8, to: 9, pt: { name: 'Aleatoriedade', tagline: 'Aceitar respostas boas quando a exata não vem.' }, en: { name: 'Randomness', tagline: 'Accept good answers when the exact one does not come.' } },
    { id: 'logica', from: 9, to: 10, pt: { name: 'Lógica computacional', tagline: 'SAT, verificação e prova assistida por máquina.' }, en: { name: 'Computational logic', tagline: 'SAT, verification and machine-checked proof.' } },
    { id: 'criptografia', from: 10, to: 11, pt: { name: 'Informação e criptografia', tagline: 'Entropia, segredo e limites da prova.' }, en: { name: 'Information and cryptography', tagline: 'Entropy, secrets and the limits of proof.' } },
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
    { id: 'kubernetes', from: 12, to: 14, pt: { name: 'Kubernetes', tagline: 'Pods, deploys, service mesh e observabilidade.' }, en: { name: 'Kubernetes', tagline: 'Pods, deploys, service mesh and observability.' } },
    { id: 'nuvem', from: 14, to: 17, pt: { name: 'Nuvem', tagline: 'Terraform, AWS e multi-região: infraestrutura como código.' }, en: { name: 'Cloud', tagline: 'Terraform, AWS and multi-region: infrastructure as code.' } },
    { id: 'devops', from: 17, to: 18, pt: { name: 'DevOps', tagline: 'A cultura e as práticas que juntam dev e operação.' }, en: { name: 'DevOps', tagline: 'The culture and practices that join dev and operations.' } },
    { id: 'capstone', from: 18, to: 19, pt: { name: 'Capstone', tagline: 'Uma plataforma interna, com GitOps e tudo.' }, en: { name: 'Capstone', tagline: 'An internal platform, with GitOps and all.' } },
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
    { id: 'gpu', from: 20, to: 30, pt: { name: 'GPU e aceleração', tagline: 'Arquitetura, memória, kernels e serving.' }, en: { name: 'GPU and acceleration', tagline: 'Architecture, memory, kernels and serving.' } },
    { id: 'transformers', from: 30, to: 39, pt: { name: 'Transformers e LLMs', tagline: 'Atenção, pré-treino, ajuste, avaliação e inferência.' }, en: { name: 'Transformers and LLMs', tagline: 'Attention, pretraining, adaptation, evaluation and inference.' } },
    { id: 'agentes', from: 39, to: 42, pt: { name: 'Agentes', tagline: 'ReAct, ferramentas, memória e os limites de segurança.' }, en: { name: 'Agents', tagline: 'ReAct, tools, memory and safety boundaries.' } },
    { id: 'capstones', from: 42, to: 45, pt: { name: 'Capstones', tagline: 'Três provas finais: tabela, sumarização e agente local.' }, en: { name: 'Capstones', tagline: 'Three final proofs: tables, summarisation and a local agent.' } },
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
