# Main Interactive SessionStart Hooks Index

## Purpose
Index the interactive startup `SessionStart` hook promise setup extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/interactiveSessionStartHooks.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `startInteractiveSessionStartHooks(...)` at line 190.
- `restored-src/src/main.tsx` calls `startInteractiveSessionStartHooks(...)` at line 1272 after MCP resource prefetch promise assembly.
- `restored-src/src/main.tsx` still calls `processSessionStartHooks('startup', { forceSyncExecution: true })` at line 1418 for the `initOnly` setup path.
- `restored-src/src/main.tsx` still derives `hookMessages` from `typeof hooksPromise` at line 1290 and passes unresolved hook promises to the REPL at line 2410.

## Key Files
- `restored-src/src/startup/interactiveSessionStartHooks.ts`: owns the interactive startup hook promise skip conditions and startup call.
- `restored-src/src/startup/headlessSessionStartHooks.ts`: separate headless/print-mode hook pre-kick helper with different skip conditions.
- `restored-src/src/utils/sessionStart.ts`: defines `processSessionStartHooks(...)`.
- `restored-src/src/main.tsx`: startup facade and downstream owner of `hooksPromise`.

## Main Interfaces
| Line | Interface | Purpose |
| --- | --- | --- |
| 3 | `InteractiveSessionStartHooksPromise` | Derives the helper promise type from `ReturnType<typeof processSessionStartHooks>`. |
| 7 | `startInteractiveSessionStartHooks` | Returns a startup hook promise for interactive sessions or `null` when startup hooks are skipped. |
| 31 | skip condition | Preserves the prior `initOnly`, `init`, `maintenance`, non-interactive, continue, and resume guards. |
| 42 | `processSessionStartHooks('startup', ...)` | Starts interactive `SessionStart` hooks with selected agent/model metadata. |

## Runtime Flow
`main.tsx` resolves MCP configs, starts MCP resource prefetch promises, then calls `startInteractiveSessionStartHooks(...)`. Interactive sessions receive a non-null hook promise; skipped paths receive `null`, preserving the previous downstream `hooksPromise && ...` behavior.

## Dependencies
- Upstream: `restored-src/src/main.tsx` root action startup flow.
- Downstream: `processSessionStartHooks(...)` in `restored-src/src/utils/sessionStart.ts`.
- Related: `restored-src/src/startup/headlessSessionStartHooks.ts` for non-interactive/print-mode hook startup.

## Risks
- Resume and continue skip conditions prevent duplicate `/resume` hooks; preserve them when refactoring.
- Returning `undefined` instead of `null` would subtly change `typeof hooksPromise` and downstream compatibility.
- Moving the later `initOnly` force-sync call into this helper would broaden the helper beyond interactive startup.

## Refactor Notes
Keep this helper small. If later session resume/launch preparation is split, pass `hooksPromise` through unchanged and keep `hookMessages` ownership near the flow that awaits or forwards it.

## Open Questions
- Whether the later session resume/launch preparation block should become one helper or several smaller helpers is not yet confirmed.
