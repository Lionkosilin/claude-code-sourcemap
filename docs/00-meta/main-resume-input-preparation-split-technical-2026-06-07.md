# Main Resume Input Preparation Split Technical Checklist - 2026-06-07

## Task
Extract resume input normalization from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `validateUuid(...)` signature.
- ✅ Confirm `searchSessionsByCustomTitle(...)` signature.
- ✅ Confirm `getSessionIdFromLog(...)` signature.
- ✅ Confirm `LogOption` type path.
- ✅ Add a focused startup helper for resume input preparation.
- ✅ Replace inline resume input preparation in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/utils/uuid.ts` defines `validateUuid(...)` at line 12.
- `restored-src/src/utils/sessionStorage.ts` defines `getSessionIdFromLog(...)` at line 2927.
- `restored-src/src/utils/sessionStorage.ts` defines `searchSessionsByCustomTitle(...)` at line 3065.
- `restored-src/src/types/logs.ts` defines `LogOption` at line 19.
- `restored-src/src/main.tsx:181` imports `prepareResumeInputs` from `./startup/resumeInputPreparation.js`.
- `restored-src/src/main.tsx:1988` calls `prepareResumeInputs(...)` inside the resume branch.
- `restored-src/src/startup/resumeInputPreparation.ts:8` exports `prepareResumeInputs(...)`.
- `restored-src/src/startup/resumeInputPreparation.ts:21` dynamically imports `../commands/clear/caches.js` and calls `clearSessionCaches()`.
- `restored-src/src/main.tsx` has 2140 lines after the split.
- `restored-src/src/startup/resumeInputPreparation.ts` has 66 lines after the split.

## Implementation Notes
- Keep `clearSessionCaches()` as a dynamic import inside the helper.
- Return a named object so later ordinary resume loading can consume the same fields without positional ambiguity.
- Keep `filterByPr` compatible with the existing `launchResumeDataOrChooser(...)` call.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-function-index.mjs`: indexed 1973 source files and 12652 top-level declarations.
- ✅ `node docs/04-file-index/generate-source-feature-line-index.mjs`: indexed 1973 source files and 21027 feature anchors.
- ✅ `node docs/04-file-index/generate-source-file-inventory.mjs`: inventoried 1973 source files, 515283 total lines, and 12910 retained important anchors.
- ✅ `node docs/04-file-index/generate-main-commander-index.mjs`: indexed 0 commands, 0 options, and 1 action in current `main.tsx`.
- ✅ Generated index validation passed: 5895 file sections and 42712 anchors checked across source-function, source-feature-line, and source-file-inventory trees.
- ✅ Focused docs path validation passed: 71 docs, 787 concrete refs, 46 line refs checked, and 14 wildcard refs skipped by design.
- ✅ Source reference scan confirmed `prepareResumeInputs(...)`, `validateUuid(...)`, `searchSessionsByCustomTitle(...)`, `getSessionIdFromLog(...)`, and `clearSessionCaches()` references.
- ✅ Package artifact equality check passed for `package/cli.js`, `package/cli.js.map`, and `package/package.json` against `package 2`.
- ✅ Placeholder/stale-stat scans had no remaining hits after this evidence update.
- ❓ Build/typecheck was not run because `find . -maxdepth 3 \( -name package.json -o -name tsconfig.json \)` found only `./package/package.json` and `./package 2/package.json`, with no root or restored source TypeScript config.
- ❓ Git status is unavailable in this workspace: `git status --short` exits 128 because the directory is not a git repository.
