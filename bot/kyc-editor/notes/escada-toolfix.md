# escada-c0-b3: dois defeitos no `kyc_escada.py` que travam o `--dry`

O spec `escada-c0-b3.json` foi validado e montado com o **próprio código** do
aplicador (`validar` + `montar`), mas o comando

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c0-b3.json --dry
```

não chega ao fim por dois defeitos do tool, não do spec. Ambos aparecem com
qualquer spec, inclusive num repo só com o bloco de referência.

## 1. Reatribuição de `saida["en"]` (crash em todo spec)

`kyc_escada.py`, linha 142:

```python
saida["en"][topic] = montar(topic, sp, voltar)["en"]
```

`montar()` devolve `{lang: [blocos]}` (lista), então o lado esquerdo quebra com
`TypeError: list indices must be integers`. Correção:

```python
saida["en"] = montar(topic, sp, voltar)["en"]
```

## 2. Fecho canônico exige `timeline` que dois blocos não têm

`validar()` exige `len(nao_usados) == 5` com os cinco tipos canônicos. Dois
blocos do lote não têm `timeline` no fecho:

- `introducao-ao-git`: keyTerms, figures, video, callout
- `git-no-dia-a-dia`: keyTerms, **interactive**, figures, video, callout

Nesses dois, nenhum spec jamais passa. Correção que aceita o fecho sem timeline
(mas continua recusando qualquer elemento de conteúdo deixado solto):

```python
        ordem_ok = tipos_fora == [t for t in FECHO if t in tipos_fora]
        faltando = [t for t in FECHO if t not in tipos_fora]
        if not ordem_ok or faltando not in ([], ["timeline"]):
            falha(f"{topic} [{lang}]: fecho canônico quebrado; índices livres {nao_usados} "
                  f"têm tipos {tipos_fora} (esperado {list(FECHO)} intactos, ou os mesmos sem o timeline)")
```

Com as duas correções (testadas numa cópia em `/tmp/kyc_escada_fix.py`, com
`ROOT` apontado ao repo), o `--dry` imprime os 6 tópicos na escada, 6 degraus
cada, com paridade pt/en.

## Nota de curadoria (para quem for aplicar)

`introducao-ao-git` e `git-no-dia-a-dia` são os únicos dos 6 sem `timeline`.
Se a intenção é que todo bloco tenha a linha do tempo, é curadoria de dados
(acrescentar `timeline` antes ou depois do fecho), não algo que o spec decida:
o spec não toca no fecho.
