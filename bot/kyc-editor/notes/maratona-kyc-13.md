# Maratona kyc-13 — madrugada 13/09 (Campo 0)

**Baseline:** `ce3785a` · **Início:** ~04:20 · **Janela combinada:** 4–8h contínuas, relatório no fim.
**Pivô do dono:** "hoje foque apenas no Campo 0, para tudo — refatorar completamente".
Ordem: quiz → imagens por etapa → texto. **Se o C0 fechar: seguir pro C1.**

## Feitos

### Quiz — CONCLUÍDO (C0)
- Lote global (antes do pivô): 7 blocos — `4d4093e`..`2ff17ba`.
- C0: 12 blocos com tell corrigidos pt/en (<1,4); fecho do lado EN `5cd6601`..`9881f50`;
  regen `cb20bb4`. Limpos de origem: internet-como-funciona, numeros-codigos, comunidade-oss.

### Imagens — CONCLUÍDO (C0)
Método rápido: busca em lote (Commons busca + imagens de artigos da Wikipedia + arquivos
específicos, só PD/CC0) → verificação automática de licença/URL → 1 folha de contato por lote
(escolha visual única) → inserção pt/en com legenda ligada ao texto → HTTP 200 + gates + commit.
**35 imagens novas em 6 grupos; 16/16 blocos agora com 3–6 imagens (total C0: 59).**
- G1 `d273ca1`: babbage (cartões Jacquard, Nota G), von-neumann (ENIAC, 1º rascunho, módulos), transistor (válvula, CI) — 7
- G2 `e7b8e7b`: era (System/360, PDP-8, Altair), unix (terminal tempo compartilhado, fitas), web (mapas ARPANET 73/77, Mosaic) — 8
- G3 `632b3af`: internet-como-funciona (switchboard, Agamemnon 1858, rack), numeros (osciloscópio, fita KOI-18), logica (tablete, XOR, Euler) — 8
- G4 `12dfd06`: historia (régua de cálculo, relés Z3, Sputnik), como-estudar (calendário), instalacao (micro anos 80) — 5
- G5+G6 `eda015e`: terminal-git (disquetes), pesquisa (balcão referência, estantes), comunidade (MINIX, listagem OMNITAB, mariposa de 1947), ingles (óculos/texto) — 7
- Descartados na curadoria: mapas de textura 3D, retratos, capas de livro erradas, sinais de trânsito,
  "fichas" do Bletchley (removida pós-inserção), tela em alemão, etc. Licenças: só PD/CC0 + crédito + creditUrl.

### Texto — EM ANDAMENTO
Releitura bloco a bloco (clareza, fluidez, exemplos). 1 bloco = 1 commit.

## Notas de processo
- Inventário C0 em `c0-inventory.json` (ao lado).
- Quiz: `qview` → payload com `ci` lido → `qfix` → sweep **por língua** (sweep só-PT pega metade).
- Imagens: ferramentas `kyc_img_search.py` / `kyc_img_wiki.py` / `kyc_sheet.py` / `kyc_img_insert.py`;
  folhas de contato em `~/Pictures/kyc-curadoria/c0-*.png`.
