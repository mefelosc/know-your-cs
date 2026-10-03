# c14 — plano do campo (rodada 20)

Data: 2026-10-02. Desenho decidido em sessão autônoma (a pergunta ao dono
expirou sem resposta); a escolha e o porquê estão registrados aqui e no log,
para revisão em 1 clique se ele discordar.

## Decisão tomada e porquê

**Opção 1 da pergunta (recomendada) + HTTP como pré-requisito real.**

Escolhi o desenho de 8 blocos porque as três fontes convergentes (MDN Core,
roadmap.sh, roadmap de 7 estágios) põem a mesma espinha, e porque o desenho
atual tem um defeito que nenhum gate pega: `react-spa` e `hci-ux` são becos sem
saída — o atlas inteiro não tem bloco que os exija. A opção 9 (deploy próprio)
é boa, mas deployment **precisa** de backend para ter o que publicar; Putting
antes do backend cria beco do mesmo tipo. O backend e o Docker que já existem
são bons e ficam.

**HTTP antes de HTML**: link, form e fetch são magic sem motivo se o bloco não
diz o que é requisição e resposta. Isso também cria a aresta real entre o c14
e o campo de Redes que faltava no atlas.

## Os 8 blocos, na ordem

| # | id | título | requires | depth | o que entra |
|---|---|---|---|---|---|
| 1 | `html-css` | HTML e CSS: a página que o leitor entende | `redes-http` | 1 | semântica, CSS box/flex/grid, responsivo, o que é um pedido |
| 2 | `javascript-dom` | JavaScript e DOM: a página que responde | `html-css`, `funcoes` | 2 | sintaxe, evento, DOM, fetch/async |
| 3 | `react-spa` | React: estado explícito, interface derivada | `javascript-dom` | 3 | componente, estado, rota |
| 4 | `api-rest` | API REST: o contrato que os dois lados negociam | `react-spa`, `python-basico` | 3 | HTTP como verbo, JSON, status, erro |
| 5 | `autenticacao-web` | Sessão, cookie e token: quem está chamando | `api-rest` | 3 | o que autenticação é, cookie, token, por que HTTPS |
| 6 | `docker-compose` | Docker e Compose: da minha máquina à sua | `api-rest` | 2 | imagem, container, volume, o YAML |
| 7 | `acessibilidade-web` | Acessibilidade: a interface que todo corpo usa | `html-css`, `react-spa` | 2 | teclado, contraste, alt, leitor de tela, ARIA com moderação |
| 8 | `publicar-web` | Publicar: do repositório ao domínio | `acessibilidade-web`, `docker-compose`, `autenticacao-web` | 3 | deploy, domínio, CDN, CI, o que quebrar em produção |

`publicar-web` exige `autenticacao-web` porque é assim na vida real: um serviço
publicado com sessão e cookie precisa de HTTPS, domínio e segredo em variável de
ambiente — que é o degrau final do bloco de autenticação. Sem essa aresta, o
bloco de autenticação ficaria sem consumidor, que é o defeito que o validador
apontou (e que o `lint_requires` não pega).

### O que sai

- **`frontend-web` sai** (7 blocos → 8 porque 2 entram). Motivo: `why` = "a cara
  dos apps: estrutura, estilo e interação" e `buildsOn` = "usa HTTP e Python
  para renderizar interfaces". Isso é o campo inteiro reencolhido, ao lado dos
  blocos que já cobrem estrutura, estilo e interação. Duplicava três assuntos.
- **`hci-ux` sai**: renomeado para `acessibilidade-web`, porque HCI/UX (pesquisa
  com usuário, teste de usabilidade) é campo de另一 concern e o atlas tem
  `hci-ux` como ide; o que interessa aqui é acessibilidade, que é o que
  segurança e redesAuditam.

### Nomes que mudam (e por quê)

- `hci-ux` → `acessibilidade-web`: o bloco ensina teclado/contraste/alt/leitor
  de tela. Nomear "HCI" promete pesquisa com usuário, que não é o assunto.
- `backend-rest` → `api-rest`: o bloco é sobre o **contrato** entre cliente e
  servidor, não sobre "backend" genérico. E `api-rest` dá a aresta certa.

### O pré-requisito de HTTP: por que NÃO é `redes-http`

O primeiro desenho colocava `redes-http` (campo de Redes, posição 8) como
pré-requisito de `html-css` (c14, posição 3). **Isso viola P4**: o lint exige que o
pai venha antes, em posição de campo, e Redes vem cinco campos depois de web.

Ler a regra evitou escrever 8 verbetes sobre uma arquitetura que o próprio repo
reprovaria no primeiro gate. As saídas possíveis:

| opção | custo | veredito |
|---|---|---|
| `html-css` exige `redes-http` | viola P4, gate vermelho | **descartada** |
| Mover Redes para antes de web | mexe na ordem de 5 campos e em todo o atlas | desproporcional |
| HTTP entra como degrau **dentro** de `html-css` | nenhum | **escolhida** |
| `html-css` exige `internet-web-origens` (mesmo campo? não, é c6 também) | viola P4 | descartada |

**Decisão**: o bloco `html-css` **abre** com o degrau "História primeiro"
contando o que é um pedido e uma resposta HTTP (é o que dá motivo a `link`,
`form` e, dois blocos depois, `fetch`), e declara `redes-http` como **leitura
cruzada** nos recursos, não como pré-requisito formal. A dependência dura fica
registrada no texto e no `buildsOn`, sem_aresta — que é o que o modelo do atlas
permite para conhecimento transversal.

Isso também é mais honesto pedagogicamente: quem está no Campo 3 não fez Redes
ainda, e introduzir HTTP ali é dar o suficiente para não ser magic, sem exigir a
disciplina inteira antes.

### O mesmo P4 apareceu na autenticação (e foi corrigido pelo validador)

O desenho inicial também queria `autenticacao-web` exigindo `cripto-simetrica`
(campo de Segurança, posição 14). Mesmo P4. O bloco de autenticação se sustenta
em `api-rest` sozinho — ele é sobre *o contrato* de "quem está chamando", e a
parte de criptografia de verdade já pertence ao campo de Segurança, que vem
depois. Este é o valor do validador: **os dois erros de P4 apareceram antes de
escrever uma linha de conteúdo**, não depois de oito verbetes.

Regra que saiu disso, para os próximos campos: **pré-requisito só pode ser de
campo anterior ou do mesmo campo, antes na ordem**. Se a dependência é
transversal (o c14 usa Redes; o c14 usa Segurança), ela vira `buildsOn` +
leitura nos recursos, nunca aresta.

## Arestas: fechar os becos

O ponto que o lint não cobre. Depois:

- `react-spa` passa a ser exigido por `api-rest` e `acessibilidade-web` (já era
  por `api-rest`; a segunda fecha o outro lado).
- `acessibilidade-web` passa a ser exigido por `publicar-web` e ganha aresta
  externa.
- `api-rest` ganha `autenticacao-web` como filho e `publicar-web` como
  dependente direto, então `docker-compose` (que exige `api-rest`) e
  `publicar-web` (que exige `docker-compose`) formam a cadeia de entrega.

External arestas a criar (o atlas não tem nenhuma hoje, e é o que faz o c14
parar de ser uma ilha):

- `acessibilidade-web` ← exigido por `owasp-top10` (campo de Segurança: a11y é
  parte do que a auditoria mede) — **não**, isso é forçar. Melhor:
  `acessibilidade-web` → consumido por `privacidade-lgpd`? Não.
  **Decisão**: a aresta externa real é `html-css` ← `redes-*` é invertida
  (HTML consome HTTP, não o contrário). Vou criar `http-requerimentos` (no c6,
  Redes) como pré-req de `html-css` — isso é a aresta entre campos, e já
  existe o bloco lá.

## Pre-requisitos externos (o que existe hoje)

- `http-requerimentos`: existe no c6 (Redes)? **verificar** — se não existir,
  criar ou usar o id real. É o único bloqueio do desenho.

## O que NÃO muda

- A ordem topológica e o campo (`lint_requires` verde hoje, continua).
- Nenhuma aresta externa existente é removida: `terraform-iac` → `docker-compose`
  fica.
- `depth` = selo 1–4 (manual), não a profundidade do grafo. Não mexer.

## Ordem de execução

1. Verificar/criar `http-requerimentos` no c6.
2. `c14-plano.md` (este) + `c14-brief-rascunho.md` + `c14-curriculum-fields.json`.
3. Ferramentas: `kyc_c14_precheck.py` + `kyc_c14_estrutura.py`.
4. Curadoria: pool Commons, vídeos, leituras (inline, com as réguas).
5. Rascunhos bloco a bloco (8 × 5 arquivos).
6. precheck → aplicar → estrutura → lints → FAQ → gates → preview → commit.