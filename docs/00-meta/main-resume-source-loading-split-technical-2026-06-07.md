# Main Resume Source Loading Split Technical Checklist - 2026-06-07

## Task
Extract ordinary resume source loading from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `loadConversationForResume(...)` signature.
- ✅ Confirm `loadTranscriptFromFile(...)` signature.
- ✅ Confirm `ProcessedResume` type path.
- ✅ Confirm `processResumedConversation(...)` signature.
- ✅ Confirm `exitWithError(...)` signature.
- ✅ Add a focused startup helper for resume source loading.
- ✅ Replace inline ccshare/file/session-id loading in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/utils/conversationRecovery.ts` defines `loadConversationForResume(...)` at line 456.
- `restored-src/src/utils/sessionStorage.ts` defines `loadTranscriptFromFile(...)` at line 2294.
- `restored-src/src/utils/sessionRestore.ts` defines `ProcessedResume` at line 276.
- `restored-src/src/utils/sessionRestore.ts` defines `processResumedConversation(...)` at line 409.
- `restored-src/src/interactiveHelpers.tsx` defines `exitWithError(...)` at line 52.
- `restored-src/src/main.tsx:182` imports `loadOrdinaryResumeSources` from `./startup/resumeSourceLoading.js`.
- `restored-src/src/main.tsx:2026` calls `loadOrdinaryResumeSources(...)`.
- `restored-src/src/startup/resumeSourceLoading.ts:21` exports `loadOrdinaryResumeSources(...)`.
- `restored-src/src/startup/resumeSourceLoading.ts:46` preserves the ant-only ccshare/file resume guard.
- `restored-src/src/startup/resumeSourceLoading.ts:161` starts direct session-id resume loading.
- `restored-src/src/main.tsx` has 2140 lines after the split.
- `restored-src/src/startup/resumeSourceLoading.ts` has 217 lines after the split.

## Implementation Notes
- Use a named return object with `processedResume` and `mainThreadAgentDefinition`.
- Keep `loadCcshare(...)` dynamically imported inside the helper.
- Keep `resolve(...)`, `isENOENT(...)`, `errorMessage(...)`, `logError(...)`, and resume telemetry behavior in the same relative order.
- Type the resume processing context as `Parameters<typeof processResumedConversation>[2]`.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-function-index.mjs`: indexed 1973 source files and 12652 top-level declarations.
- ✅ `node docs/04-file-index/generate-source-feature-line-index.mjs`: indexed 1973 source files and 21027 feature anchors.
- ✅ `node docs/04-file-index/generate-source-file-inventory.mjs`: inventoried 1973 source files, 515283 total lines, and 12910 retained important anchors.
- ✅ `node docs/04-file-index/generate-main-commander-index.mjs`: indexed 0 commands, 0 options, and 1 action in current `main.tsx`.
- ✅ Generated index validation passed: 5898 file sections and 42725 anchors checked across source-function, source-feature-line, and source-file-inventory trees.
- ✅ Focused docs path validation passed: 72 docs, 823 concrete refs, 67 line refs checked, and 14 wildcard refs skipped by design.
- ✅ All docs path validation passed: 299 Markdown docs, 5990 concrete refs, 119 line refs checked, and 29 wildcard refs skipped by design.
- ✅ Source reference scan confirmed `loadOrdinaryResumeSources(...)`, `loadTranscriptFromFile(...)`, `isENOENT(...)`, `loadCcshare(...)`, `parseCcshareId(...)`, `matchedLog ?? sessionId`, `processResumedConversation(...)`, and `loadConversationForResume(...)`.
- ✅ Import cleanup scan confirmed `restored-src/src/main.tsx` no longer references `loadTranscriptFromFile`, `isENOENT(...)`, or `resolve(...)`.
- ✅ Package artifact equality check passed for `package/cli.js`, `package/cli.js.map`, and `package/package.json` against `package 2`.
- ✅ Placeholder/stale-stat scans had no remaining hits after this evidence update.
- ❓ Build/typecheck was not run because `find . -maxdepth 3 \( -name package.json -o -name tsconfig.json \)` found only `./package/package.json` and `./package 2/package.json`, with no root or restored source TypeScript config.
- ❓ Git status is unavailable in this workspace: `git status --short` exits 128 because the directory is not a git repository.
