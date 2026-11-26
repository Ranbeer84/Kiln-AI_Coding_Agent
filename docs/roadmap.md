# Kiln — Development Roadmap

> Derived from *Kiln — AI Coding Agent: Final Project Documentation* v1.0 (24 Nov 2026). Section numbers (§N) are kept from that document so cross-references stay valid; see `docs/README.md` for where each section lives.
> Changes to this file need the project owner's approval. Architectural changes also need an ADR in `docs/decisions/`.

Each phase's detailed specification, exit gate, and completion record live in `docs/phases/phase-NN.md`. The table and tracker below are the only place where phase status is recorded; update both when a phase closes.

## Phase index

| Phase | Title | Stage | Depends on | Status | Spec |
|---|---|---|---|---|---|
| P0 | Project setup and engineering foundation | 1 — Foundations | — | Not started | [phase-00](phases/phase-00.md) |
| P1 | Core backend and application shell | 1 — Foundations | P0 gate | Not started | [phase-01](phases/phase-01.md) |
| P2 | Workspace and file system | 1 — Foundations | P1 gate | Not started | [phase-02](phases/phase-02.md) |
| P3 | Editor and workspace UI | 1 — Foundations | P2 gate | Not started | [phase-03](phases/phase-03.md) |
| P4 | Task system and event protocol | 1 — Foundations | P3 gate | Not started | [phase-04](phases/phase-04.md) |
| P5 | LLM provider integration | 2 — Agent intelligence | P4 gate | Not started | [phase-05](phases/phase-05.md) |
| P6 | Ask mode (read-only assistant) | 2 — Agent intelligence | P5 gate | Not started | [phase-06](phases/phase-06.md) |
| P7 | Repository context engine | 2 — Agent intelligence | P6 gate | Not started | [phase-07](phases/phase-07.md) |
| P8 | Tool-calling framework | 2 — Agent intelligence | P7 gate | Not started | [phase-08](phases/phase-08.md) |
| P9 | Agent orchestrator and Ask agent | 2 — Agent intelligence | P8 gate | Not started | [phase-09](phases/phase-09.md) |
| P10 | Plan mode and task planning | 3 — Execution engine | P9 gate | Not started | [phase-10](phases/phase-10.md) |
| P11 | File editing engine | 3 — Execution engine | P10 gate | Not started | [phase-11](phases/phase-11.md) |
| P12 | Code diff and change review | 3 — Execution engine | P11 gate | Not started | [phase-12](phases/phase-12.md) |
| P13 | Terminal and sandbox execution | 3 — Execution engine | P12 gate | Not started | [phase-13](phases/phase-13.md) |
| P14 | Verification and debugging engine **(MVP)** | 3 — Execution engine | P13 gate | Not started | [phase-14](phases/phase-14.md) |
| P15 | Autonomous repair loop | 4 — Product experience | P14 gate | Not started | [phase-15](phases/phase-15.md) |
| P16 | Live preview system | 4 — Product experience | P15 gate | Not started | [phase-16](phases/phase-16.md) |
| P17 | Agent modes and interaction controls | 4 — Product experience | P16 gate | Not started | [phase-17](phases/phase-17.md) |
| P18 | Persistence and recovery | 5 — Reliability, security, production engineering | P17 gate | Not started | [phase-18](phases/phase-18.md) |
| P19 | Observability and performance | 5 — Reliability, security, production engineering | P18 gate | Not started | [phase-19](phases/phase-19.md) |
| P20 | Security hardening | 5 — Reliability, security, production engineering | P19 gate | Not started | [phase-20](phases/phase-20.md) |
| P21 | Testing, deployment, and launch | 6 — Release | P20 gate | Not started | [phase-21](phases/phase-21.md) |

## 25. Build strategy

The build is divided into **6 stages and 22 phases (P0–P21)**. Each phase produces something that works, and you do not start the next until its exit gate passes.

| Stage | Theme | Phases |
| --- | --- | --- |
| 1 | Foundations: skeleton and core infrastructure | P0–P4 |
| 2 | Agent intelligence: LLM, context, tools, Ask agent | P5–P9 |
| 3 | Execution engine: edit, run, verify | P10–P14 |
| 4 | Product experience: repair, preview, modes | P15–P17 |
| 5 | Reliability and security | P18–P20 |
| 6 | Release | P21 |

**MVP milestone: after Phase 14** you have a usable coding agent — open a workspace, ask questions, plan, create and edit code, review diffs, run commands in a sandbox, run builds and tests, analyze failures, stream progress, and cancel. Phases 15–21 make it autonomous, reliable, and polished.

**Cycle for every phase:** (1) concept and design, (2) architecture and contracts, (3) implementation plan in small tasks, (4) code, (5) tests, (6) verification gate, (7) documentation of decisions and commands, (8) Git checkpoint commit.

**Rules:** one phase at a time; understand before coding; small changes; test everything; no progress without passing the gate; keep documentation current; treat security, cancellation, limits, and failure handling as required, not optional; build the simplest thing that preserves the architecture.

**Advice:** build the agent brain first — prompt → AI → tool call → read/write files → run code → observe errors → AI fixes → final result. If that loop is reliable, the IDE is just the interface around it. Keep Phases 1 and 3 minimal, and after Phase 9 consider a headless command-line harness so you can exercise the loop without the full UI.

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

| Coarse step | Focus | Phases |
| --- | --- | --- |
| 0 — Discovery | Audit Cloud IDE Platform, finalize scope and threat model | P0 |
| 1 — Workspace shell | IDE layout, explorer, editor | P1–P3 |
| 2 — AI streaming | Provider abstraction, streaming, Ask mode | P4–P6 |
| 3 — Tool agent | Tools, context, orchestrator, planning, editing | P7–P11 |
| 4 — Execution | Sandbox, terminal, limits | P13 |
| 5 — Verify and repair | Build/test, bounded repair | P14–P15 |
| 6 — Preview and review | Diff review, checkpoints, preview | P12, P16, P17 |
| 7 — Hardening | Persistence, observability, security | P18–P20 |
| 8 — Release prep | Testing, deployment, polish | P21 |
