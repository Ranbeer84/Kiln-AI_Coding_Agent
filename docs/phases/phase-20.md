# Phase 20 — Security hardening

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 5 — Reliability, security, production engineering                                             |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 19 exit gate passed                                                                     |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

Security is built into every earlier phase; this phase tests and hardens it.

**Build:** the centralized policy engine; secret detection and redaction; dependency risk controls; isolated preview routing; strict tool schemas and permissions; resource limits; controlled egress; every mitigation in section 19.

## Exit gate

Security tests that try to escape the workspace, read host files, abuse tool permissions, exhaust resources, and expose secrets are blocked or handled safely.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create (hardening):** pkg/shared/secret-detector.ts, pkg/context/secret-exclusion.ts, pkg/tools/policy/rules/secret.rule.ts, S/plugins/rate-limit.ts, S/plugins/security-headers.ts, infrastructure/docker/seccomp-profile.json, scripts/security-smoke.sh

- **Create (security tests in apps/server/test/security/):** path-traversal.sec.test.ts, symlink-escape.sec.test.ts, prompt-injection.sec.test.ts, tool-permission-abuse.sec.test.ts, resource-exhaustion.sec.test.ts, secret-leakage.sec.test.ts, container-escape-probe.sec.test.ts, preview-isolation.sec.test.ts

- **Modify:** pkg/tools/policy/policy-engine.ts (single central policy), pkg/sandbox/container-lifecycle.ts and limits.ts (seccomp, dropped capabilities, read-only root filesystem, no-new-privileges), pkg/shared/redact.ts, pkg/workspace/git-import.ts (restrict URLs, clone inside the sandbox), docs/security.md and docs/threat-model.md (final versions)

## Open decisions due

- **Approval policy details** (decide by Phase 8 / 20): Centralized policy engine.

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
| Git tag                        | `phase-20-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
