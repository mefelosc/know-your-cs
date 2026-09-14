# Maratona kyc-14 — revisão estrutural (Campos, trilhas, mídia, recomendados)

**Início:** 13/09 ~12:20 · **Autorização do dono:** "pode fazer mudanças estruturais grandes",
"pode criar novos blocos, tirar se não for bom o bastante", "layout estilo netflix",
relatório final ao terminar, sem prazo.

## Decisões combinadas (clarify 13/09)
1. Estrutura: **trilhas dentro do campo** (agrupamento visível), sem quebrar cadeado/lei.
2. Madrugada: **pode editar tudo** (com gates verdes, 1 bloco = 1 commit).
3. **C0 = setup + história + nivelamento** (reorganizado em trilhas).
4. Régua de completude: **OSSU + roadmap.sh + ACM CS2023 combinadas**.
5. Estética: **rails estilo Netflix** (fileiras por trilha, animação, hover, "continuar").

## Fila da maratona
- [ ] 1. Erro Sputnik/ARPANET em `historia-da-computacao` (imagem desconectada da Etapa 6)
- [ ] 2. Varredura de imagens desconectadas (métrica de amarração legenda↔texto)
- [ ] 3. `src/lib/trilhas.ts` + testes (trilhas dos 17 campos, 273 blocos)
- [ ] 4. UI: página do campo em rails estilo Netflix + chip de trilha no bloco
- [ ] 5. C0 reordenado (H história → F oficina → N nivelamento) + requires coerentes
- [ ] 6. Conteúdo: varredura de fatos/amarração por bloco (começar pelos tocados)
- [ ] 7. Recomendados: vídeos/leituras/livros com `desc` = porquê; links vivos
- [ ] 8. Cobertura: OSSU + roadmap.sh + ACM CS2023 → blocos faltantes / campos a criar
- [ ] 9. Relatório final

## Regras de trabalho
- 1 bloco = 1 commit verde (`npm test` + `svelte-check` + `build` + lints python).
- Nada de URL/ID inventado: Commons API (PD/CC0 + thumburl) e YouTube oEmbed.
- Mídia ancorada: imagem, legenda e texto têm que falar do mesmo objeto.
