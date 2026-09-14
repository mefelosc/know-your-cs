# Maratona kyc-14 — revisão estrutural (trilhas, mídia, recomendados)

**Aberta:** 14/09 ~07:40 · **Autorização:** mudanças estruturais grandes, criar/remover blocos,
estética estilo catálogo, relatório final, sem prazo.

## Decisões (clarify 14/09)
1. Estrutura: **trilhas dentro do campo** (agrupamento visível, sem quebrar cadeado/lei).
2. **Pode editar tudo** (gates verdes, 1 bloco = 1 commit).
3. **C0 = setup + história + nivelamento**.
4. Régua de completude: **OSSU + roadmap.sh + ACM CS2023** (verificadas na fonte).

## Estado (HEAD `37962eb`)
- [x] 1. Sputnik/ARPANET amarrado (texto + legenda) — `2f9b6ae`
- [x] 2. Trilhas dos 17 campos + testes — `b44f289` (`src/lib/trilhas.ts`, `trilhas.test.ts`)
- [x] 3. UI catálogo: uma fileira por trilha (`TrilhaRail.svelte`), chip de trilha no bloco
- [x] 4. Dedup de imagens: 5 removidas, 1 trocada (PD), 1 exceção (CDN citado no texto) — `7f78f3c`
- [x] 5. Doc de estrutura/cobertura (régua tripla + lacunas P0/P1/P2) — `docs/revisao-estrutura-14.md`
- [x] 6. Recomendados: C0 (12 slots) + C1–C3 (24 slots) trocados por vídeo real verificado
      (yt-dlp busca → oEmbed prova; sem duplicar embed do artigo nem URL de outro bloco)
- [ ] 7. Fila: 182 "vídeos"-página restantes (campos c4…c15) — 1 campo = 1 commit
- [ ] 8. Blocos P0: Matemática do zero (5) e Computação gráfica (5)
- [ ] 9. Varredura de amarração imagem↔texto, bloco a bloco
- [ ] 10. C14 → "Aplicações e plataformas" (quando SPD existir)

## Lições desta rodada
- O repo tem **três invariantes de curadoria** que os testes cobram: todo bloco com ≥1 vídeo de
  URL válida, nenhuma URL de recurso repetida entre blocos, leitura ≠ livro. Reclassificar
  recursos em massa quebra fácil: o caminho é **trocar o slot por vídeo real**, não mover.
- `tools/apply_curriculum.py` também fiscaliza duplicata de URL de vídeo entre blocos —
  escolher vídeo novo exige checar o set de IDs já usados no idioma.
- O embed inline do artigo **não pode** repetir vídeo da lista Aprofunde-se (teste dedicado).
- yt-dlp (`~/.local/bin/yt-dlp`) serve de busca; **toda** escolha é provada por oEmbed
  (título + autor) antes de entrar — nunca chutar ID.
- Screenshot instantâneo do Firefox pega a animação no meio: para conferir trilhas, usar
  `--window-size` alto **ou** `user.js` com `ui.prefersReducedMotion=1` no perfil.
- **Seleção automática de vídeo NÃO funciona**: o piloto com filtro de lista branca escolheu
  "How to use Task Scheduler in Windows" para **escalonamento de CPU** e "Where did Bytes Come
  From?" para **portas lógicas**. Vídeo é curadoria humana com busca assistida (`yt-dlp`) e
  prova por oEmbed — o robô só ajuda a listar candidatos.
- **Nunca sobrescrever teste existente**: `media.test.ts` já existia (4 testes de helpers de
  YouTube); sobrescrevi com um arquivo novo e perdi um teste (125 → 124). Antes de escrever
  qualquer `*.test.ts`, checar se o arquivo já existe (`git log -- <arquivo>`).
- Reclassificar recurso em massa (mover "vídeo"-página para `readings`) quebra três invariantes
  de uma vez; a saída certa era **rótulo pelo host na renderização**, não mexer nos dados.
