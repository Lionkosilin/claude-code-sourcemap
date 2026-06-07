# Main Assistant Viewer Launch Index

## Purpose
This file records the compatible extraction of assistant viewer launch from `restored-src/src/main.tsx` into `restored-src/src/startup/assistantViewerLaunch.ts`.

## Source Facts
- `restored-src/src/main.tsx:179` imports `launchAssistantViewerSession` from `./startup/assistantViewerLaunch.js`.
- `restored-src/src/main.tsx:1830` keeps the KAIROS and `_pendingAssistantChat` branch gate.
- `restored-src/src/main.tsx:1831` calls `launchAssistantViewerSession(...)`.
- `restored-src/src/main.tsx:1833` passes `_pendingAssistantChat`.
- `restored-src/src/main.tsx:1834` through `restored-src/src/main.tsx:1846` pass REPL, command, thinking, renderer, and exit helper dependencies.
- `restored-src/src/startup/assistantViewerLaunch.ts:1` imports assistant viewer state setters.
- `restored-src/src/startup/assistantViewerLaunch.ts:2` imports `filterCommandsForRemoteMode(...)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:3` imports assistant install/session chooser launchers.
- `restored-src/src/startup/assistantViewerLaunch.ts:8` imports `createRemoteSessionConfig(...)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:9` imports `launchRepl(...)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:13` imports `prepareApiRequest(...)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:22` exports `launchAssistantViewerSession(...)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:62` dynamically imports `../assistant/sessionDiscovery.js`.
- `restored-src/src/startup/assistantViewerLaunch.ts:71` calls `discoverAssistantSessions()`.
- `restored-src/src/startup/assistantViewerLaunch.ts:82` calls `launchAssistantInstallWizard(root)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:96` exits with the assistant daemon startup message.
- `restored-src/src/startup/assistantViewerLaunch.ts:108` calls `launchAssistantSessionChooser(...)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:121` dynamically imports auth helpers from `../utils/auth.js`.
- `restored-src/src/startup/assistantViewerLaunch.ts:123` calls `checkAndRefreshOAuthTokenIfNeeded()`.
- `restored-src/src/startup/assistantViewerLaunch.ts:126` calls `prepareApiRequest()`.
- `restored-src/src/startup/assistantViewerLaunch.ts:139` through `restored-src/src/startup/assistantViewerLaunch.ts:141` set Kairos, user-message opt-in, and remote mode state.
- `restored-src/src/startup/assistantViewerLaunch.ts:142` creates viewer-only remote session config.
- `restored-src/src/startup/assistantViewerLaunch.ts:149` creates the assistant attached info message.
- `restored-src/src/startup/assistantViewerLaunch.ts:153` constructs assistant viewer initial state.
- `restored-src/src/startup/assistantViewerLaunch.ts:159` filters commands for remote mode.
- `restored-src/src/startup/assistantViewerLaunch.ts:160` launches the viewer REPL.

## Key Files
- `restored-src/src/main.tsx`: retains the assistant viewer branch gate and passes runtime dependencies into the helper.
- `restored-src/src/startup/assistantViewerLaunch.ts`: owns assistant session discovery, install/chooser flow, auth refresh, viewer remote config, and viewer REPL launch.
- `restored-src/src/dialogLaunchers.tsx`: provides `launchAssistantInstallWizard(...)` and `launchAssistantSessionChooser(...)`.
- `restored-src/src/remote/RemoteSessionManager.ts`: provides `createRemoteSessionConfig(...)`.
- `restored-src/src/utils/teleport/api.ts`: provides `prepareApiRequest(...)`.
- `restored-src/src/replLauncher.tsx`: provides `launchRepl(...)`.

## Main Interfaces
- `launchAssistantViewerSession(...)` is exported from `restored-src/src/startup/assistantViewerLaunch.ts`.
- The helper accepts `_pendingAssistantChat` as `{ sessionId?: string; discover?: boolean }`.
- The helper accepts REPL props derived from `launchRepl(...)` parameter types.
- The helper accepts `exitWithError(...)` and `exitWithMessage(...)` so presentation remains owned by the existing interactive helper layer.

## Runtime Flow
1. `main.tsx` checks the KAIROS assistant viewer gate.
2. `main.tsx` calls `launchAssistantViewerSession(...)`.
3. The helper dynamically imports assistant session discovery.
4. If no target session id exists, it discovers sessions.
5. If no sessions exist, it runs the assistant install wizard and exits with the same daemon-startup message.
6. If multiple sessions exist, it opens the assistant session chooser.
7. The helper refreshes OAuth state, prepares API credentials, and builds a token getter closure.
8. The helper activates Kairos/brief state and remote mode.
9. The helper builds viewer-only remote session config, assistant initial state, and remote-filtered commands.
10. The helper launches the viewer REPL and returns to the main branch.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Downstream dynamic discovery import: runtime `../assistant/sessionDiscovery.js`; no matching recovered `sessionDiscovery.ts` file was found under the assistant source directory.
- Downstream auth dynamic import: `restored-src/src/utils/auth.ts`.
- Downstream UI launchers: `restored-src/src/dialogLaunchers.tsx`.
- Downstream remote session config: `restored-src/src/remote/RemoteSessionManager.ts`.
- Downstream REPL launcher: `restored-src/src/replLauncher.tsx`.

## Risks
- Dynamic discovery import points to a runtime module not present as restored source; preserve the existing dynamic import path.
- Cancellation paths call `gracefulShutdown(0)` and `process.exit(0)` directly; preserve them.
- Viewer-only config must keep `hasInitialPrompt` false and `viewerOnly` true.
- `setKairosActive(true)`, `setUserMsgOptIn(true)`, and `setIsRemoteMode(true)` must remain before launching the viewer REPL.

## Refactor Notes
- This helper should remain viewer-launch specific and should not absorb the SSH branch.
- Later splits can target broader fresh-session launch or SSH only after the missing `./ssh/createSSHSession.js` source/signature gap is resolved.

## Open Questions
- Whether the missing recovered `assistant/sessionDiscovery` source can be restored from the source map remains unverified.
