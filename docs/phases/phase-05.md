# Phase 05 — LLM provider integration

|            |                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------- |
| Stage      | 2 — Agent intelligence                                                                        |
| Status     | NOT STARTED                                                                                   |
| Depends on | Phase 4 exit gate passed                                                                      |
| Source     | Final Project Documentation v1.0: §25 (specification), §32 (file plan), §33 (database models) |

> The specification below is carried over from the documentation. The detailed implementation plan has **not** been written or approved. Do not implement until the plan is approved (see `CLAUDE.md`).

## Specification

**Build:** the provider abstraction (generate, stream, usage) and adapters for OpenAI and Anthropic; model configuration; server-side API key handling; streaming; message history; system prompts; token and usage tracking; timeouts, retries, and provider error handling. Do not hardcode the agent to one provider.

## Exit gate

Send a prompt, stream the response to the UI, keep the conversation, and handle provider failures gracefully.

The phase is not complete until every required check has actually been run and reported as PASSED, FAILED, BLOCKED, or NOT RUN, and the other conditions in the Definition of Done are met.

## Planned files

Prefixes: **S/** = `apps/server/src/`, **W/** = `apps/web/src/`, **pkg/name/** = `packages/name/src/`. Every package also carries `package.json`, `tsconfig.json`, `vitest.config.ts`, and `src/index.ts` (created in Phase 0).

- **Prisma:** Conversation and Message models (with a usage field on Message), migration

- **Create (llm package):** pkg/llm/types.ts, provider.ts, models.ts, registry.ts, errors.ts, retry.ts, usage.ts, stream-normalizer.ts, adapters/openai.adapter.ts, adapters/anthropic.adapter.ts, adapters/mock.adapter.ts

- **Create (server):** pkg/protocol/conversation.ts, S/repositories/conversation.repository.ts, message.repository.ts, S/services/conversation.service.ts, S/routes/conversations.routes.ts (create conversation, send message, stream the reply)

- **Create (web):** W/stores/chat.store.ts, settings.store.ts, W/pages/SettingsPage.tsx, W/features/chat/ChatPanel.tsx, MessageList.tsx, MessageBubble.tsx, MarkdownRenderer.tsx, ChatInput.tsx, ModelSelector.tsx, useChat.ts

- **Modify:** S/config/env.ts (provider, model, API keys — server side only), S/routes/index.ts

- **Docs:** docs/decisions/0003-llm-provider.md

- **Tests:** openai.adapter.test.ts and anthropic.adapter.test.ts (recorded stream fixtures), stream-normalizer.test.ts, retry.test.ts, usage.test.ts, registry.test.ts, conversation.service.test.ts, useChat.test.ts

## Database models added

Conversation, Message (with migration).

## Open decisions due

- **First LLM provider and model** (decide by Phase 5): Pick one behind the adapter; add others later.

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
| Git tag                        | `phase-05-complete` |

### Verification results

| Check     | Command | Result (PASSED / FAILED / BLOCKED / NOT RUN) | Notes |
| --------- | ------- | -------------------------------------------- | ----- |
| Exit gate |         | NOT RUN                                      |       |
