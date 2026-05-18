#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

export NODE_ENV="${NODE_ENV:-production}"
export HOSTNAME="${HOSTNAME:-0.0.0.0}"
export PORT="${PORT:-3000}"

mkdir -p data
chmod 755 data 2>/dev/null || true

# Rebuild native SQLite binding when the zip was built on another OS (e.g. Mac → Linux).
if [ -f "node_modules/better-sqlite3/package.json" ]; then
  echo "Rebuilding better-sqlite3 for this server…"
  npm rebuild better-sqlite3 --silent 2>/dev/null || true
fi

echo "Starting NSS site on ${HOSTNAME}:${PORT}"
exec node server.js
