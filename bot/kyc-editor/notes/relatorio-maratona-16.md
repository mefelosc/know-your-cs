# Maratona 16 — categorias por assunto em TODOS os campos

## O que o dono pediu
Trocar as trilhas mistas por **categorias de um assunto só** em todos os campos
(não só no Campo 0, que já tinha sido feito): "git é só com git, história apenas
com história, programação apenas com programação", com ordens que façam sentido
(origem → introdução → uso → avançado). Piso: trabalhar a janela inteira, sem
parar, usando subagents quando ajudarem.

## O que foi feito (estrutura)
- **Ferramenta nova:** `bot/kyc-editor/tools/kyc_field_sync.py` — um spec JSON por
  campo vira, de uma vez só, a ordem em `data/curriculum.{pt,en}.json`, a lista
  `blockIds` em `src/lib/fields.ts` e a seção de trilhas em `src/lib/trilhas.ts`.
  Idempotente, e o runner `kyc_apply_field.sh` só commita com tudo verde.
- **15 campos refatorados** nesta madrugada (1 commit por campo): c1, c2, c3, c4,
  c4b, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15 (c0 já estava).
- **Resultado:** 17 campos, 190 trilhas no total, cada uma de um assunto só.
  Exemplos: c4 saiu de 5 trilhas mistas ("Montar o computador" juntava HDL,
  amostragem, clock, hardware/software e CPU) para 9 categorias limpas; c5 saiu
  de uma trilha-de-8-misturada ("I/O, arquivos e shell") para 13 categorias
  (memória virtual, alocação, IPC, syscalls, dispositivos, arquivos, shell,
  concorrência, containers, admin...); c13 virou 30 categorias.
- **Ordem respeita a lei P4** (pai antes do filho no mesmo campo): todos os
  reordenamentos foram conferidos contra `data/requires.json` antes de aplicar,
  e `lint_requires.py` (P1–P8) passou em todos os campos.

## Gates em cada commit
`lint_requires` P1–P8 ok · `lint_articles_v3` v3=287 falhas=0 · `npm test` 126 ·
`svelte-check` 0 · `npm run build` ok · push feito.

## Ainda nesta maratona
- 4 subagents rodando em paralelo (ver abaixo) para: blocos duplicados, tells de
  IA no texto, quiz com resposta que se destaca por tamanho, e curadoria de
  imagens de referência para blocos que ainda não têm figura inline.
- Aplicação dos artefatos deles (humanização, quiz, mídia, dedup) em lotes com
  gate a cada lote.
