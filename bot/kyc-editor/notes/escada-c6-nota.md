# escada-c6 — nota de entrega

Spec: `bot/kyc-editor/notes/escada-c6.json`, os 10 blocos do campo c6 (Redes, exibido
como **Campo 8 — Redes** em `src/lib/fields.ts`): `modelos-osi`, `redes-http`,
`ip-subredes`, `roteamento-bgp`, `redes-tcp-dns`, `tcp-udp`, `tls-certificados`,
`websocket-grpc`, `sockets-pratica`, `cdn-edge`.

## Verificação

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c6.json --dry --refs
```

Exit 0. 10 tópicos, 6 degraus em pt e en, 60 títulos compostos pela régua, paridade
pt/en de itens em todos. Duas linhas `nota ... fecho não contíguo`, ambas esperadas:

- `redes-http`: o `svg` do modelo OSI (índice 25) mora dentro do fecho alfabético, e
  `svg` não está em `FECHO_TIPOS`, então ele vai no degrau 4 (onde é o mapa do bloco).
- `redes-tcp-dns`: o `interactive` do aperto de mão (índice 23) tem o mesmo problema e
  vai no degrau 3 (Na prática).

Já era assim nos lotes do c1 e do c14: é curadoria do tool (somar `svg` e `interactive`
a `FECHO_TIPOS`), não decisão do spec. Nada é perdido, o conteúdo só sobe para antes do
fecho.

Além do `--dry`, simulei a aplicação com o próprio código do aplicador (`validar`,
`montar`, `_remap` e a substituição de "Etapa N") em memória, sem escrever em `data/`, e
rodei por cima:

- `tools/lint_articles_v3.py` (`check_topic`): **0 falhas** nos 10 tópicos × 2 idiomas
  (headings na escada, sequência 1..6, `keyTerms` ensinados antes do glossário, ≥4 links
  wiki do idioma certo, timeline com ordem cronológica).
- `tools/lint_didatica.py` (`auditar`): `ok=True` nos 20 casos, 6 rótulos da régua em
  ordem, nenhum heading fora do padrão, nenhuma referência "Etapa N"/"Step N" fora de
  1..6.
- Script de conferência: todo `keyTerms` aparece literalmente na prosa antes do
  glossário, em pt e em en.

| tópico | itens finais | novos | drop |
|---|---|---|---|
| modelos-osi | 27 | 4 | 6 |
| redes-http | 30 | 2 | 6 |
| ip-subredes | 29 | 3 | 6 |
| roteamento-bgp | 27 | 3 | 6 |
| redes-tcp-dns | 30 | 3 | 5 |
| tcp-udp | 28 | 3 | 7 |
| tls-certificados | 28 | 2 | 6 |
| websocket-grpc | 25 | 2 | 6 |
| sockets-pratica | 28 | 3 | 6 |
| cdn-edge | 27 | 3 | 6 |

## Conteúdo novo (28 itens, o resto é reaproveitamento por índice)

O padrão do lote: o degrau 3 ganha o parágrafo de "Na prática" com as ferramentas do dia
(quase nenhum bloco do c6 tinha esse degrau explícito) e o degrau 6 ganha a conferência
com comando e saída esperada, como o brief pediu.

| tópico | degraus com texto novo | o que faltava |
|---|---|---|
| modelos-osi | 3, 4, 6 | ferramentas (`curl -v`, `dig`/`getent`, `ss`, Wireshark/tcpdump); o mapa do campo nomeando os vizinhos; a conferência da dissecação da URL |
| redes-http | 3, 6 | leitura de cabeçalho com `curl -i` e o DevTools; os quatro marcos do `curl -v` e o teste de `-H` |
| ip-subredes | 1, 3, 6 | a história só existia na timeline (classes desperdiçando bloco, CIDR 1993, privados com NAT 1996); `ip -br addr`/`ip route`; o fatiamento conferido com `ipaddress` |
| roteamento-bgp | 3, 4, 6 | a tabela de verdade (`ip route`, observatórios, `whois`); o mapa dos vizinhos; `ip route get` + `mtr`/`traceroute` |
| redes-tcp-dns | 1, 3, 6 | a história só existia na timeline (HOSTS.TXT no SRI, Mockapetris 1983); `dig`/`ss -tnp`; a escada `dig +trace` e a conexão em `ESTAB` |
| tcp-udp | 3, 6 | `ss -tan` contra `ss -uan`, `dig` por UDP e por TCP; a mesma pergunta nos dois transportes com `curl -w`, `rtt` e `retrans` |
| tls-certificados | 3, 6 | `openssl s_client` + `curl -v`, Let's Encrypt e a validade de 90 dias; a conferência do emissor, da janela e do `Verify return code` |
| websocket-grpc | 3, 6 | o teste do upgrade sem navegador e o que proxy/balanceador fazem com ele; `curl` do `101`, `Sec-WebSocket-Accept`, `ss -tlnp` |
| sockets-pratica | 3, 6 | `ss -tlnp`/`ss -tnp` antes e depois de conectar; o eco inteiro no terminal, `TIME-WAIT` e a porta ocupada |
| cdn-edge | 3, 6 | `curl -sI` com `age:`/`x-cache:` e o `-w` de IP e tempo; a idade da cópia, o contraste com um site sem filial e o anycast |

## Comandos: o que foi executado de verdade nesta máquina

Não escrevi "saída esperada" de cabeça. Rodei os comandos e ajustei o texto onde a
realidade discordou do rascunho:

- `curl -v -o /dev/null https://www.wikipedia.org` → `> GET / HTTP/2`, `< HTTP/2 200`,
  `< content-type: text/html`. **Atenção**: a linha de conexão muda de forma com a
  versão (`*   Trying <ip>:443...` no curl 8.22 daqui, `Connected to ... port 443` nas
  antigas), então o texto cita as duas. E `pt.wikipedia.org` e `en.wikipedia.org` na
  raiz respondem **301**, não 200: os exemplos de `curl` usam `www.wikipedia.org`.
- `curl -sI https://www.wikipedia.org | grep -i -E '^age:|^x-cache:|^cache-control:'` →
  as três linhas (`age: 14597`, `x-cache: cp7010 hit`). O contraste ficou melhor com
  `curl -sI https://info.cern.ch | grep -i -E '^age:|^x-cache:'`, que **não imprime
  nada** (site sem CDN na frente).
- `echo | openssl s_client -connect wikipedia.org:443 -servername wikipedia.org` →
  `issuer=C=US, O=Let's Encrypt, CN=YE2`, `notBefore`/`notAfter` e, no fim,
  `Verify return code: 0 (ok)`. O `curl -v` do 8.22 imprime
  `SSL certificate verified via OpenSSL`, não `SSL certificate verify ok`: o texto cita
  as duas formas.
- `ip -br addr`, `ip route`, `ip route get 10.9.9.9` → terminam em
  `via 192.168.24.1 dev wlp9s0 src 192.168.24.8 uid 1000`; o texto fala de
  `via <gateway> dev <interface> src <seu IP>`.
- `mtr -n -c 2 1.1.1.1` → relatório de saltos numerados, primeiro salto o gateway da
  rede. `nc`, `telnet`, `dig`, `nslookup` e `traceroute` **não estão instalados aqui**,
  então o texto traz as alternativas para quem não tem: `getent hosts` para o nome,
  `nslookup -vc` para a pergunta em TCP, `mtr`/`tracepath` para o caminho, e o cliente
  de 5 linhas do próprio bloco quando falta `nc`/`telnet`.
- `python3 eco.py` (porta 9000) + cliente: eco devolvido, `ss -tlnp` em `LISTEN`,
  `ss -tan` com `TIME-WAIT` do lado que fechou primeiro.
- `websockets` está instalado (15.0.1): o eco do bloco sobe em `localhost:8765`, e o
  `curl` com `Connection: Upgrade` devolve exatamente `HTTP/1.1 101 Switching
  Protocols`, `Upgrade: websocket` e `Sec-WebSocket-Accept`. Com o servidor morto, o
  `curl` falha com `Failed to connect` (código 7), e não com a expressão
  "Connection refused": o texto foi ajustado.
- Achado do caminho: `socket.create_server(..., reuse_port=True)` **não** dá
  `Address already in use` numa segunda instância, porque `reuse_port` liga o
  `SO_REUSEPORT`. A segunda verificação do degrau 6 de `sockets-pratica` passou a rodar
  `socket.create_server(('127.0.0.1', 9000))` **sem** a flag, que aí sim devolve
  `[Errno 98] Address already in use`.

## Um ponto do brief que não fechei como está escrito

A lição mandava escrever **"Campo 6"** ao citar o campo. O campo c6 é exibido como
**"Campo 8 — Redes"** / **"Field 8 — Networks"** (`src/lib/fields.ts`, a numeração da UI
não é a ordem dos ids: c14 é o Campo 3, c4 é o Campo 5, c4b é o Campo 6). Escrever
"Campo 6" dentro de um bloco de Redes apontaria para Arquitetura e organização, ou seja,
publicaria um erro. O conteúdo atual dos 10 blocos **nunca** cita número de campo
(nem "Campo 6" nem "Campo 8"), então a prosa nova segue a mesma voz: diz "este campo",
"o resto deste campo" e "o mapa do campo", sem número. Se a intenção for citar o número,
o certo é "Campo 8 — Redes" em pt e "Field 8 — Networks" em en.

## Links

34 links de artigo novos (17 em pt, 17 em en), todos com HTTP 200 (urllib, User-Agent
próprio), pt só em `pt.wikipedia.org` e en só em `en.wikipedia.org`: IPv4, CIDR
(`Classless_Inter-Domain_Routing`), NAT (`Network_address_translation`), Wireshark,
tcpdump, curl (`CURL`), Traceroute, `Sistema autônomo` / `Autonomous_system_(Internet)`,
`Rede de distribuição de conteúdo` / `Content_delivery_network`, `Hosts (arquivo)` /
`Hosts (file)`, Paul Mockapetris, Domain Name System, QUIC, OpenSSL, `Let's Encrypt`,
Telnet e Anycast (em `Protocol_Buffers` não usei no fim). `www.wikipedia.org`,
`info.cern.ch` e `localhost` aparecem dentro de comandos, não como link. Sem travessão
em nenhuma linha nova (o gerador recusa o spec se aparecer `—` ou `–`).

Descartei no caminho, por 404: `Tempo de vida`/`TTL (redes)` em pt, `Hosts` em pt (o
artigo é `Hosts (arquivo)`), `Netcat` em pt (não existe, por isso o link é `Telnet`) e
`Dig`/`nslookup` em pt (não há artigo; o nome é citado como comando, sem link).

## Remap das referências

Prévia do `--refs`: só `sockets-pratica` muda texto de verdade, `Etapa 4 → Etapa 3` no
callout ("troque o telnet pelo cliente de 5 linhas da Etapa 3"), e continua correto
porque o cliente mora no degrau 3. Nos outros nove a numeração antiga já cai na mesma
casa, então o remap sai identidade (`1→1 ... 6→6`, ou perto). Dois pontos que valem
registro:

- `redes-http`: os itens de `list` do degrau 6 dizem "É a Etapa 3 ao vivo" e "o par
  completo da Etapa 2". `_remap` não mexe em `list` (limitação conhecida do tool), mas
  aqui não há dano: escolhi a ordem dos degraus justamente para o cabeçalho ficar no 3 e
  o par pedido/resposta no 2, como na numeração antiga.
- `sockets-pratica`: o parágrafo do cliente fala "o eco da Etapa 3" e o eco continua no
  degrau 3.

## Aplicação

Depois de somar os 10 nomes a `ESCADA_TOPICS` (`tools/lint_didatica.py`; nenhum deles
está lá hoje, então não precisa de `--force`):

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c6.json
```

O gerador do spec ficou em `/tmp/escada-c6/build_c6.py` e o script de conferência em
`/tmp/escada-c6/verifica.py`. Nada em `data/` foi tocado.
