# Phase 04 — Task system and event protocol

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 1 — Foundations                                                                               |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 3 exit gate passed                                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** task create/get/list/cancel; the lifecycle state machine; task state tracking; event persistence with sequence IDs; SSE connection, reconnection, and replay (event types in section 12).

## Exit gate

Create a task, stream its events live, disconnect, reconnect, replay missed events, and cancel reliably.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Prisma:** Task and TaskEvent models, migration

- **Create (shared libraries):** pkg/protocol/task.ts, events.ts; pkg/shared/abort.ts, timeout.ts, redact.ts; pkg/agent/state-machine.ts, cancellation.ts

- **Create (server):** S/lib/event-bus.ts (Redis pub/sub), S/plugins/sse.ts, S/repositories/task.repository.ts, event.repository.ts, S/services/task.service.ts, event.service.ts, S/routes/tasks.routes.ts, events.routes.ts (SSE with replay from a cursor), S/dev/fake-task-runner.ts

- **Create (web):** W/lib/sse-client.ts, W/stores/task.store.ts, W/hooks/useTaskEvents.ts, W/features/timeline/EventLogPanel.tsx

- **Docs:** docs/event-protocol.md, docs/decisions/0002-sse-for-events.md

- **Tests:** state-machine.test.ts (every legal and illegal transition), event.service.test.ts (sequence order, replay), cancellation.test.ts, redact.test.ts, events.routes.test.ts (disconnect and reconnect), sse-client.test.ts

## Database models added

Task, TaskEvent (with migration).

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
| Git tag                        | `phase-04-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
