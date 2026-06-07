# Large Files Index

## Purpose
Identify the largest recovered source files and explain why they matter for future analysis.

## Source Facts
Local line-count inspection found `restored-src/src` currently has about 515283 total lines across 1973 `.ts` and `.tsx` files after the documented registry and startup splits, including the fresh-session launch split.

## Key Files
- `restored-src/src/cli/print.ts`: about 5594 lines.
- `restored-src/src/utils/messages.ts`: about 5512 lines.
- `restored-src/src/utils/sessionStorage.ts`: about 5105 lines.
- `restored-src/src/utils/hooks.ts`: about 5022 lines.
- `restored-src/src/screens/REPL.tsx`: about 5005 lines.
- `restored-src/src/main.tsx`: 2140 lines.
- `restored-src/src/utils/bash/bashParser.ts`: about 4436 lines.
- `restored-src/src/utils/attachments.ts`: about 3997 lines.
- `restored-src/src/services/api/claude.ts`: about 3419 lines.
- `restored-src/src/services/mcp/client.ts`: about 3348 lines.
- `restored-src/src/utils/plugins/pluginLoader.ts`: about 3302 lines.
- `restored-src/src/commands/insights.ts`: about 3200 lines.
- `restored-src/src/bridge/bridgeMain.ts`: about 2999 lines.

## Main Interfaces
Large files expose many subsystem-specific interfaces; inspect each file directly before using an exported symbol.

## Runtime Flow
Large files represent areas where multiple concerns are likely combined: UI/session loop, startup, message normalization, session persistence, plugin loading, MCP, API calls, and shell parsing.

## Dependencies
Large files tend to depend on many shared utilities and are likely to be sensitive to import cycles.

## Risks
- Size alone is not proof of bad structure; some files may be generated or intentionally consolidated.
- Splitting a large file without tests can alter behavior through import timing, memoization, or state sharing.

## Refactor Notes
Prioritize files that are both large and central: `main.tsx`, `screens/REPL.tsx`, `services/mcp/client.ts`, and `utils/plugins/pluginLoader.ts`. Start with documentation-only extraction plans.

## Open Questions
- Generated versus authored status has not been proven for every large file.
