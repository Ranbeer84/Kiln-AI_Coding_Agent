# ADR 0001: Monorepo and technology stack

- Status: **Accepted** for the stack. The Cloud IDE Platform reuse decision (section 4) is **pending the audit**; fill it in before closing Phase 0.
- Date: 2026-11-30
- Phase: P0

## 1. Context

Kiln is a local-first, single-user AI coding agent (reference sections 1, 9 and 23). We need one repository that holds the web IDE, the API and orchestrator, and the supporting packages, with strict module boundaries and a fast feedback loop.

## 2. Decision

- **Modular monolith in a pnpm workspace monorepo** (`apps/*`, `packages/*`, scope `@kiln/*`). Split into services only when isolation, scaling or operations justify it.
- **TypeScript everywhere**, strict mode. Workspace packages export their TypeScript source (`"exports": { ".": "./src/index.ts" }`) and are consumed through tsx, Vite and Vitest. There is no per-package build step yet. A production build is a Phase 21 concern.
- **Backend:** Node.js, Fastify, Zod, REST plus Server-Sent Events.
- **Data:** PostgreSQL through Prisma (source of truth); Redis for locks, queues, cancellation signals and pub/sub only.
- **Frontend:** React, Vite, Tailwind CSS, Monaco, xterm.js.
- **Quality:** ESLint (flat config) and Prettier, Vitest for unit and integration tests, Playwright for end-to-end tests.
- **Execution:** Docker, with gVisor where supported and tested. Agent commands never run on the host.
- **Local infrastructure:** Docker Compose runs Postgres and Redis, bound to 127.0.0.1.
- **Node 24 and pnpm 10** are pinned (`.nvmrc`, `packageManager`, `engines`). All dependency versions are exact (`save-exact=true`).

## 3. Deviations from the reference, and why

| Reference                        | What we did                                                                                             | Reason                                                                                                                                                                                                      |
| -------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript (no version given)    | Pinned **6.0.3**, not the current 7.0.2                                                                 | `typescript-eslint` 8.74.0 supports TypeScript below 6.1.0. Revisit when it adds 7.x.                                                                                                                       |
| `@types/node` (no version given) | Pinned **24.x**, not the current 26.x                                                                   | Matches the Node 24 runtime.                                                                                                                                                                                |
| `vitest.workspace.ts`            | Root `vitest.config.ts` with `test.projects`                                                            | Vitest 5 ignores `vitest.workspace.ts` (checked).                                                                                                                                                           |
| Tailwind CSS (no version given)  | Tailwind **v4** with `@tailwindcss/postcss`                                                             | Current stable. `tailwind.config.ts` is kept as a stub and is loaded from the stylesheet with `@config` in Phase 1. No autoprefixer.                                                                        |
| Prisma (no version given)        | Prisma **7.10.1**, `prisma-client` generator, `@prisma/adapter-pg`, plus `apps/server/prisma.config.ts` | Prisma 7 takes the connection string from `prisma.config.ts` and requires a driver adapter. The generated client lives in `apps/server/src/generated/` (gitignored) and is created with `pnpm db:generate`. |
| `.gitignore` (Phase 0 list)      | Also ignores `apps/server/src/generated/`                                                               | Generated output.                                                                                                                                                                                           |
| `pnpm-workspace.yaml`            | Adds `onlyBuiltDependencies` for `esbuild`, `prisma`, `@prisma/engines`                                 | pnpm 10 blocks dependency install scripts unless allowed.                                                                                                                                                   |

## 4. Cloud IDE Platform reuse decision

Status: **PENDING AUDIT.** Complete this table from the audit of the existing `cloud-ide-platform` repository, then change the status above to Accepted.

| Area                                   | Reuse / adapt / rewrite | Notes (language, tests, licence, fit with Docker + gVisor and sections 11, 15, 19) |
| -------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------- |
| Sandbox and container lifecycle        | TBD                     |                                                                                    |
| Redis pub/sub, queues, locks           | TBD                     |                                                                                    |
| Orchestration and task state           | TBD                     |                                                                                    |
| Session handling                       | TBD                     |                                                                                    |
| Docker Compose and sandbox Dockerfiles | TBD                     |                                                                                    |

## 5. Consequences

- One install, one lint, one test run for the whole project.
- Cross-package imports are source-level, so refactors are cheap, but nothing here can be published or run with plain `node` until a build step exists (Phase 21).
- Prisma client generation needs network access to download engines on first use, so `pnpm db:generate` is an explicit step in bootstrap and CI.
- Staying on TypeScript 6.0 and `@types/node` 24 is a conscious lag, tracked here.
