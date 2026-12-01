# Phase 10 — Plan mode and task planning

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 3 — Execution engine                                                                          |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 9 exit gate passed                                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** request analysis, task decomposition, plan generation, step dependencies, execution order, risk classification, progress tracking, plan modification.

## Exit gate

For a request like “Add JWT authentication to my Flask app” the agent produces a structured plan with steps, dependencies, risks, and measurable completion criteria.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Prisma:** TaskStep model, migration

- **Create (agent package):** pkg/protocol/plan.ts, pkg/agent/planner/plan-generator.ts, task-decomposer.ts, dependency-resolver.ts, risk-classifier.ts, plan-tracker.ts, plan-editor.ts, pkg/agent/prompts/plan.prompt.ts

- **Create (server, web, evals):** S/repositories/task-step.repository.ts, S/services/plan.service.ts, W/features/timeline/PlanView.tsx, PlanStepItem.tsx, evals/plan/cases.json

- **Modify:** pkg/agent/orchestrator.ts (PLANNING state, plan.created and plan.updated events), pkg/agent/mode-policies.ts (Plan preset)

- **Tests:** plan-generator.test.ts, task-decomposer.test.ts, dependency-resolver.test.ts (cycles, ordering), risk-classifier.test.ts, plan-tracker.test.ts, plan-editor.test.ts

## Database models added

TaskStep (with migration).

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
| Git tag                        | `phase-10-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
