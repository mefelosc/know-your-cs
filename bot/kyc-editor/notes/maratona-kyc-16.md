# Maratona 16 (madrugada de 16/09) — log de retomada

Janela: 8h contínuas, começando ~00:05. Régua do dono: "nada de fazer menos de 8h, só continue até acabar o tempo".
Commit inicial da sessão: `5151ca8` (fim do trabalho de 15/09). Todos os commits abaixo são verdes (gates completos: `apply_curriculum` + `split_curriculum` + `lint_requires` + `lint_articles_v3` + `npm test` 128 + `svelte-check 0` + `build`), sempre com `git push`.

## O que ficou pronto

### 1. Categorias de um assunto só em TODOS os 17 campos (a régua do dono)
- Exemplo que ele deu: *história do git > introdução ao git > uso do git hoje > git avançado*. Cada trilha passou a ter um assunto; temas sem relação não dividem mais a mesma categoria.
- Ferramenta: `bot/kyc-editor/tools/kyc_field_sync.py` (spec JSON → reescreve `curriculum.{pt,en}.json`, `src/lib/fields.ts` e `src/lib/trilhas.ts` de uma vez) + `kyc_apply_field.sh` (só commita se ficar verde).
- Antes de desenhar cada spec, as arestas de `data/requires.json` foram extraídas para garantir ordem topológica (lei P4).
- 16 campos refatorados nesta sessão (c1 a c15, incluindo c4b): 1 commit por campo.

### 2. Quiz: a resposta certa não se destaca mais por ser a mais longa
- Métrica: `tell = len(correta) / média(len(distratoras))`. Meta: ≤1,15 (a régua que o dono reclamou era >1,45).
- Fila inicial medida: **189 questões em 67 blocos** com tell ≥1,45 (146 só no c13), e depois **0** nesse recorte.
- **CORREÇÃO DE MEDIÇÃO (16/09, 02h)**: a varredura acima só olhava questões com `kind: 'multiple'` explícito (688 das 5.738). As 4.200 questões de tipo padrão (`kind` ausente) nunca tinham sido medidas. Medição correta: **1.351 questões com tell ≥1,45 em 224 blocos** (680 em pt, 671 em en; piores em c4 192, c5 182, c4b 144, c8 140). Onda nova disparada com 10 subagents (lotes quizfix-Q1..Q10) para trazer tudo a ≤1,15–1,25.
- Correções aplicadas em 6 lotes (um commit por lote), sempre com as duas línguas e o mesmo `correctIndex`, e com o gabarito global conferido (25/25/25/25 por letra).
- QA extra: comparadas as respostas corretas antiga e nova de cada correção (similaridade) para garantir que nenhum índice foi trocado por engano.

### 3. Humanização (tirar cara de IA)
- Lote de 312 edições literais em 111 blocos (substituições validadas uma a uma, sem reformatar o JSON).
- Varredura própria em 4.700 strings: 0 travessões de prosa, 0 "de verdade" fora de termo técnico.

### 4. Duplicatas entre blocos (auditoria + reescrita)
- Auditoria de pares (27 pares: 6 duplicatas, 12 sobreposições, 9 vizinhos legítimos) em `notes/dedup-16.json`.
- 12 reescritas aplicadas (158 edições): quem perdeu o detalhe ganhou ponteiro para o bloco dono do assunto.
- 6 fusões propostas em `notes/fusoes-propostas-16.md`, **esperando o aval do dono** (removem bloco, com quiz, capa e vídeos).

### 5. Vídeos: fila das "páginas na lista de vídeos" fechada
- 181 slots-página (84 pt + 97 en) trocados por vídeo do YouTube **verificado por oEmbed** (título e autor conferidos), sem repetir nenhum ID já usado em embed ou em outra lista.
- PT prioriza UNIVESP, Curso em Vídeo, Bóson, Ciência Todo Dia; EN prioriza MIT OCW, CS50, freeCodeCamp, 3B1B.
- Ferramenta `kyc_video_fix.py` (dedup por URL **e** por ID contra os embeds) + 7 subagents de curadoria.

### 6. Atores ("pessoas e empresas") nos verbetes
- 223 de 287 blocos com o bloco `figures` (3 a 4 nomes, links de Wikipédia **verificados HTTP 200** no idioma certo, sem retratos, texto "roube dele...").
- Ferramenta `kyc_figures.py` (dry-run valida todos os links antes de gravar; exige ≥3 itens, que é a trava do teste).

### 7. Conceitos-chave (termos) nos verbetes
- 148 de 287 blocos com `keyTerms` (4 a 6 termos, 1 frase cada, pt/en parelhos).
- **Régua dura do lint**: o termo tem de ser substring literal do corpo antes do corte (`timeline/figures/keyTerms/video/callout`). Na primeira onda 98 de 107 termos voltaram desalinhados; 4 subagents corrigiram e a régua passou a ir no prompt.
- Campo c5 (27 blocos) feito à mão como referência de qualidade.

### 8. FAQ do site estava mentindo
- Dizia 273 blocos / 2.730 questões; hoje são 287 / 2.870. Números recalculados a partir dos dados e **teste novo** (`src/lib/faq.dados.test.ts`) que falha se o FAQ voltar a divergir.
- Suíte: 126 → 128 testes.

### 9. Ordem canônica dos blocos especiais
- Verificados os 287 verbetes: `timeline → keyTerms → figures → video → callout`. Uma exceção corrigida (`terminal-git`).

## Em curso quando o tempo acabar (retomar daqui)
1. **Conceitos-chave**: onda K6–K10 (139 blocos, c7 a c13 e c15) — subagents escrevendo, aplico em seguida (script + gates + 1 commit por lote).
2. **Atores**: c13 (41 blocos), c4b e c6 (subagents F2/F3/F4).
3. **Segunda imagem por etapa**: onda M1 em diante (134 blocos com só 1 imagem), fila `img2-M*.json`; aplicador `kyc_inline_img.py`.
4. **6 fusões** de blocos duplicados — precisam do aval do dono.
5. **Área nova "Gráficos e interação"** (5 blocos P0 da régua ACM): plano e impacto de numeração em `docs/plano-graficos-17.md`.

## Armadilhas pagas nesta sessão (já na skill)
- `git add -A` em runner automático varria artefatos de subagents para dentro do commit → `git add` escopado.
- `npm test | grep -E "Tests"` **mascara falha** (grep sai 0) → runner `kyc_gates.sh` com exit code de verdade; um commit saiu vermelho por isso e foi corrigido dois commits depois.
- `kyc_field_sync.py` com regex `\],` não casava a última seção de `trilhas.ts` (sem vírgula final) → `\],?`.
- `figures` exige ≥3 itens por bloco (teste) → três blocos completados com um ator a mais.
- `keyTerms` exige ensino prévio literal (acima).
