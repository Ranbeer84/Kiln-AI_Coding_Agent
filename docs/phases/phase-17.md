# Phase 17 — Agent modes and interaction controls

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 4 — Product experience                                                                        |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 16 exit gate passed                                                                     |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** the Ask, Plan, Build, and Debug presets over the one engine; user controls to approve a plan, stop, cancel, retry, continue, approve risky actions, review diffs, and undo changes.

## Exit gate

The user can switch workflows, control execution, and interrupt running tasks safely.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create (agent):** pkg/agent/intent-classifier.ts, pause-resume.ts, prompts/debug.prompt.ts

- **Create (web):** W/features/modes/ModeSelector.tsx, W/features/approvals/ApprovalCard.tsx, ApprovalDialog.tsx, PlanApproval.tsx, W/features/chat/TaskControls.tsx (stop, cancel, retry, continue)

- **Modify:** pkg/agent/mode-policies.ts (final Ask, Plan, Build, Debug presets), orchestrator.ts, S/routes/tasks.routes.ts (continue, retry), S/services/task.service.ts, S/services/approval.service.ts, W/features/chat/ChatPanel.tsx, W/features/diff/ReviewToolbar.tsx (undo)

- **Tests:** intent-classifier.test.ts, pause-resume.test.ts, mode-policies.test.ts (per-mode tool allowlists), tasks.routes.test.ts (continue, retry, cancel), TaskControls.test.tsx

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
| Git tag                        | `phase-17-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
