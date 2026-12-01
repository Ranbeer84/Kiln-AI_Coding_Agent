# Phase 15 — Autonomous repair loop

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 4 — Product experience                                                                        |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 14 exit gate passed                                                                     |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** error analysis, repair planning, targeted changes, re-verification, a repair budget, and failure reporting. Loop: implement → verify → if it fails, analyze → plan repair → modify → re-verify → stop and report when the budget is spent. Rules: at most 2 attempts initially, no infinite loops, no uncontrolled rewrites, every repair followed by verification, checkpoints preserved.

## Exit gate

The agent fixes simple errors it introduced, verifies the fix, and stops when its repair budget is exhausted, reporting what it could not fix.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create:** pkg/agent/repair/repair-loop.ts, failure-analyzer.ts, repair-budget.ts, pkg/agent/report/final-report.ts, pkg/agent/prompts/repair.prompt.ts, summary.prompt.ts, W/features/timeline/RepairAttemptCard.tsx, FinalReport.tsx, evals/repair/cases.json

- **Modify:** pkg/agent/orchestrator.ts (REPAIRING state), state-machine.ts, budgets.ts (repair count of 2), W/features/timeline/TaskTimeline.tsx

- **Tests:** repair-loop.test.ts (budget exhaustion), failure-analyzer.test.ts, repair-budget.test.ts, final-report.test.ts (never reports PASSED without evidence)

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
| Git tag                        | `phase-15-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
