# Receita: colocar um bloco na escada de 6 degraus

Documento para quem escreve **specs** de reestruturação. O modelo pronto é o bloco `o-que-e-computacao` (commit `f8416a3`): leia-o antes de começar.

## A escada (nome fixo, ordem fixa, nos dois idiomas)

| # | pt | en | Papel |
|---|---|---|---|
| 1 | `A história primeiro: {sub}` | `History first: {sub}` | Por que isto existe, que aperto resolveu |
| 2 | `Por dentro: {sub}` | `How it works: {sub}` | O mecanismo, o conceito, como funciona |
| 3 | `Na prática: {sub}` | `In practice: {sub}` | Uso real, comandos, ferramentas |
| 4 | `Onde isto se encaixa e para que serve: {sub}` | `Where this fits and what it is for: {sub}` | O mapa, os vizinhos, a utilidade |
| 5 | `Armadilhas clássicas: {sub}` | `Classic traps: {sub}` | Onde o iniciante escorrega |
| 6 | `Exemplo guiado: {sub}` | `Guided example: {sub}` | Fazer junto, passo a passo |

Você **não escreve títulos de etapa**: o aplicador compõe `Etapa N — {nome}: {sub}`. Você decide só o `sub`, que é o que dá especificidade ao bloco.

## O spec

```json
{
  "<topic>": {
    "pt": {
      "steps": [
        {"sub": "da pedra ao símbolo", "elements": [2, 3], "novos": [{"type": "paragraph", "text": "..."}]},
        {"sub": "seguir regras sobre símbolos", "elements": [5, 6, 7], "novos": []},
        {"sub": "computar sem computador", "elements": [], "novos": [{"type": "paragraph", "text": "..."}]},
        {"sub": "as grandes áreas do mapa", "elements": [9, 10], "novos": []},
        {"sub": "computação não é programar", "elements": [12], "novos": [{"type": "paragraph", "text": "..."}]},
        {"sub": "ordenar um baralho", "elements": [], "novos": [{"type": "paragraph", "text": "..."}, {"type": "list", "ordered": true, "items": ["...", "..."]}]}
      ],
      "drop": [1, 4, 8, 11]
    },
    "en": { "steps": [ ... mesmas decisões, textos em inglês ... ], "drop": [1, 4, 8, 11] }
  }
}
```

Regras do spec:

- **6 degraus**, na ordem, com `sub` preenchido em pt e en.
- `elements` são **índices de itens que já existem** no bloco (`paragraph`, `list`, `image`), do arquivo `data/articles.pt.json` (a numeração de `en` é a mesma).
- **Headings antigos nunca entram em `elements`**: vão em `drop`. O título novo é composto pela régua.
- O `lede` (índice 0) e o fecho (`timeline`, `keyTerms`, `figures`, `video`, `callout`) **não se toca**: não entram em `elements` nem em `drop`.
- `novos` é o conteúdo que você escreve (só o que falta). Pode ser `paragraph`, `list` (com `ordered` quando for passo a passo), `image` ou `code`.
- **Não reescreva o que já existe**: reaproveite por índice. O valor está em dar ordem e nome, não em trocar o texto.
- `en` repete as mesmas decisões de estrutura, com texto em inglês (tradução, não cópia).

## O que o conteúdo novo precisa ter

- Voz do projeto: frases curtas, exemplo concreto antes da definição, tom de colega. **Nada de travessão (—) no meio da prosa.**
- Links de Wikipédia quando a pessoa, o conceito ou a ferramenta merecer: `pt.wikipedia.org` no pt, `en.wikipedia.org` no en. **Verifique cada link novo com HTTP 200** (`curl -sI` ou urllib) antes de gravar.
- `Exemplo guiado` é o degrau mais valioso: um passo a passo que se possa executar mentalmente, terminando numa verificação.
- Se o assunto realmente não render conteúdo para um degrau, ele fica **curto, mas existe** (nunca fundir dois degraus, nunca omitir).

## Como verificar antes de entregar

O aplicador roda em modo seco, lendo os dados de verdade e sem escrever nada:

```bash
cd /home/felos/projects/foss/know-your-cs
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/<seu-spec>.json --dry
```

Ele imprime os 6 títulos compostos e a sequência de blocos. **Só entregue quando o `--dry` passar** nos seus tópicos, com 6 degraus e paridade pt/en. Ele recusa: número de degraus diferente de 6, `sub` vazio, índice repetido, heading antigo dentro de `elements`, `lede`/fecho mexidos e paridade quebrada entre pt e en.

## Limites

- Escreva **só** em `bot/kyc-editor/notes/`. Não toque em `data/`, não rode `npm`, não commite: quem aplica e commita é o professor.
- Um spec por lote, com todos os tópicos do seu lote dentro.
