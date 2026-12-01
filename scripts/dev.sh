#!/usr/bin/env bash
# Starts Postgres and Redis (Docker), then the API server and the web app together.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example"
fi

docker compose up -d --wait
exec pnpm --parallel --filter @kiln/server --filter @kiln/web dev
