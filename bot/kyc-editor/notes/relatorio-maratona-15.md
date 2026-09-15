# Relatório — Maratona 15 (madrugada de 15/09): refatoração completa do Campo 0

**Janela:** 00:20 → 01:35 (concluído; relatório escrito às 01:15 e atualizado no fim)
**Objetivo do dono:** refatorar o Campo 0 inteiro — ordem, aulas novas onde está devendo,
separação em **categorias de pré-requisito por tópico** ("git é só com git, história apenas
com história, programação apenas com programação"), cada categoria com a progressão
*origem → introdução → uso → avançado*. Sem travessões de IA, com textos humanizados e
mais recomendações (links, termos, pessoas e mídias boas).

## Resultado em uma linha

O Campo 0 deixou de ter **3 trilhas mistas** e passou a ter **13 categorias de tópico único**,
com **31 blocos**: os 17 que já existiam (reordenados) + **14 aulas novas** criadas nesta
madrugada. Tudo verde: 287 blocos no repo, `npm test` 126, `svelte-check` 0, build ok,
`lint_requires` P1–P8 ok, `lint_articles_v3` falhas=0.

## As 13 categorias do Campo 0 (na ordem)

| # | Categoria | Blocos | Progressão |
|---|---|---|---|
| 1 | História da computação | 7 | da contagem no barro aos computadores em rede |
| 2 | Introdução à Ciência da Computação | 4 ★ | o que é computação → anatomia → programa → limites |
| 3 | Método de estudo | 1 | como estudar aqui |
| 4 | Oficina: ambiente | 1 | instalação da bancada |
| 5 | Terminal | 1 | linha de comando |
| 6 | Git | 4 ★ | história do git → introdução → dia a dia → avançado |
| 7 | Internet: o mapa | 1 | ponta a ponta |
| 8 | Números e códigos | 1 | como o mundo vira bit |
| 9 | Matemática do zero | 6 ★ | operações → frações → potências → álgebra → funções → notação |
| 10 | Lógica | 2 ★ | proposições e conectivos → discreta |
| 11 | Inglês técnico | 1 | ler a documentação no original |
| 12 | Pesquisa eficaz | 1 | achar a resposta certo |
| 13 | Comunidade e open source | 1 | contribuir e devolver |

★ = categoria que ganhou bloco novo (ou existe por causa dele).

## As 14 aulas novas

| Bloco | O que ensina | Mídia |
|---|---|---|
| `historia-do-git` | a briga da licença (2005), as três decisões de projeto, timeline e **pessoas** (Linus, Junio Hamano, Larry McVoy) | Curso em Vídeo (PT) + GitHub/Torvalds (EN), capa: fita do Altair BASIC |
| `introducao-ao-git` | o ciclo `status → add → commit → log`, modelo das três áreas, regras de ouro | Willian Justen e Curso em Vídeo + Khan/ByteByteGo |
| `git-no-dia-a-dia` | branch (ponteiro), merge, conflito e o ciclo remoto com pull request | Curso em Vídeo e Gustavo Caetano + ByteByteGo e GitHub |
| `numeros-e-operacoes` | aritmética do zero: operações, ordem, negativos, estimativa | UNIVESP (PT) + Khan (EN), capa: ábaco do MET (CC0) |
| `fracoes-porcentagem` | três escritas do mesmo número, regra de três | Gis com Giz / Sandro Curió + Khan, capa: livro de aritmética do séc. XVIII |
| `potencias-raizes` | potências, expoentes, raízes, notação científica | Sandro Curió / Gis + Khan / mathantics, capa: régua de cálculo |
| `algebra-basica` | a letra como incógnita, balança, tradução de problema | Sandro Curió / Ferretto + mathantics / OCT |
| `funcoes-e-graficos` | máquina de transformar, plano cartesiano, reta e famílias de curvas | Ferretto / Gis + Khan |
| `notacao-matematica` | índices, somatórios, conjuntos, quantificadores | Grundrisse / Murakami + Khan |
| `proposicoes-e-conectivos` | proposição, conectivos, tabela-verdade, ponte com circuitos (Shannon) | Robson Liers / Angela + Trefor Bazett |
| `o-que-e-computacao` | computar ≠ programar, algoritmos, as grandes áreas | UNIVESP (PT) + CrashCourse (EN), capa: ábaco CC0 |
| `anatomia-do-computador` | ciclo da CPU, hierarquia de memória, E/S, camadas | UNIVESP (PT) + CrashCourse (EN), capa: diagrama do computador da Apollo (NASA) |
| `o-que-e-um-programa` | algoritmo vs programa, compilação, estruturas de controle, depuração | UNIVESP (PT) + CrashCourse (EN), capa: baralho de cartões perfurados |
| `limites-da-computacao` | decidível, problema da parada, Gödel, intratável × impossível | Tem Ciência (PT) + Computerphile (EN), capa: máquina Enigma (CIA) |

Cada aula nova saiu com: verbete nos dois idiomas no modelo wiki (lede → etapas numeradas →
listas → linha do tempo → glossário → vídeo → mão na massa), **quiz de 10 questões** por
idioma com gabarito verificado, **capa em domínio público/CC0** com crédito, **2 leituras
por idioma** (HTTP 200 conferido, sem duplicar com nenhum outro bloco do curso),
**1 livro canônico por idioma** e **vídeos verificados por oEmbed** (título e canal reais).

## O que mais mudou

- **Imagem de referência em cada um dos 14 blocos novos**: páginas de tratados de
  aritmética e álgebra dos séculos XVIII e XIX (Internet Archive, domínio público),
  um console CC0, a pascalina, a máquina Enigma, a sala do IBM 7090 da NASA, um desvio
  de trilho (metáfora do merge) e o logotipo da BitKeeper no bloco de história do git.
  Cada uma tem legenda amarrada ao texto da etapa, crédito e link de origem.
- **`terminal-git` virou "Terminal: a linha de comando no dia a dia"**, só de terminal:
  o conteúdo de git saiu (era mistura, exatamente o que o dono apontou como exemplo),
  e o bloco ganhou shell/Bash, caminhos, criação e remoção de arquivos, pipe e
  redirecionamento, processos e rituais de segurança. O quiz foi reescrito (mesmos
  ids de questão, conteúdo novo) e as recomendações trocaram para material de terminal.
- **O playground interativo de merge** (`git-merge`, com conflito para resolver) saiu do
  bloco de terminal e passou para `git-no-dia-a-dia`, que é onde merge e conflito agora vivem.
- **Figuras de pessoas** foram adicionadas a três blocos novos: `limites-da-computacao`
  (Turing, Gödel, Hilbert), `proposicoes-e-conectivos` (Aristóteles, Boole, Frege) e
  `notacao-matematica` (Recorde, Wallis, Euler), cada uma com o link do verbete e o
  "o que roubar" da pessoa.
- **Índice de categorias na página do campo**: uma fileira de chips com nome e progresso
  de cada categoria, que rola direto para a trilha escolhida. Com 13 categorias, a página
  ficou alta; o índice devolve a orientação em um clique.
- **Gabarito do quiz do C0 reapertado**: nenhum bloco passa de 1,42 de razão entre a
  resposta certa e o melhor distrator (a régua do projeto trava em 1,45), e cada bloco
  tem as quatro letras distribuídas entre 20% e 40%.
- **`git-avancado` saiu do Campo 2 e entrou na categoria Git do Campo 0**, e passou a exigir
  `git-no-dia-a-dia`. O Campo 2 ficou com 9 blocos e as trilhas dele foram recalculadas.
- **Estrutura do C0 virou fonte única**: `bot/kyc-editor/tools/kyc_c0_sync.py` reescreve
  `fields.ts` (ordem plana), `trilhas.ts` (categorias da página) e a ordem do currículo
  a partir de um único spec, então ordem de site e ordem da lei (P4) nunca divergem.
- **Pipeline de aula nova** (`bot/kyc-editor/tools/kyc_add_block.py`): valida gabarito
  distribuído 14–40% por letra, distratores parelhos (nenhuma resposta 1,45× maior que o
  melhor distrator), vídeos por oEmbed, V3, testes, build e commit — só publica verde.
- **Passagem de humanização**: varredura de clichês de IA em todo o C0 ("vale notar",
  "é importante", "em suma", "não é apenas", "dessa forma", travessões em prosa): o PT
  ficou com zero travessões em prosa e os clichês encontrados foram triviais (5 ocorrências
  de conectores normais). No EN, **13 itens de lista usavam "Step N —"** enquanto o PT usava
  "Passo N:"; padronizei em dois-pontos, então o travessão de IA sumiu dos dois idiomas.
- **Taglines do Campo 0** reescritas nos dois idiomas para refletir a nova estrutura.

## Verificação (nada foi dito sem prova)

```
python3 tools/lint_articles_v3.py   → v3=287 dívida=0 falhas=0
python3 tools/lint_requires.py      → OK — 287 blocos e 17 campos seguem a lei (P1–P8)
npm test                            → 126 passed
npx svelte-check                    → 0 errors, 0 warnings
npm run build                       → ok
preview :4180                       → /campo/c0 HTTP 200, /bloco/limites-da-computacao 200
```

Screenshot da página do Campo 0 com as 13 categorias: `/tmp/c0-novo.png` (13 trilhas · 31 blocos).

## Commits da madrugada

Total: **29 commits verdes**, contando este relatório, entre `a934743` (a refatoração das categorias) e `402c077`
(última imagem). Os marcos: `a934743` categorias por tópico · `b2e6bac` trilhas do C2 ·
`0a5fc60` historia-do-git · `314f3ef` introducao-ao-git · `49c2966` git-no-dia-a-dia ·
`7206f2c` numeros-e-operacoes · `e09157a` fracoes-porcentagem · `213ec99` algebra-basica ·
`172bcf4` proposicoes-e-conectivos · `302c653` o-que-e-computacao · `89e7bdd`
anatomia-do-computador · `1c7f956` o-que-e-um-programa · `9b24484` limites-da-computacao ·
`7fea823` índice de categorias no campo · `a47931c` playground de merge ·
`d058faf` Terminal só de terminal · `402c077` imagens de referência.

## Pendências registradas (não decididas sozinho)

1. **Demais campos (C1 a C16)**: mesma régua de "um tópico por categoria" ainda precisa ser
   aplicada fora do C0. A medição e a fila estão em `docs/revisao-estrutura-14.md`.
2. **Fila de quiz herdada da maratona 13**: ~157 blocos com resposta correta ainda
   destacável (fila em `bot/kyc-editor/notes/tells-queue-13.json`).
3. **Capas CC BY (~113)** aguardando decisão do dono.
4. **Milestone do Campo 0** ("1945 · o mapa antes do território") continua sem resposta.
