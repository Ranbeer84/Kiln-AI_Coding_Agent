# Kiln — Project State

Read this first in every session. Keep it short, true, and current. Update it at the end of every phase and whenever a decision is made.

**Last updated:** 2026-11-26

## Current position

- **Current phase:** Phase 0 — Project setup and engineering foundation
- **Phase status:** not started. The specification exists in `docs/phases/phase-00.md`; the implementation plan has not been written or approved.
- **Progress:** see the tracker in `docs/roadmap.md` (0 of 22 phases complete).

## Repository state

- Documentation only (the starter pack). No application code, no packages, no dependencies, no CI exist yet.
- Because nothing is built, no commands are defined in `CLAUDE.md` yet.

## Completed

- Starter pack of project knowledge files created (2026-11-26).

## Decisions

- **Locked:** listed in `docs/kiln-spec.md` §23 (modular monolith in a pnpm monorepo; Fastify + Zod; REST + SSE; PostgreSQL + Prisma; Redis for coordination only; Docker with gVisor where supported; one agent engine with four modes; repair budget of 2; verification states NOT RUN / PASSED / FAILED / BLOCKED).
- **Open:** the "Still open" table in `docs/kiln-spec.md` §23. Due soonest: Cloud IDE Platform reuse and local-first vs hosted workspace (both Phase 0), authentication (Phase 1).
- **Awaiting owner confirmation (starter-pack reconciliations):**
  - Product spec file is named `kiln-spec.md`; the source file plan called it `product-spec.md`.
  - `project-state.md` was added; the source file plan did not include it.
  - `docs/phases/phase-NN.md` holds the specification *before* the phase and the completion record *after*; the source plan described it only as a note written at the gate.
  - `docs/security.md` (in the source Phase 0 file plan) is not created yet; `threat-model.md` covers the content for now.
  - A minimal `.gitignore` was added before Phase 0 so secrets and runtime data cannot be committed by accident. Phase 0 extends it.

## Known issues and blockers

- The Cloud IDE Platform audit (Phase 0) cannot start until its code or notes are available to inspect.

## Next steps

1. Owner reviews the starter pack and confirms or changes the reconciliations above.
2. Owner provides the Cloud IDE Platform code or notes for the Phase 0 audit.
3. Phase 0 — Explore: inspect the repository and documentation, identify ambiguities.
4. Phase 0 — Plan (Plan Mode, no file changes) and owner approval.
5. Implement, review, verify, document, and close Phase 0. Do not start Phase 1 without approval.

## Notes for a new session

Read, in order: this file, `docs/roadmap.md`, the current `docs/phases/phase-NN.md`, then `docs/kiln-spec.md` and `docs/architecture.md` as needed. Run `git status` and inspect the real repository before trusting any summary.
