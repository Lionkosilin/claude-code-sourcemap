# Query Engine And Session Loop

## Purpose
Describe how user messages, model calls, tool calls, and session state flow through interactive and non-interactive execution paths.

## Source Facts
- `restored-src/src/QueryEngine.ts` exports `class QueryEngine`.
- `restored-src/src/query.ts` contains query loop support and uses `toolUseContext.options.mainLoopModel`.
- `restored-src/src/screens/REPL.tsx` is the main interactive session component.
- `restored-src/src/services/api/claude.ts` exports `queryModelWithoutStreaming`, `queryHaiku`, and `queryWithModel`.
- `restored-src/src/utils/sessionStorage.ts` is one of the largest utility files and handles session persistence concerns.

## Key Files
- `restored-src/src/QueryEngine.ts`: non-React query engine class.
- `restored-src/src/query.ts`: model/tool loop support.
- `restored-src/src/screens/REPL.tsx`: interactive session loop.
- `restored-src/src/services/api/claude.ts`: provider request handling.
- `restored-src/src/utils/sessionStorage.ts`: session transcript and persistence utilities.

## Main Interfaces
- `QueryEngine`: class-based query engine entry.
- `ToolUseContext`: carries model, tools, commands, messages, state mutators, and callbacks.
- API query functions in `services/api/claude.ts`.

## Runtime Flow
Interactive execution starts in `REPL`, which receives input, builds a tool-use context, gathers system/user context, and invokes the query loop. The query loop sends requests through API services, processes streamed model output, executes tools when requested, and appends messages/results back into session state. Non-interactive execution uses `QueryEngine` and shared query support without the full REPL UI.

## Dependencies
The loop depends on app state, messages, model settings, command/tool registries, permission checks, MCP clients, compaction, session storage, and abort controllers.

## Risks
- Cancellation, streaming, permission prompts, and state updates are tightly coupled.
- `REPL.tsx` is large and contains UI, session, query, bridge, permission, and input concerns.
- Splitting query code without preserving abort behavior can break interrupts and background execution.

## Refactor Notes
Document the exact interactive and non-interactive call chains before moving code. Extract pure query/session helpers before extracting React state logic.

## Open Questions
- The exact SDK-mode path needs a separate focused read of `restored-src/src/entrypoints/sdk`.

