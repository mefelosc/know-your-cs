# C0: o que cada clássico ensina do zero

Nota de método (verificação em 2026-09-25): cada URL abaixo foi aberta e devolveu
HTTP 200 nesta data, exceto onde há ressalva explícita. Todo o conteúdo está
parafraseado, sem cópia e sem citação longa. Nomes de autores e dados editoriais
só aparecem quando constavam na fonte aberta. A página da MIT Press devolveu
403 à verificação automatizada a partir desta rede, então SICP e CLRS foram
verificados nas cópias e páginas MIT abertas indicadas nas fontes.

## 1. SICP, cap. 1 (Building Abstractions with Procedures)

Fonte aberta: PDF hospedado no MIT (verificado 200 em 2026-09-25).

O que ensina do zero: apresenta linguagem de programação como três mecanismos
(expressões primitivas, meios de combinação, meios de abstração), mostra como
avaliar expressões com um interpretador, como definir procedimentos compostos,
o modelo de substituição para aplicação de procedimentos e a ideia de
procedimento como caixa preta. Na sequência, distingue processo recursivo de
processo iterativo e introduz procedimentos de ordem superior.

O que pressupõe: familiaridade confortável com números e funções da matemática
escolar, disposição para ler notação com muitos parênteses e paciência para
acompanhar avaliações passo a passo. O texto avisa que vai tratar só de dados
numéricos simples no início para focar nas regras de construção de
procedimentos.

Como complementa os outros: é o único que trata programa como ideia
organizadora (abstração que controla complexidade). CS:APP mostra o que
acontece com o programa depois de escrito; SICP mostra como pensar antes e
durante a escrita. Com CLRS, a dobradinha é direta: SICP pergunta como
expressar o processo com elegância, CLRS pergunta quanto ele custa e se está
correto para toda entrada.

## 2. CLRS, cap. 1 e 2 (papel dos algoritmos, primeiros passos)

Fonte aberta: cópia digital do livro (verificado 200 em 2026-09-25; capa e
folha de rosto trazem os nomes Thomas H. Cormen, Charles E. Leiserson,
Ronald L. Rivest e Clifford Stein) mais a página do curso 6.006 no MIT OCW
(verificada 200 em 2026-09-25). Ressalva: a página oficial da editora não pôde
ser verificada automaticamente (403 nesta rede), então dados de edição e
editora ficam de fora.

O que ensina do zero: define algoritmo como procedimento computacional bem
definido que transforma entrada em saída, apresenta problema computacional
como relação entrada/saída (com ordenação como exemplo canônico), define
corretude (parar com a resposta certa para toda instância) e defende
algoritmos como tecnologia, no mesmo plano que hardware rápido ou redes.
O cap. 2 traz os primeiros algoritmos, de ordenação por inserção, escritos em
pseudocódigo propositalmente independente de linguagem.

O que pressupõe: leitura de matemática básica (sequências, permutações),
noção de prova informal e vontade de contar passos. Não pressupõe linguagem
de programação específica, pois o pseudocódigo é apresentado como notação
neutra e de tradução simples para qualquer linguagem.

Como complementa os outros: com SICP, divide o trabalho em dois eixos,
expressar (SICP) contra custar e provar (CLRS). Com CS:APP, contrasta o modelo
abstrato de custo (contar passos no papel) com o custo real (hierarquia de
memória, processador). Para o C0, o ponto aproveitável é só a atitude:
problema bem enunciado, instância, corretude e a pergunta "quanto custa",
sem análise assintótica formal.

## 3. Nand2Tetris, cap. 1 e projeto 1 (lógica booleana)

Fonte aberta: página oficial do projeto 1 (verificada 200 em 2026-09-25).

O que ensina do zero: parte de uma única porta primitiva (Nand) e constrói
sobre ela o kit básico (Not, And, Or, Xor, multiplexadores e
demultiplexadores, mais as versões de 16 bits e de múltiplas vias), tudo com
especificação por interface, teste em simulador de hardware e arquivos de
comparação que dizem exatamente a saída esperada. O aluno monta cada porta em
HDL e testa até o simulador concordar com o gabarito.

O que pressupõe: quase nada de eletrônica; só lógica elementar (tabelas
verdade) e capacidade de seguir especificações de interface. O capítulo
embute o básico de álgebra booleana e de simulação antes de pedir construção.

Como complementa os outros: é a base física que SICP e CLRS abstraem. Onde
CS:APP diz que informação é bits mais contexto, Nand2Tetris mostra as portas
que manipulam esses bits. Onde CLRS fala de procedimento abstrato, aqui o
procedimento vira fiação. Para o C0, alimenta representação (0 e 1 como
valores manipuláveis) e mapa de hardware (portas como tijolos de CPU e RAM).

## 4. CS:APP, cap. 1 (tour pelo sistema)

Fonte aberta: PDF de amostra do cap. 1 no site oficial (verificado 200 em
2026-09-25), mais a página inicial do site do livro (verificada 200).

O que ensina do zero: acompanha a vida de um programa olá simples, da criação
no editor até a impressão na tela, e nesse trajeto apresenta cada camada:
bits e bytes com ASCII, compilação, execução, memória, entrada e saída,
concorrência. A tese de abertura é que sistema é hardware mais software de
sistema trabalhando juntos, e que programador rende mais quando entende esse
substrato.

O que pressupõe: ter visto um programa pequeno em C ao menos uma vez e noção
vaga do que é compilar e executar. Não exige eletrônica nem sistema
operacional prévio; o capítulo é o mapa, os capítulos seguintes são o
território.

Como complementa os outros: é o mapa de hardware e de programa/processo que
falta em SICP e CLRS. SICP ensina a compor procedimentos sem dizer onde eles
moram; CS:APP mostra onde moram (memória, registradores, disco) e por que
isso muda desempenho e corretude. Com Nand2Tetris, forma a escada completa:
portas (Nand2Tetris), bytes com contexto (CS:APP), procedimentos (SICP).

## 5. Pragmatic Programmer (filosofia pragmática)

Fonte aberta: página oficial da edição de 20 anos no site da editora, com
sumário completo (verificada 200 em 2026-09-25; consta autoria de David Thomas
e Andrew Hunt e 320 páginas).

O que ensina do zero: a primeira seção organiza a atitude profissional em
tópicos curtos (assumir responsabilidade pelo próprio trabalho, combater a
degradação gradual do código, negociar o que é bom o bastante, cultivar o
portfólio de conhecimento, comunicar). As seções seguintes estendem isso para
ferramentas básicas, paranoia saudável e trabalho em equipe. Cada tópico curto
traz exercícios, então o começo já treina hábito, não só leitura.

O que pressupõe: alguma experiência escrevendo código ou o desejo explícito
de tê-la; os conselhos fazem mais sentido para quem já sentiu um projeto
apodrecer. Não pressupõe linguagem nem ferramenta específica.

Como complementa os outros: é o único focado em método de estudo e postura,
não em mecanismo. Code Complete diz como construir bem o código; Pragmatic
Programmer diz como conduzir a si mesmo e o projeto (cuidar do conhecimento,
comunicar, entregar por aproximações sucessivas). Para o C0, alimenta método
de estudo (portfólio de conhecimento, comunicação, responsabilidade) e antecipa
hábitos que Pro Git e terminal vão instrumentar.

## 6. Code Complete (construção)

Fonte aberta: página oficial do livro na loja da editora (verificada 200 em
2026-09-25; consta autoria de Steve McConnell e série de boas práticas) mais
o capítulo de amostra sobre design na construção (verificado 200).

O que ensina do zero: trata a construção (o ato detalhado de codificar,
testar e depurar) como atividade central e explícita, com práticas por escala
de projeto: desafios de design, heurísticas de construção, rotinas de alta
qualidade, programação defensiva, refatoração e depuração. O capítulo de
amostra deixa claro que até projeto pequeno ganha com design explícito.

O que pressupõe: saber escrever programas pequenos e ter esbarrado em bugs e
prazos; o livro organiza experiência que o leitor ainda vai acumular. Não é
livro de primeira linguagem.

Como complementa os outros: com Pragmatic Programmer, divide atitude e
técnica (postura contra prática de construção). Com SICP, contrasta o ideal
de elegância com a disciplina de obra (nomes, rotinas curtas, defesa contra
erro). Para o C0, contribui com pontos de higiene de construção dosados para
pseudocódigo: design explícito mesmo em tarefa pequena e checagem defensiva
do próprio raciocínio.

## 7. The Linux Command Line, parte 1 (aprender o shell)

Fonte aberta: página oficial do livro (verificada 200 em 2026-09-25; consta
autoria de William Shotts, volume de 596 páginas, licença aberta e edição
impressa por No Starch Press) mais a série online Learning the Shell
(verificada 200).

O que ensina do zero: a parte 1 forma o usuário novo de terminal, do porquê
sair do mouse à navegação, exploração do sistema e manipulação de arquivos e
diretórios, com a tese de que interfaces gráficas são ótimas para muitas
tarefas, mas tarefas repetitivas pedem linha de comando. A série online abre
com um caso real em que uma linha de shell substituiu um programa inteiro.

O que pressupõe: um sistema com terminal à disposição e noções de arquivos e
pastas. Nada de programação prévia.

Como complementa os outros: é a bancada onde todo o resto acontece. Pro Git
pressupõe terminal (seu cap. 1 tem seção só sobre linha de comando); este
livro entrega esse pré-requisito. Com CS:APP, liga o abstrato ao concreto:
o shell é o primeiro programa de sistema que o aluno opera de verdade. Para o
C0, alimenta a bancada (navegar, inspecionar, manipular) e o gosto por
automatizar repetição.

## 8. Pro Git, cap. 1 e 2 (começar, fundamentos)

Fonte aberta: livro online oficial (verificado 200 em 2026-09-25), incluindo
as páginas das seções sobre controle de versão e sobre como obter um
repositório.

O que ensina do zero: o cap. 1 conta a história local contra centralizado
contra distribuído, explica a diferença central do Git (fotos do estado em
vez de lista de diferenças por arquivo), apresenta os três estados de arquivo
e o fluxo básico, e guia instalação e configuração inicial. O cap. 2 põe a
mão na massa: obter repositório, registrar mudanças, ver histórico, desfazer,
remotos, etiquetas e atalhos.

O que pressupõe: saber usar linha de comando (o livro dedica seção a ela) e
ter arquivos cujas versões importem. Não pressupõe outro sistema de controle
de versão.

Como complementa os outros: com o livro de terminal, fecha a bancada
(shell opera arquivos, Git registra a história deles). Com Pragmatic
Programmer, instrumenta dois conselhos: controle de versão e texto puro como
base do trabalho. Com Code Complete, dá a rede de segurança que permite
refatorar sem medo. Para o C0, alimenta a bancada (iniciar repositório,
registrar, inspecionar, desfazer) e o método de estudo (histórico como
memória externa do aprendizado).

## 9. Python Tutorial (ponte futura ao C2)

Fonte aberta: tutorial oficial (verificado 200 em 2026-09-25), incluindo a
página de abertura.

O que ensina do zero: nada de programação do zero; o próprio texto avisa que
é voltado a quem programa em outra linguagem e quer conhecer Python. A
abertura motiva com automação de tarefas chatas (renomear arquivos em massa,
busca e troca em textos) e apresenta o interpretador como calculadora e
laboratório imediato.

O que pressupõe: noções gerais de programação. É ponte, não rampa.

Como complementa os outros: no C0, seu papel é só apontar o futuro, mostrar
que o pseudocódigo de hoje vira código executável amanhã. SICP dá as ideias
de composição, o tutorial mostra onde elas reaparecem numa linguagem real.
Por isso entra no C0 apenas como menção de ponte ao campo de primeira
linguagem, sem conteúdo executável.

## Pares que cobrem o mesmo ponto por ângulos diferentes

SICP e CLRS sobre procedimento: SICP avalia o processo (como compor e o que
ele gera), CLRS mede e prova (corretude para toda instância, custo em passos).
Um forma o vocabulário, o outro forma o ceticismo.

Nand2Tetris e CS:APP sobre bits: o primeiro constrói portas a partir de Nand
e testa cada uma; o segundo interpreta bytes como texto, programa e contexto
de execução. Construir contra interpretar.

CS:APP e CLRS sobre desempenho: CS:APP explica por que o mesmo programa roda
mais rápido ou mais devagar conforme memória e processador; CLRS explica por
que um algoritmo escala melhor que outro conforme a entrada cresce. Física da
máquina contra matemática do método.

Terminal e Pro Git sobre bancada: o livro de shell ensina a agir sobre
arquivos; Pro Git ensina a lembrar o que foi feito com eles. Ação contra
memória.

Pragmatic Programmer e Code Complete sobre qualidade: o primeiro prescreve
atitude (responsabilidade, combater entropia, comunicar); o segundo prescreve
técnica (design explícito, rotinas cuidadosas, defesa contra erro). Hábito
contra ofício.

## Tabela área do C0 × livros (ponto parafraseado de cada um)

| Área do C0 | Livros que alimentam | Ponto parafraseado de cada livro |
|---|---|---|
| Representação e números | Nand2Tetris; CS:APP | Nand2Tetris: valores 0 e 1 combinados por portas geram qualquer operação básica. CS:APP: bytes só ganham sentido com contexto, como ASCII para texto e programa. |
| Mapa de hardware | Nand2Tetris; CS:APP | Nand2Tetris: kit de portas testadas é o tijolo de CPU e RAM futuras. CS:APP: programa nasce no editor, vira bits, passa por compilação e execução até imprimir e terminar. |
| Programa e processo | SICP; CS:APP; CLRS | SICP: programa se monta com primitivas, combinação e abstração. CS:APP: programa em execução vive entre memória, processador e sistema. CLRS: programa bom resolve toda instância e para com a resposta certa. |
| Lógica e pensamento computacional | SICP; CLRS; Nand2Tetris | SICP: avaliar expressão passo a passo e esconder detalhe em caixa preta. CLRS: enunciar problema como relação entrada e saída e checar corretude. Nand2Tetris: tabela verdade como contrato testável da porta. |
| Bancada terminal e Git | TLCL; Pro Git | TLCL: tarefa repetitiva pede linha de comando em vez de mouse. Pro Git: registrar fotos do estado permite inspecionar história e desfazer sem medo. |
| Método de estudo | Pragmatic Programmer; Code Complete; Pro Git | Pragmatic: cuidar do portfólio de conhecimento e comunicar cedo. Code Complete: projetar de modo explícito mesmo em tarefa pequena. Pro Git: histórico de versões como memória externa do aprendizado. |
| Ponte ao C2 (sem código no C0) | Python Tutorial; SICP | Tutorial: automação de tarefas repetitivas como motivação para a primeira linguagem. SICP: ideias de composição que reaparecem em qualquer linguagem real. |

## Fontes verificadas (HTTP 200 em 2026-09-25)

| Fonte | URL | Estado |
|---|---|---|
| SICP texto integral (MIT) | https://web.mit.edu/6.001/6.037/sicp.pdf | 200 |
| Nand2Tetris site | https://www.nand2tetris.org/ | 200 |
| Nand2Tetris projeto 1 | https://www.nand2tetris.org/project01 | 200 |
| CS:APP site | https://csapp.cs.cmu.edu/ | 200 |
| CS:APP amostras de capítulos | https://csapp.cs.cmu.edu/2e/samples.html | 200 |
| CS:APP cap. 1 (PDF) | https://csapp.cs.cmu.edu/2e/ch1-preview.pdf | 200 |
| Pragmatic Programmer 20 anos (editora) | https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/ | 200 |
| Code Complete 2a ed. (editora) | https://www.microsoftpressstore.com/store/code-complete-9780735619678 | 200 |
| Code Complete amostra | https://www.microsoftpressstore.com/articles/article.aspx?p=2222451 | 200 |
| The Linux Command Line (página oficial) | https://linuxcommand.org/tlcl.php | 200 |
| Learning the Shell (série online) | https://linuxcommand.org/lc3_learning_the_shell.php | 200 |
| Pro Git livro online | https://git-scm.com/book/en/v2 | 200 |
| Pro Git sobre controle de versão | https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control | 200 |
| Pro Git obtendo um repositório | https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository | 200 |
| Python Tutorial | https://docs.python.org/3/tutorial/ | 200 |
| Python Tutorial abertura | https://docs.python.org/3/tutorial/appetite.html | 200 |
| MIT OCW 6.006 (apoio a CLRS) | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/ | 200 |
| CLRS cópia digital (não oficial) | https://schupen.net/lib/tu/CLRS.pdf | 200, com ressalva de não oficialidade |
| MIT Press SICP e CLRS | páginas do catálogo da editora | 403 à verificação automatizada nesta rede em 2026-09-25, conteúdo confirmado nas fontes acima |
