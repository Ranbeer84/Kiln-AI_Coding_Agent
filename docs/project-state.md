# Kiln — Project State

Last updated: 2 Dec 2026
Current phase: **P1 — not started** (P0 complete)
Progress: **1 / 22** phases complete (mark a phase done only when its exit gate passes)

## Environment

- OS: macOS
- Node: v24.22.3   pnpm: 10.34.9   Docker: 28.3.2 (build 578ccf6)   Git: 2.54.0 (Apple Git-157)
- Repo path: /Users/ranbeersingh/Desktop/kiln
- Git remote: https://github.com/Ranbeer84/Kiln-AI-Coding-Agent.git

## Phase tracker

| Phase | Name                       | Status      | Gate passed | Tag                |
| ----- | -------------------------- | ----------- | ----------- | ------------------ |
| P0    | Setup and foundation       | Complete    | 2 Dec 2026  | phase-00-complete  |
| P1    | Backend and shell          | Not started | –           | –                  |
| P2    | Workspace and file system  | –           | –           | –                  |
| P3    | Editor UI                  | –           | –           | –                  |
| P4    | Task system and events     | –           | –           | –                  |
| P5    | LLM provider               | –           | –           | –                  |
| P6    | Ask mode                   | –           | –           | –                  |
| P7    | Context engine             | –           | –           | –                  |
| P8    | Tool framework             | –           | –           | –                  |
| P9    | Orchestrator and Ask agent | –           | –           | –                  |
| P10   | Plan mode                  | –           | –           | –                  |
| P11   | File editing engine        | –           | –           | –                  |
| P12   | Diff review                | –           | –           | –                  |
| P13   | Sandbox execution          | –           | –           | –                  |
| P14   | Verification (**MVP**)     | –           | –           | –                  |
| P15   | Repair loop                | –           | –           | –                  |
| P16   | Live preview               | –           | –           | –                  |
| P17   | Modes and controls         | –           | –           | –                  |
| P18   | Persistence and recovery   | –           | –           | –                  |
| P19   | Observability              | –           | –           | –                  |
| P20   | Security hardening         | –           | –           | –                  |
| P21   | Testing, deployment, launch | –          | –           | –                  |

## Open decisions (reference section 23)

| Decision                              | Decide by | Status                                                                 |
| ------------------------------------- | --------- | ---------------------------------------------------------------------- |
| Reuse of Cloud IDE Platform code      | P0        | **Decided** (ADR 0001 §4): adapt the gVisor sandbox lifecycle in P13; adapt reconciler pattern in P13/P18; rewrite or defer the rest |
| Local-first vs hosted                 | P0        | **Confirmed**: local-first (documented MVP scope)                      |
| Authentication                        | P1        | **Confirmed**: deferred (user ownership arrives in P18)                |
| First LLM provider and model          | P5        | Pending                                                                |
| Checkpoint implementation             | P11       | Pending (must snapshot content)                                        |
| Network egress and preview routing    | P13 / P16 | Pending                                                                |
| Approval policy details               | P8 / P20  | Pending                                                                |
| Hosting and deployment                | P21       | Pending                                                                |
| Sandbox runtime policy for local macOS development (gVisor required vs explicit opt-in to hardened runc) | P13 | Pending (ADR 0005) |

## Deviations from the reference document

- TypeScript pinned to 6.0.3, not 7.0.2: `typescript-eslint` 8.74.0 supports TypeScript below 6.1.0.
- `@types/node` pinned to 24.x to match the Node 24 runtime (latest is 26.x).
- `vitest.workspace.ts` replaced by a root `vitest.config.ts` with `test.projects` (Vitest 5 ignores the workspace file; checked).
- Tailwind CSS v4 with `@tailwindcss/postcss`; `tailwind.config.ts` is a stub loaded with `@config` from P1.
- Prisma 7.10.1 with the `prisma-client` generator and `@prisma/adapter-pg`; extra file `apps/server/prisma.config.ts`; generated client in `apps/server/src/generated/` (gitignored, created by `pnpm db:generate`).
- `.gitignore` also ignores `apps/server/src/generated/`.
- `pnpm-workspace.yaml` adds `onlyBuiltDependencies` (`esbuild`, `prisma`, `@prisma/engines`).
- Root scripts beyond the reference: `bootstrap`, `db:generate`, `infra:up`, `infra:down`.

## Known issues

- None blocking.
- Prisma CLI prints an upgrade banner for 8.0.0-rc; ignore it and stay on 7.10.1.
- `docs/*.md` were extracted from `kiln-reference.md` in P0; the reference stays authoritative until the docs are updated.

## Last verified state

Mac, 2 Dec 2026 (Node 24.22.3, pnpm 10.34.9, Docker 28.3.2):

- `pnpm install`: 14 workspace projects, lockfile up to date
- `pnpm db:generate`: Generated Prisma Client (7.10.1)
- `pnpm check:connections`: PASS PostgreSQL, PASS Redis, PASS Prisma
- `pnpm typecheck`: 13 packages plus root scripts, no errors
- `pnpm lint`: clean
- `pnpm test`: 14 files, 22 tests passed
- `pnpm build`: web builds (Vite 8.4.0)
- `pnpm dev` start check: API :3001 answers, web :5173 serves "Kiln"
