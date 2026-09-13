# Maratona kyc-13 — madrugada 13/09 (Campos 0 e 1)

**Baseline:** `ce3785a` · **Início:** ~04:20 · **Janela combinada:** 4–8h contínuas, relatório no fim.
**Pivô do dono:** "hoje foque apenas no Campo 0, para tudo, vamos refatorar completamente" + "se conseguir terminar o C0, pode começar o C1" + "mínimo 4h e máximo 8h".

## Campo 0 — CONCLUÍDO (quiz + imagens + texto)

- **Quiz:** 12 blocos com tell (pt/en) + 16 questões EN residuais; pior 3,6× → <1,4.
- **Imagens:** 24 → 68 (6 grupos + extras; reposicionamentos; dedup de 2 repetidas).
- **Texto:** 16/16 lidos nos dois idiomas; grafia pt-BR sitewide, concordâncias (23 casos), frases quebradas, Ctrl+crase.
- Log do dia: `maratona-kyc-13.md` (este), relatório: `relatorio-madrugada-13-kyc.md`.

## Campo 1 — CONCLUÍDO (quiz + imagens + texto)

- **Quiz:** 6 blocos (29 edições) + duplicata autovetor→autovalor + resíduos EN; máx final 1,39.
- **Imagens:** 17 → 39 (grupos A/B + extras: cadeados, samambaia, função, Pascal, dispersão, grafo com pesos, tour TSP, Mercator, bijeção).
- **Texto:** 9/9 lidos nos dois idiomas; lotes 1–3 + espelhos EN.

## QA extra (além do pedido)

- **5 links markdown quebrados** consertados em `genericidade-traits` (renderizavam cru).
- Parênteses não fechados em `deep-learning` e `logica-discreta` (2 idiomas onde aplicável).
- Varredura de parênteses balanceados: 505 falsos positivos descartados → 0 reais restantes.
- 0 palavras duplicadas nos dois idiomas; acentos PT em EN = exemplos legítimos.
- Encaixe de imagens no build: 0 problemas; vídeos 25/25 vivos; 45/45 URLs novas 200.

## Pendências

- Diagrama de bijeção (conjuntos e4) preso no throttle; demais lacunas são etapas de "panorama/armadilhas" (lista no relatório).
- Throttle da Wikimedia durante verificação em rajada: re-checagens devem espaçar ≥4s.

## Convenções/lições (para a skill — já commitadas)

- Larguras de thumb "snapam" para baldes padrão; host novo `thumb.wikimedia.org`; URL de original quando arquivo < largura pedida (refetch menor).
- `kyc_sheet.py` só aceita URLs; arquivos locais → folha via PIL; nada de truncar nome em [:20] (colide).
- Verificar posições de imagem por etapa antes de inserir (não empilhar na mesma etapa).
- Varreduras globais que rendem: grafia/concordância/parênteses/links/duplicatas de pergunta.
