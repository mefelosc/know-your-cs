# Reformulação do Campo 0 — rampa pré-código

> Decisão editorial e técnica de 24/09/2026. Este documento é o contrato de
> revisão do Campo 0; os dados gerados são implementações, não uma segunda
> fonte de verdade.

## Objetivo

O Campo 0 deixa de ser uma versão comprimida de um curso universitário. É uma rampa de acesso
que faz a pessoa conseguir:

1. situar um problema no mapa da computação;
2. distinguir dado, representação, regra, abstração, programa e processo;
3. ler e executar uma bancada mínima de editor, interpretador e terminal;
4. escrever pseudocódigo com entrada, decisão, repetição e condição de parada;
5. usar Git básico, documentação em inglês, pesquisa reproduzível e comunidade
   como ferramentas de estudo.

Python, depuração e testes são o primeiro código real e ficam no Campo 2.
O C0 não promete fluência em inglês, domínio de uma linguagem ou domínio de
Git avançado.

## Ordem canônica

```text
historia-da-computacao
como-estudar
o-que-e-computacao
numeros-e-operacoes
numeros-codigos
anatomia-do-computador
o-que-e-um-programa
instalacao-ambiente
terminal-git
proposicoes-e-conectivos
pensamento-computacional
historia-do-git
introducao-ao-git
ingles-tecnico
pesquisa-eficaz
comunidade-oss
```

A sequência é bottom-up: representação antes de abstrações de hardware,
hardware antes de processo, programa antes de sintaxe, bancada antes de
ferramentas, e evidência antes de técnica avançada. A ordem é sugestão forte;
o gate entre blocos é a conclusão do bloco anterior.

## Fontes e postura

As fontes de pesquisa e as decisões que orientam a escrita são:

- [Bottom Up CS](https://www.bottomupcs.com/) — a espinha bottom-up;
  o domínio correto é `.com`, não `.org`.
- [Teach Yourself CS](https://teachyourselfcs.com/) — uma rota de estudo
  autogerida, não uma lista de livros.
- [OSSU Computer Science](https://github.com/ossu/computer-science) — ordem
  aberta e comparação com trilhas de campos.
- [CS50](https://cs50.harvard.edu/x/) — conceitos e prática, usado como
  referência de linguagem visual, não como portão.
- [MIT Missing Semester](https://missing.csail.mit.edu/2026/) — terminal,
  Git, shell e automação como habilidades operacionais.
- [SICP](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/6515/sicp.pdf/index.html),
  [CLRS](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/),
  [The Pragmatic Programmer](https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/),
  [Code Complete](https://www.oreilly.com/library/view/code-complete-2nd/9780136083238/),
  [CS:APP](https://www.cs.cmu.edu/afs/cs/academic/class/15213-f15/www/lectures/lect08.pdf)
  e [Nand2Tetris](https://www.nand2tetris.org/) — referências seletivas
  para os campos posteriores, nunca portões do C0.
- [The Linux Command Line](https://linuxcommand.org/tlcl.php),
  [Pro Git](https://git-scm.com/book/pt-br/v2) e [Python Tutorial](https://docs.python.org/3/tutorial/)
  — material de bancada para a prática, não uma lista obrigatória de leitura.
  [pytest](https://docs.pytest.org/en/stable/getting-started.html) fica como
  ponte explícita para o Campo 2, depois do primeiro código real.

A regra editorial é: um clássico entra como ponte quando responde a uma
tarefa concreta; não entra para transformar o Campo 0 em um concurso de
memória. A lista completa de recursos continua em `data/videos.*.json`,
`data/articles.*.json` e `data/covers.json`, com URL verificada.

## Relocação dos blocos

| Bloco | Antes | Agora | Razão |
|---|---|---|---|
| `numeros-e-operacoes` | matemática do C0/C1 | C0 | piso de estimativa, unidade, ordem e verificação antes de bits |
| `pensamento-computacional` | Programação | C0 | diagnóstico de prontidão e pseudocódigo antes da sintaxe |
| `historia-do-git` / `introducao-ao-git` | Engenharia | C0 | Git básico é parte da bancada de estudo; Git avançado fica em C9 |
| `python-basico`, `debug-erros`, `testes-design` | C0 | C2 | primeiro código, investigação e prova de regressão |
| matemática formal (`fracoes`…`big-o`) | fundamentos/C0 | C1 | o mínimo aritmético fica no C0; formalização pode correr em paralelo |
| `transistor-moore` / `sinais` / clocks | C0 | C4 | hardware físico depois do mapa de representação |
| `von-neumann-modelo`, mainframes, Unix | C0 | C4b | arquitetura e organização |
| `internet-como-funciona`, Web | C0 | C6 | rede como campo, depois do mapa |
| `babbage-ada-motores` | C0 | C8 | linguagens e compiladores formalizam a história do programa |
| `limites-da-computacao` | C0 | C10 | teoria depois de lógica, autômatos e máquina de Turing |
| Git avançado | C0 | C9 | branch, rebase, colaboração e recuperação são especialização |

Nenhum ID foi apagado. A mudança é de casa, ordem e papel didático; o
progresso local baseado em `${blockId}#${index}` continua válido.

## `requires` versus `buildsOn`

- `requires` é uma **tarefa concreta** que fica bloqueada sem aquele bloco.
  A aresta precisa ser honesta: se o exercício pede terminal, o terminal é
  pai; se só apresenta uma ponte conceitual, use `buildsOn`.
- `buildsOn` explica em uma frase o que o bloco usa do anterior. É ponte
  editorial, não autorização para pular a sequência.
- O grafo é acíclico, tem no máximo três pais, nunca aponta para campo
  posterior e passa por `tools/lint_requires.py` e
  `src/lib/requires-policy.test.ts`.
- `src/lib/fields.ts` controla a cadeia de runtime; `data/curriculum.*.json`
  é a ordem gerada; `src/lib/dados/index.*.json` e `static/dados/t/` são
  derivados. A auditoria final compara as quatro camadas.

## Contrato editorial dos verbetes

Cada bloco do C0 tem a mesma sequência nos dois idiomas:

```text
lede → Etapa 1 História primeiro → Etapa 2 Por dentro →
Etapa 3 Na prática → Etapa 4 Onde se encaixa →
Etapa 5 Armadilhas clássicas → Etapa 6 Exemplo guiado →
timeline → keyTerms → figures → vídeo → callout
```

O texto é bilíngue por tradução, não por cópia. A segunda etapa contém
ligações de contexto para a Wikipédia do idioma. `keyTerms` só aparece depois
que o termo foi ensinado; `figures` é uma lista de atores e empresas sem
retratos; imagens inline são objetos/diagramas do Commons, com crédito e
Lightbox.

## Checklist de prontidão

Uma revisão do C0 só é verde quando:

- [x] `python3 tools/apply_curriculum.py` foi executado depois da última
      edição das fontes;
- [x] `python3 tools/split_curriculum.py` regenerou índice e payloads;
- [x] `python3 tools/lint_requires.py --ladder` passou;
- [x] `python3 tools/lint_didatica.py --field c0 --strict` passou;
- [x] `python3 tools/lint_articles_v3.py` passou para os 16 blocos;
- [x] PT/EN têm os mesmos IDs, ordem, tipos de bloco, qids e `correctIndex`;
- [x] cada bloco C0 tem capa, duas imagens inline, timeline, cinco termos,
      três figuras, embed, recursos com `desc` e callout;
- [x] cada URL nova foi conferida por HTTP 200 e cada YouTube por oEmbed;
- [x] `npm test`, `npm run check` e `npm run build` passam;
- [ ] preview mostra Campo 0, seus mapas/trilhas, glossário, imagens,
     Lightbox, vídeo e CTA de quiz; a verificação HTTP e de payloads passou,
     mas o navegador desktop não estava conectado para a inspeção visual;
- [x] a segunda rodada de revisão olha o texto como leitor iniciante, não
      apenas como JSON válido.

## Registro da segunda revisão

A segunda rodada deve procurar:

1. frases que ainda presupõem Python, Git ou terminal antes do bloco que os
   introduz;
2. traduções literais, fragmentos de outro idioma e estrangeirismos técnicos sem
   explicação;
3. quizzes que perguntam algo removido do verbete;
4. descrições de recursos EN ainda em PT;
5. divergência entre `curriculum`, índice, `FIELDS` e `TRILHAS`;
6. qualquer URL ou oEmbed que deixou de responder.

A revisão fecha somente depois de repetir os gates e registrar o resultado.

### Resultado de 24/09/2026

- A segunda leitura corrigiu os quatro gabaritos que apontavam para a opção
  errada, ordenou as alternativas sem alterar `correctIndex` e removeu
  perguntas que dependiam de detalhes retirados dos verbetes.
- Os exercícios de representação, hardware, programa, lógica e pesquisa foram
  mantidos em papel ou pseudocódigo antes da bancada; Python, terminal e Git
  aparecem como introdução posterior ou como ponte explicitamente rotulada.
- A auditoria de mídia encontrou 48 arquivos do Commons e 49 URLs de YouTube
  em PT, 48 em EN; todos os IDs responderam ao oEmbed. A allowlist continua
  sendo apenas o ENIAC compartilhado. As seis URLs que antes recebiam `429`
  responderam `200` na rechecagem espaciada.
- A revisão independente confirmou que não há outros `correctIndex`
  semanticamente errados; ela motivou a correção do mojibake de `nc-q5`, das
  datas de RCS/Open Source/staging, dos metadados EN e dos exemplos que ainda
  exigiam arquivos ou comandos fora de hora.
- `preview` serviu as rotas de `/`, `/campo/c0`, dos 16 blocos e dos 16 payloads
  com HTTP 200. A inspeção visual automática fica pendente porque o navegador
  desktop não estava conectado nesta sessão.
- O estado final continua sem push; o commit só será feito depois de repetir
  os gates após esta última edição documental.
