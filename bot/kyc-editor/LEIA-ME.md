# Bot kyc-editor no ThinkPad

```bash
git clone github.com/mefelosc/know-your-cs
cd know-your-cs
./bot/kyc-editor/setup.sh
```

Só isso — o script copia SOUL + configs + skill custom para
`~/.hermes/profiles/kyc-editor/` (respeita `$HERMES_HOME`).
Depois configure suas API keys no `.env` do perfil e abra o kyc-editor.

<details>
<summary>Sem script? Os 3 comandos manuais:</summary>

```bash
mkdir -p ~/.hermes/profiles/kyc-editor/skills
cp bot/kyc-editor/SOUL.md bot/kyc-editor/profile.yaml bot/kyc-editor/config.yaml ~/.hermes/profiles/kyc-editor/
cp -r bot/kyc-editor/skills/* ~/.hermes/profiles/kyc-editor/skills/
```
</details>

Notas:

- Estes arquivos viajam com o git: SOUL e skill evoluem junto com o
  projeto (edite aqui, commite, pull no outro lado).
- NUNCA commite `.env`, `state.db` ou caches — segredos ficam só na
  máquina local.
- `config.yaml` aqui não tem segredos (só modelo + comentários).
- Opcional recomendado: no `config.yaml` do perfil, aponte `terminal.cwd`
  para o clone local do repo — a SOUL assume o diretório da sessão.
