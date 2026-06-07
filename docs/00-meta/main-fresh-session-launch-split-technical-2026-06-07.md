# Main Fresh Session Launch Split Technical Checklist - 2026-06-07

## Task
Extract fresh-session fallback launch from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm final fallback branch boundary.
- ✅ Confirm `launchRepl(...)` signature and fresh-session message helper.
- ✅ Confirm `saveMode(...)` signature.
- ✅ Add `restored-src/src/startup/freshSessionLaunch.ts`.
- ✅ Replace inline fallback branch body in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx` if any become unused.
- ✅ Add focused file index for fresh session launch.
- ✅ Update handoff, audit, and refactor docs.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify generated line anchors, focused index, docs paths, stale markers, source references, and package artifact equality.

## Source Facts
- `restored-src/src/main.tsx:181` imports `launchFreshSession` from `./startup/freshSessionLaunch.js`.
- `restored-src/src/main.tsx:1893` keeps the final fresh-session fallback branch.
- `restored-src/src/main.tsx:1894` computes `freshSessionMode`.
- `restored-src/src/main.tsx:1895` calls `launchFreshSession(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:12` exports `launchFreshSession(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:51` creates `pendingHookMessages`.
- `restored-src/src/startup/freshSessionLaunch.ts:53` calls `profileCheckpoint('action_after_hooks')`.
- `restored-src/src/startup/freshSessionLaunch.ts:55` and `restored-src/src/startup/freshSessionLaunch.ts:56` call activation helpers.
- `restored-src/src/startup/freshSessionLaunch.ts:60` calls `saveMode(...)` when a fresh-session mode is provided.
- `restored-src/src/startup/freshSessionLaunch.ts:63` calls `prepareFreshSessionInitialMessages(...)`.
- `restored-src/src/startup/freshSessionLaunch.ts:71` calls `launchRepl(...)`.
- `restored-src/src/startup/freshSessionMessages.ts:9` exports `prepareFreshSessionInitialMessages(...)`.
- `restored-src/src/utils/sessionStorage.ts:2879` exports `saveMode(mode: 'coordinator' | 'normal')`.
- `restored-src/src/replLauncher.tsx:12` exports `launchRepl(root, appProps, replProps, renderAndRun)`.
- `restored-src/src/main.tsx` has 2140 lines after the split.
- `restored-src/src/startup/freshSessionLaunch.ts` has 85 lines after the split.

## Implementation Notes
- Type helper props from `launchRepl(...)` where possible.
- Accept activation callbacks instead of moving `maybeActivateProactive(...)` and `maybeActivateBrief(...)`.
- Accept `freshSessionMode?: 'coordinator' | 'normal'` from `main.tsx` so coordinator feature-gate and module access remain in the facade.
- Keep `sessionConfig` spreading before `initialMessages` and `pendingHookMessages`.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-function-index.mjs`: indexed 1973 source files and 12652 top-level declarations.
- ✅ `node docs/04-file-index/generate-source-feature-line-index.mjs`: indexed 1973 source files and 21027 feature anchors.
- ✅ `node docs/04-file-index/generate-source-file-inventory.mjs`: inventoried 1973 source files, 515283 total lines, and 12910 retained important anchors.
- ✅ `node docs/04-file-index/generate-main-commander-index.mjs`: regenerated `docs/04-file-index/main-commander-index.md`.
- ✅ Generated index validation checked 5919 file sections and 53299 line anchors across the generated index trees with 0 errors.
- ✅ Docs path validation checked 327 Markdown files and 8955 repository path refs with 0 missing refs.
- ✅ Docs line-ref validation checked 444 `path:line` refs with 0 errors.
- ✅ Source reference scan confirmed `launchFreshSession(...)`, `prepareFreshSessionInitialMessages(...)`, `pendingHookMessages`, `saveMode(...)`, `action_after_hooks`, and `launchRepl(...)` in the expected source files.
- ✅ Package artifact comparison confirmed `package/cli.js`, `package/cli.js.map`, and `package/package.json` match the corresponding files under `package 2`.
- ❓ No project-level build or typecheck was run because the repository root has no `package.json` or `tsconfig.json`; `package/package.json` only exposes a guarded `prepare` script.
- ❓ `git status --short` cannot report a worktree diff because this directory is not a Git repository.
