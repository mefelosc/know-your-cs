# C1: o que cada clássico ensina do zero (bibliografia da rampa de Matemática)

Nota de método (verificação em 2026-09-26): cada URL citada foi aberta nesta data
com o comando padrão do projeto (curl, User-Agent de navegador) e devolveu HTTP 200,
exceto onde há ressalva explícita. Dados de edição, autoria e conteúdo só aparecem
quando constavam na fonte aberta. Nada aqui é para copiar: é síntese para PARÁFRASE
nos verbetes. Diretriz do dono aplicada: merge de todos, começando do zero de cada
um; para cada ponto do C1, o que cada livro acrescenta que os outros não têm.

Como usar: Parte A são as fichas (o que cobre, nível, rampa, parafrasear, fonte);
Parte B é a tabela mestra área por área; Parte C são os pares complementares;
Parte D fecha bloco por bloco o `books[]` e as leituras; Parte E confirma as
edições em português; Parte F é o histórico de verificação (todas as URLs).

Premissa da rampa (do dono): tudo o que o resto do atlas cobra da matemática, na
ordem certa, cada bloco um pré-requisito bem explicado. A tagline segue valendo:
a matemática que o código cobra.

## Parte A. Fichas dos clássicos

### A1. Book of Proof, Richard Hammack (3a ed.)

Fonte aberta: site do livro (verificado 200 em 2026-09-26), com PDF integral
livre (verificado 200). O autor mantém a edição no GitHub Pages; a página da
universidade não responde desta rede (ressalva padrão, ver Parte F).

O que cobre e em que nível: transição para prova escrita para quem vem do ensino
médio, partindo literalmente do zero de notação. Estrutura verificada no sumário:
Parte I Fundamentos (1 Conjuntos, 2 Lógica, 3 Contagem); Parte II Provas de
enunciados condicionais (4 Prova direta, 5 Contrapositiva, 6 Contradição);
Parte III Mais provas (7 Enunciados não condicionais, 8 Provas com conjuntos,
9 Refutação, 10 Indução matemática); Parte IV Relações, funções e cardinalidade
(11 Relações, 12 Funções, 13 Provas em cálculo, 14 Cardinalidade de conjuntos).
Nível: primeiro contato sério com demonstração; nada além de matemática de ensino
médio como pré-requisito.

Em que ponto da rampa: é a espinha do bloco de provas e alimenta lógica (cap. 2),
conjuntos e funções (caps. 1, 11, 12), contagem (cap. 3) e indução (cap. 10).
O cap. 13 (provas em cálculo, com limites por épsilon e delta) é a ponte para o
bloco de cálculo e otimização.

O que parafrasear: a ideia de que conjunto é a linguagem franca da matemática e
que demonstração é argumento público, em formato de dedução a partir de definições
e resultados anteriores; refutação por contraexemplo como técnica de primeira
classe; indução como domino bem alinhado (com indução forte e o princípio do menor
contraexemplo apresentados como irmãos); a decisão da técnica pela FORMA do
enunciado antes de escrever qualquer linha.

Nota de licença: Creative Commons BY-NC-ND; por isso mesmo, nos verbetes entra só
a ideia reformulada, nunca trecho do livro.

### A2. How to Prove It: A Structured Approach, Daniel J. Velleman (3a ed., Cambridge)

Fonte aberta: página da editora (verificado 200 em 2026-09-26). A página de
catálogo principal da Cambridge devolve 403 à verificação automatizada (ressalva
padrão); a de Higher Education, que é a do livro, está aberta.

O que cobre e em que nível: a prova como ofício sistemático, do mesmo jeito que
programação estruturada: sumário verificado com 1 Lógica sentencial,
2 Lógica de quantificadores, 3 Provas (com seções de "scratch work"), 4 Relações,
5 Funções, 6 Indução matemática, 7 Teoria dos números, 8 Conjuntos infinitos.
Nível: também para quem vem do ensino médio, mas com ambição de mecânica de prova;
o prefácio (lido na fonte) usa a analogia com programação estruturada, aquela
mesma do Dijkstra.

Em que ponto da rampa: co-lidera o bloco de provas com o Hammack; reforça lógica
(caps. 1 e 2), conjuntos e funções (4 e 5), indução (6) e teoria dos números (7,
com MDC, primos, congruências e RSA como estudo de caso).

O que parafrasear: o processo de RASCUNHO separado da prova final (primeiro
descobrir por que vale, depois escrever bonito); a escolha da técnica pela forma
lógica do alvo (provar um "se e somente se" como dois "se"; provar um "para todo"
começando pela variável arbitrária); a analogia programação estruturada x prova
passo a passo; o apêndice de "Proof Designer" como ideia de prova montável.

### A3. Discrete Mathematics and Its Applications, Kenneth H. Rosen (McGraw-Hill)

Fonte aberta: página da editora (verificado 200 em 2026-09-26), com sumário
completo (13 capítulos, abaixo).

O que cobre e em que nível: o mapa enciclopédico da matemática discreta, com
trilha de exercícios muito extensa. Sumário verificado: 1 Fundamentos (lógica e
provas), 2 Estruturas básicas (conjuntos, funções, sequências, somas, matrizes),
3 Algoritmos, 4 Teoria dos números e criptografia, 5 Indução e recursão,
6 Contagem, 7 Probabilidade discreta, 8 Técnicas avançadas de contagem,
9 Relações, 10 Grafos, 11 Árvores, 12 Álgebra booleana, 13 Modelagem da computação.
Nível: graduação introdutória; cada capítulo funciona sozinho, o que faz dele o
"dicionário" do campo.

Em que ponto da rampa: é a fonte de consulta transversal; na rampa do C1 alimenta
lógica (cap. 1), conjuntos (2), notação de somas (2), teoria dos números (4),
indução (5), contagem (6), prob (7), recorrências (8), grafos (10) e o big-o
via cap. 3.

O que parafrasear: o formato "dar definição formal, exemplo resolvido, exercício"
de tudo; a noção de que o mesmo tema reaparece do discreto ao contínuo; a
organização por técnicas (contagem, provas, recursão) em vez de por conteúdo.
Existe edição brasileira: "Matemática Discreta e suas Aplicações" (ver Parte E).

### A4. Mathematics for Computer Science (6.042), Lehman, Leighton e Meyer (MIT, Creek gratis)

Fonte aberta: PDF oficial da edição de 2018 (verificado 200), página do curso
6.042 no site da disciplina (verificado 200) e versão do MIT OCW do curso
(verificado 200). Licença Creative Commons BY-SA (consta na capa do PDF).

O que cobre e em que nível: a "matemática que a computação cobra", versão
pedagógica feita para a sala de aula. Sumário verificado (22 capítulos):
1 O que é uma prova; 2 Boa ordenação; 3 Fórmulas lógicas; 4 Tipos de dados
matemáticos; 5 Indução; 6 Máquinas de estado; 7 Tipos de dados recursivos;
8 Conjuntos infinitos; 9 Teoria dos números; 10 Grafos dirigidos e ordens
parciais; 11 Redes de comunicação; 12 Grafos simples; 13 Grafos planares;
14 Somas e assíntotas; 15 Regras de contagem; 16 Funções geradoras;
17 Eventos e espaços de probabilidade; 18 Probabilidade condicional;
19 Variáveis aleatórias; 20 Desvio da média; 21 Passeios aleatórios;
22 Recorrências. Nível: primeiro ano de CS; usa o próprio conteúdo como curso.

Em que ponto da rampa: é a segunda espinha (com os clássicos de prova) e a mais
"código cobra" de todas: prova (1 e 2), lógica (3), conjuntos (4), indução (5),
números (9), grafos (10 a 12), somas e assíntotas (14, a matemática do big-o),
contagem (15), recorrências (22) e probabilidade (17 a 20).

O que parafrasear: o template de prova por boa ordenação; a ideia de INVARIANTE
de máquina de estado (o mesmo pensamento de invariante de laço que o C3 cobra);
somas e assíntotas como ferramenta de estimar antes de medir; as "histórias de
contagem" que viram ponte entre contagem e probabilidade.

### A5. Um Convite à Matemática, Daniel Cordeiro de Morais Filho (SBM, 4a ed. 2024)

Fonte aberta: página da loja da SBM (verificado 200 em 2026-09-26; 377 páginas,
sumário comentado abaixo).

O que cobre e em que nível: compêndio PT-BR de técnica de demonstração para quem
ainda não viu prova na escola: notações usuais, sentenças, definição e
demonstração de teoremas, modelos axiomáticos, conjecturas e problemas famosos,
princípio de indução, números de Fermat, primos gêmeos e, conforme a descrição da
própria página, um "resumo e tabela-resumo das técnicas de demonstração".

Em que ponto da rampa: reforço PT-BR de provas e indução; ótimo para o leitor que
precisa da versão em português com tom de conversa.

O que parafrasear: a tabela-resumo de técnicas (o verbete de provas ganha um
"quando usar cada técnica" feito daqui); o tom de convite, de que provar não é
dom, é ofício aprendível.

### A6. A Friendly Introduction to Number Theory, Joseph H. Silverman (Pearson, 4a ed.)

Fonte aberta: página da editora (verificado 200 em 2026-09-26), com sumário.

O que cobre e em que nível: teoria dos números "amigável", baseada em conjectura
e experimentação: triplas pitagóricas, soma de quadrados, divisibilidade e MDC,
equação linear e MDC, fatoração única, congruências, potências e Pequeno Teorema
de Fermat, fórmula de Euler, função fi e teorema chinês do resto, primos,
primos de Mersenne, primos gêmeos, quadrados mágicos e criptografia, teste de
primalidade e números de Carmichael, códigos "inquebráveis" (RSA), raízes e
logaritmos discretos, curvas elípticas (o livro termina mostrando a ponte com
Wiles e o Último Teorema de Fermat). Nível: primeiro curso; a página diz que não
exige mais que álgebra de ensino médio.

Em que ponto da rampa: bloco de teoria dos números; também empresta o método
(conjecturar com dados, testar, provar) para o bloco de provas.

O que parafrasear: o ciclo conjectura-experimento-prova como rotina de
investigação (mais próximo de depurar do que de decorar); MDC pelo algoritmo de
Euclides; congruência como aritmética de relógio; Fermat e Euler como atalhos de
potência; RSA como fecho de curso que usa tudo o que veio antes.

### A7. Os elementos, Euclides (tradução PT-BR de Irineu Bicudo, Editora UNESP)

Fontes abertas: página da UNESP (verificado 200 em 2026-09-26; 13 livros, 465
proposições, primeira tradução completa ao português feita do grego), edição
digital de referência na Clark University (verificado 200, com texto de Heath) e
o arquivo histórico do Clay Mathematics Institute (verificado 200; manuscrito
Bodleian D'Orville 301, copiado em 888 d.C., texto grego de Heiberg).

O que cobre e em que nível: o documento fundador do método axiomático: definições,
postulados e noções comuns, dos quais 465 proposições são demonstradas em cadeia
(geometria da régua e compasso e teoria dos números). Para o C1 interessam os
Livros VII e IX (teoria dos números: algoritmo de Euclides, infinitos primos).

Em que ponto da rampa: bloco de provas (origem histórica do "provar a partir de
definições"), teoria dos números (VII e IX) e trigonometria/geometria como
pano de fundo histórico.

O que parafrasear: a ideia de conhecimento como cadeia de deduções com base
explícita; o algoritmo de Euclides em versão geométrica; a prova de que os primos
são infinitos (Livro IX) como primeiro grande "argumento impossível"; a leitura
de época sem retratos: manuscrito, diagramas, figuras de objetos.

### A8. Concrete Mathematics, Graham, Knuth e Patashnik (Addison-Wesley, 2a ed.)

Fontes abertas: página da editora (verificado 200), página de Knuth sobre o livro
(verificado 200; biografias confirmam os três autores) e amostra oficial de
capítulos da editora (verificado 200, com sumário e cap. 3).

O que cobre e em que nível: técnicas matemáticas para analisar algoritmos,
partindo de problemas recorrentes: 1 Problemas recorrentes; 2 Somas; 3 Funções
inteiras (pisos e tetos); 4 Teoria dos números; 5 Coeficientes binomiais;
6 Números especiais; 7 Funções geradoras; 8 Probabilidade discreta;
9 Assíntotas. Nível: segundo ano; o livro se apresenta como "curso de matemática
para ciência da computação", não como referência.

Em que ponto da rampa: bloco de recorrências e séries (caps. 1, 2 e 7), contagem
(5), teoria dos números (4, visão de algoritmo), assíntotas (9, o coração do
big-o) e probabilidade discreta (8).

O que parafrasear: somas como objeto que se manipula (não só se calcula); resolver
a recorrência antes de escrever o código; o cap. 9 para dar rigor à notação O
(hierarquia de funções, manipulação de O, o que constante esquecida significa);
Torre de Hanói e Josefo como narrativas recorrentes que dão continuidade ao
verbete de recorrências.

### A9. Análise Combinatória e Probabilidade (Morgado, Pitombeira, Carvalho e Fernandez) e Progressões e Matemática Financeira (Wagner, Morgado e Zani), SBM

Fontes abertas: páginas da loja da SBM (verificadas 200 em 2026-09-26): o
primeiro com 14a ed. de 2020, 292 páginas; o segundo na série Coleção do
Professor de Matemática.

O que cobre e em que nível: contagem SEM fórmula pronta, exatamente o que a
descrição da página promete: inclusão-exclusão, permutações caóticas, lemas de
Kaplansky, princípio da reflexão, princípio de Dirichlet (casa dos pombos) e o
bloco final de binomiais (Pascal, binômio de Newton, polinômio de Leibniz);
o segundo volume cobre PA e PG com matemática financeira como aplicação.

Em que ponto da rampa: combinatoria (principal), indução (problemas), prob
(intuição combinatória) e recorrencias-series (progressões como pré-requisito
gentil, juros compostos como PG).

O que parafrasear: contar é resolver problema, fórmula é atalho final e não ponto
de partida; o método de "representar o objeto da contagem" (strings, grades,
caminhos) antes de contar; Dirichlet como primeira prova não construtiva útil.

### A10. Introduction to Probability, Joseph K. Blitzstein e Jessica Hwang (Chapman & Hall/CRC, 2a ed. 2019)

Fontes abertas: página da editora (verificado 200; 634 páginas, 2a edição,
copyright 2019), playlist oficial do curso Stat 110 no YouTube (verificado 200,
oEmbed do primeiro vídeo confere) e cópia gratuita dos autores: o endereço
probabilitybook.net redireciona para este arquivo no Google Drive (verificado
200). A página do curso em Harvard bloqueia verificação automatizada (ressalva).

O que cobre e em que nível: probabilidade por intuição e histórias, do zero:
as descrições verificadas falam de espaço amostral e contagem, probabilidade
condicional, variáveis aleatórias e esperança nos primeiros capítulos, e adiante
cadeias de Markov, Monte Carlo e processos de Poisson (a página cita PageRank e
MCMC como aplicações). Cada capítulo termina com seção de simulação em R.
Nível: primeiro curso universitário, com contagem como porta de entrada.

Em que ponto da rampa: bloco de probabilidade; é o livro "narrativo" do tema,
complementando o braço formal (MIT 18.05) e o braço CS (6.042 caps. 17 a 20).

O que parafrasear: variável aleatória como FUNÇÃO do espaço amostral (a ponte com
funções já ensinadas); esperança por indicadores ("story proofs"); condicional e
Bayes com árvore e tabela; simular antes de discutir (o código como laboratório
de probabilidade, que o C2 cobra de novo).

### A11. Fundamentos de Matemática Elementar, coleção de Iezzi e colaboradores (Atual)

Fonte aberta: páginas de livraria verificadas 200 em 2026-09-26 (vol. 1, Conjuntos
e Funções; vol. 11, Matemática Comercial, Financeira e Estatística Descritiva)
e a digitalização da coleção completa no Internet Archive (verificado 200, com
ressalva de cópia não oficial). Títulos dos 11 volumes conferidos na própria
digitalização: 1 Conjuntos e funções; 2 Logaritmos; 3 Trigonometria;
4 Sequências, matrizes e determinantes; 5 Análise combinatória e probabilidade;
6 Complexos, polinômios e equações; 7 Geometria analítica; 8 Limites, derivadas
e noções de integral; 9 Geometria plana; 10 Geometria espacial; 11 Matemática
comercial, financeira e estatística descritiva. Sumário do vol. 1 conferido no
texto (Noções de lógica; Conjuntos; Conjuntos numéricos; Relações; Introdução às
funções; Função afim; Quadráticas; Modular; Outras elementares; Composta e
inversa).

O que cobre e em que nível: o curso escolar brasileiro inteiro, em nível de
exaustão de exercícios: teoria curta seguida de centenas de exercícios, dos
elementares aos de olimpíada. Não é livro de demonstração; é a rampa de fluência.

Em que ponto da rampa: alimenta quase todos os blocos iniciais: frações e
porcentagem (vols. 1 e 11), potências e logaritmos (2), álgebra e funções (1),
trigonometria (3), combinatória e probabilidade (5), matrizes (4), limites e
derivadas (8), estatística descritiva (11).

O que parafrasear: os volumes são o "banco de problemas" do C1 e a fonte PT-BR
da estatística descritiva (vol. 11: séries, tabelas, gráficos, médias, desvios);
a organização didática de cada volume (definir, exemplificar, exercitar) vira o
ritmo dos verbetes; nada de teorema: paráfrase de MÉTODO e de exemplo.

### A12. Estatística descritiva aberta: OpenIntro IMS, Think Stats e Seeing Theory (gratuitos)

Fontes abertas: Introduction to Modern Statistics, 2a ed. (verificado 200, no
GitHub Pages do projeto; autoras Mine Cetinkaya-Rundel e Johanna Hardin),
Think Stats de Allen B. Downey (verificado 200, Green Tea Press) e Seeing Theory
da Brown University (verificado 200).

O que cobre e em que nível: estatística com dados de verdade, do resumo de uma
variável à inferência, com viés computacional (IMS usa dados reais em cada
capítulo; Think Stats ensina estatística escrevendo código em Python; Seeing
Theory visualiza probabilidade e estatística). Nível: intro universitária,
gratuita e legal.

Em que ponto da rampa: bloco de estatística descritiva (principal, junto com
FME 11) e reforço de probabilidade (Seeing Theory).

O que parafrasear: descrever dados antes de modelar (média, mediana, quartis,
dispersão, gráficos); a ligação direta com código (o C2 usa Python, então
Think Stats é ponte natural); visualização como raciocínio, não enfeite.

### A13. Introduction to Linear Algebra, Gilbert Strang (Wellesley-Cambridge, 5a ed.)

Fontes abertas: site do livro em MIT (verificado 200), curso 18.06 do MIT OCW
(verificado 200) com a página de leituras (verificado 200) que mapeia cada aula
por seção do livro: 1.1-2.1 geometria das equações lineares; 2.2-2.7 eliminação,
matrizes, LU; 3.1-3.6 espaços vetoriais, subespaços, base, os quatro
subespaços; 4.1-4.4 ortogonalidade, projeções, mínimos quadrados, Gram-Schmidt;
5.1-5.3 determinantes; 6.1-6.7 autovalores, diagonalização, EDOs, simétricas,
definidas positivas, SVD; 8.1-8.3 transformações lineares; 10.1-10.5 aplicações
(grafos e redes, Markov, programação linear, Fourier); 11.1-11.3 álgebra linear
numérica.

O que cobre e em que nível: a álgebra linear com intuição geométrica e aplicação
em primeiro lugar, na ordem do curso MIT; o site anuncia as edições 5a e 6a.
Nível: primeiro curso de faculdade; vídeos do próprio curso estão no OCW.

Em que ponto da rampa: bloco de álgebra linear (principal); também alimenta
otimização (mínimos quadrados em 4.3), grafos (10.1) e probabilidade (Markov,
10.3).

O que parafrasear: matriz como TRANSFORMAÇÃO (não tabela de números); eliminação
de Gauss como primeiro algoritmo não trivial da rampa; os quatro subespaços como
retrato de uma matriz; mínimos quadrados como ponte para estatística e ML;
autovalores como direções que a transformação não gira.

### A14. Linear Algebra Done Right, Sheldon Axler (Springer, 4a ed., acesso aberto)

Fontes abertas: site do autor (verificado 200), PDF da 4a edição em acesso aberto
(verificado 200; licença Creative Commons BY-NC) e página dos 50 vídeos gratuitos
do livro (verificado 200). O site confirma: tradução em português em preparação
na edição impressa (ver Parte E).

O que cobre e em que nível: a álgebra linear "feita certo" na visão do autor:
espaços vetoriais e transformações lineares primeiro, determinantes por ÚLTIMO
(cap. 9), porque o determinante deriva do operador e não o contrário. Sumário
verificado: 1 Espaços vetoriais; 2 Espaços de dimensão finita; 3 Transformações
lineares (com o Teorema Fundamental das transformações lineares); 4 Polinômios;
5 Autovalores e autovetores; 6 Espaços com produto interno; 7 Operadores em
espaços com produto interno (teorema espectral); 8 Operadores em espaços
complexos (forma de Jordan); 9 Álgebra multilinear e determinantes.
Nível: segundo contato; pressupõe gosto por demonstração (casa com os blocos de
provas já vencidos no C1).

Em que ponto da rampa: bloco de álgebra linear (aprofundamento) e leitura de
contraste com Strang; o cap. 9 fecha a história do determinante.

O que parafrasear: o "por que" das definições; determinante como volume e
multiplicador depois de entender operadores; teorema espectral como promessa
(quando a matriz se deixa diagonalizar por base ortonormal).

### A15. Álgebra Linear, José Luiz Boldrini e colaboradores (Harbra, 4a ed.)

Fonte aberta: página da editora (verificado 200 em 2026-09-26; a página confirma
a 4a edição).

O que cobre e em que nível: o curso clássico brasileiro, no ritmo de uma
disciplina semestral: 1 Matrizes (com uma seção surpresa: cadeias de Markov em
"Processos aleatórios"); 2 Sistemas de equações lineares (da forma escada às
soluções); 3 Determinante e matriz inversa; 4 Espaço vetorial; 5 Transformações
lineares; 6 Autovalores e autovetores; 7 Diagonalização de operadores;
8 Produto interno (Gram-Schmidt); 9 Tipos especiais de operadores;
10 Formas lineares, bilineares e quadráticas; 11 Classificação de cônicas e
quádricas; 12 Resolução de sistemas de equações diferenciais; 13 Processos
iterativos;
14 Conjuntos convexos e programação linear. Os planos de curso sugeridos na
própria obra combinam 1-11 (completo), 1-8 mais 12, 13 ou 14 (ênfases).

Em que ponto da rampa: alternativa PT-BR principal ao Strang/Axler; o cap. 14
(programação linear) é a ponte mais direta do C1 para otimização; o cap. 1.5
(Markov) liga com probabilidade.

O que parafrasear: a ordem matricial brasileira clássica; a seção de cadeias de
Markov como primeiro uso real de matrizes; o cap. 14 como "otimização começou
aqui" (função objetivo linear e restrições).

### A16. Elon Lages Lima, Álgebra Linear e Análise Real vol. 1 (IMPA, Coleção Matemática Universitária)

Fontes abertas: páginas do IMPA (verificadas 200 em 2026-09-26): Álgebra Linear
(10a ed. de 2020, 356 páginas; a página conta que levou o Jabuti de Ciências
Exatas e que não exige conhecimento prévio da área; entre os tópicos dos 22
capítulos: eliminação gaussiana, método de Lagrange, valores singulares,
pseudo-inversa, equações a diferenças finitas, soma direta e projeção,
operadores normais e ortogonais, polinômio característico) e Análise Real vol. 1
(funções de uma variável; capítulos conferidos em cópia digital: 1 Conjuntos
finitos e infinitos, 2 Números reais, 3 Sequências, 4 Séries, 5 Noções
topológicas, 6 Limites de funções, 7 Funções contínuas, 8 Derivadas, 9 Taylor,
10 Integral de Riemann, 11 Cálculo com integrais, 12 Sequências e séries de
funções).

O que cobre e em que nível: os dois títulos de maturidade da matemática
brasileira: a álgebra linear em nível de rigor "de autor", e a análise como o
degrau seguinte ao cálculo, para quem quiser subir a régua.

Em que ponto da rampa: álgebra linear em versão rigorosa (alternativa ao Axler
em PT-BR) e, na análise, o horizonte de quem termina cálculo e otimização; o
cap. 12 da Análise (séries) conversa com recorrências e séries.

O que parafrasear: para o verbete de álgebra linear, a postura de que vetor é
elemento de espaço vetorial antes de ser seta; para o horizonte do cálculo,
a ideia de que limite é definição, não intuição.

### A17. Um Curso de Cálculo, Hamilton Luiz Guidorizzi (LTC/GEN, vols. 1-4)

Fonte aberta: página de livraria (verificado 200 em 2026-09-26; edição atual em
4 volumes). O site da editora devolve 405 à verificação automatizada (ressalva
padrão). Sumário do vol. 1 conferido no material de abertura do livro
(17 capítulos): 1 Números reais; 2 Funções (inclui seno e cosseno); 3 Limite e
continuidade; 4 Extensões do conceito de limite; 5 Teoremas do anulamento, do
valor intermediário e de Weierstrass; 6 Exponencial e logarítmica; 7 Derivadas;
8 Funções inversas; 9 Estudo da variação (TVM, máximos e mínimos); 10 Primitivas;
11 Integral de Riemann; 12 Técnicas de primitivação;
13 Mais aplicações da integral e coordenadas polares; 14 Equações diferenciais
de 1a ordem; 15 Teoremas de Rolle, do valor médio e de Cauchy;
16 Polinômio de Taylor; 17 Arquimedes, Pascal, Fermat e o cálculo de áreas,
com apêndices (supremo, demonstrações, construção dos reais). Do vol. 2 constam
capítulos como 4 Aplicações à estatística, 5 Equações diferenciais, 6-14 cálculo
em R^n (gradiente, derivadas parciais), 15 TVM e Taylor, 16 Máximos e mínimos,
17 Mínimos quadrados.

O que cobre e em que nível: o cálculo de uma variável no padrão brasileiro
completo, com rigor demonstrado em apêndices; a partir do vol. 2, o cálculo
vetorial.

Em que ponto da rampa: bloco de cálculo e otimização em versão PT-BR (caps. 7-9
do vol. 1 para derivada e máx/mín; caps. 16 e 17 do vol. 2 para Taylor, máx/mín
em várias variáveis e mínimos quadrados); cap. 2 do vol. 1 é apoio ao bloco de
trigonometria; cap. 1, ao de notação.

O que parafrasear: a definição de derivada como limite e seu uso prático; o
roteiro de máximos e mínimos (candidatos, teste, comparação); Taylor como
aproximação local (o que o código faz o tempo todo); o cap. 17 do vol. 1 como
ponte histórica elegante entre áreas.

### A18. Calculus, Michael Spivak (Publish or Perish, 4a ed.)

Fonte aberta: página oficial da editora (verificado 200 em 2026-09-26; a 4a
edição tem 29 capítulos em cinco partes, dois capítulos estrelados opcionais,
epílogo de construção dos reais e mais de 625 problemas).

O que cobre e em que nível: o cálculo como "o lugar onde o pensamento matemático
começa" (propósito declarado pelo autor na página aberta): propriedades básicas
dos números, funções, limites com épsilon, continuidade, os três teoremas
difíceis, cotas superiores, derivadas, integrais, o teorema fundamental,
funções trigonométricas, logaritmo e exponencial, convergência, séries e um
epílogo de corpo ordenado completo. Nível: exige maturidade de prova; é o
livro de rigor, famoso pela dificuldade dos exercícios.

Em que ponto da rampa: aprofundamento do bloco de cálculo e otimização; é a
leitura de contraste com o Stewart (rigor x operação) e com o Guidorizzi
(que equilibra os dois).

O que parafrasear: a exigência de que "limite" se defina com quantificadores
(casa com o bloco de provas); a prova dos teoremas que o curso operacional usa
sem demonstrar; a lição de que fórmula sem justificativa é dívida técnica.

### A19. Cálculo, James Stewart, Daniel Clegg e Saleem Watson (Cengage)

Fonte aberta: site companion oficial do livro (verificado 200 em 2026-09-26,
com recursos por capítulo). A página de produto da editora devolveu 302 à
verificação automatizada (ressalva padrão). Há edição brasileira em dois
volumes (ver Parte E).

O que cobre e em que nível: o curso operacional padrão das faculdades: funções,
limites, derivadas, integrais e séries, com milhares de exercícios graduados e
problemas aplicados. Nível: primeiro ano; é o livro para ganhar mão, não para
aprender a provar.

Em que ponto da rampa: prática do bloco de cálculo e otimização; as seções de
trigonometria e funções elementares servem de apoio aos blocos iniciais; os
capítulos de séries entram em recorrências e séries.

O que parafrasear: a organização "exemplo resolvido, exercício A, exercício B";
o hábito de checar a resposta contra a intuição; o tratamento aplicado de
máximos e mínimos que o Guidorizzi formaliza.

### A20. Mathematics for Machine Learning, Deisenroth, Faisal e Ong (Cambridge, PDF aberto)

Fontes abertas: site do livro (verificado 200) e PDF integral (verificado 200);
o site declara que os PDFs seguem disponíveis de graça. Sumário conferido:
Parte I Fundamentos (1 Introdução; 2 Álgebra linear; 3 Geometria analítica;
4 Decomposições de matrizes; 5 Cálculo vetorial; 6 Probabilidade e distribuições;
7 Otimização contínua); Parte II Problemas centrais (8 Quando modelos encontram
dados; 9 Regressão linear; 10 PCA; 11 Modelos de mistura gaussianas;
12 Classificação com SVMs).

O que cobre e em que nível: a matemática que a prática de ML cobra, na dose
certa: primeiro as quatro áreas (álgebra linear, geometria, cálculo, otimização,
probabilidade), depois aplicações. Nível: graduação; autorizado a ser lido em
paralelo com a rampa do C1 (o próprio livro tem dois modos de leitura).

Em que ponto da rampa: álgebra linear (caps. 2 a 4), cálculo e otimização
(caps. 5 e 7, com descida de gradiente e otimização com restrições),
probabilidade (cap. 6) e a costura final com ML (caps. 9 a 12, território do C13).

O que parafrasear: descida de gradiente como "rolar colina abaixo" com passo
controlado; decomposições como ferramentas de compressão e ruído; a ideia de
que estatística e álgebra linear são uma língua só no ML.

### A21. A Matemática do Ensino Médio, vols. 1 a 3 (SBM, Coleção do Professor de Matemática)

Fontes abertas: páginas da loja da SBM (verificadas 200 em 2026-09-26): vol. 1
(11a ed. de 2016; conjuntos, números reais, funções afim, quadrática, polinomial,
exponencial, logarítmica e trigonométricas), vol. 2 (8a ed. de 2025;
progressões aritméticas e geométricas com matemática financeira, análise
combinatória, probabilidade e geometria espacial), vol. 3 (7a ed. de 2016;
geometria analítica, vetores, matrizes, determinantes, sistemas, números
complexos, polinômios).

O que cobre e em que nível: a matemática escolar brasileira escrita por
pesquisadores, para o professor: rigor no nível do ensino médio, com atenção às
armadilhas de sala de aula. É a versão "professor" da rampa elementar.

Em que ponto da rampa: funções e gráficos (vol. 1), recorrências e séries
(vol. 2, progressões), matrizes e álgebra linear elementar (vol. 3),
probabilidade básica (vol. 2).

O que parafrasear: a leitura brasileira de cada tema (dar contexto ao leitor
local); a sequência de ensino médio como espelho da rampa; as observações
anti-armadilha (erros típicos que o livro prefere prevenir).

### A22. Camada aberta de apoio (grátis e legal)

Fontes abertas (todas verificadas 200 em 2026-09-26): OpenStax Calculus vol. 1,
OpenStax Precalculus, OpenStax Álgebra e Trigonometria (edição PT-BR), Calculus
Made Easy (Silvanus Thompson, Project Gutenberg), Active Calculus, MIT OCW
18.01 (cálculo de uma variável), grafos de Reinhard Diestel, playlists do
3Blue1Brown (Essência da álgebra linear e Essência do cálculo; primeiro vídeo
de cada uma conferido por oEmbed do YouTube). A página do IME-USP de algoritmos
para grafos já em uso no repo não responde desta rede (000; ressalva padrão,
manter como no C0 com berkeley).

O que cobre e em que nível: os complementos gratuitos de cada área: Precalculus
e Álgebra e Trigonometria para a rampa elementar; Calculus e Active Calculus
como alternativas abertas ao Stewart; Thompson para a intuição histórica;
18.01 para videoaulas; Diestel para grafos; 3Blue1Brown para intuição visual
(álgebra linear e cálculo).

Em que ponto da rampa: espalhados (ver Parte D); servem como leitura 1 das
listas por bloco quando há versão gratuita legal.

O que parafrasear: praticamente nada (são apoio de exercício e intuição);
nos verbetes entram como leituras e vídeos, nunca como texto base.

## Parte B. Tabela mestra (área × livro × papel na rampa × o que contribui)

| Área do C1 | Livro (ficha) | Papel na rampa (blocos) | O que contribui (parafraseado) |
|---|---|---|---|
| Rampa elementar: frações, potências, álgebra | FME vols. 1, 2 e 11 (A11) | fracoes-porcentagem, potencias-raizes, algebra-basica | método e banco de problemas do curso escolar; vol. 11 é a fonte PT-BR de porcentagem e descritiva |
| Rampa elementar: funções | A Matemática do EM vol. 1 (A21) | funcoes-e-graficos | funções por família (afim, quadrática, exponencial, log) com olhar de professor |
| Rampa elementar: trigonometria | SBM Trigonometria Números Complexos + FME 3 (SBM; ver D5) | trigonometria | razões no triângulo, círculo trigonométrico, história e aplicações |
| Lógica | Rosen cap. 1 (A3); 6.042 caps. 1 e 3 (A4); BoP cap. 2 (A1) | logica-discreta | definições formais de proposição e conectivo; quantificadores; o mesmo conteúdo em três doses |
| Provas | Book of Proof (A1); Velleman (A2); 6.042 (A4); Um Convite (A5); Euclides (A7) | provas-e-demostracoes | técnica como ofício; rascunho e forma; origem histórica do método |
| Conjuntos e funções | 6.042 cap. 4 (A4); Rosen cap. 2 (A3); BoP caps. 1, 11 e 12 (A1); FME 1 (A11) | conjuntos-funcoes | conjunto como tipo de dado matemático; relação como tabela; função como regra |
| Indução | 6.042 caps. 2 e 5 (A4); BoP cap. 10 (A1); Velleman cap. 6 (A2) | inducao | indução, indução forte, menor contraexemplo e o template de prova |
| Teoria dos números | Silverman (A6); 6.042 cap. 9 (A4); Euclides VII e IX (A7); Concrete Math cap. 4 (A8) | teoria-numeros | conjectura-experimento-prova; MDC, congruência, Fermat/Euler, RSA |
| Contagem | Morgado et al. (A9); BoP cap. 3 (A1); Rosen cap. 6 (A3); Concrete Math cap. 5 (A8) | combinatoria | contar sem fórmula; inclusão-exclusão; casa dos pombos; binomiais |
| Somas, recorrências e séries | Concrete Mathematics (A8); 6.042 cap. 22 (A4); Progressões (SBM) (A9); FME 4 (A11) | recorrencias-series | somas manipuláveis; recorrência antes do código; PA/PG e juros |
| Grafos | 6.042 caps. 10 a 12 (A4); Rosen cap. 10 (A3); Diestel (A22) | grafos-intro | modelos de rede e dependência; grau, caminho, conectividade; DAG e ordenação |
| Probabilidade | Blitzstein (A10); 6.042 caps. 17 a 20 (A4); Rosen cap. 7 (A3) | prob-estatistica | espaço amostral; condicional e Bayes; variável aleatória e esperança; variância |
| Estatística descritiva | FME 11 (A11); IMS e Think Stats (A12) | estatistica-descritiva | resumir antes de modelar; gráficos; média contra mediana; dispersão |
| Álgebra linear | Strang (A13); Axler (A14); Boldrini (A15); Elon (A16); MML caps. 2 a 4 (A20) | algebra-linear | transformação em vez de tabela; eliminação; subespaços; autovalores; SVD |
| Cálculo e otimização | Guidorizzi (A17); Spivak (A18); Stewart (A19); MML caps. 5 e 7 (A20) | calculo-otimizacao | limite e derivada; máx/mín; Taylor; gradiente; descida de gradiente |
| Análise (horizonte) | Elon Análise Real vol. 1 (A16); Caminha, TME vols. 1, 3 e 5 (SBM) | pós-C1 (calculo, recorrencias) | limite como definição; séries; a escada para o rigor |
| Método geral | Rosen (A3); 6.042 (A4) | todos | "dicionário" e "curso": definição formal + exemplo + exercício, sem susto |

## Parte C. Pares complementares

Book of Proof e Velleman sobre provas: o primeiro é expressão (fala matemática
desde a primeira página, refutação e indução como temas naturais); o segundo é
sistematização (fórmula de decisão por tipo de enunciado, rascunho separado da
redação). Um ensina a se expressar, o outro organiza a oficina.

Rosen e 6.042 sobre discretos: Rosen é largo (13 capítulos, milhares de
exercícios, serve de dicionário); 6.042 é focado no que a computação cobra
(máquinas de estado, invariantes, assíntotas, passeios aleatórios). Enciclopédia
contra curso sob medida.

Book of Proof e 6.042 sobre indução: BoP ensina a técnica como generalização do
dominó; 6.042 ensina a mesma técnica em contexto de CS (provas de corretude,
recursão) com o template de boa ordenação. Técnica contra uso.

Concrete Mathematics e 6.042 sobre somas e assíntotas: o CM transforma somas em
arte (manipulação, funções geradoras) e o 6.042 usa somas como ferramenta de
estimativa; o cap. 9 do CM é o rigor que a notação O do 6.042 pressupõe. Ofício
contra engenharia.

Silverman e 6.042 (cap. 9) sobre números: Silverman faz doutrina com conjectura
e experimento (primos gêmeos, curvas elípticas); 6.042 prova e usa (MDC, Euler,
RSA) com seriedade de engenharia. Laboratório contra cofre.

Strang e Axler sobre álgebra linear: Strang começa na geometria e nas aplicações
(eliminação, projeções, mínimos quadrados, SVD cedo); Axler começa na estrutura
(espaço vetorial e transformação antes de matriz, determinante por último).
Intuição acionável contra arquitetura conceitual. Boldrini e Elon entram como as
versões brasileiras: Boldrini pela porta matricial com aplicação (até programação
linear no cap. 14), Elon pela porta do rigor com o gosto de "curso de autor".

Guidorizzi, Spivak e Stewart sobre cálculo: Stewart dá mão (milhares de
exercícios, cálculo aplicado); Guidorizzi dá o padrão brasileiro demonstrando nos
apêndices o que usa no corpo; Spivak dá o rigor e a pergunta "por que".
Operação, equilíbrio e fundamento.

MML e Guidorizzi/Spivak sobre cálculo de várias variáveis e otimização: MML
apresenta gradiente, Jacobiano e descida de gradiente como ferramenta de
machine learning (cap. 5 e 7); Guidorizzi demonstra com definições e teoremas;
Spivak justifica a base. Uso, técnica e prova.

Blitzstein e 6.042 (17 a 20) sobre probabilidade: Blitzstein é histórias e
intuição com simulação em R; 6.042 é probabilidade como ferramenta de análise de
algoritmos (esperança de variáveis aleatórias, desvio, passeios). Contar casos
contra estimar custos.

Blitzstein e FME 11/IMS sobre estatística: Blitzstein modela a incerteza (do
zero); FME 11 e IMS resumem dados observados. Modelo contra resumo.

Euclides e os modernos sobre prova: Euclides exibe a cadeia (definição,
postulado, proposição) e prova por impossibilidade; os modernos (BoP, Velleman)
dão o mesmo em notação e método de decisão. Origem contra instrumento.

FME e A Matemática do EM sobre a rampa elementar: FME exaure em exercícios (o
curso todo em 11 volumes); A Matemática do EM pensa como professor (poucos
exercícios, muita advertência didática). Fluência contra consciência.

Hammack/6.042 e Blitzstein/MML sobre grátis e legal: os quatro são PDFs abertos
oficiais dos autores: a espinha do C1 não custa nada; os pagos (Rosen, Stewart,
Velleman) entram como leitura de contraste e consulta, não como obrigação.

## Parte D. Lista final por bloco (19 blocos na ordem sugerida da rampa)

Regra de triagem: (1) o livro que cobre o bloco do ZERO vira `books[]`;
(2) as leituras trazem ou o contraponto de rigor (mais formal ou mais prático)
ou a versão gratuita/PT-BR; (3) nada entra sem acrescentar algo que o canônico
não dá. Ordem sugerida: os 15 blocos atuais, com os 4 novos encaixados
(trigonometria após funções; provas após lógica; indução separada de
combinatória; descritiva antes de probabilidade). Onde a posição for discutível,
está anotado no próprio bloco.

### D1. fracoes-porcentagem
- books[]: FME vol. 1, cap. III (conjuntos numéricos: racionais, decimais) e
  FME vol. 11 (razão, porcentagem, juros).
- leituras: 1) A Matemática do EM vol. 1 (SBM) (200): o tratamento de "número"
  e proporção com olho de professor; 2) OpenStax Precalculus (grátis, 200):
  pré-cálculo com muitos exercícios.
- parafrasear: as três escritas do mesmo número (fração, decimal, porcentagem)
  e a porcentagem como fração de cem; regra de três como proporção, não receita.

### D2. potencias-raizes
- books[]: FME vol. 2 (logaritmos) e "Logaritmos" de Elon Lages Lima (SBM).
- leituras: 1) "Logaritmos" (SBM) (200): o tema com a elegância de quem
  escreveu; 2) OpenStax Álgebra e Trigonometria PT-BR (grátis, 200):
  álgebra elementar com exercícios.
- parafrasear: potência como abreviação de produto e log como desfazer;
  propriedades como atalhos de contagem; notação científica e escalas.

### D3. algebra-basica
- books[]: FME vol. 1, caps. V a VII (função afim e quadrática) e
  Tópicos de Matemática Elementar vol. 1 (Caminha, SBM).
- leituras: 1) TME vol. 1 Números Reais (SBM) (200): rigor elementar sobre o
  corpo dos reais; 2) OpenStax Precalculus (grátis, 200): pré-cálculo
  com muitos exercícios.
- parafrasear: resolver como desfazer operações (equação como balança);
  quadrática por completar quadrado e por Bhaskara; fatoração como organização.

### D4. funcoes-e-graficos
- books[]: A Matemática do EM vol. 1 (SBM) (200) e FME vol. 1 (caps. V a X).
- leituras: 1) Pré-Cálculo de Axler (PT-BR, LTC; referência na página de livros
  do autor (200), sem link de editora verificado); 2) OpenStax Precalculus
  (grátis, 200).
- parafrasear: função como máquina ou vínculo; gráfico como retrato de uma
  relação; famílias de curvas e transformações (translação, escala);
  domínio e imagem como perguntas de qualificação.

### D5. trigonometria (novo)
Posição: logo após funcoes-e-graficos (usa ângulo e função); antes de cálculo.
- books[]: "Trigonometria Números Complexos" (do Carmo, Morgado e Wagner, SBM)
  (200) e FME vol. 3.
- leituras: 1) OpenStax Álgebra e Trigonometria PT-BR (grátis, 200);
  2) Guidorizzi vol. 1, cap. 2 (seno e cosseno definidos para o cálculo) (200).
- parafrasear: razão no triângulo retângulo evoluindo para o círculo
  trigonométrico (a função de verdade); seno e cosseno como coordenadas do
  ponto; identidades como consequência da simetria, não lista para decorar.

### D6. notacao-matematica
- books[]: Guidorizzi vol. 1, caps. 1 e 2 (número real e função) e
  6.042 cap. 4 (tipos de dados matemáticos, somatórios).
- leituras: 1) 6.042 cap. 4 (grátis, 200); 2) TME vol. 1 (SBM) (200).
- parafrasear: ler em voz alta: "para todo", "existe", "implica", "se e somente
  se"; somatório e produtório como laços disfarçados; conjuntos, intervalos e
  a barra de "tal que"; notação é abreviação, não decoração.

### D7. logica-discreta
- books[]: Rosen cap. 1 (200) e 6.042 caps. 1 e 3 (200, grátis).
- leituras: 1) 6.042 caps. 1 e 3 (grátis, 200); 2) Velleman caps. 1 e 2 (200).
- parafrasear: conectivos como operações com tabela-verdade (o mesmo jogo do C0,
  agora formal); implicação e sua contrapositiva; quantificador e negação;
  satisfatibilidade como problema computacional (a ponte para o C3).

### D8. provas-e-demostracoes (novo)
Posição: logo após logica-discreta; antes de conjuntos-funcoes e de qualquer
teoria. Justificativa: tudo à frente usa prova.
- books[]: Book of Proof caps. 4 a 9 (grátis, 200) e Velleman cap. 3 (200).
- leituras: 1) 6.042 caps. 1 e 2 (grátis, 200); 2) Um Convite à Matemática
  (SBM) (200); 3) (histórica) Euclides, Livro I na edição do Clay (grátis, 200).
- parafrasear: prova como argumento público; escolha da técnica pela forma do
  enunciado; rascunho antes da redação; refutação por contraexemplo; a cadeia
  definição-postulado-teorema vinda de Euclides como origem.

### D9. conjuntos-funcoes
- books[]: 6.042 cap. 4 (grátis, 200) e Rosen cap. 2 (200).
- leituras: 1) Book of Proof caps. 1, 11 e 12 (grátis, 200); 2) FME vol. 1
  caps. II a V (conjuntos, relações, funções) (200).
- parafrasear: conjunto como a estrutura mais simples da matemática e como tipo
  de dado (o mesmo desenho do SQL que o C5 cobra); produto cartesiano e relação;
  função como caso especial de relação (com domínio e contradomínio explícitos).

### D10. inducao (separada de combinatoria)
Posição: depois de conjuntos-funcoes e provas; alimenta teoria dos números,
recorrências e corretude de código.
- books[]: 6.042 caps. 2 e 5 (grátis, 200) e Book of Proof cap. 10 (grátis, 200).
- leituras: 1) Velleman cap. 6 (200); 2) Rosen cap. 5 (200); 3) para o leitor
  PT: Um Convite à Matemática (SBM) (200).
- parafrasear: indução como domino (base mais passo); indução forte como
  "acumular"; menor contraexemplo; o template de boa ordenação do 6.042;
  indução como a primeira técnica que fala de infinitos com finito.

### D11. teoria-numeros
- books[]: Silverman (200) e 6.042 cap. 9 (grátis, 200).
- leituras: 1) Euclides Livros VII e IX (grátis: edição do Clay (200) e a da
  Clark University (200)); 2) Números Primos de Ribenboim (IMPA) (200) para
  quem quiser mais; alternativa PT: TME vol. 5 (SBM) (200).
- parafrasear: conjecturar com dados antes de provar; MDC pelo algoritmo de
  Euclides (o algoritmo mais antigo que ainda roda); congruência como relógio;
  Fermat e Euler como atalhos de potência; RSA como fecho (e como aviso de que
  matemática de 300 anos sustenta a criptografia de hoje).

### D12. combinatoria
- books[]: Análise Combinatória e Probabilidade (Morgado, Pitombeira, Carvalho
  e Fernandez, SBM) (200) e Book of Proof cap. 3 (grátis, 200).
- leituras: 1) Book of Proof cap. 3 (grátis, 200); 2) Concrete Mathematics
  cap. 5 (200, amostra oficial na editora) para binomiais; 3) Rosen cap. 6 (200).
- parafrasear: contar sem listar (princípios de soma e produto como lema);
  representar antes de contar; inclusão-exclusão; casa dos pombos (Dirichlet);
  binomiais e Pascal; a frase-chave: "contagem é a probabilidade do caso
  equiprovável".

### D13. recorrencias-series
- books[]: Concrete Mathematics caps. 1, 2 e 7 (200) e 6.042 cap. 22
  (grátis, 200).
- leituras: 1) 6.042 cap. 22 (grátis, 200); 2) Progressões e Matemática
  Financeira (SBM) (200); 3) FME vol. 4 (200) para sequências.
- parafrasear: recorrência como descrição de processo (Torre de Hanói, merge
  sort); somas como objeto manipulável; PA e PG como casos concretos antes do
  caso geral; juros compostos como PG disfarçada; resolver antes de programar.

### D14. grafos-intro
- books[]: 6.042 caps. 10 a 12 (grátis, 200) e Rosen cap. 10 (200).
- leituras: 1) Diestel, Graph Theory (grátis, 200); 2) Feofiloff, Algoritmos
  para grafos (IME-USP; já em uso no repo; ver ressalva da rede na Parte F);
  3) em português: edição brasileira do Rosen (ver Parte E).
- parafrasear: vértice e aresta como modelo (rede, dependência, amizade);
  grau e a soma dos graus; caminho e conectividade; DAG e ordenação topológica
  (a ponte com build/instalação de dependências que o C3 cobra); bipartição
  como primeiro "duas cores bastam".

### D15. prob-estatistica (probabilidade)
- books[]: Blitzstein caps. 1 a 4 (200; cópia grátis dos autores (200)) e
  6.042 caps. 17 a 20 (grátis, 200).
- leituras: 1) playlist Stat 110 (grátis, 200); 2) MIT 18.05 (grátis, 200)
  com a página de leituras do curso (200); 3) MCS caps. 17 a 20 (grátis, 200).
- parafrasear: espaço amostral e evento; probabilidade condicional e Bayes por
  árvore; variável aleatória como função; esperança por indicadores; variância
  e desvio como medida de espalhamento; simular em código antes de calcular.

### D16. estatistica-descritiva (novo)
Posição: imediatamente antes de prob-estatistica (descrever antes de modelar);
pode subir para logo depois de fracoes-porcentagem se o dono preferir cedo.
- books[]: FME vol. 11 (200) e Introduction to Modern Statistics (grátis, 200).
- leituras: 1) IMS (grátis, 200); 2) Think Stats (grátis, 200);
  3) Seeing Theory (grátis, 200).
- parafrasear: descrever antes de inferir; média contra mediana e quando cada
  uma mente; quartis e dispersão; gráfico como raciocínio; tabela como primeiro
  banco de dados (ponte direta com o C5).

### D17. algebra-linear
- books[]: Strang caps. 1 a 6 e 8 (200) e Axler caps. 1 a 3, 5 e 6 (grátis, 200);
  alternativa PT: Boldrini (200) e Elon (200).
- leituras: 1) MML caps. 2 a 4 (grátis, 200); 2) playlist Essence of Linear
  Algebra do 3Blue1Brown (grátis, 200); 3) vídeos do Axler (grátis, 200).
- parafrasear: matriz como transformação; eliminação de Gauss como algoritmo
  com custo; os quatro subespaços; projeção e mínimos quadrados (ponte com
  estatística); autovalor como direção preservada; SVD como raio-x da matriz;
  determinante como volume (e como último capítulo, não primeiro).

### D18. calculo-otimizacao
- books[]: Guidorizzi vol. 1 caps. 7 a 9 e vol. 2 caps. 16 e 17 (200) e
  Spivak (200) para a camada de rigor; MML caps. 5 e 7 (grátis, 200) para a
  camada de uso.
- leituras: 1) MML caps. 5 e 7 (grátis, 200); 2) MIT 18.01 (grátis, 200);
  3) Calculus Made Easy (grátis, 200) para intuição; Stewart (200) para prática.
- parafrasear: derivada como taxa e inclinação; TVM e o roteiro de máx/mín;
  Taylor como aproximação local; gradiente e a direção de subida; descida de
  gradiente com passo; otimização com restrições como Lagrange (MML cap. 7);
  "derivar é fácil, decidir é a parte difícil".

### D19. big-o
- books[]: Concrete Mathematics cap. 9 (200) e 6.042 cap. 14 (grátis, 200).
- leituras: 1) MCS cap. 14 (grátis, 200); 2) CLRS caps. 1 a 3 (já em uso no
  repo; referência interna); 3) aula do 6.042 (200).
- parafrasear: hierarquia de funções (o zoom do gráfico); a notação O como
  promessa com constante escondida; manipular somas para achar o termo
  dominante; "estimar antes de medir" (o hábito que o C3 cobra de novo).

## Parte E. Edições em português (confirmadas na verificação)

| Livro | Edição em PT-BR | Verificado |
|---|---|---|
| FME (Iezzi e colab.) | nativa | livraria (200) e digitalização (200, não oficial) |
| A Matemática do EM e outros SBM | nativa | loja SBM (200) |
| Um Curso de Cálculo (Guidorizzi) | nativa | livraria (200); site da editora 405 (ressalva) |
| Álgebra Linear (Boldrini) | nativa | Harbra (200) |
| Álgebra Linear e Análise (Elon) | nativa | IMPA (200) |
| Os elementos (Euclides) | tradução de Irineu Bicudo, UNESP | UNESP (200) |
| Rosen, Discrete Mathematics | "Matemática Discreta e suas Aplicações" (McGraw-Hill Brasil) | registro em catálogos de livraria; nenhuma página abriu 200 na verificação |
| Strang, Introduction to Linear Algebra | "Álgebra Linear e suas Aplicações" (Cengage) | livraria (200; ver Parte F) |
| Stewart, Calculus | "Cálculo", 2 volumes (Cengage Learning Brasil) | livraria (200; ver Parte F); página da editora 302 |
| Axler, Precalculus | "Pré-Cálculo: Uma Preparação Para o Cálculo" (LTC, 2016) | página de livros do autor (200) |
| Axler, Linear Algebra Done Right | tradução da 4a ed. (impressa; o site do autor confirma) | axler.net (200) |
| Spivak, Calculus | sem tradução PT-BR localizada (há edição em espanhol: Cálculo Infinitesimal, Reverté) | registro no Google Books (200; ver Parte F) |
| Book of Proof, Velleman, 6.042, Concrete Math, MML, Blitzstein | sem tradução PT-BR (são os PDFs abertos) | páginas oficiais (200) |

## Parte F. Fontes verificadas (HTTP 200 em 2026-09-26)

| Fonte | URL | Estado |
|---|---|---|
| Book of Proof (página) | https://richardhammack.github.io/BookOfProof/ | 200 |
| Book of Proof (PDF) | https://richardhammack.github.io/BookOfProof/Main.pdf | 200 |
| How to Prove It (Cambridge) | https://www.cambridge.org/highereducation/books/how-to-prove-it/6D2965D625C6836CD4A785A2C843B3DA | 200 |
| Concrete Mathematics (editora) | https://www.pearson.com/en-us/subject-catalog/p/Graham-Concrete-Mathematics-A-Foundation-for-Computer-Science-2nd-Edition/P200000000288 | 200 |
| Concrete Mathematics (amostra) | https://ptgmedia.pearsoncmg.com/images/9780201558029/samplepages/9780201558029.pdf | 200 |
| Knuth sobre Concrete Mathematics | https://cs.stanford.edu/~knuth/gkp.html | 200 |
| Rosen (editora) | https://www.mheducation.com/highered/product/discrete-mathematics-and-its-applications-rosen.html | 200 |
| Mathematics for Computer Science (PDF) | https://courses.csail.mit.edu/6.042/spring18/mcs.pdf | 200 |
| 6.042 página do curso | https://courses.csail.mit.edu/6.042/spring18/ | 200 |
| 6.042 no MIT OCW | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/ | 200 |
| Mathematics for Machine Learning | https://mml-book.github.io/ | 200 |
| MML (PDF) | https://mml-book.github.io/book/mml-book.pdf | 200 |
| Strang (site MIT) | https://math.mit.edu/~gs/linearalgebra/ | 200 |
| 18.06 MIT OCW | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ | 200 |
| 18.06 leituras | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/readings/ | 200 |
| Axler (site) | https://linear.axler.net/ | 200 |
| Axler LADR 4a ed. (PDF) | https://linear.axler.net/LADR4e.pdf | 200 |
| Axler 50 vídeos | https://linear.axler.net/LADRvideos.html | 200 |
| Axler livros (Pré-Cálculo PT) | https://www.axler.net/books.html | 200 |
| Blitzstein (editora) | https://www.routledge.com/Introduction-to-Probability/Blitzstein-Hwang/p/book/9781138369917 | 200 |
| Blitzstein (cópia grátis) | https://drive.google.com/file/d/1VmkAAGOYCTORq1wxSQqy255qLJjTNvBI/view | 200 (via probabilitybook.net, endereço divulgado no curso) |
| Stat 110 (playlist) | https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo | 200 |
| Spivak (editora) | https://mathpop.com/products/calculus-4th-edition | 200 |
| Stewart (companion) | https://www.stewartcalculus.com/ | 200 |
| MIT 18.05 | https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/ | 200 |
| MIT 18.05 leituras | https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/resources/readings/index.html | 200 |
| MIT 18.01 | https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ | 200 |
| Introduction to Modern Statistics | https://openintrostat.github.io/ims/ | 200 |
| Think Stats 2e | https://greenteapress.com/wp/think-stats-2e/ | 200 |
| Seeing Theory (Brown) | https://seeing-theory.brown.edu/ | 200 |
| OpenStax Calculus vol. 1 | https://openstax.org/details/books/calculus-volume-1 | 200 |
| OpenStax Precalculus | https://openstax.org/details/books/precalculus-2e | 200 |
| OpenStax Álgebra e Trig. PT-BR | https://openstax.org/pt-br/details/books/algebra-and-trigonometry-2e | 200 |
| Calculus Made Easy (Gutenberg) | https://www.gutenberg.org/ebooks/33283 | 200 |
| Active Calculus | https://activecalculus.org/ | 200 |
| Diestel, Graph Theory | https://diestel-graph-theory.com/ | 200 |
| 3B1B Essência da álgebra linear | https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab | 200 |
| 3B1B Essência do cálculo | https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr | 200 |
| Silverman (editora) | https://www.pearson.com/en-us/subject-catalog/p/friendly-introduction-to-number-theory-a-classic-version-/P200000006347/9780137981175 | 200 |
| FME vol. 1 (livraria) | https://www.amazon.com.br/Fundamentos-Matem%C3%A1tica-Elementar-Gelson-Murakami/dp/8535716807 | 200 |
| FME vol. 11 (livraria) | https://www.amazon.com.br/Fundamentos-Matem%C3%A1tica-Elementar-Gelson-Degenszajn/dp/8535717609 | 200 |
| FME coleção (Internet Archive) | https://archive.org/details/colecao-completa-fme | 200 (cópia não oficial, só conferência de sumário) |
| Guidorizzi vol. 1 (livraria) | https://www.amazon.com.br/Curso-C%C3%A1lculo-Hamilton-Luiz-Guidorizzi/dp/8521635435 | 200 |
| Boldrini (Harbra) | https://harbra.com.br/produto/4362/lgebra-linear-4-edio | 200 |
| Elon, Álgebra Linear (IMPA) | https://loja.impa.br/produto/algebra-linear/ | 200 |
| Elon, Análise Real vol. 1 (IMPA) | https://loja.impa.br/produto/analise-real-vol-1-funcoes-de-uma-variavel/ | 200 |
| Franco, Princípios de Combinatória e Probabilidade (IMPA) | https://loja.impa.br/produto/principios-de-combinatoria-e-probabilidade/ | 200 |
| Ribenboim, Números Primos (IMPA) | https://loja.impa.br/produto/numeros-primos-velhos-misterios-novos-recordes/ | 200 |
| Strang, Álgebra Linear e suas Aplicações PT (livraria) | https://www.amazon.com.br/%C3%81lgebra-linear-aplica%C3%A7%C3%B5es-Gilbert-Strang/dp/8522107440 | 200 |
| Stewart, Cálculo vol. 1 PT (livraria) | https://www.amazon.com.br/C%C3%A1lculo-1-James-Stewart/dp/6555584017 | 200 |
| Spivak, Cálculo Infinitesimal, Reverté (registro) | https://books.google.com.br/books/about/C%C3%A1lculo_Infinitesimal.html?id=mjdXY8rshREC&redir_esc=y | 200 |
| Coleção do Professor de Matemática (SBM) | https://loja.sbm.org.br/coleoes/sbm/colec-o-do-professor-de-matematica.html | 200 |
| A Matemática do EM vol. 1 | https://loja.sbm.org.br/a-matematica-do-ensino-medio-volume-1.html | 200 |
| A Matemática do EM vol. 2 | https://loja.sbm.org.br/a-matematica-do-ensino-medio-volume-2.html | 200 |
| A Matemática do EM vol. 3 | https://loja.sbm.org.br/a-matematica-do-ensino-medio-volume-3.html | 200 |
| Logaritmos (Elon, SBM) | https://loja.sbm.org.br/logaritmos.html | 200 |
| Trigonometria Números Complexos (SBM) | https://loja.sbm.org.br/trigonometria-numeros-complexos.html | 200 |
| Progressões e Matemática Financeira (SBM) | https://loja.sbm.org.br/progressoes-e-matematica-financeira.html | 200 |
| Análise Combinatória e Probabilidade (SBM) | https://loja.sbm.org.br/analise-combinatoria-e-probabilidade.html | 200 |
| Um Convite à Matemática (SBM) | https://loja.sbm.org.br/um-convite-a-matematica-com-tecnicas-de-demonstrac-o-e-notas-historicas.html | 200 |
| TME vol. 1 Números Reais (SBM) | https://loja.sbm.org.br/topicos-de-matematica-elementar-volume-1-numeros-reais.html | 200 |
| TME vol. 3 Introdução à Análise (SBM) | https://loja.sbm.org.br/topicos-de-matematica-elementar-volume-3-introduc-o-a-analise.html | 200 |
| TME vol. 5 Teoria dos Números (SBM) | https://loja.sbm.org.br/topicos-de-matematica-elementar-volume-5-teoria-dos-numeros.html | 200 |
| Introdução à Teoria dos Conjuntos (SBM) | https://loja.sbm.org.br/introduc-o-a-teoria-dos-conjuntos.html | 200 |
| Elementos de Aritmética e Álgebra (SBM) | https://loja.sbm.org.br/elementos-de-aritmetica-e-algebra.html | 200 |
| Os elementos (UNESP) | https://editoraunesp.com.br/catalogo/9788571399358,os-elementos | 200 |
| Euclides (Clark University) | https://mathcs.clarku.edu/~djoyce/java/elements/elements.html | 200 |
| Euclides (Clay Institute) | https://www.claymath.org/library/historical/euclid/ | 200 |

### Ressalvas (o que não passou na rede, e por quê)

- people.vcu.edu (página original do Book of Proof) não responde desta rede
  (000); o espelho do PRÓPRIO autor no GitHub Pages é o citado (200).
- cambridge.org de catálogo geral devolve 403 à verificação automatizada; a
  página de Higher Education do Velleman é a citada (200).
- Site da GEN|LTC (Guidorizzi) devolve 405; a edição foi verificada na página
  de livraria (200); a plataforma Minha Biblioteca devolve 403.
- Página de produto da Cengage (Stewart) devolve 302; usei o companion oficial
  (200); a edição PT-BR é confirmada em páginas de livraria (200).
- stat110.hsites.harvard.edu bloqueia verificação automatizada; a cópia
  gratuita indicada pelo curso (probabilitybook.net) redireciona para o arquivo
  do Google Drive citado (200); a playlist oficial está verificada (200).
- ime.usp.br/~pf (Feofiloff, já em uso no repo) não responde desta rede (000,
  padrão já visto no C0 com berkeley e upc); manter sem trocar por artefato.
- archive.org: a cópia da coleção FME é digitalização não oficial; usei apenas
  para conferir títulos e sumários, e ela entrou na tabela com essa ressalva.
- Licenças dos PDFs abertos citados: Book of Proof é BY-NC-ND (não adaptar o
  texto: só paráfrase conceitual); 6.042 e MML são abertos para uso; LADR é
  BY-NC; ao reusar qualquer figura, conferir a licença no próprio arquivo.
