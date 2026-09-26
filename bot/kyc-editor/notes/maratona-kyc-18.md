# Maratona kyc — rodada 18: reformulação do Campo 2 (Programação em Python)

> Log de retomada. Ordem: **1 bloco = 1 unidade de trabalho; fecha com 1 commit
> verde**. Premissa: a mesma do C0/C1 — cada bloco é um pré-requisito bem
> explicado; aqui o código real começa. Autorização do dono: "faça o mesmo para
> o c2, pesquise, desenvolva, pense, e crie, tem o tempo que quiser".

## Estado (fim da etapa de reforma)

| Frente | Estado |
|---|---|
| Recon do C2 | ✅ `c2-recon.md` (8 blocos, 21 arestas externas) |
| Pesquisa (6 frentes) | ✅ `deleg_d0ccc583` — ordem, livros, trilhas, mídia pt/en, história |
| Plano + brief + campos | ✅ `c2-plano.md`, `c2-brief-rascunho.md`, `c2-curriculum-fields.json` |
| Curadoria vídeos+embeds | ✅ `c2-videos.json` (14 blocos; lacuna EN dos iteradores fechada por `deleg_15534c61`) |
| Curadoria leituras+livros | ✅ `c2-leituras.json` (86 URLs únicas, 200) |
| Pool de imagens | ✅ `c2-pool-imagens.json` (42 inline + 18 capas PD/CC0) |
| Rascunhos | ✅ 14/14 (ondas 1a=3, 2a=5, final=6) — precheck 14/14 limpo |
| Aplicação | ✅ 14 appliers + `kyc_c2_estrutura.py` (rename `regex-ferramentas`→`regex`, leituras/livros, ordem, fields/trilhas) |
| Lints | ✅ requires 296 P1–P8 · escada 296/0 · v3 falhas=0 |
| Currículo + FAQ | ✅ apply_curriculum/split (pt/en 296) · `faq.ts` 4 edits |
| Gates | ✅ 137 testes · svelte-check 0/0 · build-ok |
| Preview + mídia | ✅ 6 rotas 200 · 156/156 URLs novas 200 |
| Commit | nesta etapa |

## Desenho (14 blocos, ordem canônica)

1. python-basico · 2. controle-de-fluxo · 3. strings-e-texto · 4. funcoes ·
5. estruturas-essenciais · 6. arquivos-e-io · 7. debug-erros ·
8. pacotes-ambientes · 9. testes-design · 10. orientacao-objetos ·
11. tipos-memoria · 12. iteradores-e-geradores · 13. regex (renomeado de
regex-ferramentas) · 14. projeto-python (capstone).

qids novos: `cf, st, funcoes, arq, itg, prj`; mantidos/reescritos: `py, pa, es,
oo, tm, dbg, td, rx`. Atlas 290 → **296 blocos**; questões 2.900 → **2.960**.

## Retomar daqui

1. **Commit verde** desta etapa (ver relatório `relatorio-maratona-18.md`).
2. Revisão do zero do C2 (4 frentes: fatos, didática, mídia, quiz) → consertos →
   commit — mesmo protocolo da rodada 17 (R1–R4).
3. Pendência: **AGENTS.md ainda cita 290 blocos em 3 trechos** (arquivo protegido;
   aprovação expirou) — trocar por 296 na próxima sessão.
4. Próximo campo da fila (seguir fila do AGENTS).
