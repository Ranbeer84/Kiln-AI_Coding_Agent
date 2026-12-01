# Contributing to Kiln

## How we build

- **One phase at a time** (P0 to P21, see `docs/roadmap.md`). A phase is finished only when its exit gate passes.
- **Working order inside a phase:** protocol schemas, then package logic and tests, then the Prisma model and migration, then repository, service and route, then web UI last.
- **Small changes, tested.** Security, cancellation, limits and failure handling are required, not optional.
- **No scope creep.** Do not add features from later phases.

## Rules that never bend

- Agent logic is never tied to one LLM vendor.
- Provider keys never reach the browser or the sandbox.
- Agent-run commands never run on the host, only in the sandbox.
- A check is reported as exactly one of NOT RUN, PASSED, FAILED or BLOCKED.

## Conventions

- Packages are `@kiln/<name>`; file names are kebab-case with a role suffix (`read-file.tool.ts`); React components are PascalCase; environment variables use the `KILN_` prefix.
- Tests sit beside the code as `*.test.ts`. Security tests are `*.sec.test.ts`. Browser tests are `*.spec.ts` under `e2e/`.
- Runtime data lives in `.kiln-data/` (gitignored).

## Before you commit

```bash
pnpm typecheck && pnpm lint && pnpm format:check && pnpm test
```

## Git

- One commit per finished phase, tagged `phase-NN-complete` (for example `phase-04-complete`).
- Record decisions in `docs/decisions/` and write `docs/phases/phase-NN.md` when the gate passes.
