# Maratona 15 — log de retomada (Campo 0)

**Onde parei:** refatoração do Campo 0 concluída e publicada (16 commits, ver
`relatorio-maratona-15.md`). 13 categorias por tópico, 31 blocos, 14 aulas novas com
mídia verificada. Estado verde: 287 blocos, 126 testes, svelte-check 0, build ok.

**Se eu retomar do zero amanhã, o caminho é:**

1. Ler `bot/kyc-editor/notes/relatorio-maratona-15.md` (o que foi feito e o que ficou).
2. Conferir `git log --oneline -20` e `npm test` (ponto de retomada: último commit verde).
3. Ferramentas da madrugada (reusar):
   - `bot/kyc-editor/tools/kyc_c0_sync.py` — spec único do C0 (ordem + categorias).
   - `bot/kyc-editor/tools/kyc_add_block.py` — publica aula nova com todos os gates.
   - payloads de referência em `/tmp/kyc_fill/blocks/*.json` (14 blocos prontos).
4. Próximos alvos naturais:
   - aplicar a régua de "um tópico por categoria" nos campos C1–C16;
   - fila de quiz da maratona 13 (`notes/tells-queue-13.json`, ~157 blocos);
   - adicionar blocos `figures` (pessoas) nos blocos novos que ainda não têm
     (limites, proposições, notação) — pedido do dono por "pessoas e links";
   - revisar capas escolhidas por IA nesta madrugada (ábaco retrato, Enigma) à luz
     do padrão "wallpaper" do dono.

**Armadilhas aprendidas nesta madrugada (já embutidas nas ferramentas):**

- `apply_curriculum.py` valida dedup de URL de leitura/vídeo/livro entre TODOS os
  blocos: conferir antes de escrever (helper `used_urls` do kernel).
- V3 exige ≥4 links wiki por idioma, headings "Etapa N"/"Step N" em sequência e cada
  termo do glossário aparecendo no texto antes do glossário (plural conta!).
- O texto do quiz precisa de gabarito 2–4 por letra (14–40%) e nenhuma resposta
  1,45× maior que o melhor distrator; frases longas no item certo são o tell clássico.
- `fill_block.py` é idempotente: corrigir o payload e rodar de novo.
- Se um `git commit` falhar com "nothing to commit", a rodada anterior engoliu o
  bloco (o `git add -A` levou junto) — conferir se o bloco já está no currículo.
