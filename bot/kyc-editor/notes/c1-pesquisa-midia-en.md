# C1: banco de mídia em inglês (pesquisa de vídeos EN)

Data da pesquisa: 2026-09-26 (UTC). Idioma do documento: PT-BR. Escopo:
banco de vídeos EM INGLÊS para os 18 temas do novo Campo 1 (Matemática),
para alimentar os rascunhos dos verbetes. O irmão PT cuida das imagens e
**a API do Commons não foi consultada nesta frente**.

## Como este banco foi montado

1. Os candidatos vieram de busca real no YouTube (páginas de resultado
   abertas com user agent de navegador) e de páginas de canal/playlist.
   Nada foi escrito de memória: todo ID deste arquivo existe porque a
   página foi aberta agora.
2. **Todo item foi conferido por oEmbed** com
   `https://www.youtube.com/oembed?url=<watch-url>&format=json`
   (URL codificada com `urllib.parse.quote(..., safe="")`, pace de 1,2 s
   entre requisições, retry com espera em 429). O **título e o canal** que
   aparecem nas tabelas são os valores verbatim devolvidos pelo oEmbed,
   não a promessa da busca. Nenhum item falhou e nenhuma pendência de 429
   ficou aberta.
3. **Dedup já feito**: cada ID foi comparado com `data/videos.en.json`,
   com os embeds de `data/articles.en.json` e, por precaução, com os
   arquivos PT (o dedup da ferramenta `kyc_video_fix.py` cobre pt e en).
   Resultado: **nenhum dos 105 candidatos está em uso hoje**; os IDS em
   conflito que apareceram no caminho estão listados na seção 3 com o
   substituto que entrou no lugar.
4. Todo candidato é `watch?v=`; playlists aparecem separadas na seção 2.

## 1. Índice dos temas

| Tema | Candidatos | Canais |
|---|---|---|
| Tema 1: frações, porcentagem e razão | 6 | mathantics, Khan Academy |
| Tema 2: potências, raízes e logaritmos | 6 | 3Blue1Brown, mathantics, Khan Academy |
| Tema 3: álgebra básica e equações | 6 | mathantics, Khan Academy |
| Tema 4: notação matemática (símbolos, somatórios, índices) | 5 | Domain of Science, Khan Academy, mathantics |
| Tema 5: funções e gráficos | 5 | mathantics, Khan Academy, Eddie Woo |
| Tema 6: conjuntos e relações | 5 | Khan Academy, TrevTutor, Dr. Trefor Bazett, TED-Ed |
| Tema 7: lógica (proposições, quantificadores, inferência) | 6 | Neso Academy, TrevTutor, Dr. Trefor Bazett, Numberphile |
| Tema 8: provas (técnicas) | 6 | Dr. Trefor Bazett, TrevTutor, SawFin Mathematics, The Math Sorcerer, Veritasium |
| Tema 9: indução | 6 | Dr. Trefor Bazett, The Organic Chemistry Tutor, TrevTutor, SawFin Mathematics, Khan Academy |
| Tema 10: combinatória | 6 | Khan Academy, The Organic Chemistry Tutor, SawFin Mathematics, Dr. Trefor Bazett |
| Tema 11: teoria dos números | 6 | 3Blue1Brown, Khan Academy, Numberphile, Learn Math Tutorials, blackpenredpen |
| Tema 12: probabilidade | 6 | 3Blue1Brown, MIT OpenCourseWare, Khan Academy, Veritasium |
| Tema 13: estatística descritiva | 6 | Khan Academy, StatQuest with Josh Starmer, CrashCourse |
| Tema 14: álgebra linear | 6 | 3Blue1Brown, Khan Academy, MIT OpenCourseWare |
| Tema 15: cálculo (derivadas) | 6 | Khan Academy, Professor Leonard, 3Blue1Brown, MIT OpenCourseWare |
| Tema 16: otimização | 6 | Khan Academy, Visually Explained, Stanford, Stanford Online |
| Tema 17: grafos | 6 | Numberphile, TED-Ed, TrevTutor, Dr. Trefor Bazett, Quanta Magazine |
| Tema 18: assintótica e recorrências | 6 | CS Dojo, Michael Sambol, freeCodeCamp.org, Abdul Bari, SawFin Mathematics |

Soma: **105 candidatos** em 18 temas, todos com oEmbed conferido, todos livres
para uso no atlas (zero colisão com o acervo atual).

## 2. Séries e playlists em inglês

Todas abaixo foram abertas e conferidas por oEmbed (autor e título); as
páginas de curso do Khan e do MIT OCW foram conferidas por HTTP 200 com UA
de navegador. **Atenção ao dado**: entrada de vídeo sem `watch?v=` precisa
de `thumb` explícito em `data/videos.*.json` (o teste de integridade exige e
a exceção é por título exato); a playlist já em uso no bloco `algebra-linear`
mostra o formato (`thumb` = `https://i.ytimg.com/vi/fNk_zzaMoSs/hqdefault.jpg`).
Playlists abaixo sem essa marca precisam de thumb novo.

| Série | Canal | URL | Cobre | Observação |
|---|---|---|---|---|
| Essence of linear algebra | 3Blue1Brown | https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab | álgebra linear visual completa (15 capítulos) | JÁ EM USO no bloco algebra-linear (videos.en): tem `thumb` no dado, serve de modelo. |
| Essence of calculus | 3Blue1Brown | https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr | derivadas, integrais e teorema fundamental | Precisa `thumb` novo no dado. |
| Probabilities of probabilities | 3Blue1Brown | https://www.youtube.com/playlist?list=PLZHQObOWTQDOjmo3Y6ADm0ScWAlEXf-fp | Bayes, distribuições, inferência bayesiana | Precisa `thumb`. |
| Neural networks | 3Blue1Brown | https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi | gradiente descendente e redes neurais | Precisa `thumb`. |
| MIT 6.042J Mathematics for Computer Science, Fall 2010 | MIT OpenCourseWare | https://www.youtube.com/playlist?list=PLB7540DEDD482705B | provas, conjuntos, lógica, teoria dos números, grafos, contagem | Precisa `thumb` (índice antigo). |
| MIT 6.1200J Mathematics for Computer Science, Spring 2024 | MIT OpenCourseWare | https://www.youtube.com/playlist?list=PLUl4u3cNGP61VNvICqk2HXJTonnKgAc9d | versão nova do 6.042; de onde vêm os vídeos usados hoje no C1 | Precisa `thumb`. |
| MIT 18.06 Linear Algebra, Spring 2005 | MIT OpenCourseWare | https://www.youtube.com/playlist?list=PLE7DDD91010BC51F8 | álgebra linear com Gilbert Strang, curso inteiro | Precisa `thumb`. |
| MIT 6.041 Probabilistic Systems Analysis and Applied Probability | MIT OpenCourseWare | https://www.youtube.com/playlist?list=PLUl4u3cNGP61MdtwGTqZA0MreSaDybji8 | probabilidade (modelos, axiomas, variáveis aleatórias) | Precisa `thumb`. |
| MIT RES.6-012 Introduction to Probability, Spring 2018 | MIT OpenCourseWare | https://www.youtube.com/playlist?list=PLUl4u3cNGP60hI9ATjSFgLZpbNJ7myAg6 | probabilidade em versão curta (Tsitsiklis) | Precisa `thumb`. |
| MIT 6.006 Introduction to Algorithms, Spring 2020 | MIT OpenCourseWare | https://www.youtube.com/playlist?list=PLUl4u3cNGP63EdVPNLG3ToM6LaEUuStEY | assintótica, ordenação, hashing, grafos | Precisa `thumb`. |
| Statistics Fundamentals | StatQuest with Josh Starmer | https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9 | estatística descritiva, distribuições, testes | Precisa `thumb`. |
| Statistics | CrashCourse | https://www.youtube.com/playlist?list=PL8dPuuaLjXtNM_Y-bUAhblSAdWRnmBUcr | estatística em episódios de 12 minutos | Precisa `thumb`. |
| Discrete Math I (Entire Course) | SawFin Mathematics (canal que era Kimberly Brehm) | https://www.youtube.com/playlist?list=PLl-gb0E4MII28GykmtuBXNUNoej-vY5Rz | lógica, provas, conjuntos, contagem, relações | Precisa `thumb`. |
| Discrete Math II/Combinatorics (Entire course) | SawFin Mathematics (canal que era Kimberly Brehm) | https://www.youtube.com/playlist?list=PLl-gb0E4MII0sGLCJeqDB3y63HZ6lM5LJ | contagem avançada, recorrências, relações, grafos | Precisa `thumb`. |
| Discrete Math (Full Course: Sets, Logic, Proofs, Probability, Graph Theory, etc) | Dr. Trefor Bazett | https://www.youtube.com/playlist?list=PLHXZ9OQGMqxersk8fUxiUMSIx0DBqsKZS | curso completo de matemática discreta | Precisa `thumb`. |
| Linear Algebra (Full Course) | SawFin Mathematics (canal que era Kimberly Brehm) | https://www.youtube.com/playlist?list=PLl-gb0E4MII1RjTV2GegmXFTJwTrek8OI | álgebra linear de curso, exercício por exercício | Precisa `thumb`. |
| Probability Bootcamp | Steve Brunton | https://www.youtube.com/playlist?list=PLMrJAkhIeNNR3sNYvfgiKgcStwuPSts9V | probabilidade aplicada para engenharia e dados | Precisa `thumb`. |
| Graph Theory Playlist | WilliamFiset | https://www.youtube.com/playlist?list=PLDV1Zeh2NRsDGO4--qE8yH72HFL1Km93P | algoritmos de grafos: busca, caminhos, árvores | Precisa `thumb`. |
| Infinity on Numberphile | Numberphile | https://www.youtube.com/playlist?list=PLt5AfwLFPxWKORZ3UeTKlJiJa-89BBz3t | curiosidades sobre infinito, para o tema de conjuntos | Precisa `thumb`. |

### Páginas de curso (série completa, fora do YouTube)

| Recurso | URL | Cobre |
|---|---|---|
| Khan Academy: Pre-algebra | https://www.khanacademy.org/math/pre-algebra | frações, porcentagem, razão, proporção, ordem das operações |
| Khan Academy: Algebra | https://www.khanacademy.org/math/algebra | álgebra básica e equações |
| Khan Academy: Precalculus | https://www.khanacademy.org/math/precalculus | funções, logaritmos, séries e indução |
| Khan Academy: Statistics and probability | https://www.khanacademy.org/math/statistics-probability | probabilidade, variáveis aleatórias, estatística descritiva |
| Khan Academy: Linear algebra | https://www.khanacademy.org/math/linear-algebra | vetores, matrizes, transformações |
| Khan Academy: AP Calculus AB | https://www.khanacademy.org/math/ap-calculus-ab | derivadas e aplicações (otimização) |
| Khan Academy: Discrete math | https://www.khanacademy.org/math/discrete-math | conjuntos, lógica, contagem |
| Khan Academy: Cryptography | https://www.khanacademy.org/computing/computer-science/cryptography | aritmética modular e criptografia (teoria dos números) |
| MIT OCW 6.042J (Fall 2010) | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/ | matemática para computação, página oficial do curso |
| MIT OCW 6.1200J (Spring 2024) | https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/ | versão 2024 do mesmo curso |
| MIT OCW 18.06 (Spring 2010) | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ | álgebra linear com Strang |
| MIT OCW 18.06SC (Fall 2011) | https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/ | versão com sessões de exercício |
| MIT OCW 18.01SC (Fall 2010) | https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ | cálculo de uma variável, com exercícios |
| MIT OCW 18.01 (Fall 2006) | https://ocw.mit.edu/courses/18-01-single-variable-calculus-fall-2006/ | cálculo de uma variável, aulas clássicas |
| MIT OCW 6.006 (Spring 2020) | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ | algoritmos e assintótica |
| MIT OCW 6.041SC (Fall 2013) | https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/ | probabilidade |
| MIT OCW RES.6-012 (Spring 2018) | https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/ | introdução à probabilidade |

Nota: a página antiga do 18.01 Fall 2007 devolveu 404 em 26/09/2026 (o MIT
reorganizou); as versões vivas são 18.01SC Fall 2010 e 18.01 Fall 2006,
ambas listadas acima. As playlists de 18.01 no YouTube são espelhos de
terceiros (autores `spiraify`, `Hassan Ahmadi` e afins), por isso a série de
cálculo entra por página de curso e por aulas soltas (ver tema 15).

## Tema 1: frações, porcentagem e razão

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Math Antics - What Are Percentages? | mathantics | https://www.youtube.com/watch?v=JeVSmq1Nrpw | aula completa | intro | porcentagem como fração de 100; animação, melhor porta de entrada do tema. |
| 2 | Math Antics - Finding A Percent Of A Number | mathantics | https://www.youtube.com/watch?v=rR95Cbcjzus | aula completa | intro | achar a porcentagem de um número, com contas do dia a dia. |
| 3 | Math Antics - Ratios And Rates | mathantics | https://www.youtube.com/watch?v=RQ2nYUBVvqI | aula completa | intro | razão e taxa na mesma linguagem; unidade por grandeza. |
| 4 | Math Antics - Proportions | mathantics | https://www.youtube.com/watch?v=USmit5zUGas | aula completa | intro | proporção e regra de três desenhadas; fecha o trio fração/porcentagem/razão. |
| 5 | Introduction to ratios \| Ratios, proportions, units, and rates \| Pre-Algebra \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=HpdMJaKaXXc | explainer | intro | razão com mais rigor e exemplos longos; equilíbrio ao bloco do mathantics. |
| 6 | Introduction to fractions | Khan Academy | https://www.youtube.com/watch?v=kZzoVCmUyKg | explainer | intro | o que é uma fração; base para todo o resto do tema. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Khan Academy Pre-algebra (página de curso, seção 2).

## Tema 2: potências, raízes e logaritmos

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Triangle of Power | 3Blue1Brown | https://www.youtube.com/watch?v=sULa9Lc4pck | explainer | intro | potência, raiz e log como o mesmo triângulo; muda a cabeça do aluno. |
| 2 | Math Antics - Intro To Exponents (aka Indices) | mathantics | https://www.youtube.com/watch?v=-zUmvpkhvW8 | aula completa | intro | expoente como contagem de fatores; primeiro contato. |
| 3 | Algebra Basics: Laws Of Exponents - Math Antics | mathantics | https://www.youtube.com/watch?v=LkhPRz7Hocg | aula completa | core | leis dos expoentes com exemplos; a regra que o código cobra. |
| 4 | Math Antic - Simplifying Square Roots | mathantics | https://www.youtube.com/watch?v=2mejAHKMBiM | aula completa | intro | simplificar raiz quadrada passo a passo. |
| 5 | Introduction to Logarithms | Khan Academy | https://www.youtube.com/watch?v=mQTWzLpCcW0 | explainer | core | definição de logaritmo do zero, com exemplos resolvidos. |
| 6 | Logarithms \| Logarithms \| Algebra II \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=Z5myJ8dg_rM | explainer | core | propriedades do log e leitura em exercícios; complementa a introdução. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: nenhuma série dedicada; usar Khan Academy Precalculus (página de curso) e o Essence of calculus para o lado do log.

## Tema 3: álgebra básica e equações

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Algebra Basics: Solving Basic Equations Part 1 - Math Antics | mathantics | https://www.youtube.com/watch?v=l3XzepN03KQ | aula completa | intro | equação de um passo e a ideia de operação inversa. |
| 2 | Algebra Basics: Solving Basic Equations Part 2 - Math Antics | mathantics | https://www.youtube.com/watch?v=Qyd_v3DGzTM | aula completa | intro | continuação direta da Parte 1, com mais casos; par natural dela. |
| 3 | Algebra Basics: Solving 2-Step Equations - Math Antics | mathantics | https://www.youtube.com/watch?v=LDIiYKYvvdA | aula completa | core | equações de dois passos; ordem das operações ao contrário. |
| 4 | Algebra: Linear equations 1 \| Linear equations \| Algebra I \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=bAerID24QJ0 | explainer | core | equação linear com a metáfora da balança; manipulação algébrica. |
| 5 | Introduction to solving an equation with variables on both sides \| Algebra I \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=f15zA0PhSek | explainer | core | incógnita nos dois lados; onde o erro mais aparece na prática. |
| 6 | How to solve one-step equations \| Linear equations \| Algebra I \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=jWpiMu5LNdg | explainer | intro | revisão curta de equação de um passo; bom para o degrau de armadilhas. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Khan Academy Algebra (página de curso).

## Tema 4: notação matemática

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | How to Read Math | Domain of Science | https://www.youtube.com/watch?v=Kp2bYWRQylk | explainer | intro | ler símbolo matemático como quem lê frase; panorama de notação. |
| 2 | Writing a series in sigma notation | Khan Academy | https://www.youtube.com/watch?v=0DBDuNYsciY | explainer | core | escrever série em sigma; papel explícito do índice. |
| 3 | Writing arithmetic series in sigma notation | Khan Academy | https://www.youtube.com/watch?v=XArCfFaOhoo | explainer | core | mais exemplos de sigma com séries aritméticas. |
| 4 | Math Antics - Order Of Operations | mathantics | https://www.youtube.com/watch?v=dAgfnK528RA | aula completa | intro | ordem das operações; ler expressão sem ambiguidade. |
| 5 | The Map of Mathematics | Domain of Science | https://www.youtube.com/watch?v=OmJ-4B-mS-Y | curiosidade | intro | mapa da matemática inteira; situa cada tema do Campo 1 (curiosidade de abertura). |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: nenhuma série dedicada; o índice de séries da seção 2 cobre os temas vizinhos.

## Tema 5: funções e gráficos

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Algebra Basics: What Are Functions? - Math Antics | mathantics | https://www.youtube.com/watch?v=52tpYl2tTqk | aula completa | intro | o que é função: entrada, saída e máquina. |
| 2 | Basic Linear Functions - Math Antics | mathantics | https://www.youtube.com/watch?v=MXV65i9g1Xg | aula completa | core | função linear e reta; liga álgebra e gráfico. |
| 3 | Domain and range of a function \| Functions and their graphs \| Algebra II \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=O0uUVH8dRiU | explainer | core | domínio e imagem com exemplos e gráficos. |
| 4 | Slope-intercept form \| Algebra I \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=IL3UCuXrUzE | explainer | core | coeficiente angular e intercepto; ler a reta no plano. |
| 5 | Introduction to Functions | Eddie Woo | https://www.youtube.com/watch?v=i4g1krYYIFE | aula completa | intro | aula de quadro com a definição formal de função; contraponto ao desenho do mathantics. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Khan Academy Precalculus (página de curso).

## Tema 6: conjuntos e relações

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Intersection and union of sets \| Probability and Statistics \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=jAfNg3ylZAI | explainer | core | união e interseção com diagramas de Venn. |
| 2 | Subset, strict subset, and superset \| Probability and Statistics \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=1wsF9GpGd00 | explainer | core | subconjunto e superconjunto; vocabulário que volta nas provas. |
| 3 | RELATIONS - DISCRETE MATHEMATICS | TrevTutor | https://www.youtube.com/watch?v=FI6j5QZNVx0 | aula completa | core | relações como pares ordenados; ponte de conjunto para função. |
| 4 | Equivalence Relations  - Reflexive, Symmetric, and Transitive | Dr. Trefor Bazett | https://www.youtube.com/watch?v=T6RUxvJR8i4 | explainer | core | relação de equivalência nas três propriedades, em 5 minutos. |
| 5 | The Infinite Hotel Paradox - Jeff Dekofsky | TED-Ed | https://www.youtube.com/watch?v=Uj3_KqkI9Zo | curiosidade | intro | hotel infinito; curiosidade que fixa a ideia de conjunto infinito. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Discrete Math I (SawFin) e Discrete Math completo do Trefor Bazett; Infinity on Numberphile para a curiosidade.

## Tema 7: lógica

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Motivation & Introduction to Propositional Logic | Neso Academy | https://www.youtube.com/watch?v=IZpvlR5J7FQ | aula completa | intro | proposição e conectivo; por que a lógica importa antes do código. |
| 2 | Rules of Inference - Definition & Types of Inference Rules | Neso Academy | https://www.youtube.com/watch?v=HcS4lqXxrV4 | aula completa | core | regras de inferência; a mecânica da dedução. |
| 3 | Quantifiers | Neso Academy | https://www.youtube.com/watch?v=UN6Hd4UlrnM | explainer | core | quantificador universal e existencial em 5 minutos. |
| 4 | PREDICATE LOGIC and QUANTIFIER NEGATION - DISCRETE MATHEMATICS | TrevTutor | https://www.youtube.com/watch?v=gyoqX0W-NH4 | aula completa | core | negação de quantificador, o erro clássico, com exemplos. |
| 5 | Conditional Statements: if p then q | Dr. Trefor Bazett | https://www.youtube.com/watch?v=F3544ZyO-eU | explainer | intro | condicional p implica q com tabela verdade. |
| 6 | Gödel's Incompleteness Theorem - Numberphile | Numberphile | https://www.youtube.com/watch?v=O4ndIDcDSGc | curiosidade | avançado | incompletude de Gödel; curiosidade de fecho para o degrau avançado. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: MIT 6.042J e MIT 6.1200J; Discrete Math do Trefor Bazett (seção 2).

## Tema 8: provas (técnicas)

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Proof by Contradiction \| Method & First Example | Dr. Trefor Bazett | https://www.youtube.com/watch?v=huGWXh4l1M0 | explainer | core | prova por contradição, primeiro exemplo completo. |
| 2 | Proof by Contrapositive \| Method & First Example | Dr. Trefor Bazett | https://www.youtube.com/watch?v=0YqZIHFmVzg | explainer | core | prova por contrapositiva, formato curto e memorável. |
| 3 | Discrete Math Proofs in 22 Minutes (5 Types, 9 Examples) | TrevTutor | https://www.youtube.com/watch?v=HIkIqt_ytdc | aula completa | core | cinco tipos de prova em 22 minutos; panorama do tema inteiro. |
| 4 | Discrete Math - 1.7.1 Direct Proof | SawFin Mathematics | https://www.youtube.com/watch?v=01b3KjgPhfI | aula completa | core | prova direta no estilo do curso dela (playlist na seção 2). |
| 5 | Mathematical Proof Writing | The Math Sorcerer | https://www.youtube.com/watch?v=vdMsuZ-8DWU | curiosidade | intro | como escrever prova; higiene do texto matemático. |
| 6 | Math's Fundamental Flaw | Veritasium | https://www.youtube.com/watch?v=HeQX2HjkcNo | curiosidade | avançado | o que não dá para provar; curiosidade de fronteira, 30 milhões de views. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: MIT 6.042J e MIT 6.1200J; Discrete Math do Trefor Bazett (seção 2).

## Tema 9: indução

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Intro to Mathematical Induction | Dr. Trefor Bazett | https://www.youtube.com/watch?v=GdM_iA1Zek4 | explainer | core | indução com base e passo, primeira prova montada. |
| 2 | Strong Induction // Intro and Full Example | Dr. Trefor Bazett | https://www.youtube.com/watch?v=rfA0h9udl7E | explainer | core | indução forte com exemplo completo. |
| 3 | Mathematical Induction Practice Problems | The Organic Chemistry Tutor | https://www.youtube.com/watch?v=tHNVX3e9zd0 | aula completa | core | bateria de exercícios de indução resolvidos. |
| 4 | MATHEMATICAL INDUCTION - DISCRETE MATHEMATICS | TrevTutor | https://www.youtube.com/watch?v=Tm2PJPvAULs | aula completa | core | indução do ponto de vista da matemática discreta. |
| 5 | Discrete Math - 5.1.1 Proof Using Mathematical Induction - Summation Formulae | SawFin Mathematics | https://www.youtube.com/watch?v=ZJeBDVMbhJE | aula completa | core | indução para somatórios; casa com o tema de somatório. |
| 6 | Proof by induction \| Sequences, series and induction \| Precalculus \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=wblW_M_HVQ8 | explainer | core | indução como sequência; casa com séries. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Discrete Math I (SawFin) e Discrete Math do Trefor Bazett (seção 2).

## Tema 10: combinatória

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Permutation formula \| Probability and combinatorics \| Probability and Statistics \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=DROZVHObeko | explainer | core | fórmula da permutação deduzida passo a passo. |
| 2 | Introduction to combinations \| Probability and Statistics \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=iKy-d5_erhI | explainer | core | introdução à combinação; contraste com permutação. |
| 3 | Permutations and Combinations Tutorial | The Organic Chemistry Tutor | https://www.youtube.com/watch?v=XJnIdRXUi7A | aula completa | core | permutação e combinação resolvidas lado a lado, muitas contas. |
| 4 | Discrete Math - 6.3.1 Permutations and Combinations | SawFin Mathematics | https://www.youtube.com/watch?v=1CTzx89Kzy4 | aula completa | core | contagem no estilo discreto, com casos e notação de curso. |
| 5 | Combinations Formula: Counting the number of ways to choose r items from n items. | Dr. Trefor Bazett | https://www.youtube.com/watch?v=6KYp4zjqT6s | explainer | core | fórmula da combinação e por que dividimos por r!. |
| 6 | Discrete Math II - 6.2.1 The Pigeonhole Principle | SawFin Mathematics | https://www.youtube.com/watch?v=xEuPd4k_IPo | aula completa | avançado | princípio da casa dos pombos; contagem com garantia. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Discrete Math II/Combinatorics (SawFin) e Discrete Math do Trefor Bazett (seção 2).

## Tema 11: teoria dos números

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Why do prime numbers make these spirals? \| Dirichlet’s theorem and pi approximations | 3Blue1Brown | https://www.youtube.com/watch?v=EK32jo7i5LQ | explainer | avançado | primos e espirais; curiosidade grande que motiva o tema. |
| 2 | Prime numbers \| Factors and multiples \| Pre-Algebra \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=mIStB5X4U8M | explainer | intro | o que é número primo; crivo mental. |
| 3 | Prime factorization \| Factors and multiples \| Pre-Algebra \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=ZKKDTfHcsG0 | explainer | intro | fatoração prima; decomposição única na prática. |
| 4 | Euclid's Algorithm - Numberphile | Numberphile | https://www.youtube.com/watch?v=6Y3jHHE_hbA | curiosidade | core | algoritmo de Euclides com contexto histórico; casa com MDC. |
| 5 | What is Modular Arithmetic - Introduction to Modular Arithmetic - Cryptography - Lesson 2 | Learn Math Tutorials | https://www.youtube.com/watch?v=Eg6CTCu8iio | explainer | core | aritmética modular do zero, com gancho em criptografia. |
| 6 | What does a ≡ b (mod n) mean? Basic Modular Arithmetic, Congruence | blackpenredpen | https://www.youtube.com/watch?v=6dZLq77gSGU | explainer | core | leitura de congruência e da notação a ≡ b (mod n). |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Khan Academy Cryptography (página de curso) e os cursos de discreta da seção 2.

## Tema 12: probabilidade

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Bayes theorem, the geometry of changing beliefs | 3Blue1Brown | https://www.youtube.com/watch?v=HZGCoVF3YvM | explainer | core | Bayes com a geometria das crenças; o vídeo de referência do tema. |
| 2 | The quick proof of Bayes' theorem | 3Blue1Brown | https://www.youtube.com/watch?v=U_85TaXbeIo | explainer | core | prova rápida de Bayes em quatro minutos; revisão. |
| 3 | 1. Probability Models and Axioms | MIT OpenCourseWare | https://www.youtube.com/watch?v=j9WZyLZCBzs | aula completa | core | aula do MIT: modelos e axiomas de probabilidade (6.041). |
| 4 | Random variables \| Probability and Statistics \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=3v9w79NhsfI | explainer | core | variável aleatória como função; vocabulário de base. |
| 5 | Expected Value: E(X) | Khan Academy | https://www.youtube.com/watch?v=j__Kredt7vY | explainer | core | valor esperado E(X) com exemplos longos. |
| 6 | The Bayesian Trap | Veritasium | https://www.youtube.com/watch?v=R13BD8qKeTg | curiosidade | intro | a armadilha bayesiana; curiosidade de fecho com 4,5 milhões de views. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Probabilities of probabilities (3Blue1Brown), MIT 6.041, MIT RES.6-012 e Probability Bootcamp (seção 2).

## Tema 13: estatística descritiva

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Statistics intro: Mean, median, and mode \| Data and statistics \| 6th grade \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=h8EYEJ32oQ8 | explainer | intro | média, mediana e moda, primeiro contato. |
| 2 | Range, variance and standard deviation as measures of dispersion \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=E4HAYd0QnRc | explainer | core | dispersão: amplitude, variância e desvio padrão. |
| 3 | Calculating the Mean, Variance and Standard Deviation, Clearly Explained!!! | StatQuest with Josh Starmer | https://www.youtube.com/watch?v=SzZ6GpcfoQY | explainer | core | média, variância e desvio padrão calculados do zero. |
| 4 | StatQuest: Histograms, Clearly Explained | StatQuest with Josh Starmer | https://www.youtube.com/watch?v=qBigTkBLU6g | explainer | intro | histograma como retrato da distribuição. |
| 5 | Quantiles and Percentiles, Clearly Explained!!! | StatQuest with Josh Starmer | https://www.youtube.com/watch?v=IFKQLDmRK0Y | explainer | core | quartis e percentis; liga com boxplot. |
| 6 | What Is Statistics: Crash Course Statistics #1 | CrashCourse | https://www.youtube.com/watch?v=sxQaBpKfDRk | explainer | intro | o que é estatística; abertura do tema em 13 minutos. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Statistics Fundamentals (StatQuest) e Crash Course Statistics (seção 2).

## Tema 14: álgebra linear

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Essence of linear algebra preview | 3Blue1Brown | https://www.youtube.com/watch?v=kjBOesZCoqc | explainer | intro | prévia da série Essence of linear algebra (5 minutos). |
| 2 | Linear combinations, span, and basis vectors \| Chapter 2, Essence of linear algebra | 3Blue1Brown | https://www.youtube.com/watch?v=k7RM-ot2NWY | explainer | core | combinação linear, span e base. |
| 3 | Linear transformations and matrices \| Chapter 3, Essence of linear algebra | 3Blue1Brown | https://www.youtube.com/watch?v=kYB8IZa5AuE | explainer | core | transformação linear como matriz. |
| 4 | Eigenvectors and eigenvalues \| Chapter 14, Essence of linear algebra | 3Blue1Brown | https://www.youtube.com/watch?v=PFDu9oVAE-g | explainer | avançado | autovalor e autovetor; conceito que volta em ML e grafos. |
| 5 | Vector intro for linear algebra \| Vectors and spaces \| Linear Algebra \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=br7tS1t2SFE | explainer | intro | vetor como seta e como lista de números. |
| 6 | Gil Strang's Final 18.06 Linear Algebra Lecture | MIT OpenCourseWare | https://www.youtube.com/watch?v=lUUte2o2Sn8 | curiosidade | avançado | última aula de Strang; história e panorama de fecho. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Essence of linear algebra (3Blue1Brown), MIT 18.06 e Linear Algebra (Full Course) da SawFin (seção 2).

## Tema 15: cálculo (derivadas)

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Derivative as a concept \| Derivatives introduction \| AP Calculus AB \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=N2PpRnFqnqY | explainer | intro | derivada como conceito; taxa de variação antes da regra. |
| 2 | Calculus 1 Lecture 2.1:  Introduction to the Derivative of a Function | Professor Leonard | https://www.youtube.com/watch?v=962lLfW-8Jo | aula completa | core | aula 2.1 do Professor Leonard: definição da derivada em quadro. |
| 3 | Derivative formulas through geometry \| Chapter 3, Essence of calculus | 3Blue1Brown | https://www.youtube.com/watch?v=S0_qX4VJhMQ | explainer | core | regras de derivação desenhadas; potência, produto e quociente. |
| 4 | Visualizing the chain rule and product rule \| Chapter 4, Essence of calculus | 3Blue1Brown | https://www.youtube.com/watch?v=YG15m2VwSjA | explainer | core | regra da cadeia e do produto visualizadas. |
| 5 | What's so special about Euler's number e? \| Chapter 5, Essence of calculus | 3Blue1Brown | https://www.youtube.com/watch?v=m2MIpDrF7Es | explainer | core | por que o número e é especial; ponte com logaritmo. |
| 6 | Lec 2 \| MIT 18.01 Single Variable Calculus, Fall 2007 | MIT OpenCourseWare | https://www.youtube.com/watch?v=ryLdyDrBfvI | aula completa | core | 18.01 aula 2: limites e taxa de variação, base da derivada. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Essence of calculus (3Blue1Brown) e MIT 18.01SC; página do curso no MIT OCW (seção 2).

## Tema 16: otimização

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Optimization with Calculus 1 | Khan Academy | https://www.youtube.com/watch?v=Ef22yTJDUZI | explainer | core | otimização com cálculo, primeiro exemplo resolvido. |
| 2 | Optimization: box volume (Part 1) \| Applications of derivatives \| AP Calculus AB \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=MC0tq6fNRwU | explainer | core | máximo e mínimo aplicados: caixa de volume. |
| 3 | Optimization: cost of materials \| Applications of derivatives \| AP Calculus AB \| Khan Academy | Khan Academy | https://www.youtube.com/watch?v=tSMuKcN-RKM | explainer | core | otimização de custo de material; problema clássico. |
| 4 | Gradient Descent in 3 minutes | Visually Explained | https://www.youtube.com/watch?v=qg4PchTECck | explainer | intro | descida do gradiente em 3 minutos; liga otimização e IA. |
| 5 | Lecture 1 \| Convex Optimization I (Stanford) | Stanford | https://www.youtube.com/watch?v=McLq1hEq3UY | aula completa | avançado | curso de otimização convexa de Stanford, aula 1. |
| 6 | Stanford EE364A Convex Optimization I Stephen Boyd I 2023 I Lecture 1 | Stanford Online | https://www.youtube.com/watch?v=kV1ru-Inzl4 | aula completa | avançado | a mesma aula na edição 2023, com Boyd; versão mais recente. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Neural networks (3Blue1Brown) para a descida do gradiente; o curso de Stanford é a referência avançada (seção 2).

## Tema 17: grafos

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | The Seven Bridges of Königsberg - Numberphile | Numberphile | https://www.youtube.com/watch?v=W18FDEA1jRQ | curiosidade | intro | as sete pontes de Königsberg com história; abre o tema. |
| 2 | How the Königsberg bridge problem changed mathematics - Dan Van der Vieren | TED-Ed | https://www.youtube.com/watch?v=nZwSo4vfw6c | curiosidade | intro | a mesma história em 5 minutos animados (TED-Ed). |
| 3 | INTRODUCTION to GRAPH THEORY - DISCRETE MATHEMATICS | TrevTutor | https://www.youtube.com/watch?v=HkNdNpKUByM | aula completa | core | grafo, vértice, aresta e grau no estilo discreto. |
| 4 | Intro to Graph Theory \| Definitions & Ex: 7 Bridges of Konigsberg | Dr. Trefor Bazett | https://www.youtube.com/watch?v=C7YrMRdLkqo | explainer | core | definições de grafo num vídeo curto e claro. |
| 5 | Euler Paths & the 7 Bridges of Konigsberg \| Graph Theory | Dr. Trefor Bazett | https://www.youtube.com/watch?v=dSK5jTEe-AM | explainer | core | caminho e circuito de Euler como exercício. |
| 6 | The Map Coloring Puzzle That Changed Mathematics | Quanta Magazine | https://www.youtube.com/watch?v=h7kqlYUV1l8 | curiosidade | core | colorir mapa; curiosidade de fecho para grafo. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: Graph Theory Playlist (WilliamFiset); os cursos de discreta da seção 2 fecham com grafos.

## Tema 18: assintótica e recorrências

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Introduction to Big O Notation and Time Complexity (Data Structures & Algorithms #7) | CS Dojo | https://www.youtube.com/watch?v=D6xkbGLQesk | aula completa | core | Big O e complexidade de tempo com exemplos em código. |
| 2 | Big-O notation in 5 minutes | Michael Sambol | https://www.youtube.com/watch?v=__vX2sjlpXU | explainer | intro | Big-O em 5 minutos; revisão rápida e memorável. |
| 3 | Big O: How Code Slows as Data Grows | freeCodeCamp.org | https://www.youtube.com/watch?v=Ee0HzlnIYWQ | aula completa | core | como o custo cresce com os dados; forte em intuição. |
| 4 | 2.1.1 Recurrence Relation (T(n)= T(n-1) + 1) #1 | Abdul Bari | https://www.youtube.com/watch?v=4V30R3I1vLI | aula completa | core | primeira recorrência resolvida por substituição. |
| 5 | 2.4.1 Masters Theorem in Algorithms for Dividing Function #1 | Abdul Bari | https://www.youtube.com/watch?v=OynWkEj0S-s | aula completa | core | teorema mestre, primeiro caso, no estilo do curso dele. |
| 6 | Discrete Math - 2.4.2 Recurrence Relations | SawFin Mathematics | https://www.youtube.com/watch?v=QaAQ-bKCUME | aula completa | core | recorrências no curso de matemática discreta dela. |

Dedup: todos livres em `videos.en.json`, `articles.en.json` e nas fontes PT.

Séries e cursos do tema: MIT 6.006 (Spring 2020); Discrete Math II e Discrete Math do Trefor Bazett para recorrências (seção 2).

## 3. IDs verificados que JÁ estão em uso no atlas (não reutilizar)

Estes apareceram como candidatos naturais e foram conferidos aqui, mas já
ocupam um bloco (videos) ou o embed de um verbete. Ficam registrados com o
substituto que entrou no lugar, porque a informação de que estão ocupados
vale para qualquer rascunho futuro.

| ID | Título (oEmbed) | Canal | Onde já está | Substituto escolhido |
|---|---|---|---|---|
| vDqOoI-4Z6M | What are variables, expressions, and equations? \| Introduction to algebra \| Algebra I \| Khan Academy | Khan Academy | embed do verbete EN algebra-basica | Troquei por Qyd_v3DGzTM e LDIiYKYvvdA no Tema 3. |
| 5jwXThH6fg4 | Sigma notation for sums \| Sequences, series and induction \| Precalculus \| Khan Academy | Khan Academy | embed do verbete EN notacao-matematica | Troquei por 0DBDuNYsciY no Tema 4. |
| fNk_zzaMoSs | Vectors \| Chapter 1, Essence of linear algebra | 3Blue1Brown | embed do verbete EN algebra-linear | Troquei por kjBOesZCoqc no Tema 14. |
| WUvTyaaNkzM | The essence of calculus | 3Blue1Brown | embed do verbete EN calculo-otimizacao | Troquei por N2PpRnFqnqY e 962lLfW-8Jo no Tema 15. |
| IHZwWFHWa-w | Gradient descent, how neural networks learn \| Deep Learning Chapter 2 | 3Blue1Brown | videos.en do bloco deep-learning | Troquei por qg4PchTECck e kV1ru-Inzl4 no Tema 16. |
| NgbK43jB4rQ | The Four Color Map Theorem - Numberphile | Numberphile | videos.en do bloco coloracao-grafos | Troquei por h7kqlYUV1l8 e dSK5jTEe-AM no Tema 17. |
| BgLTDT03QtU | Big-O Notation - For Coding Interviews | NeetCode | embed do verbete EN big-o | Troquei por Ee0HzlnIYWQ no Tema 18. |

Além destes, os 30 vídeos dos 15 blocos atuais do C1 (seção 4) estão todos
em uso pelos próprios blocos: nenhum deles pode ser listado como candidato
novo enquanto o bloco dono não for redesenhado.

## 4. Sanidade dos vídeos atuais dos 15 blocos do C1

Todos os 30 itens foram abertos: **30 de 30 vivos** (oEmbed devolve título e
autor) e **nenhum está como não listado** (`isUnlisted=false` na página do
vídeo). Veredito por item, com duração e views lidos na página do vídeo:

| Bloco atual | Vídeo | ID | Duração | Views | Veredito |
|---|---|---|---|---|---|
| fracoes-porcentagem | The meaning of percent (Khan) | Lvr2YsxG10o | 3:01 | 781.369 | vivo e bom: 3 minutos, conceito puro, casa com o tema 1. |
| fracoes-porcentagem | Converting percent to decimal and fraction (Khan) | -gB1y-PMWfs | 3:32 | 1.600.383 | vivo e bom; par natural do anterior. |
| potencias-raizes | Math Antics - Exponents and Square Roots | B4zejSI8zho | 11:08 | 2.423.680 | vivo e bom. Defeito de dado: `desc` em português no arquivo EN. |
| potencias-raizes | Square roots and real numbers (Khan) | BpBh8gvMifs | 10:18 | 544.081 | vivo e bom. Defeito de dado: `desc` em português no arquivo EN. |
| algebra-basica | Algebra Basics: What Is Algebra? - Math Antics | NybHckSEQBI | 12:06 | 11.367.341 | vivo e ótimo (11 milhões de views); melhor peça do tema 3. |
| algebra-basica | Algebra Basics - Solving Basic Equations - Quick Review! | kWOTmyoaWJg | 11:23 | 1.466.848 | vivo e bom; revisão de equações. |
| funcoes-e-graficos | Introduction to functions (Khan) | VhokQhjl5t0 | 9:33 | 1.129.386 | vivo e bom. Defeito de dado: `desc` em português no arquivo EN. |
| funcoes-e-graficos | Shifting functions introduction (Khan) | RttvubuBhAE | 5:37 | 230.258 | vivo e bom. Defeito de dado: `desc` em português no arquivo EN (sem acento em "numero"). |
| notacao-matematica | Sigma Notation and Summation Notation | xavgv1m9feE | 15:40 | 1.265.055 | vivo e bom; continua sendo a melhor aula longa de somatório. |
| notacao-matematica | The Sigma Notation Explained (Math Queen) | -CsZL-6yvNI | 14:49 | 42.258 | vivo, mas canal pequeno (42 mil views) e `desc` em português no arquivo EN; trocaria por Khan/Crash. |
| logica-discreta | Lec 1 \| MIT 6.042J, Fall 2010 | L3LMbpZIKhQ | 44:09 | 2.765.617 | vivo e ótimo; clássico de 44 minutos com 2,7 milhões de views. |
| logica-discreta | 1.6.2 Sets Operations: Video (MIT OCW) | Mhip1rljvRo | 9:15 | 17.206 | vivo, mas fraco: 17 mil views, clipe curto de exercício e o título no dado ("Sets operations (MIT 6.042J)") não bate com o real. |
| conjuntos-funcoes | Introduction to set theory (TrevTutor) | tyDKR4FG3Yw | 16:38 | 2.860.452 | vivo e bom; 2,9 milhões de views, ainda a melhor abertura de conjuntos. |
| conjuntos-funcoes | Introduction to Relations (Neso) | 4Caxyh0zt_o | 7:38 | 540.267 | vivo e bom. |
| teoria-numeros | Encryption and public keys (Khan) | 6-JjHa-qLPk | 6:40 | 502.569 | vivo e bom; motiva o tema com criptografia. |
| teoria-numeros | Modular Arithmetic (Part 1) (Neso) | M42uDLGRSpI | 10:56 | 581.264 | vivo e bom. |
| prob-estatistica | Probability, part 1 (Khan) | 3ER8OkqBdpE | 10:30 | 1.019.609 | vivo e bom. |
| prob-estatistica | 1. Introduction to Statistics (MIT) | VPZD_aij8H0 | 1:18:02 | 2.345.699 | vivo; 78 minutos, pesado para bloco introdutório, ok como aula completa de fecho. |
| algebra-linear | Essence of linear algebra (playlist 3Blue1Brown) | PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab | n/d | n/d | playlist viva (oEmbed ok, autor 3Blue1Brown) e com `thumb` no dado; modelo para playlists novas. |
| algebra-linear | 1. The Geometry of Linear Equations (MIT 18.06) | J7DzL2_Na80 | 39:49 | 2.873.974 | vivo e ótimo; Strang aula 1. |
| calculo-otimizacao | Lec 1 \| MIT 18.01, Fall 2007 | 7K1sB05pE0A | 51:32 | 2.976.366 | vivo e ótimo; 51 minutos, 3 milhões de views. |
| calculo-otimizacao | The paradox of the derivative (3Blue1Brown) | 9vKqVkMQHKk | 16:50 | 4.473.960 | vivo e ótimo. |
| combinatoria-inducao | PERMUTATIONS and COMBINATIONS Review (TrevTutor) | DBugSTeX1zw | 24:15 | 389.407 | vivo e bom; 24 minutos de revisão. |
| combinatoria-inducao | Lecture 2: Contradiction and Induction (MIT 6.1200J) | _NYsYuzMLs0 | 1:19:38 | 56.254 | vivo e bom, mas 80 minutos e 56 mil views (curso novo); ok como aula de fecho. |
| recorrencias-series | 1.8.1 Asymptotic Notations (Abdul Bari) | A03oI0znAoc | 15:46 | 2.531.883 | vivo e ótimo; 2,5 milhões de views. |
| recorrencias-series | Lecture 7: Recurrences (MIT 6.1200J) | PvuwfciiH2U | 1:13:23 | 10.934 | vivo e bom, mas 73 minutos e só 11 mil views; conteúdo forte, alcance baixo. |
| grafos-intro | Algorithms Course - Graph Theory Tutorial from a Google Engineer (freeCodeCamp) | 09_LlHjoEiY | 6:44:39 | 1.857.656 | vivo, mas 6h45 de vídeo num bloco introdutório: pesado demais, candidatos de 5 a 33 minutos listados no tema 17. |
| grafos-intro | Introduction to Graph Theory: A Computer Science Perspective (Reducible) | LFKZLXVO-Dg | 16:25 | 790.453 | vivo e ótimo. |
| big-o | Lecture 1: Algorithmic Thinking, Peak Finding (MIT 6.006) | HtSuA80QTyo | 53:21 | 5.989.395 | vivo e ótimo; 53 minutos, 6 milhões de views. |
| big-o | Lecture 6: Asymptotics (MIT 6.1200J) | 6dQQAn4L24s | 1:18:25 | 13.062 | vivo e bom; 78 minutos, 13 mil views (curso novo). |

Resumo: nenhum morto, nenhum fora do ar. Dois pedem troca por qualidade
(`-CsZL-6yvNI` e `Mhip1rljvRo`), um pede troca por tamanho (`09_LlHjoEiY`,
6h45 num bloco introdutório) e cinco têm `desc` em português no arquivo EN
(lista na seção 5).

## 5. Achados e recomendações para os rascunhos

1. **`desc` em português no arquivo EN** (defeito de dados, não de mídia):
   `potencias-raizes` (B4zejSI8zho, BpBh8gvMifs), `funcoes-e-graficos`
   (VhokQhjl5t0, RttvubuBhAE) e `notacao-matematica` (-CsZL-6yvNI). São
   exatamente os blocos que os temas 2, 4 e 5 substituem: aproveite a
   reescrita para escrever o `desc` em inglês.
2. **Título divergente**: o dado de `logica-discreta` chama Mhip1rljvRo de
   "Sets operations (MIT 6.042J)"; o título real é "1.6.2 Sets Operations:
   Video". Se o item ficar, corrigir o título; minha recomendação é trocar
   (Tema 6 tem alternativas melhores).
3. **Kimberly Brehm mudou de nome**: o canal se chama hoje **SawFin
   Mathematics** (handle `@SawFinMathematics`), e é o mesmo curso "Discrete
   Math" que o YouTube ainda atribui a ela (a descrição do vídeo ZJeBDVMbhJE
   diz "Kimberly Brehm outlines..."). Nos rascunhos, cite "SawFin
   Mathematics" com a nota de que é o canal da Kimberly Brehm, para o leitor
   não achar que é outro curso.
4. **MIT 6.1200J tem alcance baixo** (10 a 56 mil views nas aulas usadas
   hoje) mas é o 6.042 atualizado; os candidatos do Tema 12 e do Tema 15
   usam o 6.041 e o 18.01 clássicos, com milhões de views, o que equilibra.
5. **Nível dos candidatos**: há `intro` em todos os temas menos o 9 (indução
   entra direto em `core`, porque o pré-requisito dela é prova, do tema 8).
   Os temas 7, 8, 10, 11, 14 e 16 têm um item `avançado` de fecho; o resto
   é `core`. Como o campo pode correr em paralelo, `intro` aqui quer dizer
   "primeiro contato do tema", não "antes do Campo 0".
6. **Curiosidade com parcimônia**: Math Sorcerer, Numberphile, Veritasium,
   TED-Ed e Quanta entram só como história/curiosidade de fecho, como pedido
   (7 itens dos 105, cada um marcado como `curiosidade` na tabela).
7. **Zero travessão** nas descrições que eu escrevi. Os títulos das tabelas
   são verbatim do YouTube: onde o título real contém `|` (vários do Khan e
   dois do MIT), o valor aparece escapado como `\|` para não quebrar a
   tabela markdown; o texto que vale para o dado é o do YouTube.
8. **Como usar o banco**: cada tema já vem com 5 ou 6 opções, o que cobre a
   lista `videos[]` do bloco (2 a 3 itens) mais o embed do verbete e uma
   reserva. Antes de aplicar, rodar o dedup real com
   `python3 bot/kyc-editor/tools/kyc_video_fix.py <lote>.json --dry`, que
   confere as URLs contra pt e en e contra os embeds.

## 6. Contagem da verificação

- 105 candidatos em 18 temas, cada um com oEmbed conferido (título e autor);
- 19 playlists conferidas por oEmbed e 17 páginas de curso conferidas por
  HTTP 200 com user agent de navegador;
- 30 vídeos atuais do C1 conferidos por oEmbed + página do vídeo (duração,
  views, `isUnlisted`);
- 7 IDs de conflito conferidos e substituídos;
- dedup rodado contra `videos.en.json`, `articles.en.json` e os dois arquivos PT.

Ferramentas: buscas e oEmbed via script próprio (`yt.py`, pace 1,2 s, retry
em 429); dedup via leitura direta de `data/videos.*.json` e
`data/articles.*.json`. Nenhuma URL foi baixada para dentro do repositório.
