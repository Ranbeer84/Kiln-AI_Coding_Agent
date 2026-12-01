# Phase 08 — Tool-calling framework

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 2 — Agent intelligence                                                                        |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 7 exit gate passed                                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** tool registry; Zod input schemas; argument validation; dispatch; structured results and errors; timeouts; permissions; tool-call logging. Core interface: name, description, inputSchema, and execute(input, context). Initial read tools: list_files, read_file, search_code, get_file_info.

## Exit gate

The LLM requests a tool, the backend validates the arguments, executes it, and returns the result to the model.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Prisma:** ToolExecution model, migration

- **Create (tools package):** pkg/protocol/tools.ts, pkg/tools/types.ts, registry.ts, dispatcher.ts, permissions.ts, context.ts, errors.ts, timeout.ts, tool-logger.ts, policy/types.ts, policy/policy-engine.ts, policy/rules/read.rule.ts, definitions/get-file-info.tool.ts, definitions/index.ts

- **Create (server and docs):** S/repositories/tool-execution.repository.ts, S/services/tool-execution.service.ts, docs/tool-catalog.md, docs/policy.md

- **Modify:** the five Phase 2 tools and search-code.tool.ts, converting each to the AgentTool interface with a Zod input schema

- **Tests:** registry.test.ts, dispatcher.test.ts (invalid arguments, unknown tool, timeout), permissions.test.ts, policy-engine.test.ts, and one test file per tool

## Database models added

ToolExecution (with migration).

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
| Git tag                        | `phase-08-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
