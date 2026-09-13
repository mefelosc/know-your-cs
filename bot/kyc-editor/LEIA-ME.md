# Bot kyc-editor no ThinkPad ou em outra máquina

Este é o perfil do professor de CS do know-your-cs — só ~30 KB no git,
o resto (skills padrão, caches) todo Hermes já tem.

## Caminho rápido (recomendado — 1 comando, idempotente)

```bash
git clone https://github.com/mefelosc/know-your-cs   # se ainda não tem
cd know-your-cs
./bot/kyc-editor/setup.sh
```

O script cria o perfil Hermes `kyc-editor`, liga SOUL/skill ao repo via
symlink (git pull atualiza o bot dos dois lados), regenera o `config.yaml`
com o `terminal.cwd` do clone local e copia as chaves que faltarem do
`.env` global do Hermes. Pode rodar de novo a cada pull — nada se perde
(sessions, memórias e `.env` da máquina são preservados; config antigo
ganha backup `.bak.*`).

## O que viaja no git vs. o que fica na máquina

| Viaja no git (fonte da verdade)      | Fica só na máquina            |
|--------------------------------------|-------------------------------|
| `SOUL.md` (perfil → symlink)         | `.env` (chaves)               |
| `profile.yaml` (descrição, symlink)  | `config.yaml` (regenerado com cwd local) |
| `skills/bilingual-curriculum-content`| sessions, memórias, state.db  |
| `tools/` (scripts de curadoria kyc_*) | contato-sheets gerados (ficam em `~/Pictures/kyc-curadoria`) |
| `notes/` (maratonas e relatórios)    |                               |
| `config.yaml` (template, sem segredos)|                              |

Edite SOUL/skill aqui, commite, e o `git pull` no outro lado atualiza o
bot na hora — sem cópia divergindo.

## Manual (fallback, sem o script)

```bash
mkdir -p ~/.hermes/profiles/kyc-editor/skills
cp bot/kyc-editor/SOUL.md bot/kyc-editor/profile.yaml bot/kyc-editor/config.yaml ~/.hermes/profiles/kyc-editor/
cp -r bot/kyc-editor/skills/* ~/.hermes/profiles/kyc-editor/skills/
# depois: .env do perfil com as chaves, e terminal.cwd apontando pro clone
```

Notas:

- NUNCA commite `.env`, `state.db` ou caches — segredos ficam só na
  máquina local.
- `config.yaml` aqui não tem segredos (só modelo + comentários).
- Uso: `kyc-editor` no terminal (alias criado pelo Hermes), ou
  `kyc-editor -z "<tarefa>"` para tarefa direta.
