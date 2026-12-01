# Phase 19 — Observability and performance

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 5 — Reliability, security, production engineering                                             |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 18 exit gate passed                                                                     |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** structured logging with request and task IDs; tool execution metrics; LLM latency; token usage and cost tracking; command latency; task duration; error classification; dashboards for the metrics in section 20.

## Exit gate

A failed task can be investigated from logs, metrics, and task events without guessing.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create (server):** S/lib/correlation.ts, S/lib/metrics.ts, S/plugins/metrics.ts, S/routes/metrics.routes.ts, S/services/usage.service.ts

- **Create (other):** pkg/llm/pricing.ts, W/features/usage/UsagePanel.tsx, infrastructure/monitoring/prometheus.yml, infrastructure/monitoring/grafana/dashboards/kiln-agent.json, docs/observability.md

- **Modify:** pkg/shared/logger.ts (task, tool, and correlation IDs), the tool dispatcher (metrics), the LLM adapters (latency and tokens), the sandbox manager (startup time), the orchestrator (duration, error classification), docker-compose.yml (monitoring profile)

- **Tests:** metrics.test.ts, pricing.test.ts, usage.service.test.ts, correlation.test.ts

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
| Git tag                        | `phase-19-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
