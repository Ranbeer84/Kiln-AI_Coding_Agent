# Kiln — Threat Model (first draft)

Status: **draft v0.1, written in Phase 0.** Final version is due in Phase 20, when every mitigation below has a test.
Scope: the local-first, single-user MVP. Hosted or multi-tenant use needs its own threat model before launch (reference section 9).

## 1. What we protect

| Asset                                         | Why it matters                                                 |
| --------------------------------------------- | -------------------------------------------------------------- |
| Host filesystem, credentials and SSH keys     | The user's machine must never be reachable from agent-run code |
| LLM provider API keys                         | Cost and account abuse if leaked                               |
| User project files and their secrets (`.env`) | Intellectual property; may hold third-party keys               |
| Task history, checkpoints, diffs              | Integrity of what the agent claims it did                      |
| Host resources (CPU, memory, disk, network)   | Availability of the user's machine                             |

## 2. Trust boundaries

1. **Browser → API server.** The browser holds no provider keys and has no direct host control. All access goes through the API.
2. **API / orchestrator → tool runtime.** Model output is untrusted input. Every tool call is schema-validated and permission-checked outside the model before it runs.
3. **Tool runtime → sandbox.** Project code and commands run only inside the sandbox. Provider keys and host credentials never enter it.
4. **Sandbox → network.** Egress is restricted; exceptions need approval.
5. **Preview gateway → sandboxed app.** The UI reaches an app port only through an authorized, scoped route.
6. **Server → LLM provider.** Prompts and file excerpts leave the machine; secrets and credential files are excluded from context.

## 3. Attacker model

- **Malicious repository content:** a cloned or imported repo whose files, comments, README or logs contain prompt-injection instructions.
- **Malicious or compromised dependency:** a package pulled in by `install_dependencies`, including install scripts.
- **Misbehaving model:** hallucinated paths, over-broad commands, attempts to loop, or claims of success without evidence.
- **Local unprivileged process or other user on the machine** probing the exposed ports (API, Postgres, Redis, preview).
- Out of scope for the MVP: a compromised host OS, a compromised Docker daemon, and a malicious user attacking their own machine.

## 4. Threats and planned mitigations

| #   | Threat                                      | Mitigation (reference section 19)                                                       | Lands in                        | Proven by                                                                        |
| --- | ------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------- | -------------------------------------------------------------------------------- |
| T1  | Prompt injection through repo files or logs | Treat repo content as untrusted data; policy enforced outside the model; approval gates | P6, P8, P20                     | `prompt-injection.sec.test.ts`                                                   |
| T2  | Path traversal and symlink escape           | Canonical path validation, workspace-root enforcement, symlink policy                   | P2                              | `path-guard.test.ts`, `path-traversal.sec.test.ts`, `symlink-escape.sec.test.ts` |
| T3  | Malicious code or commands                  | Sandbox, resource limits, restricted egress, process isolation                          | P13                             | `exec.test.ts`, `limits.test.ts`                                                 |
| T4  | Secret exfiltration or leakage              | No host secrets mounted, env filtering, redaction, controlled network                   | P0 (logger redaction), P13, P20 | `logger.test.ts`, `secret-leakage.sec.test.ts`                                   |
| T5  | Container escape                            | Hardened runtime (gVisor where supported), least privilege, seccomp, patching           | P13, P20                        | `container-escape-probe.sec.test.ts`                                             |
| T6  | Supply-chain compromise                     | Lockfiles, exact version pins, sandboxed installs, dependency disclosure                | P0 (pins), P13, P20             | CI `--frozen-lockfile`                                                           |
| T7  | Resource exhaustion                         | Task budgets, command timeouts, container quotas, rate limits                           | P9, P13, P20                    | `resource-exhaustion.sec.test.ts`                                                |
| T8  | Preview abuse                               | Workspace authorization, scoped route tokens, restricted ports                          | P16, P20                        | `preview-isolation.sec.test.ts`                                                  |
| T9  | Tool misuse                                 | Strict Zod schemas, central policy engine                                               | P8, P20                         | `tool-permission-abuse.sec.test.ts`                                              |
| T10 | False success claims                        | Verification states NOT RUN / PASSED / FAILED / BLOCKED; no pass without evidence       | P14, P15                        | `final-report.test.ts`                                                           |
| T11 | Local services reachable by other processes | Postgres, Redis and the API bind to 127.0.0.1; dev credentials are local-only           | P0                              | `docker-compose.yml`, `check-connections`                                        |

## 5. Phase 0 controls already in place

- `.env` is gitignored; only `.env.example` is committed; it contains no real secrets.
- Provider keys are server-side configuration only (`KILN_` variables validated by Zod in the server).
- Environment validation errors name variables but never echo their values.
- The shared logger redacts common secret fields (`password`, `token`, `apiKey`, `authorization`, `cookie`, and nested forms).
- Docker Compose publishes Postgres and Redis on `127.0.0.1` only.
- Dependencies are pinned to exact versions and installed from a committed lockfile in CI.

## 6. Assumptions and open questions

- Redis runs without a password and with protected mode off **only** because the container port is published on `127.0.0.1`. This must not be reused for a hosted deployment.
- Network egress policy and preview routing need review before P13 and P16 (reference section 23).
- gVisor needs a Linux target; on macOS it is tested inside a Linux VM (reference section 15).
- Whether dependency installs may reach the public registry by default, or only through an allow-listed mirror, is undecided.
