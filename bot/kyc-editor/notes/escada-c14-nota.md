# escada-c14 — nota de entrega

Spec: `bot/kyc-editor/notes/escada-c14.json`, campo **c14 (Aplicações web)**, 7 blocos:
`html-css`, `javascript-dom`, `react-spa`, `frontend-web`, `backend-rest`,
`docker-compose`, `hci-ux`.

## Verificação

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c14.json --dry --refs
```

Passa nos 7 tópicos (exit 0), 6 degraus na régua em pt e en, paridade de tipos pt/en.
Além do `--dry`, importei `validar()` + `montar()` do próprio aplicador (sem escrever em
`data/`) e rodei `lint_articles_v3.check_topic` no bloco montado: zero erro nos 14 blocos,
todos os `keyTerms` continuam ensinados antes do glossário.

## Conteúdo novo (18 itens, reaproveitamento por índice no resto)

| tópico | degraus com texto novo | o que faltava |
|---|---|---|
| html-css | 6 | lista ordenada de exemplo guiado (montar a página e conferir com o `<style>` comentado) |
| javascript-dom | 1 | a história não existia no corpo do bloco, só na timeline |
| react-spa | 1 | idem: história só na timeline (formulário lento do Facebook, 2013) |
| frontend-web | 1, 5, 6 | história do ofício (terminal burro → API → celular), armadilhas próprias do bloco e passo a passo do Lighthouse |
| backend-rest | 1, 4 | história da API (XML/SOAP → REST → JSON → OpenAPI) e o mapa dos vizinhos do campo |
| docker-compose | 4 | só o mapa: como o bloco encosta em backend, deploy e orquestração |
| hci-ux | nenhum | o bloco já tinha os seis degraus em conteúdo existente |

`frontend-web` e `docker-compose` não têm `lede`/fecho mexidos; a `timeline` do
`frontend-web` mora no meio do bloco (índice 7), então o aplicador imprime a nota
"fecho não contíguo" e a realoca para antes do `keyTerms`. Nada é perdido.

## Links novos

22 URLs distintas, todas HTTP 200 (urllib, User-Agent próprio), pt em `pt.wikipedia.org`
e en em `en.wikipedia.org`. Sem travessão na prosa nova.

## Prévia do remap (o que o aplicador reescreve)

- `react-spa`: `Etapa 3` e `Etapa 6` da prosa ficam corretos.
- `frontend-web`: `Etapa 2` do callout vira `Etapa 3` e continua correto.
- `html-css`, `javascript-dom`, `hci-ux`: o antigo degrau 6 (armadilhas + exemplo) se
  parte em 5 e 6, a maioria do conteúdo fica no 5, então o `Etapa 6` do callout vira
  `Etapa 5`. É o mesmo comportamento aceito no lote do c0: a frase continua apontando
  para um degrau que existe, mas o exemplo guiado mora no 6.

## Aplicação

Depois de marcar os 7 tópicos em `ESCADA_TOPICS` (`tools/lint_didatica.py`):

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c14.json
```
