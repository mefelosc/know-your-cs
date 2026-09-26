# C2: pesquisa de ordem e desenho do Campo 2 (Programação em Python)

> Nota irmã de `c0-pesquisa-bottomup.md`, `c0-pesquisa-livros.md`,
> `c0-pesquisa-trilhas.md` e `c1-pesquisa-ordem.md`. Pesquisa e verificação feitas em
> 26/09/2026. Toda URL citada foi aberta nesta sessão (códigos HTTP na seção 10). Escopo:
> **ordem e desenho do campo**, nunca conteúdo de verbete. Premissa do dono: cada bloco é
> um **pré-requisito bem explicado** do resto; aqui é onde o **código real começa** (C0 e
> C1 são pré-código). Ponto de partida: `c2-recon.md`.

## 0. Sumário executivo

- O C2 sai de **8 para 14 blocos**. Sete ids sobrevivem (um deles renomeado) e **seis
  nascem**: `controle-de-fluxo`, `strings-e-texto`, `funcoes`, `arquivos-e-io`,
  `iteradores-e-geradores` e `projeto-python`.
- O campo passa a ter **três movimentos**: a língua (blocos 1 a 4), os dados e o que pode
  dar errado (5 a 9), o modelo e as ferramentas (10 a 14).
- Cinco decisões grandes, todas com fonte:
  1. **Controle de fluxo, strings e funções saem de `python-basico`** e viram blocos
     próprios. Hoje `python-basico` é um bloco de três assuntos (a Etapa 2 do verbete diz
     "guardar, repetir e pedir emprestado" e ensina variável, laço **e** função juntos).
  2. **Arquivos e E/S entram como bloco** (`arquivos-e-io`). Hoje o campo inteiro tem
     **zero** ocorrências de `open(`, `pathlib`, `json` e `csv` nos oito verbetes (medido
     nesta sessão em `data/articles.pt.json`), e o C7, o C9 e o C13 cobram ler arquivo.
  3. **Erros vêm depois dos arquivos e antes de OO** (tutorial oficial cap. 8 → 9; Think
     Python cap. 14 → 15; 6.0001 aula 7 → 8; 6.100L aula 13 → 17).
  4. **Testes vêm depois do ambiente e antes de OO.** O gatilho concreto do bloco de
     ambientes é a primeira dependência do PyPI, que é o **pytest** — a mesma ordem do
     CS50P (bibliotecas semana 4, testes semana 5, OO semana 8) e das duas aulas do MIT.
  5. **Regex fica, mas encolhido**: o bloco mantém o padrão e o `re`; o kit de terminal
     (grep/sed/awk) que hoje mora no verbete sai para o C5 (`shell-scripting`), e a teoria
     de linguagens regulares continua no C10 (`linguagens-regulares`).
- O desenho foi validado com o lint do próprio projeto, em cópia local, sem tocar no
  repositório: **296 blocos, 0 violações (P1 a P8)**, C2 segue faixa 2, profundidade máxima
  7, e **nenhum dos 290 blocos de hoje muda de profundidade fora do C2**. Consequência
  direta: **as 21 arestas externas citadas no recon ficam exatamente como estão e nenhum
  remapa é obrigatório** — todos os ids que os outros campos citam sobrevivem.
- Custo de renomeação: **um id** (`regex-ferramentas` → `regex`, sem nenhum consumidor
  externo). Opcional: `debug-erros` → `erros-e-depuracao` (a única aresta dele é interna,
  então o custo é só prosa).
- Números que o commit estrutural precisa recalcular: bloco 8 → 14 no C2 (atlas 290 → 296),
  80 → 140 questões no campo, e os totais fixos em `src/lib/faq.ts` ("290 blocos",
  "2.900 questões", "1.399 recursos").

## 1. Método e régua de verificação

- **Onze fontes lidas de primeira mão**, sempre pelo texto da própria fonte: o sumário
  completo do tutorial oficial do Python (página do tutorial, docs 3.14), o sumário do
  Think Python 2e em HTML, o sumário do CS50P (lista de semanas numerada a partir de 0), as
  páginas de aulas do MIT 6.100L (Fall 2022) e do MIT 6.0001 (Fall 2016) no OCW, a
  currículo OSSU (Core CS, Core programming e CS Tools), as duas edições públicas do
  Missing Semester (2026 e 2020), o sumário do Composing Programs (3ª edição), o sumário do
  Python for Everybody (versão HTML do livro), os nomes de nó do roadmap.sh/python e os
  quatro cursos do Curso em Vídeo (Mundos 1 a 4).
- Ferramentas: `curl` com User-Agent de navegador para todo código HTTP (tabela na seção
  10); extração de texto local para ler sumário sem ruído de HTML.
- **Roadmap.sh é uma SPA**: a página serve o grafo serializado, e os rótulos/nós foram
  extraídos desse payload e cruzados com o inventário do repositório de conteúdo
  (`roadmaps/python/content`, 87 arquivos). A **ordem** ali foi lida pela posição dos nós
  na página, com a ressalva da seção 11: roadmap é grafo, não lista de aula.
- **Prova de lint**: simulação em cópia local de `data/curriculum.pt.json`,
  `data/requires.json` e `src/lib/fields.ts` chamando a mesma função de validação de
  `tools/lint_requires.py`. Primeiro rodei a cópia limpa para conferir o harness ("OK — 290
  blocos"), depois o desenho novo ("OK — 296 blocos e 17 campos seguem a lei (P1–P8)") e
  por fim comparei profundidade bloco a bloco contra o atlas de hoje (seção 8.4).
- Régua do projeto aplicada desde o começo, porque ela decide o desenho: `requires` é
  **tarefa concreta que trava sem o bloco**; `buildsOn` é ponte conceitual; **no máximo 3
  pais**; uma raiz por campo (P8); faixa derivada da profundidade (0 a 2 elos = faixa 1;
  3 a 7 = faixa 2; 8 ou mais = faixa 3); a faixa de um campo não pode cair ao longo da
  jornada (P7); dentro do campo, bloco de faixa 1 não pode aparecer depois de bloco de
  faixa 3 (P6).
- Entrada do campo (o que o C0 e o C1 já entregaram, e portanto **não** se repete aqui):
  bancada com editor, terminal e PATH (`instalacao-ambiente`, `terminal-e-shell`),
  pseudocódigo com entrada, decisão, repetição e condição de parada
  (`pensamento-computacional`), Git básico e repositório próprio (`git-essencial`,
  `primeiro-repositorio`), lógica, conjuntos, indução e **preço de algoritmo**
  (`big-o`, `recorrencias-divide-conquer`, no fim do C1).

## 2. As onze fontes: ordem canônica de cada uma

### 2.1 Tutorial oficial do Python (`docs.python.org/3/tutorial`)

Ordem em uma linha: **interpretador → introdução informal (números, texto, listas) →
controle de fluxo (com as funções dentro) → estruturas de dados → módulos → entrada/saída e
arquivos → erros e exceções → classes → passeio pela biblioteca padrão → ambientes virtuais
e pacotes → o que vem agora**.

Cap. 2, "Using the Python Interpreter", trata do REPL e do script. O cap. 3 é a introdução
informal: números, texto e listas, nessa ordem. O cap. 4, "More Control Flow Tools", traz
`if`, `for`, `range`, `break`/`continue`, `else` de laço, `pass`, `match` **e** "4.8
Defining Functions" e "4.9 More on Defining Functions" (valores padrão, argumento por
palavra-chave, listas de argumento, lambda, docstring e **anotações de função** em 4.9.8) —
ou seja, **o tutorial não tem capítulo de funções**: função é ferramenta de controle de
fluxo. O cap. 5, "Data Structures", é a unidade de coleções (listas, `del`, tuplas,
conjuntos, dicionários, técnicas de laço, compreensões). O cap. 6 é módulos **e pacotes**
(com `sys.path` e "executando módulos como scripts"). O cap. 7 é entrada/saída: f-string,
`format`, arquivos e "7.2.2 Saving structured data with json". O cap. 8 é erros e exceções
(erro de sintaxe, exceção, `try`/`except`, `raise`, encadeamento, exceção própria,
`finally`). O cap. 9 é classes — e abriga "9.1 A Word About Names and Objects", namespaces
e escopos, herança **e**, no fim do capítulo, "9.8 Iterators", "9.9 Generators" e "9.10
Generator Expressions". Os caps. 10 e 11 são o passeio pela biblioteca padrão (`os`,
`glob`, `argparse`, **padrão de texto com `re` em 10.5**, matemática, datas, compressão,
medição de tempo e **controle de qualidade com doctest/unittest em 10.11**). O cap. 12 é
"Virtual Environments and Packages": **é o penúltimo capítulo de conteúdo do tutorial**.

### 2.2 Think Python, 2ª edição (Allen B. Downey)

Ordem em uma linha: **o jeito do programa → variáveis, expressões e comandos → funções →
estudo de caso (turtle) → condicionais **e recursão** → funções frutíferas → iteração →
strings → estudo de caso (palavras) → listas → dicionários → tuplas → estudo de caso
(escolha de estrutura) → arquivos → classes e objetos → classes e funções → classes e
métodos → herança → the goodies → depuração → análise de algoritmos**.

É o livro que abre por **funções** (cap. 3, antes de condicional): "Function calls", "Math
functions", "Composition", "Adding new functions", "Definitions and uses", "Flow of
execution", "Parameters and arguments", "Variables and parameters are local" e **"Stack
diagrams"**. Recursão entra dentro do capítulo de condicionais (5), com "Stack diagrams for
recursive functions" e "Infinite recursion". Strings são o cap. 8, listas o 10 — e é **no
capítulo de listas** que aparecem "Objects and values", "Aliasing" e "List arguments". O
cap. 13 é um estudo de caso de **escolha de estrutura de dados**. Arquivos são o cap. 14
("Reading and writing", "Format operator", "Filenames and paths", **"Catching exceptions"**)
— a captura de exceção do livro mora no capítulo de arquivos. A orientação a objetos ocupa
quatro capítulos (15 a 18), e o livro fecha com "The Goodies" (compreensões, `any`/`all`,
conjuntos, `Counter`, `defaultdict`), "Debugging" (erros de sintaxe, de execução e
semânticos) e "Analysis of Algorithms" (ordem de crescimento, custo das operações básicas
do Python, busca, hashtables). Não há pytest, venv nem regex no livro: é a dívida da fonte,
não do desenho.

### 2.3 CS50P, CS50's Introduction to Programming with Python

Ordem em uma linha: **funções e variáveis (semana 0) → condicionais (1) → laços (2) →
exceções (3) → bibliotecas (4) → testes unitários (5) → arquivos, E/S (6) → expressões
regulares (7) → POO (8) → et cetera (9) → projeto final**.

A lista de semanas da página começa em **0** (`<ol start="0">`): "Functions, Variables",
"Conditionals", "Loops", "Exceptions", "Libraries", "Unit Tests", "File I/O", "Regular
Expressions", "Object-Oriented Programming", "Et Cetera", mais o "Final Project". Duas
coisas importam para a nossa ordem: **exceção muito cedo** (semana 3, antes de
bibliotecas), e **teste unitário depois de bibliotecas e antes de arquivos e de OO**. A
descrição do curso confirma o laço: "learn how to handle exceptions, find and fix bugs, and
write unit tests; use third-party libraries; validate and extract data with regular
expressions; model real-world entities with classes, objects, methods, and properties; and
read and write files". Coleções não têm semana própria no programa (as semanas são as dez
acima, e listas aparecem de facto na semana de laços); o que sobra de estrutura de dados cai
em "Et Cetera", a semana 9.

### 2.4 MIT 6.100L, Introduction to CS and Programming using Python (Fall 2022, Ana Bell)

Ordem em uma linha: **introdução → strings, entrada/saída e ramificação → iteração → laços
sobre strings, tentativa e erro, busca binária → floats e aproximação → bisseção →
decomposição, abstração e funções → funções como objetos → lambda, tuplas e listas →
listas e mutabilidade → aliasing e clonagem → compreensão de lista, funções como objetos,
testes e depuração → exceções e assertions → dicionários → recursão → recursão em
não-numéricos → classes → mais métodos de classe → herança → exemplo OO → medir tempo e
contar operações → big Oh e Theta → classes de complexidade → ordenação → plotagem →
hashing e simulações**.

Três marcas para o nosso desenho: **mutabilidade e aliasing são duas aulas inteiras**
(10 e 11), imediatamente depois de listas; **testes e depuração vêm juntos na aula 12** e
exceções/assertions na 13, muito antes de classes (17 a 20); e o custo do algoritmo abre
logo depois de OO (21 a 23), antes de ordenação.

### 2.5 MIT 6.0001, Introduction to CS and Programming in Python (Fall 2016)

Ordem em uma linha: **o que é computação → ramificação e iteração → manipulação de
strings, tentativa e erro, bisseção → decomposição, abstração e funções → tuplas, listas,
aliasing, mutabilidade e clonagem → recursão e dicionários → testes, depuração, exceções e
assertions → POO → classes e herança → eficiência (1 e 2) → busca e ordenação**.

É a fonte mais próxima do nosso caso: **uma aula inteira para "decomposição, abstração e
funções"** (4), **uma aula para aliasing e mutabilidade colados em listas/tuplas** (5), e
**testes, depuração, exceções e assertions na mesma aula** (7), depois de dicionários e
recursão e antes de OO (8–9). Eficiência é o fecho (10 a 12), o que dialoga com o `big-o`
que o C1 entrega.

### 2.6 OSSU (Open Source Society University)

Ordem em uma linha: **Intro CS com Python (6.0001, pré-requisito: álgebra do ensino médio)
→ Core programming (Systematic Program Design → Class-based Program Design → Programming
Languages → Object-Oriented Design → Software Architecture) → Core math → CS Tools (The
Missing Semester) → Core systems → ...**.

Os **tópicos cobertos** declarados no Core programming são a lista do que o campo de
programação deve entregar: "functional programming, design for testing, program
requirements, common design patterns, **unit testing**, object-oriented design, static
typing, dynamic typing, ML-family languages, Lisp-family languages, Ruby". O CS Tools é
explicitamente o Missing Semester (terminal, shell scripting, vim, versionamento), ou seja:
**ferramentas como trilho paralelo**, não como capítulo do curso de programação. A
própria página recomenda "trabalhar os cursos em ordem de cima para baixo" e, quando
quiser variar, "matemática em paralelo com os cursos introdutórios" — o que é a política de
trilhas do nosso atlas.

### 2.7 The Missing Semester of Your CS Education (MIT)

2026, em uma linha: **visão geral e shell → ambiente de linha de comando → ambiente de
desenvolvimento e ferramentas → depuração e perfilamento → controle de versão e Git →
empacotamento e entrega de código → codificação com agentes → além do código → qualidade de
código**. 2020, em uma linha: **shell → ferramentas de shell e scripting → editores →
data wrangling → ambiente de linha de comando → Git → depuração e perfilamento →
metaprogramação (build, **gerência de dependências, testes**, CI) → segurança → pot-pourri**.

Três leituras para o C2: a aula de **depuração é a quarta das nove** em 2026 (sétima em
2020), sempre **antes** das ferramentas de entrega; **"empacotamento e entrega de código"**
é a sexta (2026) e "metaprogramação" a oitava (2020) — empacotamento **depois** do
depurador; e a versão de 2020 junta **dependências, testes e CI numa aula só**, o que
confirma que "teste" e "ambiente" são o mesmo assunto prático: a máquina que roda o que
você escreveu.

### 2.8 Composing Programs (John DeNero, 3ª edição)

Ordem em uma linha: **Cap. 1 Funções (1.1 começando, 1.2 elementos de programação, 1.3
definindo funções novas, 1.4 desenhando funções, 1.5 controle, 1.6 funções de ordem
superior, 1.7 funções recursivas) → Cap. 2 Dados (2.1 introdução, 2.2 sequências, 2.3
dados compostos)**.

É a linhagem SICP: o livro **abre por funções**, coloca **controle dentro do capítulo de
funções** (1.5), recursão também (1.7), e só depois trata dados (sequências, dados
compostos). A página declara que "additional sections will be added this semester" — a
edição está em construção, e é honesto dizer que ela cobre hoje só o primeiro terço do
programa da edição antiga (que seguia para abstração de dados, mutabilidade, POO e
eficiência).

### 2.9 Python for Everybody (Severance)

Ordem em uma linha: **introdução → variáveis → condicionais → funções → iterações →
strings → arquivos → listas → dicionários → tuplas → regex → programas de rede → serviços
web → objetos → bancos → visualização**.

É o curso **orientado a dados**: arquivos entram cedo (cap. 7, e o capítulo já usa
`try`/`except` para abrir arquivo que não existe), listas e dicionários vêm **depois** de
arquivos, regex é o cap. 11 (depois de tuplas) e OO é o cap. 14, com nome modesto ("Python
Objects"). Funções ficam entre condicionais e iterações (cap. 4), antes de strings.

### 2.10 roadmap.sh/python

Ordem em uma linha (nós agrupados): **fundamentos (sintaxe, variáveis e tipos, operadores,
strings, condicionais, laços, funções, comentários) → estruturas de dados (listas, tuplas,
dicionários, conjuntos, hashmaps, heaps/pilhas/filas, árvore binária de busca) → módulos →
gerenciadores de pacotes (pip, PyPI, Poetry, Conda, virtualenv, pyenv, pdm, uv) → erros e
exceções → OO (classes, métodos, herança, encapsulamento, paradigmas) → avançado (lambdas,
compreensões, geradores, decoradores, iteradores, context manager, recursão, escopo) →
testes (pytest, unittest, doctest, tox) → qualidade e tipagem (black, ruff, yapf, mypy,
pyright, pyre, anotações de tipo) → arquivos → regex → pacotes comuns → frameworks →
assincronia e paralelismo**.

Duas leituras: **empacotamento vem cedo** (logo depois de módulos, antes de erros e de OO)
— é o único material que faz isso; e **testes e qualidade vêm tarde**, depois dos tópicos
avançados. A própria descrição da página começa pelos fundamentos ("data types, functions,
and object-oriented programming") e diz para procurar dados e algoritmos depois.

### 2.11 Curso em Vídeo (Gustavo Guanabara): Mundos 1 a 4

Ordem em uma linha: **Mundo 1 (aulas 1 a 11): seja um programador, para que serve o Python,
instalando Python e IDLE, primeiros comandos, instalando PyCharm, tipos primitivos e saída
de dados, operadores aritméticos, utilizando módulos, manipulando texto, condições (parte
1), cores no terminal → Mundo 2 (aulas 11 a 15): dicas e regras, condições aninhadas,
estrutura `for`, estrutura `while`, interrompendo `while` → Mundo 3 (aulas 16 a 23): tuplas,
listas (1 e 2), dicionários, funções (1 e 2), módulos e pacotes, tratamento de erros e
exceções → Mundo 4 (41 aulas): POO, da "crise do software" à agregação**.

É o retrato do curso brasileiro: **funções só no terceiro curso** (aulas 20 e 21), **depois
de listas e dicionários**; **erros na última aula do Mundo 3**; e **POO em curso separado**,
que abre justamente pela "Crise do Software: o motivo do surgimento da POO" e segue por
classes, objetos e atributos, herança, abstração, encapsulamento (com `try`/`except` nos
projetos), polimorfismo (override, overload, duck typing) e agregação. Módulos entram cedo
no Mundo 1 (aula 8, "utilizando módulos"), mas como *uso de biblioteca*, não como ambiente.

## 3. Matriz comparativa: onde cada assunto entra

Posição relativa dentro da fonte; "x" significa que o assunto não aparece.

| Assunto | Tutorial Python | Think Python | CS50P | 6.100L | 6.0001 | OSSU | Missing Sem. | Comp. Programs | PY4E | roadmap.sh | Curso em Vídeo |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Controle de fluxo | cap. 4, com funções dentro | cap. 5 (condicionais) e 7 (iteração) | semanas 1–2 | aulas 2–4 | aula 2 | dentro de Systematic Program Design | x | seção 1.5, dentro de funções | cap. 3 (`if`) e 5 (iteração) | fundamentos | M1 aula 10, M2 aulas 12–15 |
| Funções | cap. 4.8–4.9 (subseção de controle de fluxo) | cap. 3, **abre o livro** | semana 0 | aula 7 | aula 4 | "Systematic Program Design" | x | **base do cap. 1** | cap. 4 | fundamentos | **M3 aulas 20–21 (tardíssimo)** |
| Coleções (list/dict/set) | cap. 5 | listas 10, dicts 11, tuplas 12 | sem semana própria; listas na semana de laços, o resto em "Et Cetera" (9) | aulas 9–11 (listas), 14 (dicts) | aulas 5–6 | dentro de Class-based Program Design | x | cap. 2 (sequências, dados compostos) | listas 8, dicts 9, tuplas 10 | estruturas de dados | M3 aulas 16–19 |
| Arquivos / E-S | cap. 7 (+ json) | cap. 14 | semana 6 | x (só E/S de tela na aula 2) | x | x | data wrangling (2020) | x | cap. 7 | file handling | x (só impressão) |
| Erros e exceções | cap. 8 | cap. 14 (junto de arquivos) | **semana 3 (cedo)** | aula 13 | aula 7 | x | dentro de depuração | x | cap. 7 (com arquivos) | erros e exceções | **M3 aula 23 (última)** |
| Testes | 10.11 (passeio da stdlib, depois de classes) | x | **semana 5** | aula 12 | aula 7 | "unit testing" nos tópicos do Core | 2020: dentro de metaprogramação; 2026: qualidade de código | x | x | depois dos avançados | x |
| OO | cap. 9 | caps. 15 a 18 | semana 8 | aulas 17–20 | aulas 8–9 | "Object-Oriented Design" | x | cap. 2 da 1ª edição | cap. 14 | depois de erros | **Mundo 4 inteiro** |
| Ambientes / pacotes | **cap. 12 (penúltimo)** | x | semana 4 (pip), sem venv | x | x | x | 2026 aula 6; 2020 aula 8 | x | x | cedo, após módulos | M1 aula 8 e M3 aula 22 |
| Regex | 10.5 (stdlib) | x | semana 7 | x | x | x | 2020 data wrangling | x | cap. 11 | depois de arquivos | x |
| Custo / big-O | 10.10 (`timeit`) | cap. 21 (análise de algoritmos) | x | aulas 21–23 | aulas 10–11 | "O-notation" no Core math | x | x | x | x | x |
| Depuração | dentro de 8 e do passeio | cap. 20 (e seções "Debugging" em todo capítulo) | dentro de 3 e 5 | aula 12 | aula 7 | x | **aula 4 (2026) / 7 (2020)** | x | dentro de 7 | x | x |

## 4. Convergências e divergências entre as fontes

### 4.1 O que as fontes dizem em coro

1. **Controle de fluxo antes de funções**, como unidade separada: 6.0001 (aula 2 contra 4),
   6.100L (aulas 2–4 contra 7), PY4E (cap. 3 contra 4), CS50P (semanas 1–2 contra o
   conteúdo de funções do dia 0). Só o tutorial oficial funde os dois (cap. 4).
2. **Coleções depois de funções**: 6.0001 (5 e 6 depois de 4), 6.100L (9 a 14 depois de 7),
   PY4E (8 a 10 depois de 4), Think Python (10 a 12 depois de 3).
3. **Aliasing e mutabilidade ensinados junto das coleções**, não num bloco distante:
   6.0001 (aula 5, "Tuples, Lists, Aliasing, Mutability, and Cloning"), 6.100L (aulas 10 e
   11), Think Python (cap. 10, "Objects and values", "Aliasing", "List arguments"),
   Composing Programs (2.4, dados mutáveis, na edição antiga).
4. **OO depois de funções, coleções e erros**: tutorial (9 depois de 4, 5 e 8), Think
   Python (15–18 depois de 10–14), CS50P (semana 8 depois das semanas 0–7), 6.0001 (8–9
   depois de 4–7), 6.100L (17–20 depois de 7–13), PY4E (cap. 14), Curso em Vídeo (Mundo 4
   depois dos Mundos 1 a 3 e da aula de exceções).
5. **Teste unitário antes de OO**: CS50P (semana 5 contra 8), 6.0001 (aula 7 contra 8),
   6.100L (aula 12 contra 17). É uma convergência forte e contraintuitiva: prova-se o
   comportamento das funções antes de existir classe para modelá-las.
6. **Depuração antes de empacotamento**: Missing Semester (aula 4 contra 6, em 2026; 7
   contra 8, em 2020).
7. **Regex como unidade própria, depois do núcleo da linguagem**: CS50P (semana 7), PY4E
   (cap. 11), roadmap.sh (nó próprio depois de file handling) e o tutorial (10.5, no passeio
   da stdlib). Ninguém ensina regex junto de variáveis e laços.
8. **Strings muito cedo** — em todas as fontes elas entram na primeira metade: tutorial
   (cap. 3), 6.100L (aula 2), 6.0001 (aula 3), PY4E (cap. 6), Think Python (cap. 8), CEV
   (M1 aula 9).
9. **O custo do algoritmo fecha o campo de programação** nos dois cursos do MIT (6.100L
   aulas 21–23; 6.0001 aulas 10–11) e é capítulo de fecho no Think Python (21). É o gancho
   natural com o `big-o` do C1.

### 4.2 Onde as fontes divergem (e o que vale para o atlas)

1. **Strings antes ou depois de funções.** 6.100L (strings na aula 2, funções na 7),
   6.0001 (strings na 3, funções na 4) e o Curso em Vídeo (strings no M1, funções no M3)
   põem strings primeiro; Think Python (cap. 3 contra 8) e PY4E (cap. 4 contra 6) põem
   depois. Para o atlas: **strings depois de controle de fluxo e antes de funções** (4
   fontes contra 2), com a razão prática de que a string é o primeiro dado que o programa
   realmente manipula em laço, e a função vem para organizar essa manipulação.
2. **Arquivos antes ou depois de exceções.** Tutorial (7 → 8), Think Python (cap. 14, os
   dois juntos) e PY4E (cap. 7, `try`/`except` para abrir arquivo) põem arquivos primeiro;
   CS50P é o inverso (exceções na semana 3, arquivos na 6). Para o atlas: **arquivos
   primeiro**, porque o primeiro erro que vale tratar nasce ali (`FileNotFoundError`,
   `ValueError` de conversão) e a exceção deixa de ser teoria.
3. **Funções muito cedo ou muito tarde.** Complementa o item 1: o polo "tarde" é o Curso em
   Vídeo (funções só depois de listas e dicionários) e o polo "cedo" é o CS50P (semana 0,
   funções e variáveis juntas) e o Composing Programs (cap. 1). Para o atlas:
   **funções no bloco 4**, logo depois de strings e antes de coleções — a ordem de 6.0001 e
   do PY4E, com a decomposição como assunto do bloco (é o título da aula 4 do 6.0001).
4. **Ambientes cedo ou tarde.** roadmap.sh é o único que traz gerenciadores de pacotes logo
   depois de módulos; o tutorial oficial só chega lá no cap. 12 e o Missing Semester depois
   do depurador. Para o atlas: **depois dos fundamentos e com gatilho concreto** (a primeira
   dependência instalada é o pytest, no bloco de testes). A parte de *instalar o Python* e
   arrumar PATH já é do C0 (`instalacao-ambiente`), então o campo não abre por ferramenta.
5. **Recursão: com condicionais (Think Python cap. 5) ou com estruturas (6.0001 aula 6).**
   Para o atlas: recursão **não** é assunto do C2 — o C1 a ensina como técnica de prova
   (`inducao-e-recursao`) e o C3 tem o bloco `recursao`. O C2 só precisa entregar o que a
   recursão cobra: **quadro de chamada** (em `funcoes`) e **estrutura mutável com memo**
   (em `estruturas-essenciais`).
6. **Iteradores e geradores dentro de classes (tutorial 9.8–9.10) ou no fim (Think Python
   19).** Para o atlas: bloco próprio **depois de OO**, porque o protocolo é explicado por
   `__iter__`/`__next__` e porque é lá que o `with` e o decorador fazem sentido.
7. **Custo do algoritmo dentro do campo de programação (MIT) ou como bloco próprio (nosso
   caso).** Para o atlas: o C1 entrega `big-o` como bloco de fecho e o C2 o **cobra** em
   `estruturas-essenciais`; repetir a teoria aqui seria duplicar.

## 5. O que o restante do atlas cobra do C2

Levantamento feito em `data/requires.json` (arestas) e na leitura dos verbetes dos
consumidores. São **21 arestas externas**, exatamente as do recon, mais uma interna.

| Id do C2 | Quem cobra hoje | Tipo | O que a cobrança exige do aluno |
|---|---|---|---|
| `python-basico` | `apis-web` (C9), `automatos` (C8), `concorrencia` (C5), `frontend-web` (C14), `ia-ml` (C13), `nlp-classico` (C13) | requires (6) | escrever e rodar um programa: variável, tipo, decisão, laço, função, ler erro |
| `estruturas-essenciais` | `arvores-heaps`, `hash-dinamica`, `ordenacao-grafos`, `two-pointers` (C3), `nlp-classico` (C13) | requires (5) | escolher a estrutura, iterar, indexar, dicionário e conjunto, custo da operação |
| `orientacao-objetos` | `arquitetura-software` (C9), `paradigmas` (C8) | requires (2) | classe, instância, método, estado, herança e composição como contrato |
| `tipos-memoria` | `compiladores` (C8), `gerenciamento-memoria` (C5), `recursao` (C3), `so-processos` (C5) | requires (4) | referência x valor, objeto mutável, pilha de chamada, custo de memória, GC |
| `debug-erros` | `testes-design` (interno) | requires (1) | ler traceback, isolar a falha, tratar exceção |
| `testes-design` | `arquitetura-software` (C9), `cicd-deploy` (C9), `seguranca-software` (C12), `testes-mutuacao` (C9) | requires (4) | escrever teste que falha antes de passar, caso de borda, contrato do módulo |
| `pacotes-ambientes`, `regex-ferramentas` | ninguém | — | (o recon não menciona; a falta de consumidor não é motivo para remover, é liberdade para redesenhar) |

Capacidades de saída do campo (o que o aluno leva do C2 para o resto da jornada), na ordem
em que são construídas:

1. escrever, rodar e ler o erro de um programa Python de ponta a ponta;
2. decompor em funções com contrato claro (nome, parâmetro, retorno, efeito);
3. escolher a estrutura de dados pelo custo e pelo uso, não pelo hábito;
4. ler e escrever arquivo (texto, CSV, JSON) e transformar dado bruto em resumo;
5. transformar erro em informação: traceback lido, exceção tratada, falha reproduzida;
6. provar comportamento com teste antes de confiar, e modelar com classe quando o dado
   pede;
7. viver em projeto com ambiente próprio (venv, pyproject, testes) que roda em outra
   máquina.

## 6. Veredito bloco a bloco dos 8 atuais

| Bloco atual | Veredito | Vira | Justificativa em uma linha |
|---|---|---|---|
| `python-basico` | **dividir em quatro** | `python-basico` (encolhido) + `controle-de-fluxo` + `strings-e-texto` + `funcoes` | hoje um bloco ensina variável, laço e função juntos ("guardar, repetir e pedir emprestado"); as fontes dão unidade própria a cada um (6.100L aulas 2–7; 6.0001 aulas 2–4) |
| `pacotes-ambientes` | manter, com fronteira nova | igual (título "Módulos e ambientes") | o bloco já é bom (venv, freeze, "na minha máquina funciona"); falta o import e o `__main__`, e ele muda de posição: passa a ser o **gatilho do pytest** |
| `estruturas-essenciais` | manter e **absorver o aliasing** | igual | as três sequências canônicas ensinam aliasing/mutabilidade dentro do capítulo de coleções (6.0001 aula 5; 6.100L aulas 10–11; Think Python cap. 10) |
| `orientacao-objetos` | manter, **mais tarde** | igual | todas as fontes ensinam classe depois de funções, coleções e erros; hoje o bloco está no 4º lugar do campo |
| `tipos-memoria` | manter, com escopo corrigido e posição nova | igual (título "Referências e memória") | o recorte atual é C (`-Wall`, valgrind, use-after-free, "endereço na mão") e os vídeos PT são de ponteiros em C; o C4b/C5 já são donos disso, e o gancho fica explícito |
| `debug-erros` | manter, com posição nova | igual (título "Erros e depuração") | o conteúdo está certo; a posição não: erro vem **depois** de arquivos e **antes** de testes (tutorial 7→8→9; 6.0001 aula 7) |
| `testes-design` | manter, com posição e gatilho novos | igual | fica onde o CS50P e os dois MIT põem (depois de depuração, antes de OO); o pytest passa a ser a primeira dependência instalada, no bloco anterior |
| `regex-ferramentas` | renomear e **encolher** | `regex` | o verbete é metade terminal (grep, sed, "o kit no terminal"): isso é C5. O que sobra (padrão, `re`, quando não usar) é bloco próprio como no CS50P, no PY4E e no roadmap |
| — | **novo** | `arquivos-e-io` | o campo não ensina abrir arquivo (0 ocorrências de `open(`, `pathlib`, `json`, `csv` nos 8 verbetes) e o C7/C9/C13 cobram |
| — | **novo** | `iteradores-e-geradores` | protocolo de iteração, gerador, `with` e o decorador do pytest; nenhuma das fontes deixa isso de fora |
| — | **novo** | `projeto-python` | fecha o campo com um programa de verdade, como o `primeiro-repositorio` fecha o C0 e o projeto final fecha o CS50P |

Contagem: 7 mantidos (1 renomeado) + 6 novos = **14 blocos**.

## 7. As sete perguntas do recon, com veredito

1. **Quantos blocos e com que fronteiras?** **14.** Não fundir `python-basico` com
   `estruturas-essenciais`: nenhuma das onze fontes trata coleções junto da sintaxe, e a
   fusão daria um bloco de 20 questões. **Separar funções de controle**: sim (6.0001 aulas
   2 e 4; PY4E caps. 3–5; CS50P semanas 1–2 e dia 0). **OO tarde**: sim, bloco 10 de 14 —
   ninguém ensina classe antes de funções, coleções e erro. **Testes depois da depuração e
   antes de OO**: sim — CS50P (5 antes de 8), 6.0001 (7 antes de 8) e 6.100L (12 antes
   de 17) convergem.
2. **Onde ficam venv/pip/pyproject?** **Depois dos fundamentos, com gatilho concreto**:
   bloco 8, imediatamente antes do pytest, que é a primeira dependência do PyPI. O tutorial
   oficial só chega lá no cap. 12 ("Virtual Environments and Packages"); o Missing Semester
   põe empacotamento depois do depurador; o CS50P instala biblioteca na semana 4, depois
   das exceções e antes dos testes. Ninguém abre o curso por empacotamento — e o C0 já
   entregou instalação, PATH e terminal.
3. **Regex fica?** **Fica, como bloco próprio e encolhido.** CS50P (semana 7), PY4E (cap.
   11), roadmap.sh (nó próprio) e o tutorial (10.5) tratam regex em unidade separada,
   depois do núcleo. O que muda: **o kit de terminal sai** (grep/sed/awk é C5
   `shell-scripting`) e **a teoria fica no C10** (`linguagens-regulares`); o bloco do C2
   responde "como validar e extrair texto no meu programa" e "quando não usar regex".
4. **Biblioteca padrão: quais módulos entram?** Entram **onde são usados**, com um exemplo
   resolvido cada, e **sem bloco de catálogo**: `pathlib`, `json` e `csv` em
   `arquivos-e-io`; `collections` (`Counter`, `defaultdict`) em `estruturas-essenciais`;
   `re` em `regex`; `random`, `datetime` e `argparse` no `projeto-python`; `sys`, `os` e
   `venv` em `pacotes-ambientes`. A biblioteca padrão como **mapa** (como achar: `dir`,
   `help`, docs oficiais, PyPI) é um passo de `pacotes-ambientes`. O tutorial oficial dá
   lastro para esse recorte: os passeios da stdlib (caps. 10 e 11) são capítulos de
   *tour*, marcados como panorama — e é exatamente assim que entram aqui.
5. **Memória: Python ou C?** **Python, com gancho explícito.** O bloco mantém referência,
   identidade, mutabilidade, cópia rasa e profunda, contagem de referências, ciclo e GC —
   o que o tutorial chama de "nomes e objetos" (9.1) e o Think Python trata em 15–16. O
   recorte de C (stack/heap na mão, `-Wall`, valgrind, use-after-free) **sai**: é do C4b e
   do C5 (`alocadores-malloc`, `garbage-collection`, `debug-gdb-valgrind`), e é a causa dos
   vídeos fracos que a revisão apontou. Os ganchos para C4 (representação), C4b (hierarquia
   de memória) e C5 (alocador e coletor) ficam escritos no verbo.
6. **Qual é a bancada do C2?** **Escrever, rodar, ler erro, provar** — detalhada na seção
   9, com a proposta de dois playgrounds novos.
7. **O que NÃO entra.** Frameworks web (Django/Flask/FastAPI), datascience
   (pandas/numpy/matplotlib/plotly), assincronia profunda (asyncio, threads, processos,
   GIL), C (ponteiros, malloc, valgrind), teoria de tipos, metaclasse/descritor, bytecode,
   GUI, SQL, regex de shell, padrões GoF, publicação de pacote no PyPI e CI. A lista com o
   destino de cada um está na seção 8.6.

## 8. Proposta final: 14 blocos

### 8.1 A ordem, com a justificativa bottom-up

**Movimento 1, a língua (blocos 1 a 4).** O aluno chega do C0 sabendo pseudocódigo com
entrada, decisão, repetição e parada, e do C1 sabendo medir o custo de um algoritmo. Aqui
esse pseudocódigo vira Python de verdade: primeiro o gesto de guardar e mostrar
(`python-basico`), depois a decisão e a repetição que o C0 já ensinou em português
(`controle-de-fluxo`), depois o dado que todo programa realmente manipula, o texto
(`strings-e-texto`), e então a decomposição que impede o programa de virar uma parede de
linhas (`funcoes`).

**Movimento 2, os dados e o que pode dar errado (blocos 5 a 9).** Estrutura de dados é a
primeira decisão de projeto do aluno (`estruturas-essenciais`), e ali entram juntos o custo
(que o C1 já formalizou) e a armadilha da referência compartilhada. Depois o dado sai do
programa e vira arquivo (`arquivos-e-io`), o que imediatamente produz o primeiro erro que
vale tratar (`debug-erros`), o primeiro ambiente que precisa ser reproduzível
(`pacotes-ambientes`) e a primeira prova de que funciona (`testes-design`).

**Movimento 3, o modelo e as ferramentas (blocos 10 a 14).** Com funções e testes na mão, a
classe é o próximo contrato (`orientacao-objetos`), e o objeto puxa a memória
(`tipos-memoria`) e o protocolo de iteração (`iteradores-e-geradores`). Na ponta técnica,
`regex` resolve texto que não é bem estruturado, e o `projeto-python` junta tudo num
programa que roda em outra máquina.

### 8.2 Os 14 blocos

Ordem, identificador sugerido, título curto, o que entrega, de onde vem e o que destrava.

**1. `python-basico`** — "Python essencial" (raiz do campo, sem requires)
Entrega: o REPL e o arquivo `.py`; `print` e `input`; variável como etiqueta de valor;
`int`, `float`, `str`, `bool`, `None`; operadores e precedência; f-string; comentário;
indentação como sintaxe; nomes legíveis; **o primeiro traceback lido em voz alta** (sem
`try`, só para entender arquivo, linha, tipo e mensagem) e o ciclo escrever, rodar, ler,
corrigir.
Fonte: 6.100L aulas 1–2; PY4E caps. 1–2; Curso em Vídeo M1 aulas 4–7; tutorial caps. 2–3.
Destrava: os 6 consumidores externos do id.
Alternativa descartada: manter aqui controle de fluxo, strings e funções (como hoje). O
verbete atual é a prova do problema: a Etapa 2 ("guardar, repetir e pedir emprestado") tem
três assuntos e o quiz teria de cobrar todos.

**2. `controle-de-fluxo`** — "Decisão e repetição"
Entrega: expressão booleana e comparação encadeada; `if`/`elif`/`else`; `match` como opção
quando há muitos casos; `while` com a condição de parada que o C0 ensinou em pseudocódigo;
`for` e `range`; `break` e `continue`; acumulador e contador; laço sobre sequência (primeira
aparição da ideia de iterável, aprofundada no bloco 12).
Fonte: 6.0001 aula 2 ("Branching and Iteration"); 6.100L aulas 3–4; tutorial 4.1–4.7; PY4E
caps. 3 e 5; Curso em Vídeo M1 aula 10 e M2 aulas 12–15.
Destrava: todo o resto do campo.
Alternativa descartada: fundir com funções (é a escolha do tutorial oficial, cap. 4) — os
cursos separam, e o bloco é a tradução direta do pseudocódigo do C0, que é assunto grande
por si.

**3. `strings-e-texto`** — "Strings e texto"
Entrega: string como sequência de caracteres; índice e fatia; a imutabilidade (primeira
surpresa); métodos (`split`, `join`, `strip`, `replace`, `find`, `lower`, `upper`,
`startswith`); formatação e f-string; percorrer texto caractere a caractere; comparação e
ordenação; `len` e a diferença entre o que se vê e o que está guardado (acento, `\n`);
primeira limpeza de dado sujo.
Fonte: 6.100L aula 2; 6.0001 aula 3 ("String Manipulation"); PY4E cap. 6; Think Python
cap. 8; Curso em Vídeo M1 aula 9; tutorial 3.1.2.
Destrava: `regex` (interno) e, mais tarde, `algoritmos-strings` (C3) e `nlp-classico` (C13).
Alternativa descartada: deixar strings diluídas em `python-basico` — todas as fontes dão
unidade própria ao assunto, e o C3 já tem um bloco só para algoritmos de string.

**4. `funcoes`** — "Funções"
Entrega: `def`; parâmetro, argumento e valor de retorno; retorno implícito `None`;
docstring; escopo local e global; valor padrão e argumento nomeado; **o quadro da chamada**
(como o Python empilha uma chamada, com diagrama); decompor para não repetir; e a ideia de
contrato (nome, entrada, saída, efeito) que o teste vai cobrar no bloco 9.
Fonte: 6.0001 aula 4 ("Decomposition, Abstraction, and Functions"); 6.100L aula 7; Think
Python cap. 3 (com "Stack diagrams") e 6; PY4E cap. 4; CS50P semana 0.
Destrava: `estruturas-essenciais`, `pacotes-ambientes` e `orientacao-objetos`.
Alternativa descartada: funções no primeiro bloco, junto de variáveis (CS50P) — o formato
semanal do CS50P comporta; aqui o aluno chega do C0 com pseudocódigo pronto, e o quadro da
pilha merece o bloco (é ele que o C3 cobra em `recursao`).

**5. `estruturas-essenciais`** — "Listas, dicionários e conjuntos"
Entrega: a decisão de formato (lista, tupla, conjunto, dicionário) e o que cada uma cobra; os
métodos de cada uma; fatia e cópia; iterar, ordenar com `key` e desempacotar; compreensão de
lista como hábito; **aliasing, cópia rasa e o argumento mutável** (o default que acumula
entre chamadas); `Counter` e `defaultdict` quando contam; **o custo de cada operação**
(`append` contra `insert(0, ...)`, busca em lista contra dicionário e conjunto) usando o
`big-o` do C1; o que é hashable e por que chave mutável quebra o dicionário.
Fonte: tutorial cap. 5; 6.0001 aula 5 (tuplas, listas, aliasing, mutabilidade, clonagem);
6.100L aulas 9–11; Think Python caps. 10–13; PY4E caps. 8–10; e `big-o` (C1) como pai.
Destrava: `arvores-heaps`, `hash-dinamica`, `ordenacao-grafos`, `two-pointers` (C3) e
`nlp-classico` (C13).
Alternativa descartada: deixar aliasing só em `tipos-memoria` (desenho de hoje) — as três
sequências canônicas ensinam aliasing **dentro** do capítulo de coleções, com o exemplo da
lista; o bloco de memória fica com o modelo (identidade, contagem, cópia profunda, GC).

**6. `arquivos-e-io`** — "Arquivos e E/S"
Entrega: o arquivo como sequência de linhas; `open` e `with` (fechar sem esquecer); modo e
`encoding` (por que utf-8 é regra e não detalhe); `pathlib` em vez de string de caminho;
ler, escrever, acrescentar; `csv` com aspas e cabeçalho; `json` (dicionário que vira texto e
volta); `stdin`/`stdout` e o primeiro argumento de linha de comando; e o programa de verdade
do bloco: ler um arquivo sujo e produzir um resumo.
Fonte: tutorial cap. 7 (com 7.2.2, json); Think Python cap. 14; PY4E cap. 7; CS50P semana 6
("File I/O"); roadmap.sh (file handling).
Destrava: `debug-erros`, `regex` e `projeto-python` (internos); mais tarde, `engenharia-dados`
(C7) e `observabilidade-sre` (C9).
Alternativa descartada: deixar leitura de arquivo implícita no bloco de regex (é o que
existe hoje). Medido: os oito verbetes do campo não têm uma única ocorrência de `open(`,
`pathlib`, `json` ou `csv`.

**7. `debug-erros`** — "Erros e depuração"
Entrega: anatomia do traceback (arquivo, linha, tipo, mensagem) e a leitura de baixo para
cima; o erro clássico de cada família (`FileNotFoundError`, `ValueError`, `KeyError`,
`IndexError`, `TypeError`, `AttributeError`, `ZeroDivisionError`); `try`/`except`/`else`/
`finally`; `raise` e exceção própria; `assert`; depurar com `print` e com ponto de parada
(`breakpoint()` e o depurador do editor); e o método — reproduzir, isolar, inspecionar,
corrigir, conferir.
Fonte: tutorial cap. 8; 6.0001 aula 7 ("Testing, Debugging, Exceptions, and Assertions");
6.100L aulas 12–13; CS50P semana 3; PY4E cap. 7 (`try`/`except` ao abrir arquivo); Missing
Semester, aula "Debugging and Profiling" (4ª de 9 em 2026, 7ª de 11 em 2020).
Destrava: `testes-design` (interno).
Alternativa descartada: exceções antes dos arquivos (ordem do CS50P) — aqui o primeiro erro
que vale tratar nasce no bloco 6; e exceção sem ter visto o traceback duas vezes vira
decoreba. O id continua `debug-erros` (renomear é opcional; a única aresta dele é interna).

**8. `pacotes-ambientes`** — "Módulos e ambientes"
Entrega: `import` nas suas formas e o que ele faz; módulo próprio e `if __name__ ==
'__main__'`; `sys.path` e o fantasma do arquivo homônimo; `venv`; `pip` e o PyPI; `pyproject.
toml` e `requirements.txt`; versão presa e o que "quebrou sozinho" significa; "na minha
máquina funciona" como sintoma de ambiente; a biblioteca padrão como mapa (`dir`, `help`,
docs) e o critério para adicionar (ou não) uma dependência.
Fonte: tutorial caps. 6 e 12 (ambientes é o penúltimo capítulo de conteúdo); CS50P semana 4
("Libraries"); Missing Semester, "Packaging and Shipping Code" (6ª de 9 em 2026) e
"Metaprogramming" com dependências, testes e CI (8ª de 11 em 2020); roadmap.sh (módulos e
gerenciadores de pacotes); Curso em Vídeo M3 aula 22.
Destrava: `testes-design` (o pytest é a primeira dependência instalada de verdade).
Alternativa descartada: venv no bloco 2, "prepare o ambiente antes de tudo" — nenhuma das
onze fontes abre por empacotamento, e o C0 já entregou instalação, PATH e terminal. O
conteúdo de hoje (venv, freeze, armadilhas) está certo: o que muda é a posição e a chegada
do import.

**9. `testes-design`** — "Testes e design"
Entrega: `assert` como especificação do que deve ser verdade; caso de borda (vazio, um,
muitos, negativo, texto onde se espera número); o primeiro teste com `pytest` (a dependência
instalada no bloco 8); `unittest` e `doctest` como alternativa stdlib; o ciclo vermelho,
verde, limpar; o que testar e o que não vale o custo; coesão e acoplamento, a menor dose de
SOLID que muda decisão; e o teste como contrato que o próximo bloco (classe) herda.
Fonte: CS50P semana 5 ("Unit Tests"); 6.0001 aula 7; 6.100L aula 12; OSSU (os tópicos do
Core programming listam "design for testing" e "unit testing"); roadmap.sh (testes); tutorial
10.11 (doctest/unittest, no passeio).
Destrava: `arquitetura-software`, `cicd-deploy` (C9), `seguranca-software` (C12) e
`testes-mutuacao` (C9).
Alternativa descartada: esperar OO para testar (é o que o tutorial oficial sugere, citando
`unittest` só no passeio da stdlib, depois de classes) — as três sequências de curso põem
teste unitário antes de OO.

**10. `orientacao-objetos`** — "Objetos e classes"
Entrega: classe como molde **e** como contrato; objeto, atributo, método, `self`; estado e
invariante (o que a classe promete manter); o essencial dos métodos especiais (`__init__`,
`__str__`, `__repr__`, `__eq__`, `__len__`); encapsulamento com `property`; composição antes
de herança, com o teste "é-um ou tem-um"; herança e polimorfismo; `dataclass` como atalho
para dado sem comportamento; e quando **não** usar OO.
Fonte: tutorial cap. 9; 6.0001 aulas 8–9; 6.100L aulas 17–20; CS50P semana 8; PY4E cap. 14;
Think Python caps. 15–18; Curso em Vídeo Mundo 4 (que abre pela "Crise do Software", a mesma
história que o verbete conta); roadmap.sh.
Destrava: `arquitetura-software` (C9) e `paradigmas` (C8); internamente, `tipos-memoria` e
`iteradores-e-geradores`.
Alternativa descartada: OO cedo, "para herdar de tudo" — nenhuma das onze fontes ensina
classe antes de funções, coleções e erro; e as três sequências de curso chegam à classe
depois do teste unitário.

**11. `tipos-memoria`** — "Referências e memória"
Entrega: objeto, identidade e igualdade (`is` contra `==`, o que o interpretador reaproveita);
mutável e imutável e o que isso muda na prática; cópia rasa e cópia profunda (`copy`,
`deepcopy`); argumento é referência (por que a função mudou a lista de quem chamou);
contagem de referências, ciclo e coletor (`sys.getrefcount`, `gc`); quanto pesa o que você
guardou (`sys.getsizeof`) e por que a lista de inteiros não é um vetor de inteiros; gancho
explícito para C4 (representação), C4b (hierarquia de memória) e C5 (alocador e coletor).
Fonte: tutorial 9.1 ("A Word About Names and Objects", dentro do capítulo de classes); Think
Python caps. 15–16 ("Objects are mutable", "Copying"); 6.100L aulas 10–11 (mutabilidade,
aliasing, clonagem).
Destrava: `recursao` (C3), `so-processos` e `gerenciamento-memoria` (C5), `compiladores` (C8).
Alternativa descartada: manter o recorte atual (`-Wall`, valgrind, use-after-free, endereço
na mão) — isso é C4b/C5 e é a razão dos vídeos de ponteiros em C dentro de um campo de
Python.

**12. `iteradores-e-geradores`** — "Iteradores e geradores"
Entrega: iterável contra iterador; o protocolo (`__iter__`, `__next__`) e por que `for`
funciona em lista, texto, arquivo e dicionário; `StopIteration` e o que o `for` esconde;
`yield` e a função que produz sob demanda; pressa contra preguiça (e por que o arquivo
grande não cabe na memória); expressão geradora; `with` como protocolo (context manager) e
o decorador como função que devolve função (o `@` que aparece no pytest); `itertools` só o
que se usa de verdade.
Fonte: tutorial 9.8–9.10 (iteradores e geradores **dentro** do capítulo de classes); Think
Python cap. 19 ("The Goodies": compreensões, geradores, `Counter`, `defaultdict`); roadmap.sh
(nós avançados: iterators, generator expressions, context manager, decorators).
Destrava: internamente, `projeto-python`; mais tarde, o processamento de dados do C13 e o
streaming do C11 (como ideia).
Alternativa descartada: deixar de fora — o C13 abre pipelines de dados e o C11 fala de fluxo;
e o protocolo é o que explica o `with` do bloco 6.

**13. `regex`** — "Expressões regulares"
Entrega: o molde e o casamento (sem decorar tabela: construir por necessidade); classe de
caractere, quantificador, âncora, grupo e grupo nomeado; ganância e preguiça; `re.search`,
`match`, `fullmatch`, `findall`, `finditer`, `sub` e `split`; compilar e reusar; validar
entrada (e-mail, CEP, data) e extrair campo de linha de log; e **quando não usar regex**
(HTML, JSON, CSV com aspas, e-mail de verdade) com o que usar no lugar.
Fonte: PY4E cap. 11; CS50P semana 7; tutorial 10.5 (padrão de texto, no passeio da stdlib);
roadmap.sh (regular expressions); Missing Semester 2020, "Data Wrangling".
Destrava: internamente, `projeto-python`.
Alternativa descartada: fundir com `arquivos-e-io` — CPython, PY4E, CS50P e o roadmap dão
unidade própria, e o verbo atual já tem quiz e prática próprios. O kit de terminal
(grep/sed/awk) sai para o C5; a teoria fica no C10.

**14. `projeto-python`** — "Projeto do campo"
Entrega (capstone): um programa de ponta a ponta, do zero ao commit: CLI com `argparse`, lê
arquivo, limpa e valida com regex, guarda em estrutura, escreve resultado, tem `venv` e
`pyproject`, tem testes `pytest` que passam (e um que falha antes de passar), README curto e
um commit no repositório criado no C0. É a soma do campo e o ensaio do que o C3 vai cobrar.
Fonte: CS50P (projeto final, semana 10) e o precedente do próprio atlas
(`primeiro-repositorio` fecha o C0).
Destrava: ninguém (a jusante); internamente, é a prova do campo.
Alternativa descartada: não ter capstone (13 blocos). É o único bloco sem consumidor a
jusante — se o dono preferir um campo mais enxuto, é o corte natural, e o desenho continua
válido (o lint foi rodado também sem ele, ver 8.4).

### 8.3 Arestas de `requires` sugeridas

Ordem do campo na tabela, com os pais na ordem em que aparecem no campo. Nenhum bloco passa
de três pais (P2).

| # | Bloco | requires (≤3) | Por que cada pai é tarefa concreta |
|---|---|---|---|
| 1 | `python-basico` | (raiz) | é a porta do campo; o C0 parou no pseudocódigo e o C1 no custo |
| 2 | `controle-de-fluxo` | `python-basico` | traduzir pseudocódigo exige saber variável, tipo e operador |
| 3 | `strings-e-texto` | `controle-de-fluxo` | texto se percorre com laço; fatiar sem laço é decoreba |
| 4 | `funcoes` | `controle-de-fluxo`, `strings-e-texto` | decompor supõe laço e dado para organizar |
| 5 | `estruturas-essenciais` | `funcoes`, `strings-e-texto`, `big-o` | estrutura se escolhe por operação e custo; o custo vem do C1 |
| 6 | `arquivos-e-io` | `strings-e-texto`, `controle-de-fluxo` | ler arquivo é percorrer linha e limpar texto |
| 7 | `debug-erros` | `arquivos-e-io`, `terminal-e-shell` (C0) | o primeiro erro que vale tratar é o arquivo que não abre; depurar é no terminal |
| 8 | `pacotes-ambientes` | `funcoes`, `python-basico` | organizar código em módulo é escrever função; instalar depende de saber rodar script |
| 9 | `testes-design` | `debug-erros`, `pacotes-ambientes` | testar é depuração disciplinada, e o pytest precisa do ambiente |
| 10 | `orientacao-objetos` | `python-basico`, `funcoes` | método é função em namespace de objeto; instância guarda valor do bloco 1 |
| 11 | `tipos-memoria` | `python-basico`, `orientacao-objetos` | identidade e cópia se explicam com objeto e instância na mão |
| 12 | `iteradores-e-geradores` | `orientacao-objetos`, `estruturas-essenciais` | o protocolo é escrito com métodos especiais e roda sobre coleções |
| 13 | `regex` | `strings-e-texto`, `arquivos-e-io` | o padrão casa texto e serve para varrer o arquivo do bloco 6 |
| 14 | `projeto-python` | `testes-design`, `arquivos-e-io`, `regex` | o projeto tem teste, lê arquivo e limpa texto com padrão |

### 8.4 Profundidade e faixa resultantes (com prova de lint)

Simulação em cópia local de `data/curriculum.pt.json`, `data/requires.json` e
`src/lib/fields.ts`, chamando a mesma função de validação de `tools/lint_requires.py`.

| # | Bloco | profundidade | faixa |
|---|---|---|---|
| 1 | `python-basico` | 0 | 1 |
| 2 | `controle-de-fluxo` | 1 | 1 |
| 3 | `strings-e-texto` | 2 | 1 |
| 4 | `funcoes` | 3 | 2 |
| 5 | `estruturas-essenciais` | 6 | 2 |
| 6 | `arquivos-e-io` | 3 | 2 |
| 7 | `debug-erros` | 5 | 2 |
| 8 | `pacotes-ambientes` | 4 | 2 |
| 9 | `testes-design` | 6 | 2 |
| 10 | `orientacao-objetos` | 4 | 2 |
| 11 | `tipos-memoria` | 5 | 2 |
| 12 | `iteradores-e-geradores` | 7 | 2 |
| 13 | `regex` | 4 | 2 |
| 14 | `projeto-python` | 7 | 2 |

Resultado: profundidade máxima 7, **faixa do C2 continua 2** (nenhum campo da escada muda de
faixa: a escada sai idêntica à de hoje) e a validação responde **"OK — 296 blocos e 17 campos
seguem a lei (P1–P8)"** (a cópia limpa, como controle, responde "OK — 290 blocos").

**Efeito colateral medido: nenhum.** Comparando profundidade bloco a bloco com o atlas de
hoje, **nenhum dos 290 blocos fora do C2 muda de profundidade** — nem um. Consequência: os
19 blocos consumidores (21 arestas) e os campos C3, C8, C9, C12, C13 e C14 ficam exatamente
como estão,
e a armadilha latente do C13 (a faixa-1 depois de faixa-3 que a pesquisa do C1 consertou)
não é reaberta. Duas variantes foram testadas e descartadas por mover vizinhos:

- **Variante "honesta profunda"**: dar a `tipos-memoria` o pai `estruturas-essenciais`
  (em vez de `orientacao-objetos`). Passa o lint igual (296 blocos, 0 violações), mas
  empurra `recursao` (7 → 8) e `compiladores` (6 → 8, faixa 3), e mais dezesseis blocos do
  C3 e do C8 sobem um ou dois elos. Custo alto, ganho pedagógico pequeno: o aliasing já vai
  estar em `estruturas-essenciais` como passo, e o bloco de memória trata o modelo, não a
  armadilha.
- **Variante "13 blocos"** (sem `projeto-python`): idêntica em profundidade e violações;
  fica registrada como corte natural se o dono quiser campo mais enxuto.

### 8.5 As 21 arestas externas: veredito e remapa

**Todas as 21 se mantêm.** Nenhum remapa é obrigatório. Os seis ids que os outros campos
citam sobrevivem com a mesma profundidade de hoje; `regex-ferramentas` (sem consumidor)
vira `regex`.

| # | Consumidor | Campo | Aresta hoje | Veredito no desenho novo |
|---|---|---|---|---|
| 1 | `apis-web` | C9 | `python-basico` | mantida (id e profundidade iguais) |
| 2 | `automatos` | C8 | `python-basico` | mantida |
| 3 | `concorrencia` | C5 | `python-basico` | mantida |
| 4 | `frontend-web` | C14 | `python-basico` | mantida (o campo segue em faixa 1 com `frontend-web` em profundidade 2) |
| 5 | `ia-ml` | C13 | `python-basico` | mantida |
| 6 | `nlp-classico` | C13 | `python-basico`, `estruturas-essenciais` | mantida (as duas; `estruturas-essenciais` segue em 6) |
| 7 | `arvores-heaps` | C3 | `estruturas-essenciais` | mantida |
| 8 | `hash-dinamica` | C3 | `estruturas-essenciais` | mantida |
| 9 | `ordenacao-grafos` | C3 | `estruturas-essenciais` | mantida |
| 10 | `two-pointers` | C3 | `estruturas-essenciais` | mantida |
| 11 | `arquitetura-software` | C9 | `orientacao-objetos` | mantida (OO vai a profundidade 4, e `arquitetura-software` continua 7) |
| 12 | `paradigmas` | C8 | `orientacao-objetos` | mantida (segue em 8, faixa 3) |
| 13 | `recursao` | C3 | `tipos-memoria` | mantida (segue em 7) |
| 14 | `so-processos` | C5 | `tipos-memoria` | mantida (segue em 12) |
| 15 | `gerenciamento-memoria` | C5 | `tipos-memoria` | mantida (segue em 13) |
| 16 | `compiladores` | C8 | `tipos-memoria` | mantida (segue em 6) |
| 17 | `testes-design` | interno | `debug-erros` | mantida (segue em 6, e a aresta é a que fecha o movimento 2) |
| 18 | `arquitetura-software` | C9 | `testes-design` | mantida (segue em 7) |
| 19 | `cicd-deploy` | C9 | `testes-design` | mantida (segue em 14) |
| 20 | `seguranca-software` | C12 | `testes-design` | mantida (segue em 8) |
| 21 | `testes-mutuacao` | C9 | `testes-design` | mantida (segue em 7) |

Remapas propostos (todos de custo zero em `data/requires.json`):

| Id antigo | Id novo | Consumidores externos | Custo |
|---|---|---|---|
| `regex-ferramentas` | `regex` | nenhum | prosa interna + prefixo de quiz (pode manter `rx-`) |
| `debug-erros` (opcional) | `erros-e-depuracao` | nenhum (a única aresta é interna) | só prosa; se mantiver o id, nada a fazer |

Ids que **não** devem mudar, sob pena de remapear outro campo: `python-basico`,
`estruturas-essenciais`, `orientacao-objetos`, `tipos-memoria`, `debug-erros`,
`testes-design`.

### 8.6 O que fica de fora, de propósito

- **Frameworks web** (Django, Flask, FastAPI): C14 (`backend-rest`) e C9 (`apis-web`).
- **Datascience** (pandas, numpy, matplotlib, plotly): C13 inteiro, na trilha de ML e dados.
- **Assincronia profunda** (asyncio, threads, processos, GIL): C5 (`concorrencia`, que já
  requer `python-basico`) — o C2 entrega o gerador e o protocolo de iteração, que é o que
  torna o resto legível depois.
- **C e memória de máquina** (ponteiros, malloc, valgrind, `-Wall`, stack/heap na mão): C4
  (representação), C4b (`memoria-cache`, `hierarquia-memoria`), C5 (`alocadores-malloc`,
  `garbage-collection`) e C8 (`debug-gdb-valgrind`).
- **Teoria de tipos** (estático contra dinâmico, genéricos, `Protocol`): C8 (`sistemas-tipos`,
  `genericidade-traits`). As **anotações de tipo** entram de raspão em `funcoes` (é onde o
  tutorial oficial as coloca, 4.9.8) e nos `dataclass` de OO.
- **Metaclasse, descritor, monkey patch**: C8 (`metaprogramacao-macros`).
- **Bytecode e VM do CPython**: C8 (`bytecode-vm`).
- **Regex de shell** (grep, sed, awk): C5 (`shell-scripting`) — sai do bloco de regex.
- **Teoria de linguagens regulares** (autômato, Kleene, Thompson): C10
  (`linguagens-regulares`); o C2 fica com o uso.
- **SQL**: C7 (`sql-basico`); o C2 lê arquivo, não banco.
- **Padrões de projeto (GoF) e clean code**: C9 (`design-patterns`, `clean-code`). O C2
  entrega o mínimo que muda decisão (coesão, acoplamento, contrato) em `testes-design`.
- **Publicar pacote no PyPI e CI**: C9 (`cicd-deploy`); `pacotes-ambientes` para no
  `pyproject` que roda na máquina de outra pessoa.
- **GUI, turtle, jogos**: fora do atlas (nenhum bloco cobra).
- **Recursão como assunto**: C1 (`inducao-e-recursao`) e C3 (`recursao`); o C2 só entrega o
  quadro de chamada e a estrutura mutável.
- **Bloco de estilo/PEP 8**: virou passo (indentação e nomes em `python-basico`, docstring em
  `funcoes`, lint/format como ferramenta em `pacotes-ambientes`). Razão de fonte: o tutorial
  trata estilo num "intermezzo" dentro do capítulo 4 (4.10), não em capítulo próprio.

### 8.7 Migração (o que o commit estrutural vai precisar)

- **Blocos**: 8 → 14 (`+6`). Atlas: 290 → 296. Questões do campo: 80 → 140.
- **qids**: `pa`, `es`, `oo`, `tm`, `dbg`, `td`, `rx` são os prefixos de hoje. Os seis blocos
  novos precisam de prefixo novo (sugestão: `cf` para controle de fluxo, `st` para strings,
  `fn` para funções, `arq` para arquivos, `itg` para iteradores, `prj` para o projeto).
  `regex` pode **herdar os dez `rx-`** (mesmo assunto, mesmo prefixo) — decisão econômica,
  diferente da escolha do C1, que renomeou prefixos por mudança de escopo.
- **Fontes de dados**: `data/articles.{pt,en}.json` (14 verbetes, um renomeado),
  `data/quiz-v2.*` (140 qids), `data/videos.*` (os 16 vídeos atuais dos 8 blocos precisam ser
  redistribuídos entre 14 blocos — o recon já apontou três fracos: debugger de JavaScript em
  `debug-erros` PT, curso de Playwright em `testes-design` EN e ponteiros em C em
  `tipos-memoria` PT), `data/covers.json` (6 capas novas), `src/lib/fields.ts` (ordem do
  campo) e `data/requires.json`.
- **Ferramentas**: o caminho do C1 (`kyc_bloco_apply.py --prefix=c2` por bloco,
  `kyc_c1_estrutura.py` clonado como `kyc_c2_estrutura.py`, `apply_curriculum.py`,
  `split_curriculum.py`, `kyc_gates.sh`) e os knobs que carregam contagem fixa:
  `ESCADA_TOPICS` (`tools/lint_didatica.py`), `V3_TOPICS` (`tools/lint_articles_v3.py`) e os
  números do FAQ (`src/lib/faq.ts`: "290 blocos", "440 mil palavras", "2.900 questões",
  "1.399 recursos").
- **Escada de 6 etapas**: os verbetes novos nascem já na régua (`didatica.test.ts`/lint v3
  crescem com o lote, como no C0 e no C1).

## 9. A bancada do C2 (pergunta 6) e os playgrounds

**A bancada** (o que o aluno faz, bloco a bloco, e o que o site ensina como hábito):

| Ferramenta | Onde entra | Origem |
|---|---|---|
| REPL como laboratório (experimentar antes de escrever o arquivo) | blocos 1–4 | tutorial cap. 2; 6.100L aula 1 |
| ciclo escrever, rodar, ler erro, corrigir | do bloco 1 em diante | 6.100L aula 1; PY4E cap. 1 |
| ler o traceback de baixo para cima | blocos 1 e 7 | 6.0001 aula 7; CS50P semana 3 |
| `print` e ponto de parada (depurador) | bloco 7 | Missing Semester, "Debugging and Profiling" |
| pequeno programa com gabarito escrito à mão (não copiado) | todos, no callout "Mão na massa" | C0 (`primeiro-repositorio`) |
| arquivo de dados de verdade, sujo, para limpar | blocos 6, 13, 14 | PY4E cap. 7; CS50P semanas 6–7 |
| teste que falha antes de passar | bloco 9 | CS50P semana 5; 6.0001 aula 7 |
| venv e pyproject no próprio repositório | blocos 8 e 14 | tutorial cap. 12 |

**Playgrounds propostos** (o registry `src/lib/components/playgrounds/` não tem nada de
Python hoje, e o campo é o primeiro com código real; 1 playground = 1 commit, como manda o
AGENTS):

1. **`MutabilidadeViz`** — duas variáveis apontando para o mesmo objeto, botões
   `append`/`cópia rasa`/`cópia profunda` e um contador de referências visível. É o passo de
   aliasing de `estruturas-essenciais` e o modelo de `tipos-memoria`, em DOM puro, sem
   interpretador. (Precedente de forma: `StackHeap` e `MemoryLeak` já existem.)
2. **`RegexMatch`** — caixa de padrão e caixa de texto, com os casamentos destacados e a
   lista de grupos. Ressalva obrigatória no verbo: o motor do navegador é JavaScript, não
   Python — o playground usa só a sintaxe comum aos dois e avisa o que difere. É o passo
   "testar o molde" de `regex`.
3. **Opcional, se o dono quiser um terceiro**: **`TracebackReader`** — mostra um traceback e
   pergunta qual linha, qual tipo e qual a causa (mais perto de um quiz interativo do que de
   um simulador). Candidato natural para `debug-erros`.

Formato padrão do resto: `code` anotado + exercício digitado + gabarito no callout de
estudo, como já é.

## 10. URLs verificadas nesta sessão

Verificação em 26/09/2026, `curl` com User-Agent de navegador e seguimento de redirect. Os
23 endereços abaixo devolveram **200**.

**Fontes de ordem**

| URL | Estado | Uso |
|---|---|---|
| https://docs.python.org/3/tutorial/ | 200 | sumário completo do tutorial oficial (página servida como docs 3.14) |
| https://docs.python.org/3/tutorial/errors.html | 200 | capítulo 8, erros e exceções (conferência da posição) |
| https://greenteapress.com/thinkpython2/html/index.html | 200 | sumário completo do Think Python 2e, de Allen B. Downey |
| https://greenteapress.com/wp/think-python-2e/ | 200 | página do livro (edição e versão) |
| https://cs50.harvard.edu/python/ | 200 | CS50P: semanas 0 a 9 e projeto final |
| https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/ | 200 | ficha do 6.100L (Fall 2022, Ana Bell) |
| https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/lecture-notes/ | 200 | as 26 aulas do 6.100L, em ordem |
| https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/ | 200 | ficha do 6.0001 (Fall 2016) |
| https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/lecture-videos/ | 200 | as 12 aulas do 6.0001, com título |
| https://missing.csail.mit.edu/ | 200 | Missing Semester, programa de 2026 |
| https://missing.csail.mit.edu/2020/ | 200 | Missing Semester, programa de 2020 (metaprogramação com testes e CI) |
| https://cs.ossu.dev/ | 200 | Core CS: Intro CS, Core programming, CS Tools |
| https://www.composingprograms.com/3ed/ | 200 | Composing Programs, 3ª edição (DeNero) |
| https://www.composingprograms.com/ | 200 | endereço antigo, hoje redireciona para /3ed/ |
| https://www.py4e.com/html3/ | 200 | Python for Everybody, sumário da versão HTML |
| https://www.py4e.com/book | 200 | página do livro (edições e traduções) |
| https://roadmap.sh/python | 200 | nós do roadmap (extraídos do payload da página) |
| https://github.com/nilbuild/developer-roadmap/tree/master/roadmaps/python/content | 200 | inventário dos 87 nós de conteúdo do roadmap de Python |
| https://www.cursoemvideo.com/curso/python-3-mundo-1/ | 200 | Curso em Vídeo, Mundo 1 (aulas 1 a 11) |
| https://www.cursoemvideo.com/curso/python-3-mundo-2/ | 200 | Mundo 2 (condições aninhadas, `for`, `while`) |
| https://www.cursoemvideo.com/curso/python-3-mundo-3/ | 200 | Mundo 3 (tuplas, listas, dicionários, funções, módulos, erros) |
| https://www.cursoemvideo.com/curso/python-3-mundo-4-40-horas/ | 200 | Mundo 4 (41 aulas de POO, a partir da "crise do software") |
| https://www.cursoemvideo.com/sobre/ | 200 | autoria do Curso em Vídeo (Gustavo Guanabara) |

Nenhuma outra URL é afirmada nesta nota. Endereços consultados dentro do próprio repositório
(`data/requires.json`, `src/lib/fields.ts`, `src/lib/faq.ts`, `data/articles.pt.json`,
`tools/lint_requires.py`, `docs/didatica-do-bloco.md`, `memory.md`, `AGENTS.md`) não são URL.

## 11. Dívidas, riscos e ressalvas

1. **roadmap.sh é uma SPA.** A página não traz o grafo em HTML legível: os rótulos e posições
   vieram do payload serializado e o inventário, do repositório de conteúdo. A ordem do
   roadmap é **inferida da posição dos nós**, e o roadmap é grafo, não lista de aula — na
   nota tratei a fonte como "o que existe e em que vizinhança", nunca como sequência
   canônica. Se o dono quiser citar o roadmap em verbete, convém abrir em navegador humano.
2. **Composing Programs está em construção**: a 3ª edição publica capítulos 1 e 2 e declara
   que "additional sections will be added this semester". A comparação usa o que está
   publicado; a parte de objetos e eficiência da edição antiga não foi usada como fonte.
3. **Think Python 2e não cobre** pytest, venv, regex nem anotações de tipo: é a idade da
   fonte. As decisões de ferramenta vieram de CS50P, do Missing Semester e do tutorial
   oficial.
4. **Curso em Vídeo**: a numeração do Mundo 2 recomeça em "Aula 11" na página do curso (as
   aulas listadas vão de 11 a 15) e o Mundo 4 tem 41 aulas sem numeração visível. Anotei
   como a página mostra, sem renumerar.
5. **O capstone é o único bloco sem consumidor a jusante.** Isso é a natureza de um
   capstone (é o caso de `primeiro-repositorio`, no C0), mas se o dono preferir medir
   "pré-requisito" de forma estrita, o corte natural é o bloco 14 — e o desenho segue
   válido sem ele (verificado no lint).
6. **Contagens fixas**: `src/lib/faq.ts` guarda "290 blocos", "2.900 questões" e "1.399
   recursos" em texto; o commit estrutural do C2 recalcula. `ESCADA_TOPICS` e `V3_TOPICS`
   crescem com o lote.
7. **O kit de terminal do bloco de regex** (grep, sed, "o kit no terminal") sai do C2 e
   entra no C5 (`shell-scripting`): é um transplante entre campos e precisa do aval da
   frente do C5 — a mesma cautela que a pesquisa do C1 teve ao propor conserto no C13.
8. **Mídia**: os 16 vídeos dos 8 blocos atuais foram curados para outro recorte. A migração
   precisa redistribuir e substituir (o recon já marcou três fracos). Isso é trabalho da
   fase de mídia, não desta nota.
9. **`debug-erros`**: mantive o id e propus o título "Erros e depuração". Se o dono preferir
   o id `erros-e-depuracao`, é renomeação barata (nenhum consumidor externo); se preferir
   não mexer, nada muda no grafo.
10. **Nome do campo**: o site exibe "Campo 2 — Programação". Se o dono quiser o nome
    explícito do escopo (como esta pesquisa chama o campo, "Programação em Python"), é troca
    de texto em `fields.ts` — não toquei em nada fora desta nota.
