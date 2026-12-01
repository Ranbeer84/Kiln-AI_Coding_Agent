# Phase 06 — Ask mode (read-only assistant)

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 2 — Agent intelligence                                                                        |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 5 exit gate passed                                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** an assistant that answers programming questions and explains files, functions, and architecture using only read_file, list_files, and search_code. No write tools, no terminal.

## Exit gate

It answers “Explain this project”, “How does authentication work?”, “Where are database connections configured?”, and “Why might this API return a 500?” from real workspace content, not invented files.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create:** pkg/protocol/modes.ts, pkg/agent/mode-policies.ts, pkg/agent/ask/simple-ask-loop.ts (temporary, removed in Phase 9), pkg/agent/prompts/system-base.ts, untrusted-data.ts, ask.prompt.ts, pkg/workspace/search.ts, pkg/tools/definitions/search-code.tool.ts, S/agent/ask-runner.ts, W/features/chat/FileReference.tsx (file references that open in the editor), evals/ask/cases.json

- **Modify:** S/routes/tasks.routes.ts (accept mode ask), W/features/chat/ChatPanel.tsx (mode badge)

- **Tests:** search.test.ts, mode-policies.test.ts (write tools denied in Ask), simple-ask-loop.test.ts (scripted mock LLM), ask-runner.test.ts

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
| Git tag                        | `phase-06-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
