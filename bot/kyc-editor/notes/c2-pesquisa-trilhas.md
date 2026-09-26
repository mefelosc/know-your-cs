# C2: como se ensina e como se estuda programação, e a bancada do Campo 2

Data da pesquisa: 2026-09-26. Idioma: PT-BR.
Escopo: (a) as decisões de pedagogia com a evidência dos cursos top; (b) a rotina de
estudo que vira o Campo 2; (c) a bancada do campo (prática por bloco e 2 playgrounds
novos); (d) as capacidades de saída; (e) o que fica de fora; (f) implicações para o
redesenho (responde às perguntas do `c2-recon.md`).
Regra do projeto mantida: **rota se cita, bancada se ensina**. Nenhuma URL abaixo foi
inventada: todas foram abertas nesta sessão (curl com User-Agent de navegador), com o
status na seção 8 e as ressalvas na seção 9.
O que esta pesquisa NÃO fez, por honestidade: não assistiu aos vídeos dos cursos, não
leu os PDFs de pset do 6.100L nem os "shorts" do CS50P. Tudo abaixo vem do material
escrito publicado (ementas, calendários, páginas de exercício, livros abertos, posts).

Contexto de partida (do `c2-recon.md`): o C2 é o primeiro campo com código real
rodando; hoje são 8 blocos; o site não tem REPL Python, e a prática do campo
depende do aluno rodar o código na própria máquina (C0 já entregou editor, terminal
e um repositório real).

## 0. Sumário em uma página

| # | Decisão | Evidência principal | Como entra no C2 |
|---|---|---|---|
| 1 | Digitar sempre, ler depois de rodar | RP: "type and run code as you go instead of just reading or watching"; 6.100L dá 10% da nota por finger exercises obrigatórios | Todo bloco termina com exercício digitado; verbete nunca termina em texto |
| 2 | REPL como laboratório de hipótese | CS50P põe "Interactive Mode" já na semana 0; tutorial oficial tem capítulo de modo interativo; RP REPL | Bloco de abertura ensina o ritual do `>>>`; reaparece em tipos, coleções e erros |
| 3 | Muitos programas pequenos | CS50P pset 0 = 5 mini programas; 6.100L = ~25 finger exercises de 3 a 10 linhas com gabarito; Think Python tem exercício por capítulo | 1 a 3 exercícios por bloco, todos de arquivo único, com casos de teste |
| 4 | Ler código alheio com tarefa | Norvig: "read other programs. This is more important than any book or training course"; Missing Semester manda estudar projetos OSS de qualidade | Todo bloco traz um trecho curto de código real com missão (prever, rodar, mudar) |
| 5 | Ler traceback desde o dia 1 | RP: ler "de baixo para cima", a última linha diz o tipo; CS50P semana 0 já cita "Bugs"; tutorial oficial separa erro de sintaxe de exceção | Todo bloco tem um erro de propósito; quiz começa a usar `editing` |
| 6 | Depurar cedo, com método | Missing Semester: "código não faz o que você espera, faz o que você manda"; print com juízo, logging, depurador, bisseção | Bloco próprio de depuração depois de erros; o método é citado em todos |
| 7 | Testar cedo, TDD moderado | CS50P: semana 5 é `assert` + `pytest` e o pset 5 manda reescrever programas antigos com testes; Think Python 3e adicionou doctest/unittest; ArjanCodes cita TDD como passo seguinte | `assert` desde o bloco de erros; `pytest` num bloco próprio; primeira correção de bug vira teste de regressão |

A frase que resume o campo: **o C2 ensina a rodar, ler o erro, consertar e provar**,
nessa ordem, com programa pequeno a cada passo.

## 1. As fontes e o que cada uma entrega

| Fonte | O que é (ordem, formato) | O que ensina de método (o que o C2 copia) | O que o C2 cita (o que não copia) |
|---|---|---|---|
| CS50's Intro to Programming with Python (CS50P) | 10 semanas; fluxo fixo: assistir aula, (recomendado) shorts, entregar pset; 9 psets + projeto final | Enunciado de uma frase + "em um arquivo chamado x.py"; "How to Test" com casos entrada/saída; `check50`/`submit50` como corretor automático; pset 5 reimplementa programas antigos para poder testá-los | O projeto final e o codespace `cs50.dev` (no C2 o ambiente é local, herdado do C0) |
| MIT 6.100L (Fall 2022, Ana Bell) | 26 aulas + recitações opcionais; finger exercise a cada aula (obrigatório, 10% da nota) + 6 psets (45%) + microquiz em sala (45%) | Prática mínima diária (finger exercise) com **solução publicada**; microquiz de 30 min em sala = autoavaliação frequente; pset com "halfway hand-in" (marco no meio) | O calendário e a nota; o C2 usa o padrão do exercício curto com gabarito, sem prazos |
| The Missing Semester (MIT) | Curso de ferramentas; em 2026: shell, linha de comando, ambiente de dev, debugging e profiling, Git, empacotamento, code quality | Aula "Debugging and Profiling": regra de ouro do comportamento de programa, print debugging, logging, depurador quando não se sabe o que imprimir; "Code Quality": formatador, linter, testes (unidade/integração/funcional/TDD/regressão) | rr, strace, eBPF, CI e pre-commit (ficam para campos de sistemas/engenharia) |
| The Python Tutorial (docs oficiais) | Tutorial "informal"; aviso explícito: é para quem **já programa**, não para quem nunca programou | Estrutura de referência: modo interativo (cap. 2), calculadora (cap. 3), fluxo (cap. 4), estruturas (cap. 5), módulos (cap. 6), arquivos (cap. 7), erros e exceções (cap. 8), classes (cap. 9), tour da stdlib (caps. 10 e 11), venv e pip (cap. 12) | O tutorial inteiro é a referência para onde o aluno vai depois de cada bloco, nunca o material de entrada |
| Think Python 3e (Downey) | Livro livre, capítulos 1 a 19; cada capítulo é notebook com exercícios; soluções em repositório | "Você não aprende a programar só lendo: tem que praticar"; exercícios ao fim de todo capítulo; ler na ordem; teste com `doctest`/`unittest` entrou na 3a edição (o autor chama a omissão na 2a de arrependimento); depuração é seção de capítulo desde o 1 | O fluxo de notebook/Colab (o C2 usa arquivo `.py` e terminal) |
| Python for Everybody (Severance) | Livro + site com 17 lições; livro livre em HTML/PDF/EPUB, com tradução em português; capítulos terminam em exercícios; autograders no site | Curso pensado para quem nunca programou; ordem: variáveis, condicionais, funções, laços, strings, arquivos, listas, dicionários, tuplas, regex, rede, web, OO, banco | As partes de rede, web services e banco (campos próprios); a tradução PT entra como recurso de leitura |
| roadmap.sh/python | Mapa de tópicos do que é um "Python developer"; FAQ de quanto tempo leva | Nada de prática: é mapa. Confirma o que a profissão espera depois do básico (frameworks, dados, OSS) | Citado como vista de destino, nunca como trilha |
| Real Python e ArjanCodes (aprendizado) | Post "How Long Does It Take to Learn Python?" com checklist de sessão; tutorial do REPL; tutorial de traceback; tutorial de testes; vídeo "Learning Python Feels Easy. Until It Isn't." | Checklist de sessão: Code, Debug, Focus, Test, Log; "ciclos curtos de feedback": escrever poucas linhas, rodar, entender a saída (que pode ser erro) e ajustar; traceback se lê de baixo para cima; assert antes de framework; TDD como passo de quem vai longe; IA só para explicação e verificação, nunca para colar | As metas de tempo (meses), os cursos pagos e as ferramentas avançadas (fixtures, mocks, property-based) |

## 2. Como se ENSINA: as sete decisões

### 2.1 Digitar, não ler (a decisão mãe)

- **Evidência de curso**: o CS50P descreve-se como "hands-on opportunities for lots
  of practice" e o pset é o coração do curso; o 6.100L dá 10% da nota a finger
  exercises obrigatórios e o próprio syllabus diz que o objetivo é "dar tempo de
  praticar os conceitos" a quem nunca programou; o Think Python abre o prefácio com
  "você não aprende a programar só lendo um livro: tem que praticar"; o Py4E foi
  escrito para quem nunca programou e cada capítulo termina em exercícios.
- **Evidência de prática**: o post do Real Python é explícito: o aprendizado acontece
  com "sessões que terminam com código que roda", digitando e rodando código "em vez
  de só ler ou assistir", e lista "ler e assistir" entre os padrões que travam o
  aluno.
- **No C2**: nenhum bloco termina em explicação. O fecho de cada bloco é um
  "Sua vez" (seção 4.1). O texto pode mostrar código (todo bloco tem um roteiro
  anotado), mas o programa do roteiro é para ser **digitado**, não copiado: o
  enunciado dá o nome do arquivo e os casos de teste, o código comentado fica no
  gabarito.

### 2.2 REPL como laboratório (e não como aula de curiosidade)

- **Evidência de curso**: o CS50P lista "Interactive Mode" entre os tópicos da
  **semana 0**, junto de Functions, Bugs e Scope; o tutorial oficial tem capítulo
  próprio (2.1.2, "Interactive Mode") e a versão "calculadora" (cap. 3); o 6.100L
  trata bindings, tipos e o ambiente desde a primeira aula (aula 1: "knowledge,
  machines, objects, types, variables, bindings, IDEs"); o Real Python tem tutorial inteiro sobre o REPL e o define como
  ambiente para "testar ideias, explorar e depurar".
- **Ritual do C2 (3 usos, só isso)**: (1) conferir um valor ou tipo antes de
  escrever o programa (`type(x)`, `len(s)`, `"Ana".lower()`); (2) testar uma
  expressão que o texto acabou de explicar; (3) reproduzir o erro em uma linha para
  entender o traceback antes de ir ao arquivo. O aluno aprende que o REPL **não
  guarda programa**: o que presta vira arquivo.
- **No C2**: bloco de abertura e reaparece em tipos, coleções e erros. Nota de
  projeto: o site **não** vai ter REPL embutido (nada de motor Python no navegador);
  o laboratório é a máquina do aluno, e o site dá o roteiro do que digitar.

### 2.3 Muitos programas pequenos (o formato pset/finger exercise)

- **Evidência de curso**: o pset 0 do CS50P são cinco programas minúsculos
  (Indoor Voice, Playback Speed, Making Faces, Einstein, Tip Calculator), cada um
  com enunciado de uma frase, dicas apontando para a doc oficial e o bloco
  "How to Test" com casos exatos de entrada e saída; o 6.100L publica uma lista de
  finger exercises, todos do tipo "assuma que você tem a variável N, escreva um
  pedaço de código que imprime X", com a solução publicada ao lado; o Think Python e o
  Py4E terminam todo capítulo com exercícios; o sucesso editorial do formato é
  visível fora dos cursos: o site do Sweigart publica "80+ programas pequenos,
  arquivo único, até 256 linhas, para copiar, rodar e mexer" e "42 exercícios com
  explicação gentil e template".
- **Regra do C2**: nada de projeto grande antes do bloco de ambiente. O
  "programa que dura" (um CLI de verdade) só entra depois de arquivos e módulos,
  como fecho do campo. Programas curtos: um por exercício, arquivo único, saída
  verificável.
- **No C2**: 1 a 3 exercícios por bloco (seção 4.1), dificuldade calibrada pelo
  "finger exercise" (3 a 10 linhas) e não pelo "challenge" de site de entrevista.

### 2.4 Ler código alheio (com tarefa, nunca "leia e entenda")

- **Evidência**: Norvig escreve que "falar com outros programadores e ler outros
  programas" importa "mais do que qualquer livro ou curso", e recomenda
  explicitamente "entender um programa escrito por outra pessoa"; o Missing
  Semester, na aula de code quality, manda aprender o assunto estudando as
  configurações de projetos open source de qualidade; o Real Python avisa que o
  problema da IA não é o código gerado, e sim "copiar código sem entender".
- **Ritual do C2 (5 passos)**: (1) prever o que o trecho faz, por escrito; (2) rodar
  e comparar; (3) mudar uma linha e explicar o efeito; (4) renomear variáveis e
  perceber o que se perde; (5) apontar a linha que se entendia menos e transformar
  isso em pergunta. O trecho vem com licença e procedência (stdlib do Python, ou
  projeto OSS real e citado), tamanho de 10 a 40 linhas.
- **No C2**: pelo menos um "código alheio" por bloco, começando pela própria
  biblioteca padrão (o aluno lê `random.choice`, `pathlib.Path.glob`,
  `collections.Counter`) antes de ler repositório de terceiros.

### 2.5 Ler traceback desde o dia 1 (o erro é o professor)

- **Evidência**: o CS50P coloca "Bugs" na semana 0 e dedica a semana 3 a exceções;
  o tutorial oficial separa, com nome e exemplo, erro de sintaxe (`SyntaxError`,
  aponta o local detectado) de exceção, e é a primeira coisa que o aluno vê quando
  digita; o Real Python trata o traceback como habilidade central ("entender o que
  o traceback informa é vital para se tornar um programador Python melhor") e ensina
  a ler **de baixo para cima**: a última linha traz o tipo e a mensagem, as
  anteriores apontam o caminho das chamadas; o episódio 4 do podcast do Real Python
  é inteiro sobre aprender através de erros; o checklist de sessão do post de
  aprendizado inclui "Debug: use o REPL e um depurador para inspecionar valores e
  rastrear erros".
- **Ritual do C2 (as 3 perguntas, antes de qualquer edição)**: (1) **o que**
  aconteceu: qual é o nome da exceção e a mensagem da última linha; (2) **onde**:
  arquivo e linha, e quem chamou quem (a ordem de baixo para cima); (3) **com que
  valor**: qual dado entrou errado naquela linha. Só então se edita.
- **No C2**: todo bloco traz um "erro de propósito" para ler antes de rodar, e o
  quiz usa questões `editing` (uma linha errada) desde o começo do campo.

### 2.6 Depurar cedo, com método (print sim, print burro não)

- **Evidência**: a regra de ouro do Missing Semester ("código não faz o que você
  espera, faz o que você manda") e a citação de Kernighan ("a ferramenta de
  depuração mais eficaz ainda é o pensamento cuidadoso somado a prints bem
  colocados") organizam a aula: primeiro print com marcador e bissecção (isolar
  onde está o problema), depois logging (que fica no código), depois o depurador
  (quando você não sabe o que imprimir) e, no fim da aula, ferramentas pesadas (rr,
  strace) que ficam para outro campo; no 6.100L, a aula 12 chama "Testing,
  Debugging" e a 13, "Exceptions, Assertions"; no CS50P, depuração aparece junto da
  semana 5 (assert, pytest) e a descrição do curso fala em "aprender a testar e
  depurar"; o Real Python põe o depurador no checklist de sessão.
- **Ordem do C2 (decisão)**: o traceback entra no bloco 1 (é leitura, não
  ferramenta); o **método** de depuração (reproduzir, isolar por bissecção, print
  com marcador, hipótese, consertar, blindar) tem bloco próprio logo depois de
  erros; o depurador (`pdb`/IDE) entra nesse bloco, uma vez, ensinado com um caso
  real, e volta a ser citado nos blocos seguintes.
- **No C2**: o caderno de código (seção 3) registra todo bug: o que eu quis, o que
  aconteceu, o que descobri, o teste que ficou.

### 2.7 Testar cedo: assert primeiro, pytest depois, TDD moderado

- **Evidência**: o CS50P ensina `assert`, `AssertionError` e `pytest` na semana 5
  (depois de funções, condicionais, laços, exceções e bibliotecas), e o pset 5
  manda "reimplementar programas antigos de modo que você também possa escrever
  testes para o seu código"; o 6.100L mistura teste com depuração na aula 12 e
  exceções/asserts na 13; o Think Python 3e incluiu `doctest` e `unittest` e
  exercícios de teste, com o autor dizendo que a omissão da 2a edição foi um
  arrependimento, e que testes automatizados ficaram **mais** importantes com IA; o
  Missing Semester define o vocabulário (teste de unidade, de integração, funcional,
  de regressão, baseado em propriedade) e cita TDD; o ArjanCodes põe "escrever
  testes" como degrau seguinte dos fundamentos e diz que "ir até o fim" é escrever o
  teste **antes** do código (TDD); o Real Python ensina `assert` puro antes de
  `unittest`/`pytest` e tem tutorial de TDD com pytest.
- **Decisão do C2 (TDD moderado)**: (1) `assert` entra como ferramenta de
  conferência no bloco de erros, sem framework ("provar em uma linha"); (2) `pytest`
  entra em bloco próprio, ensinado com o ciclo falha → correção → passa; (3) a
  variante obrigatória é o **teste de regressão primeiro**: toda correção de bug
  nasce de um teste que falhava; (4) TDD pleno (teste antes de tudo) fica como
  opção citada (ArjanCodes, Real Python, semana 5 do CS50P), não como regra do
  campo, porque as três trilhas de referência introduzem teste depois dos
  fundamentos.

### 2.8 A ordem relativa (o que as três trilhas concordam)

| Curso | Onde entram funções | coleções | exceções | testes | OO |
|---|---|---|---|---|---|
| CS50P | semana 0 | semana 2 (list/dict) | semana 3 | semana 5 | semana 8 |
| 6.100L | aula 7 | aulas 9 a 11 (tuplas, listas, mutabilidade, aliasing) e 14 (dict) | aula 13 | aula 12 (com debugging) | aulas 17 a 20 |
| Think Python 3e | cap. 3 | caps. 9 a 11 | cap. 13 (arquivos, com erro de execução) | 3a edição (doctest/unittest, com exercícios) | caps. 14 a 17 |

Três leituras desta tabela, que valem como decisão para o C2:

1. **OO é coisa do fim** nos três cursos. O recon pergunta se OO deveria vir cedo
   "para herdar de tudo"; a evidência diz o contrário: classe é abstração para
   organizar programa grande, e entra quando já existe programa (e função, e
   coleção, e erro) para organizar. O C2 mantém OO no terço final e enxuto; os
   dependentes (`arquitetura-software`, `paradigmas`) vêm bem depois no atlas.
2. **Testes e depuração vêm no meio, não no fim**, e sempre juntos: no CS50P a
   semana 5 é teste; no 6.100L a aula 12 é "Testing, Debugging". Ou seja: o C2 pode
   e deve ter o par depuração+teste antes de OO.
3. **Funções antes de coleções** é consenso (CS50P põe já na semana 0; 6.100L na
   aula 7; Think Python no cap. 3). O C2 deve separar "função como nome de
   instrução" (cedo) de "função como cidadã de primeira classe" (opcional, fica de
   fora).

## 3. Como se ESTUDA: a rotina do C2 (herdada do C0 e do C1, mudando o objeto)

O C0 já ensina o ritual de 25 minutos, recuperação ativa e revisão D+1/D+3/D+7; o C1
transforma isso em caderno de provas. O C2 muda de novo o objeto: agora se revisa
**código que se escreveu**, não texto lido.

| # | Item da rotina | Como funciona no C2 | Origem citada |
|---|---|---|---|
| 1 | Sessão de 25 min com código rodando no fim | Ciclo: prever a saída, digitar, rodar, comparar, mudar uma linha, anotar. A sessão não termina com "li", termina com "rodou" | RP (checklist Code/Debug/Focus/Test/Log) |
| 2 | Caderno de código e de erros | Um arquivo `caderno.md` no repositório do C0: por bug, 4 linhas (o que eu quis, o que aconteceu, o que descobri, o teste que ficou); por bloco, o que reinstalei ou não entendi | Tao (escrever é testar o entendimento, citado na pesquisa do C1) + RP ("Log") |
| 3 | Recuperação ativa sobre código | Copiar o programa do bloco de memória, sem olhar, e comparar; reescrever o exercício de ontem antes de ver o gabarito | C0 (recuperação ativa), Think Python ("praticar"), Norvig (prática deliberada) |
| 4 | Revisão espaçada de produção | D+1: refazer um exercício do bloco; D+3: refazer um mais antigo; D+7: rodar o "programa que dura" do campo inteiro. Revisar relendo é proibido; revisar é rodar | C0 (D+1/D+3/D+7), Nielsen (no C1); RP ("verificar rodando") |
| 5 | Higiene de IA | Pedir explicação e alternativas, nunca resposta pronta; verificar rodando e lendo a doc oficial; todo código que entra no caderno precisa ser explicável em voz alta | RP ("manter o volante"), CS50 (honestidade acadêmica como norma de curso) |
| 6 | Erro como material | Todo traceback vira uma linha no caderno com as 3 perguntas (o que, onde, com que valor); a lista de erros recorrentes do aluno é a matéria-prima da revisão | RP (podcast e tutorial), Python tutorial (cap. 8) |

Frase para o aluno, no primeiro bloco do campo: "programar é ler o que você mesmo
mandou o computador fazer".

## 4. A bancada do C2 (o que cada bloco entrega)

### 4.1 O contrato de prática de todo bloco

1. **Roteiro de código anotado** (`code`): 1 programa por bloco (10 a 25 linhas),
   numerado por linha quando o bloco explicar execução, com comentários de
   intenção. O mesmo programa evolui ao longo do bloco (não nasce um programa novo
   por etapa): é o "arquivo da lição".
2. **Sua vez** (exercício digitado, formato CS50P adaptado):
   - enunciado de uma frase + nome do arquivo sugerido ("em um arquivo chamado
     `x.py`, escreva um programa que...");
   - **como testar**: 3 casos com entrada e saída esperada, que funcionam como
     gabarito de comportamento antes de qualquer código (esse é o "How to Test" do
     CS50P);
   - **dicas**: 1 a 2 linhas apontando para a doc oficial (função, método, módulo),
     sem entregar o código;
   - **gabarito comentado**: bloco `code` no fim do degrau, com o porquê de cada
     linha e um "erro comum" comentado (o aluno tenta antes de descer; a escolha
     entre revelar antes ou depois fica como decisão do brief).
3. **Playground** (`interactive`): quando o assunto é semântica que não se vê no
   terminal (nomes e objetos, pilha de chamadas, traceback). Dois novos propostos
   na seção 4.3.
4. **Quiz** no fim, com os tipos que combinam com o campo: `editing` (uma linha
   errada para consertar), `ordering` (ordem de execução/saída), `match` (método
   ↔ efeito, tipo ↔ operação), `multiple` para conceito com código no enunciado.
5. **Auto-checagem 🪞** virada para predição: "sem rodar, o que este programa
   imprime?" e "onde este programa quebra?".

Regra de honestidade de prática: o site não executa código. O exercício é digitado
na máquina do aluno (editor e terminal do C0). O site entrega o enunciado, os casos
de teste, o gabarito e o playground onde couber.

### 4.2 Os seis itens da bancada (o que cada bloco ensina, com a origem citada)

| # | Item | Como o C2 ensina | Origem citada | Onde entra |
|---|---|---|---|---|
| 1 | **Ler o erro antes de tudo** | As 3 perguntas (o que, onde, com que valor) aplicadas a um traceback de verdade; a leitura de baixo para cima; o erro de propósito em todo bloco | RP (traceback), Python tutorial (cap. 8), CS50P (semana 0 "Bugs") | Bloco 1 e todos; quiz `editing` |
| 2 | **REPL como laboratório de hipótese** | Três usos com roteiro (conferir valor/tipo, testar expressão, reproduzir erro em 1 linha); proibido "programar no REPL" | CS50P (semana 0 "Interactive Mode"), tutorial (cap. 2), RP REPL | Bloco 1, tipos, coleções, erros |
| 3 | **Ciclo prever, rodar, conferir** | Antes de rodar, o aluno escreve a saída esperada (no papel ou no caderno); depois roda e registra a diferença; o programa do roteiro tem uma saída que surpreende de propósito | 6.100L (finger exercises), Missing Semester (regra de ouro), Think Python (seção de depuração desde o cap. 1) | Todos; quiz `ordering` |
| 4 | **Depurar com método** | Reproduzir, isolar por bissecção, print com marcador, hipótese, consertar, blindar com teste; depois logging (print que fica), depois depurador (quando não se sabe o que imprimir) | Missing Semester (aula de debugging: golden rule, Kernighan, print → log → depurador), 6.100L (aula 12), CS50P (semana 5) | Bloco de depuração, citado em todos |
| 5 | **Testar como prova** | `assert` de uma linha (conferir), depois `pytest` (arquivo de teste, ciclo falha → passa), depois regressão primeiro; TDD pleno citado, não obrigatório | CS50P (semana 5 e pset 5), Think Python 3e (doctest/unittest), Missing (vocabulário), RP (testes), ArjanCodes (TDD como degrau) | Bloco de testes; correção de bug em todos |
| 6 | **Ler código alheio com tarefa** | Os 5 passos (prever, rodar, mudar uma linha, renomear, marcar a dúvida) sobre 10 a 40 linhas da stdlib e de um projeto OSS citado | Norvig ("read other programs"), Missing (estudar OSS de qualidade), RP (copiar sem entender) | Um por bloco; bloco de arquivos/módulos usa `pathlib`, `json`, `collections` |

Observação de fronteira: os itens 1 a 4 não repetem o C1, mudam de objeto (erro de
execução, não erro de conta); o item 5 herda o "pset com gabarito" do C1, mas o
gabarito passa a ser um teste que roda; o item 6 é novo no atlas e só existe porque
agora existe código.

### 4.3 Os dois playgrounds novos (comportamento, sem projeto detalhado)

Regras do registry mantidas: monocromático, teclado navegável, sem som,
`prefers-reduced-motion` desliga animação, roteiro em dados (como o `StackHeap`,
que guarda os passos em um array fixo), 1 playground = 1 commit.

**1. `python-nomes-objetos` (nome de trabalho): nomes, objetos e referências.**
- Roteiro fixo de 4 a 5 cenas, sem executar Python: `a = [1, 2]`; `b = a`
  (aliasing); `b.append(3)` e a pergunta "quem mudou?"; função que **muta** o
  argumento versus função que **rebinda** o nome; `x = 10; f(x)` e o valor de `x`
  depois; e o clássico "argumento default mutável".
- Comportamento: linha atual destacada no código; painel de frames (global e
  função) com etiquetas (nomes) ligadas a caixas de objeto (valor e identidade);
  botões passo, voltar, reiniciar; ao fim de cada cena, uma legenda de uma linha
  separando "o que mudou no nome" de "o que mudou no objeto".
- Por que este: é o erro que mais custa ao iniciante em Python e o site não tem
  nada de Python; os playgrounds existentes de memória (`StackHeap`, `MemoryLeak`)
  são de C e não servem. Citação externa para o aluno: Python Tutor (visualizador
  de execução), referência viva e verificada.

**2. `python-traceback` (nome de trabalho): execução passo a passo com traceback.**
- Roteiro fixo: um programa de 15 linhas com erro em 2 ou 3 funções (o caso
  clássico: `input()` devolve texto, a conta espera número, e a conversão falha
  dentro de uma função que outra chamou).
- Comportamento: à esquerda o código; à direita a pilha de chamadas que cresce e
  encolhe, com as variáveis de cada frame; ao chegar na exceção, a pilha congela e
  o texto do traceback é montado na ordem real (`Traceback (most recent call
  last)`); um botão "ler de baixo para cima" acende as linhas na ordem de leitura
  (última linha = tipo e mensagem; depois o ponto exato; depois quem chamou quem);
  passo a passo mostra "esta linha foi executada pela função X, chamada pela linha
  Y".
- Por que este: o traceback é a primeira habilidade do campo e não existe nenhum
  material do site sobre ele; o playground ensina o formato e o hábito de leitura,
  e alimenta o bloco de erros e o de depuração.
- O que **não** se constrói (decisão): REPL Python no navegador, editor com
  execução, depurador real, gráfico de memória animado por GC. Tudo isso é ou
  grande demais ou mentiroso (simularia execução que o site não tem).

## 5. As capacidades ao final do Campo 2 (proposta de seis)

No espírito das listas do C0 e do C1: cada item é uma capacidade verificável, com
uma prova observável.

| # | Ao fim do Campo 2, o aluno consegue... | Critério de saída (a prova) | Blocos que cobram | Onde isso continua |
|---|---|---|---|---|
| 1 | **Escrever, rodar e entregar um programa pequeno de ponta a ponta** | Dado um enunciado de 3 linhas, entregar um arquivo `.py` que lê entrada, decide, repete e escreve saída, passando nos casos de teste dados, rodando com `python arquivo.py` no terminal | Bloco 1 e todos os de fluxo | Campo de algoritmos (Campo 4), automação depois |
| 2 | **Ler um traceback e transformar o erro em diagnóstico** | Diante de 3 tracebacks diferentes, dizer o tipo do erro, o arquivo e a linha, o valor que causou e a correção mínima; dizer qual teste faria em seguida | Bloco de erros e bloco de depuração | Todo o resto do atlas; Campo 7 Sistemas |
| 3 | **Escolher a estrutura de dados e justificar o custo** | Para 4 problemas curtos, escolher lista, dict, set ou tupla e justificar em uma frase com o custo herdado do C1; converter entre elas sem perder dados | Bloco de coleções | Campo 4 Algoritmos, Campo 9 Bancos |
| 4 | **Depurar com método** | Consertar um programa de ~30 linhas com bug plantado, escrevendo a causa em uma frase e o teste que impede a volta; usar print com marcador, bissecção e o depurador pelo menos uma vez | Bloco de depuração | Campo 6 Arquitetura, todo campo com código |
| 5 | **Provar comportamento com teste** | Escrever um `assert` que falha e depois um teste com `pytest` que falha antes da correção e passa depois; nomear o que é teste de regressão | Bloco de testes | Campos de engenharia (testes, CI/CD) |
| 6 | **Definir uma abstração pequena com nome e contrato e ler código alheio no nível do campo** | Refatorar um script em 2 ou 3 funções nomeadas com docstring, e uma classe pequena com estado e 2 métodos; ler 20 linhas de código alheio e dizer o que faz, o que muda em uma linha e onde está a dúvida | Bloco de funções, bloco de OO, item "código alheio" de cada bloco | Campo 6 Arquitetura, Campo 10 Linguagens |

Justificativa da escolha: as seis cobrem o que o resto do atlas consome de
programação (rodar, diagnosticar, representar, depurar, provar, abstrair), cada uma
tem prova observável, e as três primeiras são a porta de tudo o que vem depois (as
arestas externas do recon dependem justamente de `python-basico`,
`estruturas-essenciais`, `debug-erros` e `testes-design`).

## 6. O que NÃO entra

| Fora | Por quê | Onde isso mora |
|---|---|---|
| **Frameworks web** (Flask, Django, FastAPI) | São o destino do roadmap.sh/python, não o primeiro curso; nenhuma das trilhas de referência os toca antes de OO, módulos e testes | Campo 3 Aplicadas (frontend/back/API) e o bloco de APIs adiante |
| **Data science** (pandas, numpy, matplotlib, análise em notebook) | Exige prática de dados e estatística que o aluno ainda não tem; o Py4E só chega lá no fim do livro e como "informática" | Campo 15 IA e os blocos de dados (incluindo `engenharia-dados`) |
| **Async profundo** (`asyncio`, concorrência) | Não é preciso para escrever programa pequeno; o próprio Missing Semester trata ferramentas de sistema em outro nível | Campo 13 Distribuídos e Campo 7 Sistemas |
| **Dicas de IDE** (atalhos, extensões, temas, escolha entre VS Code e PyCharm) | Nenhuma trilha ensina isso como conteúdo; é decisão de gosto que se resolve em uma tarde | C0 (`instalacao-ambiente`) já entregou o editor; o C2 no máximo cita `cs50.dev`/Colab como atalho de quem não quer instalar |

Também de fora (com destino), para o brief não precisar decidir de novo:

- **Decorators, generators, metaclasses, type hints avançados**: são o "Python
  Extras" (cap. 18 do Think Python), não o básico; ficam para depois do campo.
- **Empacotamento e publicação** (PyPI, Flit, Poetry/uv, lockfiles): o campo ensina
  o mínimo (`venv`, `pip`, arquivo de dependências, import); publicar pacote é
  campo de engenharia.
- **SOLID e padrões de projeto**: Campo 6 Arquitetura e Campo 10 Linguagens; no C2 entra só o
  mínimo de coesão (função com um trabalho, nome que diz o que faz).
- **Regex avançada** (lookaround, backreference) e parsing profissional: ficam em
  "ferramentas de texto" como uso, e em campos de linguagens/compiladores como
  teoria.
- **Mocking, fixtures, property-based testing**: o bloco de testes ensina assert,
  pytest e regressão; o resto é do campo de testes/engenharia.

## 7. Implicações para o redesenho (respostas às perguntas do recon)

1. **Quantos blocos e fronteiras**: a evidência sustenta a espinha abaixo (10
   blocos, cada um um pré-requisito do seguinte). Fundamentos de fluxo e coleções
   ficam em blocos separados (como no CS50P e no 6.100L, que separam "list/dict"
   de "controle de fluxo"; coleções precisam de laço e `for` antes), e erros,
   memória, depuração e testes ganham blocos próprios em vez de virar apêndice de
   outro. Ordem proposta:
   1. Primeiro programa (REPL, `print`/`input`, variáveis, tipos, f-string, o
      primeiro traceback).
   2. Decisão e repetição (`if`, `while`, `for`, `range`, o erro de propósito).
   3. Funções (nome, parâmetro, retorno, escopo, docstring; sem decorators).
   4. Coleções e mutabilidade (list, dict, set, tuple; aliasing entra aqui).
   5. Erros e exceções (`try`/`except`, `raise`, as 3 perguntas; `assert` de
      conferência).
   6. Nomes, objetos e memória (referências, refcount, GC leve; o playground 1).
   7. Módulos e ambiente (import, `__main__`, venv, pip, arquivo de dependências).
   8. Arquivos e biblioteca padrão (`pathlib`, `json`, `random`, `collections`,
      `sys.argv`; o CLI pequeno do campo).
   9. Depuração e testes (método de depuração; pytest; regressão; o playground 2).
   10. OO mínimo (classe, `__init__`, método, composição simples) e o fecho do campo.
   Observação: depuração+teste ficam antes de OO (decisão da seção 2.8) e o par
   erros/depuração separa "ler o erro" de "método de depuração".
2. **Onde ficam venv/pip/pyproject**: cedo o suficiente para o primeiro projeto,
   tarde o suficiente para não bloquear a primeira linha; como bloco próprio
   (posição 7 da espinha, depois de memória e antes de arquivos), com conteúdo mínimo (venv, pip install, arquivo de
   dependências, import de stdlib versus terceiro). Evidência: o tutorial oficial
   trata venv e pip como capítulo normal (12); o CS50P e o 6.100L fogem do
   problema dando ambiente pronto, o que não é a nossa realidade.
3. **Regex**: vira "ferramentas de texto e arquivos" (regex + `pathlib` + `json`),
   porque o Think Python funde strings e regex, o Py4E trata regex como capítulo de
   manipulação de texto, e o CS50P só chega a regex na semana 7 (depois de
   arquivos). O bloco atual `regex-ferramentas` muda de fronteira, não de lugar.
4. **Lib padrão**: entrar por uso, nunca por catálogo: `pathlib`, `json`, `random`,
   `collections`, `datetime`, `sys.argv`, com um exemplo cada, dentro dos blocos
   onde o exemplo aparece; `requests`/HTTP fica para o bloco de APIs (Campo 3
   Aplicadas), e `os` de sistema para o Campo 7.
5. **Memória**: fica em Python (nomes, objetos, mutabilidade, refcount e GC como
   ideia), em bloco próprio depois de coleções, com o playground 1; stack/heap de
   C vão para os Campos 5 e 6 e para o Campo 7, como o recon já suspeitava.
6. **Prática**: é a seção 4 inteira. O que muda no site: exercício digitado com
   casos de teste e gabarito comentado por bloco, dois playgrounds novos, quiz com
   `editing` e `ordering` desde o começo, auto-checagem como predição.
7. **O que não entra**: seção 6.
8. **Correção de rota no recon**: `testes-design` junta teste e SOLID hoje; a
   evidência manda separar (teste é do C2; SOLID vai para arquitetura) e manter o
   par depuração+teste junto, antes de OO.

## 8. URLs verificadas (HTTP 200 em 2026-09-26)

Verificação com curl, User-Agent de navegador e seguimento de redirect.
Nas linhas do 6.100L abreviadas com `.../pages/`, a URL completa é a do curso
indicada na linha imediatamente acima.

| URL | Status | Uso nesta nota |
|---|---|---|
| https://cs50.harvard.edu/python/ | 200 | CS50P: 10 semanas, fluxo aula → shorts → pset, descrição do curso |
| https://cs50.harvard.edu/python/syllabus/ | 200 | Ementa e "Notes to Self" (tópicos por semana) |
| https://cs50.harvard.edu/python/psets/ | 200 | Lista dos psets 0 a 8 |
| https://cs50.harvard.edu/python/psets/0/ | 200 | Pset 0: cinco programas pequenos |
| https://cs50.harvard.edu/python/psets/0/indoor/ | 200 | Formato do enunciado, dicas, "How to Test", check50 |
| https://cs50.harvard.edu/python/psets/1/ | 200 | Pset 1: cinco programas de decisão/estruturas simples |
| https://cs50.harvard.edu/python/psets/2/camel/ | 200 | Formato do enunciado com iteração sobre `str` |
| https://cs50.harvard.edu/python/psets/5/ | 200 | Pset 5: reimplementar programas antigos para testá-los |
| https://cs50.harvard.edu/python/weeks/0/ | 200 | Semana 0: Interactive Mode, Bugs, Scope |
| https://cs50.harvard.edu/python/weeks/3/ | 200 | Semana 3: exceções |
| https://cs50.harvard.edu/python/weeks/4/ | 200 | Semana 4: bibliotecas |
| https://cs50.harvard.edu/python/weeks/5/ | 200 | Semana 5: assert, AssertionError, pytest, packages |
| https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/ | 200 | 6.100L: curso, materiais, tipos de recurso |
| .../pages/calendar/ | 200 | Calendário: finger exercise por aula, psets com halfway hand-in, microquiz |
| .../pages/syllabus/ | 200 | Sem pré-requisitos, objetivo de "tempo para praticar", pesos da nota, livro Guttag |
| .../pages/finger-exercises/ | 200 | Os finger exercises ("escreva um pedaço de código que...") com solução |
| .../pages/problem-sets/ | 200 | Seis psets, cada um com arquivo de código |
| .../pages/lecture-notes/ | 200 | Aulas 10 a 13 (mutabilidade, aliasing, testing/debugging, exceptions/assertions) |
| https://missing.csail.mit.edu/ | 200 | Ementa 2026 do Missing Semester |
| https://missing.csail.mit.edu/2026/debugging-profiling/ | 200 | Aula de debugging: regra de ouro, Kernighan, print → log → depurador |
| https://missing.csail.mit.edu/2026/code-quality/ | 200 | Formatador, linter, testes (inclui TDD e regressão), estudar OSS |
| https://missing.csail.mit.edu/2026/development-environment/ | 200 | Aula de ambiente de desenvolvimento (contexto) |
| https://missing.csail.mit.edu/2020/debugging-profiling/ | 200 | Versão clássica da aula de debugging (texto) |
| https://docs.python.org/3/tutorial/ | 200 | Tutorial oficial: aviso de público, estrutura de capítulos |
| https://docs.python.org/3/tutorial/introduction.html | 200 | "Usando Python como calculadora" |
| https://docs.python.org/3/tutorial/interactive.html | 200 | Modo interativo: tab, histórico, `.python_history` |
| https://docs.python.org/3/tutorial/errors.html | 200 | Erros e exceções: sintaxe versus exceção |
| https://docs.python.org/3/tutorial/venv.html | 200 | venv e pip (cap. 12) |
| https://docs.python.org/3/tutorial/stdlib.html | 200 | Tour da biblioteca padrão |
| https://docs.python.org/3/tutorial/whatnow.html | 200 | "E agora?" (destino depois do campo) |
| https://docs.python.org/3/library/pdb.html | 200 | Depurador padrão |
| https://docs.python.org/3/library/unittest.html | 200 | unittest (citado pelo Think Python 3e) |
| https://allendowney.github.io/ThinkPython/ | 200 | Think Python 3e: estrutura, notebooks, recursos para professores |
| https://allendowney.github.io/ThinkPython/chap00.html | 200 | Prefácio: "praticar", exercícios por capítulo, doctest/unittest na 3a edição |
| https://allendowney.github.io/ThinkPython/chap01.html | 200 | Cap. 1: programar como forma de pensar, seção de depuração |
| https://greenteapress.com/wp/think-python-2e/ | 200 | 2a edição: descrição, progressão, soluções de exercícios |
| https://greenteapress.com/wp/think-python-3rd-edition/ | 200 | 3a edição: notebooks, testes, exercícios melhores |
| https://github.com/AllenDowney/ThinkPythonSolutions/tree/v3/soln | 200 | Soluções dos exercícios (gabarito) |
| https://www.py4e.com/ | 200 | Py4E: portal do curso |
| https://www.py4e.com/book | 200 | Livro livre (HTML/PDF/EPUB), traduções (inclui PT), autograders |
| https://www.py4e.com/lessons | 200 | 17 lições na ordem, "even if you have no programming background" |
| https://www.py4e.com/html3/01-intro | 200 | Cap. 1: por que programar, hardware como contexto |
| https://roadmap.sh/python | 200 | Mapa do desenvolvedor Python (rota citada) |
| https://realpython.com/how-long-does-it-take-to-learn-python/ | 200 | Prática deliberada, ciclos curtos, checklist de sessão, IA com verificação |
| https://realpython.com/python-repl/ | 200 | O REPL como ambiente de teste, depuração e exploração |
| https://realpython.com/python-traceback/ | 200 | Ler traceback de baixo para cima; última linha = exceção |
| https://realpython.com/python-testing/ | 200 | assert antes de unittest/pytest; TDD |
| https://realpython.com/python-debugging-pdb/ | 200 | Depurador passo a passo (uso no bloco de depuração) |
| https://realpython.com/python-practice-problems/ | 200 | Problemas com descrição e solução comentada |
| https://realpython.com/podcasts/rpp/4 | 200 | Episódio "Learning Python Through Errors" |
| https://realpython.com/quizzes/ | 200 | Quizzes como autoavaliação extra |
| https://arjancodes.com/blog/best-practices-for-improving-python-programming-skills/ | 200 | try/except preciso, simplicidade, testes (unittest/pytest, TDD) |
| https://www.youtube.com/watch?v=8_Pf4y5yqCE | 200 (oEmbed) | ArjanCodes: progressão fundamentos → tipos → design → testes |
| https://norvig.com/21-days.html | 200 | Prática deliberada; "read other programs" |
| https://docs.pytest.org/en/stable/ | 200 | Documentação do pytest |
| https://docs.pytest.org/en/stable/getting-started.html | 200 | Primeiro teste, assert puro, instalação |
| https://pythontutor.com/ | 200 | Visualizador de execução (referência externa para o playground 1) |
| https://pythontutor.com/visualize.html | 200 | Visualizador (frames e objetos) |
| https://pythontutor.com/python-debugger.html | 200 | Depurador visual (referência externa) |
| https://inventwithpython.com/bigbookpython/ | 200 | 80+ programas pequenos, arquivo único, até 256 linhas |
| https://inventwithpython.com/pythongently/ | 200 | 42 exercícios com explicação gentil e template |
| https://inventwithpython.com/invent4thed/ | 200 | Jogos pequenos como prática (rota extra) |
| https://automatetheboringstuff.com/ | 200 | Livro livre (rota extra de prática) |
| https://carpentries.github.io/instructor-training/ | 200 | Treinamento de instrutor; live coding (citado pelo Think Python) |
| https://www.freecodecamp.org/learn/scientific-computing-with-python/ | 200 | Curso com projetos e testes (rota extra em EN) |
| https://www.python.org/dev/peps/pep-0008/ | 200 | PEP 8 (citado pelo ArjanCodes) |
| https://adventofcode.com/ | 200 | Laboratório de problemas (sem gabarito comentado) |
| https://www.hackerrank.com/domains/python | 200 | Laboratório de problemas (sem gabarito comentado) |

## 9. Ressalvas de verificação (o que NÃO entrou como link)

- **exercism.org**: recusa a verificação automatizada desta rede (HTTP 403, mesmo
  padrão anti-bot dos precedentes já registrados no `AGENTS.md`). A trilha de
  Python do Exercism é viva no navegador, mas por regra fica citada **sem link**.
- **Páginas de ano do CS50P** (`/python/2025/psets/0/` e similares) respondem 404:
  o site é versionless e a URL canônica é `python/psets/N/` e `python/weeks/N/`,
  que respondem 200 e são as usadas.
- **`allendowney.github.io/ThinkPython/preface.html`** responde 404: o prefácio
  vive em `chap00.html` (usado acima).
- **`realpython.com/learning-paths/python3-fundamentals/`** responde 404; os links
  do Real Python usados são os de tutorial e o de "quanto tempo leva", todos 200.
- **Deep links de recurso do OCW** (`.../resources/mit6_100lf22_lec1/`) falharam
  nesta rede (código 000); as páginas de tipo de material (`lecture-notes`,
  `finger-exercises`, `problem-sets`) respondem 200 e bastam como citação.
- **Vídeo do ArjanCodes**: verificado via oEmbed (título "Learning Python Feels
  Easy. Until It Isn't." e autor conferem). O conteúdo citado é o argumento do
  vídeo; não há transcrição oficial publicada na página.
- **Vídeos e PDFs não lidos**: nada nesta nota depende de assistir aula ou de ler
  PDF de pset do 6.100L; as afirmações vêm do material escrito. Se o brief quiser
  citar um finger exercise específico, conferir o PDF correspondente na página
  `finger-exercises`.
- **Khan Academy** (usado no C1) não foi usado aqui; nenhuma fonte desta nota é
  SPA sem deep link confiável.

## 10. Fontes obrigatórias: onde cada uma foi usada

| Fonte pedida | Onde aparece |
|---|---|
| Syllabus do CS50P | Seções 1, 2.1 a 2.5, 2.7, 5 e 8 |
| Calendário do MIT 6.100L | Seções 1, 2.1, 2.3, 2.6 a 2.8 e 5 |
| The Missing Semester | Seções 2.4, 2.6, 2.7 e 4.2 |
| Tutorial do Python | Seções 1, 2.2, 2.5, 2.7 e 7 |
| Think Python (Downey) | Seções 1, 2.1, 2.7, 2.8, 6 e 7 |
| Python for Everybody | Seções 1, 2.1, 2.3, 6 e 7 |
| roadmap.sh/python | Seções 1 e 6 |
| Real Python + ArjanCodes (aprendizado) | Seções 0, 1, 2.5, 2.7, 3 e 4.2 |
