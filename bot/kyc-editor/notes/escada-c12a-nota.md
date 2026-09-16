# escada-c12a — nota de entrega

Spec: `bot/kyc-editor/notes/escada-c12a.json`, campo **c12 (Segurança, primeira parte)**, 7 blocos:
`seguranca`, `cripto-simetrica`, `pki-tls`, `cripto-aplicada-tls`, `seguranca-pratica`,
`owasp-top10`, `auth-oauth`.

## Verificação

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c12a.json --dry --refs
```

Passa nos 7 tópicos (exit 0), 6 degraus na régua em pt e en, paridade de tipos pt/en,
nenhum `AVISO`/`nota` do aplicador. Além do `--dry` (que não pega o caso do `keyTerms` que
só existia num heading), importei `validar()` + `montar()` do próprio aplicador, mantive tudo
em memória (nada escrito em `data/`) e rodei `lint_articles_v3.check_topic` no bloco montado:
**zero erro nos 14 blocos**, todos os `keyTerms` continuam ensinados antes do glossário.

## Conteúdo novo (28 itens, 14 por idioma; o resto é reaproveitamento por índice)

| tópico | degraus com texto novo | o que faltava |
|---|---|---|
| seguranca | 1, 4 | a história (Enigma → Diffie-Hellman 1976) e o mapa dos vizinhos do campo |
| cripto-simetrica | 1 | história da chave combinada (César, disco, Enigma, DES 1977 → AES 2001) |
| pki-tls | 1 | história: por que 45 combinações secretas não escalam para 10 pessoas |
| cripto-aplicada-tls | 1, 4, 6 | história (SSL 1995 → TLS 1999 → Heartbleed), o mapa, e o **exemplo guiado inteiro**, que o bloco não tinha (só 5 headings) |
| seguranca-pratica | 4, 6 | o mapa (relatório, divulgação responsável, bug bounty) e a conta de CVSS do achado |
| owasp-top10 | 1 | história: o apóstrofo de 1998, XSS em 2000, a lista de 2003 |
| auth-oauth | 1, 4 | história (senha em 1961 → sal no Unix 1979 → OAuth → TOTP → JWT → WebAuthn) e o mapa autenticação × autorização |

Degraus 6, todos com verificação conferível:

- `cripto-aplicada-tls`: `openssl s_client` contra `www.wikipedia.org`, gabarito do resultado real
  (OpenSSL 3.6.4): `TLSv1.3 / TLS_AES_128_GCM_SHA256` e, forçando `-tls1_2`,
  `ECDHE-ECDSA-AES256-GCM-SHA384` (o ECDHE no nome é a prova do sigilo encaminhado).
- `seguranca-pratica`: vetor `AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` = **9,8** e
  `AV:L/...` = **8,4**, conferidos com a fórmula do CVSS 3.1.
- os outros cinco já tinham código com gabarito reaproveitado (PBKDF2/HMAC, `openssl verify`,
  escape + query parametrizada, `compare_digest`).

## Links novos

35 URLs distintas nos textos novos, todas HTTP 200, pt em `pt.wikipedia.org` e en em
`en.wikipedia.org`, nenhuma cruzada. Sem travessão na prosa nova.
Duas trocas forçadas por 404: **pt** não tem artigo "Passkey" (usei `WebAuthn`) nem
"Divulgação responsável" (em `seguranca-pratica` usei `Bug_bounty` no pt e
`Bug_bounty_program` no en).

## Prévia do remap (o que o aplicador reescreve)

- `seguranca`: `1→2, 2→2, 3→2, 4→2, 5→2, 6→6`. As três referências da prosa do exemplo
  (`Etapa 3`, `Etapa 4`, `Etapa 5`) viram `Etapa 2`, que é onde as três ferramentas moram
  agora: **correto**.
- `auth-oauth`: `Etapa 1` e `Etapa 3` da prosa viram `Etapa 2`; `Etapa 5` e `Etapa 6`
  ficam. Tudo **correto**.
- `pki-tls`: `Etapa 4` (a da prosa e a do callout) vira `Etapa 3`, onde estão os comandos de
  CA local. **Correto**.
- `owasp-top10`: `Etapa 2` fica (demo de SQLite), `Etapa 5` do callout vira `Etapa 4`
  (panorama) e `Etapa 6` fica. **Correto**.
- `cripto-simetrica`: `Etapa 3` fica. Nada a corrigir.
- `cripto-aplicada-tls` e `seguranca-pratica`: sem referência numérica na prosa; só o
  `Etapa 6` do callout, que continua `Etapa 6`.

## Decisões e pontos de atenção (não bloqueiam)

1. **`seguranca`**: para o remap fechar, `13` (Thompson + rotina) ficou no degrau 2 e `14`
   (checklist) no degrau 3. O degrau 2 fica grande (8 itens) e é ele que sustenta as três
   referências da prosa do exemplo.
2. **"abaixo" atravessando degrau** (mesmo comportamento aceito nos lotes anteriores): em
   `seguranca` o parágrafo `18` diz "decore as armadilhas abaixo" e a lista de armadilhas
   mora no degrau **5**, que agora vem antes do exemplo. Em `pki-tls` e `owasp-top10` a
   introdução do exemplo está grudada no parágrafo de armadilhas (`17` nos dois), então ela
   fica no degrau 5; o "abaixo" continua válido porque o código está no 6.
3. **`cripto-simetrica`**: o antigo degrau 6 (armadilhas) e o 5 (exemplo) trocam de lugar
   (a régua exige armadilhas em 5 e exemplo em 6); o único número na prosa (`Etapa 3`) não
   muda. O degrau 4 leva duas listas "para quê" seguidas (`6` e `20`), redundância que já
   existia no bloco e agora aparece junta: candidata a fusão numa curadoria futura.
4. **`cripto-aplicada-tls`**: o bloco tinha 5 headings e nenhum exemplo; o degrau 6 é todo
   novo e o antigo "onde a cripto aplicada falha" virou o degrau 5 de armadilhas (`2→5`).
5. **`seguranca-pratica`**: o código `nmap`/`nikto` (`11`) subiu para o degrau 2 porque o
   parágrafo `5` o anuncia como "o programa abaixo"; o degrau 3 (Na prática) fica com prova
   contida, relatório e as quatro regras. A alternativa (código no 3) deixaria o "abaixo"
   atravessando um título.
6. Onde o texto antigo citava "este campo", a prosa nova fala "este campo" também: nenhum
   número de campo novo foi escrito (c12 aparece como "Campo 14" na UI).

## Aplicação

Depois de marcar os 7 tópicos em `ESCADA_TOPICS` (`tools/lint_didatica.py`):

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c12a.json
```
