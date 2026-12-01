# Phase 09 — Agent orchestrator and Ask agent

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 2 — Agent intelligence                                                                        |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 8 exit gate passed                                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** the orchestrator and agent loop; tool-call cycle; context assembly; message management; event emission; loop, token, tool, and time budgets; cancellation.

## Exit gate

The Ask agent autonomously reads several files, searches, reasons across the repository, and produces a grounded answer.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create (agent package):** pkg/agent/orchestrator.ts, agent-loop.ts, budgets.ts, message-manager.ts, summarizer.ts, event-emitter.ts

- **Create (server):** S/agent/agent-runner.ts, S/agent/task-queue.ts (Redis-backed)

- **Create (web, scripts, evals):** W/features/timeline/TaskTimeline.tsx, TimelineStep.tsx, ToolCallCard.tsx, scripts/agent-cli.ts (headless harness), evals/run-evals.ts

- **Modify:** pkg/agent/cancellation.ts, pkg/agent/mode-policies.ts, S/services/task.service.ts, S/routes/tasks.routes.ts, W/features/chat/ChatPanel.tsx

- **Delete:** pkg/agent/ask/simple-ask-loop.ts, S/agent/ask-runner.ts

- **Tests:** agent-loop.test.ts (scripted LLM: text, tool call, finish), orchestrator.test.ts, budgets.test.ts (tool, time, and token limits), message-manager.test.ts, summarizer.test.ts, a cancellation-during-stream test, agent-runner.test.ts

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
| Git tag                        | `phase-09-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
