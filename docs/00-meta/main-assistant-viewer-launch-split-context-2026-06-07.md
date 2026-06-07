# Main Assistant Viewer Launch Split Context - 2026-06-07

## Purpose
Record context for the completed extraction of the `claude assistant [sessionId]` viewer launch branch from `restored-src/src/main.tsx` into a focused startup helper.

## Source Facts
- `restored-src/src/main.tsx:179` imports `launchAssistantViewerSession` from `./startup/assistantViewerLaunch.js`.
- `restored-src/src/main.tsx:1830` gates the assistant viewer branch with `feature('KAIROS') && _pendingAssistantChat && (_pendingAssistantChat.sessionId || _pendingAssistantChat.discover)`.
- `restored-src/src/main.tsx:1831` calls `launchAssistantViewerSession(...)`.
- `restored-src/src/main.tsx:1833` passes `_pendingAssistantChat`.
- `restored-src/src/startup/assistantViewerLaunch.ts:22` exports `launchAssistantViewerSession(...)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:62` dynamically imports `discoverAssistantSessions` from `../assistant/sessionDiscovery.js`.
- `restored-src/src/startup/assistantViewerLaunch.ts:71` calls `discoverAssistantSessions()`.
- `restored-src/src/startup/assistantViewerLaunch.ts:82` calls `launchAssistantInstallWizard(root)` when no sessions are found.
- `restored-src/src/startup/assistantViewerLaunch.ts:96` exits with a daemon startup message after installation.
- `restored-src/src/startup/assistantViewerLaunch.ts:108` calls `launchAssistantSessionChooser(...)` when multiple sessions are available.
- `restored-src/src/startup/assistantViewerLaunch.ts:121` dynamically imports auth helpers from `../utils/auth.js`.
- `restored-src/src/startup/assistantViewerLaunch.ts:123` calls `checkAndRefreshOAuthTokenIfNeeded()`.
- `restored-src/src/startup/assistantViewerLaunch.ts:126` calls `prepareApiRequest()`.
- `restored-src/src/startup/assistantViewerLaunch.ts:139` enables Kairos/brief state with `setKairosActive(true)`.
- `restored-src/src/startup/assistantViewerLaunch.ts:140` sets user message opt-in.
- `restored-src/src/startup/assistantViewerLaunch.ts:141` sets remote mode.
- `restored-src/src/startup/assistantViewerLaunch.ts:142` creates a viewer-only remote session config.
- `restored-src/src/startup/assistantViewerLaunch.ts:159` filters commands for remote mode.
- `restored-src/src/startup/assistantViewerLaunch.ts:160` launches the viewer REPL.

## Constraints
- Keep the KAIROS and `_pendingAssistantChat` gate in `restored-src/src/main.tsx`.
- Preserve discovery, install, session chooser, auth refresh, and viewer REPL launch ordering.
- Preserve cancellation paths that call `gracefulShutdown(0)` and `process.exit(0)`.
- Preserve error presentation through `exitWithError(...)` and `exitWithMessage(...)`.
- Do not move the SSH branch because `./ssh/createSSHSession.js` restored source/signature is missing.
- Do not modify `package/`, `package 2/`, `package/cli.js`, or source-map artifacts.

## Primary Goal
Assistant viewer branch body now lives in `restored-src/src/startup/assistantViewerLaunch.ts` while `restored-src/src/main.tsx` remains the compatibility facade.

## Risks
- Dynamic imports may avoid startup cost and cycles; preserve dynamic import behavior for session discovery and auth helpers.
- Viewer-only remote config must pass `hasInitialPrompt` as false and `viewerOnly` as true.
- `setKairosActive(true)`, `setUserMsgOptIn(true)`, and `setIsRemoteMode(true)` timing affects assistant/brief behavior.
- `AppState` shape must preserve `isBriefOnly`, `kairosEnabled: false`, and `replBridgeEnabled: false`.

## Open Questions
- Whether assistant install cancellation should use `process.exit(0)` directly is not decided here; preserve current behavior.
