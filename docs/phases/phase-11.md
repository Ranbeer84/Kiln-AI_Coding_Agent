# Phase 11 — File editing engine

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 3 — Execution engine                                                                          |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 10 exit gate passed                                                                     |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** patch-based editing (not whole-file overwrites), patch validation and apply, diff generation, change tracking, checkpoints, rollback, concurrent-write protection. Flow: propose change → validate target → generate patch → validate patch → checkpoint → apply → diff → notify frontend.

## Exit gate

Reliably create files, modify files, make multi-file changes, preserve unrelated code, detect patch failures, and undo changes.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Prisma:** Checkpoint model, migration

- **Create (workspace package):** pkg/protocol/checkpoint.ts, pkg/workspace/locks.ts, change-tracker.ts, patch/types.ts, patch/parse-patch.ts, patch/validate-patch.ts, patch/apply-patch.ts, checkpoint/checkpoint-manager.ts, checkpoint/snapshot-store.ts

- **Create (policy and prompts):** pkg/tools/policy/risk.ts, policy/rules/write.rule.ts, policy/rules/delete.rule.ts, pkg/agent/prompts/build.prompt.ts

- **Create (server):** S/repositories/checkpoint.repository.ts, S/services/checkpoint.service.ts, S/routes/checkpoints.routes.ts (list, rollback), docs/decisions/0004-checkpoint-strategy.md

- **Modify:** create-file, edit-file, and delete-file tools (patch-based edits, checkpoint before every write, file.changed events), pkg/tools/policy/policy-engine.ts, pkg/agent/mode-policies.ts (Build preset), pkg/agent/orchestrator.ts (checkpoint at task start)

- **Tests:** parse-patch.test.ts, validate-patch.test.ts, apply-patch.test.ts (failure detection, unrelated code preserved), checkpoint-manager.test.ts (restore), snapshot-store.test.ts, locks.test.ts (concurrent writes), change-tracker.test.ts, write.rule.test.ts, checkpoints.routes.test.ts

## Database models added

Checkpoint (with migration).

## Open decisions due

- **Checkpoint implementation** (decide by Phase 11): Must snapshot content, not just filenames.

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
| Git tag                        | `phase-11-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
