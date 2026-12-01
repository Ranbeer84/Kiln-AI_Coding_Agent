# Phase 12 — Code diff and change review

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 3 — Execution engine                                                                          |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 11 exit gate passed                                                                     |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** diff engine with unified and inline views; added/deleted/modified detection; change summaries; accept and reject; restore checkpoints.

## Exit gate

Every AI change is visible, reviewable, and reversible.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create (workspace package):** pkg/protocol/diff.ts, pkg/workspace/diff/diff-engine.ts, unified-diff.ts, change-detector.ts, change-summary.ts

- **Create (server):** S/services/change-review.service.ts, S/routes/changes.routes.ts (diff, accept, reject, revert one file)

- **Create (web):** W/stores/diff.store.ts, W/features/diff/DiffViewer.tsx (Monaco diff editor), ChangedFilesList.tsx, ChangeSummary.tsx, ReviewToolbar.tsx, useTaskChanges.ts, W/features/editor/changeDecorations.ts

- **Modify:** W/features/editor/EditorPane.tsx (changed-line markers), W/features/timeline/TaskTimeline.tsx (link steps to their diffs)

- **Tests:** diff-engine.test.ts, unified-diff.test.ts, change-detector.test.ts (added, deleted, modified, renamed), change-summary.test.ts, change-review.service.test.ts, changes.routes.test.ts, DiffViewer.test.tsx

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
| Git tag                        | `phase-12-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
