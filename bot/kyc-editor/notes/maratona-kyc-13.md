# Maratona kyc-13 — madrugada 13/09 (Campos 0, 1 e 2)

**Baseline:** `ce3785a` · **Início:** ~04:20 · **Janela:** 4–8h contínuas, relatório no fim.
**Pivô do dono:** "foque apenas no Campo 0" → se fechar, C1. O C2 entrou de bônus (a fila não parou).

## Estado final

### Campo 0 — COMPLETO (quiz + imagens + texto)
- **Quiz:** 12 blocos com tell + 16 resíduos EN; pior 3,6× → 1,38.
- **Imagens:** 24 → 72 (grupos 1-6 + extras; quipu, Burroughs, corda do Apollo, rosa dos ventos, Koch; dedup; 3 realocadas).
- **Texto:** pt/en lido; correções (transístor, sistema operacional, concordâncias, travessões, links quebrados).

### Campo 1 — COMPLETO (quiz + imagens + texto)
- **Quiz:** 6 blocos (29 edições) + resíduos; autovetor→autovalor (duplicata); pior 3,0× → 1,39.
- **Imagens:** 17 → 39 (grupos A/B + extras; Mercator, bijeção, padlocks, Barnsley, TSP…).
- **Texto:** pt/en lido; correções (sua contra, cartas/dados, parênteses, rótulos órfãos).

### Campo 2 — BÔNUS (quiz + texto completos; imagens parciais)
- **Quiz:** 70 questões em 10 blocos; pior 3,5× → 1,43; 0 ofensores ≥1,45.
- **Texto:** pt/en lido (2 lotes + espelhos EN); Fampo x3, "bloco de código deste bloco" x4, 4 blocos com parênteses quebrados + espelhos.
- **Imagens:** 18 → 29 (Fibonacci, contêineres, píton, trem, planta, Dyea, Tektronix, cerejas, servidores, triagem, Polaroid).

### Campo 3 — COMPLETO (quiz + texto + 1 imagem)
- **Quiz:** 34 questões/6 blocos (pior 2,4× → 1,30); **Texto:** 7/7 nos dois idiomas (parênteses-monstro frontend/docker, frase solta react); **Imagens:** 8 → 9 (Macintosh 128K CC0); campo magro de imagens (fila salva).

### Campo 4 — COMPLETO (quiz + texto)
- **Quiz:** 49 questões/12 blocos; 0 ofensores ≥1,45 (a fila fecha até aqui).
- **Texto:** 12/12 nos dois idiomas (parênteses quebrados em 5 blocos + espelhos EN).
- **Imagens:** 20 → 22 (Königsberg e bonecas russas no e1).
- **Vídeos:** 20/20 oEmbed OK.

### Fila global — lotes 1-17 (~45 blocos, ~190 questões)
`projeto-final` 5,80→1,10 · `tls-certificados` 4,44→1,19 · `redes-http` 3,94→1,31 · `so-processos` →1,20 · `concorrencia` →1,20 (+bug da resposta trocada!) · `deep-learning` →1,10 · `maquinas-estado` (q9 corrompida substituída!) · `seguranca-llm` (**4 questões do EN estavam em português — traduzidas**) · + `distribuidos`, `llms-pratica`, `linux-admin`, `shell-scripting`, `roteamento-bgp`, `virtualizacao-containers`, `indices-otimizacao`, `automatos`, `mmap-arquivos`, `ferramentas-dsl`, `sql-basico`, `latches-flipflops`, `ml-classico`, `memoria-cache`, `ipc-sinais`, `forense-incidentes`, `privacidade-lgpd`, `features-avaliacao`, `visao-cnn`, `nuvem-multi-regiao`, `arquitetura-software`, `aleatoriedade-aproximacao`, `entrevistas-tecnicas`, `logica-computacional`, `compiladores`, `computabilidade`, `gerenciamento-memoria`, `seguranca-pratica`, `bits-bytes`, `modelagem`, `hardware-software`, `arquitetura`, `escalonamento`, `drivers-modulos`, `nosql-documento`, `refatoracao-legado`.
**Restam 159 blocos ≥1,45** — fila principal em `notes/tells-queue-13.json`.
- **Vídeos:** 20/20 oEmbed OK.

## Verificação
- Gates verdes em todos os commits (test 119/119, svelte-check 0, build, lints python).
- Sweep de imagens 100% 200 (com pacing; throttling da Wikimedia é do verificador, não do site).
- Paridade pt/en estrutural e de quiz: 0 divergências.
- Preview no ar (localhost:4173) para revisão de manhã.

## Próximo
1. Rodadas de imagem restantes (C2 sobretudo; lista de etapas no relatório).
2. Decisão do dono sobre capas CC BY antigas e milestone 1945.
3. C3+ quando autorizado.

## Lições da noite (já na skill)
- Baldes de largura de thumb; host `thumb.wikimedia.org`; verificação com pacing.
- `kyc_sheet.py` só aceita URLs — folha com PIL para arquivos locais; nomes únicos (sem truncar).
- Varreduras globais valem ouro: concordância `as próximos`, Fampo, parênteses com strip de links.
- Duplicata de questão em quiz: trocar pela pergunta-irmã (autovetor→autovalor) mantendo `ci`.
