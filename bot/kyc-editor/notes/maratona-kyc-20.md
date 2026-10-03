# Maratona kyc — rodada 20: Campo 3 (c14, Aplicações web)

> Log de retomada. Autorização do dono: "pode seguir até o fim" (2026-10-02).
> Modo orçamento: **zero subagents**, tudo direto e serial. Regra do AGENTS:
> nunca travar esperando — a pergunta de desenho expirou sem resposta e a
> decisão ficou registrada no plano, para revisão em 1 clique.

## Ponto de partida

O C2 já tinha fechado na rodada 18. A rodada 19 revisou o C2 e achou a classe
"português no código EN". O C2 está verde. Próximo da rampa: Campo 3.

## Estado

| Frente | Estado |
|---|---|
| Recon do c14 | ✅ 7 blocos mapeados, arestas contadas |
| Pesquisa da ordem | ✅ `c14-pesquisa-ordem.md` — MDN Core + roadmap.sh + roadmap de 7 estágios, 3 convergentes |
| Plano | ✅ `c14-plano.md` — 8 blocos, P3/P4/P6/P8 aprovados |
| Validador do plano | ✅ `bot/kyc-editor/tools/kyc_c14_precheck.py` (reprovou 2 vezes antes de existir verbo) |
| Brief dos rascunhos | ✅ `c14-brief-rascunho.md` |
| Curadoria | ✅ `c14-midia.md` — 19 URLs verificadas 200, 3 404 trocadas, mapa de herança |
| **Rascunhos dos 8 blocos** | ⬜ **próximo** |
| Estrutura + aplicar + gates | ⬜ depois |

## Os dois defeitos que o c14 tinha (e nenhum gate pegava)

1. **`react-spa` e `hci-ux` eram becos sem saída.** Nenhum bloco do atlas os
   exigia. O `lint_requires` valida ordem, ciclo e faixa — **não** valida "todo
   bloco é consumido", então isso passou verde.
2. **`frontend-web` duplicava o campo inteiro.** `why` = "a cara dos apps:
   estrutura, estilo e interação", ao lado dos blocos que já cobrem estrutura,
   estilo e interação.

## Decisões tomadas em sessão autônoma (revisáveis)

- **8 blocos**: `html-css` → `javascript-dom` → `react-spa` → `api-rest` →
  `autenticacao-web` → `docker-compose` → `acessibilidade-web` → `publicar-web`.
- **`frontend-web` sai** (duplicava). **`hci-ux` → `acessibilidade-web`** (nome
  promete pesquisa com usuário; o assunto é acessibilidade).
  **`backend-rest` → `api-rest`** (o bloco é sobre o contrato).
- **HTTP antes do HTML como pré-requisito formal: NÃO.** `redes-http` é do campo
  de Redes (posição 8) e o c14 é o 3 — viola P4. O HTTP entra como degrau
  dentro de `html-css` e como leitura cruzada.
- **`autenticacao-web` não exige `cripto-simetrica`** pelo mesmo P4.
- **`publicar-web` exige `autenticacao-web`** para fechar o beco: um serviço
  publicado com sessão precisa de HTTPS, domínio e segredo em variável.

O validador `kyc_c14_precheck.py` é o que pagou aqui: pegou os dois P4 e o
beco de `autenticacao-web` **antes** de uma linha de conteúdo, não depois de
oito verbetes.

## Retomar daqui

1. Rascunhar os 8 blocos (5 arquivos cada, `c14-<id>.*`), PT primeiro, EN
   traduzido, escada de 6 degraus, quiz 10q com tell ≤ 1.15 nos dois idiomas.
2. Curadoria de vídeos EN para `api-rest`, `autenticacao-web` e `publicar-web`
   (oEmbed conferido; sem candidato, declarar lacuna — nunca chutar ID).
3. Pool de imagens (capa única contra `data/covers.json`, PD/CC0).
4. `c14_curriculum-fields.json` + `kyc_c14_estrutura.py` + aplicar + FAQ + gates.
5. Atualizar o `AGENTS.md`: **diz 290 blocos e são 296** (3 trechos), desde a
   rodada 18. Pendência antiga, agora com duas rodadas de atraso.