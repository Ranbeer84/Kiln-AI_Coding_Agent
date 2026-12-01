# Phase 18 — Persistence and recovery

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 5 — Reliability, security, production engineering                                             |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 17 exit gate passed                                                                     |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** the full database schema (section 18) and persistence of workspaces, tasks, conversations, messages, tool executions, events, and checkpoints; task resumption and recovery after a server restart.

## Exit gate

Restart the backend during an agent task; the system recovers state, preserves work, and correctly decides whether the task can safely resume.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Prisma:** User model and ownership relations on Project and Task, final migrations

- **Create (server):** S/repositories/user.repository.ts, S/recovery/recovery.service.ts, S/recovery/orphan-cleanup.job.ts, S/storage/artifact-store.ts, pkg/agent/resume.ts

- **Create (web):** W/pages/HistoryPage.tsx, W/features/history/ConversationList.tsx, TaskHistory.tsx

- **Modify:** S/index.ts (run recovery at boot), S/services/task.service.ts, S/routes/tasks.routes.ts and conversations.routes.ts (history listing), pkg/agent/orchestrator.ts, pkg/sandbox/cleanup.ts

- **Tests:** recovery.service.test.ts (restart during each lifecycle state), resume.test.ts (safe and unsafe to resume), artifact-store.test.ts, orphan-cleanup.test.ts

## Database models added

User, plus ownership relations on Project and Task (with migration).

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
| Git tag                        | `phase-18-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
