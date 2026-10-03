# c14 — contrato dos rascunhos (rodada 20)

Válido para os 8 blocos do Campo 3. Um bloco = 1 unidade de trabalho, fecha com
gates verdes. Ver `c14-plano.md` para a ordem e os pré-requisitos, e
`c14-pesquisa-ordem.md` para de onde veio a ordem.

## Os 5 arquivos por bloco, em `bot/kyc-editor/notes/`

Prefixo `c14-`. Nenhum escritor commita: escreve os 5 e para.

1. `c14-<id>.article.pt.json` — verbete PT (lista de blocos, ver "forma")
2. `c14-<id>.article.en.json` — verbete EN, **traduzido**, não copiado
3. `c14-<id>.quiz.pt.json` — 10 questões
4. `c14-<id>.quiz.en.json` — mesmas 10, mesmos `id` na mesma ordem, mesmo `correctIndex`
5. `c14-<id>.meta.json` — `{requires, depth, why, explainPrompt, buildsOn}` por idioma

## A escada: 6 degraus, mesmo nome e ordem nos dois idiomas

Subtítulo depois dos dois-pontos é livre (`Etapa N — {nome}: {subtítulo}` /
`Step N — {nome}: {subtitle}`). A régua oficial é `tools/lint_didatica.py`.

1. `A história primeiro` / `History first`
2. `Por dentro` / `How it works`
3. `Na prática` / `In practice`
4. `Onde isto se encaixa e para que serve` / `Where this fits and what it is for`
5. `Armadilhas clássicas` / `Classic traps`
6. `Exemplo guiado` / `Guided example`

## Forma do verbete (o que existe hoje, não invente esquema novo)

`data/articles.{pt,en}.json` é `id -> lista de blocos`. Cada bloco tem `type` e
o campo do texto (`text` para prosa, `code` para código). Tipos em uso: `lede`,
`heading`, `paragraph`, `list`, `code`, `image`, `timeline`, `figures`,
`keyTerms`, `video`, `callout`. **Leia um artigo real antes de escrever** (o
`regex` do c2 é a referência).

Regras de estrutura que os gates cobrem:

- 6 headings de escada, na ordem, com subtítulo.
- `timeline`: **4 itens** é o padrão da casa (o lint exige ordem cronológica e
  média de `text` ≥ 60 chars; 5 itens também passa, como no `html-css` atual).
- `keyTerms`: o lint exige **entre 3 e 8 itens**; o padrão da casa é 5. E cada
  `term` precisa aparecer **literal** no texto antes do glossário
  (`lint_articles_v3`). Termo com parêntese ou sigla expandida falha: escreva a
  frase que ensina o termo no degrau certo.
- `figures`: **mínimo 3 itens**, cada `name` com link wiki no idioma certo.
- **Zero retratos.** Só objeto, diagrama, documento.
- PT com **≥4 links wiki** (`pt.wikipedia.org`); EN com `en.wikipedia.org`.
- O bloco `video` do artigo **nunca** repete nas listas `videos` do bloco.

## Quiz: 10 questões, 3 partes

`Fundamentos → Aplicação → Armadilhas`. Cada bloco: 8 `multiple` + 1
`ordering` + 1 `match` (o padrão do c2). 4 opções únicas, distratores plausíveis
da mesma categoria (números vizinhos, conceitos adjacentes, confusões reais).
`explanation` **sempre** preenchida e tem de sustentar a opção marcada.

**Tell**: `len(correta) / média(len(distratas)) ≤ 1.15` **nos dois idiomas**. Se a
correta for a mais longa, ela entrega a resposta. Equilibre os 4 comprimentos em
vez de só encurtar a correta. A razão difere por idioma: se uma passar, a outra
passa.

**Gabarito**: `correctIndex` é **lei** — mesma posição pt/en, e a rotação do
bloco se mantém. Ao trocar os TEXTOS das opções, a correta reescrita tem de cair
exatamente no índice que está gravado. Nunca "correta primeiro".

`ordering`: `items` = ordem correta (embaralha com seed do `qid`).
`match`: `pairs` com `id`.

## Prosa

- PT-BR primeiro, EN traduzido (não copiado).
- **Sem travessão de IA** (`—`) em prosa. Preservam-se `Etapa N —`, `Campo N —`,
  intervalos e créditos.
- Sem parêntese aninhado fora de código, sem `, ,`, sem ` —,`.
- Código inline com crase; nomes de arquivo, identificadores e rótulos de saída
  **traduzidos por idioma**. Dado de exemplo com hash no comentário **não** se
  traduz (invalida o gabarito).
- Frases curtas, exemplo concreto antes da definição, tom de colega de área.
- Sem "Em resumo", sem enumeração mecânica, sem voz de manual.
- "Campo N" é a **posição** em `src/lib/fields.ts`: c14 = **Campo 3**, c3 = 4,
  c4 = 5. Nunca o sufixo do id.

## Fatos

Nome, data, versão e URL só com fonte verificada. Quando não tiver, generalize
no nível verificável. **Nunca invente citação.** Ano, RFC, número de versão e
nomes próprios: confira um por um contra a fonte.

## Recursos (por bloco, por idioma)

- 2 vídeos + 2 leituras + 1 livro, cada um com `desc` (> 10 chars) explicando
  **por que** o recurso vale o tempo.
- Vídeo PT = brasileiro bem produzido (UNIVESP, Curso em Vídeo, Bóson, Manual do
  Mundo, Ciência Todo Dia). EN = CS50, MIT OCW, 3B1B, freeCodeCamp.
- Todo ID do YouTube conferido por oEmbed (título + autor). Toda URL nova com
  HTTP 200 e User-Agent de browser. Nunca baixar binário para o git.
- **URL única no atlas inteiro** para leitura.
- Capa 16:9 do Commons, PD/CC0, com `credit` + `creditUrl`, usando a `thumburl`
  da API verbatim.

## Autochecagem (obrigatória, colada na resposta)

Cada escritor roda, e a resposta **inclui a saída**:

```bash
python3 bot/kyc-editor/tools/kyc_bloco_apply.py c14-<id> --dry
python3 tools/lint_articles_v3.py <id>
python3 tools/lint_didatica.py <id>
```

O `--dry` pega forma errada na origem. Se qualquer um reprovar, conserta e roda
de novo — não entrega reprovado.

Além dos lints, roda estas duas varreduras no seu bloco (elas pegam coisas que
o lint não pega):

```bash
# mojibake: caractere de substituição (U+FFFD) e mojibake de utf-8 lido como latin-1
grep -n $'\ufffd\|\xc3\x83\|\xe2\x80\x9c' <arquivo>

# travessão de IA em prosa, preservando Etapa N — / Campo N — / intervalos
python3 - <<'EOF'
import json, re, sys
art = json.load(open('data/articles.pt.json'))['<id>']
CANON = re.compile(r'(Etapa\s+\d+\s+—|Campo\s+\d+[AB]?\s+—|\d\s*[–—-]\s*\d)')
n = 0
for b in art:
    if b.get('type') in ('paragraph', 'list', 'callout', 'lede'):
        t = CANON.sub('C', re.sub(r'`[^`]*`', 'CODE', b.get('text') or ''))
        for m in re.finditer('—', t):
            print('  TRAVESSÃO:', t[max(0,m.start()-50):m.start()+50]); n += 1
print(f'  {n} ocorrência(s)')
EOF
```