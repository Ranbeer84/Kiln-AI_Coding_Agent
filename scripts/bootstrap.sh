#!/usr/bin/env bash
# One-shot local setup: checks prerequisites, creates .env, installs, generates, starts infra, verifies.
set -euo pipefail
cd "$(dirname "$0")/.."

fail() { echo "✖ $1" >&2; exit 1; }

command -v node >/dev/null   || fail "node not found. Install it with: nvm install"
command -v pnpm >/dev/null   || fail "pnpm not found. Install it with: corepack enable"
command -v docker >/dev/null || fail "docker not found. Install Docker Desktop."
docker info >/dev/null 2>&1  || fail "Docker is installed but the daemon is not running. Start Docker Desktop."

want_major="$(cut -d. -f1 .nvmrc)"
have_major="$(node -p "process.versions.node.split('.')[0]")"
[ "$have_major" = "$want_major" ] || fail "Node $want_major required (found $(node -v)). Run: nvm use"

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example"
fi

pnpm install
pnpm db:generate
docker compose up -d --wait
pnpm check:env
pnpm check:connections

echo "✔ Kiln is ready. Start it with: pnpm dev"
