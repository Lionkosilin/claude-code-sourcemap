# Main Teleport Resume Index

## Purpose
This file records the compatible extraction of the `--teleport` resume branch from `restored-src/src/main.tsx` into `restored-src/src/startup/teleportResume.ts`.

## Source Facts
- `restored-src/src/main.tsx:184` imports `resumeTeleportSession` from `./startup/teleportResume.js`.
- `restored-src/src/main.tsx:1996` keeps the shared remote-session policy gate for `remote !== null || teleport`.
- `restored-src/src/main.tsx:2020` dispatches the `teleport` branch after the `--remote` branch.
- `restored-src/src/main.tsx:2021` assigns the helper return value to `messages`.
- `restored-src/src/startup/teleportResume.ts:30` exports `resumeTeleportSession(...)`.
- `restored-src/src/startup/teleportResume.ts:37` handles interactive teleport selection for `teleport === true || teleport === ''`.
- `restored-src/src/startup/teleportResume.ts:41` calls `launchTeleportResumeWrapper(root)`.
- `restored-src/src/startup/teleportResume.ts:47` checks out the selected teleported session branch.
- `restored-src/src/startup/teleportResume.ts:50` converts interactive teleport log messages with `processMessagesForTeleportResume(...)`.
- `restored-src/src/startup/teleportResume.ts:57` fetches direct session data with `fetchSession(teleport)`.
- `restored-src/src/startup/teleportResume.ts:58` validates the local repository against the session repository.
- `restored-src/src/startup/teleportResume.ts:72` opens the repo mismatch chooser when known local paths exist.
- `restored-src/src/startup/teleportResume.ts:78` changes process cwd when the user selects a repo path.
- `restored-src/src/startup/teleportResume.ts:103` validates clean Git state before direct teleport progress.
- `restored-src/src/startup/teleportResume.ts:106` dynamically imports `../components/TeleportProgress.js`.
- `restored-src/src/startup/teleportResume.ts:109` calls `teleportWithProgress(root, teleport)`.
- `restored-src/src/startup/teleportResume.ts:111` records teleported session info for reliability logging.

## Key Files
- `restored-src/src/main.tsx`: retains policy gating and assigns teleport resume messages into the wider resume flow.
- `restored-src/src/startup/teleportResume.ts`: owns interactive and direct `--teleport` resume handling.
- `restored-src/src/dialogLaunchers.tsx`: provides `launchTeleportResumeWrapper(...)` and `launchTeleportRepoMismatchDialog(...)`.
- `restored-src/src/utils/teleport.tsx`: provides branch checkout, message processing, git-state validation, and repository validation.
- `restored-src/src/utils/teleport/api.ts`: provides `fetchSession(...)`.
- `restored-src/src/bootstrap/state.ts`: provides cwd/session-state updates used by the helper.

## Main Interfaces
- `resumeTeleportSession(...)` is exported from `restored-src/src/startup/teleportResume.ts`.
- The helper accepts `{ root, teleport }`, where `root` is `Root` and `teleport` is `string | true`.
- The helper returns `Promise<Message[] | null>` so `main.tsx` can continue the existing resume flow with `messages`.

## Runtime Flow
1. `main.tsx` checks remote-session policy for `remote !== null || teleport`.
2. `main.tsx` dispatches the `teleport` branch to `resumeTeleportSession(...)`.
3. Interactive mode opens the teleport resume wrapper, checks out the selected branch, and returns processed teleport resume messages.
4. Direct mode fetches the session, validates repository requirements, optionally changes cwd through a repo mismatch dialog, validates Git state, runs teleport progress, records session info, and returns result messages.
5. `main.tsx` continues into the existing resume/fallback flow with the returned `messages`.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Downstream dialog APIs: `restored-src/src/dialogLaunchers.tsx`.
- Downstream teleport APIs: `restored-src/src/utils/teleport.tsx`, `restored-src/src/utils/teleport/api.ts`, and runtime `../components/TeleportProgress.js`.
- Downstream state APIs: `restored-src/src/bootstrap/state.ts` and `restored-src/src/utils/Shell.ts`.
- Downstream path mapping APIs: `restored-src/src/utils/githubRepoPathMapping.ts`.

## Risks
- The direct repo mismatch cancellation path still calls `gracefulShutdown(0)` without an immediate `return`; this mirrors the source behavior and should not be changed without separate product verification.
- The helper still performs process-level side effects: `process.exit(0)`, `process.chdir(...)`, stderr writes, and graceful shutdown.
- Later resume splits moved file download waiting and final resume dispatch to focused startup helpers; further resume extraction should keep the `launchFinalResumeDispatch(...)` data contract explicit.

## Refactor Notes
- File download waiting and final resume launch dispatch now have dedicated focused indexes; later work should target broader default root action body helpers.
- Avoid merging `remoteSessionLaunch.ts` and `teleportResume.ts`; they share policy gating but have different runtime semantics and output contracts.

## Open Questions
- Whether repo mismatch cancellation should stop before `validateGitState()` is not confirmed locally.
- There is no local build or typecheck command discovered at repository root, so this split is validated by static source/path/index checks only.
