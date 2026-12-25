#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
export VIDEO=02_garut_1941
export REMOTION_LOOK=full

if ! command -v node >/dev/null 2>&1; then
  echo "Install Node.js 22 from https://nodejs.org and run this again."
  read -r -p "Press Enter to close..."
  exit 1
fi

if [ ! -d node_modules/remotion ]; then
  echo "Installing pinned project dependencies..."
  npm install --no-audit --no-fund
fi

npm run preflight
npm run typecheck
npm run gates
npm run render:full

echo "Render saved to out/KATANYA_Garut_1941_FULLHD_60FPS.mp4"
if command -v open >/dev/null 2>&1; then open out; fi
