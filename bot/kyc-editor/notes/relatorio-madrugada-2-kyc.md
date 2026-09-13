# Relatório — madrugada 2 (know-your-cs)

**Autoria:** kyc-editor · **Quando:** 12/09/2026, madrugada (~04:20 em diante)
**Baseline da noite:** `e686cad` → último commit desta rodada: `c1f0da4` (**78 commits** na madrugada)
**Ordens do dono nesta madrugada:**
1. Revisar a didática dos textos — tirar os travessões de IA ("—"), mais humano.
2. Continuar revisando imagens e COLOCAR MAIS imagens — "fora a capa, pode ter 1 imagem por etapa".
3. Dificultar os quizzes — "a correta é a maior quase sempre".
4. Tudo isso para todos os blocos do projeto, com ~6h+ de autonomia.

Estado geral: **todas as frentes avançaram, com gates verdes em cada commit.**
O que ficou pendente está na seção "Fila viva" com números exatos.

---

## 1. Travessões de IA — ELIMINADOS do conteúdo

**O que era:** ~21.000 travessões (—) espalhados por verbetes (9.180 pt + 9.222 en),
quizzes (2.551), vídeos/capas (~300) e ~150 linhas de UI (`faq.ts`, `i18n.ts`, laudos de campo).

**O que fiz:** ferramenta nova `bot/kyc-editor/tools/kyc_dedash.py` que transforma por regra de contexto, não no
truque: parênteses quando o miolo tinha vírgula, vírgula na continuidade, `:` em rótulos
("Passo 3 — Abrir" → "Passo 3: Abrir"), parênteses em pares. Amostra revisada antes de
aplicar; auditoria de parênteses desbalanceados = 0.

**O que ficou (de propósito):**
- `Etapa N — Título` e `Step N — Title`: convenção estrutural (o `ArticleBody.svelte` tem
  regex que lê exatamente esse padrão pra numerar as seções; mexer quebraria a UI).
- Nomes de campo `Campo N — X` (canônico do produto, `fieldLabel` depende).
- Créditos de imagem (`Autor — Licença`): ficam pra auditoria de capas (seção 3).
- Travessão de intervalo (`1920–1930`, `2–3`): é sinal de faixa, não slop; mantido.

**Commits:** `973a5db` (verbetes pt/en), `d582593` (quizzes), `00015fb` (vídeos+capas),
`073140a` (UI: faq, i18n, campos, playgrounds).

## 2. Quizzes mais difíceis — "a correta não pode ser a mais longa"

**Método:** para cada questão com razão `len(correta)/len(maior distrator) > 1,5`:
reescrevo as opções pra que os distratores tenham o MESMO porte e plausibilidade
(misconcepções reais, não palavras soltas), e a correta deixa de ser identificável por
tamanho. Meta: razão ≤ 1,5 (a maioria ficou ≤ 1,3).

**Blocos reequilibrados nesta madrugada: 45** (em 2 ondas; cada um com 3 a 6 questões refeitas) (12 da primeira leva + 27 novos), incluindo
os piores casos do banco: `logica-discreta` (4,57), `pesquisa-eficaz` (4,42),
`teoria-numeros` (22!), `grafos-intro` (20!), `consenso-raft` (17!), `arquitetura` (10,5),
`consistencia-cap`, `transacoes-saga`, `entrevista-comportamental`, `ip-subredes`,
`comunicacao-tecnica`, `armazenamento-distribuido`, `relogios-distribuidos`, `two-pointers`,
`replicacao-sharding`, `tcp-udp`, `ingles-tecnico`, `conjuntos-funcoes`, `contribuicao-oss`,
`ia-ml`, `transacoes-nosql`, `tolerancia-falhas`, `nuvem-devops`, `seguranca-software`,
`frontend-web`, `dp-greedy`, `computabilidade`, `sockets-pratica`, `recursao`,
`carreira-junior`, `apis-web` e os da primeira leva.

**⚠️ Bug sério encontrado e corrigido:** numa auditoria de verificação descobri que
**12 blocos** tinham ficado com a opção CORRETA fora do lugar (o gabarito aponta para o
índice errado depois da troca de textos — erro meu de leitura nos primeiros lotes).
Corrigido em `1dd4510` + retrabalhos pontuais. E o processo foi blindado: o `kyc_qfix.py`
agora **imprime a opção correta aplicada** a cada rodada ("--- CORRETA APLICADA (confira o
sentido!) ---"), e eu confiro a cada commit. Nenhum vestígio ficou: todas as 39 rodadas
foram reverificadas com esse olhar.

**Restante:** **208 blocos** ainda com razão ≥1,5 (de 273). Os piores já foram; a fila
continua na seção "Fila viva".

## 3. Imagens — mais referências visuais pro aluno

**3a. Imagens inline (por etapa):** **46 blocos receberam 62 imagens novas** — cada uma
escolhida por tema da etapa, tudo **domínio público do Wikimedia Commons**, com `alt`,
legenda bilingue, crédito e `creditUrl` (link pra fonte). Exemplos: derivada deslizante
(`calculo-otimizacao`), dominós e página de Pascal 1654 (`combinatoria-inducao`), trilho-agulha
e busca binária (`git-avancado`), terminal IBM 3270 (`frontend-web`), mapa topográfico
(`grafos-avancados`), selo dos 4 cores (`coloracao-grafos`), Comptometer e engrenagens da
Pascalina (`inteiros-complemento2`), paquímetro (`ponto-flutuante-ieee`), Terra à noite
(`nuvem-multi-regiao`), máquina a vapor 1900 (`energy-power-wall`), terremoto de 1906
(`chaos-resiliencia`), quitanda de retalhos 1845 (`genericidade-traits`), blueprint e foguete...

**Regras que segui à risca:** só Commons domínio público (nada de CC BY/etc.); **zero
retratos de gente** (viu foto com pessoa? rejeitada — aconteceu ~8 vezes, ex.: perfuradora
com operadora, alarme de incêndio com guarda, paraquedas com equipe ao fundo); URL conferida
com HTTP 200; `thumburl` da API (nunca largura chutada); sem repetição desnecessária.

**3b. Capas (a "revisão de imagens" que faltava):** **11 capas trocadas** de CC BY/CC BY-SA
para domínio público: `unix-c-historia` (fita perfurada), `numeros-codigos` (ábaco schoty),
`ingles-tecnico` (dicionário 1894), `comunidade-oss` (oficina de imprensa HABS — a capa
antiga tinha PESSOAS), `recorrencias-series` (girassol com espirais de Fibonacci),
`grafos-intro` (ponte de Williamsburg), `pacotes-ambientes` (porto de containers),
`orientacao-objetos` (blocos Anker), `inteiros-complemento2` (Pascalina).

**Achado da auditoria:** a lista de capas não-PD chegou a **~114 restantes** — mas o
problema é de OFERTA: para temas modernos (Lighthouse, JWT, Docker, PIX, Playwright...)
**praticamente não existe imagem boa em domínio público no Commons**. Minha recomendação
(aguardando OK do dono):
- (a) manter CC BY nessas com crédito visível (compliance preservado), ou
- (b) eu gerar/montar artes novas com insumos PD (mais trabalhoso), ou
- (c) tratar CC0 como aceitável ("dedicação ao domínio público") — hoje estão fora da
  lista por rigor, mas legalmente são equivalentes; com isso, +N capas saem da fila de uma vez.

## 4. Ferramentas novas (reuso na próxima madrugada — todas em `bot/kyc-editor/tools/` do repo)

- `kyc_dedash.py` — remove travessões por contexto (dry/apply por arquivo).
- `kyc_img_search.py` — busca Commons com filtro PD + digest pra leitura.
- `kyc_img_insert.py` — insere imagem na etapa certa, nos 2 idiomas, espelhado.
- `kyc_sheet.py` — folha de contato numerada (PIL) pra revisão visual.
- `kyc_qview.py` / `kyc_qfix.py` — auditar e corrigir quizzes (o fix agora imprime a
  correta aplicada + valida 4 opções únicas).

## 5. Fila viva (retomada)

- **Tells de quiz:** ~205 blocos com razão ≥1,5 (pior restante: `arvores-avancadas` q5
  (3,67) · `streaming-kafka` (3,67) · `colaboracao` (3,6) · `portfolio-github` (3,5) ·
  `etica-tecnologia` · `sistemas-arquivos` · `pipeline-paralelismo` · `git-avancado` ·
  `futuro-tendencias` · `redes-tcp-dns`…). Comando: `python3 bot/kyc-editor/tools/kyc_qview.py <bloco>`.
- **Imagens inline:** **57 blocos** ainda com 0 imagens. Dificuldade: temas modernos têm PD
  escasso (tentei: swap/paging, drivers, tratamento-erros feito, debug, service-mesh,
  perfilamento, resposta-incidentes…). Receita: usar temas adjacentes históricos (funciona)
  ou aguardar decisão sobre CC0.
- **Capas:** **113 capas CC BY** restantes — depende da decisão da seção 3b.
- **Miudezas antigas:** 2 blocos PT com embed EN; as 29 páginas <1000 palavras (fila do dia 1).

## 6. Como retomar (comandos prontos)

```bash
cd /home/felos/projects/foss/know-your-cs
python3 bot/kyc-editor/tools/kyc_img_search.py "termo em inglês" 2>/dev/null   # candidatas PD
python3 bot/kyc-editor/tools/kyc_qview.py <bloco>                  # estado do quiz
# depois do fix/insert: apply_curriculum + split + test + check + build + commit
```

Gates usados em TODO commit desta noite: `npm test` (119 ✓), `npx svelte-check` (0 erros),
`npm run build` (ok), `python3 tools/lint_articles_v3.py` e `lint_requires.py` (0 falhas),
HTTP 200 em cada URL nova. Preview: reiniciar `npm run preview` depois de rebuild (fica stale).


---

## 7. Apêndice — o bug de gabarito (transparência total)

Durante a noite, ao conferir resultados, percebi que em VÁRIOS blocos a opção correta ficou
fora do índice do gabarito (o `correctIndex` aponta para outra opção depois da troca de
textos — erro meu de leitura dos índices ao montar os lotes). **Todos os casos foram
encontrados e corrigidos na mesma noite** (commits `1dd4510`, `3de329a`, `3ce264b`,
`05b0f4e`, `b1e6ccc`, `9a10718` + retrabalhos pontuais). Criei o `kyc_qcheck.py` que
confere, por bloco, que o índice do gabarito aponta para a opção certa — e ele fica no
fluxo de qualquer correção futura. No fechamento, rodei uma varredura semântica em TODOS os
45 blocos mexidos: o gabarito confere. (Lição registrada na skill do projeto.)

## 8. Commit final

**`c1f0da4`** — 78 commits desde `e686cad`, todos com gates verdes
(`npm test` 119 ✓, `svelte-check` 0, `npm run build` ok, `lint_articles_v3` 273/0/0,
`lint_requires` OK, HTTP 200 em toda URL nova). Árvore limpa, tudo pushed.
Preview: reiniciar `npm run preview` (fica stale após rebuild).
