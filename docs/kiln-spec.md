# Kiln — Product Specification

> Derived from _Kiln — AI Coding Agent: Final Project Documentation_ v1.0 (24 Nov 2026). Section numbers (§N) are kept from that document so cross-references stay valid; see `docs/README.md` for where each section lives.
> Changes to this file need the project owner's approval. Architectural changes also need an ADR in `docs/decisions/`.

**Status:** baseline v1.0. Canonical product requirements and approved decisions (highest priority document).

## 1. Executive summary

We are building a desktop-first, browser-based AI coding workspace. A user describes a software task. An agent explores the project, plans substantial work, edits files, runs commands inside an isolated sandbox, verifies the results, attempts bounded repairs, and reports what changed. The developer stays in control through diffs, checkpoints, approvals, and rollback.

**Core promise:** Tell it what to build. Watch it work. Review what changed. Run and verify the result.

We are not training a model and not replacing VS Code. The value is the agent workflow: reliability, transparency, execution, and control. The product bet is that a coding agent that executes and verifies its work, and shows its evidence, is more useful than one that only generates code.

**Goals**

- Complete practical engineering tasks, not just produce code snippets.

- Make agent activity visible and understandable.

- Let users inspect, accept, reject, and revert every change.

- Run generated code and commands in isolated environments, never on the host.

- Build a modular foundation for future agent capabilities.

## 2. Vision, positioning, and principles

**Positioning:** a transparent, task-oriented coding agent that explores a codebase, executes the work, tests the result, and presents changes for review.

| Principle                  | Meaning                                                              |
| -------------------------- | -------------------------------------------------------------------- |
| Task-first, not chat-first | Complex work has a plan, steps, status, and completion criteria.     |
| Transparency               | Show actions, files touched, commands run, and verification results. |
| Developer control          | Diffs, checkpoints, approval gates, rollback.                        |
| Execution over claims      | Attempt builds and tests; never just say the code should work.       |
| Security by design         | Generated code and commands run only in a sandbox.                   |
| Provider flexibility       | Agent logic is never tied to one model vendor.                       |

## 3. Target users

| Audience                 | Need                                                                 | Priority       |
| ------------------------ | -------------------------------------------------------------------- | -------------- |
| Developers               | Delegate features, bug fixes, refactors, tests, codebase exploration | P0 (primary)   |
| Students and learners    | Build projects, understand unfamiliar code and errors                | P1 (secondary) |
| Founders / solo builders | Turn ideas into MVPs with less implementation effort                 | P2 (later)     |

Typical requests: implement this feature, find and fix this bug, refactor this service, why is my app crashing, add authentication, write tests for this module, explain how this project works.

## 4. Differentiators

| Common AI coding pattern   | Our approach                                           |
| -------------------------- | ------------------------------------------------------ |
| Generate code and answer   | Complete engineering tasks                             |
| Chat history               | Structured task history                                |
| Edit files                 | Edit, verify, and report                               |
| “It should work”           | Actually run it                                        |
| Hidden AI activity         | Visible tool and task progress                         |
| Trust the output           | Inspect and revert changes                             |
| Paste errors back manually | Feed execution errors into a repair loop automatically |

The five differentiators are: task-first agent, transparent code changes, build–test–fix loop, isolated execution, and understanding the code rather than only generating it. Differentiation comes from workflow, not from a proprietary model.

## 5. MVP scope

**In scope**

- **Projects:** create or open a workspace, import a Git repository, file explorer, persistent files and sessions.

- **AI agent:** project-aware chat, streaming, tool calling, planning for complex requests, read/search/create/edit/delete tools, multi-file changes, visible task activity.

- **Developer interface:** Monaco editor, tabs, integrated terminal (xterm.js), diff viewer, start/stop application, live preview for supported web projects.

- **Execution and verification:** sandboxed commands, dependency installation within limits, build and test commands, output capture, bounded repair loop.

- **Control and safety:** change review, checkpoints before agent edits, rollback, approval for risky actions, CPU/memory/time limits, network and filesystem boundaries.

- **Supported stacks (intentionally narrow):** React/TypeScript, Node.js, Python.

**Out of scope for MVP**

| Feature                                                  | Decision                                     |
| -------------------------------------------------------- | -------------------------------------------- |
| Training our own LLM                                     | No — use APIs                                |
| Multi-agent swarm                                        | Later — make one agent reliable first        |
| Mobile IDE                                               | No — desktop-first                           |
| Team collaboration                                       | Later                                        |
| Voice coding, marketplace                                | Later                                        |
| Large model catalog                                      | No — provider abstraction plus a few options |
| Kubernetes                                               | Later — premature                            |
| Cloud deployment platform, autonomous production deploys | Later — security and reliability risk        |
| Full VS Code replacement                                 | No — build only the needed tools             |

## 6. Interaction modes

One agent engine, with behavior set by policy presets. These are workflows, not separate AI systems.

| Mode          | Behavior                                                                         |
| ------------- | -------------------------------------------------------------------------------- |
| Ask           | Read and explain. Read-only tools; no terminal; no modifications.                |
| Plan          | Analyze and produce a structured plan. No modifications.                         |
| Build (Agent) | Plan, modify files, run commands, verify, report.                                |
| Debug         | Inspect errors and logs, reproduce, fix, re-verify, report uncertainty honestly. |

## 7. Signature feature: the task execution timeline

Instead of “I’ll make the changes now”, the user sees a live, expandable timeline: **Analyzed project → Plan created → Implementation → Verification → Repair attempt (if needed) → Final review.** Each step expands to show files read, tools called, commands run, output returned, code changed, and what verification passed or failed. Secrets and sensitive environment values are never shown.

## 8. Workflows and acceptance test

- **Feature:** prompt → inspect workspace → plan → edit → build/test → repair if needed → review diffs → report.

- **Codebase question:** question → search/read → explain with file references.

- **Bug fix:** error/log → inspect → diagnose → reproduce if feasible → patch → re-run checks → report.

- **New project:** create/import → detect stack → implement → run → preview.

**Acceptance test.** Prompt: “Create a task management application with React, a clean UI, task creation, editing, deletion, filtering, and persistence.” The agent must understand the request, inspect the workspace, make a plan, create and edit files, install dependencies within policy, run the app, run build/tests, detect failures and attempt bounded repairs, show a preview, and summarize truthfully. The user can then inspect diffs and revert to a checkpoint. No unsupported success claims are allowed.

## 14. Approval policy

| Action                                            | Policy                                                     |
| ------------------------------------------------- | ---------------------------------------------------------- |
| File reads/searches                               | Allow within workspace and size limits                     |
| File create/edit                                  | Allow within workspace; checkpoint; show diff              |
| File delete                                       | Confirmation or elevated policy; recoverable snapshot      |
| Terminal commands                                 | Risk-aware policy; elevated-risk actions need approval     |
| Dependency install                                | Sandboxed, network-controlled; disclose dependency changes |
| Network access                                    | Restricted; exceptions need approval                       |
| Preview ports                                     | Only through the gateway and authorized workspace mapping  |
| Host credentials, provider keys                   | Denied by default; never passed into the sandbox           |
| Production deployment, destructive infrastructure | Outside MVP                                                |

Use a central policy engine that weighs operation, target, environment, impact, and sandbox privileges — not a brittle list of command strings.

## 16. Verification and repair

Verification levels: **static** (syntax, format, typecheck), **build**, **tests**, **runtime** (start the app, health check, preview smoke test). Pipeline: choose checks from project scripts and task type → run in sandbox → on pass, summarize evidence; on failure, capture a structured failure → agent analyzes → repair if budget remains → re-run checks → otherwise report failure and partial work.

Every check is reported as exactly one of **NOT RUN, PASSED, FAILED, BLOCKED**. Missing verification is never represented as a pass. Rules: at most 2 repair attempts initially, no infinite loops, no uncontrolled file rewriting, every repair followed by verification, checkpoints preserved, and honest reporting when something cannot be fixed.

## 22. Risks and mitigations

| Risk                        | Mitigation                                                  |
| --------------------------- | ----------------------------------------------------------- |
| Wrong-file edits            | Context gathering, plans, diffs, checkpoints, review        |
| Agent loops                 | Tool, time, token, and retry limits; cancellation           |
| Unsafe execution            | Sandbox, policies, approvals, resource and network controls |
| Provider outage             | Adapter, retries with backoff, graceful failure             |
| High API cost               | Budgets, model routing, context limits, telemetry           |
| Weak context retrieval      | Search/read tools, bounded context, index later             |
| Preview networking problems | Controlled proxy, port detection, health checks             |
| Platform incompatibility    | Narrow supported stacks; test on target environments        |
| Scope creep                 | Hold the MVP exclusions; enforce phase gates                |

## 23. Decisions

**Locked (adopted from the roadmap and architecture):** modular monolith in a pnpm monorepo; Fastify + Zod; REST + SSE; PostgreSQL + Prisma; Redis for coordination only; Docker with gVisor where supported; one agent engine with four mode presets (Ask, Plan, Build, Debug); repair budget of 2; verification states NOT RUN / PASSED / FAILED / BLOCKED.

**Reconciled differences between the source documents:**

- The specification’s 9-phase roadmap is a coarse view; the 22-phase roadmap (Part 2) is the working plan. A mapping is given at the end of Part 2.

- The specification lists three modes (Ask, Build, Debug); the roadmap adds Plan and calls Build “Agent”. We use four.

- Event names follow the architecture document (for example task.status, verification.result). The earlier roadmap names (task.created, agent.thinking, and so on) are superseded.

**Still open — decide before or during the phase noted:**

| Decision                                                         | Decide by     | Note                                                 |
| ---------------------------------------------------------------- | ------------- | ---------------------------------------------------- |
| Reuse of Cloud IDE Platform code (sandbox, orchestration, Redis) | Phase 0       | Audit first; reuse where it fits                     |
| First LLM provider and model                                     | Phase 5       | Pick one behind the adapter; add others later        |
| Authentication                                                   | Phase 1       | A local-first MVP can defer it                       |
| Local-first vs hosted workspace                                  | Phase 0       | Local-first is the documented MVP scope              |
| Checkpoint implementation                                        | Phase 11      | Must snapshot content, not just filenames            |
| Network egress policy and preview routing                        | Phase 13 / 16 | Needs threat-model review                            |
| Approval policy details                                          | Phase 8 / 20  | Centralized policy engine                            |
| Product name and branding                                        | Before launch | Kiln is the chosen name; logo and domain still open  |
| Hosting and deployment plan                                      | Phase 21      | Local prototype is not safe for multi-tenant hosting |

## 24. Glossary

**Agent loop:** repeated model/tool interaction until completion, limit, failure, or cancellation. **Tool calling:** the model requests a structured action; trusted code validates and executes it. **Workspace:** project files and metadata managed by the product. **Sandbox:** constrained environment for code and commands. **Checkpoint:** recoverable snapshot of workspace state. **Diff:** before/after comparison of agent changes. **Control plane:** the trusted services managing tasks, policy, workspaces, and sandboxes. **Preview gateway:** authorized route from the UI to a sandboxed app port. **SSE:** Server-Sent Events, the streaming transport.
