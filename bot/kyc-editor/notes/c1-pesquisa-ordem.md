# C1: pesquisa de ordem e desenho do Campo 1 (Matemática)

> Nota irmã de `c0-pesquisa-bottomup.md`, `c0-pesquisa-livros.md` e `c0-pesquisa-trilhas.md`.
> Pesquisa e verificação feitas em 26/09/2026. Toda URL citada foi aberta nesta sessão
> (códigos HTTP na seção 10). Escopo: ordem e desenho do campo, nunca conteúdo de verbete.
> Premissa do campo: a matemática que o código cobra, na ordem certa, cada bloco um
> pré-requisito bem explicado. O C0 (rampa pré-código, 17 blocos) já entregou piso
> aritmético, bits, proposições e conectivos e pseudocódigo; Python começa no C2.

## 0. Sumário executivo

- O C1 sai de **15 para 17 blocos**. Doze sobrevivem (quatro com nome novo), três são
  dissolvidos e cinco nascem: `somas-e-series`, `provas-e-contraexemplos`,
  `inducao-e-recursao`, `contagem-e-combinatoria`, `recorrencias-divide-conquer`.
- Três decisões grandes, todas apoiadas nas fontes: **provas viram bloco próprio**,
  **indução se separa de combinatória**, e **`notacao-matematica` deixa de existir**
  (o conteúdo se reparte entre somas, lógica e conjuntos). Frações, potências e
  álgebra continuam como três blocos, com papéis distintos (comparar, crescer,
  resolver): não são revisão nem fusão.
- Três temas entram ou saem com veredito explícito: **estatística descritiva entra**
  dentro de `prob-estatistica`; **trigonometria não vira bloco** (nenhum bloco do
  atlas cobra identidades, só a família periódica e a rotação); **teoria da
  informação fica fora do C1** e mora no C4/C10/C12, que já ensinam entropia e
  segredo no lugar onde são cobrados.
- O desenho foi **validado com o lint do próprio projeto** (`tools/lint_requires.py`),
  em cópia local, sem tocar no repositório: 0 violações (P1 a P8), 290 blocos no
  atlas (288 menos 3 removidos, mais 5 novos), C1 segue faixa 2 com profundidade
  máxima 7 e `big-o` em profundidade 5.
- Fora do C1, o desenho exige **4 arestas remapeadas** (`recursao` no C3;
  `algebra-booleana` no C4; `automatos` no C8; `computabilidade` no C10), **1 conserto
  latente no C13** (três violações medidas, com duas saídas verificadas) e permite **2
  endurecimentos opcionais** (C12 e C13). Tudo listado na seção 8.5 com simulação.

## 1. Método e régua de verificação

- Fontes lidas de primeira mão, sempre pelo texto da própria fonte: sumário do PDF
  oficial do MIT 6.042 (1048 páginas, `pdftotext` nas páginas de conteúdo), sumário
  online do Book of Proof, sumário do How to Prove It (via Internet Archive e via
  ficha da Cambridge), página oficial do Concrete Mathematics (Knuth) mais o sumário
  de capítulos da Wikipédia, sumário da 8ª edição do Rosen na editora, sumário e PDF
  do Mathematics for Machine Learning, Teach Yourself CS, OSSU e a trilha de
  matemática da Khan Academy.
- Ferramentas: `curl` com User-Agent de navegador para todo código HTTP; `pdftotext`
  para os PDFs; API da Wikipédia para o texto dos verbetes; Wayback Machine para a
  Khan Academy, que serve um desafio anti-bot (HTTP 200 com página de desafio, sem
  conteúdo). Nada de resumo de terceiro como fonte de ordem.
- Toda afirmação de data ou feito histórico nesta nota saiu de uma página aberta
  nesta sessão. Onde a fonte não confirmava, o texto foi cortado (casos registrados
  na seção 11).
- Régua do projeto aplicada desde o começo, porque ela decide o desenho:
  `requires` é tarefa concreta que trava sem o bloco; `buildsOn` é ponte conceitual;
  no máximo 3 pais; uma raiz por campo (P8); faixa derivada da profundidade
  (0 a 2 elos = faixa 1; 3 a 7 = faixa 2; 8 ou mais = faixa 3); a faixa de um campo
  não pode cair ao longo da jornada (P7); dentro do campo, bloco de faixa 1 não pode
  aparecer depois de bloco de faixa 3 (P6).

## 2. As nove fontes: ordem canônica de cada uma

### 2.1 MIT 6.042, Mathematics for Computer Science (Lehman, Leighton, Meyer)

Ordem em uma linha: **provas → estruturas (conjuntos, funções, relações) → teoria dos
números → grafos → somas e assintótica → contagem → probabilidade → recorrências**.

O livro abre com a Parte I, Provas, e trata prova como o primeiro assunto do curso
(cap. 1, "What is a Proof?", com proposições, predicados, método axiomático, prova de
implicação, "se e somente se", casos e contradição; cap. 2, princípio da boa ordenação;
cap. 5, indução ordinária e forte). Os tipos de dados matemáticos (conjuntos, sequências,
funções, relações binárias, cardinalidade finita) vêm no cap. 4, **depois** da lógica
formal do cap. 3. A teoria dos números abre a Parte II, logo depois de "conjuntos
infinitos" e da parada, com divisibilidade, MDC, primos, teorema fundamental, aritmética
modular, inversos, Euler e RSA. Grafos ocupam quatro capítulos (dígrafos e ordens
parciais, redes, grafos simples, grafos planares). A Parte III, Contagem, começa por
**somas e assintótica** (cap. 14: somas de potências, produtos, somas duplas, notação
assintótica) e só então as regras de contagem (cap. 15: produto, divisão, subconjuntos,
sequências com repetição, casa dos pombos, inclusão-exclusão) e funções geratrizes
(cap. 16, com recorrências lineares). Probabilidade é a Parte IV inteira (17 a 21), e as
recorrências fecham o livro (cap. 22: Hanói, merge sort, recorrências lineares e de
divisão e conquista). A página de leituras do OCW confirma a mesma espinha em quatro
unidades: Unit 1 Proofs, Unit 2 Structures, Unit 3 Counting, Unit 4 Probability.
**Não há álgebra linear nem cálculo aplicado no curso**: a matemática contínua fica de fora.

### 2.2 Book of Proof (Richard Hammack, 3ª edição)

Ordem em uma linha: **conjuntos → lógica → contagem → provas (direta, contrapositiva,
contradição) → indução → relações, funções e cardinalidade**.

A Parte I (Fundamentos) traz 1 Conjuntos, 2 Lógica e 3 Contagem **antes** de qualquer
técnica de prova. Só então vêm as provas: Parte II com 4 Prova Direta, 5 Contrapositiva,
6 Contradição; Parte III com 7 Provas não condicionais, 8 Provas envolvendo conjuntos,
9 Desprova (contraexemplos) e 10 Indução Matemática (com indução forte, menor
contraexemplo, teorema fundamental da aritmética e Fibonacci). A Parte IV fecha com
11 Relações (incluindo classes de equivalência e inteiros módulo n), 12 Funções
(injetora, sobrejetora, casa dos pombos revisitada), 13 Provas no Cálculo (limites,
séries, continuidade) e 14 Cardinalidade (contáveis e incontáveis). Leitura de projeto:
contagem entra cedo porque o livro quer **treinar prova sobre contagem**; o cálculo
aparece só como terreno de prova; teoria dos números não tem capítulo próprio.

### 2.3 How to Prove It (Daniel Velleman, 3ª edição)

Ordem em uma linha: **lógica sentencial → lógica quantificacional → provas →
relações → funções → indução → teoria dos números → conjuntos infinitos**.

É o mais "lógica primeiro" dos três livros de prova: 1 Lógica Sentencial (conectivos,
tabelas verdade, variáveis e conjuntos, operações com conjuntos) e 2 Lógica
Quantificacional vêm antes de 3 Provas (estratégias, negações e condicionais,
quantificadores, conjunções e bicondicionais, disjunções, existência e unicidade).
4 Relações (pares ordenados, produto cartesiano, relações de ordem e de equivalência) e
5 Funções (injetora, sobrejetora, inversa, fechos) servem de terreno de treino. 6 Indução
Matemática (com recursão e indução forte) vem depois de funções, e 7 Teoria dos Números
(capítulo novo da 3ª edição: MDC, fatoração, aritmética modular, teorema de Euler,
criptografia de chave pública) só depois da indução. 8 Conjuntos Infinitos fecha.

### 2.4 Concrete Mathematics (Graham, Knuth, Patashnik)

Ordem em uma linha: **problemas recorrentes → somas → funções inteiras → teoria dos
números → coeficientes binomiais → números especiais (Fibonacci, Stirling, harmônicos) →
funções geratrizes → probabilidade discreta → assintótica**.

O livro não ensina prova, conjuntos, grafos nem álgebra linear: pressupõe maturidade e
começa pela matemática que o programador usa. Os capítulos confirmados no sumário:
1 Recurrent Problems (Hanói, linhas no plano, Josephus), 2 Sums, 3 Integer Functions,
4 Number Theory, 5 Binomial Coefficients, 6 Special Numbers, 7 Generating Functions,
8 Discrete Probability, 9 Asymptotics. A lista oficial de temas maiores na página de
Knuth repete a mesma ordem em palavras: sums, recurrences, integer functions, elementary
number theory, binomial coefficients, special numbers, generating functions, discrete
probability, asymptotic methods. Leitura de projeto: aqui a recorrência é objeto de
abertura e a assintótica fecha, porque o livro assume que você já sabe somar; é o espelho
do nosso caso, em que a notação assintótica precisa vir **antes** de resolver T(n).

### 2.5 Discrete Mathematics and Its Applications (Kenneth Rosen, 8ª edição)

Ordem em uma linha: **lógica e provas → conjuntos, funções, sequências, somas e
matrizes → algoritmos (crescimento e assintótica) → teoria dos números e criptografia →
indução e recursão → contagem → probabilidade discreta → contagem avançada (recorrências) →
relações → grafos → árvores → álgebra booleana → modelagem da computação**.

É a fonte que mais se parece com o atlas, e a que dá a pista mais forte sobre **assintótica
cedo**: no cap. 3, "Algorithms", o livro trata o crescimento de funções e a complexidade
de algoritmos, logo depois de lógica, provas, conjuntos e somas, e **antes** de teoria dos
números, indução e contagem. Somas e matrizes entram no cap. 2, junto com conjuntos e
funções. Recorrências aparecem duas vezes: no cap. 5 (indução e recursão) e no cap. 8
(técnicas avançadas de contagem, com resolução de recorrências), depois da probabilidade.

### 2.6 Mathematics for Machine Learning (Deisenroth, Faisal, Ong)

Ordem em uma linha: **álgebra linear → geometria analítica → decomposições de matriz →
cálculo vetorial → probabilidade e distribuições → otimização contínua**, e só então os
problemas centrais de ML (regressão linear, PCA, misturas gaussianas, SVM).

É a única das nove fontes em que álgebra linear **abre** a matemática e em que cálculo
vem antes de probabilidade. Leitura de projeto: é a evidência de que a ordem "álgebra
linear → cálculo → otimização" é a ordem natural do eixo de ML (e o C13 a cobra assim);
mas a probabilidade que o MML ensina é contínua (densidades, integrais), diferente da
probabilidade discreta que o nosso bloco entrega, e essa fatia contínua fica para onde
o C13 a cobra.

### 2.7 Teach Yourself CS (seção de matemática)

O guia lista nove temas em ordem, e matemática é o **quarto**: Programação, Arquitetura,
Algoritmos e Estruturas de Dados, **Matemática para CC**, Sistemas Operacionais, Redes,
Bancos de Dados, Linguagens e Compiladores, Sistemas Distribuídos. O livro indicado é
justamente o Mathematics for Computer Science, com as aulas do 6.042J do Leighton. Não
há ordem interna de assuntos: a fonte delega ao MIT. Leitura de projeto: é endosso de que
a matemática discreta do 6.042 é o padrão da área e de que ela corre **em paralelo** com
programação e algoritmos, exatamente a tagline do C1.

### 2.8 OSSU (Open Source Society University)

Core math, em ordem: **Cálculo 1A (diferenciação) → Cálculo 1B (integração) → Cálculo 1C
(sistemas de coordenadas e séries infinitas) → Mathematics for Computer Science**,
com a justificativa escrita na própria página: a matemática discreta é pré-requisito
e vizinha do estudo de algoritmos e estruturas de dados, e o cálculo "prepara" para a
discreta e desenvolve maturidade matemática. Nos tópicos cobertos do Core math estão
listados discrete mathematics, mathematical proofs, basic statistics, O-notation e
discrete probability. Advanced math (eletivo) traz Essence of Linear Algebra → Linear
Algebra → Introdução a Métodos Numéricos → Introdução à Lógica Formal (que exige
Teoria dos Conjuntos) → Probabilidade (que exige diferenciação e integração).
Leitura de projeto: o OSSU é a única fonte que põe cálculo **antes** da discreta, e o
faz por maturidade, não por dependência de uso; no atlas vale o inverso, porque o C3,
o C4, o C8 e o C10 cobram a discreta imediatamente e o cálculo só é cobrado no C13.

### 2.9 Khan Academy (trilha de matemática, sanity check)

Ordem dos cursos: Early math → Kindergarten → 1º ao 8º ano → **Arithmetic → Basic
geometry → Pre-algebra → Algebra basics → Algebra 1 → High school geometry → Algebra 2 →
Trigonometry → Statistics and probability → High school statistics → AP/College
Statistics → Precalculus → Differential Calculus → Integral Calculus → AP Calc AB/BC →
Calculus 1/2 → Multivariable calculus → Differential equations → Linear algebra**.
Três observações úteis: (a) estatística e probabilidade são um curso inteiro, colocado
no meio da trilha, entre álgebra 2 e pré-cálculo; (b) trigonometria é um curso inteiro
entre álgebra 2 e pré-cálculo, coisa que o nosso atlas não cobra em nenhum bloco;
(c) álgebra linear é o **último** curso da trilha, depois de cálculo multivariável e
equações diferenciais, o que é a ordem da matemática escolar, e não a ordem de quem
precisa de matrizes para ML e para GPU.

### 2.10 Matriz comparativa: onde cada assunto entra

Posição relativa dentro da fonte; "x" significa que o assunto não aparece.

| Assunto | MIT 6.042 | Book of Proof | How to Prove It | Concrete Math | Rosen | MML | OSSU | TYSCS | Khan |
|---|---|---|---|---|---|---|---|---|---|
| Provas | abre (Parte I, cap. 1 e 2) | cap. 4 a 9, depois de conjuntos, lógica e contagem | cap. 3, depois da lógica | x | cap. 1, junto com lógica | x | dentro do Math for CS | delega | x (fora da trilha de Math) |
| Conjuntos | cap. 4, depois da lógica | cap. 1, antes da lógica | dentro dos cap. 1 e 2 | x | cap. 2 | x | dentro do Math for CS | delega | 1º ao 8º ano, muito cedo |
| Indução | cap. 5, depois de prova e boa ordenação | cap. 10, depois das provas | cap. 6, depois de relações e funções | x | cap. 5, depois da teoria dos números | x | dentro do Math for CS | delega | x |
| Contagem | cap. 15, depois das somas | cap. 3, antes das provas | x | caps. 5 e 6, por binomiais | cap. 6, depois de indução | x | dentro do Math for CS | delega | dentro de Statistics and probability |
| Números | cap. 9, logo após a parte de provas | só congruência (cap. 5.2) | cap. 7, depois da indução | cap. 4 | cap. 4, antes da indução | x | dentro do Math for CS | delega | álgebra, muito cedo |
| Probabilidade | Parte IV (cap. 17 a 21), depois da contagem | x | x | cap. 8, depois de binomiais | cap. 7, depois da contagem | cap. 6, depois do cálculo vetorial | Core: dentro do Math for CS; Advanced: exige cálculo | delega | curso próprio, no meio da trilha |
| Álgebra linear | x | x | x | x | cap. 2 (matrizes básicas) | cap. 2, abre o livro | Advanced: Essence e Linear Algebra | delega | último curso da trilha |
| Cálculo | x | cap. 13, como terreno de prova | x | x (usa, não ensina) | x | cap. 5, antes de probabilidade e otimização | Core: 1A, 1B e 1C **antes** da discreta | delega | pré-cálculo em diante |
| Grafos | caps. 10 a 13, antes da contagem | x | x | x | caps. 10 e 11, depois de relações | x | Core: dentro de algoritmos | delega | x |
| Assintótica | cap. 14, junto com somas, antes da contagem | x | x | cap. 9, último do livro | cap. 3, muito cedo | x | "O-notation" nos tópicos do Core math | delega | x |
| Recorrências | cap. 22, último | x | cap. 6.3 (recursão, dentro da indução) | cap. 1, abre o livro | caps. 5 e 8 | x | dentro do Math for CS | delega | x |

## 3. Convergências e divergências entre as fontes

### 3.1 O que as fontes dizem em coro

1. **Lógica de predicados antes da prova estruturada**: Book of Proof põe Conjuntos (1)
   e Lógica (2) antes das provas (4 a 9); Velleman põe lógica (1 e 2) antes de provas (3);
   o 6.042 põe fórmulas lógicas no cap. 3 e usa prova desde o cap. 1, mas com predicados
   apresentados antes da indução (cap. 5).
2. **Indução depois de técnica de prova**: Book of Proof cap. 10, Velleman cap. 6,
   6.042 cap. 5, Rosen cap. 5. Nenhuma fonte ensina indução antes de prova direta.
3. **Contagem antes de probabilidade**: 6.042 (15 antes de 17), Rosen (6 antes de 7),
   Concrete Mathematics (5 e 6 antes de 8). A probabilidade discreta é contagem de casos
   igualmente prováveis mais uma medida.
4. **Teoria dos números perto das provas**: é a primeira aplicação séria em 6.042 (cap. 9),
   Velleman (cap. 7) e Concrete Mathematics (cap. 4), e a justificativa é sempre a mesma:
   dá exercício de prova com respostas verificáveis.
5. **Recorrências no fim** (com uma exceção): 6.042 cap. 22 (último), Rosen caps. 5 e 8
   (a resolução vem no fim), Concrete Mathematics cap. 1 (a exceção, que abre pelo
   problema e não pela técnica). Quem fecha com recorrência faz isso porque ela exige
   somas e notação de crescimento antes.
6. **Grafos contam como estrutura discreta aplicada**, depois de conjuntos e relações:
   6.042 (após relações e ordens parciais), Rosen (caps. 10 e 11, depois de relações).

### 3.2 Onde as fontes divergem (e o que vale para o atlas)

1. **Provas antes ou depois de conjuntos.** O 6.042 abre por prova; Hammack quer
   conjuntos, lógica e contagem antes; Velleman quer lógica antes. Para o atlas: o C0 já
   entregou proposições e conectivos, então o C1 continua com predicados e
   quantificadores (bloco 6) e em seguida a prova (bloco 7). Conjuntos vêm depois da
   lógica (bloco 8), na ordem do 6.042, porque a definição de conjunto se escreve com
   quantificadores.
2. **Assintótica em três lugares diferentes**: junto com somas (6.042 cap. 14), dentro de
   algoritmos (Rosen cap. 3), no fim do livro (Concrete Mathematics cap. 9). Para o atlas:
   bloco próprio, quase no fim do C1, porque o C2 (`estruturas-essenciais`) a cobra na
   porta de entrada e o C3 a cobra em quatro blocos.
3. **Cálculo antes ou depois da discreta**: OSSU põe Cálculo 1A a 1C antes; Khan põe
   cálculo no fim da trilha; 6.042 e Book of Proof não têm cálculo aplicado; MML tem
   cálculo depois de álgebra linear. Para o atlas: discreta primeiro, cálculo no fim
   (`calculo-otimizacao`), porque o uso imediato é o C13 (ML) e não o contrário.
4. **Álgebra linear cedo ou tarde**: MML abre por ela; Khan a joga para o último curso;
   OSSU a deixa para as eletivas avançadas. Para o atlas: no fim do C1, antes do cálculo,
   porque o C13 cobra matrizes (deep learning, embeddings, GPU) e o MML confirma a ordem
   álgebra linear → cálculo → otimização.
5. **Recorrências primeiro ou por último**: Concrete Mathematics abre; 6.042 e Rosen
   fecham. Para o atlas: fechar, porque o enunciado do teorema mestre é escrito em O e
   Θ, então a notação de crescimento precisa vir antes.

## 4. O que o restante do atlas cobra do C1

Levantamento feito em `data/requires.json` e nos textos `buildsOn` de cada bloco.

| Bloco do C1 | Quem cobra | Tipo de aresta | O que a cobrança exige |
|---|---|---|---|
| `big-o` | `estruturas-essenciais` (C2); `ordenacao-grafos`, `hash-dinamica`, `dp-greedy` (C3); `indices-otimizacao` (C7); `complexidade-pnp` (C10) | requires (5 arestas) | comparar soluções sem rodar, pior caso, classes de crescimento |
| `logica-e-quantificadores` (hoje `logica-discreta`) | `algebra-booleana` (C4); `automatos` (C8); `computabilidade` (C10) | requires (3 arestas) | predicados, quantificadores, equivalência, inferência válida |
| `inducao-e-recursao` (hoje `combinatoria-inducao`) | `recursao` (C3) | requires (1 aresta) | provar por indução base mais passo, definição recursiva |
| `grafos-intro` | `coloracao-grafos` (C3); `busca-planejamento` (C13) | requires e buildsOn | vértice, aresta, caminho, conectividade, árvore, grafo como decisão |
| `teoria-numeros` | `cripto-simetrica` (C12) | buildsOn declarado ("aplica a teoria-numeros") | divisibilidade, MDC, primos, aritmética modular, inversos |
| `prob-estatistica` | `ia-ml` e `ml-probabilistico` (C13); `regressao-validacao` (buildsOn) | requires (2 arestas) | incerteza, distribuições, esperança, amostragem, viés |
| `algebra-linear` | `deep-learning` (C13); e o texto de `otimizacao-ml` | requires (1 aresta) | vetor, matriz,autovalor, transformação |
| `calculo-otimizacao` | `ml-classico` e `otimizacao-ml` (C13); `regressao-validacao` (buildsOn) | requires (2 arestas) | derivada, gradiente, regra da cadeia, descida |
| `somas-e-series` (novo) | `big-o` e `recorrencias-divide-conquer` (interno); probabilidade (interno) | interno | somatório, produtos, séries geométricas, estimativa de somas |
| `contagem-e-combinatoria` (novo) | `prob-estatistica` (interno) | interno | contar sem enumerar, binomiais, casa dos pombos |
| `provas-e-contraexemplos` (novo) | `inducao-e-recursao` (interno) | interno | prova direta, contrapositiva, contradição, contraexemplo |
| `recorrencias-divide-conquer` (novo) | `ordenacao-grafos` e `dp-greedy` (C3, buildsOn) | interno | montar e resolver T(n) antes de medir |
| `fracoes-razoes-porcentagem`, `potencias-raizes-logaritmos`, `algebra-basica`, `funcoes-e-graficos` | internos, mais o uso em C13 (taxas, escalas, log) | interno | comparar, crescer, resolver, relacionar |

Notas de cobrança que importam para a ordem: o C2 abre logo depois do C1 e já pede
`big-o`; o C3 pede `recursao` (isto é, indução) antes mesmo de `dp-greedy`; o C4, o C8 e
o C10 pedem lógica; o C13 pede probabilidade, álgebra linear e cálculo. Ou seja: o fim do
C1 tem que entregar `big-o` e `recorrencias-divide-conquer`, e o meio tem que entregar
lógica, indução e contagem.

## 5. O teto de profundidade que o lint impõe

O lint do projeto (`tools/lint_requires.py`, espelhado em
`src/lib/requires-policy.test.ts`) deriva faixa da profundidade: 0 a 2 elos é faixa 1,
3 a 7 é faixa 2, 8 ou mais é faixa 3. Três consequências medidas nesta sessão:

1. **Preço da cadeia linear**: hoje o C1 tem uma corrente
   `fracoes → potencias → algebra → funcoes → notacao → ... → grafos` que empurra
   `grafos-intro` para a profundidade 7, no limite do campo. Uma corrente um elo mais
   longa estoura para faixa 3.
2. **`big-o` não pode passar de 6**: `estruturas-essenciais` (C2) depende de `big-o` e
   precisa ficar em profundidade até 7 (faixa 2 do C2 tem blocos de faixa 1 depois dela;
   se ela virar faixa 3, cai em P6). Simulei os três cenários: com `big-o` em 5 ou 6 o
   lint passa, e com `big-o` em 7 o lint acusa três violações (o C1 e o C2 inteiros sobem
   para faixa 3 e os blocos de faixa 1 do C2 invertem com a faixa 3).
3. **Armadilha latente no C13**: a ordem atual do C13 tem três blocos de faixa 1
   (`nlp-classico`, `embeddings-palavras`, `tokenizacao-bpe`) depois de blocos de faixa 3.
   Hoje isso passa porque `ia-ml` e `ml-classico` estão em faixa 2. Qualquer C1 que ensine
   probabilidade **depois** de contagem sobe essas duas para faixa 3 e o P6 acusa (medido:
   três violações, uma por bloco). O conserto, com duas saídas verificadas, está na
   seção 8.5.

Regra de desenho que adotei por causa disso: cascata curta no comando (`fracoes` →
`potencias` → `algebra` → `funcoes`), e daí em diante **arbusto**, com cada bloco
apontando para dois ou três pais que já existem e ninguém reabrindo a corrente.

## 6. Veredito bloco a bloco dos 15 atuais

| Bloco atual | Veredito | Vira | Justificativa em uma linha |
|---|---|---|---|
| `fracoes-porcentagem` | renomear e ampliar | `fracoes-razoes-porcentagem` | a fonte (Khan 6º e 7º ano, "ratios, rates, percentages" e "rates and proportional relationships") ensina razão e taxa junto com fração; e o código cobra taxa, percentil e variação |
| `potencias-raizes` | renomear e ampliar | `potencias-raizes-logaritmos` | log é a pergunta inversa da potência e é o que o atlas cobra (log n, escalas log, bits por símbolo); hoje o bloco não ensina log |
| `algebra-basica` | manter | igual | escopo certo (letra, equação, isolamento) e é o pai natural de funções e álgebra linear |
| `funcoes-e-graficos` | manter, com dívida | igual | a máquina entrada e saída mais as famílias de curva é o pré-requisito real do big-o e do cálculo; falta explicitar escala log e família periódica |
| `notacao-matematica` | remover (dissolver) | nenhum | nenhuma das nove fontes tem unidade de "notação"; o 6.042 e o Hammack ensinam notação dentro de cada assunto. Hoje o bloco só existe para alimentar `big-o` (único consumidor), o que é artefato de grafo |
| `logica-discreta` | renomear e encolher | `logica-e-quantificadores` | o escopo real passa a ser predicados, quantificadores, equivalência e inferência; conjuntos saem para o bloco próprio e indução para o bloco de indução |
| `conjuntos-funcoes` | renomear e ampliar | `conjuntos-relacoes-funcoes` | relações são cobradas de verdade (modelagem relacional no C7, aresta de grafo, equivalência modular); o nome atual esconde isso |
| `teoria-numeros` | manter | igual | é a fonte da aritmética modular que o C12 aplica; fica no fim do ramo discreto, depois de prova e contagem |
| `prob-estatistica` | manter, com dívida | igual | descritiva mais probabilidade é o que o C13 cobra; falta amarrar contagem e somas como pais e explicitar amostragem |
| `algebra-linear` | manter | igual | o MML confirma que ela abre o eixo de ML, e o C13 cobra matriz e autovalor |
| `calculo-otimizacao` | manter | igual | derivada, gradiente e descida é exatamente a cobrança do C13, na ordem do MML |
| `combinatoria-inducao` | dividir | `inducao-e-recursao` mais `contagem-e-combinatoria` | são duas habilidades e duas cobranças: indução destrava `recursao` (C3); contagem destrava probabilidade. Todas as fontes as separam em capítulos distintos |
| `recorrencias-series` | dividir e dissolver | `somas-e-series`, `inducao-e-recursao` e `recorrencias-divide-conquer` | séries e somatórios pertencem à notação de somas, indução forte pertence à indução, e T(n) mais teorema mestre é bloco próprio no fim, com `big-o` como pai |
| `grafos-intro` | manter, com pais novos | igual | o conteúdo está certo, os pais não: hoje depende de `recorrencias-series`, que é artefato; o honesto é conjuntos mais indução (árvore se prova por indução) |
| `big-o` | manter, com pais novos e posição nova | igual | continua sendo a entrega central para o C2; os pais passam a ser somas, lógica e funções, e ele vai para o fim do campo, imediatamente antes das recorrências |

## 7. As perguntas em aberto, respondidas com fonte

1. **Provas viram bloco próprio?** Sim. Book of Proof dedica quatro capítulos inteiros
   (4 a 9) e o 6.042 abre o livro por prova e boa ordenação. No atlas, o bloco é o que
   separa "saber a regra" de "saber que a regra vale para toda entrada", que é o que o C3
   (`recursao`, correção de algoritmo) e o C10 (indecidibilidade) cobram.
2. **Indução se separa de combinatória?** Sim, e com dois blocos distintos:
   `inducao-e-recursao` (indução fraca, forte, boa ordenação, definição recursiva,
   indução estrutural) e `contagem-e-combinatoria` (produto, soma, permutação, combinação,
   binômio, casa dos pombos, inclusão-exclusão). As fontes as separam (Hammack cap. 3
   contra cap. 10; Rosen cap. 6 contra cap. 5) e as cobranças no atlas são diferentes:
   indução destrava `recursao` (C3); contagem destrava a probabilidade.
3. **Frações e potências ficam como revisão ou fundem?** Nem uma coisa nem outra. São
   três blocos com papéis distintos, na ordem em que as fontes escolares os apresentam
   (Khan: Arithmetic, Pre-algebra, Algebra basics, Algebra 1): comparar (fração, razão,
   porcentagem), crescer (potência, raiz, log) e resolver (letra, equação). Também não são
   revisão: o C0 só entregou o piso aritmético (`numeros-e-operacoes`: quatro operações,
   ordem, estimativa, negativos), sem fração, razão, porcentagem, potência nem log.
4. **`notacao-matematica` sobrevive?** Não. O conteúdo se reparte: somatório, produto e
   índices para `somas-e-series`; quantificadores para `logica-e-quantificadores`;
   pertinência, subconjunto e produto cartesiano para `conjuntos-relacoes-funcoes`.
   O argumento de ordem é forte: o 6.042 ensina notação de somatório no capítulo de somas
   e notação de conjunto no capítulo de tipos de dados, nunca em unidade separada.
5. **Entra estatística descritiva?** Sim, dentro de `prob-estatistica` (bloco 13), e não
   como bloco novo. Evidência: o OSSU lista "basic statistics" nos tópicos do Core math;
   a Khan tem um curso inteiro de estatística no meio da trilha; e o C13 cobra amostragem,
   validação e viés (`regressao-validacao`, `ia-ml`). Ordem interna: descritiva e
   amostragem primeiro, probabilidade depois, porque a descritiva não precisa de axioma
   e paga dividendos imediatos em benchmark e dashboard.
6. **Entra trigonometria básica?** Não vira bloco. No atlas inteiro, seno e cosseno
   aparecem em quatro lugares, sempre como família de função, rotação ou decomposição:
   `funcoes-e-graficos` (família periódica), `algebra-linear` (matriz de rotação),
   `sinais-analogico-digital` (Fourier, na linha do tempo do próprio bloco) e
   `amostragem-quantizacao`. Nenhum bloco cobra identidade trigonométrica, lei dos senos
   ou resolução de triângulo. A Khan dedica um curso inteiro ao assunto, mas a trilha dela
   é escolar, não a de quem precisa de matrizes e probabilidade.
7. **Entra teoria da informação no C1?** Não. Entropia e limite de Shannon já são
   ensinados onde são cobrados: `compressao-intro` (C4) conta a história de Shannon 1948
   e a entropia como piso, e `criptografia-informacao` (C10) trata sigilo e segredo.
   O que o C1 deve entregar são os insumos: logaritmo (bloco 2), contagem (bloco 10) e
   probabilidade (bloco 13). Fica registrado o pré-requisito caso o dono queira um bloco
   de informação um dia: potências e log mais contagem mais probabilidade.

## 8. Proposta final: 17 blocos

### 8.1 A ordem, com a justificativa bottom-up

O campo tem três movimentos, na ordem em que a matemática vai sendo cobrada pelo código:

**Movimento 1, a linguagem das grandezas (blocos 1 a 5).** O C0 deixou o estudante
somando, estimando e lendo binário. Antes de qualquer rigor, ele precisa das três
operações mentais do dia a dia do programador: comparar (fração, razão, taxa, percentual),
crescer (potência, raiz, logaritmo, notação científica) e resolver (letra, equação,
desigualdade, fórmula). Funções fecha o movimento ao juntar as duas primeiras numa máquina
de entrada e saída com famílias de curva. Somas e séries transforma "somar muitos termos"
em objeto manipulável (somatório, produto, progressão, série geométrica), que é a
ferramenta que o fim do campo vai cobrar.

**Movimento 2, o rigor discreto (blocos 6 a 13).** Aqui entra a parte que sustenta o resto
do atlas: lógica de predicados e quantificadores, prova e contraexemplo, conjuntos,
relações e funções, indução e recursão, contagem, teoria dos números, grafos e, por
último, probabilidade e estatística. A ordem dentro do movimento não é arbitrária: prova
precisa de quantificador; indução precisa de prova e de definição recursiva; contagem
precisa de conjuntos (subconjuntos, produto cartesiano); teoria dos números precisa de
indução (teorema fundamental) e de contagem (unidades módulo n); grafos precisa de
relações (aresta é par ordenado) e de indução (toda árvore se prova por indução);
probabilidade precisa de contagem (casos igualmente prováveis) e de somas (esperança).

**Movimento 3, as ferramentas que o código cobra (blocos 14 a 17).** Álgebra linear e
cálculo fecham o eixo de ML na ordem que o MML confirma (álgebra linear, depois cálculo,
depois otimização). E o campo termina com os dois blocos que o C2 e o C3 pedem na porta:
`big-o` (preço do algoritmo) e `recorrencias-divide-conquer` (preço do algoritmo que se
chama). O `big-o` vem antes da recorrência de propósito: o enunciado do teorema mestre é
escrito em O e Θ, ordem que o 6.042 (cap. 14 antes do 22) e o Rosen (cap. 3 antes do 8)
também usam.

### 8.2 Os 17 blocos

Ordem, identificador sugerido, nome, o que entrega, de que fonte vem e o que destrava.

**1. `fracoes-razoes-porcentagem`** (raiz do campo)
Entrega: fração, decimal e porcentagem como três escritas do mesmo número; razão, taxa
e proporção; regra de três; variação percentual; arredondamento e o que fazer quando a
divisão não dá exato.
Fonte: Khan (6º e 7º ano, valores, taxas e porcentagens); Book of Proof não trata;
conferência de que o assunto é pré-requisito escolar em OSSU (high school math) e no
MML.
Destrava: o bloco 2 do próprio campo; toda conta de taxa e percentual que aparece em
medição e em ML.

**2. `potencias-raizes-logaritmos`**
Entrega: potência como multiplicação repetida e suas leis; raiz como inversa; notação
científica; logaritmo como "quantas vezes multiplicou", com as leis de log e a leitura
de escala logarítmica.
Fonte: Khan (expoentes, radicais e logaritmos em Algebra 2); 6.042 cap. 14 (somas e
assintótica usam log); Concrete Mathematics cap. 9 (assintótica).
Destrava: `somas-e-series`, `big-o` (log n), `recorrencias-divide-conquer`, e, mais
tarde, bits por símbolo e entropia.

**3. `algebra-basica`**
Entrega: incógnita, expressão, termo; a balança da igualdade e o isolamento de variável;
desigualdades; sistemas pequenos; substituição em fórmulas.
Fonte: Khan (Pre-algebra e Algebra 1); Rosen cap. 2 (estruturas básicas incluem somas
e matrizes a partir de álgebra elementar).
Destrava: `funcoes-e-graficos`, `algebra-linear`, `calculo-otimizacao` e qualquer
rearranjo de fórmula no resto do atlas.

**4. `funcoes-e-graficos`**
Entrega: função como máquina de entrada e saída, domínio e imagem, composição e inversa;
plano cartesiano; famílias de curva (linear, quadrática, exponencial, logarítmica,
periódica) e o que cada formato de gráfico esconde; escala linear contra logarítmica.
Fonte: Velleman cap. 5 (funções, injetora e sobrejetora), 6.042 cap. 4 (funções como tipo
de dado), Khan (Algebra 1, Algebra 2 e pré-cálculo).
Destrava: `somas-e-series`, `big-o`, `algebra-linear` e `calculo-otimizacao`; e a leitura
de gráfico de desempenho em qualquer campo.

**5. `somas-e-series`** (novo; absorve a parte de somatório de `notacao-matematica` e a
parte de séries de `recorrencias-series`)
Entrega: notação de somatório e produtório, índices e limites; linearidade; progressão
aritmética e geométrica; soma de potências; série geométrica finita e infinita;
harmônica e por que diverge; estimativa de somas.
Fonte: 6.042 cap. 14 (Sums and Asymptotics); Concrete Mathematics cap. 2 (Sums) e
cap. 3 (Integer Functions); Rosen cap. 2 (Sequences and Sums); Book of Proof cap. 13.8
(séries como terreno de prova).
Destrava: `big-o` (somar o custo de laços), `recorrencias-divide-conquer` (solução
fechada) e a esperança matemática em `prob-estatistica`.

**6. `logica-e-quantificadores`** (era `logica-discreta`, encolhido)
Entrega: revisão de proposição e conectivo; predicado e variável; quantificador universal
e existencial, negação de quantificador; equivalência lógica e leis; inferência válida;
quadro de prova (hipótese, tese); ponte com condição, invariante e especificação booleana.
Fonte: Velleman caps. 1 e 2; 6.042 cap. 3 (fórmulas lógicas, incluindo o problema SAT e
fórmulas de predicado); Book of Proof cap. 2; Rosen cap. 1.
Destrava: `algebra-booleana` (C4), `automatos` (C8), `computabilidade` (C10), e o
`provas-e-contraexemplos` aqui dentro.

**7. `provas-e-contraexemplos`** (novo)
Entrega: o que é uma prova e por que ela vale para toda instância; prova direta,
contrapositiva, por contradição e por casos; contraexemplo e desprova; prova de
existência e de unicidade; prova de igualdade de conjuntos; panorama de prova assistida
por computador.
Fonte: Book of Proof caps. 4 a 9; Velleman cap. 3; 6.042 caps. 1 e 2.
Destrava: `inducao-e-recursao` e, mais tarde, correção e terminação em C3 e
impossibilidade em C10. É o bloco que faz o `requires` de recursão ter sentido.

**8. `conjuntos-relacoes-funcoes`** (era `conjuntos-funcoes`, ampliado)
Entrega: conjunto, pertinência, subconjunto, operações, produto cartesiano, potência de
conjunto; relação e suas propriedades; relação de equivalência e de ordem; função como
caso especial de relação (injetora, sobrejetora, composição, inversa); cardinalidade
finita e contagem de subconjuntos.
Fonte: Book of Proof caps. 1, 11 e 12; 6.042 cap. 4 (tipos de dados matemáticos) e
cap. 10 (relações de ordem e equivalência); Rosen caps. 2 e 9; Velleman caps. 4 e 5.
Destrava: `contagem-e-combinatoria` (subconjuntos e produto cartesiano), `teoria-numeros`
(classes de equivalência módulo n), `grafos-intro` (aresta é par ordenado), e, mais
tarde, `modelagem` (C7), `automatos` (C8) e `interpretadores-ast` (C8).

**9. `inducao-e-recursao`**
Entrega: indução fraca e forte; princípio da boa ordenação e menor contraexemplo;
definição recursiva e indução estrutural; exemplos canônicos (soma dos ímpares, Fibonacci,
torres de Hanói, corretude de um laço).
Fonte: Book of Proof cap. 10; Velleman cap. 6 (com recursão e fechos); 6.042 cap. 5
(indução) e cap. 7 (tipos de dados recursivos, com indução estrutural); Rosen cap. 5.
Destrava: `recursao` (C3), `teoria-numeros` (teorema fundamental), `grafos-intro`
(propriedades de árvore) e `recorrencias-divide-conquer`.

**10. `contagem-e-combinatoria`**
Entrega: princípios de produto e de soma; permutação e combinação; coeficiente binomial
e triângulo de Pascal; casa dos pombos; inclusão-exclusão; contagem dupla; contar
caminhos e contar strings.
Fonte: Book of Proof cap. 3; 6.042 cap. 15 (Cardinality Rules); Rosen cap. 6;
Concrete Mathematics caps. 5 e 6 (coeficientes binomiais e números especiais).
Destrava: `prob-estatistica` (casos igualmente prováveis), `teoria-numeros` (contagem de
unidades para Euler) e, mais tarde, contagem de estados e de possibilidades em C10 e C12.

**11. `teoria-numeros`**
Entrega: divisibilidade e divisão com resto; MDC e algoritmo de Euclides; primos,
crivo e teorema fundamental da aritmética; aritmética modular e relógio; inverso
multiplicativo; teoremas de Euler e Fermat; RSA como leitura de chegada.
Fonte: 6.042 cap. 9 (divisibilidade até RSA, com Turing no meio do capítulo);
Concrete Mathematics cap. 4; Velleman cap. 7 (com criptografia de chave pública);
Rosen cap. 4.
Destrava: `cripto-simetrica` (C12), hashing e checksum em C4, e o discurso de
complexidade de fatoração em C10.

**12. `grafos-intro`**
Entrega: vértice, aresta, grau, caminho e ciclo; conectividade e componentes; árvore,
grafo acíclico dirigido e ordenação topológica; representação (lista de adjacência e
matriz); coloração como primeiro problema de otimização em grafo; passeio de Euler.
Fonte: 6.042 caps. 10 a 13 (dígrafos, ordens parciais, grafos simples, planares);
Rosen caps. 10 e 11; Concrete Mathematics cap. 1 (problemas recorrentes em grafo).
Destrava: `coloracao-grafos` (C3), `busca-planejamento` (C13), planos de consulta em C7
e topologia de rede em C11.

**13. `prob-estatistica`**
Entrega: estatística descritiva (tendência central, dispersão, percentis, histograma,
correlação não é causa) e amostragem com viés; depois probabilidade (espaço amostral,
evento, probabilidade condicional, independência, regra de Bayes); variável aleatória,
esperança e variância; lei dos grandes números como ideia.
Fonte: 6.042 Parte IV (cap. 17 a 21); Rosen cap. 7 (probabilidade discreta);
Concrete Mathematics cap. 8; OSSU (basic statistics nos tópicos do Core math);
Khan (Statistics and probability).
Destrava: `ia-ml` e `ml-probabilistico` (C13), validação e amostragem em C13, além do
bom uso de medição e de teste A/B.

**14. `algebra-linear`**
Entrega: vetor, espaço e combinação linear; matriz como tabela e como transformação;
produto matriz-vetor e matriz-matriz; sistema linear e eliminação; determinante como
volume e como teste de invertibilidade; autovalor e autovetor; ortogonalidade, projeção
e a ideia de decomposição (SVD).
Fonte: MML cap. 2 (Linear Algebra) e caps. 3 e 4 (geometria analítica e decomposições);
Rosen cap. 2 (matrizes, no nível básico); OSSU Advanced math (Essence of Linear Algebra
e Linear Algebra).
Destrava: `deep-learning` (C13), `otimizacao-ml` (C13), operações de matriz no C4b e no
C13 de GPU, e a representação de imagens e grafos como matriz.

**15. `calculo-otimizacao`**
Entrega: taxa de variação e a ideia de limite; derivada e regras; derivada parcial,
gradiente e regra da cadeia; máximo e mínimo e o papel da convexidade; descida de
gradiente e taxa de aprendizado; integral como área e como soma, em noção.
Fonte: MML cap. 5 (Vector Calculus) e cap. 7 (Continuous Optimization); Rosen cap. 3
(análise de algoritmos usa soma e limite, em noção).
Destrava: `ml-classico`, `otimizacao-ml` e `regressao-validacao` (C13), e a leitura de
métrica de desempenho no resto do atlas.

**16. `big-o`**
Entrega: crescimento de função; pior caso e a constante esquecida; definição de O, Ω e Θ
com os quantificadores; classes comuns (constante, log, linear, n log n, quadrática,
exponencial); como somar e multiplicar o custo de laços e de chamadas; medir contra
estimar.
Fonte: 6.042 cap. 14.7 (Asymptotic Notation); Rosen cap. 3 (crescimento de funções e
complexidade de algoritmos); Concrete Mathematics cap. 9 (Asymptotics).
Destrava: `estruturas-essenciais` (C2), `ordenacao-grafos`, `hash-dinamica` e `dp-greedy`
(C3), `indices-otimizacao` (C7) e `complexidade-pnp` (C10). É o bloco de fecho do campo.

**17. `recorrencias-divide-conquer`**
Entrega: custo de um algoritmo recursivo como T(n); expansão e substituição; árvore de
recursão; teorema mestre (enunciado e uso); exemplos resolvidos (busca binária, merge
sort, torres de Hanói); quando a recursão compensa contra a iteração.
Fonte: 6.042 cap. 22 (Recurrences, com Hanói e merge sort); Concrete Mathematics cap. 1
(problemas recorrentes); Rosen cap. 8 (resolução de recorrências).
Destrava: análise de ordenação e de divisão e conquista no C3, recorrências de subproblema
em `dp-greedy` (C3) e o uso de memoização em `recursao` (C3).

### 8.3 Arestas de `requires` sugeridas

Ordem do campo na tabela, com os pais na ordem em que aparecem no campo.

| # | Bloco | requires (máximo 3) | Por que cada pai é tarefa concreta |
|---|---|---|---|
| 1 | `fracoes-razoes-porcentagem` | (raiz) | é a porta do campo, e o C0 parou antes de razão e fração |
| 2 | `potencias-raizes-logaritmos` | `fracoes-razoes-porcentagem` | expoente fracionário é fração, e taxa de crescimento se compara em percentual |
| 3 | `algebra-basica` | `potencias-raizes-logaritmos` | resolver equação exige manipular potência e raiz em fórmulas |
| 4 | `funcoes-e-graficos` | `algebra-basica` | a função é escrita como equação e desenhada a partir dela |
| 5 | `somas-e-series` | `algebra-basica`, `funcoes-e-graficos` | somatório se manipula com álgebra e os termos são funções do índice |
| 6 | `logica-e-quantificadores` | `proposicoes-e-conectivos` (C0) | o C0 entregou conectivos e tabela verdade; aqui entram predicado e quantificador |
| 7 | `provas-e-contraexemplos` | `logica-e-quantificadores` | prova é dedução a partir de quantificadores e equivalências |
| 8 | `conjuntos-relacoes-funcoes` | `logica-e-quantificadores`, `funcoes-e-graficos` | definir conjunto exige quantificador; relação e função formalizam a função de gráfico |
| 9 | `inducao-e-recursao` | `provas-e-contraexemplos`, `conjuntos-relacoes-funcoes` | indução é técnica de prova e a indução estrutural roda sobre conjuntos definidos recursivamente |
| 10 | `contagem-e-combinatoria` | `conjuntos-relacoes-funcoes` | contar subconjunto, produto cartesiano e função é contar sobre conjuntos |
| 11 | `teoria-numeros` | `inducao-e-recursao`, `contagem-e-combinatoria` | o teorema fundamental se prova por indução forte e Euler conta unidades módulo n |
| 12 | `grafos-intro` | `conjuntos-relacoes-funcoes`, `inducao-e-recursao` | aresta é par ordenado e propriedade de árvore se prova por indução |
| 13 | `prob-estatistica` | `contagem-e-combinatoria`, `somas-e-series` | probabilidade discreta é contagem de casos e esperança é somatório |
| 14 | `algebra-linear` | `algebra-basica`, `funcoes-e-graficos` | matriz é sistema de equações e transformação é função |
| 15 | `calculo-otimizacao` | `algebra-linear`, `funcoes-e-graficos` | gradiente é vetor e derivada se lê na curva da função |
| 16 | `big-o` | `somas-e-series`, `logica-e-quantificadores`, `funcoes-e-graficos` | somar custo de laço é somatório; a definição de O é quantificada; as classes são famílias de função |
| 17 | `recorrencias-divide-conquer` | `inducao-e-recursao`, `big-o` | a recorrência vem de definição recursiva e o alvo da solução é uma classe de Θ |

### 8.4 Profundidade e faixa resultantes (com prova de lint)

Simulação feita em cópia local de `data/curriculum.pt.json` e `data/requires.json`,
chamando a mesma função de validação do `tools/lint_requires.py`.

| # | Bloco | profundidade | faixa |
|---|---|---|---|
| 1 | `fracoes-razoes-porcentagem` | 0 | 1 |
| 2 | `potencias-raizes-logaritmos` | 1 | 1 |
| 3 | `algebra-basica` | 2 | 1 |
| 4 | `funcoes-e-graficos` | 3 | 2 |
| 5 | `somas-e-series` | 4 | 2 |
| 6 | `logica-e-quantificadores` | 4 | 2 |
| 7 | `provas-e-contraexemplos` | 5 | 2 |
| 8 | `conjuntos-relacoes-funcoes` | 5 | 2 |
| 9 | `inducao-e-recursao` | 6 | 2 |
| 10 | `contagem-e-combinatoria` | 6 | 2 |
| 11 | `teoria-numeros` | 7 | 2 |
| 12 | `grafos-intro` | 7 | 2 |
| 13 | `prob-estatistica` | 7 | 2 |
| 14 | `algebra-linear` | 4 | 2 |
| 15 | `calculo-otimizacao` | 5 | 2 |
| 16 | `big-o` | 5 | 2 |
| 17 | `recorrencias-divide-conquer` | 7 | 2 |

Resultado: máximo 7, faixa do C1 continua 2 (nenhum campo da escada muda de faixa),
e `big-o` em 5, o que mantém `estruturas-essenciais` (C2) em profundidade 6 e todo o
resto do atlas intacto. Com os ajustes da seção 8.5 aplicados, o lint responde
"0 violações" (P1 a P8) para os 290 blocos.

Efeito colateral medido nos vizinhos (proposta contra o atlas de hoje): `recursao` (C3)
sobe de 6 para 7 elos e mantém faixa 2; `dp-greedy` (C3) sobe de 7 para 8 e vira faixa 3;
`paradigmas` (C8) sobe de 7 para 8 (faixa 3) e mais seis blocos do C8 sobem um elo mantendo
a faixa; dois blocos do C10 descem de 3 para 2 (`np-completude` e `criptografia-informacao`,
porque trocam a lógica antiga, de profundidade maior, por `logica-e-quantificadores`);
e a abertura do C13 sobe para faixa 3, que é o motivo do conserto da seção 8.5. A escada
de faixas dos campos sai idêntica à de hoje (C1 2, C2 2, C14 2, C3 a C15 em 3), e nenhuma
regra quebra.

### 8.5 Ajustes fora do C1 (obrigatórios e opcionais)

**Obrigatório, remapeamento de consumidores** (quatro arestas, todas em
`data/requires.json`):

| Consumidor | Campo | Aresta hoje | Aresta nova |
|---|---|---|---|
| `recursao` | C3 | `combinatoria-inducao` | `inducao-e-recursao` |
| `algebra-booleana` | C4 | `logica-discreta` | `logica-e-quantificadores` |
| `automatos` | C8 | `logica-discreta` | `logica-e-quantificadores` |
| `computabilidade` | C10 | `logica-discreta` | `logica-e-quantificadores` |

**Obrigatório, conserto latente no C13**: com `prob-estatistica` em profundidade 7,
`ia-ml` e `ml-classico` sobem para faixa 3 e os três blocos de faixa 1 do C13
(`nlp-classico`, `embeddings-palavras`, `tokenizacao-bpe`) passam a violar P6 (três
violações, medido). Duas saídas verificadas, ambas fechando o lint em 0 violações:
(a) **preferida**: `nlp-classico` ganha `estruturas-essenciais` (C2) como pai, o que é
honesto porque o bloco mexe com tokens e strings, e as três violações caem (as três
faixas sobem para 2 e 3, e nenhum bloco de faixa 1 fica depois de faixa 3); (b) mover os
três blocos para o início do C13, antes de `ia-ml`, sem mexer em `requires`. A variante
"nlp-classico ganha `ia-ml`" também foi simulada e também passa, mas é mais pesada
(empurra o bloco para profundidade 9) e diz menos. Se o dono preferir não tocar no C13
agora, existe ainda a saída de manter `prob-estatistica` com pai único (`somas-e-series`,
profundidade 5) e a contagem apenas em `buildsOn`, também verificada.

**Opcional, dois endurecimentos** (verificados na mesma simulação; nenhum muda a faixa
máxima do campo):
`cripto-simetrica` (C12) pode ganhar `teoria-numeros` como pai em vez de só citá-lo em
`buildsOn` (o bloco sai de faixa 2 para 3, e a faixa máxima do C12 não muda);
`busca-planejamento` (C13) pode ganhar `grafos-intro` como pai pelo mesmo motivo
(a profundidade do bloco não muda, fica 9).

**Textos a atualizar**: os nomes antigos aparecem em prosa dentro dos dados (por exemplo,
o `buildsOn` de `algebra-booleana` diz "conjuntos-funcoes com só 2 valores"). Contagem de
ocorrências por identificador, só em `data/` e `src/lib/`: os quatro renomeados somam 122
(`logica-discreta` 54, `conjuntos-funcoes` 32, `fracoes-porcentagem` 18,
`potencias-raizes` 18) e os três dissolvidos somam 59 (`combinatoria-inducao` 23,
`notacao-matematica` 18, `recorrencias-series` 18), num total de 181 menções a limpar.
Sugestão de execução igual à do C0: um commit estrutural com scrub completo mais gates,
e depois a curadoria bloco a bloco.

### 8.6 O que fica de fora, de propósito

- **Conjuntos infinitos e diagonalização**: 6.042 cap. 8, Velleman cap. 8 e Hammack
  cap. 14 ensinam, mas o atlas já cobra isso em `computabilidade` (C10), cujo conteúdo
  cita Cantor e a diagonal de Turing explicitamente. Fora do C1.
- **Funções geratrizes** (6.042 cap. 16, Concrete Mathematics cap. 7): nenhum bloco do
  atlas as cobra. Registrado como possível apêndice de `somas-e-series` se algum dia o
  C10 pedir.
- **Estruturas algébricas** (grupo, anel, corpo): nenhuma cobrança no atlas; a parte que
  interessa (aritmética modular) está no bloco 11.
- **Probabilidade contínua** (densidade, integral): fica onde é cobrada, no C13, na
  sequência do MML (cálculo vetorial antes de probabilidade contínua).
- **Trigonometria e teoria da informação**: ver seção 7, itens 6 e 7.

## 9. Âncoras históricas verificáveis por bloco

Para a etapa "História primeiro" dos futuros verbetes. Cada linha traz o nome, a época, o
feito e a fonte aberta (todas com HTTP 200 nesta sessão, códigos na seção 10). Nada de
retrato de gente: o uso é texto e, no máximo, objeto ou diagrama.

| Bloco | Âncora | Época | Feito | Fonte |
|---|---|---|---|---|
| 1 `fracoes-razoes-porcentagem` | Papiro de Rhind (escriba Ahmose) | c. 1650 a.C. | primeira tabela de conversão de frações que sobreviveu; a conta de repartir pão em partes desiguais | pt.wikipedia, Papiro de Rhind |
| 1 | Simon Stevin | 1585 | primeiro tratado elementar e completo das frações decimais, que aposenta as frações sexagesimais na prática | MacTutor, Stevin |
| 1 | Leonardo de Pisa, Fibonacci | 1202 | o Liber abaci e a aritmética comercial: lucro, câmbio e proporção virando problema de livro | MacTutor, Fibonacci |
| 2 `potencias-raizes-logaritmos` | Nicole Oresme | séc. XIV | primeiro uso de expoente fracionário e trabalho com séries infinitas | MacTutor, Oresme |
| 2 | John Napier | 1614 | Mirifici logarithmorum canonis descriptio: o logaritmo como invenção para encurtar contas | MacTutor, Napier |
| 2 | William Oughtred | c. 1622 | a régua de cálculo, que mecaniza a multiplicação por escala logarítmica | MacTutor, Oughtred |
| 3 `algebra-basica` | al-Khwarizmi | séc. IX | o Hisab al-jabr w'al-muqabala, primeiro livro de álgebra e origem da palavra; e o nome que virou "algoritmo" | MacTutor, Al-Khwarizmi |
| 4 `funcoes-e-graficos` | René Descartes | 1637 | La géométrie: álgebra aplicada à geometria, origem da geometria cartesiana | MacTutor, Descartes |
| 4 | Nicole Oresme | séc. XIV | grafos antes de Descartes: a equivalência entre tabular valores e traçá-los em curva, em De configurationibus qualitatum et motuum | MacTutor, Oresme |
| 5 `somas-e-series` | Arquimedes | séc. III a.C. | Quadratura da parábola: soma de série geométrica por exaustão | MacTutor, Archimedes |
| 5 | Carl Friedrich Gauss | séc. XVIII, ainda menino | o professor Büttner mandou somar 1 a 100; Gauss respondeu 5050 na hora | Wikipédia, Carl Friedrich Gauss |
| 6 `logica-e-quantificadores` | George Boole | 1854 | An Investigation of the Laws of Thought: a lógica reduzida a uma álgebra, que virou álgebra booleana e circuito | MacTutor, Boole |
| 6 | Gottlob Frege | 1879 | Begriffsschrift: primeira aparição de variáveis quantificadas em notação formal | Wikipédia (Begriffsschrift); MacTutor, Frege |
| 7 `provas-e-contraexemplos` | Euclides de Alexandria | c. 300 a.C. | Os Elementos e o método axiomático que influenciou a matemática ocidental por mais de 2000 anos | MacTutor, Euclid |
| 7 | Kenneth Appel e Wolfgang Haken | 1976 | primeira prova assistida por computador de grande porte, o teorema das quatro cores | Wikipédia, Four color theorem |
| 8 `conjuntos-relacoes-funcoes` | Georg Cantor | 1874 | o artigo que funda a teoria dos conjuntos e introduz a cardinalidade | Wikipédia, Set theory |
| 8 | John Venn | por volta de 1880 | os diagramas que visualizam união e interseção de conjuntos, que continuam sendo a primeira figura de todo curso de conjuntos | Wikipédia, Venn diagram |
| 8 | Edgar F. Codd | 1969 e 1970 | o modelo relacional: dados como relações, base de todo banco de dados relacional | Wikipédia, Relational model |
| 9 `inducao-e-recursao` | al-Karaji e Francesco Maurolico | c. 1000 e 1575 | os primeiros usos rigorosos do método de indução (soma dos ímpares) | Wikipédia, Mathematical induction |
| 9 | Leonardo de Pisa (Fibonacci) | 1202 | o problema dos coelhos no Liber abaci: a sequência e a primeira recorrência famosa | MacTutor, Fibonacci |
| 10 `contagem-e-combinatoria` | Jia Xian e Yang Hui | séc. XI e XIII | o triângulo aritmético na China muito antes de Pascal; desenho com numerais de vareta em 1303 | Wikipédia, Pascal's triangle |
| 10 | Blaise Pascal e Pierre de Fermat | 1654 | a correspondência sobre o problema dos pontos que funda a contagem de casos e o cálculo de probabilidades | MacTutor, Fermat; MacTutor, Pascal |
| 11 `teoria-numeros` | Euclides de Alexandria | c. 300 a.C. | Os Elementos: divisibilidade, primos e o algoritmo do MDC | MacTutor, Euclid |
| 11 | Carl Friedrich Gauss | 1801 | Disquisitiones Arithmeticae, o marco da teoria dos números moderna | MacTutor, Gauss |
| 11 | Rivest, Shamir e Adleman | 1977 | o RSA, tornado público em 1977: multiplicar é fácil, fatorar é caro | Wikipédia, RSA |
| 12 `grafos-intro` | Leonhard Euler | 1736 | Solutio problematis ad geometriam situs pertinentis, as pontes de Königsberg, primeiro artigo de teoria dos grafos | Wikipédia, Graph theory; Seven Bridges |
| 12 | Edsger Dijkstra | 1959 | o algoritmo do caminho mínimo, publicado em 1959 | Wikipédia, Dijkstra's algorithm |
| 13 `prob-estatistica` | Cardano, Pascal, Fermat e Huygens | séc. XVI e XVII | o tratamento matemático dos dados e dos jogos de azar | Wikipédia, History of probability |
| 13 | John Graunt | 1663 | Natural and Political Observations upon the Bills of Mortality, o texto que abre a estatística na Europa | Wikipédia, Statistics |
| 13 | Florence Nightingale | 1858 | primeira mulher eleita Fellow da Royal Statistical Society, pelos trabalhos de estatística de exército e hospital; os diagramas polares com a mortalidade da Crimeia (1854 a 56) | MacTutor, Nightingale |
| 13 | Andrei Kolmogorov | 1933 | Grundbegriffe der Wahrscheinlichkeitsrechnung: probabilidade como ramo rigoroso da matemática, por axiomas | MacTutor, Kolmogorov |
| 14 `algebra-linear` | Arthur Cayley | 1858 | primeira exposição sistemática da álgebra de matrizes (o termo "matriz" é de Sylvester, 1850) | MacTutor, Cayley |
| 14 | William Rowan Hamilton | 1843 | os quaternions, a álgebra que abriu caminho para tratar rotação e espaço | MacTutor, Hamilton |
| 14 | Brin e Page | 1998 | PageRank: o autovetor que virou produto de busca | Wikipédia, PageRank |
| 15 `calculo-otimizacao` | Newton e Leibniz | séc. XVII | o cálculo diferencial e integral: o "método das fluxões" de um lado e a notação que se usa até hoje do outro | MacTutor, Newton; MacTutor, Leibniz |
| 15 | Pierre de Fermat | séc. XVII | método para determinar máximos, mínimos e tangentes antes do cálculo formal (Method for determining Maxima and Minima) | MacTutor, Fermat |
| 15 | Augustin-Louis Cauchy | 1847 | a primeira proposta da descida de gradiente | Wikipédia, Gradient descent |
| 16 `big-o` | Paul Bachmann e Edmund Landau | 1894 e 1909 | o símbolo O no Analytische Zahlentheorie (Bachmann) e o "o" minúsculo (Landau), a família de símbolos que a área usa hoje | Wikipédia, Big O notation |
| 16 | Donald Knuth | 1976 | a definição moderna de Ω e a padronização das letras, além do livro que popularizou a análise de custo | Wikipédia, Big O notation; MacTutor, Knuth |
| 16 | Alan Turing | 1936 | On Computable Numbers: a pergunta pelo custo e pelo limite da computação antes de existir computador | MacTutor, Turing |
| 17 `recorrencias-divide-conquer` | Édouard Lucas | 1883 | a Torre de Hanói, apresentada como jogo e a recorrência mais citada do ensino | MacTutor, Lucas; Wikipédia, Tower of Hanoi |
| 17 | Bentley, Blostein (nascida Haken) e Saxe | 1980 | o método unificado para resolver recorrências de divisão e conquista, que o CLRS popularizou como teorema mestre | Wikipédia, Master theorem |

## 10. URLs verificadas nesta sessão

Verificação em 26/09/2026, `curl` com User-Agent de navegador e seguimento de redirect.
Os 86 endereços listados nesta seção foram checados: 85 devolveram 200 (a página da Khan
Academy devolve 200 com desafio anti-bot, anotada abaixo) e um devolveu 403, com a
ressalva registrada na mesma linha. Dois endereços a mais foram consultados e descartados
por devolverem 404, e estão declarados no texto, fora da lista. Nenhuma outra URL é
afirmada nesta nota.

**Fontes de ordem**

| URL | Estado | Uso |
|---|---|---|
| https://courses.csail.mit.edu/6.042/spring18/mcs.pdf | 200 | sumário e texto do Mathematics for Computer Science (revisão de 2018) |
| https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/ | 200 | ficha do curso 6.042J |
| https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/pages/readings/ | 200 | as quatro unidades do curso: Proofs, Structures, Counting, Probability |
| https://richardhammack.github.io/BookOfProof/ | 200 | sumário completo do Book of Proof, 3ª edição |
| https://richardhammack.github.io/BookOfProof/Main.pdf | 200 | PDF oficial do livro |
| https://archive.org/details/how-to-prove-it-a-structured-approach-daniel-j.-velleman | 200 | ficha do How to Prove It no Internet Archive |
| https://ia800501.us.archive.org/7/items/how-to-prove-it-a-structured-approach-daniel-j.-velleman/How%20to%20Prove%20It%20A%20Structured%20Approach%20%28Daniel%20J.%20Velleman%29.pdf | 200 | cópia digital consultada para o sumário (capítulos 1 a 8) |
| https://www.cambridge.org/us/universitypress/subjects/mathematics/logic-categories-and-sets/how-prove-it-structured-approach-3rd-edition | 403 | ficha do editor; conteúdo também confirmado na cópia acima |
| https://www-cs-faculty.stanford.edu/~knuth/gkp.html | 200 | página oficial do Concrete Mathematics e lista de temas maiores |
| https://en.wikipedia.org/wiki/Concrete_Mathematics | 200 | sumário de capítulos do Concrete Mathematics |
| https://www.mheducation.com/highered/product/discrete-mathematics-and-its-applications-rosen.html | 200 | sumário da 8ª edição do Rosen, com os 13 capítulos em ordem |
| https://mml-book.github.io/ | 200 | sumário e material do Mathematics for Machine Learning |
| https://mml-book.github.io/book/mml-book.pdf | 200 | PDF gratuito do MML |
| https://teachyourselfcs.com/ | 200 | os nove temas em ordem, com matemática em quarto |
| https://cs.ossu.dev/ | 200 | Core math, Advanced math e a justificativa da ordem |
| https://github.com/ossu/computer-science | 200 | repositório oficial citado pela própria página do OSSU |
| https://www.khanacademy.org/math | 200, sem conteúdo | a página devolve desafio anti-bot; a ordem foi lida no instantâneo do Wayback |
| https://web.archive.org/web/20201231181946/https://www.khanacademy.org/math | 200 | lista de cursos da Khan Academy na ordem, com os tópicos de cada curso |

**MacTutor, History of Mathematics (biografias)**. Todas devolveram 200:

- https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/
- https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/
- https://mathshistory.st-andrews.ac.uk/Biographies/Stevin/
- https://mathshistory.st-andrews.ac.uk/Biographies/Napier/
- https://mathshistory.st-andrews.ac.uk/Biographies/Oughtred/
- https://mathshistory.st-andrews.ac.uk/Biographies/Descartes/
- https://mathshistory.st-andrews.ac.uk/Biographies/Leibniz/
- https://mathshistory.st-andrews.ac.uk/Biographies/Boole/
- https://mathshistory.st-andrews.ac.uk/Biographies/Frege/
- https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/
- https://mathshistory.st-andrews.ac.uk/Biographies/Newton/
- https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/
- https://mathshistory.st-andrews.ac.uk/Biographies/Fermat/
- https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/
- https://mathshistory.st-andrews.ac.uk/Biographies/Oresme/
- https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/
- https://mathshistory.st-andrews.ac.uk/Biographies/Gauss/
- https://mathshistory.st-andrews.ac.uk/Biographies/Euler/
- https://mathshistory.st-andrews.ac.uk/Biographies/Cayley/
- https://mathshistory.st-andrews.ac.uk/Biographies/Hamilton/
- https://mathshistory.st-andrews.ac.uk/Biographies/Cauchy/
- https://mathshistory.st-andrews.ac.uk/Biographies/Kolmogorov/
- https://mathshistory.st-andrews.ac.uk/Biographies/Nightingale/
- https://mathshistory.st-andrews.ac.uk/Biographies/Turing/
- https://mathshistory.st-andrews.ac.uk/Biographies/Knuth/
- https://mathshistory.st-andrews.ac.uk/Biographies/Lucas/

Duas tentativas foram abandonadas por não existirem naquele endereço
(https://mathshistory.st-andrews.ac.uk/Biographies/Cardano/ e
https://mathshistory.st-andrews.ac.uk/Biographies/Bernoulli_J/ devolvem 404) e nenhuma
delas é citada nesta nota.

**Wikipédia em inglês** (todas 200):

- https://en.wikipedia.org/wiki/Begriffsschrift
- https://en.wikipedia.org/wiki/Set_theory
- https://en.wikipedia.org/wiki/Venn_diagram
- https://en.wikipedia.org/wiki/Relational_model
- https://en.wikipedia.org/wiki/Mathematical_induction
- https://en.wikipedia.org/wiki/Pascal%27s_triangle
- https://en.wikipedia.org/wiki/RSA_(cryptosystem)
- https://en.wikipedia.org/wiki/Graph_theory
- https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg
- https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm
- https://en.wikipedia.org/wiki/History_of_probability
- https://en.wikipedia.org/wiki/Statistics
- https://en.wikipedia.org/wiki/Carl_Friedrich_Gauss
- https://en.wikipedia.org/wiki/PageRank
- https://en.wikipedia.org/wiki/Gradient_descent
- https://en.wikipedia.org/wiki/Big_O_notation
- https://en.wikipedia.org/wiki/Tower_of_Hanoi
- https://en.wikipedia.org/wiki/Master_theorem_(analysis_of_algorithms)
- https://en.wikipedia.org/wiki/Four_color_theorem

**Wikipédia em português** (todas 200): são as que servem de leitura de apoio e de wiki
link dos verbetes.

- https://pt.wikipedia.org/wiki/Papiro_de_Rhind
- https://pt.wikipedia.org/wiki/Fra%C3%A7%C3%A3o
- https://pt.wikipedia.org/wiki/Porcentagem
- https://pt.wikipedia.org/wiki/Raz%C3%A3o_(matem%C3%A1tica)
- https://pt.wikipedia.org/wiki/Logaritmo
- https://pt.wikipedia.org/wiki/Somat%C3%B3rio
- https://pt.wikipedia.org/wiki/S%C3%A9rie_(matem%C3%A1tica)
- https://pt.wikipedia.org/wiki/Prova_matem%C3%A1tica
- https://pt.wikipedia.org/wiki/L%C3%B3gica_de_primeira_ordem
- https://pt.wikipedia.org/wiki/Teoria_dos_conjuntos
- https://pt.wikipedia.org/wiki/Fun%C3%A7%C3%A3o
- https://pt.wikipedia.org/wiki/Indu%C3%A7%C3%A3o_matem%C3%A1tica
- https://pt.wikipedia.org/wiki/Combinat%C3%B3ria
- https://pt.wikipedia.org/wiki/Teoria_dos_n%C3%BAmeros
- https://pt.wikipedia.org/wiki/Teoria_dos_grafos
- https://pt.wikipedia.org/wiki/Probabilidade
- https://pt.wikipedia.org/wiki/Estat%C3%ADstica
- https://pt.wikipedia.org/wiki/Nota%C3%A7%C3%A3o_big_O
- https://pt.wikipedia.org/wiki/Rela%C3%A7%C3%A3o_de_recorr%C3%AAncia
- https://pt.wikipedia.org/wiki/%C3%81lgebra_linear
- https://pt.wikipedia.org/wiki/Matriz_(matem%C3%A1tica)
- https://pt.wikipedia.org/wiki/Derivada
- https://pt.wikipedia.org/wiki/C%C3%A1lculo

## 11. Dívidas, riscos e ressalvas

1. **Edição do MCS**: o PDF verificado é a revisão de 2018 (1048 páginas); a página de
   leituras do OCW é da oferta de 2015 e numera capítulos diferentes. A ordem **por
   unidade** (Proofs, Structures, Counting, Probability) é a mesma; citar capítulo só com
   a numeração do PDF de 2018.
2. **Khan Academy bloqueia cliente automatizado** (HTTP 200 com página de desafio, e a
   API interna exige autenticação). A ordem usada aqui vem do instantâneo do Wayback de
   dezembro de 2020. Se o dono quiser citar a Khan em verbete, convém abrir a página em
   navegador humano antes e citar o curso específico, não a lista geral.
3. **Ficha do editor do Velleman devolve 403 nesta rede** (mesmo fenômeno já registrado
   com a MIT Press no C0). Conferir em outra rede antes de publicar link; a cópia aberta
   no Internet Archive serve de verificação de conteúdo.
4. **Fonte não confirmada foi cortada**: a página do MacTutor sobre Cauchy não menciona a
   descida de gradiente, então a âncora de 1847 fica com a Wikipédia (que a atribui a
   Cauchy), e o MacTutor Cauchy não é citado. Mesmo tratamento em três outros casos
   verificados nesta sessão: a âncora de Dirichlet 1837 (a ideia de "definição moderna de
   função") foi trocada por Oresme e o gráfico, porque a página da Wikipédia sobre a
   história do conceito de função discute justamente a atribuição e não a confirma; a
   soma de 1 a 100 de Gauss saiu do MacTutor (que só diz que o professor ficou espantado)
   para a Wikipédia; e a datação de Fermat ficou no século XVII, sem anos exatos que a
   fonte não dá. Regra aplicada: nenhuma âncora afirma mais do que a página aberta diz.
5. **Cópia do Velleman no Internet Archive**: serve como verificação interna do sumário
   (capítulos 1 a 8). Não publicar esse link em verbete, porque é cópia de livro sob
   direitos; em conteúdo publicável, apontar para a ficha do editor ou para o site do
   autor. Nesta nota de pesquisa o endereço fica registrado apenas como procedência.
6. **Custo de renomeação**: os identificadores que mudam de nome somam 122 ocorrências em
   `data/` e `src/lib/` e os dissolvidos somam 59 (números por identificador na seção 8.5).
   Renomear exige o mesmo ritual do C0: scrub completo de identificador e de prosa,
   paridade pt/en, capas e quizzes novos para os cinco blocos criados (cada um com seus
   próprios qids e posição de gabarito), e reexecução de `apply_curriculum.py` e do lint.
7. **A decisão de probabilidade depende do conserto no C13**: se o dono preferir não tocar
   no C13 agora, a alternativa verificada é manter `prob-estatistica` com pai único
   (`somas-e-series`, profundidade 5) e deixar a contagem como `buildsOn`, ao custo de
   perder a aresta honesta contagem antes de probabilidade que as três fontes canônicas
   usam.
8. **Tamanho do campo**: 17 blocos deixam o C1 com o mesmo tamanho do C0 (17) e bem
   distante dos maiores campos (C13 com 45, C5 com 27, C4 com 26, C4b com 21, C8 e C11
   com 19). Se o dono quiser 15 ou 16, os candidatos naturais a fundir são
   `somas-e-series` com `recorrencias-divide-conquer` (junção estudada: perde a separação
   entre contar soma e resolver recorrência, que o Concrete Math usa) e
   `provas-e-contraexemplos` com `logica-e-quantificadores` (junção estudada: o 6.042 une
   os dois no cap. 1, mas Velleman e Hammack separam, e são dois blocos com quiz e prática
   bem diferentes).
