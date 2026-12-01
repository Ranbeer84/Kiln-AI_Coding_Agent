# Kiln documentation

Start with `project-state.md` to see where the project is.

## Priority when documents disagree (highest first)

1. `kiln-spec.md` — product requirements and approved decisions
2. `roadmap.md` — phases, order, dependencies, status
3. `project-state.md` — current status and next steps
4. `architecture.md` — system design
5. `phases/phase-NN.md` — the current phase
6. `../CLAUDE.md` — repository development rules
7. Existing code and tests

If two documents conflict, do not pick one silently: state the conflict and ask the owner.

## Where each section of the source documentation lives

The documents were derived from _Kiln — AI Coding Agent: Final Project Documentation_ v1.0 (24 Nov 2026). Section numbers (§N) are preserved, so a reference such as "§12" still means the same thing.

| Source §             | Topic                                                                                           | File                                              |
| -------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 1–8                  | Summary, vision, users, differentiators, MVP scope, modes, timeline, workflows, acceptance test | `kiln-spec.md`                                    |
| 14, 16               | Approval policy, verification and repair                                                        | `kiln-spec.md` (policy also in `threat-model.md`) |
| 22–24                | Risks, decisions (locked and open), glossary                                                    | `kiln-spec.md`                                    |
| 9–13                 | Architecture, stack, agent engine, event protocol and REST API, context assembly                | `architecture.md`                                 |
| 15, 17, 18, 20       | Sandbox boundary, cancellation and errors, persistence, observability                           | `architecture.md` (§15 also in `threat-model.md`) |
| 29–31, 33, 34        | Naming, repository tree, database models by phase, working order                                | `architecture.md`                                 |
| 19                   | Security                                                                                        | `threat-model.md`                                 |
| 25–27                | Build strategy, phase tracker, mapping to coarse roadmap                                        | `roadmap.md`                                      |
| 25 (phase specs), 32 | Per-phase specification, exit gate, files                                                       | `phases/phase-NN.md`                              |
| 21                   | Short repository tree                                                                           | Not carried over (superseded by §31)              |
| 28                   | Next steps                                                                                      | `project-state.md`                                |
