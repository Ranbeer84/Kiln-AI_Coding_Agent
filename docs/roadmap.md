# Kiln — Roadmap and Build Plan

> Reference sections 25–28 (phases) and 30, 32–34 (file plan per phase). Section numbers refer to `kiln-reference.md` (v1.0, 24 November 2026); extracted during Phase 0.

## 25. Build strategy

The build is divided into **6 stages and 22 phases (P0–P21)**. Each phase produces something that works, and you do not start the next until its exit gate passes.

| Stage | Theme                                              | Phases  |
| ----- | -------------------------------------------------- | ------- |
| 1     | Foundations: skeleton and core infrastructure      | P0–P4   |
| 2     | Agent intelligence: LLM, context, tools, Ask agent | P5–P9   |
| 3     | Execution engine: edit, run, verify                | P10–P14 |
| 4     | Product experience: repair, preview, modes         | P15–P17 |
| 5     | Reliability and security                           | P18–P20 |
| 6     | Release                                            | P21     |

**MVP milestone: after Phase 14** you have a usable coding agent — open a workspace, ask questions, plan, create and edit code, review diffs, run commands in a sandbox, run builds and tests, analyze failures, stream progress, and cancel. Phases 15–21 make it autonomous, reliable, and polished.

**Cycle for every phase:** (1) concept and design, (2) architecture and contracts, (3) implementation plan in small tasks, (4) code, (5) tests, (6) verification gate, (7) documentation of decisions and commands, (8) Git checkpoint commit.

**Rules:** one phase at a time; understand before coding; small changes; test everything; no progress without passing the gate; keep documentation current; treat security, cancellation, limits, and failure handling as required, not optional; build the simplest thing that preserves the architecture.

**Advice:** build the agent brain first — prompt → AI → tool call → read/write files → run code → observe errors → AI fixes → final result. If that loop is reliable, the IDE is just the interface around it. Keep Phases 1 and 3 minimal, and after Phase 9 consider a headless command-line harness so you can exercise the loop without the full UI.

## Stage 1 — Foundations

### Phase 0 — Project setup and engineering foundation

**Build:** Git repo, pnpm workspace, TypeScript, ESLint and Prettier, environment config, Docker Compose with PostgreSQL and Redis, logging, shared tsconfigs. Also: audit the Cloud IDE Platform for reusable sandbox and orchestration code, and draft the initial threat model.

**Exit gate:** monorepo installs; typechecks pass; frontend and backend start; PostgreSQL and Redis connections work; tests run.

### Phase 1 — Core backend and application shell

**Build:** Fastify server, routing structure, error middleware, Zod request validation, config management, health endpoints; React app shell with navigation, workspace layout, responsive basics, loading and error states.

**Exit gate:** frontend talks to backend; health check works; errors use one consistent format; the shell is ready for workspace features.

### Phase 2 — Workspace and file system

**Build:** workspace create/list/open/delete policy; file tree; read, create, update, delete files; directory creation; path validation and workspace-root enforcement; symlink validation; file-size limits; exclusion of secrets and noise directories. Implement the first tools: list_files, read_file, create_file, edit_file, delete_file.

**Exit gate:** create a workspace, populate it, browse the tree, read files, and make controlled changes through the backend — with path-traversal attempts rejected.

### Phase 3 — Editor and workspace UI

**Build:** Monaco, tabs, open files, tree interactions, syntax highlighting, in-file search, save, dirty-state indicators, keyboard shortcuts, editor settings.

**Exit gate:** a user can open, edit, save, and navigate a project without any AI.

### Phase 4 — Task system and event protocol

**Build:** task create/get/list/cancel; the lifecycle state machine; task state tracking; event persistence with sequence IDs; SSE connection, reconnection, and replay (event types in section 12).

**Exit gate:** create a task, stream its events live, disconnect, reconnect, replay missed events, and cancel reliably.

## Stage 2 — Agent Intelligence

### Phase 5 — LLM provider integration

**Build:** the provider abstraction (generate, stream, usage) and adapters for OpenAI and Anthropic; model configuration; server-side API key handling; streaming; message history; system prompts; token and usage tracking; timeouts, retries, and provider error handling. Do not hardcode the agent to one provider.

**Exit gate:** send a prompt, stream the response to the UI, keep the conversation, and handle provider failures gracefully.

### Phase 6 — Ask mode (read-only assistant)

**Build:** an assistant that answers programming questions and explains files, functions, and architecture using only read_file, list_files, and search_code. No write tools, no terminal.

**Exit gate:** it answers “Explain this project”, “How does authentication work?”, “Where are database connections configured?”, and “Why might this API return a 500?” from real workspace content, not invented files.

### Phase 7 — Repository context engine

**Build:** repository scanning, file classification, ignore rules, metadata, symbol extraction, chunking, search indexing, relevance ranking, context budgets, dependency awareness. Start simple: file listing → filename search → keyword search → read relevant files → rank → add to context. Embeddings come later if needed.

**Exit gate:** in a multi-file repository the agent finds the relevant files without loading the whole repository into the prompt.

### Phase 8 — Tool-calling framework

**Build:** tool registry; Zod input schemas; argument validation; dispatch; structured results and errors; timeouts; permissions; tool-call logging. Core interface: name, description, inputSchema, and execute(input, context). Initial read tools: list_files, read_file, search_code, get_file_info.

**Exit gate:** the LLM requests a tool, the backend validates the arguments, executes it, and returns the result to the model.

### Phase 9 — Agent orchestrator and Ask agent

**Build:** the orchestrator and agent loop; tool-call cycle; context assembly; message management; event emission; loop, token, tool, and time budgets; cancellation.

**Exit gate:** the Ask agent autonomously reads several files, searches, reasons across the repository, and produces a grounded answer.

## Stage 3 — Execution Engine

### Phase 10 — Plan mode and task planning

**Build:** request analysis, task decomposition, plan generation, step dependencies, execution order, risk classification, progress tracking, plan modification.

**Exit gate:** for a request like “Add JWT authentication to my Flask app” the agent produces a structured plan with steps, dependencies, risks, and measurable completion criteria.

### Phase 11 — File editing engine

**Build:** patch-based editing (not whole-file overwrites), patch validation and apply, diff generation, change tracking, checkpoints, rollback, concurrent-write protection. Flow: propose change → validate target → generate patch → validate patch → checkpoint → apply → diff → notify frontend.

**Exit gate:** reliably create files, modify files, make multi-file changes, preserve unrelated code, detect patch failures, and undo changes.

### Phase 12 — Code diff and change review

**Build:** diff engine with unified and inline views; added/deleted/modified detection; change summaries; accept and reject; restore checkpoints.

**Exit gate:** every AI change is visible, reviewable, and reversible.

### Phase 13 — Terminal and sandbox execution

**Build:** sandbox manager and container lifecycle; scoped workspace mount; command execution with stdout and stderr streaming; exit codes; timeouts; CPU and memory limits; process termination; cleanup; network policy. First commands: npm/pnpm install, run dev, build, test.

**Exit gate:** the agent runs commands in isolation, streams output, captures results, and terminates processes safely. Agent commands never run on the host.

### Phase 14 — Verification and debugging engine

**Build:** detect project type, package manager, and available scripts; build, test, lint, and typecheck verification; error capture and parsing; mapping errors to files and lines; the NOT RUN / PASSED / FAILED / BLOCKED reporting model.

**Exit gate:** the agent runs a project’s build and tests, understands failures, and reports real verification results.

**MVP reached.** Run the acceptance test from section 8 as far as this phase allows before moving on.

## Stage 4 — Product Experience

### Phase 15 — Autonomous repair loop

**Build:** error analysis, repair planning, targeted changes, re-verification, a repair budget, and failure reporting. Loop: implement → verify → if it fails, analyze → plan repair → modify → re-verify → stop and report when the budget is spent. Rules: at most 2 attempts initially, no infinite loops, no uncontrolled rewrites, every repair followed by verification, checkpoints preserved.

**Exit gate:** the agent fixes simple errors it introduced, verifies the fix, and stops when its repair budget is exhausted, reporting what it could not fix.

### Phase 16 — Live preview system

**Build:** start the dev server, detect readiness and the assigned port, preview gateway and preview URL, server logs, restart and shutdown, preview health monitoring. Flow: user requests preview → sandbox starts dev server → logs read until ready → gateway issues a URL → UI displays it.

**Exit gate:** a user can launch a supported project and view it in a preview pane through the controlled gateway.

### Phase 17 — Agent modes and interaction controls

**Build:** the Ask, Plan, Build, and Debug presets over the one engine; user controls to approve a plan, stop, cancel, retry, continue, approve risky actions, review diffs, and undo changes.

**Exit gate:** the user can switch workflows, control execution, and interrupt running tasks safely.

## Stage 5 — Reliability, Security, and Production Engineering

### Phase 18 — Persistence and recovery

**Build:** the full database schema (section 18) and persistence of workspaces, tasks, conversations, messages, tool executions, events, and checkpoints; task resumption and recovery after a server restart.

**Exit gate:** restart the backend during an agent task; the system recovers state, preserves work, and correctly decides whether the task can safely resume.

### Phase 19 — Observability and performance

**Build:** structured logging with request and task IDs; tool execution metrics; LLM latency; token usage and cost tracking; command latency; task duration; error classification; dashboards for the metrics in section 20.

**Exit gate:** a failed task can be investigated from logs, metrics, and task events without guessing.

### Phase 20 — Security hardening

Security is built into every earlier phase; this phase tests and hardens it.

**Build:** the centralized policy engine; secret detection and redaction; dependency risk controls; isolated preview routing; strict tool schemas and permissions; resource limits; controlled egress; every mitigation in section 19.

**Exit gate:** security tests that try to escape the workspace, read host files, abuse tool permissions, exhaust resources, and expose secrets are blocked or handled safely.

## Stage 6 — Release

### Phase 21 — Testing, deployment, and launch

**Testing:** unit tests (tools, state transitions, policies, parsers); integration tests across LLM → orchestrator → tools → sandbox → verification; end-to-end tests of full user workflows with Playwright; failure tests (crashes, timeouts, disconnects, malformed tool calls, cancellation); security tests.

**Deployment:** production frontend build, backend, PostgreSQL, and Redis; Docker image management; secrets management; HTTPS and domain; logging and monitoring; backups; database migrations; CI/CD.

**Exit gate:** clean installation works; build and all critical tests pass; security checks pass; a user can create a workspace, chat with the agent, have it understand context, create and edit files, execute in the sandbox, verify, repair basic failures, launch a preview, cancel a task, and revert changes; the application can be deployed.

## 26. Phase tracker

Mark a phase complete only when its exit gate passes. Progress: 0 / 22.

- ☐ **Stage 1:** P0 Setup · P1 Backend and shell · P2 Workspace and file system · P3 Editor UI · P4 Task system and events

- ☐ **Stage 2:** P5 LLM provider · P6 Ask mode · P7 Context engine · P8 Tool framework · P9 Orchestrator and Ask agent

- ☐ **Stage 3:** P10 Plan mode · P11 File editing engine · P12 Diff review · P13 Sandbox execution · P14 Verification (**MVP**)

- ☐ **Stage 4:** P15 Repair loop · P16 Live preview · P17 Modes and controls

- ☐ **Stage 5:** P18 Persistence and recovery · P19 Observability · P20 Security hardening

- ☐ **Stage 6:** P21 Testing, deployment, launch

## 27. Mapping to the coarse roadmap

The specification’s 9-step roadmap maps onto the 22 phases like this:

| Coarse step            | Focus                                                     | Phases        |
| ---------------------- | --------------------------------------------------------- | ------------- |
| 0 — Discovery          | Audit Cloud IDE Platform, finalize scope and threat model | P0            |
| 1 — Workspace shell    | IDE layout, explorer, editor                              | P1–P3         |
| 2 — AI streaming       | Provider abstraction, streaming, Ask mode                 | P4–P6         |
| 3 — Tool agent         | Tools, context, orchestrator, planning, editing           | P7–P11        |
| 4 — Execution          | Sandbox, terminal, limits                                 | P13           |
| 5 — Verify and repair  | Build/test, bounded repair                                | P14–P15       |
| 6 — Preview and review | Diff review, checkpoints, preview                         | P12, P16, P17 |
| 7 — Hardening          | Persistence, observability, security                      | P18–P20       |
| 8 — Release prep       | Testing, deployment, polish                               | P21           |

## 28. Next steps

- Write the **Phase 0 implementation blueprint**: exact repo layout, package responsibilities, dependencies, commands, environment configuration, and the first coding tasks.

- Audit the Cloud IDE Platform for reusable sandbox, orchestration, Redis, and session code, and record the reuse decision.

- Settle the early open decisions in section 23 (local-first vs hosted, authentication).

- Build Phase 0, pass its gate, commit, and only then start Phase 1.

## 30. How to read the next two sections

- **[P#]** after a file means the phase that creates it. Files without a tag in a later phase’s list are existing files that phase modifies.

- In section 32, the prefixes **S/** = apps/server/src/, **W/** = apps/web/src/, and **pkg/name/** = packages/name/src/.

- Choices not fixed by the earlier documents (Zustand and TanStack Query on the web, simple-git for repository import, a WebSocket for the interactive terminal) are recommendations. Change them in the phase where they first appear.

## 32. Files coded in each phase

Prefixes: **S/** = apps/server/src/, **W/** = apps/web/src/, **pkg/name/** = packages/name/src/. “Create” means new files; “Modify” means existing files you change. Test files are listed by name and sit beside the code they test.

### Phase 0 — Project setup and engineering foundation

- **Root config:** .editorconfig, .gitignore, .gitattributes, .nvmrc, .npmrc, .prettierrc, .prettierignore, .env.example, eslint.config.js, tsconfig.base.json, tsconfig.json, vitest.workspace.ts, package.json, pnpm-workspace.yaml, docker-compose.yml, README.md, LICENSE, CONTRIBUTING.md

- **Tooling:** .github/workflows/ci.yml, .vscode/extensions.json, .vscode/settings.json

- **Package skeletons:** package.json, tsconfig.json, vitest.config.ts, src/index.ts in apps/server, apps/web, and packages shared, protocol, llm, context, tools, workspace, sandbox, verification, agent, preview, ui

- **Web skeleton:** apps/web/index.html, vite.config.ts, tailwind.config.ts, postcss.config.js, W/main.tsx, W/vite-env.d.ts

- **Server:** S/index.ts (bare Fastify start), S/config/env.ts (Zod-validated environment), S/lib/prisma.ts, S/lib/redis.ts, apps/server/prisma/schema.prisma (datasource and generator only)

- **Shared:** pkg/shared/logger.ts

- **Infrastructure and scripts:** infrastructure/postgres/init.sql, infrastructure/redis/redis.conf, scripts/bootstrap.sh, scripts/dev.sh, scripts/check-env.ts, scripts/check-connections.ts

- **Docs:** docs/product-spec.md, architecture.md, roadmap.md, security.md, threat-model.md (first draft), decisions/0001-monorepo-and-stack.md (include the Cloud IDE Platform reuse decision), phases/phase-00.md

- **Tests:** logger.test.ts, env.test.ts, and one smoke test per package so the test run is green

### Phase 1 — Core backend and application shell

- **Create (server):** S/app.ts, S/lib/app-error.ts, S/plugins/request-id.ts, S/plugins/error-handler.ts, S/plugins/cors.ts, S/routes/index.ts, S/routes/health.routes.ts

- **Create (shared libraries):** pkg/shared/result.ts, constants.ts; pkg/protocol/errors.ts, api.ts; pkg/ui/tokens.css, tailwind-preset.ts, components/Button.tsx, Panel.tsx, Spinner.tsx, Badge.tsx

- **Create (web):** W/App.tsx, W/router.tsx, W/styles/globals.css, W/lib/api-client.ts, query-client.ts, utils.ts, W/pages/HomePage.tsx, WorkspacePage.tsx, NotFoundPage.tsx, W/components/layout/AppShell.tsx, TopBar.tsx, Sidebar.tsx, WorkspaceLayout.tsx, W/components/feedback/LoadingState.tsx, ErrorState.tsx, ErrorBoundary.tsx, W/hooks/useHealth.ts, apps/web/public/favicon.svg

- **Modify:** S/index.ts (use app.ts), S/config/env.ts, apps/web/tailwind.config.ts (load the UI preset)

- **Docs:** docs/api.md

- **Tests:** health.routes.test.ts, error-handler.test.ts, app-error.test.ts, api-client.test.ts, ErrorBoundary.test.tsx

### Phase 2 — Workspace and file system

- **Prisma:** Project and Workspace models, first migration, prisma/seed.ts

- **Create (workspace package):** pkg/workspace/errors.ts, limits.ts, path-guard.ts, ignore-rules.ts, file-ops.ts, file-tree.ts, workspace-manager.ts, git-import.ts

- **Create (tools, plain handlers for now):** pkg/tools/definitions/list-files.tool.ts, read-file.tool.ts, create-file.tool.ts, edit-file.tool.ts, delete-file.tool.ts

- **Create (shared libraries):** pkg/protocol/workspace.ts, pkg/shared/ids.ts

- **Create (server):** S/repositories/project.repository.ts, workspace.repository.ts, S/services/project.service.ts, workspace.service.ts, S/routes/projects.routes.ts, workspaces.routes.ts (create, list, open, delete, file tree, read, write, delete file, create directory, import repository)

- **Create (other):** scripts/db-reset.sh, scripts/seed-demo-workspace.ts, fixtures/projects/node-express-api/

- **Modify:** S/app.ts, S/routes/index.ts, S/config/env.ts (workspace root, size limits)

- **Tests:** path-guard.test.ts (traversal, absolute paths, symlink escape), file-ops.test.ts, limits.test.ts, ignore-rules.test.ts, workspace-manager.test.ts, workspaces.routes.test.ts

### Phase 3 — Editor and workspace UI

- **Create (UI package):** pkg/ui/components/Tabs.tsx, Tooltip.tsx, Dialog.tsx, ScrollArea.tsx, SplitPane.tsx, Kbd.tsx

- **Create (web core):** W/lib/monaco-setup.ts, W/stores/ui.store.ts, workspace.store.ts, editor.store.ts, W/hooks/useWorkspaces.ts, useFileTree.ts, useFile.ts, useShortcuts.ts

- **Create (features):** W/features/workspace/WorkspaceList.tsx, CreateWorkspaceDialog.tsx, ImportRepoDialog.tsx; W/features/explorer/FileExplorer.tsx, FileTreeNode.tsx, FileContextMenu.tsx, NewFileDialog.tsx; W/features/editor/EditorPane.tsx, MonacoEditor.tsx, EditorTabs.tsx, EditorTab.tsx, StatusBar.tsx, EditorSettingsDialog.tsx, language-map.ts

- **Modify:** W/pages/WorkspacePage.tsx, W/pages/HomePage.tsx, W/components/layout/WorkspaceLayout.tsx

- **Tests:** editor.store.test.ts (dirty state), language-map.test.ts, useShortcuts.test.ts, FileExplorer.test.tsx, EditorTabs.test.tsx

### Phase 4 — Task system and event protocol

- **Prisma:** Task and TaskEvent models, migration

- **Create (shared libraries):** pkg/protocol/task.ts, events.ts; pkg/shared/abort.ts, timeout.ts, redact.ts; pkg/agent/state-machine.ts, cancellation.ts

- **Create (server):** S/lib/event-bus.ts (Redis pub/sub), S/plugins/sse.ts, S/repositories/task.repository.ts, event.repository.ts, S/services/task.service.ts, event.service.ts, S/routes/tasks.routes.ts, events.routes.ts (SSE with replay from a cursor), S/dev/fake-task-runner.ts

- **Create (web):** W/lib/sse-client.ts, W/stores/task.store.ts, W/hooks/useTaskEvents.ts, W/features/timeline/EventLogPanel.tsx

- **Docs:** docs/event-protocol.md, docs/decisions/0002-sse-for-events.md

- **Tests:** state-machine.test.ts (every legal and illegal transition), event.service.test.ts (sequence order, replay), cancellation.test.ts, redact.test.ts, events.routes.test.ts (disconnect and reconnect), sse-client.test.ts

### Phase 5 — LLM provider integration

- **Prisma:** Conversation and Message models (with a usage field on Message), migration

- **Create (llm package):** pkg/llm/types.ts, provider.ts, models.ts, registry.ts, errors.ts, retry.ts, usage.ts, stream-normalizer.ts, adapters/openai.adapter.ts, adapters/anthropic.adapter.ts, adapters/mock.adapter.ts

- **Create (server):** pkg/protocol/conversation.ts, S/repositories/conversation.repository.ts, message.repository.ts, S/services/conversation.service.ts, S/routes/conversations.routes.ts (create conversation, send message, stream the reply)

- **Create (web):** W/stores/chat.store.ts, settings.store.ts, W/pages/SettingsPage.tsx, W/features/chat/ChatPanel.tsx, MessageList.tsx, MessageBubble.tsx, MarkdownRenderer.tsx, ChatInput.tsx, ModelSelector.tsx, useChat.ts

- **Modify:** S/config/env.ts (provider, model, API keys — server side only), S/routes/index.ts

- **Docs:** docs/decisions/0003-llm-provider.md

- **Tests:** openai.adapter.test.ts and anthropic.adapter.test.ts (recorded stream fixtures), stream-normalizer.test.ts, retry.test.ts, usage.test.ts, registry.test.ts, conversation.service.test.ts, useChat.test.ts

### Phase 6 — Ask mode (read-only assistant)

- **Create:** pkg/protocol/modes.ts, pkg/agent/mode-policies.ts, pkg/agent/ask/simple-ask-loop.ts (temporary, removed in Phase 9), pkg/agent/prompts/system-base.ts, untrusted-data.ts, ask.prompt.ts, pkg/workspace/search.ts, pkg/tools/definitions/search-code.tool.ts, S/agent/ask-runner.ts, W/features/chat/FileReference.tsx (file references that open in the editor), evals/ask/cases.json

- **Modify:** S/routes/tasks.routes.ts (accept mode ask), W/features/chat/ChatPanel.tsx (mode badge)

- **Tests:** search.test.ts, mode-policies.test.ts (write tools denied in Ask), simple-ask-loop.test.ts (scripted mock LLM), ask-runner.test.ts

### Phase 7 — Repository context engine

- **Prisma:** ProjectFileMetadata model, migration

- **Create (context package):** pkg/context/scanner.ts, ignore.ts, classifier.ts, metadata.ts, project-metadata.ts, symbols/index.ts, symbols/typescript.ts, symbols/python.ts, chunker.ts, indexer.ts, search.ts, ranker.ts, budget.ts, token-counter.ts, dependency-graph.ts, assembler.ts

- **Create (server and fixtures):** S/repositories/file-metadata.repository.ts, S/services/context.service.ts, S/routes/context.routes.ts (index status and search preview), fixtures/projects/react-vite-app/, fixtures/projects/flask-api/

- **Modify:** the Ask loop to build its context through the assembler; search-code.tool.ts to use the context search

- **Tests:** scanner.test.ts, ignore.test.ts, classifier.test.ts, symbols/typescript.test.ts, symbols/python.test.ts, chunker.test.ts, search.test.ts, ranker.test.ts, budget.test.ts, dependency-graph.test.ts, assembler.test.ts, context.routes.test.ts

### Phase 8 — Tool-calling framework

- **Prisma:** ToolExecution model, migration

- **Create (tools package):** pkg/protocol/tools.ts, pkg/tools/types.ts, registry.ts, dispatcher.ts, permissions.ts, context.ts, errors.ts, timeout.ts, tool-logger.ts, policy/types.ts, policy/policy-engine.ts, policy/rules/read.rule.ts, definitions/get-file-info.tool.ts, definitions/index.ts

- **Create (server and docs):** S/repositories/tool-execution.repository.ts, S/services/tool-execution.service.ts, docs/tool-catalog.md, docs/policy.md

- **Modify:** the five Phase 2 tools and search-code.tool.ts, converting each to the AgentTool interface with a Zod input schema

- **Tests:** registry.test.ts, dispatcher.test.ts (invalid arguments, unknown tool, timeout), permissions.test.ts, policy-engine.test.ts, and one test file per tool

### Phase 9 — Agent orchestrator and Ask agent

- **Create (agent package):** pkg/agent/orchestrator.ts, agent-loop.ts, budgets.ts, message-manager.ts, summarizer.ts, event-emitter.ts

- **Create (server):** S/agent/agent-runner.ts, S/agent/task-queue.ts (Redis-backed)

- **Create (web, scripts, evals):** W/features/timeline/TaskTimeline.tsx, TimelineStep.tsx, ToolCallCard.tsx, scripts/agent-cli.ts (headless harness), evals/run-evals.ts

- **Modify:** pkg/agent/cancellation.ts, pkg/agent/mode-policies.ts, S/services/task.service.ts, S/routes/tasks.routes.ts, W/features/chat/ChatPanel.tsx

- **Delete:** pkg/agent/ask/simple-ask-loop.ts, S/agent/ask-runner.ts

- **Tests:** agent-loop.test.ts (scripted LLM: text, tool call, finish), orchestrator.test.ts, budgets.test.ts (tool, time, and token limits), message-manager.test.ts, summarizer.test.ts, a cancellation-during-stream test, agent-runner.test.ts

### Phase 10 — Plan mode and task planning

- **Prisma:** TaskStep model, migration

- **Create (agent package):** pkg/protocol/plan.ts, pkg/agent/planner/plan-generator.ts, task-decomposer.ts, dependency-resolver.ts, risk-classifier.ts, plan-tracker.ts, plan-editor.ts, pkg/agent/prompts/plan.prompt.ts

- **Create (server, web, evals):** S/repositories/task-step.repository.ts, S/services/plan.service.ts, W/features/timeline/PlanView.tsx, PlanStepItem.tsx, evals/plan/cases.json

- **Modify:** pkg/agent/orchestrator.ts (PLANNING state, plan.created and plan.updated events), pkg/agent/mode-policies.ts (Plan preset)

- **Tests:** plan-generator.test.ts, task-decomposer.test.ts, dependency-resolver.test.ts (cycles, ordering), risk-classifier.test.ts, plan-tracker.test.ts, plan-editor.test.ts

### Phase 11 — File editing engine

- **Prisma:** Checkpoint model, migration

- **Create (workspace package):** pkg/protocol/checkpoint.ts, pkg/workspace/locks.ts, change-tracker.ts, patch/types.ts, patch/parse-patch.ts, patch/validate-patch.ts, patch/apply-patch.ts, checkpoint/checkpoint-manager.ts, checkpoint/snapshot-store.ts

- **Create (policy and prompts):** pkg/tools/policy/risk.ts, policy/rules/write.rule.ts, policy/rules/delete.rule.ts, pkg/agent/prompts/build.prompt.ts

- **Create (server):** S/repositories/checkpoint.repository.ts, S/services/checkpoint.service.ts, S/routes/checkpoints.routes.ts (list, rollback), docs/decisions/0004-checkpoint-strategy.md

- **Modify:** create-file, edit-file, and delete-file tools (patch-based edits, checkpoint before every write, file.changed events), pkg/tools/policy/policy-engine.ts, pkg/agent/mode-policies.ts (Build preset), pkg/agent/orchestrator.ts (checkpoint at task start)

- **Tests:** parse-patch.test.ts, validate-patch.test.ts, apply-patch.test.ts (failure detection, unrelated code preserved), checkpoint-manager.test.ts (restore), snapshot-store.test.ts, locks.test.ts (concurrent writes), change-tracker.test.ts, write.rule.test.ts, checkpoints.routes.test.ts

### Phase 12 — Code diff and change review

- **Create (workspace package):** pkg/protocol/diff.ts, pkg/workspace/diff/diff-engine.ts, unified-diff.ts, change-detector.ts, change-summary.ts

- **Create (server):** S/services/change-review.service.ts, S/routes/changes.routes.ts (diff, accept, reject, revert one file)

- **Create (web):** W/stores/diff.store.ts, W/features/diff/DiffViewer.tsx (Monaco diff editor), ChangedFilesList.tsx, ChangeSummary.tsx, ReviewToolbar.tsx, useTaskChanges.ts, W/features/editor/changeDecorations.ts

- **Modify:** W/features/editor/EditorPane.tsx (changed-line markers), W/features/timeline/TaskTimeline.tsx (link steps to their diffs)

- **Tests:** diff-engine.test.ts, unified-diff.test.ts, change-detector.test.ts (added, deleted, modified, renamed), change-summary.test.ts, change-review.service.test.ts, changes.routes.test.ts, DiffViewer.test.tsx

### Phase 13 — Terminal and sandbox execution

- **Prisma:** ApprovalRequest model, migration

- **Create (sandbox package):** pkg/protocol/sandbox.ts, approval.ts; pkg/sandbox/sandbox-manager.ts, docker-client.ts, container-lifecycle.ts, exec.ts, pty.ts, output-buffer.ts, limits.ts, mounts.ts, network-policy.ts, process-tracker.ts, cleanup.ts, images.ts, runtime.ts, env-filter.ts, errors.ts

- **Create (tools and policy):** pkg/tools/definitions/run-command.tool.ts, install-dependencies.tool.ts, get-terminal-output.tool.ts, policy/rules/command.rule.ts, policy/rules/network.rule.ts

- **Create (server):** S/plugins/websocket.ts, S/repositories/approval.repository.ts, S/services/sandbox.service.ts, approval.service.ts, S/routes/sandbox.routes.ts, terminal.routes.ts (WebSocket for the interactive terminal), approvals.routes.ts (approve, reject)

- **Create (web):** W/stores/terminal.store.ts, W/features/terminal/TerminalPanel.tsx (xterm.js), TerminalTabs.tsx, useTerminal.ts

- **Create (infrastructure, scripts, docs):** infrastructure/docker/sandbox-base.Dockerfile, sandbox-node.Dockerfile, sandbox-python.Dockerfile, infrastructure/gvisor/install-runsc.sh, daemon.json.example, README.md, scripts/build-sandbox-images.sh, scripts/cleanup-orphans.ts, docs/decisions/0005-sandbox-runtime.md

- **Modify:** pkg/agent/state-machine.ts and orchestrator.ts (PAUSED on approval, resume on decision), pkg/tools/policy/policy-engine.ts, S/config/env.ts (image names, limits, runtime), W/components/layout/WorkspaceLayout.tsx (terminal panel)

- **Tests (several need Docker):** exec.test.ts, limits.test.ts, timeout.test.ts, cleanup.test.ts, env-filter.test.ts, network-policy.test.ts, process-tracker.test.ts, command.rule.test.ts, approval.service.test.ts, sandbox.routes.test.ts

### Phase 14 — Verification and debugging engine

- **Prisma:** VerificationRun model (the VerificationResult entity of section 18), migration

- **Create (verification package):** pkg/protocol/verification.ts; pkg/verification/project-detector.ts, package-manager.ts, script-detector.ts, status.ts, error-mapper.ts, pipeline.ts, report.ts, runners/build.runner.ts, test.runner.ts, lint.runner.ts, typecheck.runner.ts, runtime.runner.ts, parsers/tsc.parser.ts, eslint.parser.ts, vitest.parser.ts, jest.parser.ts, pytest.parser.ts, generic.parser.ts

- **Create (agent, server, web):** pkg/tools/definitions/run-tests.tool.ts, pkg/agent/verification-step.ts, S/repositories/verification-run.repository.ts, S/services/verification.service.ts, S/routes/verification.routes.ts, W/features/timeline/VerificationCard.tsx

- **Create (fixtures and evals):** fixtures/verification/node-build-pass/, node-build-fail/, node-test-fail/, python-pytest-fail/, evals/build/acceptance-task-manager.json

- **Modify:** pkg/agent/orchestrator.ts (VERIFYING state), pkg/agent/event-emitter.ts (verification.started and verification.result), pkg/tools/definitions/index.ts

- **Tests:** project-detector.test.ts, package-manager.test.ts, script-detector.test.ts, one test per parser, error-mapper.test.ts, pipeline.test.ts (NOT RUN, PASSED, FAILED, BLOCKED), verification.service.test.ts

**MVP reached after this phase.**

### Phase 15 — Autonomous repair loop

- **Create:** pkg/agent/repair/repair-loop.ts, failure-analyzer.ts, repair-budget.ts, pkg/agent/report/final-report.ts, pkg/agent/prompts/repair.prompt.ts, summary.prompt.ts, W/features/timeline/RepairAttemptCard.tsx, FinalReport.tsx, evals/repair/cases.json

- **Modify:** pkg/agent/orchestrator.ts (REPAIRING state), state-machine.ts, budgets.ts (repair count of 2), W/features/timeline/TaskTimeline.tsx

- **Tests:** repair-loop.test.ts (budget exhaustion), failure-analyzer.test.ts, repair-budget.test.ts, final-report.test.ts (never reports PASSED without evidence)

### Phase 16 — Live preview system

- **Create (preview package):** pkg/protocol/preview.ts; pkg/preview/preview-manager.ts, dev-server-commands.ts, port-detector.ts, readiness.ts, gateway.ts, route-token.ts, health-monitor.ts

- **Create (tools, server, web):** pkg/tools/definitions/get-preview-url.tool.ts, S/services/preview.service.ts, S/routes/preview.routes.ts, W/stores/preview.store.ts, W/features/preview/PreviewPane.tsx, PreviewToolbar.tsx, PreviewLogs.tsx, usePreview.ts, docs/decisions/0006-preview-routing.md

- **Modify:** pkg/sandbox/network-policy.ts and container-lifecycle.ts (reach the app port only through the gateway), S/config/env.ts (preview base URL), W/components/layout/WorkspaceLayout.tsx

- **Tests:** port-detector.test.ts, readiness.test.ts, gateway.test.ts (authorization, scoped tokens), route-token.test.ts, health-monitor.test.ts, preview.routes.test.ts

### Phase 17 — Agent modes and interaction controls

- **Create (agent):** pkg/agent/intent-classifier.ts, pause-resume.ts, prompts/debug.prompt.ts

- **Create (web):** W/features/modes/ModeSelector.tsx, W/features/approvals/ApprovalCard.tsx, ApprovalDialog.tsx, PlanApproval.tsx, W/features/chat/TaskControls.tsx (stop, cancel, retry, continue)

- **Modify:** pkg/agent/mode-policies.ts (final Ask, Plan, Build, Debug presets), orchestrator.ts, S/routes/tasks.routes.ts (continue, retry), S/services/task.service.ts, S/services/approval.service.ts, W/features/chat/ChatPanel.tsx, W/features/diff/ReviewToolbar.tsx (undo)

- **Tests:** intent-classifier.test.ts, pause-resume.test.ts, mode-policies.test.ts (per-mode tool allowlists), tasks.routes.test.ts (continue, retry, cancel), TaskControls.test.tsx

### Phase 18 — Persistence and recovery

- **Prisma:** User model and ownership relations on Project and Task, final migrations

- **Create (server):** S/repositories/user.repository.ts, S/recovery/recovery.service.ts, S/recovery/orphan-cleanup.job.ts, S/storage/artifact-store.ts, pkg/agent/resume.ts

- **Create (web):** W/pages/HistoryPage.tsx, W/features/history/ConversationList.tsx, TaskHistory.tsx

- **Modify:** S/index.ts (run recovery at boot), S/services/task.service.ts, S/routes/tasks.routes.ts and conversations.routes.ts (history listing), pkg/agent/orchestrator.ts, pkg/sandbox/cleanup.ts

- **Tests:** recovery.service.test.ts (restart during each lifecycle state), resume.test.ts (safe and unsafe to resume), artifact-store.test.ts, orphan-cleanup.test.ts

### Phase 19 — Observability and performance

- **Create (server):** S/lib/correlation.ts, S/lib/metrics.ts, S/plugins/metrics.ts, S/routes/metrics.routes.ts, S/services/usage.service.ts

- **Create (other):** pkg/llm/pricing.ts, W/features/usage/UsagePanel.tsx, infrastructure/monitoring/prometheus.yml, infrastructure/monitoring/grafana/dashboards/kiln-agent.json, docs/observability.md

- **Modify:** pkg/shared/logger.ts (task, tool, and correlation IDs), the tool dispatcher (metrics), the LLM adapters (latency and tokens), the sandbox manager (startup time), the orchestrator (duration, error classification), docker-compose.yml (monitoring profile)

- **Tests:** metrics.test.ts, pricing.test.ts, usage.service.test.ts, correlation.test.ts

### Phase 20 — Security hardening

- **Create (hardening):** pkg/shared/secret-detector.ts, pkg/context/secret-exclusion.ts, pkg/tools/policy/rules/secret.rule.ts, S/plugins/rate-limit.ts, S/plugins/security-headers.ts, infrastructure/docker/seccomp-profile.json, scripts/security-smoke.sh

- **Create (security tests in apps/server/test/security/):** path-traversal.sec.test.ts, symlink-escape.sec.test.ts, prompt-injection.sec.test.ts, tool-permission-abuse.sec.test.ts, resource-exhaustion.sec.test.ts, secret-leakage.sec.test.ts, container-escape-probe.sec.test.ts, preview-isolation.sec.test.ts

- **Modify:** pkg/tools/policy/policy-engine.ts (single central policy), pkg/sandbox/container-lifecycle.ts and limits.ts (seccomp, dropped capabilities, read-only root filesystem, no-new-privileges), pkg/shared/redact.ts, pkg/workspace/git-import.ts (restrict URLs, clone inside the sandbox), docs/security.md and docs/threat-model.md (final versions)

### Phase 21 — Testing, deployment, and launch

- **Create (end-to-end):** e2e/playwright.config.ts, e2e/tests/create-workspace.spec.ts, ask-mode.spec.ts, build-task.spec.ts (the section 8 acceptance test), cancel-task.spec.ts, rollback.spec.ts, preview.spec.ts, approval.spec.ts, failure-recovery.spec.ts

- **Create (integration and failure tests):** S/test/integration/pipeline.test.ts (LLM to orchestrator to tools to sandbox to verification), S/test/integration/failure-modes.test.ts (malformed tool calls, provider outage, database outage, sandbox crash, disconnects, cancellation)

- **Create (deployment):** apps/server/Dockerfile, apps/web/Dockerfile, docker-compose.prod.yml, infrastructure/proxy/Caddyfile, .github/workflows/e2e.yml, .github/workflows/release.yml, scripts/backup-db.sh, scripts/migrate-deploy.sh

- **Create (docs):** docs/deployment.md, docs/runbook.md, CHANGELOG.md, docs/phases/phase-21.md

- **Modify:** .github/workflows/ci.yml (build, tests, security checks, image builds), README.md (final install and usage guide)

## 33. Database models by phase

| Phase | Prisma models added                                |
| ----- | -------------------------------------------------- |
| P2    | Project, Workspace                                 |
| P4    | Task, TaskEvent                                    |
| P5    | Conversation, Message                              |
| P7    | ProjectFileMetadata                                |
| P8    | ToolExecution                                      |
| P10   | TaskStep                                           |
| P11   | Checkpoint                                         |
| P13   | ApprovalRequest                                    |
| P14   | VerificationRun                                    |
| P18   | User, plus ownership relations on Project and Task |

The MVP runs single-user, so ownership is added late (Phase 18) instead of threading authentication through every earlier phase.

## 34. Working order inside every phase

- Add or extend the shared schemas in pkg/protocol first.

- Write the package logic and its tests.

- Add the Prisma model and migration, then the repository, service, and route in apps/server.

- Build the web feature last.

- Write docs/phases/phase-NN.md, record any decision in docs/decisions/, run the exit gate, and commit with the tag phase-NN-complete.
