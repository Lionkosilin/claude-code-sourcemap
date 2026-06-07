# Main Resume Launch Dispatch Split Technical Checklist - 2026-06-07

## Task
Extract the final resume launch-or-chooser dispatch from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `launchRepl(...)` signature.
- ✅ Confirm `launchResumeChooser(...)` signature.
- ✅ Confirm `ProcessedResume` shape.
- ✅ Add a focused startup helper for resume launch data preparation and dispatch.
- ✅ Replace the inline resume dispatch block in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/main.tsx` currently builds `resumeData` after file downloads and either launches `launchRepl(...)` or `launchResumeChooser(...)`.
- `restored-src/src/replLauncher.tsx` exports `launchRepl(...)` at line 12.
- `restored-src/src/dialogLaunchers.tsx` exports `launchResumeChooser(...)` at line 117.
- `restored-src/src/utils/sessionRestore.ts` exports `ProcessedResume` at line 276.

## Implementation Notes
- Keep resume loading, file download awaiting, and teleport-specific processing in `restored-src/src/main.tsx`.
- Derive helper call prop types from `Parameters<typeof launchRepl>` and `Parameters<typeof launchResumeChooser>` where practical.
- Keep proactive and brief activation as callbacks owned by `restored-src/src/main.tsx`.
- Build raw teleport message launch data inside the helper instead of importing missing restored message type definitions.

## Verification Evidence
- ✅ `restored-src/src/startup/resumeLaunchDispatch.ts` exports `prepareResumeLaunchData(...)` at line 15.
- ✅ `restored-src/src/startup/resumeLaunchDispatch.ts` exports `launchResumeDataOrChooser(...)` at line 39.
- ✅ `restored-src/src/startup/resumeLaunchDispatch.ts` calls `launchRepl(...)` at line 78.
- ✅ `restored-src/src/startup/resumeLaunchDispatch.ts` calls `launchResumeChooser(...)` at line 101.
- ✅ Later split superseded the original direct `main.tsx` call; `restored-src/src/startup/finalResumeDispatch.ts:1` now imports `launchResumeDataOrChooser(...)` and `restored-src/src/startup/finalResumeDispatch.ts:38` calls it.
- ✅ Generated source indexes were regenerated for 1973 `.ts` and `.tsx` files.
- ✅ Source inventory total lines: 515283.
- ✅ Source function index top-level declarations: 12652.
- ✅ Source feature line index anchors: 21027.
- ✅ Source inventory important anchors: 12910.
- ✅ Generated index validation passed for 5919 file sections and 53299 anchors across 3 generated index trees.
- ✅ Focused index validation passed for 79 index files, 1047 source path refs, and 209 line refs.
- ✅ Docs path validation passed for 327 Markdown files and 8955 repository path refs.
- ✅ Focused placeholder-marker scan found no unresolved placeholder markers in the current split, focused index, handoff, audit, or main split plan docs.
- ✅ Source reference scan found `launchResumeDataOrChooser(...)`, `prepareResumeLaunchData(...)`, `launchResumeChooser(...)`, `launchRepl(...)`, `ProcessedResume`, `getWorktreePaths(...)`, and `getOriginalCwd()` in real files.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.
- ❓ `git status --short` could not run because this directory is not a git repository.
