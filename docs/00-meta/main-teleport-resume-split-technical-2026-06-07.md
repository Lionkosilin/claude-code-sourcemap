# Main Teleport Resume Split Technical Checklist - 2026-06-07

## Task
Extract the `--teleport` resume branch from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `launchTeleportResumeWrapper(...)` signature.
- ✅ Confirm `launchTeleportRepoMismatchDialog(...)` signature.
- ✅ Confirm `fetchSession(...)` signature.
- ✅ Confirm `validateSessionRepository(...)`, `validateGitState()`, `checkOutTeleportedSessionBranch(...)`, and `processMessagesForTeleportResume(...)` signatures.
- ✅ Confirm `setTeleportedSessionInfo(...)` signature.
- ✅ Add a focused startup helper for teleport resume handling.
- ✅ Replace the inline `teleport` branch body in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/dialogLaunchers.tsx` defines `launchTeleportResumeWrapper(...)` at line 91.
- `restored-src/src/dialogLaunchers.tsx` defines `launchTeleportRepoMismatchDialog(...)` at line 102.
- `restored-src/src/utils/teleport/api.ts` defines `fetchSession(...)` at line 289.
- `restored-src/src/utils/teleport.tsx` defines `validateGitState()` at line 172.
- `restored-src/src/utils/teleport.tsx` defines `processMessagesForTeleportResume(...)` at line 301.
- `restored-src/src/utils/teleport.tsx` defines `checkOutTeleportedSessionBranch(...)` at line 315.
- `restored-src/src/utils/teleport.tsx` defines `validateSessionRepository(...)` at line 367.
- `restored-src/src/bootstrap/state.ts` defines `setTeleportedSessionInfo(...)` at line 1477.
- `restored-src/src/startup/teleportResume.ts` exports `resumeTeleportSession(...)` at line 30.
- `restored-src/src/main.tsx` imports `resumeTeleportSession` at line 184.
- `restored-src/src/main.tsx` calls `resumeTeleportSession(...)` for `teleport` at line 2052.
- `restored-src/src/main.tsx` has 2140 lines after the later fresh-session launch split.

## Implementation Notes
- Return `Message[] | null` from the helper so `main.tsx` can continue assigning `messages`.
- Keep `teleportWithProgress` as a dynamic import inside the helper.
- Keep `TeleportOperationError` formatting distinct from generic error formatting.
- Preserve the original direct teleport repo mismatch handling, including cwd state updates.

## Verification Evidence
- ✅ Generated source indexes were regenerated for 1973 `.ts` and `.tsx` files.
- ✅ Source inventory total lines: 515283.
- ✅ Source function index top-level declarations: 12652.
- ✅ Source feature line index anchors: 21027.
- ✅ Source inventory important anchors: 12910.
- ✅ Generated index validation passed: 5892 file sections and 42709 anchors checked across source function, source feature-line, and source file inventory trees.
- ✅ Focused index validation passed: 70 files, 743 source path refs, and 30 line refs.
- ✅ Docs path validation passed: 293 Markdown files and 5776 refs checked.
- ✅ Focused placeholder-marker scan found no unfinished markers after verification evidence was written.
- ✅ Source reference scan confirmed `resumeTeleportSession(...)`, `launchTeleportResumeWrapper(...)`, `launchTeleportRepoMismatchDialog(...)`, `fetchSession(...)`, `validateGitState()`, `processMessagesForTeleportResume(...)`, `checkOutTeleportedSessionBranch(...)`, `validateSessionRepository(...)`, and `setTeleportedSessionInfo(...)` exist at the documented source lines.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` still match `package 2`.
- ❓ Build/typecheck was not run because the workspace root has no `tsconfig.json` and only `package/package.json` plus `package 2/package.json` were found within depth 3.
- ❓ `git status --short` could not report changes because this workspace is not a Git repository.
