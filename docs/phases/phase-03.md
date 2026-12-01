# Phase 03 — Editor and workspace UI

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 1 — Foundations                                                                               |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 2 exit gate passed                                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** Monaco, tabs, open files, tree interactions, syntax highlighting, in-file search, save, dirty-state indicators, keyboard shortcuts, editor settings.

## Exit gate

A user can open, edit, save, and navigate a project without any AI.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Create (UI package):** pkg/ui/components/Tabs.tsx, Tooltip.tsx, Dialog.tsx, ScrollArea.tsx, SplitPane.tsx, Kbd.tsx

- **Create (web core):** W/lib/monaco-setup.ts, W/stores/ui.store.ts, workspace.store.ts, editor.store.ts, W/hooks/useWorkspaces.ts, useFileTree.ts, useFile.ts, useShortcuts.ts

- **Create (features):** W/features/workspace/WorkspaceList.tsx, CreateWorkspaceDialog.tsx, ImportRepoDialog.tsx; W/features/explorer/FileExplorer.tsx, FileTreeNode.tsx, FileContextMenu.tsx, NewFileDialog.tsx; W/features/editor/EditorPane.tsx, MonacoEditor.tsx, EditorTabs.tsx, EditorTab.tsx, StatusBar.tsx, EditorSettingsDialog.tsx, language-map.ts

- **Modify:** W/pages/WorkspacePage.tsx, W/pages/HomePage.tsx, W/components/layout/WorkspaceLayout.tsx

- **Tests:** editor.store.test.ts (dirty state), language-map.test.ts, useShortcuts.test.ts, FileExplorer.test.tsx, EditorTabs.test.tsx

## Implementation plan

Not yet written. Produced in Plan Mode and approved by the project owner before any implementation. It must cover: objective, requirements, approach, files to create/modify/delete, dependencies and justification, architectural decisions, risks, test plan, security considerations, and the exact exit gate.

## Completion record

Filled in at phase close.

| Item                           | Result              |
| ------------------------------ | ------------------- |
| What was implemented           |                     |
| Key technical decisions / ADRs |                     |
| Security review findings       |                     |
| Known issues and deferred work |                     |
| Commit message                 |                     |
| Git tag                        | `phase-03-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
