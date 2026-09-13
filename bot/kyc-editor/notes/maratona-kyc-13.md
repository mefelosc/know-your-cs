# Maratona kyc-13 — madrugada 13/09 (Campo 0)

**Baseline:** `ce3785a` · **Início:** ~04:20 · **Janela combinada:** 4–8h contínuas, relatório no fim.
**Pivô do dono:** "hoje foque apenas no Campo 0, para tudo — refatorar completamente".
Ordem: quiz → imagens por etapa → texto. **Se o C0 fechar: seguir pro C1.**

## Feitos

### Quiz (concluído no C0)
- **Lote global (antes do pivô):** 7 blocos — commits `4d4093e`..`2ff17ba`
  (logica-discreta, portfolio-github, pipeline-paralelismo, websocket-grpc,
  combinatoria-inducao, complexidade-pnp, seguranca).
- **C0 — 12 blocos com tell, pt/en, todos com max <1,4:**
  historia-da-computacao, babbage-ada-motores, von-neumann-modelo, transistor-moore,
  era-mainframe-pc, unix-c-historia, internet-web-origens, como-estudar,
  instalacao-ambiente, terminal-git, ingles-tecnico, pesquisa-eficaz.
  (logica-discreta fechado no lote global; limpos de origem: internet-como-funciona,
  numeros-codigos, comunidade-oss.)
- **Fecho do lado EN** (sweep por língua — obrigatório checar PT **e** EN):
  commits `5cd6601`..`9881f50`, regen `cb20bb4` (tudo pushado).

### Próximo (nesta ordem)
1. **Imagens por etapa — método rápido**: busca em lote no Commons PD, verificação
   automática de licença/URL por script, 1 folha de contato por bloco p/ escolha única,
   inserção pt/en com legenda ligada ao texto. Alvo ~1 imagem/etapa (3–5 por bloco);
   hoje a média é 1,4.
2. **Texto**: releitura completa bloco a bloco.
3. **C1** se o C0 fechar.

## Notas de processo
- Inventário C0 em `c0-inventory.json` (ao lado).
- Quiz: `qview` → payload com `ci` lido → `qfix` (conferir ratios E correta) →
  sweep **por língua** a cada lote (sweep só-PT pega metade — já mordeu).
- Ferramentas: `bot/kyc-editor/tools/`.
