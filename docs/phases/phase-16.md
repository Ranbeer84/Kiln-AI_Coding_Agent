# Phase 16 — Live preview system

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 4 — Product experience                                                                        |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 15 exit gate passed                                                                     |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** start the dev server, detect readiness and the assigned port, preview gateway and preview URL, server logs, restart and shutdown, preview health monitoring. Flow: user requests preview → sandbox starts dev server → logs read until ready → gateway issues a URL → UI displays it.

## Exit gate

A user can launch a supported project and view it in a preview pane through the controlled gateway.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create (preview package):** pkg/protocol/preview.ts; pkg/preview/preview-manager.ts, dev-server-commands.ts, port-detector.ts, readiness.ts, gateway.ts, route-token.ts, health-monitor.ts

- **Create (tools, server, web):** pkg/tools/definitions/get-preview-url.tool.ts, S/services/preview.service.ts, S/routes/preview.routes.ts, W/stores/preview.store.ts, W/features/preview/PreviewPane.tsx, PreviewToolbar.tsx, PreviewLogs.tsx, usePreview.ts, docs/decisions/0006-preview-routing.md

- **Modify:** pkg/sandbox/network-policy.ts and container-lifecycle.ts (reach the app port only through the gateway), S/config/env.ts (preview base URL), W/components/layout/WorkspaceLayout.tsx

- **Tests:** port-detector.test.ts, readiness.test.ts, gateway.test.ts (authorization, scoped tokens), route-token.test.ts, health-monitor.test.ts, preview.routes.test.ts

## Open decisions due

- **Network egress policy and preview routing** (decide by Phase 13 / 16): Needs threat-model review.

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
| Git tag                        | `phase-16-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
