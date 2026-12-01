# Phase 02 — Workspace and file system

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 1 — Foundations                                                                               |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 1 exit gate passed                                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** workspace create/list/open/delete policy; file tree; read, create, update, delete files; directory creation; path validation and workspace-root enforcement; symlink validation; file-size limits; exclusion of secrets and noise directories. Implement the first tools: list_files, read_file, create_file, edit_file, delete_file.

## Exit gate

Create a workspace, populate it, browse the tree, read files, and make controlled changes through the backend — with path-traversal attempts rejected.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Prisma:** Project and Workspace models, first migration, prisma/seed.ts

- **Create (workspace package):** pkg/workspace/errors.ts, limits.ts, path-guard.ts, ignore-rules.ts, file-ops.ts, file-tree.ts, workspace-manager.ts, git-import.ts

- **Create (tools, plain handlers for now):** pkg/tools/definitions/list-files.tool.ts, read-file.tool.ts, create-file.tool.ts, edit-file.tool.ts, delete-file.tool.ts

- **Create (shared libraries):** pkg/protocol/workspace.ts, pkg/shared/ids.ts

- **Create (server):** S/repositories/project.repository.ts, workspace.repository.ts, S/services/project.service.ts, workspace.service.ts, S/routes/projects.routes.ts, workspaces.routes.ts (create, list, open, delete, file tree, read, write, delete file, create directory, import repository)

- **Create (other):** scripts/db-reset.sh, scripts/seed-demo-workspace.ts, fixtures/projects/node-express-api/

- **Modify:** S/app.ts, S/routes/index.ts, S/config/env.ts (workspace root, size limits)

- **Tests:** path-guard.test.ts (traversal, absolute paths, symlink escape), file-ops.test.ts, limits.test.ts, ignore-rules.test.ts, workspace-manager.test.ts, workspaces.routes.test.ts

## Database models added

Project, Workspace (with migration).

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
| Git tag                        | `phase-02-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
