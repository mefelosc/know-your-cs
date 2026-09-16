# Plano — nova área "Gráficos e interação" (5 blocos), aguardando o aval do dono

## Por que
A régua tripla (OSSU + roadmap.sh + ACM CS2023, decisão de 14/09) aponta **GIT —
Graphics and Interactive Techniques** como a única área ACM com **zero blocos** no
mapa. É o P0 que sobrou da fila da maratona 14 (o de matemática do zero foi feito em
15/09/2026, com 6 blocos novos no Campo 0).

## O que eu criaria
Cinco blocos, cada um no modelo de verbete do projeto (lede → história → timeline 4 →
contexto → uso → exemplos → conceitos-chave → vídeo → callout de estudo), nos dois
idiomas, com quiz de 10 questões, capa em domínio público, dois vídeos por idioma
verificados por oEmbed, duas leituras vivas e um livro:

| id | título | recorte |
|---|---|---|
| `graficos-rasterizacao` | Rasterização: a imagem como grade | pixel, amostragem, linha e triângulo, antialias, framebuffer |
| `graficos-pipeline-3d` | Pipeline 3D: da cena ao pixel | modelo, câmera, projeção, recorte, profundidade, z-buffer |
| `ray-tracing` | Ray tracing: seguir o raio ao contrário | interseção raio-objeto, sombra, reflexão, aceleradores (BVH) |
| `shaders-webgl` | Shaders e WebGL: programar a placa | vertex/fragment, GLSL, GPU como data-parallel, primeira demo |
| `animacao-interpolacao` | Animação e interpolação | keyframes, easing, física simples, delta time, quadro × tempo |

## Onde entraria
Campo novo **"Gráficos e interação"**, posicionado **depois do Campo 14 (Aplicadas)
e antes do Campo 16 (Fluência)**, que continua sendo o campo de fechamento
(`papel: 'final'`). Consequências mecânicas, todas em arquivos já mapeados:

1. `src/lib/fields.ts`: nova entrada (id `c17`, nome "Campo N — Gráficos e interação",
   tagline e descrição nos dois idiomas) **e renumerar o nome do campo de fechamento**
   ("Campo 16 — Fluência" vira "Campo 17 — Fluência"). O número mostrado no site é
   texto do nome, não índice, então a renumeração é explícita e revisável no diff.
2. `data/curriculum.{pt,en}.json`: nova área com os 5 blocos (via
   `bot/kyc-editor/tools/kyc_field_sync.py`, que já faz ordem + `blockIds` + trilhas).
3. `src/lib/trilhas.ts`: seção do campo novo (2 a 3 categorias por assunto:
   "Rasterizar e projetar", "Iluminar de verdade" e "Animar no tempo").
4. `data/requires.json`: cadeia natural (rasterização → pipeline 3D → ray tracing →
   shaders; animação depois de pipeline), com `depth` 2 a 4 e `buildsOn` explicando
   a herança, como manda a lei P1–P8.
5. Blocos em si: `bot/kyc-editor/tools/kyc_add_block.py` (já valida oEmbed de vídeo,
   o gabarito 14–40% por letra e o tell < 1,45 antes de gravar) e `kyc_figures.py`
   para os atores (Ada, Sutherland, Catmull, Cook, Torrance, Blinn, Kay, Pixar...).
6. `src/lib/faq.ts`: nada muda de estrutura; só os números (o teste novo
   `faq.dados.test.ts` cobra a atualização, que é obrigatória porque blocos e questões
   entram na conta).

## Custo estimado
Uma madrugada de trabalho (a maratona 15 criou 14 blocos em ~75 min com essa mesma
ferramenta; estes 5 são mais densos, com matemática e código de GPU). Um commit por
bloco, todos verdes, mais o commit de estrutura do campo.

## O que eu preciso do dono
Um "pode" (ou um recorte diferente: entrar como subcampo do 14, junto de mobile e
jogos, se você preferir "Aplicações e plataformas" em vez de um campo próprio).
