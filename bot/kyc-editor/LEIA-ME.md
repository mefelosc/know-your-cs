# Bot kyc-editor no ThinkPad (3 passos)

Este é o perfil do professor de CS do know-your-cs — só 28 KB,
o resto (skills padrão, caches) todo Hermes já tem.

```bash
# 1. Clone o repo (se ainda não tem)
git clone github.com/mefelosc/know-your-cs
cd know-your-cs

# 2. Crie o perfil copiando estes arquivos
mkdir -p ~/.hermes/profiles/kyc-editor/skills
cp bot/kyc-editor/SOUL.md bot/kyc-editor/profile.yaml bot/kyc-editor/config.yaml ~/.hermes/profiles/kyc-editor/
cp -r bot/kyc-editor/skills/* ~/.hermes/profiles/kyc-editor/skills/

# 3. Configure suas API keys no .env do perfil e abra o kyc-editor
```

Notas:

- Estes arquivos viajam com o git: SOUL e skill evoluem junto com o
  projeto (edite aqui, commite, pull no outro lado).
- NUNCA commite `.env`, `state.db` ou caches — segredos ficam só na
  máquina local.
- `config.yaml` aqui não tem segredos (só modelo + comentários).
- Opcional recomendado: no `config.yaml` do perfil, aponte `terminal.cwd`
  para o clone local do repo — a SOUL assume o diretório da sessão.
