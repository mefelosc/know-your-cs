# c14 — curadoria de mídia e leituras (rodada 20)

Fontes verificadas por HTTP 200 com User-Agent de browser (2026-10-02). Nada
abaixo entra sem o 200 registrado.

## URLs novas verificadas (19)

Oficiais / canônicas:

| URL | uso |
|---|---|
| `https://html.spec.whatwg.org/multipage/` | leitura `html-css` (a spec viva) |
| `https://developer.mozilla.org/en-US/docs/Learn_web_development/Core` | leitura `html-css` (a ordem oficial) |
| `https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout` | leitura `html-css` (flexbox) |
| `https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction` | leitura `javascript-dom` |
| `https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch` | leitura `javascript-dom` (fetch) |
| `https://react.dev/learn` | leitura `react-spa` |
| `https://react.dev/learn/thinking-in-react` | leitura `react-spa` (o método) |
| `https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status` | leitura `api-rest` (**RFC 9110** por trás) |
| `https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies` | leitura `autenticacao-web` |
| `https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS` | leitura `autenticacao-web` |
| `https://developer.mozilla.org/en-US/docs/Web/Security` | leitura `publicar-web` |
| `https://www.w3.org/TR/WCAG22/` | leitura `acessibilidade-web` (**W3C Rec, 12 dez 2024**) |
| `https://www.w3.org/WAI/test-evaluate/easy-checks/` | leitura `acessibilidade-web` |
| `https://docs.docker.com/compose/compose-file/` | leitura `docker-compose` |
| `https://docs.docker.com/compose/compose-application-model/` | leitura `docker-compose` |
| `https://docs.docker.com/compose/compose-file/deploy/` | leitura `publicar-web` |
| `https://docs.python.org/3/library/http.server.html` | leitura `api-rest` (servidor stdlib) |
| `https://docs.python.org/3/library/sqlite3.html` | leitura `api-rest` (persistência) |
| `https://docs.github.com/en/actions` | leitura `publicar-web` (CI) |

Especiais (verificadas, mas com decisão de uso abaixo):

- `https://owasp.org/www-project-top-ten/` — 200. **Lacuna deliberada**: o bloco
  de segurança do atlas (`c12`) é o dono do OWASP Top 10; repetir aqui seria
  duplicar assunto entre campos. Fica como menção no texto de
  `publicar-web`, não como leitura listada.
- `https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html`
  — 200, mesma decisão (é do c12).

## URLs querebharam 404 e foram trocadas

A verificação pagou: três candidatas naturais estavam erradas.

| 404 | trocada por |
|---|---|
| `.../Web/JavaScript/Reference/Global_Objects/Fetch/fetch` | `.../Web/API/Fetch_API/Using_Fetch` |
| `docs.docker.com/compose/how-tos/deploy/` | `docs.docker.com/compose/compose-file/deploy/` |
| `.../Learn_web_development/Extensions/Deployment` | `.../Learn_web_development/Extensions` |

Também 404: `docs.docker.com/compose/how-tos/` e
`.../Extensions/What_next` — não usadas.

## Mapa de herança de mídia (doador → destino)

Os blocos **mantidos** herdam a mídia que já têm verificada no atlas. O que
muda de dono:

| doador (sai) | destino | o que migra | por quê |
|---|---|---|---|
| `hci-ux` | `acessibilidade-web` | 2 vídeos (UNIVESP: acessibilidade + teste de usabilidade), capa, livro `Don't Make Me Think` | o assunto é o mesmo; só o nome muda |
| `frontend-web` | `publicar-web` | 2 vídeos (DevClub hospedagem, Adriana Saty portfólio+deploy), capa | "publicar de verdade" é o capstone |
| `backend-rest` | `api-rest` | 2 vídeos (Pedro Impulcetto: REST do zero + JWT), capa, livro `Node.js Design Patterns` | o bloco é renomeado, não dissolvido |

**Cuidado com a capa de `frontend-web`**: é `HTML_element_structure.svg`, que é
`html-css`. Já é herança de bloco, não duplicata — mas no destino novo
(`publicar-web`) seria uma capa errada. O mapa de herança tem de tratar capa
separadamente de vídeo: capa não viaja por renomeação de assunto, só quando o
assunto é o mesmo.

## Lacunas declaradas

- **Vídeo PT de `publicar-web`**: herda os 2 de `frontend-web` (DevClub,
  Adriana Saty), que é exatamente o assunto. Sem gap.
- **Vídeo EN de `api-rest`/`autenticacao-web`/`publicar-web`**: o atlas não tem
  equivalente EN curado ainda. Vou buscar CS50/fireship/Netlify para fechar; se
  não houver candidato com oEmbed conferido, declaro a lacuna em vez de chutar ID.

## Regra de capa

- Capa 16:9, Commons, PD/CC0, `credit` + `creditUrl`, `thumburl` da API verbatim.
- **100% única**: nenhuma capa pode repetir no atlas inteiro. Vou conferir
  contra `data/covers.json` antes de escolher.

## Ordem de aplicação

Pool de imagens primeiro (com pausas ≥6s e backoff de 429), depois os vídeos
(oEmbed), depois as leituras (já verificadas). Cada bloco fecha com o
`kyc_bloco_apply.py --dry` antes de gravar.