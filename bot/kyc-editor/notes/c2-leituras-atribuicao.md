# C2: atribuição de leituras e livros (14 blocos, por idioma)

Complemento do desenho `c2-pesquisa-ordem.md` §8.2 (os 14 ids) e da
pesquisa `c2-pesquisa-livros.md` (Parte B = receita por cluster; Parte C = veredito
dos livros atuais; Parte E = edições PT). O dado para aplicação está em
`bot/kyc-editor/notes/c2-leituras.json`.

## Regras seguidas

- 2 a 3 **leituras** por bloco e idioma, no formato `{title, url, desc}`; a `desc`
  é uma frase dizendo o que o recurso cobre e por que vale o tempo.
- 1 a 2 **livros** por bloco e idioma, no formato `{title, author, chapter, desc}`
  mais `url` só quando existe página oficial de editora ou texto integral livre.
- **PT em português, EN em inglês**: leitura PT = fonte brasileira ou documentação
  oficial traduzida; leitura EN = fonte em inglês. Livro PT = edição nacional
  (Novatec, Guia do Mochileiro traduzido, Python Fluente livre); livro EN = edição
  original.
- **Dedup**: nenhuma URL de leitura ou livro repete dentro do mesmo arquivo de
  currículo (`tools/apply_curriculum.py`, `check_no_duplicate_resources`; o mesmo
  teste existe em `src/lib/curriculum.test.ts`). A checagem é por idioma: a coluna
  pan do fim deste arquivo mostra, para cada URL, onde ela entra e se já estava no
  atlas.
- Bloco **mantido** pode continuar com a leitura ou o livro que já era dele; por
  isso várias URLs aparecem como "mantida pelo próprio bloco".
- `desc` sem travessão; `—` só sobrevive em **títulos que já existiam** no dado
  atual (`pdb — Depurador do Python`, `Martin Fowler — Test Pyramid`), mantidos
  verbatim. Os títulos novos usam parêntese ou dois-pontos.
- Toda URL da entrega foi aberta em **26/09/2026** com `curl`/`urllib` e User-Agent
  de navegador: **86 URLs únicas, todas HTTP 200**. As páginas `pt-br` usadas
  devolvem conteúdo realmente traduzido (conferido no `<h1>`); as que ainda servem
  texto em inglês foram descartadas (ver "Ressalvas").

## Notas de método

- Fonte principal dos blocos **novos** (controle-de-fluxo, strings-e-texto, funcoes,
  arquivos-e-io, iteradores-e-geradores, projeto-python): Parte B da pesquisa de
  livros, cruzada com as fontes de ordem da §8.2.
- Fonte dos blocos **mantidos**: Parte C (veredito livro a livro) mais a receita do
  cluster correspondente na Parte B.
- URLs novas (que não estão na pesquisa nem no inventário) passaram por verificação
  própria nesta sessão e estão marcadas como "livre no atlas" na tabela final.
- Onde a pesquisa cita caps com numeração da 2ª edição do Think Python, o rótulo
  aqui usa a 3ª edição (TOC conferido em `allendowney.github.io/ThinkPython/`, 19
  capítulos) ou, quando não há certeza do número, um rótulo descritivo.


## 1. `python-basico` (mantido)

| idioma | leituras | livros |
|---|---|---|
| pt | Tutorial oficial do Python (documentação em português) · Pense Python: tradução livre da 2ª edição · Usando o interpretador Python (modo interativo) | Pense em Python · Introdução à Programação com Python |
| en | Python Tutorial (official docs) · Python for Everybody (free book) · The Python REPL in practice (Real Python) | Think Python · Automate the Boring Stuff |

**PT.** **Fica:** nada muda além do que a Parte C manda trocar. **Sai:** a leitura `Documentação oficial — Tutorial Python` (apontava para a versão em inglês) e o livro `Automate the Boring Stuff` (Sweigart), que a Parte C rebaixa a leitura complementar e cujo site é em inglês. **Entra:** o tutorial oficial na versão pt-br, a tradução livre do Pense Python 2e (leitura grátis em PT, indicada na receita B1) e a página oficial do modo interativo (bancada do bloco: o REPL como laboratório, §9); nos livros, `Pense em Python` 3ª ed. (Novatec, a espinha em PT) e `Introdução à Programação com Python` 4ª ed., que a ficha A13 aponta como alternativa brasileira nativa para fundamentos. **Por quê:** a Parte C diz que o principal do bloco passa a ser A1/A2 e o ATBS fica como complemento. O ATBS PT (A6, Automatize Tarefas Maçantes) reaparece em quatro blocos seguintes, onde é a fonte certa (depuração cap. 5, arquivos caps. 10-11, regex cap. 9, linha de comando cap. 12).

**EN.** **Fica:** o tutorial oficial (`docs.python.org/3/tutorial/`) e o livro `Automate the Boring Stuff` com a URL do site (edição completa livre), como 2º item de `books[]`. **Entra:** `Think Python` 3ª ed. como livro principal (espinha, crédito da página do autor), `Python for Everybody` como leitura (A14, veredito leitura complementar) e a página do REPL do Real Python. **Por quê:** B1 prescreve A1 como principal e A5 como 2º item; o tutorial e o py4e cobrem o mesmo terreno por dois caminhos gratuitos.

## 2. `controle-de-fluxo` (novo)

| idioma | leituras | livros |
|---|---|---|
| pt | Controle de fluxo (tutorial oficial em português) · Pense Python: iteração | Pense em Python · Introdução à Programação com Python |
| en | More Control Flow Tools (official docs) · Py4E: Conditional execution · Py4E: Iteration | Think Python · Python Crash Course |

**PT.** **Entra tudo (bloco novo).** Leitura: `controlflow.html` pt-br (a página oficial de decisão e repetição) e o capítulo de iteração do Pense Python 2e livre. Livros: `Pense em Python` (caps. 5 e 7, condicionais e iteração) e `Introdução à Programação com Python` (decisão e repetição), que é o par PT-BR nativo da espinha para a rampa de fundamentos. **Por quê:** §8.2 aponta a aula 2 do 6.0001, as aulas 3-4 do 6.100L, o tutorial 4.1-4.7 e o PY4E caps. 3 e 5; a tradução das decisões fica no cap. 5 do Think Python e a repetição no cap. 7. Nada de recursão aqui (é C1 e C3): por isso o capítulo de condicionais não entra como leitura.

**EN.** **Entra tudo (bloco novo).** Leitura: `More Control Flow Tools`, os capítulos de condicional e de iteração do PY4E. Livros: Think Python (cap. 5 e 7) e Python Crash Course (caps. 5-7), que é o par A3/A4 do Think Python na trilha prática. **Por quê:** três fontes gratuitas para o mesmo assunto, sendo uma a página oficial e duas de um curso feito para autodidata que fecha cada capítulo com exercícios.

## 3. `strings-e-texto` (novo)

| idioma | leituras | livros |
|---|---|---|
| pt | Uma introdução informal ao Python (seção de strings) · Pense Python: strings | Pense em Python · Python Fluente |
| en | An Informal Introduction to Python (strings) · Py4E: Strings | Think Python · Fluent Python |

**PT.** **Entra tudo (bloco novo).** Leitura: a seção de strings da introdução informal (pt-br) e o capítulo de strings do Pense Python livre. Livros: `Pense em Python` (cap. 8) e `Python Fluente` (cap. 4, texto versus bytes) com o texto integral grátis em português. **Por quê:** §8.2 lista o tutorial 3.1.2, o PY4E cap. 6 e o Think Python cap. 8. O bloco cobra a diferença entre o que se vê e o que está guardado (acento, linha nova), que é exatamente o assunto do cap. 4 do Ramalho.

**EN.** **Entra tudo (bloco novo).** Leitura: a seção de strings do tutorial oficial e o capítulo de strings do PY4E. Livros: Think Python (cap. 8) e Fluent Python (cap. 4). **Por quê:** mesma dupla gratuita do bloco PT (tutorial oficial mais PY4E) e o Fluent entra para o par texto/bytes, que é onde `len()` começa a discordar do olho.

## 4. `funcoes` (novo)

| idioma | leituras | livros |
|---|---|---|
| pt | Instruções compostas: definições de função (referência oficial) · Pense Python: funções · Pense Python: funções com resultado | Pense em Python · Python Fluente |
| en | Compound statements: function definitions (reference) · Py4E: Functions | Think Python · Python Distilled |

**PT.** **Entra tudo (bloco novo).** Leitura: a página de definições de função da referência oficial (traduzida), os capítulos 3 e 6 do Pense Python livre. Livros: `Pense em Python` (caps. 3, 4 e 6) e `Python Fluente` (caps. 7-9). **Por quê:** B3 pede Think Python 3-4 e 6 como espinha e Fluent 7 e 9 como leitura de contraste (funções como objetos, decoradores e clausuras, o que o pytest usa depois). Não existe edição nacional do Python Distilled, então o papel de 'por dentro' fica com o Fluent livre.

**EN.** **Entra tudo (bloco novo).** Leitura: a referência oficial de `def` (compound statements) e o capítulo de funções do PY4E. Livros: Think Python (caps. 3, 4 e 6) e Python Distilled (cap. 5, argumentos e escopo) com a ficha da editora. **Por quê:** B3 prescreve os dois livros; o Distilled é a página onde as regras de escopo aparecem sem rodeio.

## 5. `estruturas-essenciais` (mantido)

| idioma | leituras | livros |
|---|---|---|
| pt | VisuAlgo (visualize cada estrutura) · Estruturas de dados (tutorial oficial em português) · Pense Python: seleção de estrutura de dados | Pense em Python · Python Fluente |
| en | VisuAlgo (visualize each structure) · Data Structures (official docs) · Py4E: Dictionaries | Think Python · Fluent Python |

**PT.** **Fica:** o VisuAlgo (leitura própria do bloco, mantida). **Sai:** o livro `Data Structures and Algorithms` (Goodrich & Tamassia): a Parte C manda tirar, é material de estruturas/algoritmos do C3 e o bloco aqui é Python. **Entra:** o capítulo de estruturas de dados do tutorial pt-br, o estudo de caso de seleção de estrutura do Pense Python livre e, nos livros, `Pense em Python` (caps. 9-12) e `Python Fluente` (caps. 2-3, tabela hash e views). **Por quê:** B2 prescreve exatamente A1 caps. 9-13 mais Fluent caps. 2-3, com o custo de cada operação à vista (o bloco herda `big-o` do C1).

**EN.** **Fica:** VisuAlgo, com a mesma ficha. **Sai:** `Data Structures and Algorithms` (Goodrich & Tamassia), veredito 'não entra no C2'. **Entra:** o capítulo de estruturas de dados do tutorial oficial, o capítulo de dicionários do PY4E (contar e agrupar, a operação que justifica o dicionário) e os livros Think Python (caps. 9-12) e Fluent Python (caps. 2-3).

## 6. `arquivos-e-io` (novo)

| idioma | leituras | livros |
|---|---|---|
| pt | Entrada e saída (tutorial oficial em português) · Pense Python: arquivos · pathlib (documentação oficial em português) | Pense em Python · Automatize Tarefas Maçantes com Python |
| en | Input and Output (official docs) · Py4E: Files · pathlib (official docs) | Think Python · Python Crash Course |

**PT.** **Entra tudo (bloco novo).** Leitura: o capítulo de entrada e saída do tutorial pt-br, o capítulo de arquivos do Pense Python livre e a página do `pathlib`. Livros: `Pense em Python` (cap. 13, arquivos e bancos de dados) e `Automatize Tarefas Maçantes` (caps. 10-11, ler/gravar e organizar arquivos). **Por quê:** §8.2 põe o tutorial cap. 7, o Think Python cap. 14 (2ª ed.) e o PY4E cap. 7 como fontes; o bloco cobra `encoding`, `with` e `pathlib`, e o ATBS é a prática de varrer pasta e tratar arquivo sujo.

**EN.** **Entra tudo (bloco novo).** Leitura: `Input and Output` (oficial), `Py4E: Files` e a página do `pathlib`. Livros: Think Python (cap. 13) e Python Crash Course (cap. 10, arquivos e exceções). **Por quê:** o tutorial oficial dá `with`/`encoding`, o PY4E já mistura o `try/except` ao abrir arquivo (o gancho do bloco seguinte) e o PCC é o par de PT/EN na trilha prática.

## 7. `debug-erros` (mantido)

| idioma | leituras | livros |
|---|---|---|
| pt | Erros e exceções (tutorial oficial em português) · pdb — Depurador do Python · Pense Python: apêndice de depuração | Automatize Tarefas Maçantes com Python · Curso Intensivo de Python |
| en | Errors and Exceptions (official docs) · pdb — The Python Debugger · Understand Python tracebacks (Real Python) | Automate the Boring Stuff · Python Distilled |

**PT.** **Sai:** o livro `The Pragmatic Programmer` (a Parte C registra que ele já é referência do C0). **Fica:** o manual do `pdb` em pt-br. **Entra:** o capítulo de erros e exceções do tutorial pt-br, o apêndice de depuração do Pense Python livre e, nos livros, `Automatize Tarefas Maçantes` (cap. 5, depuração, com a ficha da Novatec) e `Curso Intensivo de Python` (cap. 10, arquivos e exceções). **Por quê:** B5 prescreve ATBS cap. 5 como principal e um 'por dentro' curto (Python Distilled 3.4-3.6, sem edição nacional) mais as páginas oficiais. O id do bloco continua `debug-erros` (§8.5).

**EN.** **Sai:** `The Pragmatic Programmer`. **Fica:** o manual do `pdb` na versão oficial. **Entra:** `Errors and Exceptions` (oficial), o artigo do Real Python sobre traceback (ler de baixo para cima é a bancada do bloco) e, nos livros, ATBS (cap. 5) e Python Distilled (caps. 3.4-3.6). **Por quê:** B5 na íntegra, com o material grátis bom que a própria pesquisa aponta.

## 8. `pacotes-ambientes` (mantido)

| idioma | leituras | livros |
|---|---|---|
| pt | Ambientes virtuais e pacotes (tutorial oficial em português) · Módulos (tutorial oficial em português) · Um breve passeio pela biblioteca padrão (tutorial oficial em português) | O Guia do Mochileiro para Python |
| en | Virtual Environments and Packages (official docs) · Modules (official docs) · Packaging Python projects (official guide) | Python Distilled · The Hitchhiker's Guide to Python |

**PT.** **Sai:** o livro `Serious Python` (Danjou), veredito 'não entra' (guia de 2018, empacotamento da era pré-`pyproject`, edição PT indisponível na editora). Sai também a leitura genérica do verbete `Python` da Wikipédia. **Fica:** a página de `venv` em pt-br. **Entra:** os capítulos de módulos e da biblioteca padrão em pt-br e o livro `O Guia do Mochileiro para Python` (tradução PT do Hitchhiker's Guide, texto livre). **Por quê:** B7 troca o Serious Python por Distilled cap. 8 mais Hitchhiker. Não há edição nacional do Distilled, então o bloco PT fica com um livro (o guia traduzido, que cobre ambientes, dependências e estrutura de projeto) e três leituras oficiais em português.

**EN.** **Sai:** `Serious Python` e a leitura do verbete `Pip`. **Fica:** a página de `venv`. **Entra:** o capítulo de módulos, o guia oficial de empacotamento e os livros Python Distilled (cap. 8, módulos e pacotes) e o Hitchhiker's Guide (texto livre, parte de ambientes de desenvolvimento). **Por quê:** B7 na íntegra; o `pyproject` que roda na máquina de outra pessoa é o ponto de parada do bloco (§8.6).

## 9. `testes-design` (mantido)

| idioma | leituras | livros |
|---|---|---|
| pt | Martin Fowler — Test Pyramid · unittest (documentação oficial em português) · pytest: primeiros passos (documentação oficial) | Curso Intensivo de Python · Pense em Python |
| en | pytest documentation · Testing your code with pytest (Real Python) · Martin Fowler — Test Pyramid | Python Testing with pytest · Python Crash Course |

**PT.** **Sai:** o livro `Clean Code` (clássico de estilo com exemplos em Java), veredito 'não entra'. **Fica:** a pirâmide de testes do Fowler, sem equivalente em português. **Entra:** a documentação do `unittest` em pt-br, os primeiros passos do pytest (a documentação oficial da ferramenta não tem tradução) e, nos livros, `Curso Intensivo de Python` (cap. 11, pytest do zero em português, com a ficha da Novatec) e `Pense em Python` (cap. 18, doctest). **Por quê:** B6 prescreve A15 mais o cap. 11 de A4; sem edição nacional do livro do pytest, a porta PT é o Curso Intensivo, e o doctest do Think Python 3e é o degrau mais leve antes do pytest.

**EN.** **Sai:** `Clean Code`. **Fica:** Fowler. **Entra:** a documentação do pytest, o tutorial de testes do Real Python (assert antes de unittest, TDD moderado) e, nos livros, `Python Testing with pytest` (caps. 1-5, a ficha da Pragmatic) e `Python Crash Course` (cap. 11, pytest do zero). **Por quê:** B6 na íntegra, com o espelho EN do 'cap. 11 em português' que o bloco PT usa.

## 10. `orientacao-objetos` (mantido)

| idioma | leituras | livros |
|---|---|---|
| pt | Classes (tutorial oficial em português) · Pense Python: classes e objetos · Apostila Java e Orientação a Objetos (Caelum) | Pense em Python · Python Fluente |
| en | Python Tutorial: Classes (official docs) · Py4E: Object-oriented programming | Think Python · Fluent Python |

**PT.** **Sai:** o livro `Design Patterns` (GoF), veredito 'não entra' (vocabulário de arquitetura, C6/C11). **Fica:** a apostila da Caelum, que segue sendo a leitura brasileira dos pilares (agora com `desc` dizendo que é sobre os conceitos, não sobre a sintaxe). **Entra:** o capítulo de classes em pt-br e o capítulo de classes e objetos do Pense Python livre; nos livros, `Pense em Python` (caps. 14-17) e `Python Fluente` (caps. 1, 5 e 11-13). **Por quê:** B4 prescreve A1 caps. 14-17 e Fluent 1/5/11-13; o Fluent livre é o que sustenta 'objeto pythônico' sem custo.

**EN.** **Sai:** `Design Patterns` (GoF). **Fica:** o capítulo de classes do tutorial oficial. **Entra:** o capítulo de orientação a objetos do PY4E e os livros Think Python (caps. 14-17) e Fluent Python (caps. 1, 5 e 11-13). **Por quê:** B4; o Fluent é o 2º item e o PY4E entra como a introdução lenta que o bloco formaliza.

## 11. `tipos-memoria` (mantido)

| idioma | leituras | livros |
|---|---|---|
| pt | Modelo de dados (referência oficial em português) · copy: cópia rasa e cópia profunda (documentação em português) · gc: interface para o coletor de lixo (documentação em português) | Python Fluente · Pense em Python |
| en | The Python Data Model (official reference) · copy: shallow and deep copy (official docs) · Python Tutor (visualize references) | Fluent Python · Python Distilled |

**PT.** **Saem:** o livro `Crafting Interpreters` (cap. de GC) e a leitura de ponteiros em C da Bóson. A Parte C manda tirar o primeiro (o capítulo implementa o coletor em C, ponte para C4/C5) e §8.2 manda tirar o recorte de C do bloco (é C4b e C5, e era a causa dos vídeos fracos). **Entra:** três páginas oficiais traduzidas (modelo de dados, `copy`, `gc`) e, nos livros, `Python Fluente` (cap. 6, com o texto integral grátis) e `Pense em Python` (cap. 16, equivalência, identidade e cópia profunda). **Por quê:** B8 mantém a memória em Python; o Fluent cap. 6 é o 'por dentro' prescrito e o Think Python cap. 16 é onde a 3ª edição trata identidade e cópia profunda.

**EN.** **Saem:** `Crafting Interpreters` (cap. de GC) e a leitura do Rust Book sobre ownership. **Entra:** a referência do modelo de dados, a página do `copy`, o Python Tutor (ver as referências na tela) e os livros Fluent Python (cap. 6, com a ficha do site do autor) e Python Distilled (caps. 4.2-4.4). **Por quê:** B8; o Rust era o desvio 'terceiro caminho' que o recorte novo não cobra, e o Python Tutor é a bancada visual do aliasing.

## 12. `iteradores-e-geradores` (novo)

| idioma | leituras | livros |
|---|---|---|
| pt | itertools (documentação oficial em português) · Tipos de iterador (tipos embutidos, documentação em português) | Python Fluente · Pense em Python |
| en | Functional Programming HOWTO (official) · itertools (official docs) | Fluent Python · Python Distilled |

**PT.** **Entra tudo (bloco novo).** Leitura: a página do `itertools` em pt-br e a seção de tipos de iterador dos tipos embutidos (define `__iter__`, `__next__` e `StopIteration`). Livros: `Python Fluente` (cap. 17) e `Pense em Python` (cap. 18, compreensões e expressões geradoras). **Por quê:** §8.2 aponta o tutorial 9.8-9.10 (que vive dentro do capítulo de classes, ocupado pelo bloco 10), o Think Python cap. 19 (2ª ed.) e os nós avançados do roadmap. As duas páginas oficiais usadas são as que estão traduzidas; a HOWTO de programação funcional em pt-br ainda serve o texto em inglês e por isso ficou de fora da versão PT.

**EN.** **Entra tudo (bloco novo).** Leitura: a HOWTO oficial de programação funcional (iteradores, geradores e itertools como uma ideia só) e a página do `itertools`. Livros: Fluent Python (cap. 17) e Python Distilled (cap. 6, geradores). **Por quê:** as duas fontes oficiais cobrem protocolo e ferramenta; o Distilled tem capítulo próprio de geradores e substitui o Think Python aqui (a 3ª edição só fala de geradores de raspão, em expressões geradoras).

## 13. `regex` (renomeado, sucede `regex-ferramentas`)

| idioma | leituras | livros |
|---|---|---|
| pt | regular-expressions.info · re: operações com expressões regulares (documentação em português) · regex101 (teste o padrão na hora) | Automatize Tarefas Maçantes com Python · Pense em Python |
| en | regular-expressions.info · Regular expression HOWTO (official docs) · re: regular expression operations (official docs) | Automate the Boring Stuff · Think Python |

**PT.** **Bloco renomeado:** `regex-ferramentas` vira `regex` e o escopo encolhe (o kit de terminal grep/sed/awk sai para o C5 e a teoria fica no C10). **Sai:** o livro `Mastering Regular Expressions` (Friedl), veredito 'não entra' (clássico sobre motores de regex, exemplos em Perl). **Fica:** o `regular-expressions.info` (leitura própria do bloco, mantida). **Entra:** a página do módulo `re` em pt-br, o regex101 (testar o padrão na hora) e, nos livros, `Automatize Tarefas Maçantes` (cap. 9) e `Pense em Python` (cap. 8). **Por quê:** B7 prescreve ATBS cap. 9-12 e A1 cap. 8 como livros e `regular-expressions.info` mais `regex101` como leituras. A HOWTO de regex em pt-br ficou de fora pelo mesmo motivo da de iteradores: ainda serve texto em inglês.

**EN.** **Bloco renomeado.** **Sai:** `Mastering Regular Expressions`. **Fica:** `regular-expressions.info`. **Entra:** a HOWTO oficial de expressões regulares e a página do módulo `re`; nos livros, ATBS (cap. 9) e Think Python (cap. 8). **Por quê:** B7 na íntegra, sem o livro do Friedl, que fica como nota de 'para saber mais' fora da rampa.

## 14. `projeto-python` (novo)

| idioma | leituras | livros |
|---|---|---|
| pt | argparse (documentação oficial em português) · E agora? (tutorial oficial em português) | Automatize Tarefas Maçantes com Python · Curso Intensivo de Python |
| en | argparse (official docs) · CS50P: final project · The Big Book of Small Python Projects | Python Crash Course · The Hitchhiker's Guide to Python |

**PT.** **Entra tudo (bloco novo, capstone).** Leitura: a página do `argparse` em pt-br e o 'E agora?' que fecha o tutorial oficial. Livros: `Automatize Tarefas Maçantes` (cap. 12, programas de linha de comando) e `Curso Intensivo de Python` (caps. 12-14, o projeto do livro). **Por quê:** §8.2 diz que o capstone vem do formato CS50P e do precedente `primeiro-repositorio` (C0). O CLI com `argparse` é o formato do projeto do campo e o cap. 12 do ATBS é o único capítulo nacional que ensina a projetar e implantar um programa de linha de comando.

**EN.** **Entra tudo (bloco novo, capstone).** Leitura: `argparse` (oficial), a página do projeto final do CS50P e o Big Book of Small Python Projects. Livros: Python Crash Course (parte II, os três projetos) e Hitchhiker's Guide (parte de publicar código: estrutura, empacotamento e testes). **Por quê:** o CS50P fecha o curso com projeto e o atlas tem o mesmo precedente no C0; o Hitchhiker é o que transforma pasta de scripts em projeto instalável, que é o critério final do bloco.

## Tabela global de URLs escolhidas x status de dedup

Checagem feita contra o estado ATUAL dos dois arquivos (`data/curriculum.pt.json` e
`data/curriculum.en.json`), bloco a bloco, considerando vídeos, leituras e livros.
"livre no atlas" = a URL não ocorre em nenhum dos dois arquivos; "mantida pelo
próprio bloco" = já era leitura/livro do próprio bloco (ou do id que ele sucede,
no caso de `regex`). A regra real do projeto é por idioma: a mesma URL pode
aparecer em pt e en (aparece em 3 casos, todos leituras mantidas).


| URL | pt | en | status de dedup |
|---|---|---|---|
| https://docs.python.org/pt-br/3/tutorial/ | python-basico (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://penseallen.github.io/PensePython2e/ | python-basico (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/tutorial/interpreter.html | python-basico (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://novatec.com.br/livros/pense-em-python-3ed/ | python-basico (livro) | · | livre no atlas (0 ocorrências em pt e en) |
| https://novatec.com.br/livros/introducao-python-4ed/ | python-basico (livro) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/tutorial/controlflow.html | controle-de-fluxo (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://penseallen.github.io/PensePython2e/07-iteracao.html | controle-de-fluxo (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/tutorial/introduction.html | strings-e-texto (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://penseallen.github.io/PensePython2e/08-strings.html | strings-e-texto (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/reference/compound_stmts.html | funcoes (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://penseallen.github.io/PensePython2e/03-funcoes.html | funcoes (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://penseallen.github.io/PensePython2e/06-funcoes-result.html | funcoes (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://visualgo.net/en | estruturas-essenciais (leitura) | estruturas-essenciais (leitura) | mantida no pt pelo próprio bloco (estruturas-essenciais (leitura)) · mantida no en pelo próprio bloco (estruturas-essenciais (leitura)) |
| https://docs.python.org/pt-br/3/tutorial/datastructures.html | estruturas-essenciais (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://penseallen.github.io/PensePython2e/13-caso-estruturas.html | estruturas-essenciais (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/tutorial/inputoutput.html | arquivos-e-io (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://penseallen.github.io/PensePython2e/14-arquivos.html | arquivos-e-io (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/library/pathlib.html | arquivos-e-io (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/tutorial/errors.html | debug-erros (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/library/pdb.html | debug-erros (leitura) | · | mantida no pt pelo próprio bloco (debug-erros (leitura)) |
| https://penseallen.github.io/PensePython2e/A-depuracao.html | debug-erros (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://novatec.com.br/livros/automatize-tarefas-macantes-com-python-3ed/ | debug-erros (livro) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/tutorial/venv.html | pacotes-ambientes (leitura) | · | mantida no pt pelo próprio bloco (pacotes-ambientes (leitura)) |
| https://docs.python.org/pt-br/3/tutorial/modules.html | pacotes-ambientes (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/tutorial/stdlib.html | pacotes-ambientes (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://python-guide-pt-br.readthedocs.io/pt-br/latest/ | pacotes-ambientes (livro) | · | livre no atlas (0 ocorrências em pt e en) |
| https://martinfowler.com/articles/practical-test-pyramid.html | testes-design (leitura) | testes-design (leitura) | mantida no pt pelo próprio bloco (testes-design (leitura)) · mantida no en pelo próprio bloco (testes-design (leitura)) |
| https://docs.python.org/pt-br/3/library/unittest.html | testes-design (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.pytest.org/en/stable/getting-started.html | testes-design (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://novatec.com.br/livros/curso-intensivo-python-3ed/ | testes-design (livro) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/tutorial/classes.html | orientacao-objetos (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://penseallen.github.io/PensePython2e/15-classes-objetos.html | orientacao-objetos (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://www.caelum.com.br/apostila-java-orientacao-objetos/ | orientacao-objetos (leitura) | · | mantida no pt pelo próprio bloco (orientacao-objetos (leitura)) |
| https://docs.python.org/pt-br/3/reference/datamodel.html | tipos-memoria (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/library/copy.html | tipos-memoria (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/library/gc.html | tipos-memoria (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://pythonfluente.com/2/ | tipos-memoria (livro) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/library/itertools.html | iteradores-e-geradores (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/library/stdtypes.html | iteradores-e-geradores (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://www.regular-expressions.info/ | regex (leitura) | regex (leitura) | mantida no pt pelo próprio bloco (regex-ferramentas (leitura)) · mantida no en pelo próprio bloco (regex-ferramentas (leitura)) |
| https://docs.python.org/pt-br/3/library/re.html | regex (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://regex101.com/ | regex (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/library/argparse.html | projeto-python (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/pt-br/3/tutorial/whatnow.html | projeto-python (leitura) | · | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/tutorial/ | · | python-basico (leitura) | sai do pt (estava em python-basico (leitura)) · mantida no en pelo próprio bloco (python-basico (leitura)) |
| https://www.py4e.com/book.php | · | python-basico (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://realpython.com/python-repl/ | · | python-basico (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://greenteapress.com/wp/think-python-3rd-edition/ | · | python-basico (livro) | livre no atlas (0 ocorrências em pt e en) |
| https://automatetheboringstuff.com/ | · | python-basico (livro) | sai do pt (estava em python-basico (livro)) · mantida no en pelo próprio bloco (python-basico (livro)) |
| https://docs.python.org/3/tutorial/controlflow.html | · | controle-de-fluxo (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://www.py4e.com/html3/03-conditional | · | controle-de-fluxo (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://www.py4e.com/html3/05-iterations | · | controle-de-fluxo (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/tutorial/introduction.html | · | strings-e-texto (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://www.py4e.com/html3/06-strings | · | strings-e-texto (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/reference/compound_stmts.html | · | funcoes (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://www.py4e.com/html3/04-functions | · | funcoes (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://www.informit.com/store/python-distilled-9780134173405 | · | funcoes (livro) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/tutorial/datastructures.html | · | estruturas-essenciais (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://www.py4e.com/html3/09-dictionaries | · | estruturas-essenciais (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/tutorial/inputoutput.html | · | arquivos-e-io (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://www.py4e.com/html3/07-files | · | arquivos-e-io (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/library/pathlib.html | · | arquivos-e-io (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/tutorial/errors.html | · | debug-erros (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/library/pdb.html | · | debug-erros (leitura) | mantida no en pelo próprio bloco (debug-erros (leitura)) |
| https://realpython.com/python-traceback/ | · | debug-erros (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/tutorial/venv.html | · | pacotes-ambientes (leitura) | mantida no en pelo próprio bloco (pacotes-ambientes (leitura)) |
| https://docs.python.org/3/tutorial/modules.html | · | pacotes-ambientes (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://packaging.python.org/en/latest/tutorials/packaging-projects/ | · | pacotes-ambientes (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python-guide.org/ | · | pacotes-ambientes (livro) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.pytest.org/en/stable/ | · | testes-design (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://realpython.com/python-testing/ | · | testes-design (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://pragprog.com/titles/bopytest2/python-testing-with-pytest-second-edition/ | · | testes-design (livro) | livre no atlas (0 ocorrências em pt e en) |
| https://nostarch.com/python-crash-course-3rd-edition | · | testes-design (livro) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/tutorial/classes.html | · | orientacao-objetos (leitura) | mantida no en pelo próprio bloco (orientacao-objetos (leitura)) |
| https://www.py4e.com/html3/14-objects | · | orientacao-objetos (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/reference/datamodel.html | · | tipos-memoria (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/library/copy.html | · | tipos-memoria (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://pythontutor.com/visualize.html | · | tipos-memoria (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://www.fluentpython.com/ | · | tipos-memoria (livro) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/howto/functional.html | · | iteradores-e-geradores (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/library/itertools.html | · | iteradores-e-geradores (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/howto/regex.html | · | regex (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/library/re.html | · | regex (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://docs.python.org/3/library/argparse.html | · | projeto-python (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://cs50.harvard.edu/python/project/ | · | projeto-python (leitura) | livre no atlas (0 ocorrências em pt e en) |
| https://inventwithpython.com/bigbookpython/ | · | projeto-python (leitura) | livre no atlas (0 ocorrências em pt e en) |

### URLs que saem do C2

| URL | Onde estava | Motivo |
|---|---|---|
| https://automatetheboringstuff.com/ | pt `python-basico` (livro) | o site é a edição em inglês; no PT o papel passa a `Automatize Tarefas Maçantes` (Novatec) e no EN a URL fica onde já estava |
| https://docs.python.org/3/tutorial/ | pt `python-basico` (leitura) | trocada pela versão pt-br do mesmo tutorial; continua no bloco EN |
| https://pt.wikipedia.org/wiki/Python | pt `pacotes-ambientes` (leitura) | leitura de base genérica, substituída por duas páginas oficiais do tutorial em português |
| https://en.wikipedia.org/wiki/Pip_(package_manager) | en `pacotes-ambientes` (leitura) | idem, substituída pelo guia oficial de empacotamento |
| https://www.bosontreinamentos.com.br/programacao-em-linguagem-c/ponteiros-em-c-uma-introducao | pt `tipos-memoria` (leitura) | o recorte de C sai do bloco (§8.2); a memória fica em Python |
| https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html | en `tipos-memoria` (leitura) | idem |
| https://craftinginterpreters.com/garbage-collection.html | pt e en `tipos-memoria` (livro) | veredito da Parte C: o capítulo implementa o coletor em C, é ponte para C4/C5 |
| (sem URL) `Serious Python`, `Data Structures and Algorithms` (Goodrich & Tamassia), `Design Patterns` (GoF), `The Pragmatic Programmer`, `Clean Code`, `Mastering Regular Expressions` | livros do C2 antigo | vereditos da Parte C na tabela dela; nenhum tem URL no dado atual, então não mexem no dedup |

### Ressalvas

- **Páginas pt-br ainda em inglês:** `docs.python.org/pt-br/3/howto/regex.html` e
  `.../howto/functional.html` respondem 200, mas o `<h1>` vem em inglês (a tradução
  não cobre as HOWTOs). Por isso a versão PT usa as páginas traduzidas (`re`,
  `itertools`, `stdtypes`, `tutorial/*`) e as duas HOWTOs entram só no currículo EN.
- **Sem edição nacional:** Python Distilled (Beazley), Python Testing with pytest
  (Okken), Effective Python 3e (Slatkin) e os capítulos de C do Crafting
  Interpreters não têm edição PT localizada (Parte E marca 'conferir'), então não
  entram no currículo pt. `pacotes-ambientes` PT fica com **um** livro (o guia
  traduzido) porque o 2º item prescrito por B7 (Distilled cap. 8) não existe em
  português.
- **Livro do cânone sem slot:** `Effective Python` 3e (A9) segue aprovado na
  pesquisa, mas não tem bloco onde seja o 2º item mais forte: testes ficou com o
  livro do pytest mais o cap. 11 do PCC, que é o espelho PT/EN. Fica registrado
  para o C9 (design/robustez), onde a ficha dele já aponta.
- **Livros repetidos entre blocos:** é o padrão do atlas (o mesmo livro aparece em
  vários blocos com capítulos diferentes, e a URL fica em um só deles). O Think
  Python aparece em 8 blocos EN (URL só em `python-basico`), o Pense em Python em 9
  blocos PT (URL só em `python-basico`), o Fluent/Python Fluente em 5 (URL em
  `tipos-memoria`), o Distilled em 4 (URL em `funcoes`), o ATBS/Automatize em 4
  (URL em `python-basico` no EN e em `debug-erros` no PT).
- **Contagem de leituras:** oito pares bloco/idioma ficam no mínimo da regra (duas
  leituras) e o resto leva três, nenhum acima disso: duas leituras em
  `controle-de-fluxo` (pt), `strings-e-texto` (pt e en), `funcoes` (en),
  `orientacao-objetos` (en), `iteradores-e-geradores` (pt e en) e `projeto-python`
  (pt).
- **Verificação:** todas as 86 URLs foram abertas em 26/09/2026 com
  User-Agent de navegador (HTTP 200, seguindo redirect). O status por URL está em
  `~/.hermes/profiles/kyc-editor/cache/scratch/c2_urlstatus.json` (cópia de
  `/tmp/c2_urlstatus.json`, gerado nesta sessão); nada aqui foi inferido de memória.
- **Encaixe no pipeline:** estes 14 pares `{readings, books}` são exatamente o que
  `bot/kyc-editor/tools/kyc_c2_estrutura.py` lê em `leituras[lang][bid]` (passo 3) e
  grava em cada bloco do `curriculum`. Simulei o passo em memória sobre os dois
  arquivos reais: 14 blocos, 0 URL duplicada, contagens e `desc` aprovadas.

