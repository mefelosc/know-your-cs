import type { Locale } from './i18n';
import guidedProjectsJson from './dados/guided-projects.json';

export interface GuidedFieldProject {
  title: string;
  summary: string;
  timeEstimate: string;
  tools: string;
  milestones: string[];
  tests: string[];
  pitfalls: string[];
  stretch: string[];
}

export const FIELD_GUIDED_PROJECTS = guidedProjectsJson as Record<
  string,
  Record<Locale, GuidedFieldProject>
>;

/**
 * Projetos para criar por campo (2026-12-25, pedido do dono): coisa simples,
 * exibida só no ÚLTIMO bloco de cada campo, como sugestão de prática depois
 * do verbete. Não é exercício de código manual nem portão: não mexe em
 * progresso, cadeado ou XP.
 */

export interface FieldProject {
  title: string;
  desc: string;
}

export type ProjectList = Record<Locale, FieldProject[]>;

export const FIELD_PROJECTS: Record<string, ProjectList> = {
  'aprender-a-aprender': {
    pt: [
      { title: 'Plano de estudo de 30 dias', desc: 'Escolha um tema, marque sessões de 25 min e anote o que vai recuperar em D+1, D+3 e D+7.' },
      { title: 'Diário de recuperação', desc: 'Uma pergunta por dia sobre o que estudou; responda sem consultar e registre o que esqueceu.' },
      { title: 'Revisão semanal de erros', desc: 'Toda semana, revise só as questões erradas e reescreva a explicação com suas palavras.' }
    ],
    en: [
      { title: '30-day study plan', desc: 'Pick a topic, schedule 25-minute sessions and note what you will recall at D+1, D+3 and D+7.' },
      { title: 'Retrieval journal', desc: 'One question a day about what you studied; answer without looking and log what you forgot.' },
      { title: 'Weekly error review', desc: 'Each week, revisit only the questions you missed and rewrite the explanation in your own words.' }
    ]
  },
  'contar-e-calcular': {
    pt: [
      { title: 'Orçamento com estimativa', desc: 'Antes de cada compra, estime o total arredondando; depois some na planilha e compare o erro.' },
      { title: 'Calculadora de troco', desc: 'Simule 5 compras em dinheiro, some os centavos primeiro e confira o troco na calculadora.' },
      { title: 'Linha do tempo dos números', desc: 'Uma página com marcas, ábaco, base posicional e zero, cada um com uma conta de exemplo.' }
    ],
    en: [
      { title: 'Budget by estimation', desc: 'Before each purchase, estimate the total by rounding; later add it in a spreadsheet and compare the error.' },
      { title: 'Change calculator', desc: 'Simulate 5 cash purchases, add the cents first and check the change on a calculator.' },
      { title: 'Timeline of number systems', desc: 'One page with tallies, the abacus, positional base and zero, each with a sample calculation.' }
    ]
  },
  'logica-e-informacao': {
    pt: [
      { title: 'Tabela-verdade de um alarme', desc: 'Modele um alarme com dois sensores e portas E, OU e NÃO; simplifique a expressão.' },
      { title: 'Codificador de frase em bits', desc: 'Converta uma frase para ASCII/UTF-8 em binário e mostre que outro leitor reconstrói o texto.' },
      { title: 'Detector de fraude simples', desc: 'Uma regra booleana com três condições que aprova ou bloqueia uma compra; teste com 10 casos.' }
    ],
    en: [
      { title: 'Alarm truth table', desc: 'Model an alarm with two sensors and AND, OR and NOT gates; simplify the expression.' },
      { title: 'Sentence-to-bits encoder', desc: 'Convert a sentence to ASCII/UTF-8 in binary and show another reader can rebuild the text.' },
      { title: 'Simple fraud detector', desc: 'A boolean rule with three conditions that approves or blocks a purchase; test it on 10 cases.' }
    ]
  },
  c1: {
    pt: [
      { title: 'Juros na planilha', desc: 'Compare juros simples e compostos de um investimento ao longo do tempo num gráfico.' },
      { title: 'Senhas e combinatória', desc: 'Calcule quantas senhas existem com 8 caracteres e estime o tempo de força bruta.' },
      { title: 'Geometria no papel milimetrado', desc: 'Demonstre a área de um triângulo e o teorema de Pitágoras medindo você mesmo.' }
    ],
    en: [
      { title: 'Interest spreadsheet', desc: 'Compare simple and compound interest over time on a chart.' },
      { title: 'Passwords and combinatorics', desc: 'Count how many 8-character passwords exist and estimate brute-force time.' },
      { title: 'Graph-paper geometry', desc: 'Prove the area of a triangle and the Pythagorean theorem by measuring it yourself.' }
    ]
  },
  'mapa-do-predio': {
    pt: [
      { title: 'Da tecla ao pixel no seu app', desc: 'Escolha um app e descreva as 10 estações de um toque até a tela, com o dono de cada uma.' },
      { title: 'Orçamento de latência', desc: 'Liste cada etapa de um clique até o servidor e a volta, com o tempo estimado em cada uma.' },
      { title: 'Diagrama do seu computador', desc: 'Desenhe as camadas do seu aparelho real: CPU, RAM, disco, sistema operacional e rede.' }
    ],
    en: [
      { title: 'Key to pixel in your app', desc: 'Pick an app and describe the 10 stations from a tap to the screen, with each one’s owner.' },
      { title: 'Latency budget', desc: 'List every step from a click to the server and back, with an estimated time for each.' },
      { title: 'Diagram of your computer', desc: 'Draw the layers of your real device: CPU, RAM, disk, operating system and network.' }
    ]
  },
  'eletricidade-ao-chip': {
    pt: [
      { title: 'Conta de energia da casa', desc: 'Anote a potência de 5 aparelhos, estime o consumo diário em kWh e o custo mensal.' },
      { title: 'Chave elétrica no papel', desc: 'Desenhe com interruptores e uma lâmpada as funções E e OU e teste todas as combinações.' },
      { title: 'Ficha do seu processador', desc: 'Copie modelo, litografia, cache e TDP do seu aparelho e explique cada número em uma linha.' }
    ],
    en: [
      { title: 'Home electricity bill', desc: 'Note the power of 5 appliances, estimate daily kWh use and the monthly cost.' },
      { title: 'Electrical switch on paper', desc: 'Draw AND and OR with switches and a lamp, then test every combination.' },
      { title: 'Your processor sheet', desc: 'Copy model, lithography, cache and TDP from your device and explain each number in one line.' }
    ]
  },
  'logica-digital': {
    pt: [
      { title: 'Somador de 2 bits no papel', desc: 'Monte a tabela-verdade do meio somador e teste 00, 01, 10 e 11.' },
      { title: 'Flip-flop com dois NOR', desc: 'Desenhe o circuito que guarda 1 bit e mostre por que ele lembra o último estado.' },
      { title: 'Conversor binário, decimal e hexadecimal', desc: 'Crie uma tabela que converte números de 0 a 255 entre as três bases.' }
    ],
    en: [
      { title: '2-bit adder on paper', desc: 'Build the half-adder truth table and test 00, 01, 10 and 11.' },
      { title: 'Flip-flop with two NOR gates', desc: 'Draw the circuit that stores 1 bit and show why it remembers the last state.' },
      { title: 'Binary, decimal and hex converter', desc: 'Make a table converting numbers from 0 to 255 between the three bases.' }
    ]
  },
  'programa-armazenado': {
    pt: [
      { title: 'CPU de brinquedo', desc: 'Emule uma máquina com 8 instruções: buscar, decodificar, executar e escrever de volta.' },
      { title: 'Programa em binário', desc: 'Escreva à mão um programa que soma dois números e deixa o resultado na memória.' },
      { title: 'Ciclo de von Neumann animado', desc: 'Desenhe as setas entre memória, unidade de controle e ALU e siga uma instrução passo a passo.' }
    ],
    en: [
      { title: 'Toy CPU', desc: 'Emulate a machine with 8 instructions: fetch, decode, execute and write back.' },
      { title: 'Program in binary', desc: 'Hand-write a program that adds two numbers and leaves the result in memory.' },
      { title: 'Animated von Neumann cycle', desc: 'Draw the arrows between memory, control unit and ALU and trace one instruction step by step.' }
    ]
  },
  'assembly-montador': {
    pt: [
      { title: 'Olá, assembly', desc: 'Faça um programa que imprime uma frase usando chamadas de sistema e comente cada instrução.' },
      { title: 'Expressão em assembly', desc: 'Converta três expressões aritméticas em instruções de registrador e confira o resultado.' },
      { title: 'Desmontar um binário pequeno', desc: 'Rode objdump em um binário simples e explique o que cada instrução faz.' }
    ],
    en: [
      { title: 'Hello, assembly', desc: 'Write a program that prints a sentence using system calls and comment each instruction.' },
      { title: 'Expression to assembly', desc: 'Translate three arithmetic expressions into register instructions and check the result.' },
      { title: 'Disassemble a tiny binary', desc: 'Run objdump on a simple binary and explain what each instruction does.' }
    ]
  },
  'primeira-geracao': {
    pt: [
      { title: 'Calculadora em notação polonesa', desc: 'Implemente no papel ou planilha uma calculadora de pilha que aceita 3 4 + 2 *.' },
      { title: 'Montador de dois passes', desc: 'Monte um assembly de 10 linhas gerando a tabela de símbolos e o código final.' },
      { title: 'Ligador manual', desc: 'Simule ligar dois módulos, resolvendo símbolos externos e endereços finais.' }
    ],
    en: [
      { title: 'Polish-notation calculator', desc: 'Build a stack calculator on paper or in a spreadsheet that accepts 3 4 + 2 *.' },
      { title: 'Two-pass assembler', desc: 'Assemble a 10-line program, producing the symbol table and the final code.' },
      { title: 'Manual linker', desc: 'Simulate linking two modules, resolving external symbols and final addresses.' }
    ]
  },
  'c-e-unix': {
    pt: [
      { title: 'Utilitário Unix em C', desc: 'Escreva um cat ou wc simplificado com leitura de arquivos e códigos de saída.' },
      { title: 'Pipes na prática', desc: 'Monte uma linha de comando que filtra, ordena e conta linhas de um arquivo grande.' },
      { title: 'Makefile próprio', desc: 'Organize um projeto C com 3 arquivos e um Makefile com alvos all, clean e test.' }
    ],
    en: [
      { title: 'Unix utility in C', desc: 'Write a simplified cat or wc with file reading and exit codes.' },
      { title: 'Pipes in practice', desc: 'Build a command line that filters, sorts and counts lines from a large file.' },
      { title: 'Your own Makefile', desc: 'Organize a C project with 3 files and a Makefile with all, clean and test targets.' }
    ]
  },
  bancada: {
    pt: [
      { title: 'Ambiente reproduzível', desc: 'Escreva um script que instale suas ferramentas e documente o setup em 10 linhas.' },
      { title: 'Backup automático', desc: 'Agende com cron um backup diário de uma pasta importante e teste a restauração.' },
      { title: 'Monitor de sistema', desc: 'Script que mostra CPU, memória, disco e processos mais pesados em um comando.' }
    ],
    en: [
      { title: 'Reproducible setup', desc: 'Write a script that installs your tools and document the setup in 10 lines.' },
      { title: 'Automatic backup', desc: 'Schedule a daily backup of an important folder with cron and test the restore.' },
      { title: 'System monitor', desc: 'A script that shows CPU, memory, disk and heaviest processes in one command.' }
    ]
  },
  'controle-versao': {
    pt: [
      { title: 'Histórico limpo em 10 commits', desc: 'Evolua um projeto em commits pequenos e descritivos e explique cada um numa linha.' },
      { title: 'Recuperar um desastre', desc: 'Simule um merge com conflito e um reset, e documente como voltou atrás.' },
      { title: 'Primeira contribuição', desc: 'Encontre uma issue pequena de documentação ou erro e envie um pull request.' }
    ],
    en: [
      { title: 'Clean history in 10 commits', desc: 'Grow a project in small descriptive commits and explain each one in a line.' },
      { title: 'Disaster recovery', desc: 'Simulate a merge conflict and a reset, and document how you recovered.' },
      { title: 'First contribution', desc: 'Find a small docs or bug issue and open a pull request.' }
    ]
  },
  c2: {
    pt: [
      { title: 'Porte C para Python', desc: 'Reescreva um programa em C em Python e compare legibilidade, linhas e tempo.' },
      { title: 'Automatizar uma tarefa chata', desc: 'Script que renomeia ou organiza 100 arquivos e registra o que fez.' },
      { title: 'CLI de linha de comando', desc: 'Ferramenta com argparse que recebe um arquivo e imprime um resumo.' }
    ],
    en: [
      { title: 'Port C to Python', desc: 'Rewrite a C program in Python and compare readability, lines and runtime.' },
      { title: 'Automate a boring task', desc: 'A script that renames or organizes 100 files and logs what it did.' },
      { title: 'Command-line tool', desc: 'A tool with argparse that takes a file and prints a summary.' }
    ]
  },
  c3: {
    pt: [
      { title: 'Corrida de ordenações', desc: 'Meça o tempo de bubble, merge e quick com 10 mil números e explique o resultado.' },
      { title: 'Rota mais curta', desc: 'Implemente BFS e Dijkstra num mapa pequeno e compare as distâncias.' },
      { title: 'Cache LRU', desc: 'Estrutura que guarda os N itens mais recentes e acerta pelo menos 80% num teste.' }
    ],
    en: [
      { title: 'Sorting race', desc: 'Time bubble, merge and quick with 10,000 numbers and explain the result.' },
      { title: 'Shortest route', desc: 'Implement BFS and Dijkstra on a small map and compare distances.' },
      { title: 'LRU cache', desc: 'A structure holding the N most recent items that hits at least 80% on a test.' }
    ]
  },
  c5: {
    pt: [
      { title: 'Escalonador simulado', desc: 'Compare round-robin e prioridades com 5 processos e mostre o tempo de espera.' },
      { title: 'Alocador de memória', desc: 'Implemente um malloc de brinquedo com blocos livres e teste a fragmentação.' },
      { title: 'Monitor de processos', desc: 'Leia /proc e liste processos por CPU e memória em um script.' }
    ],
    en: [
      { title: 'Simulated scheduler', desc: 'Compare round-robin and priorities with 5 processes and show waiting time.' },
      { title: 'Memory allocator', desc: 'Build a toy malloc with free blocks and test fragmentation.' },
      { title: 'Process monitor', desc: 'Read /proc and list processes by CPU and memory in a script.' }
    ]
  },
  c6: {
    pt: [
      { title: 'Servidor HTTP mínimo', desc: 'Responda uma página por socket e teste no navegador.' },
      { title: 'Chat TCP', desc: 'Servidor e dois clientes que trocam mensagens em tempo real.' },
      { title: 'Diagnóstico da rede local', desc: 'Script que mede latência, DNS e rota até três serviços.' }
    ],
    en: [
      { title: 'Minimal HTTP server', desc: 'Serve one page over a socket and test it in the browser.' },
      { title: 'TCP chat', desc: 'A server and two clients exchanging messages in real time.' },
      { title: 'Local network check', desc: 'A script that measures latency, DNS and route to three services.' }
    ]
  },
  c7: {
    pt: [
      { title: 'Biblioteca normalizada', desc: 'Modele um acervo de livros até a 3ª forma normal e justifique cada tabela.' },
      { title: 'Índice na prática', desc: 'Rode a mesma consulta antes e depois de criar um índice e compare o EXPLAIN.' },
      { title: 'Transferência sem perda', desc: 'Simule duas contas com uma transação e prove que o dinheiro não some.' }
    ],
    en: [
      { title: 'Normalized library', desc: 'Model a book catalog up to third normal form and justify each table.' },
      { title: 'Index in practice', desc: 'Run the same query before and after adding an index and compare EXPLAIN.' },
      { title: 'Lossless transfer', desc: 'Simulate two accounts with one transaction and prove money never disappears.' }
    ]
  },
  c10: {
    pt: [
      { title: 'Simulador de autômato', desc: 'Leia uma expressão e aceite ou rejeite cadeias com um DFA em 50 linhas.' },
      { title: 'Redução em mão', desc: 'Mapeie um problema de agendamento para um caso de cobertura e explique a redução.' },
      { title: 'Compressor de Huffman', desc: 'Codifique e decodifique um texto e mostre a economia de bits.' }
    ],
    en: [
      { title: 'Automaton simulator', desc: 'Read an expression and accept or reject strings with a DFA in 50 lines.' },
      { title: 'Reduction by hand', desc: 'Map a scheduling problem to a covering case and explain the reduction.' },
      { title: 'Huffman compressor', desc: 'Encode and decode a text and show the bit savings.' }
    ]
  },
  c8: {
    pt: [
      { title: 'Calculadora com parser', desc: 'Leia expressões com parênteses, monte a árvore e avalie o resultado.' },
      { title: 'Interpretador de linguagem de brinquedo', desc: 'Variáveis, condicionais e laços numa linguagem em 100 linhas.' },
      { title: 'Compilador para pilha', desc: 'Traduza expressões para instruções de uma máquina de pilha e execute.' }
    ],
    en: [
      { title: 'Calculator with parser', desc: 'Parse expressions with parentheses, build the tree and evaluate it.' },
      { title: 'Toy-language interpreter', desc: 'Variables, conditionals and loops in a language in 100 lines.' },
      { title: 'Compiler to a stack machine', desc: 'Translate expressions into stack-machine instructions and run them.' }
    ]
  },
  c12: {
    pt: [
      { title: 'Quebra de Cifra de César', desc: 'Cifre um texto, quebre pela frequência das letras e explique como se proteger.' },
      { title: 'Senhas com sal', desc: 'Implemente hash com sal e mostre por que dois usuários com a mesma senha diferem.' },
      { title: 'Checklist de privacidade', desc: 'Avalie um site fictício e liste dados coletados, finalidade e riscos.' }
    ],
    en: [
      { title: 'Break a Caesar cipher', desc: 'Encrypt a text, break it by letter frequency and explain how to protect it.' },
      { title: 'Salted passwords', desc: 'Implement salted hashing and show why two equal passwords differ.' },
      { title: 'Privacy checklist', desc: 'Assess a fictional site and list data collected, purpose and risks.' }
    ]
  },
  c9: {
    pt: [
      { title: 'Refatorar sem quebrar', desc: 'Pegue um script confuso, escreva testes e melhore em 3 commits.' },
      { title: 'Pipeline de CI', desc: 'Configure lint e testes rodando a cada push no GitHub Actions.' },
      { title: 'Revisão de código', desc: 'Troque um pull request com alguém e deixe 5 comentários úteis por escrito.' }
    ],
    en: [
      { title: 'Refactor without breaking', desc: 'Take a messy script, write tests and improve it in 3 commits.' },
      { title: 'CI pipeline', desc: 'Set up lint and tests running on every push in GitHub Actions.' },
      { title: 'Code review', desc: 'Swap a pull request with someone and leave 5 useful written comments.' }
    ]
  },
  c14: {
    pt: [
      { title: 'Landing page acessível', desc: 'Página com HTML semântico, contraste e navegação completa por teclado.' },
      { title: 'Lista de tarefas com API', desc: 'Front que cria, lista e apaga itens chamando uma API pública ou local.' },
      { title: 'Auditoria de performance', desc: 'Meça o Lighthouse, faça 3 melhorias e mostre o antes e depois.' }
    ],
    en: [
      { title: 'Accessible landing page', desc: 'A page with semantic HTML, contrast and full keyboard navigation.' },
      { title: 'Task list with API', desc: 'A front end that creates, lists and deletes items against a public or local API.' },
      { title: 'Performance audit', desc: 'Measure Lighthouse, make 3 improvements and show before and after.' }
    ]
  },
  c11: {
    pt: [
      { title: 'Replicação em dois nós', desc: 'Um nó copia o log do outro e ambos sobrevivem à queda do primário.' },
      { title: 'Consenso em miniatura', desc: 'Implemente a eleição de líder de Raft simplificada e simule quedas.' },
      { title: 'Fila com retry', desc: 'Worker que tenta de novo, registra falhas e envia as teimosas para uma fila de erro.' }
    ],
    en: [
      { title: 'Two-node replication', desc: 'One node copies the other’s log and both survive primary failure.' },
      { title: 'Mini consensus', desc: 'Implement simplified Raft leader election and simulate failures.' },
      { title: 'Queue with retry', desc: 'A worker that retries, logs failures and sends poison messages to an error queue.' }
    ]
  },
  c16: {
    pt: [
      { title: 'Dockerizar um app', desc: 'Empacote um projeto com Dockerfile e docker-compose e rode do zero em outro PC.' },
      { title: 'Infra como código', desc: 'Provisione uma máquina com Terraform e destrua depois com um comando.' },
      { title: 'Deploy em Kubernetes', desc: 'Leve o contêiner para um cluster local com deployment e service.' }
    ],
    en: [
      { title: 'Dockerize an app', desc: 'Package a project with Dockerfile and docker-compose and run it from scratch on another PC.' },
      { title: 'Infrastructure as code', desc: 'Provision a machine with Terraform and tear it down with one command.' },
      { title: 'Deploy to Kubernetes', desc: 'Move the container into a local cluster with a deployment and service.' }
    ]
  },
  'embarcados-iot': {
    pt: [
      { title: 'Semáforo com LEDs', desc: 'Circuito com 3 LEDs em sequência e um botão para o pedestre.' },
      { title: 'Estação que publica leitura', desc: 'Sensor de temperatura que envia leitura por MQTT e aparece num painel.' },
      { title: 'Automação por relé', desc: 'Ligue um aparelho por relé em um horário com timer simples.' }
    ],
    en: [
      { title: 'LED traffic light', desc: 'A circuit with 3 LEDs in sequence and a pedestrian button.' },
      { title: 'Publishing weather station', desc: 'A temperature sensor that sends readings over MQTT and shows them on a panel.' },
      { title: 'Relay automation', desc: 'Switch an appliance through a relay on a simple timer.' }
    ]
  },
  c13: {
    pt: [
      { title: 'Classificador de mensagens', desc: 'Separe spam de mensagens legítimas com regressão logística ou árvore e meça o acerto.' },
      { title: 'Busca semântica nos seus PDFs', desc: 'RAG simples que responde citando o trecho que sustenta a resposta.' },
      { title: 'Avaliador de respostas', desc: 'Conjunto de 20 perguntas com gabarito e comparação entre dois modelos.' }
    ],
    en: [
      { title: 'Message classifier', desc: 'Separate spam from legitimate messages with logistic regression or a tree and measure accuracy.' },
      { title: 'Semantic search in your PDFs', desc: 'A simple RAG that answers by citing the passage that supports the answer.' },
      { title: 'Answer evaluator', desc: 'A set of 20 questions with answer key and a comparison between two models.' }
    ]
  },
  c18: {
    pt: [
      { title: 'Soma de vetores na GPU', desc: 'Primeiro kernel CUDA ou Triton com vetores de 1 milhão de números.' },
      { title: 'Benchmark CPU x GPU', desc: 'Multiplique matrizes 1000x1000 nos dois e compare tempo e consumo.' },
      { title: 'Perfil de kernel', desc: 'Ache o gargalo de um kernel com Nsight e proponha uma melhoria.' }
    ],
    en: [
      { title: 'Vector sum on GPU', desc: 'A first CUDA or Triton kernel with vectors of 1 million numbers.' },
      { title: 'CPU vs GPU benchmark', desc: 'Multiply 1000x1000 matrices on both and compare time and power.' },
      { title: 'Kernel profile', desc: 'Find a kernel bottleneck with Nsight and propose one improvement.' }
    ]
  },
  c17: {
    pt: [
      { title: 'Ray tracer simples', desc: 'Renderize uma cena com 3 esferas, luz e sombra em 150 linhas.' },
      { title: 'Shader de WebGL', desc: 'Recrie um gradiente animado ou ruído procedural e explique as coordenadas.' },
      { title: 'Mapa 3D de grafos', desc: 'Desenhe um grafo em 3D com rotação e zoom no navegador.' }
    ],
    en: [
      { title: 'Simple ray tracer', desc: 'Render a scene with 3 spheres, light and shadow in 150 lines.' },
      { title: 'WebGL shader', desc: 'Recreate an animated gradient or procedural noise and explain the coordinates.' },
      { title: '3D graph map', desc: 'Draw a graph in 3D with rotation and zoom in the browser.' }
    ]
  },
  mobile: {
    pt: [
      { title: 'Lista de tarefas offline', desc: 'App que cria, edita e conclui tarefas e lembra tudo depois de fechar.' },
      { title: 'Cliente de API com cache', desc: 'App que lista dados de uma API pública e continua funcionando sem internet.' },
      { title: 'Lembrete local', desc: 'Notificação programada que abre a tarefa certa ao ser tocada.' }
    ],
    en: [
      { title: 'Offline task list', desc: 'An app that creates, edits and completes tasks and remembers all after closing.' },
      { title: 'API client with cache', desc: 'An app that lists data from a public API and keeps working offline.' },
      { title: 'Local reminder', desc: 'A scheduled notification that opens the right task when tapped.' }
    ]
  },
  'computacao-quantica': {
    pt: [
      { title: 'Qubit no papel', desc: 'Represente |0>, |1> e Hadamard como vetores e mostre a medição 50/50.' },
      { title: 'Deutsch-Jozsa em Qiskit', desc: 'Monte o circuito e explique por que uma consulta basta.' },
      { title: 'Simulador de portas', desc: 'Programa que aplica H, CNOT e Z a um vetor de estado de 2 qubits.' }
    ],
    en: [
      { title: 'Qubit on paper', desc: 'Represent |0>, |1> and Hadamard as vectors and show the 50/50 measurement.' },
      { title: 'Deutsch-Jozsa in Qiskit', desc: 'Build the circuit and explain why one query is enough.' },
      { title: 'Gate simulator', desc: 'A program applying H, CNOT and Z to a 2-qubit state vector.' }
    ]
  },
  c15: {
    pt: [
      { title: 'Capstone público', desc: 'Aplicação completa com README, testes e demo publicada no GitHub Pages ou similar.' },
      { title: 'Estudo de caso', desc: 'Analise uma falha real de software em 1 página: causa, impacto e prevenção.' },
      { title: 'Aula para outra pessoa', desc: 'Grave 5 minutos explicando um conceito para iniciantes e receba feedback.' }
    ],
    en: [
      { title: 'Public capstone', desc: 'A complete application with README, tests and a demo published on GitHub Pages or similar.' },
      { title: 'Case study', desc: 'Analyze a real software failure in 1 page: cause, impact and prevention.' },
      { title: 'Teach someone else', desc: 'Record 5 minutes explaining a concept to beginners and get feedback.' }
    ]
  }
};

/** Projetos do campo no idioma pedido ([] quando o campo não tem lista). */
export function fieldProjects(fieldId: string, locale: Locale): FieldProject[] {
  return FIELD_PROJECTS[fieldId]?.[locale] ?? [];
}

/** Projeto principal guiado do campo (com passos, testes, armadilhas e extensões). */
export function guidedFieldProject(fieldId: string, locale: Locale): GuidedFieldProject | null {
  return FIELD_GUIDED_PROJECTS[fieldId]?.[locale] ?? null;
}
