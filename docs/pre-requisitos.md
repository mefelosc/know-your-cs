# Política de pré-requisitos e faixas (a lei da jornada)

Todo bloco e todo campo obedecem a estas regras. Elas são **fiscalizadas
automaticamente**: `npm test` (via `src/lib/requires-policy.test.ts`) e
`python3 tools/lint_requires.py`. Violação = build vermelho.

Objetivo: **básico no começo, intermediário no meio, avançado no fim** — sempre.
Quando você propõe conteúdo novo, o lugar dele é consequência destas regras,
não uma decisão solta.

---

## 1. As três faixas

| Faixa | Nome | O que significa | Profundidade de grafo |
|---|---|---|---|
| **1** | Fundamento | dá para começar aqui hoje; nada é exigido antes | 0–2 elos |
| **2** | Intermediário | exige fundamentos; é o núcleo do curso | 3–7 elos |
| **3** | Avançado | exige núcleo; especialização e produção | ≥ 8 elos |

**Profundidade** = número de elos de pré-requisito até uma raiz.
Se `A requer B` e `B requer C`, então `C` tem profundidade 0, `B` 1 e `A` 2.

O campo `depth` de cada bloco (1 Fácil → 4 Hardcore, §6 do projeto) é a
**dificuldade percebida** e continua sendo curado à mão; a faixa acima é
**derivada do grafo** e é ela que ordena a jornada.

---

## 2. As regras

### Por bloco

- **P1 — Todo bloco tem lugar.** Todo bloco de faixa ≥ 2 precisa de **pelo menos
  1 pré-requisito**. Bloco sem pré-requisito só é permitido como **abertura de
  campo** (é a porta de entrada da área) ou no primeiro campo da jornada.
- **P2 — No máximo 3 pais.** Ninguém precisa de mais que isso para estar no lugar.
- **P3 — Nunca depender do mais avançado.** O pai tem faixa ≤ a do filho.
  Se `A requer B`, `B` não pode ser mais avançado que `A`.
- **P4 — Pai vem antes.** O pai está em campo **anterior** ou no mesmo campo —
  nunca num campo que o aluno ainda não abriu.
- **P5 — Sem ciclo.** O grafo é acíclico (nenhum bloco é pré-requisito de si mesmo,
  nem por caminho longo).
- **P6 — Dentro do campo, o básico vem primeiro.** Nenhum bloco de faixa 1 pode
  aparecer depois de um bloco de faixa 3 dentro do mesmo campo (inversão grave).

### Por campo

- **P7 — A escada das faixas.** A faixa de um campo (a maior faixa entre os seus
  blocos) **não pode cair** ao longo da jornada: fundamento → intermediário →
  avançado, nessa ordem.
- **P8 — Uma porta por campo.** Cada campo tem no máximo **uma** raiz (bloco sem
  pré-requisito), e ela é o primeiro bloco do campo.

### Exceções declaradas

Campos com papel especial ficam registrados em `src/lib/fields.ts`:

- `papel: 'rampa'` — o campo de entrada (C0). Pode ter várias raízes e faixa baixa.
- `papel: 'final'` — o campo de fechamento (C15, carreira/ética). Sempre por último;
  não participa da escada de faixas.

---

## 3. A rampa do Campo 0

O Campo 0 é **pré-código**, não um curso universitário comprimido. A ordem
canônica é:

```text
história → método → inglês técnico → computação → aritmética →
representação → máquina → programa → lógica → pensamento computacional →
bancada/terminal → Git básico → pesquisa eficaz → comunidade
```

O inglês técnico sobe para logo depois do método (é com ele que o aluno lê o
manual enquanto monta a bancada) e a pesquisa eficaz fica depois do Git, quando
já existe repositório para registrar o que a dúvida encontrou.

Ele estabelece o mapa, a representação, o vocabulário de máquina, a bancada
mínima e o método de recuperação. Python, depuração e testes são o primeiro
código real e ficam no Campo 2. A régua é `requires` para a próxima tarefa
concreta; `buildsOn` registra a continuação conceitual e não cria um gate.

Ao editar a rampa, atualize nesta ordem:

```bash
python3 tools/apply_curriculum.py
python3 tools/split_curriculum.py
python3 tools/lint_requires.py --ladder
npm test
npm run check
npm run build
```

`data/curriculum.*.json`, `src/lib/dados/index.*.json` e os payloads em
`static/dados/t/` são derivados. O texto-fonte fica em
`data/articles.*.json`, `data/quiz-v2.*.json`, `data/videos.*.json` e
`data/covers.json`; `src/lib/fields.ts` e `src/lib/trilhas.ts` são a ordem de
runtime e devem refletir a mesma sequência.



1. Escreva o bloco e escolha **1 a 3 pais** — os blocos cujo conteúdo o novo usa.
   Sem pai declarado, ele não tem lugar e a fiscalização reprova.
2. Rode:

   ```bash
   python3 tools/lint_requires.py --novo <id-do-pai> [<id-do-pai> ...]
   ```

   A saída diz a **faixa** resultante e **em qual campo** o bloco deve ficar
   (o campo do pai mais avançado).
3. Se o bloco for a **abertura** de um campo novo, ele pode nascer sem pai —
   mas será a única raiz daquele campo, e o campo inteiro precisará respeitar a
   escada das faixas (P7).

## 4. Consultas úteis

```bash
python3 tools/lint_requires.py            # fiscaliza tudo (mesma checagem do npm test)
python3 tools/lint_requires.py --onde big-o
python3 tools/lint_requires.py --ladder    # mostra a escada de faixas dos campos
```

## 5. Ao mudar campos

Mover blocos entre campos exige rodar a fiscalização depois: P4 (pai em campo
anterior) e P7 (escada de faixas) são as que mais quebram. A prova de integridade obrigatória é: **250 blocos, mesmos ids, paridade pt/en idêntica**.
