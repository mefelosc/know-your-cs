# Relatório da madrugada — 13/09 · Campos 0 e 1

**Janela:** 04:20 → agora · **62+ commits** · **baseline `ce3785a` → HEAD**
**Missão do dono:** "refatorar completamente o Campo 0" (tudo); se fechar, começar o Campo 1; relatório no fim. Mínimo 4h contínuas.

---

## Resultado em números

| Frente | Campo 0 | Campo 1 |
|---|---|---|
| Blocos | 16/16 | 9/9 |
| Quiz corrigido (pt/en) | 12 blocos + resíduos EN (7 blocos) | 6 blocos + resíduos EN (3 blocos) |
| Pior ratio de distrator (antes → depois) | 3,6× → <1,4 (pior final 1,38) | 3,0× → 1,39 |
| Imagens | **24 → 68** (+44) | **17 → 39** (+22) |
| Média por bloco | 4,3 | 4,3 |
| Texto (pt+en) | 16/16 lidos nos dois idiomas | 9/9 lidos nos dois idiomas |
| Vídeos auditados (oEmbed) | 16 OK | 9 OK |

**Total: 66 imagens novas, 107 nos dois campos; 25 vídeos verificados; sweep completo de todas as 107 imagens em HTTP 200; todos os gates verdes em cada commit (npm test 119/119, svelte-check 0, build ok, lint_requires ok, lint_articles_v3 = 273 blocos, 0 falhas). Paridade pt/en de estrutura e quiz: 0 divergências.**

---

## Fase 1 — Quiz (o tell "a correta é sempre a mais longa")

Método: distratores parelhos (mesma categoria e tamanho comparável), `correctIndex` e gabarito intactos, ratio-alvo <1,5; sweep por LÍNGUA (o lado EN escapava do filtro PT).

- **C0:** 12 blocos com tell corrigidos (pior: `instalacao-ambiente` 3,1×/3,6×), depois 16 questões EN residuais em 7 blocos.
- **C1:** 6 blocos (29 edições), incluindo uma **pergunta duplicada** em `algebra-linear` (dois "autovetor") — a segunda virou pergunta de **autovalor**, com explicação nova.
- Correções de quiz commitadas bloco a bloco, com regeneração dos índices.

## Fase 2 — Imagens (o alvo "~1 por etapa")

Método rápido: busca Commons em lote (só **PD/CC0**), folha de contato única por grupo, 1 revisão visual por folha, inserção automática pt/en com legenda amarrada ao texto. Destaques:

- **C0:** cartões de Jacquard e Nota G de Ada; ENIAC (2 fotos), First Draft (1945), módulos das primeiras máquinas; válvula HF300 e trio Bardeen/Shockley/Brattain (1948); System/360, PDP-8, Altair; terminal de tempo compartilhado, fitas magnéticas, sessão do Unix V7 (1979); mapas ARPANET 1973/1977, relatório BBN, Mosaic; quadro telefônico (DNS), osciloscópio, leitor KOI-18, chave Morse descartada; porta XOR, Euler 4 conjuntos; relógio modular, Enigma; disquetes; mariposa de 1947; MINIX; OMNITAB.
- **C1:** relógio modular, Enigma, cadeados de Paris (RSA); dado, Bayes, dispersão com regressão; função W→D, Hasse, Pascal/Tartaglia; matriz, autovetor animado; Sierpinski, espiral, samambaia de Barnsley; escada Big-O, curvas, busca binária, tour TSP da Alemanha; grafo com pesos, K7, teia NetworkX.
- **Qualidade:** 7 imagens realocadas para as etapas corretas (crivo, sino, BFS, venn, etc.), 40+ URLs legadas normalizadas para thumbs padrão (a API "snapa" para 250/330/500/960; host novo `thumb.wikimedia.org`), legendas reescritas onde a antiga não descrevia a cena.

## Fase 3 — Texto (releitura completa nos dois idiomas)

- **Grafia pt-BR sitewide:** `transístor`→`transistor`, `sistema operativo`→`sistema operacional` (11×).
- **Concordância sistêmica:** `as/nas/das próximos` (7×), `a próximo bloco` (**16×**).
- **Frases e pontuação quebradas:** "sua contra" (teoria-números), "inventaram esse jogo em cartas" (combinatória), parênteses aninhados ilegíveis (calculo-otimização), parênteses soltos (lógica-discreta, terminal-git), "inocenta", `26–16` virando subtração, referência órfã "Etapa 6 de privacidade" (prob), Ctrl+crase com backtick, "2 x 5"→"2 × 5", legenda do K7.
- **Bugs de verdade achados pela varredura nova:** **5 links markdown quebrados** em `genericidade-traits` (faltava fechar o parêntese — renderizavam texto cru), parênteses não fechados em `deep-learning`, **505+ falsos positivos descartados** com metodologia (parêntese de link vs. aninhamento intencional vs. notação `1) 2)`).
- **Espelhos EN:** revisão completa dos 25 blocos nos dois idiomas; corrigidos transistor (18 mil válvulas), Ctrl+crase, "jugaad"→gíria pt, "k" órfão do prob, "in dice letters", e **1 link errado** (busca binária apontava para Time_complexity).

## Sistema, mídia e verificação

- **Wikimedia:** novo host de hotlink `thumb.wikimedia.org` (200 ✓); throttling (429) atinge rajadas do verificador, nunca o site; 45/45 URLs novas verificadas 200 ao final; todos os thumbs em larguras-padrão.
- **Vídeos:** auditoria oEmbed completa (título+canal conferidos, UNIVESP preferida).
- **Build:** cada bloco do C0+C1 contém todas as imagens no HTML pré-renderizado (checagem automatizada, 0 problemas).
- **Preview:** rotas 200 após rebuild (`/campo/c0`, `/campo/c1`, blocos).
- **Lints/testes:** verdes em TODOS os commits da madrugada.

## Pendências honestas (para a próxima sessão)

1. **Etapas ainda sem imagem** (fim de bloco, maioria "panorama/armadilhas" onde imagem agrega pouco): como-estudar (4), algebra-linear (4), combinatória (3), inglês (3), terminal-git (2–3), instalação (2), números (2–3), prob (2), recorrências (2), grafos (2), big-o (2), outros (1). Quem quiser completar 1:1 pode continuar a partir desta lista.
2. **1 imagem que o throttle barrou:** diagrama de bijeção (`conjuntos-funcoes`, e4) — arquivo PD identificado (`Surjektiv Bijektiv Injektiv02.png`), só faltou o download; re-tentar.
3. **Capas e vídeos:** auditoria leve feita (créditos e consistência ok); substituições de capa ficam para quando o dono decidir as CC BY antigas.
