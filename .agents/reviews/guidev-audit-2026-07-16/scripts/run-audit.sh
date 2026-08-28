#!/usr/bin/env bash
set -euo pipefail
ROOT=${1:-.}
OUT=${2:-.audit/$(date +%F-%H%M%S)}
cd "$ROOT"
mkdir -p "$OUT"/{logs,data,reports,screenshots}
{
  date -Iseconds
  git status --short --branch
  git log -n 10 --oneline
  node -v
  npm -v
} | tee "$OUT/logs/environment.log"
npm ci 2>&1 | tee "$OUT/logs/npm-ci.log"
npm run lint 2>&1 | tee "$OUT/logs/lint.log"
npm test 2>&1 | tee "$OUT/logs/test.log"
npm run build 2>&1 | tee "$OUT/logs/build.log"
python3 /path/to/asset_inventory.py public "$OUT/data/assets.csv"
echo "Start the production build locally, then run: BASE_URL=http://127.0.0.1:<port> OUT=$OUT node /path/to/audit-playwright.mjs"
