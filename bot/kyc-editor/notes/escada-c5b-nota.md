# escada-c5b — nota de entrega

Spec: `bot/kyc-editor/notes/escada-c5b.json`, os 9 blocos de arquivos, memória e IPC
do Campo 5 (Sistemas Operacionais): `protecao-isolamento`, `alocadores-malloc`,
`garbage-collection`, `copy-on-write-fork`, `ipc-sinais`, `chamadas-sistema`,
`drivers-modulos`, `disco-particoes`, `sistemas-arquivos`.

## Verificação (roda de verdade)

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c5b.json --dry --refs
```

Exit 0. 9 tópicos, 6 degraus cada, 54 títulos compostos pela régua (pt e en), paridade
pt/en em todos. As 6 linhas `nota ... fecho não contíguo` são esperadas: na metade
deste lote a `timeline` fica antes do último heading antigo, então os índices livres não
formam um bloco contíguo. O conteúdo dos degraus continua indo para antes do fecho,
como o próprio aplicador avisa.

Além do `--dry`, simulei a aplicação em memória com o próprio código do aplicador
(`validar` + `montar` + `_remap` + substituição, sem escrever em `data/`) e rodei, sobre
o resultado simulado, os dois linters:

- `tools/lint_articles_v3.py` (`check_topic`): 0 falhas nos 9 × 2 idiomas. É ele que
  cobra o scaffolding dos `keyTerms`, os >= 4 links wiki por bloco, headings em
  sequência, `lede` primeiro e `callout` por último.
- `tools/lint_didatica.py` (`auditar`): 0 falhas, nenhum subtítulo vazio e nenhuma
  referência "Etapa N"/"Step N" fora de 1..6 depois do remap.

| tópico | itens finais | reaproveitados | novos | headings no drop | degraus com texto novo |
|---|---|---|---|---|---|
| protecao-isolamento | 26 | 8 | 6 | 3 | 1, 3, 5, 6 |
| alocadores-malloc | 26 | 9 | 5 | 3 | 1, 5, 6 |
| garbage-collection | 26 | 8 | 6 | 3 | 1, 3, 5, 6 |
| copy-on-write-fork | 26 | 8 | 6 | 3 | 1, 3, 5, 6 |
| ipc-sinais | 30 | 13 | 5 | 6 | 1, 5, 6 |
| chamadas-sistema | 25 | 8 | 5 | 3 | 1, 5, 6 |
| drivers-modulos | 25 | 8 | 5 | 3 | 1, 5, 6 |
| disco-particoes | 25 | 8 | 5 | 3 | 1, 5, 6 |
| sistemas-arquivos | 31 | 15 | 4 | 5 | 1, 3, 5, 6 |

## Decisões que valem registro (para quem for aplicar)

1. **`ipc-sinais`: o par antigo (18 + 19) fica inteiro no degrau 6.** O fecho do bloco
   diz "Rode os três comandos da Etapa 6", e o remap vota por maioria o destino de cada
   etapa antiga: com o parágrafo de armadilhas em 5 e a lista de exercícios em 6, o voto
   empata e o callout passaria a apontar para a etapa errada. Os dois itens juntos fazem
   o remap 6→6 e a referência continua verdadeira. As armadilhas do bloco ganham degrau
   próprio (5) com texto novo.
2. **`sistemas-arquivos`: o índice 2 (tudo é arquivo mais Inode) vai para o degrau 2.**
   É o que faz o remap 1→2 valer: os dois textos reaproveitados que citam "Etapa 1"
   (as armadilhas e o gabarito do `stat`) apontam para o Inode, que passa a morar no
   degrau 2. No degrau 1 (história) ficam o parágrafo dos três nomes, Thompson, Ritchie
   e Tanenbaum, mais a história nova de FAT, FFS, ext e journaling.
3. **Degrau 4 sem eco da régua.** Em `chamadas-sistema` e `drivers-modulos` o `sub` não
   repete "onde isto se encaixa e para que serve", que já é o nome fixo do degrau; ficou
   "o que este contrato destrava" e "o kernel falando com o ferro".
4. **Nenhum nome de trilha inventado.** Onde o texto novo cita o campo, escreve só
   "Campo 5" (não aparece em nenhum texto novo deste lote, os vizinhos são citados por
   nome de bloco).

## Conteúdo novo (42 blocos, degraus 1/3/5/6)

- **protecao-isolamento**: 1 (Multics 1965, 80386 1985), 3 (ler `/proc/self/maps`, `pmap -x`,
  ASLR em duas execuções), 5 (segfault como bússola, W+X a esmo, ASLR não é muralha),
  6 (programa que imprime a região do literal e morre: `r--p`, endereço `0x402004`, exit 139).
- **alocadores-malloc**: 1 (do vetor fixo ao pedido na hora), 5 (`free` torto, `realloc`
  sem guardar, `free` não devolve ao SO), 6 (tabela do `malloc_usable_size`: 1→24, 25→40,
  100→104, 1024→1032 e a regra do cabeçalho de 8 bytes arredondado a 16).
- **garbage-collection**: 1 (Lisp 1959, McCarthy 1960, Minsky 1960, a pausa como problema),
  3 (`gc.get_count`, `gc.set_threshold`, `-Xlog:gc*`, `jcmd GC.heap_dump`), 5 (RSS não é
  vazamento, finalizador, heap maior alonga a pausa), 6 (200 mil ciclos: `gc.collect()`
  recolheu 199999 objetos em 19,1 ms no ensaio desta máquina).
- **copy-on-write-fork**: 1 (fork de 1969 que copiava o mundo, Mach e BSD nos anos 1980),
  3 (o placar do `smaps_rollup`, fork lento de banco), 5 (escrever antes do exec, overcommit,
  MAP_PRIVATE que não grava no arquivo), 6 (`Private_Dirty` do pai 204920 kB, do filho antes
  de escrever 40 kB e depois 204844 kB).
- **ipc-sinais**: 1 (pipe de 1973, Douglas McIlroy, sockets BSD, POSIX IPC, D-Bus),
  5 (sinal não é fila, handler só com funções seguras, SIGPIPE, memória compartilhada sem
  trava), 6 (fifo com nome: `prw-r--r--` de zero byte, `cat` imprime, `ss -x` mostra os
  sockets da máquina).
- **chamadas-sistema**: 1 (Unix de 1969, a instrução de syscall, `man` e POSIX 1988),
  5 (ignorar o retorno, short read, `close` esquecido, EINTR), 6 (`open` devolve o
  descritor 3, `read` e `write` devolvem 11 bytes, `close` devolve 0, arquivo ausente dá
  errno 2).
- **drivers-modulos**: 1 (driver migra para o kernel, Unix V7 1979, módulos em 1995,
  udev em 2003), 5 (`rmmod` ocupado, vermagic, rede não está em `/dev`, driver no kernel
  derruba a máquina), 6 (`ls -l /dev/null /dev/zero /dev/tty`: 1,3 e 1,5 e 5,0, com o par
  cruzado em `/sys/dev/char/1:3`).
- **disco-particoes**: 1 (IBM 350 de 1956, ST-506 de 1980, MBR 1983, GPT e UEFI, NVMe),
  5 (`/dev/sda` errado, backup da tabela, formatar não é particionar, setor 63),
  6 (start 2048 × 512 = 1048576 = 1 MiB exato; a segunda partição dá 1025 MiB).
- **sistemas-arquivos**: 1 (1969 e as décadas seguintes: FAT, FFS, ext2, ext3),
  3 (`ls -l`, `chmod`/`chown`, `mount | column -t`, `/etc/fstab`), 5 (`df -i` zero em
  btrfs, `mv` entre discos copia e apaga, tar de arquivo aberto), 6 (`stat -c 'nomes=%h
  inode=%i'`: `nomes=2` e Inode 23508 para os dois nomes ligados por `ln`, `nomes=1` e
  Inode 23509 para a cópia).

**Onde faltou material**: em nenhum tópico. Os degraus 1 e 5 foram os que mais exigiram
escrita nova, porque a história dos blocos vivia na `timeline` (que é fecho e não se toca)
e as armadilhas só existiam em dois blocos do lote. Números citados no degrau 6 vieram
de execução real nesta máquina (gcc e python3, tudo em `/tmp/escada-c5b`); `strace` e
`dmesg` não estão disponíveis aqui (primeiro ausente, segundo restrito), então o degrau 6
de `chamadas-sistema` conta a história pelos retornos impressos pelo próprio programa.

## Dois `keyTerms` que só existiam em heading antigo

O scaffolding do `lint_articles_v3` cobra cada termo do glossário no corpo das etapas.
Dois termos deste lote viviam apenas num heading que vai para o `drop`
("Marcação e varredura" em `garbage-collection` pt e "Módulos" em `drivers-modulos` pt);
os dois foram ensinados literalmente no texto novo (degrau 1 e degrau 5,
respectivamente). O lint simulado confirma: 0 falhas de scaffolding nos 9 blocos.

## Links

56 URLs novas distintas, todas HTTP 200 sem redirecionamento (urllib, User-Agent
próprio), pt em `pt.wikipedia.org` e en em `en.wikipedia.org`. Sem travessão na prosa
nova (conferido no próprio spec antes de gravar). Um título corrigido no caminho:
`Doug McIlroy` não existe em pt, o artigo é `Douglas McIlroy`.

## Aplicação

Nenhum dos 9 está hoje em `ESCADA_TOPICS`, então o `--force` não é necessário:

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c5b.json
```

O commit precisa somar os 9 nomes a `ESCADA_TOPICS` em `tools/lint_didatica.py`.
