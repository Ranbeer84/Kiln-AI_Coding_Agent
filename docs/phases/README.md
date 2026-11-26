# Phase files

One file per phase, `phase-00.md` to `phase-21.md`. The order and status of phases are in `docs/roadmap.md`.

Each file has a lifecycle:

1. **Specification and exit gate** — carried over from the project documentation. Changing them needs the owner's approval.
2. **Implementation plan** — written in Plan Mode, reviewed, and approved by the owner *before* implementation. It is added to the file once approved.
3. **Completion record** — filled in at the phase gate: what was built, decisions, security findings, real verification results, deferred work, commit message, and tag.

Rules:

- Work only on the current phase (see `docs/project-state.md`).
- Do not mark a phase complete in the roadmap until its exit gate has passed with actually executed checks.
- Record any significant decision as an ADR in `docs/decisions/` and link it from the phase file.
- The file plan in each phase file is the planned scope. Anything outside it is a scope discussion, not a free addition.
