# Main Final Resume Dispatch Split Technical Checklist - 2026-06-07

## Task
Extract final resume launch/chooser dispatch assembly from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `launchResumeDataOrChooser(...)` signature.
- ✅ Confirm resume app props passed from `main.tsx`.
- ✅ Confirm activation callback behavior from `main.tsx`.
- ✅ Add a focused startup helper for final resume dispatch.
- ✅ Replace inline `launchResumeDataOrChooser(...)` argument assembly in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/startup/resumeLaunchDispatch.ts` defines `launchResumeDataOrChooser(...)` at line 39.
- `restored-src/src/startup/resumeLaunchDispatch.ts` launches the resumed REPL at line 78.
- `restored-src/src/startup/resumeLaunchDispatch.ts` launches the resume chooser at line 101.
- `restored-src/src/main.tsx:183` imports `launchFinalResumeDispatch` from `./startup/finalResumeDispatch.js`.
- `restored-src/src/main.tsx:2046` calls `launchFinalResumeDispatch(...)`.
- `restored-src/src/main.tsx:2059` passes `maybeActivateProactive`.
- `restored-src/src/main.tsx:2060` passes `maybeActivateBrief`.
- `restored-src/src/startup/finalResumeDispatch.ts:5` exports `launchFinalResumeDispatch(...)`.
- `restored-src/src/startup/finalResumeDispatch.ts:38` calls `launchResumeDataOrChooser(...)`.
- `restored-src/src/main.tsx` has 2140 lines after the split.
- `restored-src/src/startup/finalResumeDispatch.ts` has 57 lines after the split.

## Implementation Notes
- Type the new helper from `Parameters<typeof launchResumeDataOrChooser>[0]`.
- Keep `launchResumeDataOrChooser(...)` as the lower-level behavior owner.
- Use `activationOptions: unknown` plus callback parameters so `main.tsx` keeps ownership of `maybeActivateProactive(...)` and `maybeActivateBrief(...)`.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-function-index.mjs`: indexed 1973 source files and 12652 top-level declarations.
- ✅ `node docs/04-file-index/generate-source-feature-line-index.mjs`: indexed 1973 source files and 21027 feature anchors.
- ✅ `node docs/04-file-index/generate-source-file-inventory.mjs`: inventoried 1973 source files, 515283 total lines, and 12910 retained important anchors.
- ✅ `node docs/04-file-index/generate-main-commander-index.mjs`: regenerated `docs/04-file-index/main-commander-index.md` with one remaining action.
- ✅ Generated index validation passed for 5904 file sections and 42743 anchors across the function, feature-line, and file-inventory index trees.
- ✅ Focused docs path validation passed for 12 docs, 1304 concrete refs, and 112 line refs.
- ✅ All-docs path validation passed for 305 Markdown docs, 6393 concrete refs, and 200 line refs.
- ✅ Source reference scan found `launchFinalResumeDispatch(...)`, `launchResumeDataOrChooser(...)`, `activationOptions`, `initialSearchQuery`, `maybeActivateProactive(...)`, `maybeActivateBrief(...)`, and `searchTerm` in real source files.
- ✅ Placeholder/stale-state scan found no unresolved current-split placeholder markers; remaining `TODO_*` hits are intentional recovered source symbol names documented elsewhere.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.
- ❓ `git status --short` could not run because this directory is not a git repository.
