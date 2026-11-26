# Kiln — Threat Model

> Derived from *Kiln — AI Coding Agent: Final Project Documentation* v1.0 (24 Nov 2026). Section numbers (§N) are kept from that document so cross-references stay valid; see `docs/README.md` for where each section lives.
> Changes to this file need the project owner's approval. Architectural changes also need an ADR in `docs/decisions/`.

**Status:** initial seed (v0.1), assembled only from what the source documentation already states. The first full draft is a Phase 0 deliverable; the final version is a Phase 20 deliverable.

Security is a product requirement. Sandboxing is one layer, not a guarantee.

## Scope and deployment assumptions

**Boundary rule:** the browser talks only to the API server; the API authorizes and persists tasks; the orchestrator runs the agent loop; tools cross a validated runtime boundary; project processes run only in the sandbox. The API and orchestrator run outside the sandbox. Provider keys and host credentials never enter it.

**MVP deployment shape:** a modular monolith. Single-user, local-first. Hosted multi-tenant use requires a dedicated threat model before launch.

## Untrusted inputs

Treat as untrusted data, never as instructions: repository files, comments, logs, tool output, dependency output, terminal output, and any external content (§13, §19). Policy is enforced outside the model.

## Sandbox and workspace boundary (§15)

- One sandbox per workspace or session; the workspace mount is the only writable project scope.

- No provider keys or host credentials inside the sandbox.

- Resource limits: CPU, memory, disk, process count, execution time.

- Controlled network egress; versioned, prebuilt images for supported stacks where practical.

- Track process IDs and logs; cancellation terminates task processes; cleanup is idempotent and handles orphaned containers.

- Validate gVisor compatibility on a Linux target; on macOS use a Linux VM for gVisor testing.

## Threats and mitigations (§19)

| Threat | Mitigation |
| --- | --- |
| Repository prompt injection | Treat repo files, logs, and tool output as untrusted; enforce policy outside the model; approval gates |
| Path traversal / symlink escape | Canonical path validation; workspace-root enforcement; symlink policy |
| Malicious code or commands | Sandbox, resource limits, restricted egress, process isolation |
| Secret exfiltration / leakage | No host secrets mounted; environment filtering; redaction; controlled network |
| Container escape | Hardened runtime, least privilege, patching, isolation tests |
| Supply-chain risk | Lockfiles, sandboxed installs, dependency review, scanning later |
| Resource exhaustion | Budgets, quotas, timeouts, rate limits |
| Preview abuse | Workspace authorization, scoped routes and tokens, restricted ports |
| Tool misuse | Strict schemas and permission policies |

## Approval and policy controls (§14)

| Action | Policy |
| --- | --- |
| File reads/searches | Allow within workspace and size limits |
| File create/edit | Allow within workspace; checkpoint; show diff |
| File delete | Confirmation or elevated policy; recoverable snapshot |
| Terminal commands | Risk-aware policy; elevated-risk actions need approval |
| Dependency install | Sandboxed, network-controlled; disclose dependency changes |
| Network access | Restricted; exceptions need approval |
| Preview ports | Only through the gateway and authorized workspace mapping |
| Host credentials, provider keys | Denied by default; never passed into the sandbox |
| Production deployment, destructive infrastructure | Outside MVP |

Use a central policy engine that weighs operation, target, environment, impact, and sandbox privileges — not a brittle list of command strings.

## Security tests planned

The eight security test files planned for Phase 20 are listed in `docs/phases/phase-20.md`. Network egress policy and preview routing are open decisions that need threat-model review before Phases 13 and 16 (see `docs/kiln-spec.md` §23).

## Still to write (Phase 0 first draft)

Assets and their owners, attacker profiles, likelihood and impact per threat, residual risks, and a review date. None of these are defined yet; do not treat the tables above as a complete model.
