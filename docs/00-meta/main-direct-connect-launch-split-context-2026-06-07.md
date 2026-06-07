# Main Direct Connect Launch Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` still owns the interactive `DIRECT_CONNECT` launch branch for early-parsed `cc://` and `cc+unix://` URLs. The direct-connect command registration already lives in `restored-src/src/startup/directConnectCommands.ts`, but the root action branch still creates the remote session, updates cwd/bootstrap state, builds the info message, and launches the REPL.

## Constraints
- Preserve `_pendingConnect` early argv parsing and command-registration access in `restored-src/src/main.tsx`.
- Preserve the `feature('DIRECT_CONNECT') && _pendingConnect?.url` branch condition in `restored-src/src/main.tsx`.
- Preserve direct-connect error handling through `exitWithError(root, ..., () => gracefulShutdown(1))`.
- Preserve `launchRepl(...)` app props, REPL props, empty initial tools/MCP clients, and final `return`.
- Do not change `restored-src/src/server/createDirectConnectSession.ts` or package artifacts.

## Primary Goal
Move only the interactive direct-connect session creation and REPL launch body into a focused startup helper so future agents can inspect that launch mode without reading the full root action.

## Source Facts
- `restored-src/src/main.tsx` defines internal `PendingConnect` at line 265.
- `restored-src/src/main.tsx` mutates `_pendingConnect` during early argv parsing before Commander registration.
- `restored-src/src/main.tsx` currently calls `createDirectConnectSession(...)` in the root action direct-connect branch.
- `restored-src/src/server/createDirectConnectSession.ts` exports `createDirectConnectSession(...)` and `DirectConnectError`.
- `restored-src/src/replLauncher.tsx` exports `launchRepl(root, appProps, replProps, renderAndRun)`.

## Non-Goals
- Do not move `PendingConnect` declaration or early URL parsing.
- Do not move `registerDirectConnectCommands(...)`.
- Do not merge SSH or assistant launch branches into this helper.
- Do not alter REPL props for direct-connect sessions.
