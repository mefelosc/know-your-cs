# Maratona kyc-13 — madrugada dos quizzes (tell de tamanho)

**Baseline:** `ce3785a` · **Início:** ~02:35 de 13/09 (dono foi dormir)
**Objetivo:** fechar o tell "a correta é a opção mais longa" nos 208 blocos restantes
(max ≥ 1,5). Piores primeiro. **1 bloco = 1 commit verde, push a cada commit.**

## Processo (lições das noites anteriores)

1. `qview <bloco>` — **ler o `ci=N` de CADA questão** e montar o payload com a correta
   exatamente nessa posição (nunca "correta primeiro").
2. `qfix` — conferir **os dois prints**: `--- CORRETA APLICADA` (sentido) E as razões
   (não filtrar com grep que engole as linhas de razão!).
3. `apply_curriculum + split + npm test + npx svelte-check + npm run build` → commit.
4. **Varredura a cada ~5 blocos**: imprimir a correta de todos os blocos tocados (pt/en)
   e conferir o sentido — pega trocas que passam batido nos prints individuais.

## Fila

- Inventário inicial: 208 blocos ≥1,5 (ver `tells-queue-13.json` ao lado).
- Ordem: piores primeiro.

## Feitos

| # | bloco | max antes | commit |
|---|-------|-----------|--------|
| _(preenchendo)_ | | | |

## Pendências fora de escopo (não decidir sem o dono)

- Capas CC BY (~113): aguardando decisão (manter CC BY / aceitar CC0 / redesenhar).
- 57 blocos sem imagem inline (rodadas de imagem se sobrar fôlego).
- 2 blocos PT com embed EN; 29 blocos <1000 palavras (fila antiga).
