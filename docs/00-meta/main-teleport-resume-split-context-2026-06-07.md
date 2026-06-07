# Main Teleport Resume Split Context - 2026-06-07

## Purpose
Record context for extracting the `--teleport` resume branch from `restored-src/src/main.tsx` into a focused startup helper.

## Source Facts
- `restored-src/src/main.tsx:184` imports `resumeTeleportSession` from `./startup/teleportResume.js`.
- `restored-src/src/main.tsx:2029` performs the shared remote-session policy check for `remote !== null || teleport`.
- `restored-src/src/main.tsx:2051` dispatches the `teleport` branch after the completed `--remote` branch dispatch.
- `restored-src/src/main.tsx:2052` assigns the helper return value to `messages`.
- `restored-src/src/startup/teleportResume.ts:30` exports `resumeTeleportSession(...)`.
- `restored-src/src/startup/teleportResume.ts:41` calls `launchTeleportResumeWrapper(root)` for interactive teleport selection.
- `restored-src/src/startup/teleportResume.ts:57` calls `fetchSession(teleport)` for direct session-id teleport resume.
- `restored-src/src/startup/teleportResume.ts:106` dynamically imports `../components/TeleportProgress.js`.
- `restored-src/src/startup/teleportResume.ts:111` calls `setTeleportedSessionInfo(...)`.

## Constraints
- Preserve the shared `remote !== null || teleport` policy check in `restored-src/src/main.tsx`.
- Preserve `messages` as the only data returned from the teleport branch to the wider resume flow.
- Preserve existing cancellation and error behavior, including graceful shutdown calls and stderr output.
- Do not move the local resume-by-file, ccshare, or local session-id resume flow in this split.
- Do not modify `package/`, `package 2/`, `package/cli.js`, or source-map artifacts.

## Primary Goal
Direct and interactive `--teleport` resume handling now lives in `restored-src/src/startup/teleportResume.ts` while `restored-src/src/main.tsx` remains the compatibility facade.

## Risks
- The direct teleport branch changes cwd when a repo mismatch dialog returns a selected path; the helper must preserve both `setCwd(...)` and `setOriginalCwd(...)`.
- The direct teleport branch currently calls `gracefulShutdown(0)` on repo mismatch cancellation without an immediate `return`; this extraction should preserve behavior rather than silently fixing it.
- Error handling distinguishes `TeleportOperationError` from generic errors and writes formatted stderr messages.

## Open Questions
- Whether the repo mismatch cancellation path intentionally continues after `gracefulShutdown(0)` is not confirmed.
