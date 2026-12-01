# Phase 07 — Repository context engine

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 2 — Agent intelligence                                                                        |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 6 exit gate passed                                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** repository scanning, file classification, ignore rules, metadata, symbol extraction, chunking, search indexing, relevance ranking, context budgets, dependency awareness. Start simple: file listing → filename search → keyword search → read relevant files → rank → add to context. Embeddings come later if needed.

## Exit gate

In a multi-file repository the agent finds the relevant files without loading the whole repository into the prompt.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Prisma:** ProjectFileMetadata model, migration

- **Create (context package):** pkg/context/scanner.ts, ignore.ts, classifier.ts, metadata.ts, project-metadata.ts, symbols/index.ts, symbols/typescript.ts, symbols/python.ts, chunker.ts, indexer.ts, search.ts, ranker.ts, budget.ts, token-counter.ts, dependency-graph.ts, assembler.ts

- **Create (server and fixtures):** S/repositories/file-metadata.repository.ts, S/services/context.service.ts, S/routes/context.routes.ts (index status and search preview), fixtures/projects/react-vite-app/, fixtures/projects/flask-api/

- **Modify:** the Ask loop to build its context through the assembler; search-code.tool.ts to use the context search

- **Tests:** scanner.test.ts, ignore.test.ts, classifier.test.ts, symbols/typescript.test.ts, symbols/python.test.ts, chunker.test.ts, search.test.ts, ranker.test.ts, budget.test.ts, dependency-graph.test.ts, assembler.test.ts, context.routes.test.ts

## Database models added

ProjectFileMetadata (with migration).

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
| Git tag                        | `phase-07-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
