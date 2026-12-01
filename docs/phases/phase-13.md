# Phase 13 — Terminal and sandbox execution

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 3 — Execution engine                                                                          |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 12 exit gate passed                                                                     |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** sandbox manager and container lifecycle; scoped workspace mount; command execution with stdout and stderr streaming; exit codes; timeouts; CPU and memory limits; process termination; cleanup; network policy. First commands: npm/pnpm install, run dev, build, test.

## Exit gate

The agent runs commands in isolation, streams output, captures results, and terminates processes safely. Agent commands never run on the host.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Prisma:** ApprovalRequest model, migration

- **Create (sandbox package):** pkg/protocol/sandbox.ts, approval.ts; pkg/sandbox/sandbox-manager.ts, docker-client.ts, container-lifecycle.ts, exec.ts, pty.ts, output-buffer.ts, limits.ts, mounts.ts, network-policy.ts, process-tracker.ts, cleanup.ts, images.ts, runtime.ts, env-filter.ts, errors.ts

- **Create (tools and policy):** pkg/tools/definitions/run-command.tool.ts, install-dependencies.tool.ts, get-terminal-output.tool.ts, policy/rules/command.rule.ts, policy/rules/network.rule.ts

- **Create (server):** S/plugins/websocket.ts, S/repositories/approval.repository.ts, S/services/sandbox.service.ts, approval.service.ts, S/routes/sandbox.routes.ts, terminal.routes.ts (WebSocket for the interactive terminal), approvals.routes.ts (approve, reject)

- **Create (web):** W/stores/terminal.store.ts, W/features/terminal/TerminalPanel.tsx (xterm.js), TerminalTabs.tsx, useTerminal.ts

- **Create (infrastructure, scripts, docs):** infrastructure/docker/sandbox-base.Dockerfile, sandbox-node.Dockerfile, sandbox-python.Dockerfile, infrastructure/gvisor/install-runsc.sh, daemon.json.example, README.md, scripts/build-sandbox-images.sh, scripts/cleanup-orphans.ts, docs/decisions/0005-sandbox-runtime.md

- **Modify:** pkg/agent/state-machine.ts and orchestrator.ts (PAUSED on approval, resume on decision), pkg/tools/policy/policy-engine.ts, S/config/env.ts (image names, limits, runtime), W/components/layout/WorkspaceLayout.tsx (terminal panel)

- **Tests (several need Docker):** exec.test.ts, limits.test.ts, timeout.test.ts, cleanup.test.ts, env-filter.test.ts, network-policy.test.ts, process-tracker.test.ts, command.rule.test.ts, approval.service.test.ts, sandbox.routes.test.ts

## Database models added

ApprovalRequest (with migration).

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
| Git tag                        | `phase-13-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
