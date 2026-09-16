#!/usr/bin/env bash
# Gates completos do repo, com falha dura: qualquer passo vermelho aborta o script.
# uso: bash bot/kyc-editor/tools/kyc_gates.sh
set -euo pipefail
cd "$(dirname "$0")/../../.."

python3 tools/apply_curriculum.py >/dev/null
python3 tools/split_curriculum.py >/dev/null
python3 tools/lint_requires.py | tail -1
python3 tools/lint_articles_v3.py 2>&1 | tail -1
python3 tools/lint_didatica.py --strict 2>&1 | tail -1

if ! npm test > /tmp/kyc-test.log 2>&1; then
  grep -E "FAIL|×|AssertionError|expected" /tmp/kyc-test.log | head -20
  echo "TESTES VERMELHOS"
  exit 1
fi
grep -E "Tests  " /tmp/kyc-test.log | tail -1

npx svelte-check 2>&1 | tail -1
npm run build >/dev/null 2>&1 && echo build-ok
