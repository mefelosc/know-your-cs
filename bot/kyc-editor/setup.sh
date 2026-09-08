#!/usr/bin/env bash
# setup.sh — instala/atualiza o perfil Hermes do bot kyc-editor nesta máquina.
# Fonte da verdade = este repo (SOUL, skill, config-base). Por máquina ficam
# só: config.yaml (com terminal.cwd local) e .env (chaves locais).
# Idempotente: pode rodar a cada `git pull`. Nunca imprime segredos.
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
BOT="$REPO/bot/kyc-editor"
PROFILE="${HOME}/.hermes/profiles/kyc-editor"
DESC='Editor didatico do know-your-cs: verbetes wiki PT/EN, historia da computacao, quizzes 10q'

command -v hermes >/dev/null || { echo "ERRO: hermes nao esta no PATH"; exit 1; }

# 1. Perfil (cria só se não existe; nunca toca em sessions/memories/state)
if [ ! -d "$PROFILE" ]; then
  hermes profile create kyc-editor --no-skills --description "$DESC"
else
  echo "perfil existente: $PROFILE"
fi
touch "$PROFILE/.no-bundled-skills"   # perfil mínimo: só as skills do repo

# 2. Arquivos que viajam com o git → symlinks do perfil para o repo
rm -f "$PROFILE/SOUL.md" "$PROFILE/profile.yaml"
ln -sfn "$BOT/SOUL.md" "$PROFILE/SOUL.md"
ln -sfn "$BOT/profile.yaml" "$PROFILE/profile.yaml"
mkdir -p "$PROFILE/skills"
rm -rf "$PROFILE/skills/bilingual-curriculum-content"
ln -sfn "$BOT/skills/bilingual-curriculum-content" "$PROFILE/skills/bilingual-curriculum-content"

# 3. config.yaml por máquina = template do repo + terminal.cwd do clone local
GENERATED="$(mktemp)"
{
  cat "$BOT/config.yaml"
  printf '\n# Workspace do projeto (gerado por setup.sh nesta maquina)\nterminal:\n  cwd: %s\n' "$REPO"
} > "$GENERATED"
if ! cmp -s "$GENERATED" "$PROFILE/config.yaml" 2>/dev/null; then
  if [ -f "$PROFILE/config.yaml" ]; then
    cp "$PROFILE/config.yaml" "$PROFILE/config.yaml.bak.$(date +%Y%m%d-%H%M%S)"
    echo "config.yaml regenerado (backup do anterior em config.yaml.bak.*)"
  fi
  cp "$GENERATED" "$PROFILE/config.yaml"
fi
rm -f "$GENERATED"

# 4. .env por máquina: chaves vêm do .env global do Hermes (nunca do git)
umask 077
touch "$PROFILE/.env"
chmod 600 "$PROFILE/.env"
copy_env_var() { # $1 = nome da variável; copia do global se falta no perfil
  local name="$1" line
  line="$(grep -m1 "^${name}=" "${HOME}/.hermes/.env" 2>/dev/null || true)"
  if [ -z "$line" ]; then
    echo "aviso: $name ausente no ~/.hermes/.env global (rode 'hermes setup' na maquina ou copie a chave)"
    return 0
  fi
  if ! grep -q "^${name}=" "$PROFILE/.env"; then
    printf '%s\n' "$line" >> "$PROFILE/.env"
    echo ".env: $name copiado do global"
  fi
}
copy_env_var OPENCODE_GO_API_KEY
if curl -s -o /dev/null --max-time 2 http://localhost:8888/; then
  copy_env_var SEARXNG_URL   # só onde o SearXNG local existe (PC)
fi

# 5. Identidade git do repo (só se a máquina não tiver nenhuma)
if [ -z "$(git -C "$REPO" config user.email || true)" ]; then
  git -C "$REPO" config user.name  "Carlos Felipe Silva Melo"
  git -C "$REPO" config user.email "39221271+mefelosc@users.noreply.github.com"
  echo "identidade git local do repo configurada"
fi

echo
echo "OK — perfil kyc-editor pronto nesta maquina."
echo "  SOUL/skill:  symlinks para o repo (git pull atualiza; edicoes do bot aparecem no git status)"
echo "  config.yaml: por maquina, regeneravel pelo setup.sh (edite o template do repo p/ valer nos 2 lados)"
echo "  .env:        por maquina, so chaves locais (nunca vai pro git)"
echo "Teste: kyc-editor -z 'qual repo voce edita e qual o ultimo commit?'"
