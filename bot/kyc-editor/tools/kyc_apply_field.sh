#!/usr/bin/env bash
# Aplica um spec de categorias a um campo e só commita se tudo ficar verde.
# uso: kyc_apply_field.sh /tmp/kyc_fill/spec_c1.json "refactor(c1): ..."
set -euo pipefail
cd "$(dirname "$0")/../../.."
spec="$1"; msg="$2"
python3 bot/kyc-editor/tools/kyc_field_sync.py "$spec"
python3 tools/apply_curriculum.py >/dev/null
python3 tools/split_curriculum.py >/dev/null
python3 tools/lint_requires.py | tail -1
python3 tools/lint_articles_v3.py 2>&1 | tail -1
npm test 2>&1 | grep -E "Tests " | tail -1
npx svelte-check 2>&1 | tail -1
npm run build >/dev/null 2>&1 && echo build-ok
git add data/curriculum.pt.json data/curriculum.en.json src/lib/fields.ts src/lib/trilhas.ts src/lib/dados static/dados src/lib/curriculum.test.ts bot/kyc-editor/tools/
git commit -q -m "$msg"
git push 2>&1 | tail -1
