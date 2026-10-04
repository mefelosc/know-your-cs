# c14 — `javascript-dom` fechado (bloco 2 do Campo 3)

Segundo bloco do Campo 3, com o mesmo esquema do `html-css`: 5 arquivos em `notes/`,
`--dry` antes do apply, qids reusados do atlas. Fecha a dupla que resolve a
metade de um programa de interface: achar o nó, escutar o evento.

## O que entrou

| Peça | Situação |
|---|---|
| `c14-javascript-dom.article.pt.json` | 36 blocos, escrito do zero |
| `c14-javascript-dom.article.en.json` | 36 blocos, traduzido (paridade de tipos exata) |
| `c14-javascript-dom.quiz.pt.json` / `.en.json` | 10 questões, qids `jd-q1`…`jd-q10` |
| `c14-javascript-dom.meta.json` | `requires`/`depth`/`cover`/`videos`/`readings`/`books` + log de verificação |
| `c14-curriculum-fields.json` | entrada `javascript-dom` acrescentada ao sidecar (8 blocos) |

`requires: ["html-css", "funcoes"]` — a página semântica do bloco anterior mais
o `funcoes` do Campo 2, porque cada callback é uma função. É o que o precheck
`kyc_c14_precheck.py` já previa.

## A mesma classe de defeito de texto, segunda vez

Escrevi o rascunho e ele **veio com a corrupção de sempre**: `A息英文理` (CJK no
meio de frase), `úteis masLimited`, `mudaná de nó`, `é forgetar`, `relics de
1997`, `(3) iterate os itens`, `No \`app.js\`,faça` (vírgula colada), `escutador`.

A varredura por dicionário (token do rascunho subtraído do corpus de
`data/articles.pt.json`, filtro comprimento ≥6 e só minúsculas) pegou tudo em
uma passada. **Ela é barata e funciona: rodar antes de aplicar, sempre.** O
primeiro rascunho do `html-css` passou pelo mesmo teste e tinha 6 defeitos.

Um contratempo que vale registrar: corrigir por replace de string quebrava o
JSON, porque a substituição cruzava o fim da linha e comia a aspa de
fechamento (`JSONDecodeError: Invalid control character`). A correção que
funcionou foi **reescrever a frase inteira** e reparsear, em vez de trocar
fragmentos. E o `\n` procurado é um caractere real no arquivo, não a sequência
`\n`: por isso `raw.replace('grudar.\\n },', ...)` não casa e `raw.replace(
'grudar.\n },', ...)` casa.

## Fatos conferidos, e um descartado

| Fato | Fonte | Veredito |
|---|---|---|
| LiveScript → JavaScript, Netscape, Brendan Eich, 1995 | Wikipédia PT e EN | confirmado |
| ECMAScript padronizado em 1997 | Wikipédia PT e EN | confirmado |
| DOM padronizado pelo W3C, 1998 | Wikipédia PT (`Document_Object_Model`) | confirmado |
| Brendan Eich criou em **dez dias** | não achei nas duas wikipédias | **descartado** |

O "dez dias" é uma lenda repetida de tutorial em tutorial e **não está na fonte**.
A regra da casa diz para não afirmar o que não se verificou, então a `figures`
diz o que a Wikipédia diz: criou no Netscape em 1995, a partir do Scheme, e o
nome atual veio do posicionamento de mercado.

## Mídia

**Reuso em vez de troca.** O bloco já tinha dois vídeos PT do Curso em Vídeo
(`WWZX8RWLxIk` Introdução ao DOM, `wWnBB-mZIvY` Eventos DOM) e dois EN do
freeCodeCamp, todos sobre o assunto exato. Trocá-los por um "introdução ao
JavaScript" genérico seria pior. Ficaram na lista; o embed PT novo é
`Ptbk2af68e8` (Curso JavaScript #01), que não colide com nenhum deles.

Candidatos descartados antes de virar item:

- `CDaaMF2QVz8`, `qnWqecp4QsY`, `i_KXcwr7PYc`: oEmbed 200, mas canais amadores
  (a casa diz "PT evita canais amadores"; o mesmo critério vale para o EN).
- `W6NZfCO5SIk` e `hdI2bqOjy3c` (Traversy): disponíveis, mas o bloco já tem
  coisa melhor, então não entraram.
- Ids que chutei procurando a aula de DOM do Curso em Vídeo: `Pd_L0ti_7g`,
  `BS1guCsDpc`, `G5CWiVD0vV4`, `_Xq9nzp5lBM` → **404**. Não foram usados.

Duas armadilhas da curadoria:

- **Busca por "javascript engine" no Commons devolve rinocerontes.** Nashorn é
  um engine JavaScript, e a busca achou `Nashorn in Kubinka.jpg`. Filtrar por
  título antes de olhar a imagem.
- **A capa do bloco tinha lixo de rastreamento**:
  `...jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail`.
  A regra da casa é tirar o `?utm_...`; a capa nova vai sem eles (200 conferido).

Diagramas (ambos novos, hotlink, thumburl da API verbatim):

| Diagrama | Licença | Papel |
|---|---|---|
| `DOM-model.svg` | CC BY-SA 3.0 | a árvore: `document` → `html` → `head`/`body`, com os nós de texto |
| `Event bubbling.jpg` | CC BY-SA 4.0 | o clique subindo do `button` pelo `span` até o `div` |

O segundo é pequeno (371×232) e entra em largura natural: é um diagrama de
conceito, não de consulta, e a seta é a ideia inteira. Conferi contraste antes
(20,7:1) para não repetir o descarte do "Holy Grail" no `html-css`.

## Quiz

Qids `jd-q1`…`jd-q10` reusados, gabarito `[0,1,2,3,0,_,1,2,3]` **idêntico ao
atlas**, então a distribuição global segue em 25/25/25/25. Os 16 tells ficam
entre 0,955 e 1,112.

Um tell passou do limite na primeira versão (EN `jd-q8` em 1,190, porque a
opção correta era a mais longa). Corrigido equilibrando os quatro
comprimentos: 1,036. A lição da casa se confirmou de novo — **equilibre os 4,
não só encurte a correta**.

Verifiquei também que a `explanation` sustenta a opção marcada em todas as 8
múltiplas (a classe "gabarito na opção errada" que já pegou o `html-q8`).

## Consequência do conserto do renderer: o `**` voltou a ser legítimo

O `html-css` foi reescrito com `**` convertido para crase porque o renderer não
sabia o que fazer com negrito. Depois do `fix(richtext)`, **não há mais motivo
para converter**: este bloco usa `**` em prosa e os 12 `<strong>` aparecem
corretos na página.

O passinho que confirma isso sem subir navegador: rodar o mesmo trecho do
renderer em Node e ver `<strong class="font-semibold">` na saída.

## Gates

```
apply_curriculum   articles=296 rewritten=296 covers=296  dist=[1083,626,630,621]
lint_requires      OK — 296 blocos e 17 campos (P1–P8)
lint_articles_v3   v3=295 dívida=4 falhas=0
lint_didatica      ESCADA-OK javascript-dom (6 degraus, pt+en)
kyc_bloco_apply    OK (--dry e real)
npm test           147 passed (18 arquivos)
svelte-check       0 errors, 0 warnings
build              ok
```

FAQ no mesmo commit: 1.461 → **1.463** recursos, 551 → **553** websites (as 2
leituras MDN novas por idioma), palavras inalteradas em ~460 mil.

## Confirmação visual

Preview com progresso semeado (50 blocos): H1 "JavaScript e DOM: a página que
responde", 6 etapas, **68 `<code>`**, **12 `<strong>`**, **0 asteriscos
literais**. As 8 crases que sobram na página são do `buildsOn` e do
`explainPrompt`, que renderizam como texto puro fora do `richtext` — decisão
consciente, não defeito (eles são um resumo de uma linha, não prosa).

Diagrama do DOM conferido por visão: árvore completa com `document`, `html`,
`head`, `body`, `<title>`, `<h1>`, `<a href>`, três nós de texto, nenhum corte.
Scrollspy marcando a Etapa 2.

## Retomar daqui

Bloco 3 do Campo 3: `react-spa`, `requires: ["javascript-dom"]`, depth 3. O
desenho do plano (`c14-plano.md`) diz "estado explícito, interface derivada", e
o ponto que ele resolve é o que o verbete atual já avisa: parar de caçar
elemento por elemento na página.
