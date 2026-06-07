# Main Remote Session Launch Split Technical Checklist - 2026-06-07

## Task
Extract the `--remote` create-and-launch branch from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `teleportToRemoteWithErrorHandling(...)` signature.
- ✅ Confirm `createRemoteSessionConfig(...)` signature.
- ✅ Confirm `launchRepl(...)` signature.
- ✅ Add a focused startup helper for remote session creation and launch.
- ✅ Replace the inline `remote !== null` branch body in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/utils/teleport.tsx` defines `teleportToRemoteWithErrorHandling(...)` at line 544.
- `restored-src/src/remote/RemoteSessionManager.ts` defines `createRemoteSessionConfig(...)` at line 329.
- `restored-src/src/replLauncher.tsx` defines `launchRepl(...)` at line 12.
- `restored-src/src/utils/teleport/api.ts` defines `prepareApiRequest(...)` at line 181.
- `restored-src/src/startup/remoteSessionLaunch.ts` exports `launchRemoteSession(...)` at line 27.
- `restored-src/src/main.tsx` imports `launchRemoteSession` at line 187.
- `restored-src/src/main.tsx` calls `launchRemoteSession(...)` for `remote !== null` at line 2037.
- `restored-src/src/main.tsx` has 2140 lines after the later fresh-session launch split.

## Implementation Notes
- Keep the shared remote/teleport policy check in `restored-src/src/main.tsx`.
- Pass `exitWithError(...)` and `renderAndRun` into the helper.
- Keep `getClaudeAIOAuthTokens` as a dynamic import inside the helper to preserve token-refresh semantics and avoid broadening startup imports.
- Derive REPL app/props types from `Parameters<typeof launchRepl>`.

## Verification Evidence
- ✅ Generated source indexes were regenerated for 1973 `.ts` and `.tsx` files.
- ✅ Source inventory total lines: 515283.
- ✅ Source function index top-level declarations: 12652.
- ✅ Source feature line index anchors: 21027.
- ✅ Source inventory important anchors: 12910.
- ✅ Generated index validation passed: 5889 file sections and 42704 anchors checked across source function, source feature-line, and source file inventory trees.
- ✅ Focused index validation passed: 69 files, 710 source path refs, and 13 line refs.
- ✅ Docs path validation passed: 290 Markdown files and 5694 refs checked.
- ✅ Focused placeholder-marker scan found no unfinished markers in the current split, focused index, handoff, audit, or main split plan docs.
- ✅ Source reference scan confirmed `launchRemoteSession(...)`, `teleportToRemoteWithErrorHandling(...)`, `createRemoteSessionConfig(...)`, `prepareApiRequest()`, and `launchRepl(...)` exist at the documented source lines.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` still match `package 2`.
- ❓ Build/typecheck was not run because the workspace root has no `tsconfig.json` and only `package/package.json` plus `package 2/package.json` were found within depth 3.
- ❓ `git status --short` could not report changes because this workspace is not a Git repository.
