# c14 — pesquisa da ordem canônica (rodada 20)

Data: 2026-10-02. Modo orçamento: 2 buscas focadas + 3 roadmaps lidos, sem
onda de subagents. Objetivo: responder **uma** pergunta antes de desenhar — a
ordem dos blocos do Campo 3 (Aplicações web) e o que ele tem que oferecer ao
atlas.

## O que o atlas tem hoje

7 blocos, `html-css` → `javascript-dom` → {`react-spa`, `frontend-web`} →
{`backend-rest`, `hci-ux`} → `docker-compose`.

| bloco | requires | quem consome (no atlas inteiro) |
|---|---|---|
| `html-css` | — | `javascript-dom` |
| `javascript-dom` | `html-css` | `react-spa`, `frontend-web` |
| `react-spa` | `javascript-dom` | **ninguém** |
| `frontend-web` | `javascript-dom`, `python-basico` | `backend-rest`, `hci-ux` |
| `backend-rest` | `frontend-web` | `docker-compose` |
| `docker-compose` | `backend-rest` | `terraform-iac` (única aresta externa) |
| `hci-ux` | `frontend-web` | **ninguém** |

Dois defeitos estruturais, e nenhum deles é pego por gate:

1. **`react-spa` e `hci-ux` são becos sem saída.** O atlas inteiro não tem bloco
   que exija qualquer um dos dois. O `lint_requires` P1–P8 não acusa beco sem
   saída (ele valida ordem, ciclos e faixa, não "todo bloco é consumido"), então
   isso passa verde por anos.
2. **`frontend-web` mistura três assuntos.** O `why` é "A cara dos apps:
   estrutura, estilo e interação" e o `buildsOn` é "Usa HTTP e Python para
   renderizar interfaces" — é o resto do campo reencolhido num bloco só, ao
   lado dos blocos que já cobrem estrutura, estilo e interação. Duplica.

## O que as fontes dizem (três convergentes)

**MDN Learn Web Development — Core modules** (a referência canônica de quem
ensina web): HTML estrutural → fundamentos de CSS → **layout CSS** →
JavaScript dinâmico → **frameworks e bibliotecas JS**. Antes dos Core vêm os
Getting started: setup de ambiente, *your first website*, padrões da web.

**roadmap.sh Frontend topics** (a ordem de um grafo real): Internet/HTTP →
navegadores → DNS → **HTML** (basics, semântico, formulários, acessibilidade,
SEO) → **CSS** (basics, layouts, responsivo, mobile-first) → **JavaScript**
(DOM, fetch, JS moderno) → **version control / Git** → deploy (GitHub,
GitLab) → segurança web (HTTPS, CSP, CORS, OWASP).

**Roadmap de 7 estágios para iniciantes** (tradução de um guia indonésio bem
estruturado): HTML semântico → CSS responsivo (Flexbox, Grid, mobile-first) →
**JavaScript e DOM** ("o estágio que merece mais tempo de estudo") → Git →
framework (React/Vue/Svelte) → **APIs e fetch** → acessibilidade, performance e
publicação de portfólio.

## A convergência, em uma frase

As três fontesindependem do resto do atlas: a espinha é
**HTML → CSS → JavaScript/DOM → framework → API → acessibilidade**, e Git/
versionamento aparece como a ferramenta que atravessa a linha inteira, não como
um bloco solto. **HTTP aparece antes de HTML** (o que é requisição, o que é
resposta) e **acessibilidade é o fecho**, não um acessório.

## O que isso diz sobre o desenho

- `frontend-web` deve **sair** (duplica e não tem assunto próprio). O que ele
  tentava teachar (medir, publicar, portfólio) é o bloco de fechamento.
- `react-spa` deve ficar, mas **não como beco**: framework tem que ser
  consumido pelo bloco de API (é o que consome `fetch`) ou virar parte do
  capstone.
- `hci-ux` está no lugar certo (fecho) e ganha consumidor: acessibilidade é o
  que o bloco de segurança audita, e o que o bloco de redes precisa para
  não deixar de fora quem usa teclado e leitor de tela.
- **HTTP como pré-requisito de `html-css`**: o bloco tem que abrir com "o
  navegador pede, o servidor responde", senão `form`, `link` e `fetch` são
  magic sem motivo. Isso cria uma aresta real para o campo de Redes.
- Git já tem bloco próprio (`git-essencial` no c0, `git-no-dia-a-dia` no c9), e
  o c14 **não deve duplicar** git — deve usar.

## Veredito

O desenho fica com **8 blocos**: a espinha das três fontes + o par
backend/Docker que o atlas já tem + o fecho de acessibilidade/publicação, com
`frontend-web` dissolvido e as arestas externas fechadas para que nenhum bloco
fique sem consumidor.