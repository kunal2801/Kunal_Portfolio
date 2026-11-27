#!/usr/bin/env bash
# Rebuild the site and (re)start `next start` on :3100 for QA. Run from the repo root.
set -euo pipefail
pid=$(powershell -NoProfile -Command "(Get-NetTCPConnection -LocalPort 3100 -State Listen -ErrorAction SilentlyContinue).OwningProcess | Select-Object -Unique" | tr -d '\r')
if [ -n "$pid" ]; then powershell -NoProfile -Command "Stop-Process -Id $pid -Force"; fi
npx next build > .next-build.log 2>&1 || { tail -30 .next-build.log; exit 1; }
grep -E "Compiled|Generating static pages using .* in" .next-build.log
