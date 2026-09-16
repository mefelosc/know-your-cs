# escada-c0-b1 — nota de entrega

Spec: `bot/kyc-editor/notes/escada-c0-b1.json` (6 tópicos do c0, lote 1):
`historia-da-computacao`, `babbage-ada-motores`, `von-neumann-modelo`,
`transistor-moore`, `era-mainframe-pc`, `unix-c-historia`.

## Verificação

O `--dry` do `kyc_escada.py` não chega ao fim na revisão `0a33e31` por defeito do
aplicador (linha 142), não do spec. O defeito e o conserto estão em
`escada-toolfix.md` (lote b3); o diff vale igual para este lote.

Rodei o `--dry` numa cópia do aplicador em `/tmp` com aquele conserto de 3 linhas:
passa nos 6 tópicos, 6 degraus cada, títulos compostos pela régua em pt e en,
fecho canônico intacto. Também chamei `validar()` + `montar()` do módulo original
(importado direto, sem escrever no repo) e comparei os tipos montados a partir dos
blocos pt e dos blocos en: paridade ok nos 6.

Neste lote os 6 blocos têm `timeline` no fecho, então o segundo defeito do tool
(fecho sem `timeline`) não aparece aqui.

## Links novos

27 URLs distintas, todas HTTP 200 (urllib, User-Agent próprio), pt em
`pt.wikipedia.org` e en em `en.wikipedia.org`. Sem travessão na prosa nova.

## Aplicação

Depois do conserto do tool e de marcar os 6 tópicos em `ESCADA_TOPICS`:

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c0-b1.json
```
