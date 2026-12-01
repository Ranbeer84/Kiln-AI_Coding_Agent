# Kiln — Security

> Reference sections 14, 15 and 19. Security is a product requirement; sandboxing is one layer, not a guarantee. Section numbers refer to `kiln-reference.md` (v1.0, 24 November 2026); extracted during Phase 0.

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

## 15. Workspace and sandbox boundary

- One sandbox per workspace or session; the workspace mount is the only writable project scope.

- No provider keys or host credentials inside the sandbox.

- Resource limits: CPU, memory, disk, process count, execution time.

- Controlled network egress; versioned, prebuilt images for supported stacks where practical.

- Track process IDs and logs; cancellation terminates task processes; cleanup is idempotent and handles orphaned containers.

- Validate gVisor compatibility on a Linux target; on macOS use a Linux VM for gVisor testing.

## 19. Security

Security is a product requirement. Sandboxing is one layer, not a guarantee.

| Threat                          | Mitigation                                                                                             |
| ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Repository prompt injection     | Treat repo files, logs, and tool output as untrusted; enforce policy outside the model; approval gates |
| Path traversal / symlink escape | Canonical path validation; workspace-root enforcement; symlink policy                                  |
| Malicious code or commands      | Sandbox, resource limits, restricted egress, process isolation                                         |
| Secret exfiltration / leakage   | No host secrets mounted; environment filtering; redaction; controlled network                          |
| Container escape                | Hardened runtime, least privilege, patching, isolation tests                                           |
| Supply-chain risk               | Lockfiles, sandboxed installs, dependency review, scanning later                                       |
| Resource exhaustion             | Budgets, quotas, timeouts, rate limits                                                                 |
| Preview abuse                   | Workspace authorization, scoped routes and tokens, restricted ports                                    |
| Tool misuse                     | Strict schemas and permission policies                                                                 |
