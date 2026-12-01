# Phase 21 — Testing, deployment, and launch

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 6 — Release                                                                                   |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 20 exit gate passed                                                                     |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Testing:** unit tests (tools, state transitions, policies, parsers); integration tests across LLM → orchestrator → tools → sandbox → verification; end-to-end tests of full user workflows with Playwright; failure tests (crashes, timeouts, disconnects, malformed tool calls, cancellation); security tests.

**Deployment:** production frontend build, backend, PostgreSQL, and Redis; Docker image management; secrets management; HTTPS and domain; logging and monitoring; backups; database migrations; CI/CD.

## Exit gate

Clean installation works; build and all critical tests pass; security checks pass; a user can create a workspace, chat with the agent, have it understand context, create and edit files, execute in the sandbox, verify, repair basic failures, launch a preview, cancel a task, and revert changes; the application can be deployed.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create (end-to-end):** e2e/playwright.config.ts, e2e/tests/create-workspace.spec.ts, ask-mode.spec.ts, build-task.spec.ts (the section 8 acceptance test), cancel-task.spec.ts, rollback.spec.ts, preview.spec.ts, approval.spec.ts, failure-recovery.spec.ts

- **Create (integration and failure tests):** S/test/integration/pipeline.test.ts (LLM to orchestrator to tools to sandbox to verification), S/test/integration/failure-modes.test.ts (malformed tool calls, provider outage, database outage, sandbox crash, disconnects, cancellation)

- **Create (deployment):** apps/server/Dockerfile, apps/web/Dockerfile, docker-compose.prod.yml, infrastructure/proxy/Caddyfile, .github/workflows/e2e.yml, .github/workflows/release.yml, scripts/backup-db.sh, scripts/migrate-deploy.sh

- **Create (docs):** docs/deployment.md, docs/runbook.md, CHANGELOG.md, docs/phases/phase-21.md

- **Modify:** .github/workflows/ci.yml (build, tests, security checks, image builds), README.md (final install and usage guide)

## Open decisions due

- **Hosting and deployment plan** (decide by Phase 21): Local prototype is not safe for multi-tenant hosting.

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
| Git tag                        | `phase-21-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
