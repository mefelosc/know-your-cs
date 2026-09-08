#!/usr/bin/env bash
# setup.sh — instala o perfil kyc-editor neste computador.
# Uso: ./bot/kyc-editor/setup.sh   (rode da raiz do repo)
# Idempotente e seguro: NUNCA toca em .env, state.db ou caches.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$REPO_ROOT/bot/kyc-editor"
DEST="${HERMES_HOME:-$HOME/.hermes}/profiles/kyc-editor"

mkdir -p "$DEST/skills"
cp "$SRC/SOUL.md" "$SRC/profile.yaml" "$SRC/config.yaml" "$DEST/"
cp -r "$SRC/skills/." "$DEST/skills/"

echo "OK: perfil kyc-editor instalado em $DEST"
echo "Falta só: configure suas API keys no .env do perfil e abra o kyc-editor."
