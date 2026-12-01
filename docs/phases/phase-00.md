# Phase 00 — Project setup and engineering foundation

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 1 — Foundations                                                                               |
| Status     | NOT STARTED                                                                                   |
| Depends on | none (first phase)                                                                            |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** Git repo, pnpm workspace, TypeScript, ESLint and Prettier, environment config, Docker Compose with PostgreSQL and Redis, logging, shared tsconfigs. Also: audit the Cloud IDE Platform for reusable sandbox and orchestration code, and draft the initial threat model.

## Exit gate

Monorepo installs; typechecks pass; frontend and backend start; PostgreSQL and Redis connections work; tests run.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Reconciliation with the starter pack

The file plan below lists `docs/product-spec.md`, `architecture.md`, `roadmap.md`, `security.md`, `threat-model.md`, `decisions/0001-monorepo-and-stack.md`, and `phases/phase-00.md`. In this repository:

- `product-spec.md` is named **`kiln-spec.md`**.
- `kiln-spec.md`, `architecture.md`, `roadmap.md`, `threat-model.md` (seed), `project-state.md`, and `docs/phases/` already exist from the starter pack. Phase 0 reviews and finalizes them rather than creating them.
- `security.md` and `decisions/0001-monorepo-and-stack.md` are still created in Phase 0. The ADR must include the Cloud IDE Platform reuse decision.
- A minimal `.gitignore` already exists (secrets, `.env`, `.kiln-data/`, `node_modules/`, build output). Phase 0 extends it rather than creating it.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Root config:** .editorconfig, .gitignore, .gitattributes, .nvmrc, .npmrc, .prettierrc, .prettierignore, .env.example, eslint.config.js, tsconfig.base.json, tsconfig.json, vitest.workspace.ts, package.json, pnpm-workspace.yaml, docker-compose.yml, README.md, LICENSE, CONTRIBUTING.md

- **Tooling:** .github/workflows/ci.yml, .vscode/extensions.json, .vscode/settings.json

- **Package skeletons:** package.json, tsconfig.json, vitest.config.ts, src/index.ts in apps/server, apps/web, and packages shared, protocol, llm, context, tools, workspace, sandbox, verification, agent, preview, ui

- **Web skeleton:** apps/web/index.html, vite.config.ts, tailwind.config.ts, postcss.config.js, W/main.tsx, W/vite-env.d.ts

- **Server:** S/index.ts (bare Fastify start), S/config/env.ts (Zod-validated environment), S/lib/prisma.ts, S/lib/redis.ts, apps/server/prisma/schema.prisma (datasource and generator only)

- **Shared:** pkg/shared/logger.ts

- **Infrastructure and scripts:** infrastructure/postgres/init.sql, infrastructure/redis/redis.conf, scripts/bootstrap.sh, scripts/dev.sh, scripts/check-env.ts, scripts/check-connections.ts

- **Docs:** docs/product-spec.md, architecture.md, roadmap.md, security.md, threat-model.md (first draft), decisions/0001-monorepo-and-stack.md (include the Cloud IDE Platform reuse decision), phases/phase-00.md

- **Tests:** logger.test.ts, env.test.ts, and one smoke test per package so the test run is green

## Open decisions due

- **Reuse of Cloud IDE Platform code (sandbox, orchestration, Redis)** (decide by Phase 0): Audit first; reuse where it fits.
- **Local-first vs hosted workspace** (decide by Phase 0): Local-first is the documented MVP scope.

## Implementation plan

Not yet written. Produced in Plan Mode and approved by the project owner before any implementation. It must cover: objective, requirements, approach, files to create/modify/delete, dependencies and justification, architectural decisions, risks, test plan, security considerations, and the exact exit gate.

## Completion record

Filled in at phase close.

| Item                           | Result              |
| ------------------------------ | ------------------- |
| What was implemented           |                     |
| Key technical decisions / ADRs |                     |
| Security review findings       |                     |
| Known issues and deferred work |                     |
| Commit message                 |                     |
| Git tag                        | `phase-00-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
