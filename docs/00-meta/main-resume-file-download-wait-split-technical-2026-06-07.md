# Main Resume File Download Wait Split Technical Checklist - 2026-06-07

## Task
Extract resume-branch file download waiting from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `FileDownloadPromise` type path.
- ✅ Confirm `startFileResourceDownloads(...)` source and result shape.
- ✅ Confirm `exitWithError(...)` signature.
- ✅ Confirm `count(...)` signature.
- ✅ Confirm `errorMessage(...)` signature.
- ✅ Add a focused startup helper for resume file download waiting.
- ✅ Replace inline file download wait in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/startup/fileResourceDownloads.ts` defines `FileDownloadPromise` at line 7.
- `restored-src/src/startup/fileResourceDownloads.ts` defines `startFileResourceDownloads(...)` at line 9.
- `restored-src/src/interactiveHelpers.tsx` defines `exitWithError(...)` at line 52.
- `restored-src/src/utils/array.ts` defines `count(...)` at line 5.
- `restored-src/src/utils/errors.ts` defines `errorMessage(...)` at line 119.
- `restored-src/src/main.tsx:182` imports `waitForResumeFileDownloads` from `./startup/resumeFileDownloads.js`.
- `restored-src/src/main.tsx:2040` calls `waitForResumeFileDownloads(...)`.
- `restored-src/src/main.tsx:2046` starts the current final resume launch/chooser dispatch.
- `restored-src/src/startup/resumeFileDownloads.ts:9` exports `waitForResumeFileDownloads(...)`.
- `restored-src/src/startup/resumeFileDownloads.ts:22` awaits `fileDownloadPromise`.
- `restored-src/src/startup/resumeFileDownloads.ts:32` exits through `exitWithError(...)` when the promise rejects.
- `restored-src/src/main.tsx` has 2140 lines after the split.
- `restored-src/src/startup/resumeFileDownloads.ts` has 37 lines after the split.

## Implementation Notes
- Type the helper's `root` and `exitWithError` from `typeof exitWithError`.
- Keep the warning text exactly equivalent: `Warning: ${failedCount}/${results.length} file(s) failed to download.\n`.
- Keep `fileDownloadPromise` startup and storage in `main.tsx`; this split only moves the await/warn/error block.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-function-index.mjs`: indexed 1973 source files and 12652 top-level declarations.
- ✅ `node docs/04-file-index/generate-source-feature-line-index.mjs`: indexed 1973 source files and 21027 feature anchors.
- ✅ `node docs/04-file-index/generate-source-file-inventory.mjs`: inventoried 1973 source files, 515283 total lines, and 12910 retained important anchors.
- ✅ `node docs/04-file-index/generate-main-commander-index.mjs`: indexed 0 commands, 0 options, and 1 action in current `main.tsx`.
- ✅ Generated index validation passed: 5901 file sections and 42731 anchors checked across source-function, source-feature-line, and source-file-inventory trees.
- ✅ Focused docs path validation passed: 73 docs, 848 concrete refs, 78 line refs checked, and 14 wildcard refs skipped by design.
- ✅ All docs path validation passed: 302 Markdown docs, 6071 concrete refs, 152 line refs checked, and 29 wildcard refs skipped by design.
- ✅ Source reference scan confirmed `waitForResumeFileDownloads(...)`, `FileDownloadPromise`, `startFileResourceDownloads(...)`, warning text, `Error downloading files`, `count(...)`, and `errorMessage(...)`.
- ✅ Package artifact equality check passed for `package/cli.js`, `package/cli.js.map`, and `package/package.json` against `package 2`.
- ✅ Placeholder/stale-stat scans had no remaining hits after this evidence update.
- ❓ Build/typecheck was not run because `find . -maxdepth 3 \( -name package.json -o -name tsconfig.json \)` found only `./package/package.json` and `./package 2/package.json`, with no root or restored source TypeScript config.
- ❓ Git status is unavailable in this workspace: `git status --short` exits 128 because the directory is not a git repository.
