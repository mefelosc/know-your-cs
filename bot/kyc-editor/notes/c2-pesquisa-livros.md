# C2: o cânone de livros do primeiro campo com código (bibliografia de Programação em Python)

Nota de método (verificação em 2026-09-26): cada URL citada foi aberta nesta data
com o comando padrão do projeto (curl, User-Agent de navegador) e devolveu HTTP 200,
exceto onde há ressalva explícita na Parte F. Dados de edição, ISBN, ano e conteúdo só
aparecem quando constavam na fonte aberta; o que não se confirmou está marcado
'conferir'. Nada aqui é para copiar: é síntese para PARÁFRASE nos verbetes.

Premissa do campo (do recon, `c2-recon.md`): é aqui que o código real começa; rampa
bottom-up sem atalho, cada bloco um pré-requisito bem explicado do resto; o que NÃO
entra: frameworks web, datascience, async profundo, Django/Flask. Os clusters desta
pesquisa são os do brief: fundamentos da linguagem, coleções, funções, OO,
erros/debug, testes e ferramentas (com um cluster extra que o campo tem hoje:
tipos e memória).

Como usar: Parte A são as fichas (título, autor, ano/edição, idioma, grátis?, por que
vale, clusters, nível e VEREDITO); Parte B é a receita por cluster (o que vai para
`books[]` e o que vira leitura); Parte C dá o veredito sobre os `books[]` que estão
no campo hoje; Parte D é a tabela-resumo; Parte E confirma as edições em português;
Parte F lista as fontes verificadas e as ressalvas. Frentes vizinhas desta pesquisa
(mesma data): `c2-pesquisa-historia.md` (cronologia do Python por bloco) e
`c2-pesquisa-trilhas.md` (bancada e método do campo).

Convenção do veredito: um livro pode servir a vários clusters; o veredito indica o
papel mais forte dele no cânone ('livro principal do bloco X', 'leitura complementar'
ou 'não entra'). Neste campo, a espinha é UM livro — Think Python (e a edição PT
Pense em Python) — e todo o resto complementa por cluster.

## Parte A. Fichas

### A1. Think Python — How to Think Like a Computer Scientist (3ª ed.), Allen B. Downey

Fontes abertas: página do autor na Green Tea Press (verificado 200 em 2026-09-26; o
endereço thinkpython.com redireciona para ela) e a versão online integral em
allendowney.github.io/ThinkPython (verificado 200). Ficha de edição confirmada em
livraria (Amazon, 200): O'Reilly Media, 3ª ed., impresso de 2 de julho de 2024,
325 páginas, ISBN 978-1-098-15543-8; o Google Books confirma 2024 e a O'Reilly.

O que cobre e em que nível: introdução a Python "para quem nunca programou — ou para
quem tentou e achou difícil" (diz a própria página): 19 capítulos, começando por
"programação como forma de pensar", variáveis, funções, funções e interfaces,
condicionais e recursão, valores de retorno, iteração e busca, strings e expressões
regulares, listas, dicionários, tuplas, análise/geração de texto, arquivos e bancos
de dados, classes (quatro capítulos, da função ao método até herança), extras e
considerações finais. Peças grandes (recursão, OO) são divididas em vários capítulos
de propósito. Novidades da 3ª edição (conferidas na fonte): cada capítulo é um
notebook Jupyter que roda no Colab sem instalar nada; sugestões de uso de ferramentas
de IA como apoio ao estudo; temas novos, incluindo expressões regulares e testes
automatizados com doctest e unittest; mais exercícios. Nível: iniciante absoluto.

Idioma: EN (edição PT-BR: A2). Grátis?: sim — o livro se declara "a Free Book" sob licença
Attribution-NonCommercial-ShareAlike 4.0; a versão online (notebooks) é integral.
A impressa é paga (O'Reilly).

Por que vale na rampa: é o único do cânone que é ao mesmo tempo grátis, do zero
absoluto e completo no arco do campo (fundamentos → coleções → funções → OO →
arquivos → testes), terminando exatamente onde o resto da rampa continua. Define cada
termo quando o usa pela primeira vez e cada capítulo é executável — a bancada que o
C2 cobra (escrever, rodar, ler erro, corrigir).

Clusters: fundamentos da linguagem; coleções; funções; OO; testes (com
doctest/unittest); ferramentas (arquivos e bancos).

VEREDITO: **livro principal do bloco `python-basico`** (a espinha do campo; caps.
específicos servem coleções, funções e OO nos blocos seguintes).

### A2. Pense em Python (3ª ed.), Allen B. Downey — Novatec (edição PT-BR)

Fonte aberta: página da editora (verificado 200 em 2026-09-26). Dados confirmados:
Novatec, 2024, 328 páginas, ISBN impresso 978-85-7522-927-9, ISBN ebook
978-85-7522-928-6, R$ 109,00. A página confirma autor, subtítulo ("Pense como um
cientista da computação") e as mesmas novidades da 3ª edição inglesa (recursos para
LLMs, testes de código e depuração); o original EN não é nomeado explicitamente na
página — a correspondência se lê pela edição, pelo subtítulo e pelo conteúdo descrito.

Idioma: PT-BR; Grátis?: não (impresso e ebook pagos; a tradução livre da 2ª ed. está
mais abaixo, como leitura de apoio).

Por que vale: é a espinha A1 em português, edição atual (3ª), preço de livro técnico
nacional. Para o leitor PT-BR que quer um impresso, é a escolha óbvia do bloco de
fundamentos.

Leitura grátis em PT (geração anterior): a tradução da 2ª edição de Think Python está
livre em penseallen.github.io/PensePython2e (verificado 200), sob CC BY-NC 3.0,
gerada por Luciano Ramalho a partir de arquivos cedidos pela Novatec; a página informa
que o impresso correspondente é o da Novatec com ISBN 978-85-7522-508-0. Serve de
rede gratuita para quem não puder comprar a 3ª edição.

Clusters e nível: os mesmos de A1.

VEREDITO: **livro principal do bloco `python-basico` (edição PT-BR)**.

### A3. Python Crash Course (3ª ed.), Eric Matthes — No Starch Press

Fonte aberta: página da editora (verificado 200 em 2026-09-26). Dados confirmados:
dezembro de 2022, 552 páginas, ISBN-13 9781718502703; impresso com ebook grátis na
loja da editora. Descrito como "guia best-seller" da linguagem, dividido em básicos,
projetos (jogo, visualização de dados e aplicação web) e apêndices; entre as
atualizações da 3ª edição a página cita pathlib para arquivos, pytest para testar o
código e as versões novas de Matplotlib, Plotly e Django. O projeto web usa Django —
fora do alvo do C2.

Idioma: EN (edição PT-BR: A4); Grátis?: não (o ebook sai de graça na compra do
impresso, na loja da editora).

Status da edição seguinte (conferido na Penguin Random House, 200): a 4ª edição está
anunciada para 30 de março de 2027 (ISBN 9781718505148, 584 páginas, "revisada para
Python 3.15, uv e editores atuais"). Não usar ainda; a 3ª é a vigente.

Por que vale: é a rampa prática por projetos — em cada capítulo, código que roda e
erros para consertar; a segunda metade (projetos) é o que o site chama de "Na
prática". O cap. 11 (testes com pytest) dá o gancho do bloco de testes.

Clusters: fundamentos; coleções; funções; testes (cap. 11); projetos.
Nível: iniciante.

VEREDITO: **leitura complementar**.

### A4. Curso Intensivo de Python (3ª ed.), Eric Matthes — Novatec (edição PT-BR)

Fonte aberta: página da editora (verificado 200 em 2026-09-26). Dados confirmados:
Novatec, 2023, 624 páginas, ISBN impresso 978-85-7522-843-2, ISBN ebook
978-85-7522-844-9, R$ 169,00. Sumário verificado: cap. 11 "Testando seu código" instala
o pytest com pip e ensina teste de função, teste unitário, caso de teste, teste que
passa, teste que falha e fixtures — a melhor porta PT-BR para o bloco de testes.

Idioma: PT-BR; Grátis?: não.

Por que vale: é A3 em português, com o mesmo percurso (básicos → projetos) e a
vantagem de o capítulo de testes ser autoexplicativo em PT.

Clusters: fundamentos; testes (cap. 11); projetos.
Nível: iniciante.

VEREDITO: **leitura complementar**.

### A5. Automate the Boring Stuff with Python (3ª ed.), Al Sweigart — No Starch Press

Fontes abertas: página da editora (verificado 200) e o site do livro (verificado 200),
que publica a edição inteira de graça. Dados confirmados: No Starch, abril de 2025,
672 páginas, ISBN-13 9781718503403; site: "Free to read under a Creative Commons
license". Sumário verificado (24 capítulos + 2 apêndices): Parte I Fundamentos (caps.
1–8: básicos, if-else, laços, funções, DEPURAÇÃO, listas, dicionários, strings);
Parte II Automação (cap. 9 regex, 10 arquivos, 11 organizar arquivos, 12 programas de
linha de comando, 13 web scraping, 14–18 planilhas, Google Sheets, SQLite, PDF/Word,
CSV/JSON/XML, 19–24 tempo, e-mail, imagens, OCR, teclado/mouse, fala). Novidades da
3ª edição (página): capítulos novos (bancos de dados, reconhecimento de fala, áudio e
vídeo), 16 projetos novos e mais cobertura de linha de comando.

Idioma: EN (edição PT-BR: A6); Grátis?: sim (edição inteira livre no site, CC).

Por que vale: é a ponte mais curta entre "saber a sintaxe" e "ter o computador fazendo
o chato" — o motor narrativo do C2. O cap. 5 é a melhor porta de entrada gratuita para
o bloco de depuração (exceções, asserções, logging, depurador), e os caps. 9–12 dão
matéria-prima ao bloco de ferramentas de texto (regex, arquivos, CLI).

Clusters: fundamentos; erros/debug (cap. 5); ferramentas (caps. 9–12).
Nível: iniciante (sem experiência prévia, diz a capa).

VEREDITO: **leitura complementar** (com o cap. 5 como fonte sugerida do bloco de
depuração).

### A6. Automatize Tarefas Maçantes com Python (3ª ed.), Al Sweigart — Novatec (edição PT-BR)

Fonte aberta: página da editora (verificado 200 em 2026-09-26). Dados confirmados:
Novatec, 2025, 672 páginas, ISBN impresso 978-85-7522-964-4, ISBN ebook
978-85-7522-965-1, R$ 189,00; a descrição diz "terceira edição totalmente revisada"
(mesmo tamanho da 3ª edição EN, 672 páginas). Sumário parcial conferido: mesmos
capítulos da 3ª edição EN (1 Fundamentos básicos de Python, 2 if-else, 3 Loops,
4 Funções, 5 Depuração, 6 Listas...).

Idioma: PT-BR; Grátis?: não.

Por que vale: é A5 em português, atual — a versão para quem estuda em PT.

Clusters: os mesmos de A5. Nível: iniciante.

VEREDITO: **leitura complementar**.

### A7. Fluent Python (2ª ed.), Luciano Ramalho — O'Reilly

Fontes abertas: site companion do autor (verificado 200) e Google Books (verificado
200; O'Reilly, 2022, 983 páginas, ISBN 9781492056355). A página da O'Reilly devolve
erro à verificação automatizada desta rede (ressalva padrão, ver Parte F).

O que cobre e em que nível: 24 capítulos em 5 partes (sumário conferido na edição PT,
A8): I Estruturas de dados (1 modelo de dados, 2 sequências, 3 dicionários e
conjuntos, 4 texto Unicode vs bytes, 5 classes de dados, 6 referências, mutabilidade e
memória); II Funções como objetos (7 funções de primeira classe, 8 dicas de tipo,
9 decoradores e clausuras, 10 pattern matching); III Classes e Protocolos (11 objeto
pythônico, 12 métodos especiais, 13 interfaces/protocolos/ABCs, 14 herança, 15 mais
dicas de tipo, 16 sobrecarga de operadores); IV Controle de fluxo (17–21, geradores,
iteradores, corrotinas e modelos de concorrência); V Metaprogramação (22–24). Nível:
intermediário em diante — o próprio prefácio avisa: "Se está começando a estudar
Python, poderá achar difícil acompanhar este livro" e "abstração prematura é tão ruim
quanto otimização prematura". É exatamente por isso que ele não é o livro de entrada
do C2: é o contraponto "por dentro" para quem já tem a base.

Idioma: EN (a via PT grátis é A8); Grátis?: não.

Por que vale: é o livro que transforma "sei Python" em "escrevo Python pythônico";
cobre com profundidade o que os blocos de coleções, funções, OO e tipos/memória
precisam mostrar de entranhas (tabela hash, referências e GC, protocolos, métodos
especiais).

Clusters: coleções (caps. 2–3); funções (7–9); OO (1, 5, 11–14); tipos e memória
(cap. 6); ferramentas de texto (cap. 4, Unicode/bytes).

VEREDITO: **leitura complementar**.

### A8. Python Fluente (2ª ed.), Luciano Ramalho — edição do autor (texto integral livre na web)

Fontes abertas: pythonfluente.com/2 (verificado 200; a página traz o texto integral) e
o blog do autor (verificado 200). Dados confirmados: é tradução direta de Fluent
Python, Second Edition (O'Reilly, 2022) — "não é uma obra derivada" da edição da
Novatec de 2015; tradução de Paulo Candido de Oliveira Filho, produzida por Ramalho,
revisada pela comunidade, com licença CC BY-NC-ND autorizada pela O'Reilly; os
arquivos-fonte estão no GitHub (pythonfluente/pythonfluente2e, verificado 200). A
edição impressa saiu em 3 volumes de 8 capítulos cada (~400 páginas por volume),
por financiamento coletivo anunciado em 22/09/2025 — o autor registra que duas
editoras nacionais recusaram o 2º volume justamente porque o texto está de graça na
web. A ficha da 1ª edição (Novatec, 2015) saiu do catálogo da editora (HTTP 410 na verificação).

Idioma: PT-BR; Grátis?: sim (texto integral, CC BY-NC-ND).

Por que vale: é o único clássico do cânone com texto integral GRÁTIS em português —
o aprofundamento de A7 sem custo, ideal para o leitor PT que terminar o bloco de OO e
quiser subir a régua.

Clusters e nível: os mesmos de A7.

VEREDITO: **leitura complementar** (grátis, a via PT de A7).

### A9. Effective Python: 125 Specific Ways to Write Better Python (3ª ed.), Brett Slatkin — Addison-Wesley

Fontes abertas: site do autor (verificado 200) e página da editora (Pearson,
verificado 200). Dados confirmados: Addison-Wesley Professional, publicação de 4 de
dezembro de 2024 (© 2025), ISBN-13 9780138172275; 125 itens ("maneiras") contra 90 da
2ª edição e 59 da 1ª; cobre a linguagem até Python 3.13; 35 itens novos e dois
capítulos novos (robustez e desempenho); cobre também a criação de módulos em C e a
integração com bibliotecas nativas.

Idioma: EN; Grátis?: não.

Por que vale: não é livro de rampa — é o checklist do que separa código que funciona
de código que profissionais revisariam bem. Cada item é curto e testável, formatado
para consulta durante a prática; encaixa depois dos fundamentos, como aprofundamento
de OO, erros e testes.

Clusters: OO; erros/debug; testes; ferramentas (itens de empacotamento e desempenho).
Nível: intermediário.

VEREDITO: **leitura complementar**.

### A10. Python Eficaz: 59 maneiras de programar melhor em Python, Brett Slatkin — Novatec (edição PT-BR)

Fonte aberta: página da editora (verificado 200 em 2026-09-26). Dados confirmados:
Novatec, 2016, 296 páginas, ISBN impresso 978-85-7522-510-3, ISBN ebook
978-85-7522-600-1, R$ 89,00, "Somente ebook"; 59 itens — a geração antiga do livro
(a edição atual em inglês tem 125). Não foi localizada edição PT das 2ª e 3ª edições (conferir).

Idioma: PT-BR; Grátis?: não.

Por que vale/não vale: o conteúdo é bom, mas defasado frente a A9 e sem edição nacional
atualizada. Um leitor de 2026 que quer os itens em PT teria de ler uma versão de 2016
que ignora f-strings, dicas de tipo e match.

VEREDITO: **não entra** (o cânone usa A9 para o papel; a via PT fica com A8 e A4).

### A11. Learning Python (6ª ed.), Mark Lutz — O'Reilly

Fontes abertas: página do autor (verificado 200) e ficha da 5ª edição em livraria
(verificado 200). Dados confirmados: a 6ª edição saiu em 25 de fevereiro de 2025
(~1.200 páginas impressas; 1.300 no formato eletrônico), atualizada para Python 3.12+,
com f-strings, expressões de atribuição, match, dicas de tipo e corrotinas assíncronas;
o próprio autor diz que a 5ª edição (O'Reilly, 2013, 1.643 páginas, ISBN
978-1-449-35573-9) "pode servir de introdução, mas está datada e desnecessariamente
complicada" por cobrir Pythons antigos. A página da O'Reilly está bloqueada à
verificação automatizada (403, ressalva).

Idioma: EN; Grátis?: não.

Por que não entra: é enciclopédia de linguagem, não rampa — 1.200 páginas de percurso
linear cobrem muito mais do que os blocos do C2 e não têm didática de pré-requisito.
Sem edição PT-BR nacional localizada (a O'Reilly lista edições digitais em português;
página inacessível à verificação 'conferir'). O papel de "livro de consulta profunda"
já é melhor servido, no espírito da rampa, por Fluent (grátis em PT) para o "por
dentro" e Python Distilled para o resumo operacional.

VEREDITO: **não entra** (se um dia o campo quiser uma referência enciclopédica de
linguagem, é este o candidato; hoje não).

### A12. Python Distilled, David M. Beazley — Addison-Wesley (Pearson)

Fontes abertas: página da editora (verificado 200) e ficha do vendedor oficial da
Pearson/InformIT (verificado 200). Dados confirmados: Addison-Wesley Professional,
publicação de 24 de agosto de 2021 (© 2022), 1ª edição, 352 páginas, ISBN-13
978-0-13-417340-5. Sumário verificado: 1 Fundamentos (variáveis, tipos, listas,
tuplas, conjuntos, dicionários, iteração, funções, exceções, classes, módulos,
pacotes, terceiros); 2 Operadores e expressões; 3 Estrutura e controle de fluxo (3.4
exceções, 3.5 gerenciadores de contexto, 3.6 asserções); 4 Objetos, tipos e protocolos
(identidade, contagem de referências e coleta de lixo, referências e cópias); 5
Funções (inclusive regras de escopo); 6 Geradores; 7 Classes e OO; 8 Módulos e
pacotes; 9 Entrada e saída; 10 Funções embutidas e biblioteca padrão.

Por que vale: é o "livro do segundo passo" — o autor de Python Essential Reference
destila o essencial moderno (3.6+) em 350 páginas, sem enciclopédia e sem projeto
guiado. No C2, é a fonte mais direta para três pontos que o recon pergunta: exceções
(3.4–3.6, bloco de depuração), referências/GC (4.2–4.4, bloco de tipos/memória) e
módulos/pacotes (8, bloco de ferramentas). Sem edição PT localizada ('conferir').

Idioma: EN; Grátis?: não.

Clusters: funções; OO; erros/debug; tipos e memória; ferramentas (módulos/pacotes).
Nível: intermediário (leitura rápida para quem já começou).

VEREDITO: **leitura complementar**.

### A13. Introdução à Programação com Python (4ª ed.), Nilo Ney Coutinho Menezes — Novatec (nativo PT-BR)

Fonte aberta: página da editora (verificado 200 em 2026-09-26). Dados confirmados:
Novatec, 2024, 552 páginas, ISBN impresso 978-85-7522-886-9, R$ 129,00; prefácios de
todas as edições no sumário; o autor é Python Software Foundation Fellow (2020, consta
na página). A descrição confirma o escopo: para iniciante/autodidata, cobre expressões,
variáveis, repetições, decisões, listas, dicionários, conjuntos, funções, arquivos,
classes, objetos, SQL, banco de dados (SQLite 3) e expressões regulares; o software do
livro tem download gratuito.

Idioma: PT-BR; Grátis?: não (obra paga; o material de apoio citado é que é gratuito).

Por que vale: é o livro PT-BR NATIVO do campo — escrito em português desde a primeira
linha, com pegada de "curso de programação" (lógica e algoritmos antes de sintaxe),
largamente usado em disciplinas introdutórias brasileiras. Para o leitor que quer
português do começo ao fim e muitos exercícios, é o par natural de A2.

Clusters: fundamentos; coleções; funções; OO (classes/objetos); ferramentas
(arquivos, SQL, regex).
Nível: iniciante.

VEREDITO: **leitura complementar** (a alternativa PT-BR nativa à espinha; cabe como
2º item do `books[]` de fundamentos se o campo quiser dois livros no bloco).

### A14. Python for Everybody / Python Para Todos, Charles R. Severance — aberto

Fontes abertas: página do livro no site do curso (verificado 200 em 2026-09-26). Dados
confirmados: o livro completo é grátis em PDF/EPUB/HTML; há tradução PT-BR
("Python Para Todos: Explorando Dados com Python 3") também gratuita; a página informa
que os capítulos 2–10 são fortemente adaptados de Think Python (Downey e Elkner) e que
o copyright é Creative Commons Attribution 4.0.

Idioma: EN e PT-BR; Grátis?: sim.

Por que vale: é reforço gratuito em EN e PT para os fundamentos, com virada para dados
(arquivos, web, bancos) — a ponte natural para os campos seguintes; entra como leitura,
nunca como espinha, porque a segunda metade já é território de dados (fora do C2).

Clusters: fundamentos (leituras); ferramentas (arquivos).
Nível: iniciante.

VEREDITO: **leitura complementar**.

### A15. Python Testing with pytest (2ª ed.), Brian Okken — Pragmatic Bookshelf

Fonte aberta: página da editora (verificado 200 em 2026-09-26). Dados confirmados: 2ª
edição, fevereiro de 2022, 272 páginas, ISBN 9781680508604; exemplos escritos com
Python 3.10 e pytest 7; percurso do primeiro teste a fixtures, parametrização, marcadores
e plugins. Uma suposta 3ª edição não existe — a URL correspondente na editora devolve
404 (teste negativo). Sem edição PT localizada ('conferir').

Idioma: EN; Grátis?: não.

Por que vale: é o livro da ferramenta que o C2 quer ensinar (pytest) e a referência
que o bloco de testes pode usar como aprofundamento depois do cap. 11 de A4 (que
ensina o pytest do zero em PT). Para a metade "design/SOLID" do bloco, o campo não
precisa de livro novo: é didática própria + itens de A9.

Clusters: testes.
Nível: intermediário.

VEREDITO: **leitura complementar**.

### A16. The Hitchhiker's Guide to Python, Kenneth Reitz e comunidade / Real Python — aberto

Fontes abertas: guia original (verificado 200 em 2026-09-26; "living guide", CC
BY-NC-SA 3.0, © Kenneth Reitz & Real Python) e tradução PT-BR no Read the Docs
(verificado 200).

O que cobre: o guia de "como um Pythonista monta a casa" — escolher interpretador,
instalar, ambientes virtuais, estrutura de projeto, empacotamento, testes e ferramentas;
nem tutorial de linguagem, nem referência: é o mapa de infraestrutura que o bloco de
pacotes/ambientes precisa. Idioma: EN e PT-BR; Grátis?: sim, nos dois idiomas.

Clusters: ferramentas (pacotes, ambientes, projeto).
Nível: iniciante/intermediário.

VEREDITO: **leitura complementar**.

## Parte B. Receita por cluster (o que vai para `books[]` e o que vira leitura)

Regra de triagem (mesma do C1): (1) o livro que carrega o bloco DO ZERO vira
`books[]`; (2) leituras trazem o contraponto, a versão grátis ou a versão PT-BR;
(3) nada entra sem acrescentar algo que o primeiro item não dá. A ordem dos clusters
abaixo segue a ordem provável da rampa; a fronteira vale mais que o nome do bloco
(o redesenho pode renomear ids).

### B1. Fundamentos da linguagem (bloco hoje `python-basico`)

- `books[]`: Think Python 3e, cap. 1–8 (grátis) — em PT, Pense em Python 3ª ed.
- `books[]` (2º item, opcional): Automate the Boring Stuff 3e cap. 1–8 / Automatize
  Tarefas Maçantes 3ª ed. — a prática desde a primeira página.
- leituras: Tutorial oficial do Python (docs.python.org/3/tutorial/, verificado 200);
  tradução livre PT de Think Python 2e (penseallen.github.io/PensePython2e, 200);
  Python para Todos (py4e.com/book.php, 200).
- por quê: A1 é o que define o tom da rampa (conceito antes de truque); A3/A4 e A5/A6
  entram como prática e projeto; A13 cobre a rota "curso PT-BR nativo".

### B2. Coleções (bloco hoje `estruturas-essenciais`)

- `books[]`: Think Python 3e cap. 9–13 (listas, dicionários, tuplas, análise de texto,
  arquivos) — segue a espinha.
- `books[]` (2º item): Fluent Python 2e cap. 2–3 ("Uma coleção de sequências",
  "Dicionários e conjuntos") — o "por dentro" (tabela hash, quando lista não é a
  resposta) que o bloco quer ensinar sem virar C3.
- leituras: docs de estruturas de dados do tutorial oficial; VisuAlgo (já em uso);
  cap. de coleções de Introdução à Programação 4ª ed. para o leitor PT.
- por quê: o C2 ensina escolher a estrutura certa por CONSEQUÊNCIA prática; Fluent
  dá o mecanismo (hash, views, imutabilidade) em caps. curtos e citáveis.

### B3. Funções (hoje dentro de `python-basico`; candidato a bloco próprio)

- `books[]`: Think Python 3e cap. 3–4 e 6 (definir, interfaces, valores de retorno).
- `books[]` (2º item): Python Distilled cap. 5 (argumentos variádicos, escopo, dicas de
  tipo) — a página onde o C2 explica escopo de verdade.
- leituras de contraste: Fluent cap. 7 e 9 (funções como objetos, decoradores e
  clausuras) — só como "para onde isto vai".
- por quê: é a fronteira que o recon pergunta ("separar funções de controle?"): se o
  bloco nascer, A1 cobre o do zero e Distilled fecha as regras.

### B4. OO (bloco hoje `orientacao-objetos`)

- `books[]`: Think Python 3e cap. 14–17 (funções→métodos→objetos→herança).
- `books[]` (2º item): Fluent Python 2e cap. 1, 5 e 11–13 (modelo de dados, classes de
  dados, objeto pythônico, protocolos) — o OO de verdade, depois dos pilares.
- leituras: docs oficiais (tutorial de classes); cap. 7 de Python Distilled.
- saem: GoF e afins (ver Parte C): padrões de projeto são vocabulário de arquitetura
  (C6/C11), não o primeiro contato com classe/objeto.

### B5. Erros e debug (bloco hoje `debug-erros`)

- `books[]`: Automate the Boring Stuff 3e cap. 5 (gerar exceções, asserções, logging,
  depurador) — porta de entrada gratuita e prática.
- `books[]` (2º item): Python Distilled cap. 3.4–3.6 (modelo de exceções, `with`,
  `assert`) — o "por dentro" curto.
- leituras: docs oficiais de erros e exceções (docs.python.org/3/tutorial/errors.html,
  200) e o manual do pdb (docs.python.org/3/library/pdb.html, 200).
- por quê: o bloco é o mais "bancada" do campo (ler traceback de baixo para cima);
  livro aqui é apoio, não espinha — e há material grátis bom.

### B6. Testes (bloco hoje `testes-design`)

- `books[]`: Python Testing with pytest 2e cap. 1–5 (o livro da ferramenta).
- `books[]` (2º item, PT): Curso Intensivo de Python 3ª ed. cap. 11 (pytest do zero em
  português).
- leituras: documentação do pytest (docs.pytest.org, 200); seção de testes com
  doctest/unittest do Think Python 3e (grátis).
- por quê: o C2 quer "provar comportamento" desde cedo; A15 é a referência, A4 é a
  porta PT; a parte de design/SOLID não precisa de livro — o verbete explica.

### B7. Ferramentas (blocos hoje `pacotes-ambientes` e `regex-ferramentas`)

Pacotes e ambientes:
- `books[]`: Python Distilled cap. 8 (módulos e pacotes) + Hitchhiker's Guide (grátis,
  EN e PT) como 2º item.
- leituras: tutorial de venv (docs.python.org/3/tutorial/venv.html, 200); guia de
  empacotamento (packaging.python.org, 200).
- sai: Serious Python (ver Parte C).

Regex e ferramentas de texto:
- `books[]`: Automate the Boring Stuff 3e cap. 9–12 (regex, arquivos, CLI).
- `books[]` (2º item): Think Python 3e cap. 8 (strings e expressões regulares).
- leituras/ferramentas: regular-expressions.info (200, já em uso) e regex101.com (200).
- sai: Mastering Regular Expressions do `books[]` (ver Parte C) — fica, quando muito,
  como nota de "para saber mais" fora da rampa.

### B8. Tipos e memória (bloco hoje `tipos-memoria`, extra do brief)

- `books[]`: Fluent Python 2e cap. 6 ("Referências, mutabilidade e memória") — em PT,
  grátis em pythonfluente.com/2.
- `books[]` (2º item): Python Distilled cap. 4.2–4.4 (identidade, contagem de
  referências e coleta de lixo, cópias).
- leituras: docs oficiais sobre o modelo de dados/coleta (a confirmar no pacote do
  bloco).
- por quê: mantém a memória EM PYTHON (como o recon quer), com gancho para C4/C5 sem
  trocar o assunto do campo.

## Parte C. Veredito sobre os `books[]` que estão no campo hoje

(8 blocos, conferidos em `data/curriculum.pt.json`/`.en.json` nesta data.)

| Bloco | Livro atual | Veredito da pesquisa |
|---|---|---|
| `python-basico` | Automate the Boring Stuff (Sweigart) | passa a LEITURA COMPLEMENTAR; o principal vira Think Python/Pense em Python (A1/A2) |
| `pacotes-ambientes` | Serious Python (Danjou) | NÃO ENTRA (guia de práticas de 2018; empacotamento na era pré-pyproject; edição PT "Python Levado a Sério" de 2020 consta como indisponível na editora — 200; o bloco se resolve com Distilled cap. 8 + Hitchhiker + docs oficiais) |
| `estruturas-essenciais` | Data Structures and Algorithms (Goodrich & Tamassia, Java) | NÃO ENTRA no C2 (é material de estruturas de dados/algoritmos, C3; aqui a matéria é Python: A1 caps. 9–13 + Fluent caps. 2–3) |
| `orientacao-objetos` | Design Patterns (GoF, 1994) | NÃO ENTRA (vocabulário de projeto, exemplos C++/Java; pertence a arquitetura/paradigmas — C6/C11; aqui: A1 caps. 14–17 + Fluent caps. 1/5/11–13) |
| `tipos-memoria` | Crafting Interpreters (cap. de GC) | NÃO ENTRA no C2 (o capítulo implementa um coletor em C — ponte para C4/C5; aqui: Fluent cap. 6 + Distilled 4.2–4.4) |
| `debug-erros` | The Pragmatic Programmer | sai do C2 (já é referência do C0; aqui: ATBS cap. 5 + Distilled 3.4–3.6 + docs) |
| `testes-design` | Clean Code | NÃO ENTRA (clássico de estilo com exemplos em Java; o bloco é pytest: A15 + A4 cap. 11 + A1) |
| `regex-ferramentas` | Mastering Regular Expressions (Friedl, 3ª ed. 2006, 534 pp., conferida no site do autor — 200) | NÃO ENTRA no `books[]` (clássico sobre MOTORES de regex, exemplos Perl; rampa precisa de regex prática: ATBS cap. 9 + A1 cap. 8 + ferramentas online) |

Nota de paridade: os vereditos valem para os dois idiomas do site; onde o livro não
tem edição EN/PT, a ficha registra (ex.: A6 é PT de A5; A8 é PT de A7).

## Parte D. Tabela-resumo

| Livro (edição) | Autor | Ano/edição | Idioma | Grátis? | Clusters | Nível | Veredito |
|---|---|---|---|---|---|---|---|
| Think Python (3ª ed.) | Allen B. Downey | 2024; O'Reilly; 325 pp. | EN (PT: A2) | sim (CC BY-NC-SA, online; impresso pago) | fundamentos, coleções, funções, OO, testes | iniciante | **livro principal do bloco `python-basico`** |
| Pense em Python (3ª ed.) | Allen B. Downey | 2024; Novatec; 328 pp. | PT-BR | não (grátis: 2ª ed. online) | idem | iniciante | **livro principal do bloco `python-basico` (PT-BR)** |
| Python Crash Course (3ª ed.) | Eric Matthes | 2022; No Starch; 552 pp. | EN (PT: A4) | não | fundamentos, testes (cap. 11), projetos | iniciante | leitura complementar |
| Curso Intensivo de Python (3ª ed.) | Eric Matthes | 2023; Novatec; 624 pp. | PT-BR | não | fundamentos, testes (cap. 11), projetos | iniciante | leitura complementar |
| Automate the Boring Stuff (3ª ed.) | Al Sweigart | 2025; No Starch; 672 pp. | EN (PT: A6) | sim (CC, online) | fundamentos, erros/debug (cap. 5), ferramentas (9–12) | iniciante | leitura complementar |
| Automatize Tarefas Maçantes (3ª ed.) | Al Sweigart | 2025; Novatec; 672 pp. | PT-BR | não | idem | iniciante | leitura complementar |
| Fluent Python (2ª ed.) | Luciano Ramalho | 2022; O'Reilly; 983 pp. | EN (PT: A8) | não | coleções, funções, OO, memória | intermediário+ | leitura complementar |
| Python Fluente (2ª ed.) | Luciano Ramalho | 2023 (web); impresso 2025 | PT-BR | sim (CC BY-NC-ND, texto integral) | idem | intermediário+ | leitura complementar |
| Effective Python (3ª ed.) | Brett Slatkin | 2024/2025; Addison-Wesley | EN | não | OO, erros, testes, ferramentas | intermediário | leitura complementar |
| Python Eficaz | Brett Slatkin | 2016; Novatec; 296 pp. | PT-BR | não | — (geração antiga) | intermediário | não entra |
| Learning Python (6ª ed.) | Mark Lutz | 2025; O'Reilly; ~1.200 pp. | EN | não | referência | intermediário | não entra |
| Python Distilled | David M. Beazley | 2021; Addison-Wesley; 352 pp. | EN | não | funções, OO, erros, ferramentas, memória | intermediário | leitura complementar |
| Introdução à Programação com Python (4ª ed.) | Nilo Ney C. Menezes | 2024; Novatec; 552 pp. | PT-BR | não | fundamentos, coleções, funções, OO, ferramentas | iniciante | leitura complementar |
| Python for Everybody / Python Para Todos | Charles R. Severance | obra viva (site) | EN + PT-BR | sim (CC BY) | fundamentos, ferramentas | iniciante | leitura complementar |
| Python Testing with pytest (2ª ed.) | Brian Okken | 2022; Pragmatic; 272 pp. | EN | não | testes | intermediário | leitura complementar |
| The Hitchhiker's Guide to Python | Reitz/Real Python | obra viva | EN + PT-BR | sim (CC BY-NC-SA) | ferramentas | iniciante | leitura complementar |
| Pense em Python (2ª ed., tradução livre) | Downey/trad. comunidade | — | PT-BR | sim (CC BY-NC) | fundamentos | iniciante | leitura complementar |

## Parte E. Edições em português (confirmadas no site da editora/livraria)

| Obra EN | Edição PT-BR | Ano | ISBN | Verificação |
|---|---|---|---|---|
| Think Python 3e (Downey) | Pense em Python — 3ª Edição (Novatec) | 2024 | 978-85-7522-927-9 | página da Novatec 200 (328 pp., R$ 109) |
| Think Python 2e (Downey) | Pense em Python — tradução livre online (CC BY-NC 3.0) | — | impresso correspondente 978-85-7522-508-0 | penseallen.github.io 200 |
| Python Crash Course 3e (Matthes) | Curso Intensivo de Python — 3ª Edição (Novatec) | 2023 | 978-85-7522-843-2 | página da Novatec 200 (624 pp., R$ 169) |
| Automate the Boring Stuff 3e (Sweigart) | Automatize Tarefas Maçantes com Python — 3ª Edição (Novatec) | 2025 | 978-85-7522-964-4 | página da Novatec 200 (672 pp., R$ 189) |
| Fluent Python 2e (Ramalho) | Python Fluente — 2ª Edição (edição do autor; texto livre na web; impresso em 3 volumes via financiamento coletivo) | 2023 (web) / 2025 (impresso) | — | pythonfluente.com/2 200; blog do autor 200; a ficha PT da 1ª ed. (Novatec 2015) saiu do catálogo (410) |
| Effective Python 3e (Slatkin) | só existe "Python Eficaz" (2016), da 1ª geração; eds. 2/3 sem tradução localizada | 2016 | 978-85-7522-510-3 | página da Novatec 200 ('conferir' para eds. novas) |
| Learning Python 6e (Lutz) | nenhuma edição nacional localizada; a O'Reilly lista títulos digitais em PT (páginas bloqueadas — 'conferir') | — | — | busca + ressalva O'Reilly 403 |
| Python Distilled (Beazley) | nenhuma edição PT localizada ('conferir') | — | — | busca 26/09 |
| Python Testing with pytest (Okken) | nenhuma edição PT localizada ('conferir') | — | — | busca 26/09 |
| Serious Python (Danjou) | Python Levado a Sério (Novatec), 2020, 256 pp. — consta "Indisponível" | 2020 | 978-65-86057-17-1 | página da Novatec 200 |
| Pense em Python 1ª ed. (impresso) | ficha saiu do catálogo (410) na verificação | — | 978-85-7522-508-0 (citado pela tradução livre) | penseallen 200 |
| Python for Everybody (Severance) | Python Para Todos: Explorando Dados com Python 3 (tradução livre) | — | — | py4e.com/book.php 200 |
| Hitchhiker's Guide (Reitz) | tradução PT-BR no Read the Docs | — | — | 200 |

## Parte F. Fontes verificadas (HTTP 200 em 2026-09-26)

| Fonte | URL | Estado |
|---|---|---|
| Think Python 3e — Green Tea Press (thinkpython.com redireciona para cá) | https://greenteapress.com/wp/think-python-3rd-edition/ | 200 |
| Think Python 3e — versão online integral | https://allendowney.github.io/ThinkPython/ | 200 |
| Think Python 3e — material do autor (README da v3) | https://raw.githubusercontent.com/AllenDowney/ThinkPython/v3/README.md | 200 |
| Pense em Python 3ª ed. (Novatec) | https://novatec.com.br/livros/pense-em-python-3ed/ | 200 |
| PensePython2e — tradução livre PT | https://penseallen.github.io/PensePython2e/ | 200 |
| Python Crash Course 3e (No Starch) | https://nostarch.com/python-crash-course-3rd-edition | 200 |
| Python Crash Course 4e — anúncio (Penguin Random House) | https://www.penguinrandomhouse.com/books/827823/python-crash-course-4th-edition-by-eric-matthes/ | 200 |
| Curso Intensivo de Python 3ª ed. (Novatec) | https://novatec.com.br/livros/curso-intensivo-python-3ed/ | 200 |
| Automate the Boring Stuff (site do livro, edição completa livre) | https://automatetheboringstuff.com/ | 200 |
| Automate the Boring Stuff — sumário da 3ª ed. | https://automatetheboringstuff.com/3e/ | 200 |
| Automate the Boring Stuff 3e (No Starch) | https://nostarch.com/automate-boring-stuff-python-3rd-edition | 200 |
| Automatize Tarefas Maçantes 3ª ed. (Novatec) | https://novatec.com.br/livros/automatize-tarefas-macantes-com-python-3ed/ | 200 |
| Fluent Python — site companion | https://www.fluentpython.com/ | 200 |
| Fluent Python 2e (Google Books) | https://books.google.com/books/about/Fluent_Python.html?id=H1SXzQEACAAJ | 200 |
| Python Fluente 2ª ed. — texto integral livre | https://pythonfluente.com/2/ | 200 |
| Python Fluente 2e — fontes (GitHub) | https://github.com/pythonfluente/pythonfluente2e | 200 |
| Blog do autor — anúncio da edição impressa (3 volumes) | https://ramalho.org/posts/pythonfluente2e-no-catarse/ | 200 |
| Effective Python 3e — site do autor | https://effectivepython.com/ | 200 |
| Effective Python 3e (Pearson) | https://www.pearson.com/en-us/subject-catalog/p/effective-python-125-specific-ways-to-write-better-python/P200000010820/9780138172275 | 200 |
| Python Eficaz (Novatec) | https://novatec.com.br/livros/python-eficaz/ | 200 |
| Learning Python 6e — página do autor | https://learning-python.com/about-lp6e.html | 200 |
| Learning Python 5e (Amazon) | https://www.amazon.com/Learning-Python-5th-Mark-Lutz/dp/1449355730 | 200 (UA de navegador) |
| Think Python 3e (Amazon) | https://www.amazon.com/Think-Python-Like-Computer-Scientist/dp/1098155432 | 200 (UA de navegador) |
| Python Distilled (Pearson) | https://www.pearson.com/en-us/subject-catalog/p/Beazley-Python-Distilled/P200000007642/9780137665655 | 200 |
| Python Distilled (InformIT) | https://www.informit.com/store/python-distilled-9780134173405 | 200 |
| Introdução à Programação com Python 4ª ed. (Novatec) | https://novatec.com.br/livros/introducao-python-4ed/ | 200 |
| Python for Everybody — página do livro | https://www.py4e.com/book.php | 200 |
| Python Testing with pytest 2e (Pragmatic) | https://pragprog.com/titles/bopytest2/python-testing-with-pytest-second-edition/ | 200 |
| Hitchhiker's Guide | https://docs.python-guide.org/ | 200 |
| Hitchhiker's Guide — tradução PT-BR | https://python-guide-pt-br.readthedocs.io/pt_BR/latest/ | 200 |
| Mastering Regular Expressions — site do autor | https://regex.info/book.html | 200 |
| Python Levado a Sério (Novatec) | https://novatec.com.br/livros/python-levado-serio/ | 200 |
| Novatec — catálogo de Linguagens | https://novatec.com.br/categoria/linguagens/ | 200 |
| Tutorial oficial do Python | https://docs.python.org/3/tutorial/ | 200 |
| Erros e exceções (tutorial oficial) | https://docs.python.org/3/tutorial/errors.html | 200 |
| pdb — depurador (docs) | https://docs.python.org/3/library/pdb.html | 200 |
| venv (tutorial oficial) | https://docs.python.org/3/tutorial/venv.html | 200 |
| Guia de empacotamento | https://packaging.python.org/en/latest/tutorials/packaging-projects/ | 200 |
| pytest — docs | https://docs.pytest.org/ | 200 |
| regular-expressions.info | https://www.regular-expressions.info/ | 200 |
| regex101 | https://regex101.com/ | 200 |
| Design Patterns (GoF) — verbete | https://en.wikipedia.org/wiki/Design_Patterns | 200 |

### Ressalvas (o que não passou na rede, e por quê)

- As páginas da O'Reilly (Think Python 3e, Fluent Python 2e, Effective Python 3e,
  Learning Python 5e/6e, Mastering Regular Expressions, edições digitais em PT)
  devolvem 403 à verificação automatizada a partir desta rede; os dados de edição
  foram confirmados nas fontes alternativas listadas (editora Pearson, site do autor,
  Google Books, livrarias com User-Agent de navegador).
- dabeaz.com (site do autor de Python Distilled) não responde desta rede (000);
  a ficha foi verificada na Pearson/InformIT (200).
- As fichas de edições antigas da Novatec que ainda aparecem em buscadores saíram do
  catálogo: `novatec.com.br/livros/pense-em-python/` e
  `novatec.com.br/livros/pythonfluente/` devolvem 410 na verificação.
- A página de uma suposta 3ª edição do livro do pytest devolve 404 — não existe
  edição nova (teste negativo registrado de propósito).
- Amazon serve as fichas de produto a este cliente com User-Agent de navegador (200);
  sem ele, a resposta é outra coisa. Tratar como "conferido em livraria", não como
  fonte primária.
- A correspondência "Pense em Python 3ª ed. = Think Python 3e" e "Curso Intensivo 3ª
  ed. = Python Crash Course 3e" se lê pelo autor, subtítulo, contagem de páginas e
  novidades descritas nas páginas da Novatec; nenhuma das duas páginas nomeia o
  original em inglês. Se o campo quiser afirmar a correspondência em prosa, conferir
  com o dono (ou usar a formulação "a edição brasileira da obra X").
- Não foi localizada edição PT-BR das eds. 2/3 de Effective Python, de Learning
  Python, de Python Distilled nem do livro do pytest — marcado 'conferir' na Parte E.
