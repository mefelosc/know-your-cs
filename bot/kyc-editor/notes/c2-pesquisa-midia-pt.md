# C2 (Python): banco de vídeos PT-BR, pesquisa de mídia

Data da pesquisa: 2026-09-26 (UTC). Idioma: PT-BR. Escopo: banco de vídeo em português para os
temas do redesenho do Campo 2 (Programação, Python): fundamentos da linguagem, coleções e
funções, orientação a objetos, erros e depuração, testes, venv/pip e expressões regulares, mais
os assuntos dos blocos novos do desenho de 14 blocos (`arquivos-e-io`,
`iteradores-e-geradores`, `projeto-python`, e a divisão de `python-basico`). Trabalho de
pesquisa, sem build e sem commit; a avaliação dos vídeos PT/EN atuais fecha a seção 3.

Sumário do banco: 7 clusters do pedido (34, 14, 18, 9, 14, 12 e 13 candidatos: todos acima do
mínimo de 5), 4 blocos novos do desenho de 14 blocos (2, 6, 5 e 2 candidatos), 7 substitutos EN
e 6 embeds checados; 142 vídeos e 15 playlists com thumb, tudo verificado item a item.

## 0. Método e verificação

- Todos os **142 vídeos** deste banco foram abertos agora (HTTP 200, User-Agent de navegador) e
  passaram pelo oEmbed (`https://www.youtube.com/oembed?url=<URL>&format=json`), com **título e
  autor conferidos** um a um: 142 de 142 ok, zero falha em qualquer um dos dois testes.
- As **27 playlists** foram abertas como página (HTTP 200); título, canal e número de vídeos
  foram lidos da própria página. A `thumb` de cada uma saiu do `og:image` da página e foi
  normalizada para `https://i.ytimg.com/vi/<videoId>/hqdefault.jpg`, exatamente o formato que
  `data/videos.pt.json` já usa em playlist ("thumb verbatim"); todas as 27 thumbs responderam
  200. Quinze playlists entram no banco (seção 2).
- Zero URL inventada: cada ID saiu de busca real no YouTube (`hl=pt&gl=BR`), da busca interna do
  canal (`/channel/<id>/search?query=...`) ou da aba de playlists do canal, e foi conferido um a
  um. Nada entrou como "conferir".
- Dedup contra `data/videos.pt.json` e `data/videos.en.json` (1162 IDs de watch e de playlist):
  a coluna Dedup diz "livre", "em uso neste bloco" ou "já usado: <bloco> (<idioma>)".
- Régua de canal respeitada: conteúdo brasileiro bem produzido, UNIVESP primeiro onde há aula
  correspondente, canais amadores e clickbait fora (avaliação na seção 5).
- Regra de prosa respeitada: sem travessão em texto corrido.

## 1. Candidatos por cluster

Colunas: título exato (oEmbed) e ID; canal (autor do oEmbed); tipo; bloco no desenho novo de 14
blocos (`c2-pesquisa-ordem.md`); por que o vídeo vale o tempo; dedup nesta rodada. URL no formato
`https://www.youtube.com/watch?v=<ID>`.

### Cluster 1: fundamentos da linguagem

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| Curso Python #01 - Seja um Programador | `S9uPNppGsGo` | Curso em Vídeo | episódio de curso | `python-basico` | abertura do Curso Python do Guanabara: o que é programar e o que o Python oferece; primeiro contato do bloco. | livre |
| Curso Python #06 - Tipos Primitivos e Saída de Dados | `hdDHg1p3YVc` | Curso em Vídeo | episódio de curso | `python-basico` | tipos primitivos e saída de dados: o degrau exato do "Por dentro" de python-basico. | livre |
| Curso Python #07 - Operadores Aritméticos | `Vw6gLypRKmY` | Curso em Vídeo | episódio de curso | `python-basico` | operadores aritméticos: expressões numéricas antes das condições. | livre |
| Algoritmos e Programação de Computadores I - Sobre Python | `sBZUFk243n4` | UNIVESP | aula completa | `python-basico` | já no bloco: aula da UNIVESP sobre a linguagem, sintaxe inicial e primeiros programas. | em uso neste bloco |
| Algoritmos e Programação de Computadores I - Programas em Python | `BZ3O39957Oc` | UNIVESP | aula completa | `python-basico` | Programas em Python da UNIVESP: como um programa Python se organiza, com exemplos de curso. | livre |
| Algoritmos e Programação de Computadores I - print(), input() e eval() | `Dow-n6hqX-0` | UNIVESP | aula completa | `python-basico` | print(), input() e eval(): a entrada e a saída que o bloco cobra, em aula de curso. | livre |
| Algoritmos e Programação de Computadores I - Tipos de dados | `M8B_fvO6SaA` | UNIVESP | aula completa | `python-basico` | Tipos de dados: inventário dos tipos primitivos com a UNIVESP, par natural do episódio #06 do Guanabara. | livre |
| 5 - Python - Variáveis, Tipos de Dados e o comando Type | `SYioCdLPmfw` | Bóson Treinamentos | episódio de curso | `python-basico` | variáveis, tipos de dados e o comando type, em aula curta da Bóson para revisão. | livre |
| Python do Jeito Certo \| Primeiros passos com Python \| Python para Iniciantes | `5SChA-f9BdQ` | Programação Dinâmica | aula completa | `python-basico` | primeiros passos com Python na série Python do Jeito Certo: instalar, rodar, primeiro programa. | livre |
| Introdução ao PYTHON e Como PROGRAMAR do JEITO CERTO \| Python do Jeito Certo 2.0 | `gjQY6-uL05w` | Programação Dinâmica | aula completa | `python-basico` | introdução da Programação Dinâmica: o que é programar em Python e como estudar. | livre |
| Tipos de dados, operadores aritméticos e variáveis - Aula 2 | `-5AeHC5DfiE` | Otávio Miranda | episódio de curso | `python-basico` | tipos de dados, operadores e variáveis na aula 2 do curso de Python do Otávio Miranda (49 aulas). | livre |
| Como o interpretador do Python funciona? \| Live de Python #218 | `pxfZTAJDipY` | Eduardo Mendes | live | `python-basico` | como o interpretador do Python funciona: fecha o "o que é um programa" do C0 com o por dentro da linguagem. | livre |
| Curso Python #04 - Primeiros comandos em Python3 | `31llNGKWDdo` | Curso em Vídeo | episódio de curso | `python-basico` | primeiros comandos em Python 3; ATENÇÃO: este ID já vive no bloco instalacao-ambiente (C0), não pode repetir no C2. | já usado: instalacao-ambiente (pt) |
| Curso Python #10 - Condições (Parte 1) | `K10u3XIf1-Q` | Curso em Vídeo | episódio de curso | `controle-de-fluxo` | condições parte 1: if e else como tradução direta do pseudocódigo do C0. | livre |
| Curso Python #013 - Estrutura de repetição for | `cL4YDtFnCt4` | Curso em Vídeo | episódio de curso | `controle-de-fluxo` | estrutura de repetição for: o laço contado, com range. | livre |
| Curso Python #014 - Estrutura de repetição while | `LH6OIn2lBaI` | Curso em Vídeo | episódio de curso | `controle-de-fluxo` | estrutura de repetição while: o laço com condição de parada, como no C0. | livre |
| Algoritmos e Programação de Computadores I - Estruturas de condição de três ou mais vias | `KsVwmmb_Dv8` | UNIVESP | aula completa | `controle-de-fluxo` | estruturas de condição de três ou mais vias (elif) na UNIVESP. | livre |
| 15 - Python - Estrutura de Decisão Condicional Aninhada - SE..ENTÃO..SENÃO SE | `wpzaiMDffVM` | Bóson Treinamentos | episódio de curso | `controle-de-fluxo` | condicional aninhada na Bóson: SE, então, senão se. | livre |
| 23 - Python - Loop While (Estrutura de Repetição) e instrução break | `oUXUVVP2_6E` | Bóson Treinamentos | episódio de curso | `controle-de-fluxo` | loop while e a instrução break na Bóson. | livre |
| 24 - Python - Loop FOR - Estruturas de Repetição - Função RANGE() | `55rOjj6kEck` | Bóson Treinamentos | episódio de curso | `controle-de-fluxo` | loop for e a função range na Bóson. | livre |
| Curso Python #09 - Manipulando Texto | `a7DH88vk2Sk` | Curso em Vídeo | episódio de curso | `strings-e-texto` | manipulando texto: fatiamento, métodos e formatação, o episódio que abre o bloco de strings. | livre |
| Algoritmos e Programação de Computadores I - Strings | `0u27gmeqJZU` | UNIVESP | aula completa | `strings-e-texto` | Strings na UNIVESP: manipulação de texto com vocabulário de curso. | livre |
| 11 - Python - Strings 02 - Métodos aplicados a strings | `D5ChMm-KR3Y` | Bóson Treinamentos | episódio de curso | `strings-e-texto` | strings 02 na Bóson: os métodos aplicados a texto. | livre |
| Como usar f-strings em Python - Formatação de Strings | `x-UsB5PzsX4` | Bóson Treinamentos | aula completa | `strings-e-texto` | f-strings: a formatação que o bloco cobra na saída de dados. | livre |
| Iterando strings com while em Python - Aula 9 | `jrvDZJiNrKE` | Otávio Miranda | episódio de curso | `strings-e-texto` | iterando strings com while: percorrer texto caractere a caractere. | livre |
| Algoritmos e Programação de Computadores I - Expressões lógicas e operadores | `YcFEm180Wk8` | UNIVESP | aula completa | `controle-de-fluxo` | expressões lógicas e operadores: liga o C0/C1 (proposições) à sintaxe do Python. | livre |
| Curso Python #20 - Funções (Parte 1) | `ezfr9d7wd_k` | Curso em Vídeo | episódio de curso | `funcoes` | funções parte 1: def, parâmetros e retorno. | livre |
| Curso Python #21 - Funções (Parte 2) | `etjJ_4Eqrk8` | Curso em Vídeo | episódio de curso | `funcoes` | funções parte 2: parâmetros opcionais e empacotamento. | livre |
| 25 - Curso de Python - Funções - Introdução | `t3frZSXDS3I` | Bóson Treinamentos | episódio de curso | `funcoes` | funções, introdução: a mesma matéria em aula curta, para revisar. | livre |
| 26 - Curso de Python - Funções - Escopos das Variáveis | `9JF7FxG1JJY` | Bóson Treinamentos | episódio de curso | `funcoes` | escopo das variáveis: local e global, antes de namespaces. | livre |
| 27 - Curso de Python - Funções - Parâmetros opcionais e obrigatórios | `LCaYaYtStfE` | Bóson Treinamentos | episódio de curso | `funcoes` | parâmetros opcionais e obrigatórios: valores padrão antes de POO. | livre |
| Aprenda a criar e implementar Funções em Python \| Python do Jeito Certo 2.0 | `Pqj326ybCEA` | Programação Dinâmica | aula completa | `funcoes` | funções na Programação Dinâmica: criar e implementar do zero. | livre |
| Funções (def) em Python - args e kwargs - Aula 16 (Parte 3) | `_Rkr8LsH9BA` | Otávio Miranda | episódio de curso | `funcoes` | args e kwargs: o passo seguinte das funções, com exemplos. | livre |
| Como usar INPUT em Python \| Entrada e Saída Padrão \| Python do Jeito Certo 2.0 | `IIIt4DYkah0` | Programação Dinâmica | aula completa | `python-basico` | entrada e saída padrão com input: o elo entre programa e usuário. | livre |

### Cluster 2: coleções e funções

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| Curso Python #16 - Tuplas | `0LB3FSfjvao` | Curso em Vídeo | episódio de curso | `estruturas-essenciais` | tuplas: a estrutura imutável, que prende a ideia de imutabilidade antes dos dicionários. | livre |
| Curso Python #17 - Listas (Parte 1) | `N1hTsbW50eM` | Curso em Vídeo | episódio de curso | `estruturas-essenciais` | listas parte 1: criação, append e fatiamento. | livre |
| Curso Python #17 - Listas (Parte 2) | `YV_JQmZNFsk` | Curso em Vídeo | episódio de curso | `estruturas-essenciais` | listas parte 2: listas compostas e laços dentro de listas. | livre |
| Curso Python #19 - Dicionários | `ZWj8o692qGY` | Curso em Vídeo | episódio de curso | `estruturas-essenciais` | dicionários: mapeamento chave-valor, o tipo que o bloco cobra. | livre |
| 16 - Python - Listas 01 - Criação, inserção e alteração de itens. Método append e outros | `g8rGoKDDIEc` | Bóson Treinamentos | episódio de curso | `estruturas-essenciais` | listas 01 na Bóson: criação, inserção e alteração de itens, método append. | livre |
| 19 - Python - Dicionários parte 1 - Mapeamento de chaves e valores | `GKhn6xwKxaY` | Bóson Treinamentos | episódio de curso | `estruturas-essenciais` | dicionários parte 1: mapeamento de chaves e valores. | livre |
| 20 - Python - Dicionários parte 2 - Aninhamento de Dicionários e Listas; Inclusão de valores | `KPVJ3AAnvx0` | Bóson Treinamentos | episódio de curso | `estruturas-essenciais` | dicionários parte 2: aninhamento de dicionários e listas. | livre |
| 22 - Python - Tuplas -- Lista de objetos imutável -- métodos index(), count(), aninhamento | `ZJ0V2sfy0-I` | Bóson Treinamentos | episódio de curso | `estruturas-essenciais` | tuplas na Bóson: imutabilidade, index(), count() e aninhamento. | livre |
| O que são Sets (Conjuntos) - Curso de Programação com Python | `7zLXR8Zj9EM` | Bóson Treinamentos | aula completa | `estruturas-essenciais` | sets: o tipo que o bloco cobra e quase nenhum curso explica. | livre |
| Algoritmos e Programação de Computadores II - Tipos Mutáveis e Não Mutáveis em Python | `FnfSClp_Uno` | UNIVESP | aula completa | `estruturas-essenciais` | tipos mutáveis e não mutáveis: liga coleções a referências (serve também a tipos-memoria). | livre |
| Algoritmos e Programação de Computadores II - Listas | `PEQmkZxM0bU` | UNIVESP | aula completa | `estruturas-essenciais` | Listas na UNIVESP (APC II): a mesma estrutura com vocabulário de curso. | livre |
| Algoritmos e Programação de Computadores I - Listas Multidimensionais | `KeefJErKf9I` | UNIVESP | aula completa | `estruturas-essenciais` | listas multidimensionais: matrizes como listas de listas. | livre |
| Listas e Tuplas o que são e como usar estes Tipos Agregados \| Python do Jeito Certo 2.0 | `qqeZpKFjS5M` | Programação Dinâmica | aula completa | `estruturas-essenciais` | listas e tuplas comparadas: quando usar cada tipo agregado. | livre |
| Dicionários em Python - Aula 20 | `itR0SD0YHRI` | Otávio Miranda | episódio de curso | `estruturas-essenciais` | dicionários na aula 20 do curso do Otávio Miranda. | livre |

### Cluster 3: orientação a objetos

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| Crise do Software: O motivo do surgimento da POO - Curso Python POO: Aula 01 | `fjLL4dKqw6U` | Curso em Vídeo | aula completa | `orientacao-objetos` | Crise do Software: o motivo histórico da POO, a Etapa 1 do verbete. | livre |
| As 6 VANTAGENS da POO: Programação Orientada a Objetos - Curso Python POO: Aula 02 | `3mw-2iu4kIc` | Curso em Vídeo | aula completa | `orientacao-objetos` | as 6 vantagens da POO: o contrato da ideia antes da sintaxe. | livre |
| POO para Iniciantes: Guia Definitivo - Classes, Objetos, Atributos, etc - Curso Python POO: Aula 03 | `BQsv_BkoBCU` | Curso em Vídeo | aula completa | `orientacao-objetos` | guia definitivo de POO para iniciantes: classes, objetos e atributos. | livre |
| Python Orientado a Objetos: Criando Classes e Objetos na Prática - Curso Python POO: Aula 04 | `dJyZmwLpxnE` | Curso em Vídeo | aula completa | `orientacao-objetos` | classes e objetos na prática: o degrau onde a mão escreve classe em Python. | livre |
| Python Orientado a Objetos: O Guia Definitivo para Iniciantes - Onde está o Mundo 4 de Python? | `Mim6nnkdOto` | Curso em Vídeo | aula completa | `orientacao-objetos` | já no bloco: guia definitivo da série 2025 do Curso em Vídeo. | em uso neste bloco |
| Curso POO Teoria #02a - O que é um Objeto? | `aR7CKNFECx0` | Curso em Vídeo | episódio de curso | `orientacao-objetos` | já no bloco: "o que é um objeto", teoria clássica do mesmo curso POO. | em uso neste bloco |
| Algoritmos e Programação de Computadores II - Programação Orientada a Objetos I | `SOf4ITsh4eo` | UNIVESP | aula completa | `orientacao-objetos` | POO I na UNIVESP (APC II, COM120): a mesma matéria em aula de curso, com Python. | livre |
| Algoritmos e Programação de Computadores II - Programação Orientada a Objetos II | `45xuLHcIO6M` | UNIVESP | aula completa | `orientacao-objetos` | POO II na UNIVESP: continuação da aula de curso. | livre |
| Classes - Python Orientado a Objetos - Aula 35 | `RLVbB91A5-8` | Otávio Miranda | episódio de curso | `orientacao-objetos` | Classes no curso de POO do Otávio Miranda (aula 35). | livre |
| Métodos de Classes - Python Orientado a Objetos - Aula 36 | `ZTKeC1lae6I` | Otávio Miranda | episódio de curso | `orientacao-objetos` | métodos de classes (aula 36). | livre |
| Atributos de Classe - Python Orientado a Objetos - Aula 39 | `Q86OP92hYG0` | Otávio Miranda | episódio de curso | `orientacao-objetos` | atributos de classe (aula 39). | livre |
| Encapsulamento - Python Orientado a Objetos - Aula 40 | `Xo1oCx6hqG4` | Otávio Miranda | episódio de curso | `orientacao-objetos` | encapsulamento (aula 40). | livre |
| Orientação a Objetos com Python - Como criar uma Classe | `C35cqd5N0h8` | Bóson Treinamentos | aula completa | `orientacao-objetos` | como criar uma classe, na Bóson. | livre |
| Método Construtor __init__ - Orientação a Objetos com Python 02 | `o_JHRtf-o-8` | Bóson Treinamentos | aula completa | `orientacao-objetos` | método construtor __init__. | livre |
| Como criar e usar Métodos em Classes no Python - Orientação a Objetos | `v2E34cVAtSw` | Bóson Treinamentos | aula completa | `orientacao-objetos` | como criar e usar métodos em classes. | livre |
| Como usar Atributos em Classes - Orientação a Objetos com Python | `CSK7ClcrqMc` | Bóson Treinamentos | aula completa | `orientacao-objetos` | como usar atributos em classes. | livre |
| O que são Classes e Objetos - Minicurso de Orientação a Objetos | `w5wg4qlRnOk` | Bóson Treinamentos | aula completa | `orientacao-objetos` | o que são classes e objetos, minicurso da Bóson. | livre |
| Como Funcionam Classes e Programação Orientada a Objetos em Python - Aprenda em 10 Minutos! | `97A_Cyyh-eU` | Hashtag Programação | aula completa | `orientacao-objetos` | classes em 10 minutos; usar com parcimônia (canal com viés de marketing). | livre |

### Cluster 4: erros e depuração

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| Algoritmos e Programação de Computadores I - Depuração de programas | `RDC5Eu2PKU0` | UNIVESP | aula completa | `debug-erros` | Depuração de programas na UNIVESP (APC I, COM110): o degrau conceitual de ler o erro, no curso que é Python. | livre |
| Como debugar código Python? - Live de Python #197 | `yffiyHEiUvo` | Eduardo Mendes | live | `debug-erros` | como debugar código Python: passo a passo do pdb na Live de Python #197. | livre |
| Live de Python #5 - Usando o Python debugger | `7GnHDfV6KQ8` | Eduardo Mendes | live | `debug-erros` | usando o Python debugger: a live clássica do pdb. | livre |
| Curso Python #23 - Tratamento de Erros e Exceções | `xz2B3bfNjEk` | Curso em Vídeo | episódio de curso | `debug-erros` | tratamento de erros e exceções: try/except no Curso em Vídeo. | livre |
| Manipulação de Exceções no Python | `64L0MVV8lqw` | Bóson Treinamentos | aula completa | `debug-erros` | manipulação de exceções na Bóson: try/except/else/finally. | livre |
| Try, Except - Tratando Exceções em Python - Aula 26 | `RHSxIKGCX7c` | Otávio Miranda | episódio de curso | `debug-erros` | Try, Except: a mesma matéria na aula 26 do Otávio Miranda. | livre |
| Como Debugar Python com o VSCode? [Fácil e Rápido] | `5AY6EnC1yWM` | Hashtag Programação | aula completa | `debug-erros` | já no bloco: breakpoint, watch e passo a passo no VS Code, em Python. | em uso neste bloco |
| Confusão com FOR e Lista \| Erros Comuns em Python | `h80gBqV7cXY` | Programação Dinâmica | aula completa | `debug-erros` | confusão com FOR e lista: erro comum que o bloco precisa nomear. | livre |
| Pedindo uma Lista \| Erros Comuns em Python | `YjPCRGeF0ps` | Programação Dinâmica | aula completa | `debug-erros` | pedindo uma lista: segundo erro comum da série da Programação Dinâmica. | livre |

### Cluster 5: testes automatizados

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| Algoritmos e Programação de Computadores II - Testes automatizados | `1HyL4YCZANU` | UNIVESP | aula completa | `testes-design` | testes automatizados na UNIVESP (APC II, COM120): a primeira aula do assunto, no curso Python. | livre |
| Gerência e Qualidade de Software - Cobertura de testes - Coverage.py | `_6DoAHU3T8g` | UNIVESP | aula completa | `testes-design` | cobertura de testes com Coverage.py: medir o que o teste toca. | livre |
| Gerência e Qualidade de Software - Aula 08 - Teste de unidade | `b_i8uLbchkw` | UNIVESP | episódio de curso | `testes-design` | teste de unidade: o conceito, em aula de gerência e qualidade de software. | livre |
| Engenharia de Software - Testes automatizados | `DRwNbdorMJI` | UNIVESP | aula completa | `testes-design` | testes automatizados em Engenharia de Software (UNIVESP). | livre |
| Pytest: Uma introdução - Live de Python #167 | `MjQCvJmc31A` | Eduardo Mendes | live | `testes-design` | Pytest: uma introdução, na Live de Python #167. | livre |
| Pytest Fixtures - Live de Python #168 | `sidi9Z_IkLU` | Eduardo Mendes | live | `testes-design` | Pytest Fixtures: o passo seguinte, live #168. | livre |
| Uma introdução aos testes: Como fazer? \| Live de Python #232 | `-8H2Pyxnoek` | Eduardo Mendes | live | `testes-design` | uma introdução aos testes: como fazer, live #232. | livre |
| O mínimo que você deveria saber sobre testes unitários - #30diasdepython | `pZvhZ-Lr-PE` | Eduardo Mendes | aula completa | `testes-design` | o mínimo que você deveria saber sobre testes unitários (#30diasdepython). | livre |
| Live de Python #75 - Testes de unidade | `Sr9lUR1COpU` | Eduardo Mendes | live | `testes-design` | testes de unidade, live #75. | livre |
| Live de Python #79 - Testes de unidade na prática | `atvuOV8QWRE` | Eduardo Mendes | live | `testes-design` | testes de unidade na prática, live #79. | livre |
| Live de Python #1 - Testes com Python [Uma introdução geral] | `5hL9T3jintE` | Eduardo Mendes | live | `testes-design` | a primeira live de testes do Eduardo Mendes: introdução geral. | livre |
| Testes com Python - Gerador de senhas com Unittest e TDD | `WKD1hU7CNfw` | Otávio Miranda | aula completa | `testes-design` | gerador de senhas com unittest e TDD: o fluxo completo no Otávio Miranda. | livre |
| Python métodos mágicos: implementando operações matemáticas com TDD (métodos especiais) | `9EeBGvZjuFU` | Otávio Miranda | aula completa | `testes-design` | já no bloco como embed: métodos mágicos com TDD. | livre |
| PyTest - testes profissionais para seus códigos Python | `FW-mYXr2M8w` | Hashtag Programação | aula completa | `testes-design` | pytest na Hashtag Programação; usar com parcimônia. | livre |

### Cluster 6: ambiente, venv e pip

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| Ambiente virtual Python no Windows (usando venv e VS Code) | `m1TYpvIYm74` | Otávio Miranda | aula completa | `pacotes-ambientes` | já no bloco: criar e ativar ambiente virtual no Windows com venv e VS Code. | em uso neste bloco |
| Como instalar bibliotecas no Python \| Como usar e para que serve o PIP \| Python do Jeito Certo 2.0 | `T3E8hLiIEBk` | Programação Dinâmica | aula completa | `pacotes-ambientes` | já no bloco: pip instalar, listar e remover bibliotecas. | em uso neste bloco |
| Ambiente Python Moderno 2025: VS Code, Ruff, Pyright, pyproject.toml e Venv | `QTw5eB6GTM8` | Otávio Miranda | aula completa | `pacotes-ambientes` | Ambiente Python Moderno 2025 (venv, Ruff, Pyright, pyproject.toml): a versão atual do mesmo assunto. | livre |
| Ambiente Python Moderno 2025: UV, Ruff, Pyright, pyproject.toml e VS Code | `HuAc85cLRx0` | Otávio Miranda | aula completa | `pacotes-ambientes` | o mesmo com uv: gerenciador moderno que vale citar. | livre |
| Ambiente Python Moderno 2025: Pyenv e Pyenv-win, VS Code, Ruff, Pyright, pyproject.toml | `X38M7C_A2XU` | Otávio Miranda | aula completa | `pacotes-ambientes` | pyenv e pyenv-win: escolher a versão do Python por projeto. | livre |
| Como Criar Ambiente Virtual em Python + Ativação e VSCode | `qLUzhOLvfVg` | Programação Dinâmica | aula completa | `pacotes-ambientes` | criar ambiente virtual com ativação e VS Code, na Programação Dinâmica. | livre |
| Como Criar AMBIENTE VIRTUAL para PYTHON e Para que Servem Ambientes Virtuais | `Yp9EWlKfyqc` | Programação Dinâmica | aula completa | `pacotes-ambientes` | para que servem ambientes virtuais: o porquê antes do como. | livre |
| Ambientes virtuais e instalação de bibliotecas - Live de Python #191 | `naGF7EIUFp0` | Eduardo Mendes | live | `pacotes-ambientes` | ambientes virtuais e instalação de bibliotecas: embed atual do bloco. | livre |
| Como instalar o JupyterLab em um ambiente virtual do Python no Linux | `mB_R5Rh8kIU` | Bóson Treinamentos | aula completa | `pacotes-ambientes` | JupyterLab em ambiente virtual no Linux: caso concreto de uso. | livre |
| O que São e Como Funcionam os Ambientes Virtuais no Python | `stEvUVvYD00` | Hashtag Programação | aula completa | `pacotes-ambientes` | o que são e como funcionam ambientes virtuais, na Hashtag (parcimônia). | livre |
| Instalação do Python, editor VS Code e extensóes | `06L9aBqktTg` | Bóson Treinamentos | aula completa | `pacotes-ambientes` | instalação do Python, VS Code e extensões: bancada pronta, sem repetir o ID do C0. | livre |
| Módulos em Python: Como Organizar e Reutilizar Código como um Programador Experiente | `eXytYiz-xhM` | Programação Dinâmica | aula completa | `pacotes-ambientes` | módulos em Python: organizar e reutilizar código, degrau do bloco de ambientes. | livre |

### Cluster 7: expressões regulares

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| Expressões Regulares 01 - Metacaracteres - Linux | `31FgxWsRRMw` | Bóson Treinamentos | aula completa | `regex` | já no bloco: metacaracteres na série de expressões regulares da Bóson. | em uso neste bloco |
| Expressões Regulares 02 - Classes de caracteres e conjuntos POSIX - Linux | `WDvHnq85rfE` | Bóson Treinamentos | aula completa | `regex` | classes de caracteres e conjuntos POSIX. | livre |
| Expressões Regulares 03 - Âncoras de início e fim de linha - Linux | `aK1KNCswem0` | Bóson Treinamentos | aula completa | `regex` | âncoras de início e fim de linha. | livre |
| Expressões Regulares 04 - Repetição de Caracteres zero, uma ou mais vezes - Linux | `B5AVi28fyRI` | Bóson Treinamentos | aula completa | `regex` | repetição de caracteres zero, uma ou mais vezes. | livre |
| Expressões Regulares 05 - Repetição Quantificada de Caracteres (número exato) - Linux | `BvOIR4Eceks` | Bóson Treinamentos | aula completa | `regex` | repetição quantificada de caracteres (número exato). | livre |
| Expressões Regulares 06 - Agrupamento e Alternação de Caracteres - Linux | `yD3ubWtkVUg` | Bóson Treinamentos | aula completa | `regex` | agrupamento e alternação de caracteres. | livre |
| Comando grep - Filtragem de Strings com Expressões Regulares - Linux | `t9Bsozz3Jmw` | Bóson Treinamentos | aula completa | `regex` | grep com expressões regulares: onde a regex nasce na linha de comando. | livre |
| Expressões regulares em Python - Parte 1 | `wBI0yv2FG6U` | Otávio Miranda | aula completa | `regex` | expressões regulares em Python, parte 1: o módulo re, o elo que o bloco precisa. | livre |
| Expressões regulares em Python - Parte 2 | `in5sYO6WMlo` | Otávio Miranda | aula completa | `regex` | expressões regulares em Python, parte 2. | livre |
| Expressões regulares em Python - Parte 3 | `az4cirAxPwE` | Otávio Miranda | aula completa | `regex` | expressões regulares em Python, parte 3. | livre |
| Expressões regulares em Python - Parte 4 | `c5OHaVpFzPo` | Otávio Miranda | aula completa | `regex` | expressões regulares em Python, parte 4. | livre |
| Live de Python #19 - Expressões regulares | `AT17Ht87UKI` | Eduardo Mendes | live | `regex` | expressões regulares na Live de Python #19: a visão de quem usa no dia a dia. | livre |
| RegExp (Expressões Regulares)  // Dicionário do Programador | `IVcbytKjL4U` | Código Fonte TV | aula completa | `regex` | RegExp no Dicionário do Programador: panorama curto para abrir o assunto. | livre |

### Blocos novos: referências e memória do Python

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| Referência, shallow copy e deep copy em Python | `4L4HUjr9Zlg` | Otávio Miranda | aula completa | `tipos-memoria` | referência, shallow copy e deep copy em Python: o coração do bloco (por que duas listas "iguais" se mexem juntas). | livre |
| Escopo e Namespace no Python - Parte 1 (Teoria nos mínimos detalhes) | `GkgbSIYSHUg` | Otávio Miranda | aula completa | `tipos-memoria` | escopo e namespace no Python: onde as referências moram, com teoria detalhada. | livre |

### Blocos novos: arquivos e E/S

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| Algoritmos e Programação de Computadores II - Arquivos | `J2YsEksMOLw` | UNIVESP | aula completa | `arquivos-e-io` | Arquivos na UNIVESP (APC II): abrir, ler e escrever como degrau de curso. | livre |
| Como Manipular Arquivos em Python \| Python do Jeito Certo 2.0 | `yo03paxXV10` | Programação Dinâmica | aula completa | `arquivos-e-io` | manipular arquivos na Programação Dinâmica, dentro do Python do Jeito Certo. | livre |
| Como Ler e Escrever ARQUIVOS em PYTHON \| Python para Iniciantes #13 | `5OC1tO5iGIA` | Programação Dinâmica | aula completa | `arquivos-e-io` | ler e escrever arquivos: episódio #13 da série para iniciantes. | livre |
| Como criar, ler e escrever arquivos com Python - Aula 33 | `UCOJWSnKCT0` | Otávio Miranda | episódio de curso | `arquivos-e-io` | criar, ler e escrever arquivos na aula 33 do Otávio Miranda. | livre |
| Manipulando caminhos, pastas e arquivos no Python com pathlib | `T17BTNKBeJY` | Otávio Miranda | aula completa | `arquivos-e-io` | pathlib: caminhos e pastas do jeito moderno (o bloco cobra pathlib). | livre |
| Domine o Módulo OS em Python: Caminhos Relativos e Absolutos \| FileNotFoundError | `vHe4vvzDuMA` | Programação Dinâmica | aula completa | `arquivos-e-io` | módulo os, caminhos relativos e absolutos e o FileNotFoundError: o erro que abre o bloco de depuração. | livre |

### Blocos novos: iteradores e geradores

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| Geradores, Iteradores e Iteráveis em Python - Aula 25 | `gHrc6FLBh20` | Otávio Miranda | episódio de curso | `iteradores-e-geradores` | geradores, iteradores e iteráveis na aula 25 do Otávio Miranda. | livre |
| Live de Python #151 - Desvendando o yield e as funções geradoras | `ZjwZ9nfhsk4` | Eduardo Mendes | live | `iteradores-e-geradores` | yield e funções geradoras na Live de Python #151. | livre |
| Live de Python #86 - Iteradores e Geradores | `Xj5LlCeW0m0` | Eduardo Mendes | live | `iteradores-e-geradores` | iteradores e geradores, live #86: a base do protocolo. | livre |
| Iterators em Python - Objetos Iteradores | `ax3kaDGa1YE` | Bóson Treinamentos | aula completa | `iteradores-e-geradores` | objetos iteradores na Bóson. | livre |
| Python: criando um iterável + iterator do zero (protocolos de métodos mágicos) | `8xnIkjROj_o` | Otávio Miranda | aula completa | `iteradores-e-geradores` | criar um iterável e um iterator do zero: protocolos de métodos mágicos. | livre |

### Blocos novos: projeto

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| PROJETO pra DEIXAR de SER INICIANTE em PYTHON \| Aprenda a PENSAR e resolver PROBLEMAS DIFÍCEIS | `9OPVnWk8XPU` | Programação Dinâmica | aula completa | `projeto-python` | projeto para deixar de ser iniciante: pensar e resolver problema grande, o fecho do campo. | livre |
| Aprenda a Criar um CLI Para Automatizar seu Trabalho (TUTORIAL COMPLETO EM PYTHON) | `0Eub-aQs-44` | Código Fonte TV | aula completa | `projeto-python` | CLI em Python do zero: projeto pequeno com entrada, processamento e saída. | livre |

### Substitutos EN (vereditos da seção 3)

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| CS50P - Lecture 3 - Exceptions | `LW7g1169v7w` | CS50 | aula completa | `ver secao 3` | substituto EN para exceções: CS50P Lecture 3, a mesma série que já abre o bloco de fundamentos EN. | livre |
| CS50P - Lecture 5 - Unit Tests | `tIrcxwLqzjQ` | CS50 | aula completa | `ver secao 3` | substituto EN do Playwright: CS50P Lecture 5, testes unitários em Python. | livre |
| CS50P - Lecture 7 - Regular Expressions | `hy3sd9MOAcc` | CS50 | aula completa | `ver secao 3` | alternativa EN de regex: CS50P Lecture 7. | livre |
| CS50P - Lecture 8 - Object-Oriented Programming | `e4fwY9ZsxPw` | CS50 | aula completa | `ver secao 3` | alternativa EN de POO: CS50P Lecture 8. | livre |
| Python OOP Tutorial 1: Classes and Instances | `ZDa-Z5JzLYM` | Corey Schafer | aula completa | `ver secao 3` | entrada da série de POO do Corey Schafer (a que o bloco EN usa hoje começa na parte 4). | livre |
| Python Tutorial for Beginners 4: Lists, Tuples, and Sets | `W8KRzm-HUcc` | Corey Schafer | aula completa | `ver secao 3` | substituto EN para coleções: listas, tuplas e conjuntos em Python. | livre |
| Python Tutorial for Beginners 5: Dictionaries - Working with Key-Value Pairs | `daefaLgNkw0` | Corey Schafer | aula completa | `ver secao 3` | substituto EN para coleções: dicionários em Python. | livre |

### Embeds atuais referenciados (veredito na seção 3.3)

| Vídeo (título exato) | ID | Canal | Tipo | Bloco (14 blocos) | Por que | Dedup |
|---|---|---|---|---|---|---|
| 3 - Como funciona o Interpretador Python | `KSAnIuXExuM` | Bóson Treinamentos | episódio de curso | `ver secao 3.3` | está no alvo: como funciona o interpretador, em Python com a Bóson. | livre |
| Estrutura de Dados e Algoritmos com Java #01: Introdução | `N3K8PjFOhy4` | Loiane Groner | aula completa | `ver secao 3.3` | fora do alvo: estruturas de dados com Java num bloco de coleções do Python. | livre |
| Curso POO Teoria #01a - O que é Programação Orientada a Objetos | `KlIL63MeyMY` | Curso em Vídeo | episódio de curso | `ver secao 3.3` | está no alvo: teoria de POO; o problema é o vídeo #02a, que duplica esta aula. | livre |
| Programação em C: Ponteiros e Alocação Dinâmica | `ar-YTOphapg` | O Matemático Computacional | aula completa | `ver secao 3.3` | fora do alvo: ponteiros e alocação em C. | livre |
| 3 maneiras de executar e debugar TypeScript com o VS Code | `c2uGWy4Hn24` | Otávio Miranda | episódio de curso | `ver secao 3.3` | fora do alvo: depuração de TypeScript. | livre |
| O que é Regex e como usar Regex tutorial completo | `Q78zFtgdh4w` | Ronan Vico | aula completa | `ver secao 3.3` | no alvo: regex genérica, mas sem o módulo re do Python. | livre |

## 2. Playlists em PT-BR (com thumb verbatim)

Todas abertas agora (HTTP 200), contagens lidas da página. O campo `thumb` vai para
`videos.pt.json` no formato `https://i.ytimg.com/vi/<videoId>/hqdefault.jpg` (playlist não tem
thumbnail própria no embed; o `<videoId>` saiu do `og:image` da página, sem chutar largura).

| Playlist (título na página) | ID | Canal | Vídeos | Thumb (200) | Para que serve |
|---|---|---|---|---|---|
| Curso de Python 3 - Mundo 1: Fundamentos | `PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6` | @cursoemvideo | 48 | https://i.ytimg.com/vi/S9uPNppGsGo/hqdefault.jpg | já no bloco `python-basico`: espinha de fundamentos. |
| Curso de Python 3 - Mundo 2: Estruturas de Controle | `PLHz_AreHm4dk_nZHmxxf_J0WRAqy5Czye` | @cursoemvideo | 42 | https://i.ytimg.com/vi/nJkVHusJp6E/hqdefault.jpg | condições, laços e controle (Mundo 2): espinha de `controle-de-fluxo`. |
| Curso de Python 3 - Mundo 3: Estruturas Compostas | `PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH` | @cursoemvideo | 51 | https://i.ytimg.com/vi/0LB3FSfjvao/hqdefault.jpg | coleções (Mundo 3): espinha de `estruturas-essenciais` e substituto direto da playlist da Bóson que está no bloco hoje. |
| Python POO: Programação Orientada a Objetos - Curso em Vídeo de Python 3 | `PLHz_AreHm4dn_RXXoa3Ameh77f95Hgwv3` | @cursoemvideo | 44 | https://i.ytimg.com/vi/Mim6nnkdOto/hqdefault.jpg | série POO 2025 do Curso em Vídeo: espinha do bloco `orientacao-objetos`. |
| Exercícios de Python 3 | `PLHz_AreHm4dm6wYOIW20Nyg12TAjmMGT-` | @cursoemvideo | 120 | https://i.ytimg.com/vi/nIHq1MtJaKs/hqdefault.jpg | 120 exercícios resolvidos: banco de prática para a bancada do campo. |
| Curso de Programação com Python - Completo | `PLucm8g_ezqNrrtduPx7s4BM8phepMn9I2` | @bosontreinamentos | 113 | https://i.ytimg.com/vi/VtcYvpdUjiQ/hqdefault.jpg | curso de Python completo da Bóson (113 vídeos): espinha alternativa ao Curso em Vídeo. |
| Orientação a Objetos com Python | `PLucm8g_ezqNqj--UUSn16yfDp3xcZi40t` | @bosontreinamentos | 9 | https://i.ytimg.com/vi/pDBnCDuL-dc/hqdefault.jpg | POO com Python da Bóson em 9 vídeos: série curta para o bloco de OO. |
| Estruturas de Dados e Algoritmos | `PLucm8g_ezqNpHdoSlPrLMB1Ga8dBrNRsz` | @bosontreinamentos | 9 | https://i.ytimg.com/vi/QRPbHdm05dk/hqdefault.jpg | no bloco `estruturas-essenciais` hoje; a página mostra ED e algoritmos (ordenação, Big O, grafos), assunto do C3 e não das coleções do Python (veredito na seção 3). |
| Ciclo Básico \| Algoritmos e Programação de Computadores I (2020) | `PLxI8Can9yAHcUdIGv9aaZqkt-z0fepFa8` | @univesptv | 21 | https://i.ytimg.com/vi/MQMm7JuCJCc/hqdefault.jpg | APC I (COM110) em Python: espinha UNIVESP de fundamentos, depuração e strings. |
| Ciclo Básico \| Algoritmos e Programação de Computadores II | `PLxI8Can9yAHfzI1njXYuMrtKcN5aLlCzw` | @univesptv | 21 | https://i.ytimg.com/vi/FnfSClp_Uno/hqdefault.jpg | APC II (COM120) em Python: coleções, POO, testes automatizados e arquivos. |
| Expressões Regulares em Python | `PLbIBj8vQhvm1VnTa2Np5vDzCxVtyaYLMr` | @otaviomiranda | 14 | https://i.ytimg.com/vi/wBI0yv2FG6U/hqdefault.jpg | expressões regulares em Python em 14 vídeos: a espinha do bloco `regex`. |
| Curso de Python | `PLbIBj8vQhvm0ayQsrhEf-7-8JAj-MwmPr` | @otaviomiranda | 49 | https://i.ytimg.com/vi/BIhxq1ZszY4/hqdefault.jpg | curso de Python do Otávio Miranda em 49 aulas: espinha de fundamentos e coleções. |
| Python Orientado a Objetos - Python POO | `PLbIBj8vQhvm34qAAEEH_PdL2tMG9rz-P7` | @otaviomiranda | 12 | https://i.ytimg.com/vi/RLVbB91A5-8/hqdefault.jpg | Python POO do Otávio Miranda em 12 vídeos. |
| Curso Python do Jeito Certo 2.0 - Programação para Iniciantes | `PL5TJqBvpXQv55oh1fRrBol4LSKEqUbVD0` | @pgdinamica | 52 | https://i.ytimg.com/vi/pfasFXj2nAA/hqdefault.jpg | Curso Python do Jeito Certo 2.0: 52 vídeos, do zero, com projeto. |
| Python na Prática | `PL5TJqBvpXQv6pHlMrbC-NfgeGE2CGrd1S` | @pgdinamica | 34 | https://i.ytimg.com/vi/qx2LGtKzjxk/hqdefault.jpg | Python na Prática: 34 vídeos de aplicação (arquivos, automação). |

Verificadas mas fora da lista, por serem de outro campo: "Engenharia de Computação - Programação
Orientada a Objetos - 12º Bimestre" e "Programação Orientada a Objetos (2020.1)" (Java),
"Estruturas de Dados" / COM160 (C++), playlists de Organização de Computadores, Redes e Projeto
e Análise de Algoritmos.

## 3. Avaliação dos vídeos PT/EN atuais do C2

Os 16 itens de `data/videos.pt.json` (8 blocos × 2) e os 16 de `data/videos.en.json` foram
abertos agora: os 30 vídeos respondem 200 no oEmbed e no watch e as 2 playlists abrem 200, sem
título ou autor divergente. O veredito abaixo é de conteúdo, com o substituto já verificado
indicado por bloco.

### 3.1 PT (`data/videos.pt.json`)

| Bloco | Entrada atual | ID | Veredito | Substituto |
|---|---|---|---|---|
| `python-basico` | Curso de Python 3 – Mundo 1 (Curso em Vídeo) | `PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6` | FICA: viva, 48 vídeos na página (13,9 mi de views), thumb 200; espinha do bloco. | nenhum |
| `python-basico` | Algoritmos e Programação de Computadores I: sobre Python (UNIVESP) | `sBZUFk243n4` | FICA: é a abertura do curso Python da UNIVESP, exatamente o degrau do bloco. | nenhum |
| `pacotes-ambientes` | Ambiente virtual em Python com venv (Otávio Miranda) | `m1TYpvIYm74` | FICA: é o como fazer; só reparar que o exemplo é Windows (Linux: qLUzhOLvfVg ou naGF7EIUFp0). | nenhum |
| `pacotes-ambientes` | Instalar bibliotecas no Python com pip (Programação Dinâmica) | `T3E8hLiIEBk` | FICA: pip do zero, a segunda metade do par pip + venv. | nenhum |
| `estruturas-essenciais` | Estruturas de Dados e Algoritmos (Bóson) | `PLucm8g_ezqNpHdoSlPrLMB1Ga8dBrNRsz` | SAI: a página lista ED e algoritmos (apresentação, pilhas, selection/bubble/insertion sort, Big O, grafos), assunto do C3, não das coleções do Python. | PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH (Mundo 3, 51 vídeos de coleções) ou, em vídeo único, N1hTsbW50eM e ZWj8o692qGY |
| `estruturas-essenciais` | Estruturas de Dados - Classes (UNIVESP) | `zEPK_5hi6xo` | SAI: disciplina COM160 (Estrutura de Dados), cuja ementa abre por "A linguagem C++"; "Classes" de ED não é coleção de Python. | FnfSClp_Uno (tipos mutáveis e não mutáveis) e/ou PEQmkZxM0bU (Listas), da APC II em Python |
| `orientacao-objetos` | Python Orientado a Objetos: o guia definitivo (Curso em Vídeo) | `Mim6nnkdOto` | FICA: guia 2025 do Guanabara, em Python. | nenhum |
| `orientacao-objetos` | Curso POO Teoria #02a: O que é um Objeto? (Curso em Vídeo) | `aR7CKNFECx0` | SAI: duplica a teoria do próprio embed do bloco (aula #01a do mesmo curso) e o bloco fica sem prática em Python. | dJyZmwLpxnE (Curso Python POO: Aula 04, classes e objetos na prática) ou BQsv_BkoBCU (Aula 03) |
| `tipos-memoria` | Ponteiros na linguagem C Parte I (Programe seu futuro) | `M4Xh70Fgnyg` | SAI: é C; ponteiros pertencem ao C4/C5, não ao modelo de memória do Python. | 4L4HUjr9Zlg (referência, shallow copy e deep copy em Python) |
| `tipos-memoria` | Alocação dinâmica com CALLOC Aula 198 (Programe seu futuro) | `fgAZuJXZSlA` | SAI: é C de novo (malloc/calloc), fora do alvo do campo. | FnfSClp_Uno (mutáveis e não mutáveis) + GkgbSIYSHUg (escopo e namespace) |
| `debug-erros` | Debugger JavaScript no Google Chrome DevTools (hcode) | `ReL1M9m2wqc` | SAI: debugger de JavaScript num bloco de Python. | RDC5Eu2PKU0 (UNIVESP, Depuração de programas) + yffiyHEiUvo (Live de Python #197, pdb) |
| `debug-erros` | Como Debugar Python com o VSCode? [Fácil e Rápido] (Hashtag) | `5AY6EnC1yWM` | FICA: é Python de verdade e o canal é aprovado com parcimônia; se o dono preferir dois canais de aula, trocar por 7GnHDfV6KQ8 (#5, pdb). | nenhum (alternativa: 7GnHDfV6KQ8) |
| `testes-design` | Testabilidade e design (Live de Python #306) | `rx_YHeNQHN8` | FICA: liga testabilidade a design, metade de testes do bloco. | nenhum |
| `testes-design` | SOLID (O básico para você programar melhor) (Código Fonte TV) | `mkx0CdWiPRA` | FICA: é a metade de design do bloco; se o redesenho quiser pytest no lugar de SOLID, usar 1HyL4YCZANU ou MjQCvJmc31A. | nenhum (alternativas: 1HyL4YCZANU, MjQCvJmc31A) |
| `regex-ferramentas` | Como usar RegEx? (Michael Barney) | `ibGwuELJQKQ` | SAI: canal pequeno fora da lista aprovada e conteúdo genérico, sem o módulo re do Python. | wBI0yv2FG6U (Expressões regulares em Python, Otávio Miranda) |
| `regex-ferramentas` | Expressões Regulares 01 - Metacaracteres - Linux (Bóson) | `31FgxWsRRMw` | FICA: base de metacaracteres da Bóson (canal aprovado); complementar com o módulo re. | nenhum |

### 3.2 EN (`data/videos.en.json`)

| Bloco | Entrada atual | ID | Veredito | Substituto |
|---|---|---|---|---|
| `python-basico` | CS50P lecture 0: functions and variables (CS50) | `JP7ITIXGpHk` | FICA. | nenhum |
| `python-basico` | Python for Beginners: Full Course (freeCodeCamp) | `eWRfhZUzrAc` | FICA. | nenhum |
| `pacotes-ambientes` | Installing packages with pip (Real Python) | `4GT8fPvZDv8` | FICA. | nenhum |
| `pacotes-ambientes` | Python virtual environments: full tutorial (Tech With Tim) | `Y21OR1OPC9A` | FICA. | nenhum |
| `estruturas-essenciais` | CS50x lecture 5: data structures (CS50) | `PmAI76OGE_E` | TROCA: estruturas em C (ponteiros, listas ligadas), não coleções do Python. | W8KRzm-HUcc (Corey Schafer, Lists, Tuples, and Sets) |
| `estruturas-essenciais` | Data Structures: Crash Course Computer Science #14 (CrashCourse) | `DuDz6B4cqVc` | TROCA: panorama genérico que duplica o papel do L5; o bloco pede coleções em Python. | daefaLgNkw0 (Corey Schafer, Dictionaries) |
| `orientacao-objetos` | Python OOP Tutorial 4: Inheritance (Corey Schafer) | `RSl87lqOXDE` | FICA, mas fora de ordem: é a parte 4; vale como herança. | nenhum |
| `orientacao-objetos` | Python OOP Tutorial 2: Class Variables (Corey Schafer) | `BJ-VvGyQxho` | TROCA: o bloco começa pela parte 2 (e salta para a 4); a entrada certa é a parte 1. | ZDa-Z5JzLYM (Python OOP Tutorial 1: Classes and Instances) ou e4fwY9ZsxPw (CS50P L8) |
| `tipos-memoria` | Garbage Collection Mark and Sweep (Computerphile) | `c32zXYAK7CI` | FICA: o coletor de lixo como conceito. | nenhum |
| `tipos-memoria` | Pointer Power! (Computerphile) | `t5NszbIerYc` | FICA como gancho de C (o bloco é memória em Python); se ficar só o modelo do Python, trocar por conteúdo de referências. | nenhum obrigatório |
| `debug-erros` | Python Debugging with pdb: A Beginner's Guide (CodeLucky) | `SijGz115V-o` | FICA com ressalva: canal pequeno; o assunto é o certo (pdb). | alternativa: LW7g1169v7w (CS50P L3, Exceptions) |
| `debug-erros` | Debugging - CS50 Shorts (CS50) | `VtkMZjvvKaU` | FICA (canal forte, depuração em sala). | nenhum |
| `testes-design` | Software Testing Course – Playwright, E2E, and AI Agents (freeCodeCamp) | `jydYq7oAtD8` | SAI: é curso de E2E/Playwright, fora do alvo (teste unitário em Python). | tIrcxwLqzjQ (CS50P Lecture 5: Unit Tests) |
| `testes-design` | Pytest Tutorial – How to Test Python Code (freeCodeCamp) | `cHYq1MRoyI0` | FICA: é o pytest que o bloco cobra. | nenhum |
| `regex-ferramentas` | Regular Expressions in Python - FULL COURSE (Patrick Loeber) | `AEE9ecgLgdQ` | FICA. | nenhum |
| `regex-ferramentas` | Regular Expressions (Computerphile) | `528Jc3q86F8` | FICA (teoria); alternativa moderna: hy3sd9MOAcc (CS50P L7). | nenhum |

### 3.3 Embeds (artigos) fora do alvo, achados no caminho

O pedido cobria os vídeos de `videos.*.json`, mas a checagem derrubou também embeds de
`data/articles.pt.json` (não editados aqui; ficam como recomendação para a reforma):

| Bloco | Embed atual | ID | Problema | Substituto sugerido |
|---|---|---|---|---|
| `python-basico` | 3 - Como funciona o Interpretador Python (Bóson) | `KSAnIuXExuM` | nenhum, está no alvo. | nenhum |
| `pacotes-ambientes` | Ambientes virtuais e instalação de bibliotecas - Live de Python #191 | `naGF7EIUFp0` | nenhum, está no alvo. | nenhum |
| `estruturas-essenciais` | Estrutura de Dados e Algoritmos com Java #01 (Loiane Groner) | `N3K8PjFOhy4` | Java num bloco de coleções do Python. | PEQmkZxM0bU ou N1hTsbW50eM |
| `orientacao-objetos` | Curso POO Teoria #01a (Curso em Vídeo) | `KlIL63MeyMY` | teoria certa (o problema é o vídeo #02a, que duplica este embed). | nenhum |
| `tipos-memoria` | Programação em C: Ponteiros e Alocação Dinâmica | `ar-YTOphapg` | C num bloco de memória do Python. | 4L4HUjr9Zlg ou FnfSClp_Uno |
| `debug-erros` | 3 maneiras de executar e debugar TypeScript com o VS Code (Otávio Miranda) | `c2uGWy4Hn24` | TypeScript num bloco de depuração em Python. | yffiyHEiUvo ou RDC5Eu2PKU0 |
| `testes-design` | Python métodos mágicos com TDD (Otávio Miranda) | `9EeBGvZjuFU` | nenhum, é Python com TDD. | nenhum |
| `regex-ferramentas` | O que é Regex e como usar Regex tutorial completo (Ronan Vico) | `Q78zFtgdh4w` | genérico, mas no alvo; canal pequeno. | wBI0yv2FG6U, se o dono quiser Python explícito |

### 3.4 Resumo por bloco (o que fica, o que sai e o par novo)

| Bloco | Fica | Sai | Entra (par sugerido, tudo verificado) |
|---|---|---|---|
| `python-basico` | playlist Mundo 1 + UNIVESP "Sobre Python" | nada | (opcional) Dow-n6hqX-0 ou BZ3O39957Oc para entrada e saída |
| `pacotes-ambientes` | venv (Otávio) + pip (Programação Dinâmica) | nada | (opcional) QTw5eB6GTM8 para pyproject.toml moderno |
| `estruturas-essenciais` | nada dos dois | playlist da Bóson + UNIVESP "Classes" (COM160) | playlist Mundo 3 ou N1hTsbW50eM + ZWj8o692qGY; FnfSClp_Uno ou PEQmkZxM0bU |
| `orientacao-objetos` | Mim6nnkdOto | aR7CKNFECx0 | dJyZmwLpxnE ou BQsv_BkoBCU; (opcional) SOf4ITsh4eo |
| `tipos-memoria` | nada dos PT (os dois são C) | M4Xh70Fgnyg + fgAZuJXZSlA | 4L4HUjr9Zlg + GkgbSIYSHUg ou FnfSClp_Uno |
| `debug-erros` | 5AY6EnC1yWM | ReL1M9m2wqc | RDC5Eu2PKU0 + yffiyHEiUvo (ou 7GnHDfV6KQ8) |
| `testes-design` | rx_YHeNQHN8 + mkx0CdWiPRA | nada | (opcional) 1HyL4YCZANU ou MjQCvJmc31A se o bloco abrir espaço para pytest |
| `regex` (era `regex-ferramentas`) | 31FgxWsRRMw | ibGwuELJQKQ | wBI0yv2FG6U (parte 1) e, se couber, AT17Ht87UKI |

## 4. Dedup e repetição dentro do campo

| ID | Situação | Observação |
|---|---|---|
| `31llNGKWDdo` | já usado em `instalacao-ambiente` (C0, pt) | não pode repetir no C2: usar `hdDHg1p3YVc` ou `Vw6gLypRKmY` no lugar |
| `sBZUFk243n4`, `Mim6nnkdOto`, `aR7CKNFECx0`, `5AY6EnC1yWM`, `m1TYpvIYm74`, `T3E8hLiIEBk`, `31FgxWsRRMw` | já nos próprios blocos do C2 | candidatos de continuidade, não de novidade |
| `PLucm8g_ezqNpHdoSlPrLMB1Ga8dBrNRsz`, `PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6` | playlists em uso nos blocos `estruturas-essenciais` e `python-basico` | veredito na seção 3 |
| todos os demais itens deste banco | livres nos dois idiomas | nenhuma colisão com `videos.pt.json` nem `videos.en.json` |

Padrões que valem decisão de curadoria:

- O mesmo vídeo não pode viver em dois blocos: os itens marcados "já usado" ficam fora do banco de
  repetição, mas seguem válidos como referência das rodadas seguintes.
- Playlist da Bóson de ED e disciplina COM160 da UNIVESP são material de C3/C6; registradas aqui
  para o campo que for reformulado depois.
- Exercícios resolvidos do Curso em Vídeo (120 vídeos) são banco de prática, não degrau de aula:
  cabem em "Na prática" e na bancada, nunca como vídeo principal do bloco.

## 5. Canais avaliados

| Canal | Situação | Observação |
|---|---|---|
| Curso em Vídeo (Guanabara) | aprovado, entrou forte | Mundos 1 a 3, série POO 2025, episódios avulsos; 22 candidatos no banco |
| UNIVESP | aprovado, entrou forte | APC I (COM110) e APC II (COM120) são em Python: fundamentos, strings, listas, POO, depuração, testes e arquivos; 18 candidatos. Atenção: o curso "Programação Orientada a Objetos" (12º bimestre) é Java e a disciplina "Estrutura de Dados" (COM160) é C++ |
| Bóson Treinamentos | aprovado, entrou | curso de Python numerado, POO com Python, série de regex no Linux; 31 candidatos |
| Otávio Miranda | aprovado, entrou | curso de Python (49 aulas), POO, regex, arquivos e pathlib, ambiente moderno 2025; 26 candidatos |
| Live de Python (Eduardo Mendes) | aprovado, entrou | o melhor acervo PT de testes (pytest, fixtures, TDD), depuração (pdb) e geradores; 14 candidatos |
| Código Fonte TV | aprovado, entrou | RegExp, SOLID e um projeto CLI no Dicionário do Programador / Mão no Código; 2 candidatos |
| Programação Dinâmica | aprovado, entrou | Python do Jeito Certo 2.0, ambientes virtuais, arquivos, listas/funções, erros comuns; 15 candidatos |
| Hashtag Programação | aprovado com parcimônia | 4 candidatos listados (debug VSCode, pytest, classes, ambientes); canal com viés de marketing, usar no máximo 1 por bloco |
| Rafael Lanna | **não entra** | não foi localizado canal educacional com esse nome. Os homônimos são de games e vlog ("Rafael Lanna - NerdZoneX", lives de Dota) e um canal sem conteúdo ("Este canal não tem nenhum conteúdo"); "Lan Code" é outro criador (Irlan), tom casual e curso pago, fora da régua do projeto |
| Programe seu futuro (Wagner Gaspar) | fora do C2 | curso de C: os dois vídeos atuais de `tipos-memoria` vêm daí e pertencem ao C4/C5 |
| hcode | fora | o vídeo atual de `debug-erros` é debugger de JavaScript |
| Michael Barney | fora | canal pequeno fora da lista aprovada (regex genérica) |

## 6. Notas de curadoria e próximos passos

- O banco está organizado por assunto (cluster) e aponta o bloco no desenho novo de 14 blocos
  (`c2-pesquisa-ordem.md`): `python-basico`, `controle-de-fluxo`, `strings-e-texto` e `funcoes`
  saem do cluster de fundamentos; `arquivos-e-io`, `iteradores-e-geradores` e `projeto-python`
  têm seção própria, porque são blocos que nascem e precisam de mídia desde a primeira rodada.
  Ponte entre os dois desenhos: `python-basico` (hoje) recebe também controle de fluxo, strings e
  funções; `estruturas-essenciais` fica só com os dados; `regex-ferramentas` vira `regex`; e
  `arquivos-e-io`, `iteradores-e-geradores` e `projeto-python` nascem sem correspondente no
  desenho antigo (mídia nova da seção 1).
- A diretriz "UNIVESP primeiro" foi cumprida onde havia aula correspondente: fundamentos
  (COM110), strings, coleções/listas, POO (COM120), depuração (COM110), testes e arquivos
  (COM120). Regex é a exceção: a busca interna na UNIVESP não devolve aula de expressões
  regulares (só tokens de PLN e análise léxica), então a espinha fica com a Bóson (Linux) mais o
  Otávio Miranda (módulo re).
- O bloco `tipos-memoria` era o mais desalinhado: os dois vídeos e um embed eram de C. A proposta
  é o modelo de memória do Python com `4L4HUjr9Zlg` (shallow/deep copy) e `FnfSClp_Uno`
  (mutáveis e não mutáveis), com o Computerphile de GC mantido do lado EN.
- `debug-erros` tinha dois problemas somados: vídeo e embed em JavaScript/TypeScript. O par novo
  (UNIVESP + Live de Python) cobre o conceito de depuração e o pdb, com o vídeo da Hashtag
  mantido como passo a passo no VS Code se o dono quiser três níveis.
- `regex` hoje só tem regex de Linux (grep/sed) e um vídeo genérico: falta o módulo `re` do
  Python, que é a parte que o bloco usa. Prioridade da próxima rodada é o `wBI0yv2FG6U`.
- Todo item de playlist precisa do campo `thumb` no `videos.*.json` (a seção 2 traz os 15 valores
  prontos, todos 200 agora); vídeo de watch não usa `thumb`.
- `estruturas-essenciais` merece decisão de fronteira antes da troca de mídia: se o bloco ficar
  como "coleções do Python", a playlist da Bóson de ED sai e o Mundo 3 entra; se o redesenho
  dividir o bloco em "coleções" e "custo das operações", a playlist da Bóson pode voltar como
  ponte para o `big-o` e o C3.

### Arquivos de apoio (fora do repo, cache da sessão)

- `report_videos.json`: saída bruta do oEmbed + HTTP 200 dos 142 vídeos (título e autor
  conferidos item a item).
- `report_playlists.json`: saída bruta das 27 playlists (título, contagem, canal, thumb 200).
- `yt_search.py`, `yt_chan.py`, `yt_desc.py`, `verify.py`: as ferramentas da verificação.
