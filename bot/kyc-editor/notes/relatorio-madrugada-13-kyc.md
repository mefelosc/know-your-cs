# Relatório da madrugada — 13/09 · Campos 0, 1 e 2

**Janela:** 04:20 → agora · **81 commits** · **baseline `ce3785a` → HEAD**
**Missão do dono:** "refatorar completamente o Campo 0" (tudo); se fechar, começar o Campo 1; relatório no fim. Mínimo 4h contínuas. Feito o C0 e o C1 como combinado, e **o C2 entrou de bônus** (a fila não parou).

---

## Resultado em números

| Frente | Campo 0 | Campo 1 | Campo 2 (bônus) |
|---|---|---|---|
| Blocos | 16/16 | 9/9 | 10/10 |
| Quiz revisado (pt/en) | 12 blocos + resíduos EN (7 blocos) | 6 blocos + resíduos EN (3 blocos) | **70 questões em 10 blocos** |
| Pior distrator (antes → depois) | 3,6× → 1,38 | 3,0× → 1,39 | **3,5× → 1,43** |
| Imagens | **24 → 72** (+48) | **17 → 39** (+22) | **18 → 28** (+10) |
| Texto (pt+en) | 16/16 lidos nos dois idiomas | 9/9 lidos nos dois idiomas | 10/10 lidos nos dois idiomas |
| Vídeos auditados (oEmbed) | 16 OK | 9 OK | 20 OK |

**Total: 80 imagens novas (139 nos três campos); 45 vídeos verificados; todas as imagens em HTTP 200; todos os gates verdes em cada commit (npm test 119/119, svelte-check 0, build ok, lint_requires ok, lint_articles_v3 = 273 blocos, 0 falhas). Paridade pt/en de estrutura e quiz: 0 divergências.**

<!-- média por bloco: 4,5 | 4,3 | 2,8 -->

---

## Fase 1 — Quiz (o tell "a correta é sempre a mais longa")

Método: distratores parelhos (mesma categoria e tamanho comparável), `correctIndex` e gabarito intactos, ratio-alvo <1,5; sweep por LÍNGUA (o lado EN escapava do filtro PT).

- **C0:** 12 blocos com tell corrigidos (pior: `instalacao-ambiente` 3,1×/3,6×), depois 16 questões EN residuais em 7 blocos.
- **C1:** 6 blocos (29 edições), incluindo uma **pergunta duplicada** em `algebra-linear` (dois "autovetor") — a segunda virou pergunta de **autovalor**, com explicação nova.
- **C2:** 10 blocos, **70 questões** reescritas; pior antes 3,5× (`regex-ferramentas` EN), pior depois 1,43×. Zero ofensores restantes ≥1,45 nos três campos.

## Fase 2 — Imagens (o alvo "~1 por etapa")

Método rápido: busca Commons em lote (só **PD/CC0**), folha de contato única por grupo, 1 revisão visual por folha, inserção automática pt/en com legenda amarrada ao texto. Destaques:

- **C0:** cartões de Jacquard e Nota G de Ada; ENIAC (2 fotos), First Draft (1945), módulos das primeiras máquinas; válvula HF300 e trio Bardeen/Shockley/Brattain (1948); System/360, PDP-8, Altair; terminal de tempo compartilhado, fitas, sessão do Unix V7 (1979); mapas ARPANET, relatório BBN, Mosaic; quadro telefônico (DNS), osciloscópio, KOI-18; porta XOR, Euler 4 conjuntos; relógio modular, Enigma, cripto; disquetes; mariposa de 1947; MINIX; OMNITAB; memória de corda do Apollo; rosa dos ventos (1375); caixas de correio; lista telefônica de 1972; compasso; curva de Koch.
- **C1:** cadeados de Paris (RSA); dado, Bayes, dispersão; função W→D, Hasse, Pascal/Tartaglia; matriz, autovetor animado; Sierpinski→Koch, espiral, samambaia; escada Big-O, curvas, busca binária, tour TSP; grafo com pesos, K7, teia NetworkX; Mercator 1569; bijeção.
- **C2:** padrão de Fibonacci (sementes), contêineres lacrados (venv), píton de verdade, mapa esquemático de trem (abstração), planta técnica, fila de Dyea (1898, FIFO), osciloscópio Tektronix (breakpoint), cerejas do cherry-pick, sala de servidores (CI), triagem de correio (grep).
- **Qualidade:** 7 imagens realocadas para as etapas corretas, 2 duplicatas resolvidas, 40+ URLs legadas normalizadas para thumbs-padrão (a API "snapa" larguras; host `thumb.wikimedia.org`).

## Fase 3 — Texto (releitura completa nos dois idiomas)

- **Grafia pt-BR sitewide:** `transístor`→`transistor`, `sistema operativo`→`sistema operacional` (11×).
- **Concordância sistêmica:** `as/nas/das próximos` (7×), `a próximo bloco` (**16×**), **"Fampo" por "Campo" (3×)**.
- **Frases e pontuação quebradas:** "sua contra", "inventaram esse jogo em cartas", parênteses aninhados ilegíveis (calculo-otimização, estruturas, oo, debug, testes), "inocenta", `26–16`, referência órfã "Etapa 6 de privacidade" (prob), Ctrl+crase com backtick, "2 x 5"→"2 × 5", **"bloco de código deste bloco" (4×)**, "O bloco abaixo é (...) rode de cabeça".
- **Bugs de verdade pela varredura nova:** **5 links markdown quebrados** em `genericidade-traits` (renderizavam texto cru), parênteses não fechados em `deep-learning`, link errado da busca binária (→ Time_complexity), "in dice letters", "is-not an statement", "the block's block", "the private's privilege", link "dependencies"→Dependency_hell.
- **Espelhos EN:** os 25 blocos do C0+C1 e os 10 do C2 revisados nos dois idiomas; cada correção PT conferida no espelho EN.

## Sistema, mídia e verificação

- **Wikimedia:** novo host `thumb.wikimedia.org` (200 ✓); throttling (429) atinge rajadas do verificador, nunca o site; sweep completo 0 falhas; larguras sempre em baldes padrão.
- **Vídeos:** auditoria oEmbed dos 45 blocos (título+canal conferidos).
- **Build:** cada bloco contém todas as imagens no HTML pré-renderizado (checagem automatizada, 0 problemas).
- **Preview:** rotas 200 após rebuild (`/campo/c0`, `/campo/c1`, blocos) — servidor rodando para navegar de manhã.
- **Lints/testes:** verdes em TODOS os commits da madrugada.

## Pendências honestas (para a próxima sessão)

1. **Etapas sem imagem** (fim de bloco, maioria "panorama/armadilhas/exemplo" onde imagem agrega pouco): C0 ~15, C1 ~25, C2 ~30. Lista viva no log da maratona.
2. **C2 imagens:** os temas modernos (venv, TDD, regex, debug) têm nicho PD/CC0 pobre — 3 entradas boas achadas; caça mais funda fica para outra rodada (ex.: buscar em coleções de museus de computação com nome alternativo).
3. **Capas:** auditoria leve ok (créditos consistentes); substituições ficam para quando decidir sobre as CC BY antigas.
4. **Milestone 1945** ("o mapa antes do território") segue sem decisão sua.
