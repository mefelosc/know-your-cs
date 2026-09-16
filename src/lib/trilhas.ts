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
    {
      id: 'hist',
      from: 0,
      to: 7,
      pt: { name: 'História da computação', tagline: 'Da contagem no barro aos computadores ligados em rede: o panorama que dá mapa ao curso.' },
      en: { name: 'History of computing', tagline: 'From clay counting to networked computers: the panorama that maps the course.' }
    },
    {
      id: 'intro',
      from: 7,
      to: 11,
      pt: { name: 'Introdução à Ciência da Computação', tagline: 'O que é computar, como a máquina é por dentro, o que é um programa e até onde dá para ir.' },
      en: { name: 'Introduction to Computer Science', tagline: 'What computing is, how the machine looks inside, what a program is and how far it can go.' }
    },
    {
      id: 'metodo',
      from: 11,
      to: 12,
      pt: { name: 'Método de estudo', tagline: 'Como estudar aqui sem se perder: ritual, revisão e constância.' },
      en: { name: 'Study method', tagline: 'How to study here without getting lost: ritual, review, consistency.' }
    },
    {
      id: 'oficina',
      from: 12,
      to: 13,
      pt: { name: 'Oficina: ambiente', tagline: 'A bancada montada: editor, interpretador e terminal prontos no dia 1.' },
      en: { name: 'Workshop: environment', tagline: 'The bench set up: editor, interpreter and terminal ready on day one.' }
    },
    {
      id: 'terminal',
      from: 13,
      to: 14,
      pt: { name: 'Terminal', tagline: 'A linha de comando como ferramenta diária: navegar, criar, encadear.' },
      en: { name: 'Terminal', tagline: 'The command line as a daily tool: navigate, create, chain.' }
    },
    {
      id: 'git',
      from: 14,
      to: 18,
      pt: { name: 'Git', tagline: 'A história, os comandos e o dia a dia do versionamento, do zero ao avançado.' },
      en: { name: 'Git', tagline: 'The history, the commands and the daily use of version control.' }
    },
    {
      id: 'internet',
      from: 18,
      to: 19,
      pt: { name: 'Internet: o mapa', tagline: 'O caminho ponta a ponta: pacotes, nomes, servidores e a física por baixo.' },
      en: { name: 'Internet: the map', tagline: 'The end-to-end path: packets, names, servers and the physics underneath.' }
    },
    {
      id: 'numeros',
      from: 19,
      to: 20,
      pt: { name: 'Números e códigos', tagline: 'Como o mundo vira bit: bases, texto e as convenções que todo programa assume.' },
      en: { name: 'Numbers and codes', tagline: 'How the world becomes bits: bases, text and the conventions every program assumes.' }
    },
    {
      id: 'matematica',
      from: 20,
      to: 26,
      pt: { name: 'Matemática do zero', tagline: 'A matemática que a faculdade assume que você já sabe, começando do começo mesmo.' },
      en: { name: 'Math from zero', tagline: 'The math college assumes you already know, starting from the very beginning.' }
    },
    {
      id: 'logica',
      from: 26,
      to: 28,
      pt: { name: 'Lógica', tagline: 'Proposições, conectivos e prova: a linguagem exata do resto do curso.' },
      en: { name: 'Logic', tagline: 'Propositions, connectives and proof: the exact language of the rest of the course.' }
    },
    {
      id: 'ingles',
      from: 28,
      to: 29,
      pt: { name: 'Inglês técnico', tagline: 'Ler a documentação no original: cognatos, rotina e vocabulário de oficina.' },
      en: { name: 'Technical English', tagline: 'Read the docs in the original: cognates, routine and workshop vocabulary.' }
    },
    {
      id: 'pesquisa',
      from: 29,
      to: 30,
      pt: { name: 'Pesquisa eficaz', tagline: 'Achar a resposta certo: operadores, fontes e a pergunta que destrava.' },
      en: { name: 'Effective search', tagline: 'Find the right answer: operators, sources and the question that unblocks you.' }
    },
    {
      id: 'comunidade',
      from: 30,
      to: 31,
      pt: { name: 'Comunidade e open source', tagline: 'Pedir ajuda, contribuir e devolver: o software como obra coletiva.' },
      en: { name: 'Community and open source', tagline: 'Ask for help, contribute and give back: software as collective work.' }
    },
  ],
  c1: [
    { id: 'conjuntos', from: 0, to: 1, pt: { name: 'Conjuntos e funções', tagline: 'A base de tudo: coleções, relações e o que liga um conjunto no outro.' }, en: { name: 'Sets and functions', tagline: 'The base of everything: collections, relations and what maps one set onto another.' } },
    { id: 'numeros', from: 1, to: 2, pt: { name: 'Teoria dos números', tagline: 'Divisibilidade e aritmética modular, a matemática que virou criptografia.' }, en: { name: 'Number theory', tagline: 'Divisibility and modular arithmetic, the math that became cryptography.' } },
    { id: 'probabilidade', from: 2, to: 3, pt: { name: 'Probabilidade e estatística', tagline: 'Media, variância e incerteza: o vocabulário para medir o que não é exato.' }, en: { name: 'Probability and statistics', tagline: 'Mean, variance and uncertainty: the vocabulary for measuring what is not exact.' } },
    { id: 'algebra-linear', from: 3, to: 4, pt: { name: 'Álgebra linear', tagline: 'Vetores, matrizes e transformações: a linguagem dos gráficos e do machine learning.' }, en: { name: 'Linear algebra', tagline: 'Vectors, matrices and transformations: the language of graphics and machine learning.' } },
    { id: 'calculo', from: 4, to: 5, pt: { name: 'Cálculo e otimização', tagline: 'Derivada e gradiente: como uma máquina acha o mínimo de uma função.' }, en: { name: 'Calculus and optimisation', tagline: 'Derivatives and gradients: how a machine finds the minimum of a function.' } },
    { id: 'combinatoria', from: 5, to: 7, pt: { name: 'Contagem e recorrências', tagline: 'Contar sem listar e resolver o que se chama a si mesmo: indução do começo ao fim.' }, en: { name: 'Counting and recurrences', tagline: 'Counting without listing and solving what calls itself: induction from start to finish.' } },
    { id: 'grafos', from: 7, to: 8, pt: { name: 'Grafos', tagline: 'Vértices, arestas e caminhos: o modelo que resolve de rotas a dependências.' }, en: { name: 'Graphs', tagline: 'Vertices, edges and paths: the model that solves everything from routes to dependencies.' } },
    { id: 'big-o', from: 8, to: 9, pt: { name: 'Complexidade (Big-O)', tagline: 'Comparar algoritmos sem cronômetro: custo cresce com quê?' }, en: { name: 'Complexity (Big-O)', tagline: 'Comparing algorithms without a stopwatch: what does the cost grow with?' } },
  ],
  c2: [
    { id: 'pensamento', from: 0, to: 1, pt: { name: 'Pensar como programador', tagline: 'Decompor o problema antes de digitar a primeira linha.' }, en: { name: 'Thinking like a programmer', tagline: 'Breaking the problem down before typing the first line.' } },
    { id: 'python', from: 1, to: 3, pt: { name: 'Python: da primeira linha aos pacotes', tagline: 'A linguagem, depois o ambiente: pip, venv e pyproject.' }, en: { name: 'Python: from first line to packages', tagline: 'The language, then the environment: pip, venv and pyproject.' } },
    { id: 'estruturas', from: 3, to: 4, pt: { name: 'Estruturas do dia a dia', tagline: 'Listas, dicionários e conjuntos: escolher a certa muda o custo do programa.' }, en: { name: 'Everyday data structures', tagline: 'Lists, dicts and sets: picking the right one changes the cost of the program.' } },
    { id: 'objetos', from: 4, to: 6, pt: { name: 'Objetos e memória', tagline: 'Classe, objeto e onde isso vive: stack, heap e coletor de lixo.' }, en: { name: 'Objects and memory', tagline: 'Class, object and where it lives: stack, heap and the garbage collector.' } },
    { id: 'erros', from: 6, to: 8, pt: { name: 'Erros, debug e testes', tagline: 'Ler o rastro, isolar a causa e travar a correção num teste.' }, en: { name: 'Errors, debugging and tests', tagline: 'Reading the trace, isolating the cause and locking the fix in a test.' } },
    { id: 'regex', from: 8, to: 9, pt: { name: 'Regex e ferramentas de texto', tagline: 'Buscar, recortar e transformar texto em série.' }, en: { name: 'Regex and text tools', tagline: 'Searching, slicing and transforming text in bulk.' } },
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
    { id: 'sinais', from: 0, to: 2, pt: { name: 'Sinais e amostragem', tagline: 'Do contínuo ao discreto: o mundo virando número.' }, en: { name: 'Signals and sampling', tagline: 'From continuous to discrete: the world turning into numbers.' } },
    { id: 'representacao', from: 2, to: 6, pt: { name: 'Representação de dados', tagline: 'Bits, inteiros, reais e texto: o que todo sistema assume.' }, en: { name: 'Data representation', tagline: 'Bits, integers, reals and text: what every system assumes.' } },
    { id: 'integridade', from: 6, to: 7, pt: { name: 'Integridade do dado', tagline: 'Detectar erro é a primeira defesa do dado.' }, en: { name: 'Data integrity', tagline: 'Detecting errors is the first defence of data.' } },
    { id: 'midia', from: 7, to: 9, pt: { name: 'Compressão e mídia', tagline: 'Encolher imagem e som sem perder o que o olho e o ouvido notam.' }, en: { name: 'Compression and media', tagline: 'Shrinking image and sound without losing what eyes and ears notice.' } },
    { id: 'boole', from: 9, to: 12, pt: { name: 'Álgebra booleana', tagline: 'A lógica que virou circuito: tabela e simplificação.' }, en: { name: 'Boolean algebra', tagline: 'The logic that became circuits: tables and simplification.' } },
    { id: 'portas', from: 12, to: 17, pt: { name: 'Portas e circuitos', tagline: 'Combinar portas até somar, escolher e decidir.' }, en: { name: 'Gates and circuits', tagline: 'Combining gates until they add, choose and decide.' } },
    { id: 'estado', from: 17, to: 21, pt: { name: 'Memória e estado', tagline: 'Guardar um bit e lembrar dele: latch, registrador e RAM.' }, en: { name: 'Memory and state', tagline: 'Storing a bit and remembering it: latch, register and RAM.' } },
    { id: 'sintese', from: 21, to: 23, pt: { name: 'Sintetizar e sincronizar', tagline: 'Descrever o circuito em HDL e dar o compasso do clock.' }, en: { name: 'Synthesis and synchronism', tagline: 'Describing the circuit in HDL and setting the clock pace.' } },
    { id: 'maquina', from: 23, to: 25, pt: { name: 'Do hardware ao processador', tagline: 'O fechamento: o que é hardware, o que é software, e a CPU rodando.' }, en: { name: 'From hardware to processor', tagline: 'The closing: what is hardware, what is software, and the CPU running.' } },
  ],
  c4b: [
    { id: 'isa', from: 0, to: 4, pt: { name: 'ISA e assembly', tagline: 'A língua da máquina, do binário ao assembly.' }, en: { name: 'ISA and assembly', tagline: 'The machine language, from binary to assembly.' } },
    { id: 'chamadas', from: 4, to: 8, pt: { name: 'Chamadas, interrupções e ABI', tagline: 'Como uma função chama a outra e como o sistema entra no meio.' }, en: { name: 'Calls, interrupts and ABI', tagline: 'How one function calls another and how the system steps in.' } },
    { id: 'micro', from: 8, to: 11, pt: { name: 'Microarquitetura e memória', tagline: 'Por dentro da CPU e o preço de buscar dado longe.' }, en: { name: 'Microarchitecture and memory', tagline: 'Inside the CPU and the price of fetching data far away.' } },
    { id: 'pipeline', from: 11, to: 14, pt: { name: 'Paralelismo no hardware', tagline: 'Pipeline, predição e SIMD: fazer mais de uma coisa por ciclo.' }, en: { name: 'Parallelism in hardware', tagline: 'Pipeline, prediction and SIMD: doing more than one thing per cycle.' } },
    { id: 'medir', from: 14, to: 17, pt: { name: 'Medir e otimizar', tagline: 'Benchmark, compilador e o muro de energia.' }, en: { name: 'Measure and optimise', tagline: 'Benchmark, compiler and the power wall.' } },
    { id: 'estilos', from: 17, to: 18, pt: { name: 'Estilos de ISA', tagline: 'RISC vs CISC: por que o ARM venceu no celular e o x86 no servidor.' }, en: { name: 'ISA styles', tagline: 'RISC vs CISC: why ARM won on phones and x86 on servers.' } },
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
    { id: 'osi', from: 0, to: 1, pt: { name: 'O mapa das camadas', tagline: 'Antes de mergulhar em protocolo, entender onde cada um mora.' }, en: { name: 'The layer map', tagline: 'Before diving into a protocol, know where each one lives.' } },
    { id: 'http', from: 1, to: 2, pt: { name: 'Web e HTTP', tagline: 'O protocolo que sustenta tudo o que você abre no navegador.' }, en: { name: 'Web and HTTP', tagline: 'The protocol behind everything you open in a browser.' } },
    { id: 'ip', from: 2, to: 3, pt: { name: 'Endereçamento IP', tagline: 'Blocos, máscaras, DHCP e NAT: quem é quem na rede.' }, en: { name: 'IP addressing', tagline: 'Blocks, masks, DHCP and NAT: who is who on the network.' } },
    { id: 'roteamento', from: 3, to: 4, pt: { name: 'Roteamento', tagline: 'Como o pacote acha o caminho entre milhares de redes.' }, en: { name: 'Routing', tagline: 'How a packet finds its way across thousands of networks.' } },
    { id: 'dns', from: 4, to: 5, pt: { name: 'Nomes e resolução', tagline: 'Traduzir nome em endereço, e o que viaja junto com o pacote.' }, en: { name: 'Names and resolution', tagline: 'Turning names into addresses, and what travels with the packet.' } },
    { id: 'transporte', from: 5, to: 6, pt: { name: 'Transporte', tagline: 'TCP, UDP e QUIC: confiabilidade, velocidade e escolha.' }, en: { name: 'Transport', tagline: 'TCP, UDP and QUIC: reliability, speed and choice.' } },
    { id: 'tls', from: 6, to: 7, pt: { name: 'TLS e certificados', tagline: 'O cadeado aberto: identidade, chave e confiança.' }, en: { name: 'TLS and certificates', tagline: 'The padlock opened up: identity, key and trust.' } },
    { id: 'sockets', from: 7, to: 9, pt: { name: 'Sockets na prática', tagline: 'Programar a rede você mesmo, do eco ao chat.' }, en: { name: 'Sockets hands-on', tagline: 'Programming the network yourself, from echo to chat.' } },
    { id: 'cdn', from: 9, to: 10, pt: { name: 'CDN e borda', tagline: 'Servir de perto: latência, cache e custo.' }, en: { name: 'CDN and edge', tagline: 'Serving from nearby: latency, cache and cost.' } },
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
    { id: 'sintaxe', from: 0, to: 2, pt: { name: 'Sintaxe e autômatos', tagline: 'Da gramática ao parser: como a linguagem é lida.' }, en: { name: 'Syntax and automata', tagline: 'From grammar to parser: how a language is read.' } },
    { id: 'interpretadores', from: 2, to: 4, pt: { name: 'Interpretadores e VMs', tagline: 'Tokens, AST, bytecode e coletor de lixo por dentro.' }, en: { name: 'Interpreters and VMs', tagline: 'Tokens, AST, bytecode and garbage collection inside.' } },
    { id: 'compiladores', from: 4, to: 5, pt: { name: 'Compiladores', tagline: 'Traduzir o código-fonte em código de máquina, passo a passo.' }, en: { name: 'Compilers', tagline: 'Translating source code into machine code, step by step.' } },
    { id: 'toolchain', from: 5, to: 9, pt: { name: 'Toolchain', tagline: 'Linker, build, debug e profiling: as ferramentas do ofício.' }, en: { name: 'Toolchain', tagline: 'Linker, build, debug and profiling: the tools of the trade.' } },
    { id: 'tipos', from: 9, to: 10, pt: { name: 'Sistemas de tipos', tagline: 'Estático, dinâmico e inferência: o que o compilador garante.' }, en: { name: 'Type systems', tagline: 'Static, dynamic and inference: what the compiler guarantees.' } },
    { id: 'paradigmas', from: 10, to: 11, pt: { name: 'Paradigmas', tagline: 'Feito à mão, orientado a objeto, funcional, lógico: escolhas de estilo.' }, en: { name: 'Paradigms', tagline: 'Hand-made, object-oriented, functional, logic: choices of style.' } },
    { id: 'logica', from: 11, to: 12, pt: { name: 'Programação lógica', tagline: 'Prolog: descrever o problema e deixar a máquina procurar.' }, en: { name: 'Logic programming', tagline: 'Prolog: describe the problem and let the machine search.' } },
    { id: 'genericos', from: 12, to: 13, pt: { name: 'Genericidade', tagline: 'Traits e generics: escrever uma vez, usar com qualquer tipo.' }, en: { name: 'Genericity', tagline: 'Traits and generics: write once, use with any type.' } },
    { id: 'erros', from: 13, to: 14, pt: { name: 'Tratamento de erros', tagline: 'Falhar explícito: exceção, resultado e propagação.' }, en: { name: 'Error handling', tagline: 'Failing explicitly: exceptions, results and propagation.' } },
    { id: 'meta', from: 14, to: 15, pt: { name: 'Metaprogramação', tagline: 'Macros e reflexão: código que escreve código.' }, en: { name: 'Metaprogramming', tagline: 'Macros and reflection: code that writes code.' } },
    { id: 'funcional', from: 15, to: 16, pt: { name: 'Funcional avançado', tagline: 'Closures, imutabilidade e composição sem efeito colateral.' }, en: { name: 'Advanced functional', tagline: 'Closures, immutability and side-effect-free composition.' } },
    { id: 'concorrencia-lang', from: 16, to: 17, pt: { name: 'Concorrência na linguagem', tagline: 'Async, atores e CSP: cada linguagem com a sua resposta.' }, en: { name: 'Concurrency in the language', tagline: 'Async, actors and CSP: each language with its own answer.' } },
    { id: 'ferramentas', from: 17, to: 18, pt: { name: 'Ferramentas e DSLs', tagline: 'Linters, LSP e linguagens de domínio: apertar o cinto do código.' }, en: { name: 'Tools and DSLs', tagline: 'Linters, LSP and domain languages: tightening the code.' } },
  ],
  c9: [
    { id: 'colaboracao', from: 0, to: 1, pt: { name: 'Colaboração', tagline: 'Trabalhar junto sem pisar no pé de ninguém.' }, en: { name: 'Collaboration', tagline: 'Working together without stepping on each other.' } },
    { id: 'clean-code', from: 1, to: 2, pt: { name: 'Código limpo', tagline: 'Nomear, dividir e refatorar sem medo.' }, en: { name: 'Clean code', tagline: 'Naming, splitting and refactoring without fear.' } },
    { id: 'testes', from: 2, to: 3, pt: { name: 'Testes além do unitário', tagline: 'Contrato, mutação e caos: testar o que dói em produção.' }, en: { name: 'Beyond unit tests', tagline: 'Contract, mutation and chaos: testing what hurts in production.' } },
    { id: 'apis', from: 3, to: 4, pt: { name: 'APIs e web', tagline: 'Desenhar a fronteira que outros programas vão consumir.' }, en: { name: 'APIs and web', tagline: 'Designing the border other programs will consume.' } },
    { id: 'eventos', from: 4, to: 5, pt: { name: 'Mensageria e eventos', tagline: 'Filas, Kafka e idempotência: conversar sem se esperar.' }, en: { name: 'Messaging and events', tagline: 'Queues, Kafka and idempotency: talking without waiting.' } },
    { id: 'cache', from: 5, to: 6, pt: { name: 'Cache', tagline: 'Guardar o caro de novo: camadas e o momento certo de invalidar.' }, en: { name: 'Caching', tagline: 'Storing the expensive part again: layers and when to invalidate.' } },
    { id: 'arquitetura', from: 6, to: 8, pt: { name: 'Arquitetura e escala', tagline: 'Decidir o desenho antes que o desenho decida por você.' }, en: { name: 'Architecture and scale', tagline: 'Deciding the design before the design decides for you.' } },
    { id: 'padroes', from: 8, to: 10, pt: { name: 'Padrões de projeto', tagline: 'Receitas conhecidas, do GoF ao DDD e microsserviços.' }, en: { name: 'Design patterns', tagline: 'Known recipes, from GoF to DDD and microservices.' } },
    { id: 'deploy', from: 10, to: 12, pt: { name: 'Entrega e operação', tagline: 'CI/CD, logs, métricas e SLO: colocar e manter no ar.' }, en: { name: 'Delivery and operations', tagline: 'CI/CD, logs, metrics and SLOs: shipping and keeping it up.' } },
    { id: 'legado', from: 12, to: 13, pt: { name: 'Legado', tagline: 'Refatorar o que já está rodando, sem parar o negócio.' }, en: { name: 'Legacy', tagline: 'Refactoring what already runs, without stopping the business.' } },
  ],
  c10: [
    { id: 'regulares', from: 0, to: 1, pt: { name: 'Linguagens regulares', tagline: 'Autômato finito e lema do bombeamento: o limite do que dá para reconhecer.' }, en: { name: 'Regular languages', tagline: 'Finite automata and pumping lemma: the limit of what can be recognised.' } },
    { id: 'livres', from: 1, to: 2, pt: { name: 'Gramáticas livres de contexto', tagline: 'Pilha, árvore sintática e o que uma gramática consegue descrever.' }, en: { name: 'Context-free grammars', tagline: 'Stack, parse tree and what a grammar can describe.' } },
    { id: 'turing', from: 2, to: 3, pt: { name: 'Máquinas de Turing', tagline: 'A definição que virou régua do computável.' }, en: { name: 'Turing machines', tagline: 'The definition that became the ruler of the computable.' } },
    { id: 'computabilidade', from: 3, to: 5, pt: { name: 'Computabilidade e indecidibilidade', tagline: 'O que dá para decidir e por que a parada não dá.' }, en: { name: 'Computability and undecidability', tagline: 'What can be decided and why halting cannot.' } },
    { id: 'pnp', from: 5, to: 7, pt: { name: 'P vs NP', tagline: 'A pergunta de um milhão de dólares, sem atalho.' }, en: { name: 'P vs NP', tagline: 'The million-dollar question, with no shortcut.' } },
    { id: 'aproximacao', from: 7, to: 8, pt: { name: 'Aleatoriedade e aproximação', tagline: 'Monte Carlo e garantia: aceitar resposta boa quando a exata não vem.' }, en: { name: 'Randomness and approximation', tagline: 'Monte Carlo and guarantees: accepting a good answer when the exact one will not come.' } },
    { id: 'logica', from: 8, to: 9, pt: { name: 'Lógica computacional', tagline: 'SAT solvers e verificação: provar com máquina.' }, en: { name: 'Computational logic', tagline: 'SAT solvers and verification: proving with a machine.' } },
    { id: 'cripto-info', from: 9, to: 10, pt: { name: 'Criptografia e informação', tagline: 'Entropia, chave e o que significa segredo.' }, en: { name: 'Cryptography and information', tagline: 'Entropy, key and what secrecy means.' } },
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
    { id: 'busca', from: 1, to: 2, pt: { name: 'Busca e planejamento', tagline: 'A*, minimax: decidir jogando o jogo da árvore de possibilidades.' }, en: { name: 'Search and planning', tagline: 'A*, minimax: deciding by playing the tree of possibilities.' } },
    { id: 'validacao', from: 2, to: 3, pt: { name: 'Regressão e validação', tagline: 'A primeira reta, o overfitting e como não se enganar.' }, en: { name: 'Regression and validation', tagline: 'The first line, overfitting and how not to fool yourself.' } },
    { id: 'ml-classico', from: 3, to: 5, pt: { name: 'ML clássico', tagline: 'Do k-vizinhos às árvores: os modelos que ainda ganham em tabela.' }, en: { name: 'Classic ML', tagline: 'From k-nearest to trees: the models that still win on tables.' } },
    { id: 'deep', from: 5, to: 7, pt: { name: 'Deep learning e visão', tagline: 'Camadas, gradiente e convolução enxergando imagem.' }, en: { name: 'Deep learning and vision', tagline: 'Layers, gradient and convolution seeing images.' } },
    { id: 'rag', from: 7, to: 8, pt: { name: 'Embeddings e RAG', tagline: 'Buscar por significado, não por palavra.' }, en: { name: 'Embeddings and RAG', tagline: 'Searching by meaning, not by word.' } },
    { id: 'llm', from: 8, to: 9, pt: { name: 'LLMs na prática', tagline: 'Usar, avaliar e não acreditar em tudo que o modelo diz.' }, en: { name: 'LLMs in practice', tagline: 'Using, evaluating and not believing everything the model says.' } },
    { id: 'mlops', from: 9, to: 10, pt: { name: 'Agentes, avaliação e MLOps', tagline: 'Do protótipo ao serviço que não quebra no domingo.' }, en: { name: 'Agents, evaluation and MLOps', tagline: 'From prototype to a service that does not break on Sunday.' } },
    { id: 'features', from: 10, to: 11, pt: { name: 'Features e vazamento de dados', tagline: 'A coluna que sabia a resposta e arruinou a métrica.' }, en: { name: 'Features and data leakage', tagline: 'The column that knew the answer and ruined the metric.' } },
    { id: 'regularizacao', from: 11, to: 12, pt: { name: 'Regularização', tagline: 'Ridge, Lasso e ElasticNet: punir o modelo para ele generalizar.' }, en: { name: 'Regularisation', tagline: 'Ridge, Lasso and ElasticNet: punishing the model so it generalises.' } },
    { id: 'boosting', from: 12, to: 13, pt: { name: 'Boosting', tagline: 'XGBoost e LightGBM: muitas árvores fracas fazendo uma forte.' }, en: { name: 'Boosting', tagline: 'XGBoost and LightGBM: many weak trees making a strong one.' } },
    { id: 'probabilistico', from: 13, to: 14, pt: { name: 'ML probabilístico', tagline: 'Naive Bayes, GMM e EM: quando a resposta é uma distribuição.' }, en: { name: 'Probabilistic ML', tagline: 'Naive Bayes, GMM and EM: when the answer is a distribution.' } },
    { id: 'otimizacao', from: 14, to: 15, pt: { name: 'Otimização para ML', tagline: 'SGD, Adam e schedules: o passo que treina o modelo.' }, en: { name: 'Optimisation for ML', tagline: 'SGD, Adam and schedules: the step that trains the model.' } },
    { id: 'cnns', from: 15, to: 16, pt: { name: 'CNNs e RNNs', tagline: 'Viés indutivo para imagem e para sequência.' }, en: { name: 'CNNs and RNNs', tagline: 'Inductive bias for images and for sequences.' } },
    { id: 'treino-escala', from: 16, to: 17, pt: { name: 'Treino em escala', tagline: 'Normalização, dropout e busca de hiperparâmetro.' }, en: { name: 'Training at scale', tagline: 'Normalisation, dropout and hyperparameter search.' } },
    { id: 'gpu', from: 17, to: 22, pt: { name: 'GPU: arquitetura, memória e profiling', tagline: 'SMs, warps, coalescência e roofline: onde o tempo realmente vai.' }, en: { name: 'GPU: architecture, memory and profiling', tagline: 'SMs, warps, coalescing and roofline: where the time actually goes.' } },
    { id: 'tensor', from: 22, to: 24, pt: { name: 'Tensor Cores e Triton', tagline: 'Precisão mista e kernel sob medida em Python.' }, en: { name: 'Tensor Cores and Triton', tagline: 'Mixed precision and custom kernels in Python.' } },
    { id: 'distribuido', from: 24, to: 26, pt: { name: 'Treino distribuído e TPU', tagline: 'DDP, FSDP, NCCL e o silício que multiplica matrizes.' }, en: { name: 'Distributed training and TPU', tagline: 'DDP, FSDP, NCCL and the silicon that multiplies matrices.' } },
    { id: 'serving', from: 26, to: 27, pt: { name: 'Serving em GPU', tagline: 'Batching, MIG e o custo por token em produção.' }, en: { name: 'GPU serving', tagline: 'Batching, MIG and the cost per token in production.' } },
    { id: 'nlp', from: 27, to: 29, pt: { name: 'NLP clássico e embeddings', tagline: 'N-gramas, contagem e o primeiro vetor que significava algo.' }, en: { name: 'Classic NLP and embeddings', tagline: 'N-grams, counting and the first vector that meant something.' } },
    { id: 'tokenizacao', from: 29, to: 30, pt: { name: 'Tokenização', tagline: 'BPE e companhia: por que o modelo não vê letras.' }, en: { name: 'Tokenisation', tagline: 'BPE and friends: why the model does not see letters.' } },
    { id: 'transformer', from: 30, to: 32, pt: { name: 'Transformer e pré-treino', tagline: 'Atenção, MLM e causal: o que mudou em 2017 e depois.' }, en: { name: 'Transformer and pretraining', tagline: 'Attention, MLM and causal: what changed in 2017 and after.' } },
    { id: 'finetuning', from: 32, to: 33, pt: { name: 'Fine-tuning', tagline: 'Ajustar um modelo grande com pouco dado e instrução.' }, en: { name: 'Fine-tuning', tagline: 'Adjusting a large model with little data and instruction.' } },
    { id: 'alinhamento', from: 33, to: 34, pt: { name: 'Alinhamento', tagline: 'RLHF, DPO e constituições: ensinar o modelo a se comportar.' }, en: { name: 'Alignment', tagline: 'RLHF, DPO and constitutions: teaching the model to behave.' } },
    { id: 'avaliacao', from: 34, to: 35, pt: { name: 'Avaliação de LLMs', tagline: 'Benchmark, juiz e contaminação: medir sem se iludir.' }, en: { name: 'LLM evaluation', tagline: 'Benchmarks, judges and contamination: measuring without illusion.' } },
    { id: 'rag-avancado', from: 35, to: 36, pt: { name: 'RAG avançado', tagline: 'Chunking, rerank e busca híbrida: recuperar bem antes de gerar.' }, en: { name: 'Advanced RAG', tagline: 'Chunking, rerank and hybrid search: retrieving well before generating.' } },
    { id: 'producao', from: 36, to: 39, pt: { name: 'LLM em produção', tagline: 'Quantizar, adaptar e servir: qualidade com custo controlado.' }, en: { name: 'LLMs in production', tagline: 'Quantising, adapting and serving: quality at controlled cost.' } },
    { id: 'agentes', from: 39, to: 41, pt: { name: 'Agentes', tagline: 'ReAct, ferramentas e memória: quando o modelo age no mundo.' }, en: { name: 'Agents', tagline: 'ReAct, tools and memory: when the model acts in the world.' } },
    { id: 'seguranca-llm', from: 41, to: 42, pt: { name: 'Segurança de LLMs', tagline: 'Prompt injection e red team: o novo ataque de sempre.' }, en: { name: 'LLM security', tagline: 'Prompt injection and red team: the new attack as old as ever.' } },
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
