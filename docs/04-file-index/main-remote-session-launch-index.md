# Main Remote Session Launch Index

## Purpose
This file records the compatible extraction of the `--remote` launch branch from `restored-src/src/main.tsx` into `restored-src/src/startup/remoteSessionLaunch.ts`.

## Source Facts
- `restored-src/src/main.tsx:183` imports `launchRemoteSession` from `./startup/remoteSessionLaunch.js`.
- `restored-src/src/main.tsx:1996` gates remote and teleport launch with policy loading and `allow_remote_sessions`.
- `restored-src/src/main.tsx:2003` calls `launchRemoteSession(...)` when `remote !== null`.
- `restored-src/src/main.tsx:2020` leaves the `teleport` branch in `main.tsx`.
- `restored-src/src/startup/remoteSessionLaunch.ts:27` exports `launchRemoteSession(...)`.
- `restored-src/src/startup/remoteSessionLaunch.ts:62` reads the `tengu_remote_backend` feature flag.
- `restored-src/src/startup/remoteSessionLaunch.ts:81` creates a remote session through `teleportToRemoteWithErrorHandling(...)`.
- `restored-src/src/startup/remoteSessionLaunch.ts:104` keeps the non-TUI print-and-exit behavior.
- `restored-src/src/startup/remoteSessionLaunch.ts:114` marks bootstrap state as remote mode and switches to the created remote session id.
- `restored-src/src/startup/remoteSessionLaunch.ts:122` authenticates with `prepareApiRequest()`.
- `restored-src/src/startup/remoteSessionLaunch.ts:138` creates `remoteSessionConfig` for the CCR-backed TUI.
- `restored-src/src/startup/remoteSessionLaunch.ts:159` filters commands with `filterCommandsForRemoteMode(...)`.
- `restored-src/src/startup/remoteSessionLaunch.ts:161` launches the local REPL with remote session configuration.

## Key Files
- `restored-src/src/main.tsx`: retains CLI policy gating and dispatches `--remote` to the startup helper.
- `restored-src/src/startup/remoteSessionLaunch.ts`: owns remote session creation, non-TUI output, remote TUI setup, command filtering, and REPL launch.
- `restored-src/src/utils/teleport.tsx`: source file for the runtime `../utils/teleport.js` import used by `remoteSessionLaunch.ts`.
- `restored-src/src/utils/teleport/api.ts`: provides `prepareApiRequest()` for remote TUI authentication.
- `restored-src/src/remote/RemoteSessionManager.ts`: provides `createRemoteSessionConfig(...)`.
- `restored-src/src/commands.ts`: provides `filterCommandsForRemoteMode(...)`.

## Main Interfaces
- `launchRemoteSession(...)` is exported from `restored-src/src/startup/remoteSessionLaunch.ts`.
- The helper derives its parameter types from `launchRepl` and `exitWithError` with `Parameters<typeof launchRepl>[...]` and `typeof exitWithErrorType`.
- `main.tsx` still owns the surrounding action variables and passes `root`, `remote`, REPL props, command list, thinking config, renderer, and `exitWithError`.

## Runtime Flow
1. `main.tsx` checks remote-session policy for `remote !== null || teleport`.
2. `main.tsx` dispatches the `remote !== null` branch to `launchRemoteSession(...)`.
3. The helper checks whether the remote TUI feature flag is enabled and requires a description when it is disabled.
4. The helper records analytics and creates a remote session with current Git branch context.
5. If TUI mode is disabled, it prints the session title, URL, and resume command, then exits.
6. If TUI mode is enabled, it marks remote mode, switches the active session id, prepares auth, creates remote session config, builds initial messages, filters commands, and starts `launchRepl(...)`.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Downstream launch API: `restored-src/src/replLauncher.tsx`.
- Downstream remote APIs: `restored-src/src/utils/teleport.tsx`, `restored-src/src/utils/teleport/api.ts`, `restored-src/src/remote/RemoteSessionManager.ts`.
- Downstream state and command APIs: `restored-src/src/bootstrap/state.ts`, `restored-src/src/commands.ts`.
- Downstream telemetry APIs: `restored-src/src/services/analytics/index.ts`, `restored-src/src/services/analytics/growthbook.ts`.

## Risks
- `launchRemoteSession(...)` still owns both non-TUI remote creation and TUI remote REPL launch; keep those control-flow paths together unless a later split has a focused verification plan.
- `launchRemoteSession(...)` intentionally preserves process exit behavior for non-TUI remote creation. Further extraction must keep that control-flow contract visible.
- The helper dynamically imports `../utils/auth.js` to preserve refreshed OAuth token behavior; replacing it with a static import needs separate verification.

## Refactor Notes
- The `teleport` resume branch and assistant viewer branch now have dedicated helpers and indexes; keep `main.tsx` as the launch-mode orchestration facade for the remaining default action body.
- If the remote helper grows, split pure preparation helpers from the side-effecting session creation path.

## Open Questions
- Whether the `tengu_remote_backend` feature flag path is still production-active is not confirmed by local tests.
- There is no local build or typecheck command discovered at repository root, so the split is validated by static source/path/index checks only.
