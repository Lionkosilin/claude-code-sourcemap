# Main Remote Session Launch Split Context - 2026-06-07

## Current State
- `restored-src/src/main.tsx` still owns the large default root action body.
- The `--remote` branch starts at `remote !== null` after the shared remote-session policy check.
- The branch creates a Claude Code Web session, optionally prints the created session and exits, or launches a local TUI connected to the remote session.
- `restored-src/src/utils/teleport.tsx` defines `teleportToRemoteWithErrorHandling(...)`.
- `restored-src/src/remote/RemoteSessionManager.ts` defines `createRemoteSessionConfig(...)`.
- `restored-src/src/replLauncher.tsx` defines `launchRepl(...)`.

## Constraints
- Do not modify `package/`, `package 2/`, or sourcemap package artifacts.
- Preserve policy check ownership in `restored-src/src/main.tsx` because it also applies to `--teleport`.
- Preserve `remoteOption === true ? '' : remoteOption ?? null` semantics.
- Do not move the separate assistant viewer or teleport resume branches in this split.
- Use real restored source paths; note that `main.tsx` imports `./utils/teleport.js`, but the recovered source file is `restored-src/src/utils/teleport.tsx`.

## Primary Goal
Move the `--remote` create-and-launch branch from `restored-src/src/main.tsx` into a focused startup helper while preserving the existing non-TUI print/exit and TUI REPL launch behavior.

## Source Facts
- `getFeatureValue_CACHED_MAY_BE_STALE('tengu_remote_backend', false)` determines whether `--remote` can launch the local TUI without a description.
- `teleportToRemoteWithErrorHandling(...)` returns a created remote session object or `null`.
- `createRemoteSessionConfig(...)` accepts session ID, token getter, org UUID, initial-prompt flag, and optional viewer-only flag.
- Remote TUI mode calls `setIsRemoteMode(true)` and `switchSession(asSessionId(createdSession.id))` before launching the REPL.

## Inference
- A helper can own the branch after the shared policy check without changing behavior.
- `main.tsx` should still own `remote !== null` branch selection because the surrounding `resume || fromPr || teleport || remote !== null` condition is broader.

## Risks
- Non-TUI mode intentionally writes to stdout and exits the process after graceful shutdown.
- Auth handling must preserve the dynamic token getter so reconnects can read refreshed OAuth tokens.
- Remote command filtering must stay before the REPL launch.
