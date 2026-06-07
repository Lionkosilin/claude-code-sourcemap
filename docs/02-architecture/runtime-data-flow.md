# Runtime Data Flow

## Purpose
Map the major data flow from user input to model request, tool execution, and UI/session update.

## Source Facts
- `restored-src/src/screens/REPL.tsx` builds `ToolUseContext` through a local `getToolUseContext` callback.
- `restored-src/src/screens/REPL.tsx` imports `useCanUseTool` from `restored-src/src/hooks/useCanUseTool.tsx`.
- `restored-src/src/query.ts` uses `toolUseContext.options.mainLoopModel` and participates in the model/tool loop.
- `restored-src/src/services/tools/toolExecution.ts` is a large tool execution service file.
- `restored-src/src/services/api/claude.ts` exports model query functions including `queryWithModel`.
- Many recovered files import from the specifier `types/message.js`; the corresponding recovered source file is not present in this tree.

## Key Files
- `restored-src/src/screens/REPL.tsx`: interactive input, state, and query orchestration.
- `restored-src/src/query.ts`: query loop support.
- `restored-src/src/services/tools/toolExecution.ts`: tool execution handling.
- `restored-src/src/services/api/claude.ts`: API calls to model providers.
- `restored-src/src/utils/messages.ts`: message normalization and conversion helpers.

## Main Interfaces
- `ToolUseContext` carries commands, tools, model, MCP clients, app state accessors, permission handlers, messages, and tool UI callbacks.
- Message type imports use the specifier `types/message.js`; the corresponding source file is a recovery gap in this tree, so inspect importing files and `restored-src/src/utils/messages.ts` before editing message flow.

## Runtime Flow
Interactive input is submitted through the REPL, converted into messages, combined with system/user context, and sent through query handling. The model may request tools; tool calls pass through permission checks, execution services, and result normalization. UI state and transcript/session state are updated as messages and tool results stream back.

## Dependencies
Data flow depends on commands, tools, permissions, model settings, MCP clients, app state, file history, and terminal rendering.

## Risks
- Query flow crosses React state, long-running async operations, permissions, and API streaming.
- Refactoring without preserving cancellation and abort controller behavior can break user interrupts.

## Refactor Notes
Document and test abort, permission prompt, tool result, and message update paths before splitting query-related code.

## Open Questions
- Exact non-interactive data flow needs separate execution tracing before source changes.
