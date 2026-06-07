# Commands Remote Filtering Split Context 2026-06-07

## Purpose
Record the context for extracting remote and bridge command filtering from `restored-src/src/commands.ts`.

## Source Facts
- `restored-src/src/commands.ts` currently defines `REMOTE_SAFE_COMMANDS`, `BRIDGE_SAFE_COMMANDS`, `isBridgeSafeCommand`, and `filterCommandsForRemoteMode`.
- `restored-src/src/main.tsx` imports `filterCommandsForRemoteMode` from `restored-src/src/commands.ts`.
- `restored-src/src/screens/REPL.tsx` imports `REMOTE_SAFE_COMMANDS` from `restored-src/src/commands.ts`.
- `restored-src/src/hooks/useReplBridge.tsx` and `restored-src/src/utils/processUserInput/processUserInput.ts` import `isBridgeSafeCommand` from `restored-src/src/commands.ts`.

## Key Files
- `restored-src/src/commands.ts`
- `restored-src/src/commands/registry/remoteFiltering.ts`
- `restored-src/src/types/command.ts`

## Main Interfaces
The `commands.ts` facade must continue exporting:
- `REMOTE_SAFE_COMMANDS`
- `BRIDGE_SAFE_COMMANDS`
- `isBridgeSafeCommand`
- `filterCommandsForRemoteMode`

## Runtime Flow
Remote mode command lists and bridge inbound slash command handling should keep using the same allowlists and predicates through `commands.ts`.

## Dependencies
The new module needs only command objects used by the allowlists and the centralized `Command` type.

## Risks
- Command object identity matters because the allowlists are `Set<Command>` instances.
- Duplicating imports in a new module can expose existing command-module cycles if any import is runtime rather than type-only.
- Remote filtering is user-visible in remote sessions and bridge control paths.

## Refactor Notes
Keep `commands.ts` as the compatibility facade and re-export from the new registry module.

## Open Questions
- Whether these allowlists should eventually move to a remote subsystem rather than command registry.
