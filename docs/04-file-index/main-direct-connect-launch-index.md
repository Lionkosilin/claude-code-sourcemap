# Main Direct Connect Launch Index

## Purpose
Index the interactive direct-connect launch body extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/directConnectLaunch.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `launchDirectConnectInteractiveSession(...)` at line 190.
- `restored-src/src/main.tsx` keeps the `feature('DIRECT_CONNECT') && _pendingConnect?.url` branch at line 1801.
- `restored-src/src/main.tsx` calls `launchDirectConnectInteractiveSession(...)` at line 1802 and returns at line 1822.
- `restored-src/src/main.tsx` still owns `_pendingConnect` early argv parsing and direct-connect command registration.
- `restored-src/src/startup/directConnectLaunch.ts` calls `createDirectConnectSession(...)` at line 54.
- `restored-src/src/startup/directConnectLaunch.ts` launches the direct-connect REPL through `launchRepl(...)` at line 78.

## Key Files
- `restored-src/src/startup/directConnectLaunch.ts`: owns interactive direct-connect session creation, state updates, info message, and REPL launch.
- `restored-src/src/main.tsx`: retains direct-connect feature gating, `_pendingConnect`, and branch return behavior.
- `restored-src/src/server/createDirectConnectSession.ts`: creates the direct-connect server session and exports `DirectConnectError`.
- `restored-src/src/startup/directConnectCommands.ts`: owns `claude server`, `claude ssh`, and `claude open` command registration.

## Main Interfaces
| Line | Interface | Purpose |
| --- | --- | --- |
| 14 | `PendingDirectConnectLaunch` | Minimal pending-connect launch payload with required URL. |
| 20 | `launchDirectConnectInteractiveSession` | Creates a direct-connect session and launches the interactive REPL. |
| 52 | `directConnectConfig` | Captures the returned direct-connect REPL config. |
| 54 | `createDirectConnectSession(...)` | Posts to the direct-connect server and validates the session response. |
| 67 | `exitWithError(...)` | Preserves direct-connect error rendering and graceful shutdown callback. |
| 74 | `connectInfoMessage` | Builds the initial system message shown in the REPL. |
| 78 | `launchRepl(...)` | Starts the direct-connect TUI with empty local tools and MCP clients. |

## Runtime Flow
`main.tsx` still gates the branch with `feature('DIRECT_CONNECT')` and a populated `_pendingConnect.url`. The helper creates the remote session, updates cwd/bootstrap state when the server returns `workDir`, records the direct-connect server URL, builds an info message, and launches the REPL with `directConnectConfig`.

## Dependencies
- Upstream: early argv parsing in `restored-src/src/main.tsx`.
- Downstream: direct-connect server API in `restored-src/src/server/createDirectConnectSession.ts`.
- Launch: `restored-src/src/replLauncher.tsx`.
- State: `restored-src/src/bootstrap/state.ts`.

## Risks
- `_pendingConnect` must remain in `main.tsx` because command registration still reads its `dangerouslySkipPermissions` flag.
- Direct-connect REPL launch intentionally uses empty `initialTools` and `mcpClients`.
- Error handling must keep the `gracefulShutdown(1)` callback.

## Refactor Notes
SSH and assistant launch branches remain in `main.tsx`; they should be split separately because they have different dynamic imports, auth, and state transitions.

## Open Questions
- Whether SSH launch should be the next bounded launch-mode split is not yet confirmed.
