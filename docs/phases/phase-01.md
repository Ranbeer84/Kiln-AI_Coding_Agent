# Phase 01 — Core backend and application shell

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 1 — Foundations                                                                               |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 0 exit gate passed                                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** Fastify server, routing structure, error middleware, Zod request validation, config management, health endpoints; React app shell with navigation, workspace layout, responsive basics, loading and error states.

## Exit gate

Frontend talks to backend; health check works; errors use one consistent format; the shell is ready for workspace features.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create (server):** S/app.ts, S/lib/app-error.ts, S/plugins/request-id.ts, S/plugins/error-handler.ts, S/plugins/cors.ts, S/routes/index.ts, S/routes/health.routes.ts

- **Create (shared libraries):** pkg/shared/result.ts, constants.ts; pkg/protocol/errors.ts, api.ts; pkg/ui/tokens.css, tailwind-preset.ts, components/Button.tsx, Panel.tsx, Spinner.tsx, Badge.tsx

- **Create (web):** W/App.tsx, W/router.tsx, W/styles/globals.css, W/lib/api-client.ts, query-client.ts, utils.ts, W/pages/HomePage.tsx, WorkspacePage.tsx, NotFoundPage.tsx, W/components/layout/AppShell.tsx, TopBar.tsx, Sidebar.tsx, WorkspaceLayout.tsx, W/components/feedback/LoadingState.tsx, ErrorState.tsx, ErrorBoundary.tsx, W/hooks/useHealth.ts, apps/web/public/favicon.svg

- **Modify:** S/index.ts (use app.ts), S/config/env.ts, apps/web/tailwind.config.ts (load the UI preset)

- **Docs:** docs/api.md

- **Tests:** health.routes.test.ts, error-handler.test.ts, app-error.test.ts, api-client.test.ts, ErrorBoundary.test.tsx

## Open decisions due

- **Authentication** (decide by Phase 1): A local-first MVP can defer it.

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
| Git tag                        | `phase-01-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
