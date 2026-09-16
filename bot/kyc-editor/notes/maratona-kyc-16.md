# Maratona 16 — log de retomada

- **Janela:** começou ~08:00 (16/09), teto de 8h pedido pelo dono.
- **Feito:** refatoração por categorias de assunto em 15 campos (c1..c15); c0 já
  havia sido feito na maratona 15. Ferramentas novas: `kyc_field_sync.py`,
  `kyc_apply_field.sh`. Relatório: `relatorio-maratona-16.md`.
- **Commits:** um por campo, todos verdes (ver `git log --oneline`).
- **Em andamento:** 4 subagents produzem artefatos em `bot/kyc-editor/notes/`:
  `dedup-16.json`, `humanize-16.json`, `quiz-16.json`, `media-16.json`.
- **Próximo passo depois deles:** aplicar em lotes (humanização → quiz → mídia →
  dedup), cada lote com `npm test` + `svelte-check` + build + commit.
- **Pendências de decisão do dono:** mesclar blocos duplicados (precisa do aval),
  capas CC BY (~113), milestone do Campo 0.
