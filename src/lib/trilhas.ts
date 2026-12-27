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
  'aprender-a-aprender': [
    { id: 'metodo', from: 0, to: 3, pt: { name: 'Método', tagline: 'Por que computar existe, como estudar e como pedir à IA que pergunte.' }, en: { name: 'Method', tagline: 'Why computing exists, how to study and how to ask AI to question you.' } },
    { id: 'ia', from: 3, to: 6, pt: { name: 'Inglês e IA por dentro', tagline: 'Ler docs sem tradutor, abrir a máquina que gera texto e escrever o contrato.' }, en: { name: 'English and AI inside', tagline: 'Read docs without a translator, open the text machine and write the contract.' } },
    { id: 'pesquisa', from: 6, to: 7, pt: { name: 'Pesquisa e verificação', tagline: 'A bancada que fecha a rampa: fonte primária, RFC e experimento que decide.' }, en: { name: 'Research and verification', tagline: 'The workbench that closes the ramp: primary source, RFC and the deciding experiment.' } },
  ],
  'contar-e-calcular': [
    { id: 'computacao', from: 0, to: 2, pt: { name: 'O que é computar', tagline: 'Problema, regra e símbolo: computar antes de existir computador.' }, en: { name: 'What computing is', tagline: 'Problem, rule and symbol: computing before computers existed.' } },
    { id: 'aritmetica', from: 2, to: 4, pt: { name: 'Aritmética e o primeiro algoritmo', tagline: 'Estimar, operar e conferir a conta; depois o laço que sobreviveu 2.300 anos.' }, en: { name: 'Arithmetic and the first algorithm', tagline: 'Estimate, operate and check the arithmetic; then the loop that survived 2,300 years.' } },
    { id: 'mecanismos', from: 4, to: 7, pt: { name: 'A máquina entra em cena', tagline: 'Álgebra escrita, a conta virando engrenagem e o tear lendo cartão.' }, en: { name: 'The machine takes the stage', tagline: 'Written algebra, arithmetic becoming gears and the loom reading a card.' } },
    { id: 'industria', from: 7, to: 10, pt: { name: 'A indústria do cálculo', tagline: 'O projeto que não ficou pronto, o censo que virou empresa e quem calculava à mão.' }, en: { name: 'The computing industry', tagline: 'The project that was never finished, the census that became a company and the people who computed by hand.' } },
  ],
  'logica-e-informacao': [
    { id: 'logica', from: 0, to: 3, pt: { name: 'Lógica', tagline: 'Proposições, conectivos e a álgebra que vira relé: Shannon traduz a lógica em circuito.' }, en: { name: 'Logic', tagline: 'Propositions, connectives and the algebra that becomes a relay: Shannon translates logic into a circuit.' } },
    { id: 'representacao', from: 3, to: 7, pt: { name: 'Representação', tagline: 'Códigos, Unicode, bits e o mundo amostrado: como tudo vira algo que a máquina guarda.' }, en: { name: 'Representation', tagline: 'Codes, Unicode, bits and a sampled world: how everything becomes something a machine stores.' } },
    { id: 'compressao', from: 7, to: 8, pt: { name: 'Compressão', tagline: 'Corrida, frequência e entropia: o piso que nenhum codec atravessa.' }, en: { name: 'Compression', tagline: 'Runs, frequency and entropy: the floor no codec crosses.' } },
    { id: 'integridade', from: 8, to: 9, pt: { name: 'Integridade', tagline: 'Paridade, checksum e CRC: o bit que denuncia o próprio erro.' }, en: { name: 'Integrity', tagline: 'Parity, checksum and CRC: the bit that reports its own error.' } },
    { id: 'programa', from: 9, to: 11, pt: { name: 'Programa', tagline: 'Do código-fonte ao processo observável, e o pseudocódigo antes da sintaxe.' }, en: { name: 'Programs', tagline: 'From source code to observable process, and pseudocode before syntax.' } },
  ],
  c1: [
    { id: 'grandezas', from: 0, to: 3, pt: { name: 'Grandezas', tagline: 'Comparar, crescer e resolver: fração, potência e letra.' }, en: { name: 'Magnitudes', tagline: 'Compare, grow and solve: fraction, power and letter.' } },
    { id: 'funcoes', from: 3, to: 5, pt: { name: 'Funções e somas', tagline: 'A máquina de entrada e saída e a arte de somar muitos termos.' }, en: { name: 'Functions and sums', tagline: 'The input-output machine and the art of adding many terms.' } },
    { id: 'prova', from: 5, to: 7, pt: { name: 'Lógica e prova', tagline: 'Do quantificador ao argumento que convence qualquer leitor.' }, en: { name: 'Logic and proof', tagline: 'From quantifier to the argument that convinces any reader.' } },
    { id: 'discretos', from: 7, to: 10, pt: { name: 'Estruturas discretas', tagline: 'Conjuntos, indução e contagem: o vocabulário do resto do atlas.' }, en: { name: 'Discrete structures', tagline: 'Sets, induction and counting: the vocabulary of the rest of the atlas.' } },
    { id: 'numeros', from: 10, to: 11, pt: { name: 'Teoria dos números', tagline: 'Primos, congruências e o algoritmo mais antigo que ainda roda.' }, en: { name: 'Number theory', tagline: 'Primes, congruences and the oldest algorithm still running.' } },
    { id: 'grafos', from: 11, to: 12, pt: { name: 'Grafos', tagline: 'Nós, arestas e quando o problema pede um grafo.' }, en: { name: 'Graphs', tagline: 'Nodes, edges and when the problem asks for a graph.' } },
    { id: 'incerteza', from: 12, to: 13, pt: { name: 'Probabilidade e estatística', tagline: 'Descrever antes de apostar: dados, chance e a regra de Bayes.' }, en: { name: 'Probability and statistics', tagline: 'Describe before betting: data, chance and Bayes rule.' } },
    { id: 'custo', from: 13, to: 15, pt: { name: 'Custo do algoritmo', tagline: 'Big-O e recorrências: precificar antes de programar.' }, en: { name: 'Algorithm cost', tagline: 'Big-O and recurrences: pricing before programming.' } },
    { id: 'ferramentas', from: 15, to: 17, pt: { name: 'Álgebra linear e cálculo', tagline: 'Vetores, matrizes e derivadas: as ferramentas do aprendizado de máquina.' }, en: { name: 'Linear algebra and calculus', tagline: 'Vectors, matrices and derivatives: the tools of machine learning.' } },
  ],
  'mapa-do-predio': [
    { id: 'mapa', from: 0, to: 1, pt: { name: 'O mapa', tagline: 'Da tecla ao pixel numa passada: dez estações, o dono de cada uma e a promissória que cada Parte paga.' }, en: { name: 'The map', tagline: 'From keypress to pixel in one pass: ten stations, their owners and the IOU each Part pays.' } },
    { id: 'maquina-so', from: 1, to: 5, pt: { name: 'Máquina e sistema', tagline: 'Do interruptor à CPU, à tradução em linguagens, ao kernel árbitro e à bancada com Git: os panoramas que abrem cada porta.' }, en: { name: 'Machine and system', tagline: 'From switch to CPU, to translation into languages, to the referee kernel and the bench with Git: the panoramas that open each door.' } },
    { id: 'dados-fronteira', from: 5, to: 9, pt: { name: 'Dados e fronteira', tagline: 'Algoritmos no tamanho certo, redes e bancos, a porta vigiada da web aberta e a fronteira onde a regra é aprendida.' }, en: { name: 'Data and frontier', tagline: 'Algorithms at the right size, networks and databases, the guarded door of the open web and the frontier where the rule is learned.' } },
  ],
  'eletricidade-ao-chip': [
    { id: 'circuito', from: 0, to: 3, pt: { name: 'Circuito e chave', tagline: 'Banda proibida, lei de Ohm e o interruptor que se comanda por eletricidade.' }, en: { name: 'Circuit and switch', tagline: 'Band gap, Ohm law and the switch commanded by electricity.' } },
    { id: 'transistor', from: 3, to: 6, pt: { name: 'Transistor e sinal', tagline: 'A válvula vira grão sólido, o par CMOS economiza e o contínuo vira discreto.' }, en: { name: 'Transistor and signal', tagline: 'The tube becomes a solid grain, the CMOS pair saves power and the continuous becomes discrete.' } },
    { id: 'chip', from: 6, to: 9, pt: { name: 'Do circuito ao chip', tagline: 'Tudo num cristal só, a dobra que virou profecia e a fábrica que desenha em silício.' }, en: { name: 'From circuit to chip', tagline: 'Everything on one crystal, the doubling that became a prophecy and the factory that draws on silicon.' } },
  ],
  'logica-digital': [
    { id: 'portas', from: 0, to: 3, pt: { name: 'Portas e bits', tagline: 'Verdadeiro, falso, a porta que constrói todas e a convenção que guarda o sinal.' }, en: { name: 'Gates and bits', tagline: 'True, false, the gate that builds them all and the convention that stores the sign.' } },
    { id: 'aritmetica', from: 3, to: 7, pt: { name: 'Aritmética em portas', tagline: 'Somar, selecionar, calcular e enxugar: o caminho até a ULA e o mapa que corta portas.' }, en: { name: 'Arithmetic in gates', tagline: 'Add, select, compute and shrink: the road to the ALU and the map that cuts gates.' } },
    { id: 'sequenciais', from: 7, to: 10, pt: { name: 'Circuitos sequenciais', tagline: 'Relógio, memória de 1 bit, registradores e contadores: o circuito ganha tempo.' }, en: { name: 'Sequential circuits', tagline: 'Clock, 1-bit memory, registers and counters: the circuit gains time.' } },
    { id: 'memoria', from: 10, to: 13, pt: { name: 'Memória e barramento', tagline: 'SRAM contra DRAM, a busca por conteúdo e o fio tri-state que divide o barramento.' }, en: { name: 'Memory and bus', tagline: 'SRAM against DRAM, lookup by content and the tri-state wire that shares the bus.' } },
    { id: 'representacao', from: 13, to: 15, pt: { name: 'Estado e ponto flutuante', tagline: 'Máquinas de estado e o formato que representa o real.' }, en: { name: 'State and floating point', tagline: 'State machines and the format that represents the real.' } },
  ],
  'programa-armazenado': [
    { id: 'arquitetura', from: 0, to: 7, pt: { name: 'A máquina e o contrato', tagline: 'Do modelo armazenado à ISA, ao código de máquina, ao primeiro programa e ao boot.' }, en: { name: 'The machine and the contract', tagline: 'From the stored-program model to the ISA, machine code, the first program and boot.' } },
    { id: 'micro', from: 7, to: 10, pt: { name: 'Microarquitetura', tagline: 'Datapath, pipeline e o desvio que o cano não pode esperar.' }, en: { name: 'Microarchitecture', tagline: 'Datapath, pipeline and the branch the pipe cannot wait for.' } },
    { id: 'desempenho', from: 10, to: 13, pt: { name: 'Memória e desempenho', tagline: 'Cache, vetores e a batalha das ISAs no mundo real.' }, en: { name: 'Memory and performance', tagline: 'Cache, vectors and the ISA battle in the real world.' } },
  ],
  'assembly-montador': [
    { id: 'nomes', from: 0, to: 2, pt: { name: 'Do número ao nome', tagline: 'Assembly e o gesto de Wilkes: dar um nome legível a cada código de operação.' }, en: { name: 'From number to name', tagline: 'Assembly and Wilkes\' gesture: give a readable name to every operation code.' } },
    { id: 'enderecos-pilha', from: 2, to: 5, pt: { name: 'Endereço, pilha e chamada', tagline: 'Onde o operando mora, como o quadro se forma e quem salva o quê numa chamada.' }, en: { name: 'Address, stack and call', tagline: 'Where the operand lives, how the frame forms and who saves what on a call.' } },
    { id: 'kernel', from: 5, to: 6, pt: { name: 'A porta do kernel', tagline: 'Vetor, máscara e retorno: o aviso que interrompe o fluxo sem perder o fio.' }, en: { name: 'The kernel door', tagline: 'Vector, mask and return: the notice that interrupts the flow without losing the thread.' } },
    { id: 'montador', from: 6, to: 8, pt: { name: 'O montador', tagline: 'Duas passadas, uma tabela de símbolos e cem linhas que traduzem texto em byte.' }, en: { name: 'The assembler', tagline: 'Two passes, one symbol table and a hundred lines that turn text into bytes.' } },
  ],
  'primeira-geracao': [
    { id: 'ensinar', from: 0, to: 3, pt: { name: 'A máquina aprende a ler', tagline: 'O A-0 na fita, a fórmula virando linguagem e as três apostas de 1959.' }, en: { name: 'The machine learns to read', tagline: 'The A-0 on tape, the formula becoming a language and the three bets of 1959.' } },
    { id: 'tradutores', from: 3, to: 5, pt: { name: 'Compilar ou interpretar', tagline: 'A decisão de rota e a árvore que mostra de onde cada linguagem veio.' }, en: { name: 'Compile or interpret', tagline: 'The route decision and the tree that shows where each language came from.' } },
    { id: 'projeto', from: 5, to: 7, pt: { name: 'Gerações e a máquina de pilha', tagline: 'De 1GL a 4GL e o projeto que compila uma expressão para uma pilha.' }, en: { name: 'Generations and the stack machine', tagline: 'From 1GL to 4GL and the project that compiles an expression onto a stack.' } },
  ],
  'c-e-unix': [
    { id: 'c', from: 0, to: 3, pt: { name: 'C: o endereço como linguagem', tagline: 'Do Unix portado ao ponteiro tipado e à struct com padding: o programa passa a ver a memória.' }, en: { name: 'C: the address as a language', tagline: 'From a ported Unix to the typed pointer and the padded struct: the program starts to see memory.' } },
    { id: 'compilador', from: 3, to: 6, pt: { name: 'Antes e entre os arquivos', tagline: 'Pré-processador, tipos e ligação: o que acontece fora do compilador.' }, en: { name: 'Before and between files', tagline: 'Preprocessor, types and linking: what happens outside the compiler.' } },
    { id: 'sistema', from: 6, to: 9, pt: { name: 'Arquivos, processos e heap', tagline: 'Descritores, pipes e o malloc que o programa chama.' }, en: { name: 'Files, processes and heap', tagline: 'Descriptors, pipes and the malloc the program calls.' } },
    { id: 'projeto', from: 9, to: 12, pt: { name: 'libc, projeto e o C de hoje', tagline: 'A biblioteca que a norma não traz, o cat e o wc, e onde o C ainda manda.' }, en: { name: 'libc, project and C today', tagline: 'The library the standard does not ship, cat and wc, and where C still rules.' } },
  ],
  bancada: [
    { id: 'terminal', from: 0, to: 2, pt: { name: 'Terminal e tty', tagline: 'Teclado, comando e pipe; depois a disciplina de linha que faz do terminal um arquivo.' }, en: { name: 'Terminal and tty', tagline: 'Keyboard, command and pipe; then the line discipline that turns the terminal into a file.' } },
    { id: 'ambiente', from: 2, to: 6, pt: { name: 'PATH, editor, manual e bancada', tagline: 'Como o shell acha o programa, onde o código mora, quem responde a dúvida e a bancada instalada.' }, en: { name: 'PATH, editor, manual and setup', tagline: 'How the shell finds the program, where code lives, who answers the question and the installed workbench.' } },
    { id: 'toolchain', from: 6, to: 10, pt: { name: 'Toolchain', tagline: 'Compilador, ligação, build e depuração: do texto ao executável medido.' }, en: { name: 'Toolchain', tagline: 'Compiler, linking, build and debugging: from source text to measured executable.' } },
    { id: 'projeto', from: 10, to: 11, pt: { name: 'O projeto', tagline: 'O mini-shell em C que usa fork, exec e pipe sobre a bancada pronta.' }, en: { name: 'The project', tagline: 'The mini shell in C using fork, exec and pipe on the ready workbench.' } },
  ],
  c2: [
    { id: 'lingua', from: 0, to: 5, pt: { name: 'A língua e o interpretador', tagline: 'Do C ao Python: o programa que executa, depois guardar, decidir, repetir e decompor.' }, en: { name: 'The language and the interpreter', tagline: 'From C to Python: the program that runs it, then store, decide, repeat and decompose.' } },
    { id: 'dados', from: 5, to: 9, pt: { name: 'Dados, memória e objetos', tagline: 'Coleções, identidade, tipos e objetos: o programa ganha modelo.' }, en: { name: 'Data, memory and objects', tagline: 'Collections, identity, types and objects: the program gains a model.' } },
    { id: 'modelo', from: 9, to: 15, pt: { name: 'Arquivos, erro e projeto', tagline: 'Arquivo, erro tratado, ambiente, prova, regex e o projeto que fecha o campo.' }, en: { name: 'Files, errors and project', tagline: 'Files, handled errors, environment, proof, regex and the project that closes the field.' } },
  ],
  c3: [
    { id: 'lineares', from: 0, to: 2, pt: { name: 'Estruturas lineares', tagline: 'Array, lista ligada, pilha e fila: o formato que decide o preço de cada gesto.' }, en: { name: 'Linear structures', tagline: 'Array, linked list, stack and queue: the shape that decides the price of every gesture.' } },
    { id: 'recursao-busca', from: 2, to: 5, pt: { name: 'Recursão, busca e ponteiros', tagline: 'Caso base, corte pela metade e dois índices: três formas de não repetir trabalho.' }, en: { name: 'Recursion, search and pointers', tagline: 'Base case, halving and two indices: three ways to avoid repeated work.' } },
    { id: 'hash-ordenacao', from: 5, to: 8, pt: { name: 'Hash, amortizado e ordenação', tagline: 'Calcular o endereço, pagar a dobra da capacidade e comparar menos: as três trocas que abrem o resto.' }, en: { name: 'Hashing, amortised and sorting', tagline: 'Computing the address, paying the capacity doubling and comparing less: the three trades that open the rest.' } },
    { id: 'arvores', from: 8, to: 11, pt: { name: 'Árvores e prioridade', tagline: 'BST, heap e árvores balanceadas: hierarquia, extremo e altura sob controle.' }, en: { name: 'Trees and priority', tagline: 'BST, heap and balanced trees: hierarchy, extreme and height under control.' } },
    { id: 'strings', from: 11, to: 12, pt: { name: 'Strings e busca em texto', tagline: 'KMP, Rabin-Karp e tries: procurar padrão sem reler tudo.' }, en: { name: 'Strings and text search', tagline: 'KMP, Rabin-Karp and tries: finding patterns without rereading everything.' } },
    { id: 'grafos', from: 12, to: 15, pt: { name: 'Grafos', tagline: 'Travessia, conjuntos disjuntos e caminhos: conexão que vira distância e ordem.' }, en: { name: 'Graphs', tagline: 'Traversal, disjoint sets and paths: connection that becomes distance and order.' } },
    { id: 'dp-limites', from: 15, to: 18, pt: { name: 'DP, backtracking e limites', tagline: 'Guardar subresultados, podar com prova e reconhecer o NP-difícil: o que resolve e o que se ataca na prática.' }, en: { name: 'DP, backtracking and limits', tagline: 'Storing subresults, pruning with proof and recognising NP-hard: what solves and what is attacked in practice.' } },
    { id: 'medir-projeto', from: 18, to: 20, pt: { name: 'Medir e reconstruir em C', tagline: 'Benchmark e perfil antes de otimizar, e o projeto que reimplementa hash, heap e BFS em C com testes.' }, en: { name: 'Measure and rebuild in C', tagline: 'Benchmark and profile before optimising, and the project that reimplements hash, heap and BFS in C with tests.' } },
  ],
  c10: [
    { id: 'linguagens', from: 0, to: 3, pt: { name: 'Linguagens formais', tagline: 'Do estado finito à fita: o que cada máquina reconhece.' }, en: { name: 'Formal languages', tagline: 'From finite state to tape: what each machine recognises.' } },
    { id: 'limites', from: 3, to: 5, pt: { name: 'Limites e reduções', tagline: 'Onde a máquina para e como a dureza viaja entre problemas.' }, en: { name: 'Limits and reductions', tagline: 'Where the machine stops and how hardness travels between problems.' } },
    { id: 'complexidade', from: 5, to: 8, pt: { name: 'Complexidade', tagline: 'P, NP e o preço de decidir, aproximar e sortear.' }, en: { name: 'Complexity', tagline: 'P, NP and the price of deciding, approximating and sampling.' } },
    { id: 'logica', from: 8, to: 9, pt: { name: 'Lógica computacional', tagline: 'SAT, SMT e prova assistida por máquina.' }, en: { name: 'Computational logic', tagline: 'SAT, SMT and machine-checked proof.' } },
    { id: 'informacao', from: 9, to: 12, pt: { name: 'Informação e custo', tagline: 'Três medidas do mesmo objeto: o menor programa, o custo em portas e a entropia da fonte.' }, en: { name: 'Information and cost', tagline: 'Three measures of the same object: the shortest program, the gate count and the source entropy.' } },
  ],
  c8: [
    { id: 'traducao', from: 0, to: 3, pt: { name: 'Sintaxe, árvore e bytecode', tagline: 'Reconhecer, interpretar e executar símbolos.' }, en: { name: 'Syntax, tree and bytecode', tagline: 'Recognise, interpret and execute symbols.' } },
    { id: 'runtime', from: 3, to: 6, pt: { name: 'Memória e compilação', tagline: 'Coletor de lixo, a esteira que traduz o programa inteiro e as reescritas que o deixam rápido.' }, en: { name: 'Memory and compilation', tagline: 'Garbage collector, the pipeline that translates the whole program and the rewrites that make it fast.' } },
    { id: 'tipos', from: 6, to: 8, pt: { name: 'Tipos e genericidade', tagline: 'O contrato que antecede a execução e o reuso sem herança.' }, en: { name: 'Types and genericity', tagline: 'The contract before execution and reuse without inheritance.' } },
    { id: 'paradigmas', from: 8, to: 12, pt: { name: 'Paradigmas', tagline: 'Funcional, lógico e o erro como parte do desenho.' }, en: { name: 'Paradigms', tagline: 'Functional, logic and errors as part of the design.' } },
    { id: 'ferramentas', from: 12, to: 15, pt: { name: 'Concorrência e ferramentas', tagline: 'Async, macros e o campo virando linter, LSP e DSL.' }, en: { name: 'Concurrency and tools', tagline: 'Async, macros and the field becoming a linter, LSP and DSL.' } },
    { id: 'projeto', from: 15, to: 17, pt: { name: 'O tipo como prova e o interpretador', tagline: 'Ler o erro do compilador até construir o próprio lexer, parser e avaliador.' }, en: { name: 'Type as proof and the interpreter', tagline: 'Read the compiler error until you build your own lexer, parser and evaluator.' } },
  ],
  c5: [
    { id: 'processos', from: 0, to: 5, pt: { name: 'Processos, chamadas e escalonamento', tagline: 'O contexto salvo, a porta do kernel, o fork barato, a fila de prontos e o pipe.' }, en: { name: 'Processes, calls and scheduling', tagline: 'The saved context, the kernel door, the cheap fork, the ready queue and the pipe.' } },
    { id: 'memoria', from: 5, to: 10, pt: { name: 'Memória virtual', tagline: 'Endereço, página, TLB, arquivo mapeado e malloc: a escada da tradução.' }, en: { name: 'Virtual memory', tagline: 'Address, page, TLB, mapped file and malloc: the translation ladder.' } },
    { id: 'concorrencia', from: 10, to: 13, pt: { name: 'Concorrência', tagline: 'Threads, locks e deadlock: dividir a CPU sem embaralhar os dados.' }, en: { name: 'Concurrency', tagline: 'Threads, locks and deadlock: sharing the CPU without scrambling data.' } },
    { id: 'poder', from: 13, to: 15, pt: { name: 'Permissão e o projeto do escalonador', tagline: 'Quem pode abrir o arquivo e quem ganha a CPU: identidade e tempo no mesmo lugar.' }, en: { name: 'Permission and the scheduler project', tagline: 'Who may open the file and who gets the CPU: identity and time in the same place.' } },
    { id: 'dispositivos', from: 15, to: 17, pt: { name: 'Dispositivos e arquivos', tagline: 'Drivers, discos, journaling e permissões: o que sobrevive à queda.' }, en: { name: 'Devices and files', tagline: 'Drivers, disks, journaling and permissions: what survives a crash.' } },
    { id: 'operacao', from: 17, to: 18, pt: { name: 'Operação', tagline: 'O plantão: observar, diagnosticar e administrar o Linux.' }, en: { name: 'Operations', tagline: 'The on-call shift: observe, diagnose and administer Linux.' } },
  ],
  'controle-versao': [
    { id: 'patch', from: 0, to: 3, pt: { name: 'A mudança que viaja', tagline: 'diff e patch, o servidor central de RCS e SVN e a briga do BitKeeper que gerou o Git.' }, en: { name: 'The change that travels', tagline: 'diff and patch, the RCS and SVN central server, and the BitKeeper fight that created Git.' } },
    { id: 'git', from: 3, to: 7, pt: { name: 'Git: do comando ao grafo', tagline: 'O ciclo do dia a dia, o objeto endereçado por conteúdo, o time e o histórico como depurador.' }, en: { name: 'Git: from command to graph', tagline: 'The daily loop, the content-addressed object, the team and history as a debugger.' } },
    { id: 'comunidade', from: 7, to: 9, pt: { name: 'Comunidade e repositório', tagline: 'Pedir ajuda com contexto e as notas virando repositório.' }, en: { name: 'Community and repository', tagline: 'Ask for help with context and turn notes into a repository.' } },
  ],
  c6: [
    { id: 'mapa', from: 0, to: 3, pt: { name: 'O mapa, o fio e o pacote', tagline: 'Camadas, telégrafo, sinais e frames: o começo do caminho.' }, en: { name: 'The map, the wire and the packet', tagline: 'Layers, telegraph, signals and frames: the start of the path.' } },
    { id: 'endereco', from: 3, to: 5, pt: { name: 'Endereçamento e rotas', tagline: 'IP, sub-redes, NAT e como o pacote acha a saída.' }, en: { name: 'Addressing and routes', tagline: 'IP, subnets, NAT and how a packet finds the exit.' } },
    { id: 'transporte', from: 5, to: 7, pt: { name: 'Transporte e sockets', tagline: 'TCP, UDP, o tubo com recibo e o programa que fala a rede.' }, en: { name: 'Transport and sockets', tagline: 'TCP, UDP, the pipe with receipts and the program that talks to the network.' } },
    { id: 'nomes', from: 7, to: 11, pt: { name: 'Nomes, Web e a pilha nova', tagline: 'DNS, HTTP/1.1–3, TLS e QUIC: o que o navegador faz.' }, en: { name: 'Names, Web and the new stack', tagline: 'DNS, HTTP/1.1–3, TLS and QUIC: what the browser does.' } },
    { id: 'borda', from: 11, to: 14, pt: { name: 'Tempo real, borda e diagnóstico', tagline: 'WebSocket, gRPC, CDN e os comandos do plantão.' }, en: { name: 'Realtime, edge and diagnosis', tagline: 'WebSocket, gRPC, CDN and the on-call commands.' } },
  ],
  c7: [
    { id: 'arquivo', from: 0, to: 3, pt: { name: 'Do arquivo ao schema', tagline: 'O registro de largura fixa, o catálogo, o desenho e a normalização.' }, en: { name: 'From file to schema', tagline: 'The fixed-width record, the catalog, the drawing and normalisation.' } },
    { id: 'sql', from: 3, to: 5, pt: { name: 'SQL', tagline: 'Consultar dados: do SELECT simples às janelas e CTEs.' }, en: { name: 'SQL', tagline: 'Querying data: from plain SELECT to windows and CTEs.' } },
    { id: 'armazenamento', from: 5, to: 8, pt: { name: 'Armazenamento, índices e plano', tagline: 'Como a linha vira página: B+tree, seletividade e o custo da junção.' }, en: { name: 'Storage, indexes and plan', tagline: 'How a row becomes a page: B+tree, selectivity and join cost.' } },
    { id: 'transacoes', from: 8, to: 11, pt: { name: 'Transações e recuperação', tagline: 'ACID, MVCC, isolamento e o WAL que devolve o banco depois do crash.' }, en: { name: 'Transactions and recovery', tagline: 'ACID, MVCC, isolation and the WAL that brings the database back after a crash.' } },
    { id: 'distribuidos', from: 11, to: 14, pt: { name: 'Cópia, consenso e NewSQL', tagline: 'NoSQL, réplica, backup e o banco distribuído que devolve SQL.' }, en: { name: 'Copy, consensus and NewSQL', tagline: 'NoSQL, replication, backup and the distributed database that brings SQL back.' } },
    { id: 'dados', from: 14, to: 16, pt: { name: 'Engenharia de dados e consultas', tagline: 'OLAP, Parquet, ETL/ELT e o motor que executa o SELECT.' }, en: { name: 'Data engineering and queries', tagline: 'OLAP, Parquet, ETL/ELT and the engine that runs the SELECT.' } },
  ],
  c12: [
    { id: 'fundamentos', from: 0, to: 2, pt: { name: 'Da cifra quebrada ao modelo de ameaça', tagline: 'César, Vigenère e Enigma caem pela estrutura; a resposta é escrever a ameaça antes do código.' }, en: { name: 'From broken cipher to threat model', tagline: 'Caesar, Vigenère and Enigma fall by structure; the answer is to write the threat before the code.' } },
    { id: 'cripto', from: 2, to: 5, pt: { name: 'Criptografia', tagline: 'Simétrica, chave pública e TLS: cifrar, dividir a chave e provar de quem ela é.' }, en: { name: 'Cryptography', tagline: 'Symmetric, public key and TLS: encrypting, splitting the key and proving whose it is.' } },
    { id: 'auth', from: 5, to: 6, pt: { name: 'Autenticação e autorização', tagline: 'Senha, MFA, JWT e OAuth2 do começo ao fim.' }, en: { name: 'Authentication and authorisation', tagline: 'Password, MFA, JWT and OAuth2 end to end.' } },
    { id: 'ataques', from: 6, to: 7, pt: { name: 'Ataques comuns', tagline: 'OWASP: o que exploram contra o seu código e como fechar.' }, en: { name: 'Common attacks', tagline: 'OWASP: what gets exploited against your code and how to close it.' } },
    { id: 'devsecops', from: 7, to: 8, pt: { name: 'Código seguro', tagline: 'Segurança dentro do pipeline, não na véspera do lançamento.' }, en: { name: 'Secure code', tagline: 'Security inside the pipeline, not the night before launch.' } },
    { id: 'redes', from: 8, to: 10, pt: { name: 'Segurança de redes e de IA', tagline: 'Firewall, VPN, análise de tráfego e a superfície nova que o modelo abriu.' }, en: { name: 'Network and AI security', tagline: 'Firewall, VPN, traffic analysis and the new surface the model opened.' } },
    { id: 'forense', from: 10, to: 11, pt: { name: 'Forense e resposta', tagline: 'Conter, preservar a prova, investigar e escrever o que aconteceu.' }, en: { name: 'Forensics and response', tagline: 'Contain, preserve evidence, investigate and write down what happened.' } },
    { id: 'pentest', from: 11, to: 12, pt: { name: 'Pentest e red team', tagline: 'Atacar por contrato, com metodologia e relatório.' }, en: { name: 'Pentest and red team', tagline: 'Attacking under contract, with method and report.' } },
    { id: 'privacidade', from: 12, to: 13, pt: { name: 'Privacidade e LGPD', tagline: 'Dado pessoal como decisão de produto, não rodapé jurídico.' }, en: { name: 'Privacy and LGPD', tagline: 'Personal data as a product decision, not a legal footnote.' } },
  ],
  c9: [
    { id: 'crise-e-qualidade', from: 0, to: 5, pt: { name: 'Da crise à qualidade', tagline: 'A crise de 1968 e a especificação de requisitos abrem o campo; código limpo, refatoração e padrões são a resposta diária.' }, en: { name: 'From crisis to quality', tagline: 'The 1968 crisis and requirements specification open the field; clean code, refactoring and patterns are the daily answer.' } },
    { id: 'testes-e-arquitetura', from: 5, to: 10, pt: { name: 'Testes, arquitetura e decisão', tagline: 'Pirâmide e contrato provam o comportamento; a arquitetura desenha a fronteira e a ADR guarda o porquê.' }, en: { name: 'Tests, architecture and decision', tagline: 'The pyramid and contracts prove behaviour; architecture draws the boundary and the ADR keeps the why.' } },
    { id: 'integracao-e-escala', from: 10, to: 14, pt: { name: 'Integração e desenho sob escala', tagline: 'Contratos de API, cache, eventos e a conta de capacidade antes da tecnologia.' }, en: { name: 'Integration and design under scale', tagline: 'API contracts, cache, events and the capacity maths before the technology.' } },
    { id: 'entrega-e-agentes', from: 14, to: 18, pt: { name: 'Entrega, operação e agentes', tagline: 'Pipeline e canário entregam, o SRE mede o que o usuário sente e o agente trabalha sob o mesmo diff.' }, en: { name: 'Delivery, operations and agents', tagline: 'Pipeline and canary ship, SRE measures what the user feels and the agent works under the same diff.' } },
  ],
  c14: [
    { id: 'origens-e-frontend', from: 0, to: 5, pt: { name: 'Origens e frontend', tagline: 'Berners-Lee separa nome, transporte e representação; a página ganha script, DOM e bundler.' }, en: { name: 'Origins and frontend', tagline: 'Berners-Lee separates name, transport and representation; the page gains script, DOM and bundler.' } },
    { id: 'contrato-e-acesso', from: 5, to: 9, pt: { name: 'Componentes, contrato e acesso', tagline: 'React deriva a interface do estado, a API negocia o contrato e a sessão diz quem chamou.' }, en: { name: 'Components, contract and access', tagline: 'React derives the interface from state, the API negotiates the contract and the session says who called.' } },
    { id: 'publicacao-e-desempenho', from: 9, to: 12, pt: { name: 'Acessibilidade, publicação e desempenho', tagline: 'WebAssembly roda ao lado do JavaScript, publicar leva ao domínio e a métrica fecha a conta.' }, en: { name: 'Accessibility, publishing and performance', tagline: 'WebAssembly runs next to JavaScript, publishing reaches the domain and metrics close the account.' } },
  ],
  c11: [
    { id: 'fundamentos', from: 0, to: 3, pt: { name: 'Fundamentos e tempo lógico', tagline: 'Por que distribuir, a falha parcial e ordenar eventos sem sincronizar relógio.' }, en: { name: 'Foundations and logical time', tagline: 'Why distribute, partial failure and ordering events without synchronising clocks.' } },
    { id: 'replicacao-consistencia', from: 3, to: 6, pt: { name: 'Réplica, partição e consistência', tagline: 'Líder, quórum, anel de hash e a escolha durante a partição.' }, en: { name: 'Replica, partition and consistency', tagline: 'Leader, quorum, hash ring and the choice during a partition.' } },
    { id: 'consenso-e-dados', from: 6, to: 10, pt: { name: 'Consenso, transações e fluxo', tagline: 'Maioria e termo, saga com compensação, chunks de objeto e offsets do log.' }, en: { name: 'Consensus, transactions and streaming', tagline: 'Majority and term, saga with compensation, object chunks and log offsets.' } },
    { id: 'resiliencia-e-observabilidade', from: 10, to: 14, pt: { name: 'Resiliência, observabilidade e capstone', tagline: 'Retry com jitter, o trace por dez serviços, o caos com hipótese e o key-value replicado.' }, en: { name: 'Resilience, observability and capstone', tagline: 'Retry with jitter, one trace across ten services, chaos with a hypothesis and the replicated key-value store.' } },
  ],
  c16: [
    { id: 'isolamento', from: 0, to: 4, pt: { name: 'Isolamento: da máquina fingida ao processo cercado', tagline: 'CP-40 finge máquinas, o chroot cerca a raiz, namespaces e cgroups cercam a visão e o consumo.' }, en: { name: 'Isolation: from the pretended machine to the fenced process', tagline: 'CP-40 pretends machines, chroot fences the root, namespaces and cgroups fence the view and the consumption.' } },
    { id: 'imagem', from: 4, to: 7, pt: { name: 'A imagem viaja', tagline: 'Compose declara o conjunto, o Dockerfile empilha camadas com cache e a imagem vira artefato de produção.' }, en: { name: 'The image travels', tagline: 'Compose declares the set, the Dockerfile stacks cached layers and the image becomes a production artefact.' } },
    { id: 'plataforma', from: 7, to: 11, pt: { name: 'Cluster, conta e função', tagline: 'Kubernetes reconcilia, a AWS cobra identidade e rede declaradas e o serverless paga por uso.' }, en: { name: 'Cluster, account and function', tagline: 'Kubernetes reconciles, AWS charges declared identity and network and serverless pays per use.' } },
    { id: 'escala', from: 11, to: 14, pt: { name: 'Escala, conta e plataforma interna', tagline: 'Multi-região mede o RPO, o FinOps lê a fatura como arquitetura e o capstone fecha a plataforma.' }, en: { name: 'Scale, bill and internal platform', tagline: 'Multi-region measures RPO, FinOps reads the bill as architecture and the capstone closes the platform.' } },
  ],
  c13: [
    { id: 'mapa', from: 0, to: 2, pt: { name: 'IA: o mapa e a origem', tagline: 'O que é aprendizado de máquina, o perceptron de 1958 e os invernos que ele atravessou.' }, en: { name: 'AI: the map and the origin', tagline: 'What machine learning is, the 1958 perceptron and the winters it survived.' } },
    { id: 'fundamentos', from: 2, to: 6, pt: { name: 'Fundamentos', tagline: 'Features, regressão, árvores e probabilidade: medir e generalizar antes das redes profundas.' }, en: { name: 'Foundations', tagline: 'Features, regression, trees and probability: measure and generalize before deep networks.' } },
    { id: 'redes', from: 6, to: 10, pt: { name: 'Redes, reforço e visão', tagline: 'Deep learning, aprendizado por reforço, otimização e convoluções.' }, en: { name: 'Networks, RL and vision', tagline: 'Deep learning, reinforcement learning, optimization and convolutions.' } },
    { id: 'linguagem', from: 10, to: 14, pt: { name: 'Linguagem', tagline: 'Do token ao Transformer: embeddings, atenção, pré-treino e alinhamento.' }, en: { name: 'Language', tagline: 'From token to Transformer: embeddings, attention, pretraining and alignment.' } },
    { id: 'geracao', from: 14, to: 17, pt: { name: 'Gerar, explicar, medir', tagline: 'Difusão e multimodal, interpretabilidade e evals: gerar imagem, abrir o modelo e provar a melhora.' }, en: { name: 'Generate, explain, measure', tagline: 'Diffusion and multimodal, interpretability and evals: generate images, open the model and prove the improvement.' } },
    { id: 'producao', from: 17, to: 19, pt: { name: 'LLMs em produção', tagline: 'RAG com recuperação medida, agentes com defesa e o plantão que sobrevive ao lançamento.' }, en: { name: 'LLMs in production', tagline: 'RAG with measured retrieval, defended agents and the on-call that survives launch.' } },
    { id: 'projeto', from: 19, to: 21, pt: { name: 'Do deploy ao mini-GPT', tagline: 'MLOps versionando dado, modelo e eval — e o projeto que constrói um GPT mínimo do zero.' }, en: { name: 'From deploy to mini-GPT', tagline: 'MLOps versioning data, model and eval — and the project that builds a minimal GPT from scratch.' } },
  ],
  c18: [
    { id: 'arquitetura', from: 0, to: 3, pt: { name: 'Arquitetura e paralelismo', tagline: 'SMs, warps, CPU multicore com OpenMP/MPI/Amdahl e o contraste latência contra vazão antes de qualquer kernel.' }, en: { name: 'Architecture and parallelism', tagline: 'SMs, warps, multicore CPU with OpenMP/MPI/Amdahl and the latency-against-throughput contrast before any kernel.' } },
    { id: 'cuda', from: 3, to: 6, pt: { name: 'Kernels e memória', tagline: 'Threads, blocos, grids e o caminho do dado: coalescência, shared e profiling.' }, en: { name: 'Kernels and memory', tagline: 'Threads, blocks, grids and the data path: coalescing, shared memory and profiling.' } },
    { id: 'aceleracao', from: 6, to: 8, pt: { name: 'Aceleração e kernels customizados', tagline: 'Tensor Cores, precisão mista e Triton: o multiplicador e o kernel sob medida.' }, en: { name: 'Acceleration and custom kernels', tagline: 'Tensor Cores, mixed precision and Triton: the multiplier and the bespoke kernel.' } },
    { id: 'escala', from: 8, to: 11, pt: { name: 'Escala e inferência', tagline: 'Treino distribuído, o custo por token em produção e o kernel de GPU rodando no navegador.' }, en: { name: 'Scale and inference', tagline: 'Distributed training, the cost per token in production and the GPU kernel running in the browser.' } },
  ],
  c17: [
    { id: 'pixels', from: 0, to: 2, pt: { name: 'Do pixel ao triângulo', tagline: 'A grade de amostras e o pipeline que transforma geometria em fragmentos.' }, en: { name: 'From pixel to triangle', tagline: 'The sample grid and the pipeline that turns geometry into fragments.' } },
    { id: 'luz', from: 2, to: 4, pt: { name: 'Luz e imagem', tagline: 'Materiais, texturas e o caminho do raio: a cor final de cada pixel.' }, en: { name: 'Light and image', tagline: 'Materials, textures and the ray path: the final colour of every pixel.' } },
    { id: 'movimento', from: 4, to: 6, pt: { name: 'Shader e movimento', tagline: 'A GPU programável e a animação que interpola entre quadros.' }, en: { name: 'Shader and motion', tagline: 'The programmable GPU and the animation that interpolates between frames.' } },
    { id: 'interacao', from: 6, to: 10, pt: { name: 'Interação, testes e corpo', tagline: 'HCI medida, design de interação, testes de usabilidade e a latência que o visor cobra do corpo.' }, en: { name: 'Interaction, testing and body', tagline: 'Measured HCI, interaction design, usability testing and the latency the headset charges the body.' } },
  ],
  'embarcados-iot': [
    { id: 'chip-e-pinos', from: 0, to: 2, pt: { name: 'O chip e os pinos', tagline: 'O microcontrolador inteiro num chip só e o GPIO que liga o programa ao mundo.' }, en: { name: 'The chip and the pins', tagline: 'The whole microcontroller on one chip and the GPIO that ties the program to the world.' } },
    { id: 'prazo-e-arranque', from: 2, to: 4, pt: { name: 'Prazo e arranque', tagline: 'Tempo real com prazo determinístico e o firmware que acorda a máquina.' }, en: { name: 'Deadlines and boot', tagline: 'Real time with deterministic deadlines and the firmware that wakes the machine.' } },
    { id: 'rede-e-energia', from: 4, to: 6, pt: { name: 'Rede e energia', tagline: 'Protocolos IoT no ar e a conta de consumo que decide anos de bateria.' }, en: { name: 'Network and energy', tagline: 'IoT protocols over the air and the power budget that decides years of battery.' } },
    { id: 'bancada-e-projeto', from: 6, to: 8, pt: { name: 'Bancada e projeto', tagline: 'Depurar sem printf e o projeto embarcado que junta tudo num produto.' }, en: { name: 'Bench and project', tagline: 'Debugging without printf and the embedded project that joins it all into a product.' } },
  ],
  mobile: [
    { id: 'aparelho-por-dentro', from: 0, to: 2, pt: { name: 'O aparelho por dentro', tagline: 'As restrições do smartphone e Android e iOS sob o capô.' }, en: { name: 'The device inside', tagline: 'Smartphone constraints and Android and iOS under the hood.' } },
    { id: 'contrato-diario', from: 2, to: 4, pt: { name: 'Contrato diário', tagline: 'Ciclo de vida e UI no bolso, offline e sincronização sem rede.' }, en: { name: 'The daily contract', tagline: 'Lifecycle and pocket UI, offline work and synchronization without network.' } },
    { id: 'prova-e-loja', from: 4, to: 6, pt: { name: 'Testes e loja', tagline: 'Testes no aparelho real antes de assinar, revisar e liberar o rollout.' }, en: { name: 'Testing and store', tagline: 'On-device testing before signing, reviewing and rolling out to the store.' } },
    { id: 'entrega', from: 6, to: 7, pt: { name: 'Projeto mobile', tagline: 'O projeto offline-first que junta todas as peças num app real.' }, en: { name: 'Mobile project', tagline: 'The offline-first project that joins every piece into a real app.' } },
  ],
  'computacao-quantica': [
    { id: 'objeto-minimo', from: 0, to: 2, pt: { name: 'O objeto mínimo', tagline: 'O qubit com amplitudes e as portas unitárias que o giram.' }, en: { name: 'The minimal object', tagline: 'The qubit with amplitudes and the unitary gates that rotate it.' } },
    { id: 'emaranhamento-e-algoritmos', from: 2, to: 4, pt: { name: 'Emaranhamento e algoritmos', tagline: 'Correlação quântica e o ganho provado de Grover e Shor.' }, en: { name: 'Entanglement and algorithms', tagline: 'Quantum correlation and the proven gain of Grover and Shor.' } },
    { id: 'ruido-e-2026', from: 4, to: 6, pt: { name: 'Ruído e 2026', tagline: 'Decoerência e correção de erros e o panorama honesto do hardware atual.' }, en: { name: 'Noise and 2026', tagline: 'Decoherence and error correction and an honest map of current hardware.' } },
  ],
  c15: [
    { id: 'projeto', from: 0, to: 1, pt: { name: 'Projeto final', tagline: 'Escopo, arquitetura, MVP e demo pública: o curso virando prova.' }, en: { name: 'Final project', tagline: 'Scope, architecture, MVP and public demo: the course becoming proof.' } },
    { id: 'vitrine', from: 1, to: 3, pt: { name: 'Vitrine e comunicação', tagline: 'Repositório público e a escrita que transforma entrega em texto adotável.' }, en: { name: 'Showcase and communication', tagline: 'Public repository and the writing that turns delivery into adoptable text.' } },
    { id: 'entrevistas', from: 3, to: 5, pt: { name: 'Entrevistas', tagline: 'Coding sob tempo e trade-offs ao vivo: a prova sob pressão.' }, en: { name: 'Interviews', tagline: 'Timed coding and live trade-offs: the exam under pressure.' } },
    { id: 'carreira', from: 5, to: 7, pt: { name: 'Carreira júnior e open source', tagline: 'Da vaga aos primeiros 90 dias no time e o histórico público como prova de carreira.' }, en: { name: 'Junior career and open source', tagline: 'From the offer to the first 90 days on a team and the public record as career proof.' } },
    { id: 'etica', from: 7, to: 9, pt: { name: 'Ética e futuro', tagline: 'Privacidade, viés e a bússola para separar fundamento de hype.' }, en: { name: 'Ethics and future', tagline: 'Privacy, bias and the compass that separates fundamentals from hype.' } },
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
