# Kiln

**Build. Run. Verify.**

Kiln is a desktop-first, browser-based AI coding workspace. Describe a task and the agent explores your project, plans, edits files, runs commands in an isolated sandbox, verifies the result and reports what changed, while you keep control through diffs, checkpoints, approvals and rollback.

> Status: early development. See `docs/roadmap.md` for the 22-phase plan and the phase tracker in `project-state.md` (kept outside the repo until Phase 0 closes).

## Prerequisites

- macOS with [nvm](https://github.com/nvm-sh/nvm) (Node **24**, see `.nvmrc`)
- pnpm **10** (`corepack enable`)
- Docker Desktop (PostgreSQL and Redis run in containers)
- Git

## Quick start

```bash
nvm use
pnpm bootstrap   # checks tools, creates .env, installs, generates the Prisma client, starts Postgres + Redis, verifies
pnpm dev         # starts Postgres + Redis, the API server (:3001) and the web app (:5173)
```

## Commands

| Command                             | What it does                                              |
| ----------------------------------- | --------------------------------------------------------- |
| `pnpm install`                      | Install all workspace dependencies                        |
| `pnpm db:generate`                  | Generate the Prisma client (needs network the first time) |
| `pnpm typecheck`                    | Typecheck every package and the root scripts              |
| `pnpm lint` / `pnpm format:check`   | ESLint / Prettier check                                   |
| `pnpm test`                         | Run all Vitest projects                                   |
| `pnpm infra:up` / `pnpm infra:down` | Start / stop Postgres and Redis                           |
| `pnpm check:env`                    | Validate `.env` (secrets are masked)                      |
| `pnpm check:connections`            | Check PostgreSQL, Redis and the Prisma client             |

## Layout

```text
apps/server       Fastify API (orchestrator entrypoint arrives in later phases)
apps/web          React IDE (Vite)
packages/*        @kiln/shared, protocol, llm, context, tools, workspace, sandbox, verification, agent, preview, ui
infrastructure/   Postgres and Redis configuration for local Compose
scripts/          bootstrap, dev, environment and connection checks
docs/             product spec, architecture, security, threat model, roadmap, decisions
```

## Documentation

`docs/product-spec.md` · `docs/architecture.md` · `docs/security.md` · `docs/threat-model.md` · `docs/roadmap.md` · `docs/decisions/`

## License

MIT, see `LICENSE`.
