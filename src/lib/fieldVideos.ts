// Catálogo dos 32 trailers de campo. Fonte: ~/Videos/kyc-aula/campos/source/{scripts.json,projects_timings.json}.
// MP4/VTT finais ficam fora do git em ~/Videos/kyc-aula/campos/out e são servidos em /videos/campos/.
export interface FieldVideo {
  src: string;
  captions: string;
  duration: number;
  transcript: string;
}

export const FIELD_VIDEOS: Record<string, FieldVideo> = {
  "aprender-a-aprender": {
    "src": "/videos/campos/aprender-a-aprender.mp4",
    "captions": "/videos/campos/aprender-a-aprender.vtt",
    "duration": 44.45,
    "transcript": "Você não precisa de mais um tutorial. Precisa de um método que faça o que você lê virar memória e prova.\n\nMétodo, inglês técnico e a IA por dentro: como estudar antes de tocar na máquina.\n\nVocê atravessa três paradas: Por que computar, Estudar com IA e Contrato progressivo com a IA.\n\nNa era da IA, o tutor que responde tudo está no bolso; o risco é terceirizar o entendimento. Aqui você aprende a usar a IA para perguntar, testar e conferir — sem entregar a recuperação por você.\n\nCampo zero, Aprender a aprender. Comece por Por que computar. Um passo por vez."
  },
  "contar-e-calcular": {
    "src": "/videos/campos/contar-e-calcular.mp4",
    "captions": "/videos/campos/contar-e-calcular.vtt",
    "duration": 45.93,
    "transcript": "Antes do primeiro chip, contar um país levava quase uma década. A resposta começou com engrenagens e cartões furados.\n\nDo ábaco ao cartão perfurado: a computação antes de existir computador.\n\nVocê atravessa três paradas: O que é computação, O algoritmo de Euclides e Hollerith e o censo de 1890.\n\nNa era da IA, modelos escrevem código e fazem contas em segundos, mas continuam presos à representação: unidade, ordem, dados. Quem entende a conta sabe quando desconfiar da resposta.\n\nCampo um, Contar e calcular. Comece por O que é computação. Um passo por vez."
  },
  "logica-e-informacao": {
    "src": "/videos/campos/logica-e-informacao.mp4",
    "captions": "/videos/campos/logica-e-informacao.vtt",
    "duration": 48.86,
    "transcript": "Um furo no cartão, um bit na memória, uma letra no UTF-8: o mundo inteiro vira informação quando você escolhe uma representação.\n\nDe Boole a Shannon, do bit ao UTF-8: como o mundo vira informação e a informação vira programa.\n\nVocê atravessa três paradas: Álgebra booleana, tabelas e Karnaugh, Shannon 1937 e Unicode e UTF-8.\n\nNa era da IA, tudo — texto, imagem, som — vira token e vetor. Entender bits, códigos e lógica é o que permite ver o que o modelo ganha e o que ele apaga na tradução.\n\nCampo dois, Lógica e informação. Comece por Álgebra booleana, tabelas e Karnaugh. Um passo por vez."
  },
  "c1": {
    "src": "/videos/campos/c1.mp4",
    "captions": "/videos/campos/c1.vtt",
    "duration": 40.72,
    "transcript": "O código não pede licença para virar matemática: ele é matemática com prazo de execução.\n\nO trilho paralelo: a matemática que o código cobra, sem virar porteira.\n\nVocê atravessa três paradas: Álgebra básica, Probabilidade e estatística e Álgebra linear essencial.\n\nNa era da IA, modelos estimam, aproximam e alucinam números com a mesma fluência. Aqui a matemática vira o detector de erro: ordem de grandeza, prova, limite e custo.\n\nCampo três, Matemática. Comece por Álgebra básica. Um passo por vez."
  },
  "mapa-do-predio": {
    "src": "/videos/campos/mapa-do-predio.mp4",
    "captions": "/videos/campos/mapa-do-predio.vtt",
    "duration": 46.33,
    "transcript": "Toda vez que você aperta uma tecla, uma cidade inteira acorda: elétrons, portas, instruções, chamadas de sistema, pacotes, pixels.\n\nDa tecla ao pixel numa passada: dez estações, o dono de cada uma e as promissórias que as Partes 1 a 6 pagam.\n\nVocê atravessa três paradas: Da tecla ao pixel, Panorama e Panorama.\n\nNa era da IA, o mapa fica mais importante, não menos: modelos rodam em GPU, memória, rede e cloud. Quem conhece o prédio sabe onde a IA realmente mora e onde o custo aparece.\n\nCampo quatro, O mapa. Comece por Da tecla ao pixel. Um passo por vez."
  },
  "eletricidade-ao-chip": {
    "src": "/videos/campos/eletricidade-ao-chip.mp4",
    "captions": "/videos/campos/eletricidade-ao-chip.vtt",
    "duration": 45.39,
    "transcript": "O computador não é feito de ideias. É feito de silício, tensão e portas que aprendem a dizer zero e um.\n\nCircuito, relé, válvula, transistor, CMOS: o chão que não se constrói no navegador.\n\nVocê atravessa três paradas: O piso declarado, Transistor e lei de Moore e Fotolitografia.\n\nNa era da IA, treinar e servir modelos virou uma conta de energia e silício. Entender transistor, CMOS e lei de Moore explica por que a IA escala — e por que ela tem teto físico.\n\nCampo cinco, Da eletricidade ao chip. Comece por O piso declarado. Um passo por vez."
  },
  "logica-digital": {
    "src": "/videos/campos/logica-digital.mp4",
    "captions": "/videos/campos/logica-digital.vtt",
    "duration": 45.12,
    "transcript": "Portas que somam, flip-flops que lembram: é assim que uma máquina ganha peças e começa a pensar em binário.\n\nPortas, somadores, ULA, flip-flops, memória: a máquina ganha peças.\n\nVocê atravessa três paradas: Portas lógicas, NAND e famílias, Somadores e subtratores e Memórias SRAM e DRAM.\n\nNa era da IA, a lógica continua embaixo: GPUs são milhões de portas fazendo somas em paralelo. Entender portas e memória evita tratar o modelo como mágica.\n\nCampo seis, Lógica digital. Comece por Portas lógicas, NAND e famílias. Um passo por vez."
  },
  "programa-armazenado": {
    "src": "/videos/campos/programa-armazenado.mp4",
    "captions": "/videos/campos/programa-armazenado.vtt",
    "duration": 48.79,
    "transcript": "Em 1949, o programa deixou de ser fios e cabos e passou a morar na memória. O computador moderno nasceu nesse gesto.\n\nvon Neumann, ENIAC → EDSAC, busca-decodifica-executa: aqui roda o primeiro programa.\n\nVocê atravessa três paradas: von Neumann e o EDSAC, CPU de verdade e Hierarquia de memória e cache.\n\nNa era da IA, todo modelo é um programa armazenado gigante: pesos na memória, instruções na GPU, dados no disco. A arquitetura de von Neumann ainda é o palco.\n\nCampo sete, O computador de programa armazenado. Comece por von Neumann e o EDSAC. Um passo por vez."
  },
  "assembly-montador": {
    "src": "/videos/campos/assembly-montador.mp4",
    "captions": "/videos/campos/assembly-montador.vtt",
    "duration": 44.19,
    "transcript": "Debaixo de toda linguagem bonita existe uma CPU esperando mnemônicos, registradores e uma pilha.\n\nMnemônicos, RISC-V, pilha, chamadas e o montador que traduz: o contrato da CPU em palavras.\n\nVocê atravessa três paradas: Assembly, Wilkes 1949 e Registradores e chamadas.\n\nNa era da IA, assistentes escrevem assembly e código de máquina, mas só quem entende chamadas, pilha e endereçamento consegue auditar o que a máquina realmente vai executar.\n\nCampo oito, Assembly e o montador. Comece por Assembly. Um passo por vez."
  },
  "primeira-geracao": {
    "src": "/videos/campos/primeira-geracao.mp4",
    "captions": "/videos/campos/primeira-geracao.vtt",
    "duration": 47.06,
    "transcript": "Em 1952, Grace Hopper propôs que o computador escrevesse o programa em vez do programador. A ideia mudou tudo.\n\nHopper, Fortran, COBOL e Lisp: por que ninguém escreve mais em Assembly.\n\nVocê atravessa três paradas: Grace Hopper e o A-0, Fortran 1957 e Compilar ou interpretar.\n\nNa era da IA, a pergunta de Hopper volta em escala: se a máquina escreve código, o que sobra para a pessoa é especificar, verificar e assinar. As linguagens foram a primeira camada dessa delegação.\n\nCampo nove, A primeira geração. Comece por Grace Hopper e o A-0. Um passo por vez."
  },
  "c-e-unix": {
    "src": "/videos/campos/c-e-unix.mp4",
    "captions": "/videos/campos/c-e-unix.vtt",
    "duration": 44.46,
    "transcript": "Quase tudo que você usa roda sobre uma biblioteca escrita em C. Entender ponteiros e memória é abrir o chão do sistema.\n\nPor que o C nasceu, ponteiros, malloc, pipes: o sistema que ainda roda.\n\nVocê atravessa três paradas: Unix e o C, C e C em 2026.\n\nNa era da IA, o C continua em toda parte: no kernel, nos interpretadores, nas bibliotecas que servem modelos. A IA gera C com facilidade — e também gera vazamentos de memória e comportamento indefinido.\n\nCampo dez, C e Unix. Comece por Unix e o C. Um passo por vez."
  },
  "bancada": {
    "src": "/videos/campos/bancada.mp4",
    "captions": "/videos/campos/bancada.vtt",
    "duration": 45.38,
    "transcript": "Antes do framework, existe o terminal: PATH, editor, manual, compilador e debug. É onde o código encosta no sistema.\n\nTerminal, PATH, editor, manual, gcc, build, debug e a bancada instalada: a ferramenta real, montada e provada.\n\nVocê atravessa três paradas: Terminal e shell, gcc e Debug.\n\nNa era da IA, a bancada não desapareceu: ela virou o lugar onde se testa o que o modelo sugeriu. Quem sabe ler erro, rodar build e depurar não aceita a primeira resposta.\n\nCampo onze, A bancada. Comece por Terminal e shell. Um passo por vez."
  },
  "controle-versao": {
    "src": "/videos/campos/controle-versao.mp4",
    "captions": "/videos/campos/controle-versao.vtt",
    "duration": 44.25,
    "transcript": "O histórico do Git é um grafo de mudanças. Cada commit é uma fotografia que permite voltar, comparar e entender.\n\ndiff/patch → RCS → SVN → Git: o histórico como grafo, do diff ao mini-Git.\n\nVocê atravessa três paradas: diff e patch, Git essencial e Mini-Git.\n\nNa era da IA, agentes editam repositórios inteiros; sem commits pequenos, diffs revisáveis e bisect, ninguém consegue dizer o que mudou. O versionamento virou a trilha de auditoria da colaboração com IA.\n\nCampo doze, Controle de versão. Comece por diff e patch. Um passo por vez."
  },
  "c2": {
    "src": "/videos/campos/c2.mp4",
    "captions": "/videos/campos/c2.vtt",
    "duration": 47.26,
    "transcript": "Quando você roda um programa em Python, não acontece mágica: um programa em C lê, compila e executa o seu texto.\n\nCPython é um programa em C: interpretador, bytecode e objetos sem mágica.\n\nVocê atravessa três paradas: Python essencial, O que acontece quando você roda python oi.py e Referências e memória.\n\nNa era da IA, Python é a língua franca dos modelos — e o gargalo volta a ser o runtime: memória, objetos e bibliotecas em C. Entender o interpretador explica por que a IA é rápida onde é e lenta onde é.\n\nCampo treze, Do C ao Python. Comece por Python essencial. Um passo por vez."
  },
  "c3": {
    "src": "/videos/campos/c3.mp4",
    "captions": "/videos/campos/c3.vtt",
    "duration": 47.98,
    "transcript": "Um milhão de passos ou vinte? A diferença mora na estrutura de dados e no algoritmo que você escolhe.\n\nEm C primeiro, depois em Python: hash, heap e grafo do zero.\n\nVocê atravessa três paradas: Estruturas lineares, Busca binária e divisão e conquista e Hash e estruturas dinâmicas.\n\nNa era da IA, modelos escrevem algoritmos, mas ainda erram complexidade e escolhem a estrutura errada. A conta de tempo e memória continua sendo o teste que separa código que escala de código que só compila.\n\nCampo catorze, Algoritmos e estruturas. Comece por Estruturas lineares. Um passo por vez."
  },
  "c5": {
    "src": "/videos/campos/c5.mp4",
    "captions": "/videos/campos/c5.vtt",
    "duration": 48.79,
    "transcript": "Vários programas, uma CPU, memória limitada: o sistema operacional é quem arbitra a briga e mantém a máquina inteira de pé.\n\nLote, tempo compartilhado, Unix, Linux: processo, memória, arquivo.\n\nVocê atravessa três paradas: Processos, fork, exec, wait e copy-on-write e Escalonamento de CPU.\n\nNa era da IA, o modelo é mais um processo disputando CPU, GPU e memória. Entender processos, escalonamento e virtualização é entender por que uma inferência trava, por que o container estoura e por que o custo sobe.\n\nCampo quinze, Sistemas operacionais. Comece por Processos. Um passo por vez."
  },
  "c6": {
    "src": "/videos/campos/c6.mp4",
    "captions": "/videos/campos/c6.vtt",
    "duration": 53.05,
    "transcript": "Do telégrafo à ARPANET: cada camada resolve um problema e usa a de baixo. O pacote só chega porque alguém fez o acordo.\n\nTelégrafo, ARPANET, TCP/IP, DNS, HTTP, TLS: o caminho do pacote.\n\nVocê atravessa três paradas: Do telégrafo à ARPANET, IP, sub-redes, DHCP e NAT e TLS e HTTPS.\n\nNa era da IA, treinar e servir modelos é tráfego pesado entre GPUs, data centers e usuários. Entender TCP, DNS, TLS e CDN é entender latência, custo e segurança da IA.\n\nCampo dezesseis, Redes. Comece por Do telégrafo à ARPANET. Um passo por vez."
  },
  "c7": {
    "src": "/videos/campos/c7.mp4",
    "captions": "/videos/campos/c7.vtt",
    "duration": 48.85,
    "transcript": "Antes do SQL, cada programa precisava saber em que byte o dado morava. O modelo relacional separou a pergunta do armazenamento.\n\nArquivo, Codd 1970, SQL, NoSQL: log, B-tree e transação.\n\nVocê atravessa três paradas: Modelagem, SQL essencial e Índices e otimização de consultas.\n\nNa era da IA, bancos vetoriais e recuperação aumentada prometem memória para modelos, mas continuam dependendo de índice, transação e modelagem. Saber consultar dados e entender índices em árvore evita achar que vetor é mágica.\n\nCampo dezessete, Bancos de dados. Comece por Modelagem. Um passo por vez."
  },
  "c10": {
    "src": "/videos/campos/c10.mp4",
    "captions": "/videos/campos/c10.vtt",
    "duration": 43.11,
    "transcript": "Há limites para o que qualquer máquina pode decidir. A teoria da computação é o mapa do que é possível — e do que não é.\n\nAutômatos, Turing, computabilidade, P vs NP: os limites da máquina.\n\nVocê atravessa três paradas: Máquinas de Turing, Computabilidade e Complexidade.\n\nNa era da IA, a teoria volta ao centro: modelos têm limite de contexto, problemas NP continuam caros e a pergunta “isso é computável?” vale para modelos também. Teoria é o freio contra o hype.\n\nCampo dezoito, Teoria. Comece por Máquinas de Turing. Um passo por vez."
  },
  "c8": {
    "src": "/videos/campos/c8.mp4",
    "captions": "/videos/campos/c8.vtt",
    "duration": 47.91,
    "transcript": "Toda linguagem é uma promessa: escreva isto, e o compilador transforma em algo que a máquina entende. O resto é implementação.\n\nParsing, tipos, paradigmas e VM: um compilador de verdade, pequeno.\n\nVocê atravessa três paradas: Sintaxe e gramáticas, Interpretadores e Sistemas de tipos.\n\nNa era da IA, modelos geram código em dezenas de linguagens, mas errar tipo, escopo e semântica continua fácil. Entender gramática, AST e máquina virtual é o que permite revisar o que a IA escreveu.\n\nCampo dezenove, Linguagens e compiladores. Comece por Sintaxe e gramáticas. Um passo por vez."
  },
  "c12": {
    "src": "/videos/campos/c12.mp4",
    "captions": "/videos/campos/c12.vtt",
    "duration": 47.05,
    "transcript": "Esconder uma mensagem é fácil. Difícil é provar que ela é de quem diz ser — e fazer isso enquanto o adversário ouve tudo.\n\nCésar, Enigma, RSA, TLS: o que se esconde e o que se prova.\n\nVocê atravessa três paradas: De César a Enigma, Diffie-Hellman e RSA e OWASP Top 10.\n\nNa era da IA, golpes digitais, engenharia social e código vulnerável ficaram mais baratos de produzir. Criptografia, modelagem de ameaças e verificação continuam sendo o que separa confiança de esperança.\n\nCampo vinte, Segurança e criptografia. Comece por De César a Enigma. Um passo por vez."
  },
  "c9": {
    "src": "/videos/campos/c9.mp4",
    "captions": "/videos/campos/c9.vtt",
    "duration": 49.72,
    "transcript": "Em 1968, cinquenta pessoas se reuniram porque os sistemas prometidos não chegavam. O problema não era só técnico: era gente.\n\nCrise de 1968, cascata, ágil, DevOps: software com gente e com agente.\n\nVocê atravessa três paradas: Código limpo, Testes avançados e Revisão de código com IA.\n\nNa era da IA, programas escrevem código à velocidade da luz, mas o gargalo virou revisar, testar e manter. A engenharia de software é a disciplina que impede a IA de criar dívida técnica mais rápido do que a gente paga.\n\nCampo vinte e um, Engenharia de software. Comece por Código limpo. Um passo por vez."
  },
  "c14": {
    "src": "/videos/campos/c14.mp4",
    "captions": "/videos/campos/c14.vtt",
    "duration": 49.78,
    "transcript": "A web não nasceu de um programa maior: nasceu de um acordo sobre três formatos pequenos que qualquer um podia implementar.\n\nHipertexto, Berners-Lee 1989, JS, AJAX, SPA, SSR: a camada que todo mundo vê.\n\nVocê atravessa três paradas: Berners-Lee 1989, JavaScript e DOM e API REST.\n\nNa era da IA, a web virou interface de modelos e agentes, com renderização no servidor, streaming e APIs. Entender HTML, JavaScript e HTTP é o que separa quem constrói de quem só cola um prompt.\n\nCampo vinte e dois, Web. Comece por Berners-Lee 1989. Um passo por vez."
  },
  "c11": {
    "src": "/videos/campos/c11.mp4",
    "captions": "/videos/campos/c11.vtt",
    "duration": 44.06,
    "transcript": "Quando a rede mente, o relógio não concorda e uma máquina cai sem avisar, o problema deixa de ser otimizar e vira sobreviver.\n\nRelógios, replicação, consenso: quando a rede mente.\n\nVocê atravessa três paradas: Sistemas distribuídos, Tempo e ordem e Consenso.\n\nNa era da IA, treinar e servir modelos distribuídos exige consenso, replicação e tolerância a falhas. Um cluster que perde sincronia não falha bonito: ele treina errado ou serve lento.\n\nCampo vinte e três, Distribuídos. Comece por Sistemas distribuídos. Um passo por vez."
  },
  "c16": {
    "src": "/videos/campos/c16.mp4",
    "captions": "/videos/campos/c16.vtt",
    "duration": 53.85,
    "transcript": "Antes de existir nuvem, existia uma fila para usar o computador. A virtualização transformou uma máquina em muitas — e depois alugou as muitas.\n\nCP-40, chroot, cgroups, Docker, K8s: o container com unshare na mão.\n\nVocê atravessa três paradas: CP-40 1967, Virtualização e containers e FinOps.\n\nNa era da inteligência artificial, quase todo treinamento e inferência roda em nuvem, contêineres e placas de vídeo alugadas. Entender isolamento de processos, limites de recursos e custo é entender por que a conta da IA chega tão rápido.\n\nCampo vinte e quatro, virtualização e nuvem. Comece por CP-40 1967. Um passo por vez."
  },
  "embarcados-iot": {
    "src": "/videos/campos/embarcados-iot.mp4",
    "captions": "/videos/campos/embarcados-iot.vtt",
    "duration": 46.86,
    "transcript": "O computador que mora na sua geladeira, no carro e no marca-passo não é um PC pequeno: é outro contrato com o tempo.\n\nMicrocontrolador, tempo real, GPIO: código que encontra o mundo físico.\n\nVocê atravessa três paradas: Microcontrolador, GPIO e sensores e Tempo real embarcado.\n\nNa era da IA, modelos cada vez mais vão para a borda: sensores, câmeras e microcontroladores. Entender pinos de entrada e saída, tempo real e energia é o que faz a IA caber no mundo físico.\n\nCampo vinte e cinco. Embarcados e internet das coisas. Comece por Microcontrolador. Um passo por vez."
  },
  "c13": {
    "src": "/videos/campos/c13.mp4",
    "captions": "/videos/campos/c13.vtt",
    "duration": 53.06,
    "transcript": "Um modelo de linguagem não consulta um banco de fatos: ele prevê o próximo pedaço de texto. Entender isso muda tudo.\n\nPerceptron, invernos, backprop, transformer, agentes: a rede do zero ao mini-GPT.\n\nVocê atravessa três paradas: IA e aprendizado de máquina, Atenção e Transformer e Agentes, segurança e MLOps.\n\nEstamos em 2026: agentes, modelos multimodais e recuperação avançam depressa. Este campo constrói a rede do zero até o mini-GPT para você saber onde a IA acerta, onde inventa e onde é só estatística.\n\nCampo vinte e seis. Inteligência artificial. Comece por inteligência artificial e aprendizado de máquina. Um passo por vez."
  },
  "c18": {
    "src": "/videos/campos/c18.mp4",
    "captions": "/videos/campos/c18.vtt",
    "duration": 43.66,
    "transcript": "A CPU é boa em terminar uma coisa rápido; a GPU é boa em fazer a mesma coisa em milhares de threads ao mesmo tempo.\n\nSIMT, memória, kernels: por que a GPU é rápida e onde ela trava.\n\nVocê atravessa três paradas: Arquitetura de GPU, CUDA fundamentos e Memória GPU.\n\nNa era da IA, a GPU virou o motor do treinamento e da inferência. Entender warps, coalescência e memória é entender por que a IA é possível — e por que ela custa tanto.\n\nCampo vinte e sete, placa de vídeo e paralelismo. Comece por Arquitetura de GPU. Um passo por vez."
  },
  "c17": {
    "src": "/videos/campos/c17.mp4",
    "captions": "/videos/campos/c17.vtt",
    "duration": 45.45,
    "transcript": "Toda tela é uma grade de pixels. Todo modelo 3D é uma sequência de transformações até caber nessa grade.\n\nRasterização, pipeline, luz, ray tracing: o pixel final e quem o usa.\n\nVocê atravessa três paradas: Rasterização, Pipeline 3D e Ray tracing.\n\nNa era da IA, gerar imagem e vídeo virou modelagem de ruído e atenção, mas o pixel final ainda passa por rasterização, pipeline e GPU. Entender o caminho explica o que a IA gera e o que ela ainda não controla.\n\nCampo vinte e oito, Gráficos e interação. Comece por Rasterização. Um passo por vez."
  },
  "mobile": {
    "src": "/videos/campos/mobile.mp4",
    "captions": "/videos/campos/mobile.vtt",
    "duration": 46.19,
    "transcript": "Um smartphone não é um PC encolhido: ele vive de bateria, esquenta na mão e pode ser morto pelo sistema a qualquer momento.\n\nAndroid e iOS por dentro, offline, ciclo de vida: software na mão.\n\nVocê atravessa três paradas: Mobile, UI mobile e ciclo de vida e Offline e sincronização.\n\nNa era da IA, modelos vão para o celular: assistentes, câmeras e resposta offline. Entender ciclo de vida, energia e sincronização é o que separa um app que funciona de um que drena a bateria.\n\nCampo vinte e nove, Mobile. Comece por Mobile. Um passo por vez."
  },
  "computacao-quantica": {
    "src": "/videos/campos/computacao-quantica.mp4",
    "captions": "/videos/campos/computacao-quantica.vtt",
    "duration": 44.44,
    "transcript": "Um bit é zero ou um. Um qubit é uma combinação de amplitudes — e isso muda o que se pode calcular, não o que se pode prometer.\n\nQubit, portas, emaranhamento, ruído: o que muda e o que não muda.\n\nVocê atravessa três paradas: Qubit e superposição, Portas quânticas e Algoritmos quânticos.\n\nNa era da IA, quântica ainda é promessa e experimento, mas já inspira algoritmos e ameaça a criptografia de hoje. Entender qubits, portas e ruído evita tanto o hype quanto o descaso.\n\nCampo trinta, Computação quântica. Comece por Qubit e superposição. Um passo por vez."
  },
  "c15": {
    "src": "/videos/campos/c15.mp4",
    "captions": "/videos/campos/c15.vtt",
    "duration": 44.33,
    "transcript": "O atlas termina com uma prova: um projeto pequeno no ar, um portfólio honesto e a capacidade de explicar o que você construiu.\n\nProjeto final, portfólio, entrevistas, ética: a jornada virando prova.\n\nVocê atravessa três paradas: Projeto final, Portfólio e open source e Ética e tecnologia.\n\nNa era da IA, saber usar ferramentas é o começo; o que diferencia é escopo, comunicação, ética e a capacidade de defender decisões. O fechamento transforma estudo em evidência.\n\nCampo trinta e um, Fechamento. Comece por Projeto final. Um passo por vez."
  }
};
