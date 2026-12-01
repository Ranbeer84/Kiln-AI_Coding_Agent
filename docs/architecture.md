# Kiln — System Architecture

> Reference sections 9–13, 16–18, 20, 29 and 31 (how it works, naming, repository layout). Section numbers refer to `kiln-reference.md` (v1.0, 24 November 2026); extracted during Phase 0.

## 9. System architecture

```text
Browser IDE (React): chat · timeline · Monaco · explorer · diff · terminal · preview
        │  REST + SSE
API server: auth · projects · tasks · event stream · policy
   ├── Agent orchestrator: state machine · context · tool router · LLM adapter · verification
   └── Workspace & sandbox manager: files · processes · Docker/gVisor · limits · network
PostgreSQL (durable) + Redis (ephemeral) · Preview gateway → IDE
```

**Boundary rule:** the browser talks only to the API server; the API authorizes and persists tasks; the orchestrator runs the agent loop; tools cross a validated runtime boundary; project processes run only in the sandbox. The API and orchestrator run outside the sandbox. Provider keys and host credentials never enter it.

| Component          | Responsibility                                                                                                    |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Web IDE            | UI state, chat, editor, explorer, diff, terminal, preview, timeline. No provider keys, no direct host control.    |
| API server         | Authentication, project/task APIs, validation, event stream, policy checks. Never executes shell commands itself. |
| Task manager       | Durable task state, budgets, cancellation signals, approval status.                                               |
| Agent orchestrator | State machine, context assembly, planning, model/tool loop, verification routing, final summary.                  |
| Context service    | Project metadata, file search/selection, token budgets, exclusions.                                               |
| LLM adapter        | Provider calls, streaming and tool-call normalization. Does not execute tools.                                    |
| Tool runtime       | Schemas, argument validation, authorization, risk classification, dispatch.                                       |
| Workspace manager  | Path-safe file operations, search, diffs, checkpoints, workspace lifecycle.                                       |
| Sandbox manager    | Container lifecycle, resource limits, process tracking, stop and cleanup.                                         |
| Preview manager    | Authorized routing to a sandbox process; port and health mapping.                                                 |
| Persistence        | PostgreSQL as source of truth; Redis for locks, queues, cancellation signals.                                     |

**MVP deployment shape:** a modular monolith. Single-user, local-first. Hosted multi-tenant use requires a dedicated threat model before launch.

## 10. Technology stack

| Layer             | Choice                                                                           |
| ----------------- | -------------------------------------------------------------------------------- |
| Monorepo          | pnpm workspaces                                                                  |
| Frontend          | React + TypeScript, Tailwind CSS                                                 |
| Editor / terminal | Monaco Editor, xterm.js                                                          |
| Backend           | Node.js + TypeScript, Fastify                                                    |
| Validation        | Zod                                                                              |
| API / streaming   | REST + Server-Sent Events                                                        |
| Database / ORM    | PostgreSQL, Prisma                                                               |
| Cache / queue     | Redis                                                                            |
| AI                | LLM APIs with tool calling behind a provider adapter (OpenAI, Anthropic, Gemini) |
| Execution         | Docker; gVisor (runsc) where supported and tested                                |
| Preview           | Port proxy / preview gateway                                                     |
| Testing           | Vitest (unit/integration), Playwright (E2E)                                      |
| Auth              | Auth.js or equivalent (open)                                                     |
| Storage           | Local first; object storage later                                                |

Provider abstraction:

```ts
interface AIProvider {
  streamMessage(params: { messages: Message[]; tools?: AgentTool[] }): AsyncIterable<AIStreamEvent>;
}
```

Model choice can follow task complexity: fast/cheap models for simple edits and summaries, stronger reasoning models for analysis, architecture, and debugging.

## 11. The agent engine

**Agent loop.** Receive request → classify mode and policy → gather context → build bounded model context → call model (streaming) → model returns text, a tool call, or finish. Text streams to the UI. A tool call is schema-validated, permission-checked, approval-gated if needed, executed, its result captured (bounded and redacted), persisted, emitted as an event, and fed back to the model. Finish triggers the verification policy and the final report.

**Tools**

| Tool                 | Purpose              | Guardrails                                          |
| -------------------- | -------------------- | --------------------------------------------------- |
| list_files           | Explore workspace    | Path boundary, result limits                        |
| read_file            | Read source/config   | Path and size validation                            |
| search_code          | Search text/symbols  | Bounded results; exclude generated and secret files |
| get_file_info        | File metadata        | Read-only                                           |
| create_file          | Create files         | Workspace-only; checkpoint                          |
| edit_file            | Patch existing files | Validate path; conflict check; diff; checkpoint     |
| delete_file          | Delete files         | Policy gate; recoverable snapshot                   |
| run_command          | Run commands         | Sandbox, timeout, resource and command policy       |
| install_dependencies | Install packages     | Sandbox, network policy, lockfile-aware             |
| run_tests            | Run test suite       | Bounded output and runtime                          |
| get_terminal_output  | Read process output  | Truncation and secret filtering                     |
| get_preview_url      | Return preview route | Authorized workspace process/port only              |

**Budgets (configurable):** per-task tool-call ceiling, wall-clock deadline, per-command timeout, input/output token and cost budget, tool output byte/line limits, and a repair retry count (start at 2, tune in testing). Workspace mutations are serialized in the MVP.

**Lifecycle state machine**

```text
CREATED → CONTEXT_GATHERING → PLANNING → EXECUTING → VERIFYING → COMPLETED
EXECUTING/PLANNING → PAUSED (approval or clarification) → resume or reject
VERIFYING → REPAIRING → EXECUTING (only while repair budget remains)
VERIFYING → FAILED (checks fail, budget exhausted)
any active state → CANCELLED
```

Invariants: only the central state machine changes status; context collection and permission checks cannot be skipped; COMPLETED, FAILED, and CANCELLED are terminal; cancellation is idempotent; the terminal state is recorded after stop and cleanup attempts.

## 12. Event protocol and REST API

Every task emits immutable, ordered events:

```json
{
  "eventId": "uuid",
  "taskId": "uuid",
  "sequence": 42,
  "type": "tool.completed",
  "timestamp": "ISO-8601",
  "payload": {},
  "schemaVersion": 1
}
```

**Event types:** task.status, agent.message.delta, plan.created, plan.updated, step.started, step.completed, tool.started, tool.completed, tool.failed, file.changed, approval.requested, approval.resolved, verification.started, verification.result, task.completed, task.failed, task.cancelled.

**Delivery rules:** unique event ID; per-task monotonically increasing sequence; events persisted for replay; the UI treats events as immutable and rebuilds the timeline from them; payload size limits and secret redaction before persistence and streaming; reconnect with a sequence cursor and replay what was missed.

**Proposed REST API** (not frozen; version schemas before external clients depend on them):

| Endpoint                                       | Purpose                                   |
| ---------------------------------------------- | ----------------------------------------- |
| POST /api/projects, GET /api/projects/:id      | Create / get project                      |
| POST /api/tasks, GET /api/tasks/:id            | Start (mode + prompt) / get task          |
| POST /api/tasks/:id/cancel, /approve, /reject  | Cancel; resolve pending approval          |
| GET /api/tasks/:id/events                      | SSE event stream                          |
| GET /api/workspaces/:id/files, GET/POST …/file | List, read, write files (validated paths) |
| GET /api/workspaces/:id/diff                   | Task changes                              |
| POST /api/workspaces/:id/rollback              | Restore checkpoint                        |
| POST …/run, POST …/stop                        | Start / stop approved process             |
| GET /api/workspaces/:id/preview                | Resolve preview route                     |

## 13. Context assembly

**Inputs:** prompt and mode; project metadata (language, package manager, scripts, tree); relevant file excerpts chosen by search and read, within a token budget; plan and progress; tool definitions and policy; recent tool and verification results; relevant prior conversation.

**Rules:** never send the full repository by default; use targeted search and reads with size caps; treat files, comments, logs, and dependency output as untrusted data; exclude secrets and credential files; summarize older results as context grows; include file references in final summaries. Start with filename and keyword search plus ranking; add embeddings and vector search only if needed.

## 16. Verification and repair

Verification levels: **static** (syntax, format, typecheck), **build**, **tests**, **runtime** (start the app, health check, preview smoke test). Pipeline: choose checks from project scripts and task type → run in sandbox → on pass, summarize evidence; on failure, capture a structured failure → agent analyzes → repair if budget remains → re-run checks → otherwise report failure and partial work.

Every check is reported as exactly one of **NOT RUN, PASSED, FAILED, BLOCKED**. Missing verification is never represented as a pass. Rules: at most 2 repair attempts initially, no infinite loops, no uncontrolled file rewriting, every repair followed by verification, checkpoints preserved, and honest reporting when something cannot be fixed.

## 17. Cancellation, pause, and error handling

**Cancellation:** UI sends cancel → API records the request → orchestrator stops new tool calls and cancels model streaming → tool runtime propagates to the active process or container → brief wait, then force-stop → checkpoint safe state and clean temporary resources → record CANCELLED. Repeated requests must not duplicate cleanup. **Pause:** an approval pause persists the pending action and resumes only on an explicit decision.

| Failure                       | Response                                                              |
| ----------------------------- | --------------------------------------------------------------------- |
| Provider timeout / rate limit | Bounded retry with backoff when safe; otherwise pause or fail clearly |
| Invalid tool arguments        | Structured validation error returned to the model                     |
| Permission denied             | Explain policy reason; request approval if allowed                    |
| File conflict                 | Re-read and reconcile; never blindly overwrite                        |
| Sandbox unavailable           | Preserve edits; report verification BLOCKED                           |
| Command timeout               | Terminate; capture partial output and timeout state                   |
| Container crash               | Record failure; retry only within policy; clean up                    |
| Event disconnect              | Task continues; reconnect and replay                                  |
| Database outage               | Fail closed for new tasks and writes; no false completion claims      |

## 18. Persistence model

Entities: **User, Project, Workspace, Conversation/Message, Task, TaskStep, ToolExecution, TaskEvent, Checkpoint, ApprovalRequest, VerificationResult, ProjectFileMetadata.** PostgreSQL is the durable source of truth; Redis is never the sole storage for task state; events carry task-local sequence numbers; large outputs live in artifact storage with a DB reference; workspace files persist independently of task metadata; checkpoints reference recoverable snapshots, not just changed filenames.

## 20. Observability and metrics

Structured logs carry taskId, workspaceId, toolCallId, and a correlation ID; credentials are never logged. The task timeline is user-facing observability; operational logs and metrics are separate.

| Metric                                      | Why                             |
| ------------------------------------------- | ------------------------------- |
| Task completion rate, verification success  | Overall reliability and quality |
| Repair success rate                         | Debugging capability            |
| Time to verified result                     | User experience                 |
| Human intervention rate, rollback frequency | Trust and change quality        |
| Tool failure rate, LLM latency              | Tool and provider health        |
| Tokens and cost per task                    | Cost management                 |
| Sandbox startup time, cancellation time     | Execution performance           |

## 29. Naming conventions

| Item                  | Convention                                                                                                                        | Example                             |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Repository            | kiln                                                                                                                              | kiln/                               |
| Package scope         | @kiln/<package>                                                                                                                   | @kiln/agent, @kiln/sandbox          |
| File names            | kebab-case, with a suffix that shows the role                                                                                     | path-guard.ts, read-file.tool.ts    |
| Role suffixes         | .routes.ts, .service.ts, .repository.ts, .adapter.ts, .tool.ts, .rule.ts, .runner.ts, .parser.ts, .store.ts                       | tasks.routes.ts, openai.adapter.ts  |
| React components      | PascalCase, one component per file                                                                                                | FileExplorer.tsx                    |
| Hooks                 | useCamelCase.ts                                                                                                                   | useTaskEvents.ts                    |
| Tests                 | Unit/integration tests sit beside the code as *.test.ts; security tests are *.sec.test.ts; browser tests are *.spec.ts under e2e/ | apply-patch.test.ts                 |
| Environment variables | KILN_ prefix                                                                                                                      | KILN_DATABASE_URL, KILN_LLM_API_KEY |
| Docker images         | kiln-sandbox-<stack>                                                                                                              | kiln-sandbox-node                   |
| Runtime data          | .kiln-data/ (gitignored)                                                                                                          | .kiln-data/workspaces/<id>/         |
| Database and models   | Database kiln; Prisma models are PascalCase singular                                                                              | Task, TaskEvent                     |
| Git                   | One commit per finished phase, tagged phase-NN-complete                                                                           | phase-04-complete                   |

Every package also carries package.json, tsconfig.json, vitest.config.ts, and src/index.ts, all created in Phase 0. They are not repeated in the tree.

## 31. Complete repository tree

```text
kiln/
├── .github/workflows/
│   ├── ci.yml                         [P0, extended P21]
│   ├── e2e.yml                        [P21]
│   └── release.yml                    [P21]
├── .vscode/extensions.json, settings.json   [P0]
├── .kiln-data/                        runtime data, gitignored
│   ├── workspaces/<workspaceId>/      user project files          [P2]
│   ├── index/<workspaceId>/           context index               [P7]
│   ├── snapshots/<checkpointId>/      checkpoint snapshots        [P11]
│   └── artifacts/                     large command/tool output   [P18]
├── apps/
│   ├── server/
│   │   ├── Dockerfile                             [P21]
│   │   ├── prisma/
│   │   │   ├── schema.prisma                      [P0, grows each phase]
│   │   │   ├── migrations/                        [P2 onward]
│   │   │   └── seed.ts                            [P2]
│   │   ├── src/
│   │   │   ├── index.ts                           [P0]
│   │   │   ├── app.ts                             [P1]
│   │   │   ├── config/env.ts                      [P0]
│   │   │   ├── lib/
│   │   │   │   ├── prisma.ts, redis.ts            [P0]
│   │   │   │   ├── app-error.ts                   [P1]
│   │   │   │   ├── event-bus.ts                   [P4]
│   │   │   │   └── correlation.ts, metrics.ts     [P19]
│   │   │   ├── plugins/
│   │   │   │   ├── request-id.ts, error-handler.ts, cors.ts   [P1]
│   │   │   │   ├── sse.ts                         [P4]
│   │   │   │   ├── websocket.ts                   [P13]
│   │   │   │   ├── metrics.ts                     [P19]
│   │   │   │   └── rate-limit.ts, security-headers.ts   [P20]
│   │   │   ├── routes/
│   │   │   │   ├── index.ts, health.routes.ts     [P1]
│   │   │   │   ├── projects.routes.ts, workspaces.routes.ts   [P2]
│   │   │   │   ├── tasks.routes.ts, events.routes.ts          [P4]
│   │   │   │   ├── conversations.routes.ts        [P5]
│   │   │   │   ├── context.routes.ts              [P7]
│   │   │   │   ├── checkpoints.routes.ts          [P11]
│   │   │   │   ├── changes.routes.ts              [P12]
│   │   │   │   ├── sandbox.routes.ts, terminal.routes.ts, approvals.routes.ts   [P13]
│   │   │   │   ├── verification.routes.ts         [P14]
│   │   │   │   ├── preview.routes.ts              [P16]
│   │   │   │   └── metrics.routes.ts              [P19]
│   │   │   ├── services/
│   │   │   │   ├── project.service.ts, workspace.service.ts   [P2]
│   │   │   │   ├── task.service.ts, event.service.ts          [P4]
│   │   │   │   ├── conversation.service.ts        [P5]
│   │   │   │   ├── context.service.ts             [P7]
│   │   │   │   ├── tool-execution.service.ts      [P8]
│   │   │   │   ├── plan.service.ts                [P10]
│   │   │   │   ├── checkpoint.service.ts          [P11]
│   │   │   │   ├── change-review.service.ts       [P12]
│   │   │   │   ├── sandbox.service.ts, approval.service.ts    [P13]
│   │   │   │   ├── verification.service.ts        [P14]
│   │   │   │   ├── preview.service.ts             [P16]
│   │   │   │   └── usage.service.ts               [P19]
│   │   │   ├── repositories/
│   │   │   │   ├── project, workspace .repository.ts          [P2]
│   │   │   │   ├── task, event .repository.ts                 [P4]
│   │   │   │   ├── conversation, message .repository.ts       [P5]
│   │   │   │   ├── file-metadata.repository.ts    [P7]
│   │   │   │   ├── tool-execution.repository.ts   [P8]
│   │   │   │   ├── task-step.repository.ts        [P10]
│   │   │   │   ├── checkpoint.repository.ts       [P11]
│   │   │   │   ├── approval.repository.ts         [P13]
│   │   │   │   ├── verification-run.repository.ts [P14]
│   │   │   │   └── user.repository.ts             [P18]
│   │   │   ├── agent/
│   │   │   │   ├── ask-runner.ts                  [P6, replaced in P9]
│   │   │   │   └── agent-runner.ts, task-queue.ts [P9]
│   │   │   ├── recovery/recovery.service.ts, orphan-cleanup.job.ts   [P18]
│   │   │   ├── storage/artifact-store.ts          [P18]
│   │   │   └── dev/fake-task-runner.ts            [P4]
│   │   └── test/
│   │       ├── integration/pipeline.test.ts       [P21]
│   │       └── security/*.sec.test.ts             [P20]
│   └── web/
│       ├── index.html, vite.config.ts, tailwind.config.ts, postcss.config.js   [P0]
│       ├── Dockerfile                             [P21]
│       ├── public/favicon.svg                     [P1]
│       └── src/
│           ├── main.tsx, vite-env.d.ts            [P0]
│           ├── App.tsx, router.tsx                [P1]
│           ├── styles/globals.css                 [P1]
│           ├── lib/
│           │   ├── api-client.ts, query-client.ts, utils.ts   [P1]
│           │   ├── monaco-setup.ts                [P3]
│           │   └── sse-client.ts                  [P4]
│           ├── pages/
│           │   ├── HomePage, WorkspacePage, NotFoundPage .tsx   [P1]
│           │   ├── SettingsPage.tsx               [P5]
│           │   └── HistoryPage.tsx                [P18]
│           ├── components/
│           │   ├── layout/AppShell, TopBar, Sidebar, WorkspaceLayout .tsx   [P1]
│           │   └── feedback/LoadingState, ErrorState, ErrorBoundary .tsx    [P1]
│           ├── hooks/
│           │   ├── useHealth.ts                   [P1]
│           │   ├── useWorkspaces.ts, useFileTree.ts, useFile.ts, useShortcuts.ts   [P3]
│           │   └── useTaskEvents.ts               [P4]
│           ├── stores/
│           │   ├── ui.store.ts, workspace.store.ts, editor.store.ts   [P3]
│           │   ├── task.store.ts                  [P4]
│           │   ├── chat.store.ts, settings.store.ts   [P5]
│           │   ├── diff.store.ts                  [P12]
│           │   ├── terminal.store.ts              [P13]
│           │   └── preview.store.ts               [P16]
│           └── features/
│               ├── workspace/   WorkspaceList, CreateWorkspaceDialog, ImportRepoDialog .tsx   [P3]
│               ├── explorer/    FileExplorer, FileTreeNode, FileContextMenu, NewFileDialog .tsx   [P3]
│               ├── editor/      EditorPane, MonacoEditor, EditorTabs, EditorTab, StatusBar,
│               │                EditorSettingsDialog .tsx, language-map.ts   [P3]; changeDecorations.ts   [P12]
│               ├── chat/        ChatPanel, MessageList, MessageBubble, MarkdownRenderer, ChatInput,
│               │                ModelSelector .tsx, useChat.ts   [P5]; FileReference.tsx   [P6]; TaskControls.tsx   [P17]
│               ├── timeline/    EventLogPanel.tsx [P4]; TaskTimeline, TimelineStep, ToolCallCard .tsx [P9];
│               │                PlanView, PlanStepItem .tsx [P10]; VerificationCard.tsx [P14];
│               │                RepairAttemptCard, FinalReport .tsx [P15]
│               ├── diff/        DiffViewer, ChangedFilesList, ChangeSummary, ReviewToolbar .tsx, useTaskChanges.ts   [P12]
│               ├── terminal/    TerminalPanel, TerminalTabs .tsx, useTerminal.ts   [P13]
│               ├── preview/     PreviewPane, PreviewToolbar, PreviewLogs .tsx, usePreview.ts   [P16]
│               ├── modes/       ModeSelector.tsx   [P17]
│               ├── approvals/   ApprovalCard, ApprovalDialog, PlanApproval .tsx   [P17]
│               ├── history/     ConversationList, TaskHistory .tsx   [P18]
│               └── usage/       UsagePanel.tsx   [P19]
├── packages/
│   ├── shared/src/
│   │   ├── logger.ts                          [P0]
│   │   ├── result.ts, constants.ts            [P1]
│   │   ├── ids.ts                             [P2]
│   │   ├── abort.ts, timeout.ts, redact.ts    [P4]
│   │   └── secret-detector.ts                 [P20]
│   ├── protocol/src/
│   │   ├── errors.ts, api.ts                  [P1]
│   │   ├── workspace.ts                       [P2]
│   │   ├── task.ts, events.ts                 [P4]
│   │   ├── conversation.ts                    [P5]
│   │   ├── modes.ts                           [P6]
│   │   ├── tools.ts                           [P8]
│   │   ├── plan.ts                            [P10]
│   │   ├── checkpoint.ts                      [P11]
│   │   ├── diff.ts                            [P12]
│   │   ├── approval.ts, sandbox.ts            [P13]
│   │   ├── verification.ts                    [P14]
│   │   └── preview.ts                         [P16]
│   ├── llm/src/
│   │   ├── types.ts, provider.ts, models.ts, registry.ts, errors.ts, retry.ts, usage.ts, stream-normalizer.ts   [P5]
│   │   ├── adapters/openai.adapter.ts, anthropic.adapter.ts, mock.adapter.ts   [P5]
│   │   └── pricing.ts                         [P19]
│   ├── context/src/
│   │   ├── scanner.ts, ignore.ts, classifier.ts, metadata.ts, project-metadata.ts   [P7]
│   │   ├── symbols/index.ts, typescript.ts, python.ts   [P7]
│   │   ├── chunker.ts, indexer.ts, search.ts, ranker.ts, budget.ts, token-counter.ts   [P7]
│   │   ├── dependency-graph.ts, assembler.ts  [P7]
│   │   └── secret-exclusion.ts                [P20]
│   ├── tools/src/
│   │   ├── types.ts, registry.ts, dispatcher.ts, permissions.ts, context.ts, errors.ts, timeout.ts, tool-logger.ts   [P8]
│   │   ├── policy/
│   │   │   ├── types.ts, policy-engine.ts, rules/read.rule.ts   [P8]
│   │   │   ├── risk.ts, rules/write.rule.ts, rules/delete.rule.ts   [P11]
│   │   │   ├── rules/command.rule.ts, rules/network.rule.ts   [P13]
│   │   │   └── rules/secret.rule.ts           [P20]
│   │   └── definitions/
│   │       ├── list-files, read-file, create-file, edit-file, delete-file .tool.ts   [P2]
│   │       ├── search-code.tool.ts            [P6]
│   │       ├── get-file-info.tool.ts, index.ts   [P8]
│   │       ├── run-command, install-dependencies, get-terminal-output .tool.ts   [P13]
│   │       ├── run-tests.tool.ts              [P14]
│   │       └── get-preview-url.tool.ts        [P16]
│   ├── workspace/src/
│   │   ├── errors.ts, limits.ts, path-guard.ts, ignore-rules.ts, file-ops.ts, file-tree.ts,
│   │   │   workspace-manager.ts, git-import.ts   [P2]
│   │   ├── search.ts                          [P6]
│   │   ├── locks.ts, change-tracker.ts        [P11]
│   │   ├── patch/types.ts, parse-patch.ts, validate-patch.ts, apply-patch.ts   [P11]
│   │   ├── checkpoint/checkpoint-manager.ts, snapshot-store.ts   [P11]
│   │   └── diff/diff-engine.ts, unified-diff.ts, change-detector.ts, change-summary.ts   [P12]
│   ├── sandbox/src/                           [all P13]
│   │   ├── sandbox-manager.ts, docker-client.ts, container-lifecycle.ts, exec.ts, pty.ts
│   │   ├── output-buffer.ts, limits.ts, mounts.ts, network-policy.ts, process-tracker.ts
│   │   └── cleanup.ts, images.ts, runtime.ts, env-filter.ts, errors.ts
│   ├── verification/src/                      [all P14]
│   │   ├── project-detector.ts, package-manager.ts, script-detector.ts, status.ts, error-mapper.ts, pipeline.ts, report.ts
│   │   ├── runners/build, test, lint, typecheck, runtime .runner.ts
│   │   └── parsers/tsc, eslint, vitest, jest, pytest, generic .parser.ts
│   ├── agent/src/
│   │   ├── state-machine.ts, cancellation.ts  [P4]
│   │   ├── mode-policies.ts                   [P6]
│   │   ├── ask/simple-ask-loop.ts             [P6, deleted in P9]
│   │   ├── prompts/system-base.ts, untrusted-data.ts, ask.prompt.ts   [P6]
│   │   ├── prompts/plan.prompt.ts             [P10]
│   │   ├── prompts/build.prompt.ts            [P11]
│   │   ├── prompts/repair.prompt.ts, summary.prompt.ts   [P15]
│   │   ├── prompts/debug.prompt.ts            [P17]
│   │   ├── orchestrator.ts, agent-loop.ts, budgets.ts, message-manager.ts, summarizer.ts, event-emitter.ts   [P9]
│   │   ├── planner/plan-generator.ts, task-decomposer.ts, dependency-resolver.ts, risk-classifier.ts,
│   │   │           plan-tracker.ts, plan-editor.ts   [P10]
│   │   ├── verification-step.ts               [P14]
│   │   ├── repair/repair-loop.ts, failure-analyzer.ts, repair-budget.ts   [P15]
│   │   ├── report/final-report.ts             [P15]
│   │   ├── intent-classifier.ts, pause-resume.ts   [P17]
│   │   └── resume.ts                          [P18]
│   ├── preview/src/                           [all P16]
│   │   └── preview-manager.ts, dev-server-commands.ts, port-detector.ts, readiness.ts, gateway.ts, route-token.ts, health-monitor.ts
│   └── ui/src/
│       ├── tokens.css, tailwind-preset.ts     [P1]
│       ├── components/Button, Panel, Spinner, Badge .tsx   [P1]
│       └── components/Tabs, Tooltip, Dialog, ScrollArea, SplitPane, Kbd .tsx   [P3]
├── infrastructure/
│   ├── postgres/init.sql                      [P0]
│   ├── redis/redis.conf                       [P0]
│   ├── docker/
│   │   ├── sandbox-base.Dockerfile, sandbox-node.Dockerfile, sandbox-python.Dockerfile   [P13]
│   │   ├── seccomp-profile.json               [P20]
│   │   └── (production images are apps/server/Dockerfile and apps/web/Dockerfile)  [P21]
│   ├── gvisor/install-runsc.sh, daemon.json.example, README.md   [P13]
│   ├── monitoring/prometheus.yml, grafana/dashboards/kiln-agent.json   [P19]
│   └── proxy/Caddyfile                        [P21]
├── scripts/
│   ├── bootstrap.sh, dev.sh, check-env.ts, check-connections.ts   [P0]
│   ├── db-reset.sh, seed-demo-workspace.ts   [P2]
│   ├── agent-cli.ts                       [P9]
│   ├── build-sandbox-images.sh, cleanup-orphans.ts   [P13]
│   ├── security-smoke.sh                  [P20]
│   └── backup-db.sh, migrate-deploy.sh    [P21]
├── fixtures/                              shared test projects
│   ├── projects/node-express-api/         [P2]
│   ├── projects/react-vite-app/, flask-api/   [P7]
│   └── verification/node-build-pass/, node-build-fail/, node-test-fail/, python-pytest-fail/   [P14]
├── evals/                                 agent quality checks against a real model
│   ├── ask/cases.json                     [P6]
│   ├── run-evals.ts                       [P9]
│   ├── plan/cases.json                    [P10]
│   ├── build/acceptance-task-manager.json   [P14]
│   └── repair/cases.json                  [P15]
├── e2e/                                   [all P21]
│   ├── playwright.config.ts
│   └── tests/create-workspace, ask-mode, build-task, cancel-task, rollback, preview, approval, failure-recovery .spec.ts
├── docs/
│   ├── product-spec.md, architecture.md, roadmap.md, security.md, threat-model.md   [P0]
│   ├── api.md                             [P1]
│   ├── event-protocol.md                  [P4]
│   ├── tool-catalog.md, policy.md         [P8]
│   ├── observability.md                   [P19]
│   ├── deployment.md, runbook.md          [P21]
│   ├── decisions/0001-monorepo-and-stack.md   [P0]
│   │   0002-sse-for-events.md [P4] · 0003-llm-provider.md [P5] · 0004-checkpoint-strategy.md [P11]
│   │   0005-sandbox-runtime.md [P13] · 0006-preview-routing.md [P16]
│   └── phases/phase-00.md … phase-21.md   one note per phase, written at its gate
├── .editorconfig, .gitignore, .gitattributes, .nvmrc, .npmrc, .prettierrc, .prettierignore, .env.example   [P0]
├── eslint.config.js, tsconfig.base.json, tsconfig.json, vitest.workspace.ts   [P0]
├── package.json, pnpm-workspace.yaml, pnpm-lock.yaml   [P0]
├── docker-compose.yml                     [P0]
├── docker-compose.prod.yml                [P21]
├── README.md, LICENSE, CONTRIBUTING.md    [P0]
└── CHANGELOG.md                           [P21]
```
