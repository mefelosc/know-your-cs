# Maratona kyc — rodada 19: revisão do zero do Campo 2 (frente: código EN)

> Log de retomada. Autorização do dono: "pode continuar" (2026-10-02), com o
> C2 já fechado na rodada 18. Ordem mantida: **1 lote = 1 commit verde**.

## Ponto de partida (o que a fila pedia)

`maratona-kyc-18.md` dizia, em "Retomar daqui":

1. Commit verde da etapa ✅ (foi `955abe8`)
2. **Revisão do zero do C2 (4 frentes: fatos, didática, mídia, quiz)** ← esta rodada
3. AGENTS.md ainda cita 290 blocos → **296** (arquivo protegido, aprovação expirou)
4. Próximo campo da fila

## Estado no fim desta etapa

| Frente | Estado |
|---|---|
| Triage automático (quiz) | ✅ 10q nos 14 blocos, paridade de ids pt/en, `explanation` sempre preenchida, tell ≤ 1.14 (nada acima da régua de 1.15) |
| Varreduras de prosa | ✅ travessão de IA 0 · keyTerms órfãos 0 · lixo de prosa 0 · escada 6/6 · timeline ok · paridade de estrutura pt/en ok |
| Lote 1 — código EN do C2 | ✅ `bfc0a6a` (regex, controle-de-fluxo, tipos-memoria) |
| Lote 2 — código EN no resto do atlas | ✅ `a14ed3a` (computabilidade, auth-oauth, clean-code, copy-on-write-fork, protecao-isolamento) + cripto-simetrica |
| Lição na skill | ✅ `bot/kyc-editor/skills/bilingual-curriculum-content/SKILL.md` |
| Gates | ✅ 296 P1–P8 · v3 falhas=0 · escada 296/0 · 137 testes · svelte-check 0/0 · build-ok |

## O achado

Uma classe de bug que ninguém procurou ainda: **português dentro do código dos
exemplos EN**. A prosa estava traduzida, os comentários de código traduzidos, e o
código em si mantinha identificador, string de exemplo e rótulo de saída em PT.
21 blocos no atlas.

O mais grave era o `computabilidade`: o exemplo **rodava e imprimia
`PARA em 2 passos` / `PASSOU-DO-LIMITE`** enquanto o comentário dizia
`# HALTS in 2 steps`. O leitor inglês executava o arquivo e recebia uma saída que
contradizia o próprio comentário.

## Decisões que valem reter

1. **Nome de arquivo é parte do exemplo** e é traduzido por idioma
   (`media.py` → `averages.py`). 37 dos 39 cabeçalhos `.py` em EN já eram inglês:
   traduzir é o precedente da casa, não invenção.
2. **Dado de exemplo com hash não se traduz.** No `cripto-simetrica` o comentário
   crava `cb6ce543`; traduzir a string hasheada invalidaria o gabarito. Ali mudaram
   só identificadores e rótulos. Mentir é pior que ficar em português.
3. **Executar os exemplos é o que pega**, não o diff. Renomear `sessao` num lugar e
   não no outro passou no diff e morreu em `NameError`.

## Retomar daqui

1. **Pendência antiga:** AGENTS.md diz 290 blocos em 3 trechos (é 296 desde a rodada 18).
2. **Revisão do zero: 3 frentes ainda abertas** — fatos (datas/nomes verificados nos 14
   blocos), didática (leitura cheia) e mídia (auditoria de URLs). A frente de quiz
   fechou limpa; a de código EN foi o achado que apareceu no lugar delas.
3. `bot/kyc-editor/notes/c0-rev/` (73 arquivos de scratch da revisão do C0) segue
   untracked — avaliar se vira nota versionada ou vai para o lixo.
4. Próximo campo da fila da rampa: **Campo 3 = `c14`** (Aplicações web, 7 blocos),
   mesmo protocolo dos Campos 0, 1 e 2.