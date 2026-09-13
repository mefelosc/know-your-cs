# Relatório da madrugada — 13/09 · Campos 0, 1, 2, 3 e 4(parcial)

**Janela:** 04:20 → 07:13 · **127 commits** · **baseline `ce3785a` → `6c383a2`**
**Missão do dono:** "refatorar completamente o Campo 0" (tudo); se fechar, começar o Campo 1; mínimo 4h contínuas; relatório no fim. C0 e C1 entregues como combinado; **a fila seguiu: C2 completo, C3 completo e C4 em andamento** (quiz).

---

## Resultado em números

| Frente | Campo 0 | Campo 1 | Campo 2 | Campo 3 | Campo 4 |
|---|---|---|---|---|---|
| Blocos | 16/16 | 9/9 | 10/10 | 7/7 | 12/12 |
| Quiz (pt/en) | 12 blocos + 16 resid. EN | 6 blocos + 3 resid. EN | 70 questões/10 blocos | 34 questões/6 blocos | **49 questões/12 blocos** |
| Pior distrator (antes → depois) | 3,6× → 1,38 | 3,0× → 1,39 | 3,5× → 1,43 | 2,4× → 1,30 | 2,7× → 1,20 |
| Imagens | **24 → 72** (+48) | **17 → 39** (+22) | **18 → 29** (+11) | 8 → 10 (+2) | 20 → 22 (+2) |
| Texto (pt+en) | 16/16 | 9/9 | 10/10 | 7/7 | **12/12** |

**Total: ~85 imagens novas nos Campos 0-4 (172 no site: 24→72, 17→39, 18→29, 8→10, 20→22); 45 vídeos auditados via oEmbed; todas as imagens verificadas em HTTP 200; todos os gates verdes em cada commit (npm test 119/119, svelte-check 0, build ok, lint_requires ok, lint_articles_v3 = 273, 0 falhas); paridade pt/en de estrutura e quiz: 0 divergências.**

---

## Fase 1 — Quiz (o tell "a correta é sempre a mais longa")

Método: distratores parelhos (mesma categoria e tamanho), `correctIndex` intacto, ratio-alvo <1,5; sweep por LÍNGUA.

- **C0:** 12 blocos corrigidos + 16 questões EN residuais.
- **C1:** 6 blocos (29 edições); duplicata de "autovetor" em `algebra-linear` virou pergunta de **autovalor**.
- **C2:** 10 blocos, 70 questões; pior 3,5× → 1,43.
- **C3:** 6 blocos, 34 questões; pior 2,4× → 1,30 (0 restantes ≥1,45).
- **C4:** **49 questões nos 12 blocos** (`algoritmos-strings` 2,63→1,43; `hash-dinamica` 2,74→1,30; `union-find` 3,0→1,15; `grafos-avancados`, `treewidth-fpt`, `coloracao-grafos`, `ordenacao-grafos`, `recursao`, `arvores-heaps`, `dp-greedy`, `two-pointers`, `arvores-avancadas`); **0 restantes ≥1,45** — a fila dos 208 tells fechou até o Campo 4.

## Fase 2 — Imagens (o alvo "~1 por etapa")

Método: busca Commons em lote (só **PD/CC0**), folha de contato, 1 revisão visual, inserção pt/en com legenda amarrada ao texto.

- **C0:** cartões de Jacquard, Nota G de Ada, ENIAC, First Draft (1945), Bardeen/Shockley/Brattain, System/360, PDP-8, Altair, Unix V7 (1979), mapas ARPANET, Mosaic, quadro telefônico, KOI-18, XOR, relógio modular, Enigma, mariposa de 1947, MINIX, memória de corda do Apollo, rosa dos ventos (1375), lista telefônica 1972, curva de Koch.
- **C1:** cadeados (RSA), dado, Bayes, Hasse, Pascal/Tartaglia, autovetor animado, samambaia de Barnsley, tour TSP, K7, Mercator 1569, bijeção.
- **C2:** Fibonacci nas sementes, contêineres (venv), píton, mapa esquemático de trem (abstração), fila de Dyea (1898), Tektronix (breakpoint), cerejas (cherry-pick), servidores (CI), triagem de correio (grep), Polaroid.
- **C3:** Macintosh 128K (CC0).
- **Qualidade:** 7 realocadas, 2 duplicatas resolvidas, 41 URLs normalizadas para thumbs-padrão.

## Fase 3 — Texto (releitura completa nos dois idiomas)

- **Grafia pt-BR sitewide:** `transístor`→`transistor`; `sistema operativo`→`sistema operacional` (11×).
- **Concordância:** `as/nas/das próximos` (7×), `a próximo bloco` (16×), **"Fampo" (3×)**.
- **Frases/pontuação:** "sua contra", "inventaram esse jogo em cartas", parênteses aninhados ilegíveis (calculo, estruturas, oo, debug, testes, docker, frontend), "inocenta", `26–16`, referência órfã "Etapa 6 de privacidade", Ctrl+crase, "2 x 5", **"bloco de código deste bloco" (4×)**, frase solta no react ("…) é a lista…"), "each with its address".
- **Bugs reais das varreduras novas:** 5 links markdown quebrados (`genericidade-traits`), parênteses não fechados (`deep-learning`), link errado da busca binária, "in dice letters", "is-not an statement", "the block's block", "the private's privilege", "dependencies"→Dependency_hell.
- **Espelhos EN:** todos os blocos tocados conferidos nos dois idiomas.
- **C4:** 12/12 lidos; parênteses quebrados em `ordenacao-grafos`, `arvores-heaps`, `recursao`, `hash-dinamica`, `dp-greedy`; "reaproveito"→"reaproveitamento".

## Fase 4 — Fila global de tells (depois dos campos)

Com a fila dos campos em dia, o resto da madrugada atacou os **piores restantes da fila global** (worst-first), **26 lotes / ~65 blocos**:
`projeto-final` (5,80→1,10), `tls-certificados` (4,44→1,19), `redes-http` (3,94→1,31), `so-processos` (3,54→1,20), `concorrencia` (3,50→1,20, **com um bug real: a resposta certa do PT apontava para "Só em Python" — opções desalinhadas; trocadas**), `deep-learning` (3,39→1,10), `distribuidos`, `llms-pratica`, `linux-admin`, `shell-scripting` (duplicata q0/q8 detectada — anotada), `roteamento-bgp`, `virtualizacao-containers`, `indices-otimizacao`, `automatos`, `maquinas-estado` (q9 era uma **questão corrompida** — "toda FSM tem memória infinita por definição" — substituída por pergunta correta), `mmap-arquivos`, `ferramentas-dsl`, `sql-basico`, `latches-flipflops`, `ml-classico`, `memoria-cache`, `ipc-sinais`, `forense-incidentes`, `privacidade-lgpd` e **`seguranca-llm` — 4 questões do quiz EN nunca traduzidas (estavam em português!)**.
**Restam 159 blocos ≥1,45 na fila global** (fila salva em `tells-queue-13.json`; próximos piores: `drivers-modulos`, `nosql-documento` restos, `visao-cnn` restos, `escalonamento` restos, seguindo o worst-first).

## Sistema, mídia e verificação

- **Sweep:** 139 URLs únicas → 139 OK (1 throttle rechecado 200); adições posteriores verificadas uma a uma.
- **Vídeos:** oEmbed OK em todos os blocos auditados.
- **Build:** cada bloco contém suas imagens no HTML (checagem automatizada, 0 problemas).
- **Preview:** rotas 200 pós-rebuild; **servidor rodando em `localhost:4173`** para navegar de manhã.
- **Lints/testes:** verdes em TODOS os commits.

## Pendências honestas (próxima sessão)

1. **C4 quiz:** ~29 ofensores restantes (fila em `notes/tells-queue-13.json`).
2. **Imagens:** etapas "panorama/armadilhas/exemplo" ainda sem imagem (lista em `notes/imagens-faltantes-13.json`); C3/C4 são os campos mais magros.
3. **Capas:** aguardando sua decisão sobre as CC BY antigas.
4. **Milestone 1945** ("o mapa antes do território") segue sem decisão sua.
