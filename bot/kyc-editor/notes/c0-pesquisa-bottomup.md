# C0: pesquisa Bottom Up CS (estrutura real e correspondencia)

Data da leitura: 2026-09-25. Idioma da nota: PT-BR.
Status: leitura direta do sumario e das secoes do site, sem resumo de terceiros.

## Fonte e verificacao

Site lido: https://www.bottomupcs.com/
Livro: "Computer Science from the Bottom Up", de Ian Wienand.
Licenca declarada no site: Creative Commons Attribution ShareAlike.
Versoes citadas na pagina inicial: PDF em https://www.bottomupcs.com/csbu.pdf e EPUB em https://www.bottomupcs.com/csbu.epub .
Repositorio citado na pagina inicial: https://github.com/ianw/bottomupcs

Verificacao HTTP nesta sessao (todas com 200 em 2026-09-25, via curl com User-Agent de navegador):

- Pagina inicial: https://www.bottomupcs.com/ (200)
- Prefacio: https://www.bottomupcs.com/pf01.html (200)
- Capitulo 1: https://www.bottomupcs.com/ch01.html (200)
- Capitulo 2: https://www.bottomupcs.com/ch02.html (200)
- Capitulo 3: https://www.bottomupcs.com/ch03.html (200)
- Capitulo 4: https://www.bottomupcs.com/ch04.html (200)
- Capitulo 5: https://www.bottomupcs.com/ch05.html (200)
- Capitulo 6: https://www.bottomupcs.com/ch06.html (200)
- Capitulo 7: https://www.bottomupcs.com/ch07.html (200)
- Capitulo 8: https://www.bottomupcs.com/ch08.html (200)
- Capitulo 9: https://www.bottomupcs.com/ch09.html (200)
- Glossario: https://www.bottomupcs.com/gloss01.html (200)
- Subsecoes lidas com 200 na mesma data: ch01s02, ch01s03, ch02s02, ch03s02, ch03s03, ch03s04, ch04s02, ch04s03, ch04s04, ch05s02, ch05s03, ch05s04, ch05s05, ch05s06, ch05s07, ch05s08, ch06s02, ch06s03, ch06s04, ch06s05, ch06s06, ch06s07, ch06s08, ch06s09, ch06s10, ch07s02, ch07s03, ch07s04, ch07s05, ch07s06, ch08s02, ch08s03, ch08s04, ch08s05, ch08s06, ch08s07, ch08s08, ch09s02, ch09s03, ch09s04, ch09s05, todas sob https://www.bottomupcs.com/ (200).

Atencao de dominio: o correto e .com. O documento de reformulacao do Campo 0 ja registra isso e esta nota confirma na pratica: o conteudo completo responde no .com.

So URLs listadas acima foram abertas aqui. Nenhuma outra URL e afirmada nesta nota.

## Tese do livro em uma frase

O livro e uma aula de oficina para quem ja programa: abrir o capo do Linux em C, do Unix ate a ligacao dinamica, em ordem cumulativa de baixo para cima.

Publico pressuposto: estudante que ja usa terminal, ja le C e ja compilou algo com gcc em Linux x86. Nao e rampa pre codigo. Essa diferenca de publico explica quase todas as divergencias com o nosso C0.

## Ordem real do site (completa)

### Prefacio (pf01): Introduction

Secoes: Welcome, Philosophy, Why from the bottom up, Enabling Technologies.

O que ensina: a analogia da oficina (entender o motor simples antes do motor de Formula 1), a critica ao ensino so de cima para baixo (aplicacoes e projeto primeiro, hardware so superficial) e as tecnologias de base que o livro assume (Linux, gcc, x86).

Pressupoe: nada tecnico, e a porta de entrada.

### Capitulo 1: General Unix and Advanced C

Secoes:

1. Everything is a file (ch01)
2. Implementing abstraction, com C e bibliotecas (ch01s02)
3. File Descriptors, com shell (ch01s03)

O que ensina: o principio de que tudo e arquivo no Unix, como C implementa abstracao via API opaca e bibliotecas, e como descritores de arquivo e shell operam na pratica.

Pressupoe: familiaridade com Unix e C. E o unico capitulo que cobra codigo de verdade logo no inicio.

### Capitulo 2: Binary and Number Representation

Secoes:

1. Binary, the basis of computing, com teoria binaria, hexadecimal e implicacoes praticas (ch02)
2. Types and Number Representation, com padroes de C, tipos e representacao numerica (ch02s02)

O que ensina: sistema binario, posicionalidade, hexadecimal, tipos em C, sinal e magnitude, complemento de um, complemento de dois, ponto flutuante e armadilhas de representacao.

Pressupoe: Capitulo 1 (os exemplos usam C) e aritmetica basica.

### Capitulo 3: Computer Architecture

Secoes:

1. The CPU, com desvios, ciclos, ciclo buscar decodificar executar armazenar, CISC contra RISC (ch03)
2. Memory, com hierarquia e cache em profundidade (ch03s02)
3. Peripherals and buses, com barramentos, DMA e outros barramentos (ch03s03)
4. Small to big systems, com SMP, clusters, NUMA, ordenacao de memoria, travas e operacoes atomicas (ch03s04)

O que ensina: como CPU, memoria, perifericos e sistemas de pequeno a grande porte se organizam no hardware real.

Pressupoe: Capitulo 2 (representacao) e, nos trechos finais, nocao de concorrencia.

### Capitulo 4: The Operating System

Secoes:

1. The role of the operating system, com abstracao de hardware, multitarefa, interfaces padronizadas, seguranca e desempenho (ch04)
2. Operating System Organisation, com kernel e espaco de usuario (ch04s02)
3. System Calls, com visao geral e analise de uma chamada real (ch04s03)
4. Privileges, com hardware, outras formas de falar com o kernel e sistemas de arquivos (ch04s04)

O que ensina: o papel do SO como abstracao do hardware, a divisao kernel contra espaco de usuario, o mecanismo de chamadas de sistema e os niveis de privilegio.

Pressupoe: Capitulos 2 e 3 (representacao e arquitetura). A secao de chamadas pressupoe C.

### Capitulo 5: The Process

Secoes:

1. What is a process (ch05)
2. Elements of a process, com PID, memoria, descritores, registradores e estado no kernel (ch05s02)
3. Process Hierarchy (ch05s03)
4. Fork and Exec, com fork, exec, como o Linux trata os dois e o processo init (ch05s04)
5. Context Switching (ch05s05)
6. Scheduling, com preemptivo contra cooperativo, tempo real, valor nice e o escalonador do Linux (ch05s06)
7. The Shell (ch05s07)
8. Signals, com exemplo (ch05s08)

O que ensina: o que o kernel guarda por processo, como processos nascem e se organizam, como ha troca de contexto e escalonamento, e como shell e sinais operam.

Pressupoe: Capitulo 4 (SO, chamadas, privilegios) e Capitulo 3 (registradores, memoria).

### Capitulo 6: Virtual Memory

Secoes:

1. What Virtual Memory is not, desfazendo o mito de que e so RAM extra no disco (ch06)
2. What virtual memory is, com computacao de 64 bits e uso do espaco de enderecos (ch06s02)
3. Pages (ch06s03)
4. Physical Memory (ch06s04)
5. Pages plus Frames igual a Page Tables (ch06s05)
6. Virtual Addresses, com pagina, deslocamento e traducao (ch06s06)
7. Consequences, com espacos separados, protecao, swap, compartilhamento e cache de disco (ch06s07)
8. Hardware Support, com modo fisico contra virtual, TLB e gerenciamento (ch06s08)
9. Linux Specifics, com layout e tabela de tres niveis (ch06s09)
10. Hardware support for virtual memory, com x86-64 e Itanium (ch06s10)

O que ensina: paginas, molduras, tabelas, traducao de enderecos, isolamento, protecao e o suporte de hardware e do Linux.

Pressupoe: Capitulos 3, 4 e 5 (memoria fisica, SO, processo). E o capitulo mais dependente da cadeia ate aqui.

### Capitulo 7: The Toolchain

Secoes:

1. Compiled versus Interpreted Programs (ch07)
2. Building an executable (ch07s02)
3. Compiling, com processo, sintaxe e parsing, geracao de assembly e otimizacao (ch07s03)
4. Assembler (ch07s04)
5. Linker, com simbolos e processo de ligacao (ch07s05)
6. A practical example, com compilacao, assembly, ligacao e o executavel final (ch07s06)

O que ensina: a diferenca entre compilado e interpretado e cada etapa que transforma fonte em executavel, com exemplo pratico completo.

Pressupoe: Capitulos 2 a 6 (representacao, arquitetura, SO, processo, memoria virtual). O exemplo pratico pressupoe gcc e binutils.

### Capitulo 8: Behind the process

Secoes:

1. Review of executable files (ch08)
2. Representing executable files, com tres secoes padrao, formato binario e historico (ch08s02)
3. ELF, com cabecalho, simbolos e relocacoes, secoes e segmentos (ch08s03)
4. ELF Executables (ch08s04)
5. Libraries, com estaticas e compartilhadas (ch08s05)
6. Extending ELF concepts, com depuracao, secoes proprias e scripts de ligacao (ch08s06)
7. ABIs, com ordem de bytes e convencoes de chamada (ch08s07)
8. Starting a process, com comunicacao do kernel e inicializacao (ch08s08)

O que ensina: o formato ELF por dentro, bibliotecas estaticas contra compartilhadas, ABI e como o kernel carrega e inicia um processo.

Pressupoe: Capitulo 7 inteiro (sem toolchain, ELF nao faz sentido) e Capitulo 6 (enderecos e mapeamento).

### Capitulo 9: Dynamic Linking

Secoes:

1. Code Sharing (ch09)
2. The Dynamic Linker, com relocacoes e independencia de posicao (ch09s02)
3. Global Offset Tables (ch09s03)
4. Libraries, com tabela de lookup de procedimentos (ch09s04)
5. Working with libraries and the linker, com versoes e busca de simbolos (ch09s05)

O que ensina: por que compartilhar codigo via paginas, como o ligador dinamico resolve relocacoes, o papel de GOT e PLT e a pratica com versoes e simbolos.

Pressupoe: Capitulos 7 e 8 (ligacao estatica e ELF) e Capitulo 6 (compartilhamento de paginas). E o topo da pilha do livro.

### Glossario (gloss01)

Secao unica de termos. Nao ensina conteudo novo, serve de consulta para os capitulos.

## Cadeia de dependencias (resumo operacional)

Ordem cumulativa, cada nivel usa o anterior:

Prefacio (motivacao, sem dependencia tecnica)
leva a Capitulo 1 (Unix e C, base de codigo)
leva a Capitulo 2 (binario e tipos, usa C do Capitulo 1)
leva a Capitulo 3 (arquitetura, usa representacao do Capitulo 2)
leva a Capitulo 4 (SO, usa arquitetura do Capitulo 3)
leva a Capitulo 5 (processo, usa SO do Capitulo 4)
leva a Capitulo 6 (memoria virtual, usa processo, SO e memoria fisica)
leva a Capitulo 7 (toolchain, usa todo o bloco de execucao)
leva a Capitulo 8 (ELF e ABI, usa toolchain e memoria virtual)
leva a Capitulo 9 (ligacao dinamica, usa ELF e paginas compartilhadas)

Nao ha ramificacao real: o livro e uma corrente unica. Pular o Capitulo 2 quebra os Capitulos 6 a 9. Pular o Capitulo 7 quebra os Capitulos 8 e 9.

## Correspondencia capitulo para bloco do nosso C0

Ordem canonica do nosso C0 (16 blocos, conforme docs/campo-0-reformulacao.md):

1. historia-da-computacao
2. como-estudar
3. o-que-e-computacao
4. numeros-e-operacoes
5. numeros-codigos
6. anatomia-do-computador
7. o-que-e-um-programa
8. instalacao-ambiente
9. terminal-git
10. proposicoes-e-conectivos
11. pensamento-computacional
12. historia-do-git
13. introducao-ao-git
14. ingles-tecnico
15. pesquisa-eficaz
16. comunidade-oss

Tabela de correspondencia (Bottom Up CS para C0):

- Prefacio (motivacao da oficina, critica ao ensino so aplicado): ponte para como-estudar e o-que-e-computacao. Uso sugerido: reforcar o porquê da ordem de baixo para cima, sem importar exercicio algum.
- Capitulo 1 (tudo e arquivo, abstracao em C, descritores, shell): ponte parcial para instalacao-ambiente e terminal-git. Atencao: o conteudo em C fica fora do C0 por decisao (primeiro codigo real no Campo 2). Importar so a ideia de arquivo como interface e o shell como ferramenta de estudo.
- Capitulo 2 (binario, hex, tipos, complemento de dois, flutuante): correspondencia direta com numeros-codigos, com numeros-e-operacoes como piso previo. Corte consciente: tipos de C e flutuante detalhado ficam para depois do C0.
- Capitulo 3 (CPU, memoria e cache, barramentos, SMP e NUMA): correspondencia direta com anatomia-do-computador. Corte consciente: SMP, NUMA, atomicas e DMA detalhado ficam para os campos de hardware e sistemas.
- Capitulo 4 (papel do SO, kernel contra usuario, chamadas, privilegios): ponte para o-que-e-computacao e anatomia-do-computador. O miolo operacional (chamadas, privilegios, sistemas de arquivos) pertence aos campos de sistemas, nao ao C0.
- Capitulo 5 (processo, fork e exec, escalonamento, shell, sinais): ponte conceitual para o-que-e-um-programa (distinguir programa parado contra processo em execucao). O mecanismo completo (fork, escalonamento, sinais) fica fora do C0.
- Capitulo 6 (memoria virtual): sem bloco proprio no C0. Referencia futura para o campo de sistemas. No C0, no maximo uma frase de ponte em anatomia-do-computador (existe isolamento entre processos) sem ensinar paginas.
- Capitulo 7 (compilado contra interpretado, compilador, assembler, ligador, exemplo): ponte para o-que-e-um-programa (a ideia de transformar texto em executavel). O pipeline completo pertence ao campo de linguagens e compiladores.
- Capitulo 8 (ELF, bibliotecas, ABI, inicio de processo): sem correspondencia no C0. Referencia futura para toolchain e sistemas.
- Capitulo 9 (ligacao dinamica, GOT, PLT, versoes): sem correspondencia no C0. Referencia futura avancada.
- Blocos do C0 sem contraparte no livro: historia-da-computacao, como-estudar, numeros-e-operacoes, proposicoes-e-conectivos, pensamento-computacional, historia-do-git, introducao-ao-git, ingles-tecnico, pesquisa-eficaz, comunidade-oss. Isso e esperado: o livro nao cobre rampa pre codigo, logica, bancada de estudo nem comunidade.

## Onde a ordem diverge e quem tem razao

1. Ponto de partida: Unix e C contra rampa pre codigo.
Divergencia: ele comeca programando; nos comecamos com historia, metodo de estudo, o que e computacao e numeros.
Veredito: o nosso C0 tem razao para o nosso publico. O livro mira quem ja programa; o C0 mira quem ainda nao escreveu codigo real. Trazer C para a abertura repetiria o erro que o proprio prefacio critica (jogar o aluno no motor complexo cedo demais), so que um nivel abaixo.

2. Historia como mapa contra historia ausente.
Divergencia: nosso primeiro bloco e historia-da-computacao como mapa de marcos; o livro quase nao tem historia.
Veredito: o nosso C0 tem razao na funcao (situar o iniciante no mapa), desde que a historia siga leve e panoramica conforme a decisao do dono. Historia densa continuaria fora de lugar aqui.

3. Numeros e representacao cedo.
Convergencia: os dois poem representacao antes de hardware e de SO. Ele poe binario no Capitulo 2; nos pomos numeros-e-operacoes e numeros-codigos antes de anatomia.
Veredito: empate correto, manter. A espinha fiel adaptada se confirma neste ponto.

4. Hardware antes de SO antes de processo antes de programa.
Convergencia direcional: a sequencia representacao, arquitetura, SO, processo, programa e a mesma nos dois desenhos.
Veredito: o livro tem razao na fisica da dependencia e o nosso C0 a respeita (anatomia antes de programa). Manter.

5. Profundidade de tipos, memoria virtual, ELF e ligacao dinamica.
Divergencia aparente: ele detalha; nos cortamos ou adiamos.
Veredito: o nosso C0 tem razao no corte. Complemento de dois detalhado, paginas e TLB, ELF, GOT e PLT exigem codigo e SO como base. Ensinar isso na rampa violaria a regra de zero codigo real e a regra de tarefa concreta do requires. O lugar deles e nos campos proprios, nao no C0.

6. Bancada de estudo (terminal, Git basico, ambiente).
Divergencia: ele pressupoe a bancada; nos ensinamos o minimo dela (instalacao-ambiente, terminal-git, historia-do-git, introducao-ao-git).
Veredito: o nosso C0 tem razao para iniciantes sem bancada. Quando o aluno chegar ao nivel do livro, a bancada ja existe e o Capitulo 1 dele vira leitura fluente.

7. Logica, pseudocodigo, estudo, ingles, pesquisa, comunidade.
Divergencia: metade do nosso C0 nao existe no livro.
Veredito: nao e disputa, e diferenca de escopo. O livro forma o mecanico que ja dirige; o C0 forma o motorista que ainda vai entrar na oficina. Manter esses blocos, sem tentar ancora los no livro a forca.

## Implicacoes praticas para o C0

- Manter a espinha representacao, hardware, SO como contexto, processo contra programa, toolchain como ideia: ela coincide com a cadeia real do livro.
- Usar o livro como leitura de confirmacao da ordem, nao como fonte de exercicios do C0: os exercicios dele exigem C e Linux.
- Pontes honestas por bloco (buildsOn, nao requires): numeros-codigos bebe do Capitulo 2; anatomia-do-computador bebe do Capitulo 3; o-que-e-um-programa bebe dos Capitulos 5 e 7 em nivel de ideia; instalacao-ambiente e terminal-git bebem do Capitulo 1 em nivel de uso, sem C.
- Nada de ELF, memoria virtual detalhada, GOT ou PLT no C0, nem como curiosidade avaliavel: viram divida explicita dos campos de sistemas e linguagens.
- Regra de verificacao continua valendo: qualquer link futuro para o livro usa as URLs acima, ja abertas com 200 em 2026-09-25.
