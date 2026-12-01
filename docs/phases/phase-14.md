# Phase 14 — Verification and debugging engine

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 3 — Execution engine                                                                          |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 13 exit gate passed                                                                     |
| Milestone  | **MVP reached at the end of this phase**                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** detect project type, package manager, and available scripts; build, test, lint, and typecheck verification; error capture and parsing; mapping errors to files and lines; the NOT RUN / PASSED / FAILED / BLOCKED reporting model.

**MVP reached.** Run the acceptance test from section 8 as far as this phase allows before moving on.

## Exit gate

The agent runs a project’s build and tests, understands failures, and reports real verification results.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Prisma:** VerificationRun model (the VerificationResult entity of section 18), migration

- **Create (verification package):** pkg/protocol/verification.ts; pkg/verification/project-detector.ts, package-manager.ts, script-detector.ts, status.ts, error-mapper.ts, pipeline.ts, report.ts, runners/build.runner.ts, test.runner.ts, lint.runner.ts, typecheck.runner.ts, runtime.runner.ts, parsers/tsc.parser.ts, eslint.parser.ts, vitest.parser.ts, jest.parser.ts, pytest.parser.ts, generic.parser.ts

- **Create (agent, server, web):** pkg/tools/definitions/run-tests.tool.ts, pkg/agent/verification-step.ts, S/repositories/verification-run.repository.ts, S/services/verification.service.ts, S/routes/verification.routes.ts, W/features/timeline/VerificationCard.tsx

- **Create (fixtures and evals):** fixtures/verification/node-build-pass/, node-build-fail/, node-test-fail/, python-pytest-fail/, evals/build/acceptance-task-manager.json

- **Modify:** pkg/agent/orchestrator.ts (VERIFYING state), pkg/agent/event-emitter.ts (verification.started and verification.result), pkg/tools/definitions/index.ts

- **Tests:** project-detector.test.ts, package-manager.test.ts, script-detector.test.ts, one test per parser, error-mapper.test.ts, pipeline.test.ts (NOT RUN, PASSED, FAILED, BLOCKED), verification.service.test.ts

**MVP reached after this phase.**

## Database models added

VerificationRun (with migration).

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
| Git tag                        | `phase-14-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
