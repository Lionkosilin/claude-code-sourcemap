# Remote Bridge System

## Purpose
Describe the remote-control and bridge subsystem that connects local CLI sessions with remote control surfaces.

## Source Facts
- `restored-src/src/entrypoints/cli.tsx` has a fast path for `remote-control`, `rc`, `remote`, `sync`, and `bridge` when bridge mode is feature-enabled.
- `restored-src/src/bridge/bridgeMain.ts` is a large bridge entry file.
- `restored-src/src/bridge/replBridge.ts` is a large REPL bridge file.
- `restored-src/src/bridge` contains files for messaging, sessions, config, permission callbacks, status, transport, and debug.
- `restored-src/src/screens/REPL.tsx` imports and uses REPL bridge behavior.

## Key Files
- `restored-src/src/bridge/bridgeMain.ts`: bridge mode main logic.
- `restored-src/src/bridge/replBridge.ts`: REPL bridge integration.
- `restored-src/src/bridge/bridgeMessaging.ts`: bridge messaging.
- `restored-src/src/bridge/bridgePermissionCallbacks.ts`: permission callbacks.
- `restored-src/src/bridge/types.ts`: bridge types and constants.

## Main Interfaces
- `bridgeMain(...)` imported by the CLI bootstrap.
- REPL bridge hooks/utilities imported by `REPL.tsx`.
- Bridge session and messaging types in `bridge/types.ts`.

## Runtime Flow
The bootstrap can dispatch directly into bridge mode before loading the full interactive CLI. In interactive sessions, the REPL bridge can replicate messages, handle remote interrupts, and coordinate permission-related behavior with bridge clients.

## Dependencies
Bridge mode depends on auth, GrowthBook/feature gates, policy limits, minimum version checks, messaging transport, session state, and REPL integration.

## Risks
- Bridge mode crosses process/session boundaries and permission boundaries.
- Some checks must occur before bridge startup, including auth, gate, version, and policy checks.
- Remote interruptions and replicated messages interact with active query state.

## Refactor Notes
Keep bridge fast-path checks in bootstrap order. Split transport, permissions, and REPL integration only after documenting message contracts.

## Open Questions
- Remote service protocol details are only partially visible from local source.

