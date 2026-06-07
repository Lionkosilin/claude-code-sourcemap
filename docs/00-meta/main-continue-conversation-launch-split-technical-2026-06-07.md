# Main Continue Conversation Launch Split Technical Checklist - 2026-06-07

## Task
Extract continue-conversation launch from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `options.continue` branch boundary.
- ✅ Confirm shared resume context inputs.
- ✅ Add `restored-src/src/startup/continueConversationLaunch.ts`.
- ✅ Replace inline continue branch body in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx` if any become unused.
- ✅ Add focused file index for continue conversation launch.
- ✅ Update handoff, audit, and refactor docs.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify generated line anchors, focused index, docs paths, stale markers, source references, and package artifact equality.

## Source Facts
- `restored-src/src/main.tsx:181` imports `launchContinueConversation` from `./startup/continueConversationLaunch.js`.
- `restored-src/src/main.tsx:1678` creates the shared resume context.
- `restored-src/src/main.tsx:1687` keeps the `options.continue` branch gate.
- `restored-src/src/main.tsx:1688` calls `launchContinueConversation(...)`.
- `restored-src/src/main.tsx:1702` stores the returned `mainThreadAgentDefinition`.
- `restored-src/src/startup/continueConversationLaunch.ts:16` exports `launchContinueConversation(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:47` captures `resumeStart`.
- `restored-src/src/startup/continueConversationLaunch.ts:50` dynamically imports `../commands/clear/caches.js`.
- `restored-src/src/startup/continueConversationLaunch.ts:53` calls `loadConversationForResume(undefined, undefined)`.
- `restored-src/src/startup/continueConversationLaunch.ts:58` logs failed `tengu_continue` when no conversation is found.
- `restored-src/src/startup/continueConversationLaunch.ts:61` calls `exitWithError(root, 'No conversation found to continue')`.
- `restored-src/src/startup/continueConversationLaunch.ts:64` calls `processResumedConversation(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:74` through `restored-src/src/startup/continueConversationLaunch.ts:77` update the local main-thread agent definition when `loaded.restoredAgentDef` exists.
- `restored-src/src/startup/continueConversationLaunch.ts:79` and `restored-src/src/startup/continueConversationLaunch.ts:80` call activation helpers.
- `restored-src/src/startup/continueConversationLaunch.ts:81` logs successful `tengu_continue`.
- `restored-src/src/startup/continueConversationLaunch.ts:87` calls `launchRepl(...)`.
- `restored-src/src/startup/continueConversationLaunch.ts:110` catches continue errors, logs failure if needed, calls `logError(error)`, and exits with code 1.
- `restored-src/src/main.tsx` has 2140 lines after the split.
- `restored-src/src/startup/continueConversationLaunch.ts` has 119 lines after the split.

## Implementation Notes
- The helper should return the possibly updated `mainThreadAgentDefinition` so `main.tsx` preserves later branch state if control flow ever changes.
- Type helper props from `launchRepl(...)`, `exitWithError(...)`, and existing local values where possible.
- Keep `activationOptions` as the original Commander options object so `maybeActivateProactive(...)` and `maybeActivateBrief(...)` see the same shape.
- Keep `sessionConfig` spreading at the REPL call site inside the helper to preserve override order.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-function-index.mjs`: indexed 1973 source files and 12652 top-level declarations.
- ✅ `node docs/04-file-index/generate-source-feature-line-index.mjs`: indexed 1973 source files and 21027 feature anchors.
- ✅ `node docs/04-file-index/generate-source-file-inventory.mjs`: inventoried 1973 source files, 515283 total lines, and 12910 retained important anchors.
- ✅ `node docs/04-file-index/generate-main-commander-index.mjs`: wrote 0 command rows, 0 option rows, and 1 action row.
- ✅ Generated line-anchor validation checked 5916 file sections and 42796 anchors across the generated source-function, source-feature-line, and source-file-inventory trees with 0 errors.
- ✅ Docs path validation checked 317 Markdown files and 6729 repository path refs with 0 missing refs.
- ✅ Docs line-reference validation checked 396 `path:line` refs with 0 out-of-range refs.
- ✅ Source reference scan confirmed `main.tsx` now imports/calls `launchContinueConversation(...)`; `loadConversationForResume(...)`, `processResumedConversation(...)`, and dynamic `clearSessionCaches()` now live in `continueConversationLaunch.ts`.
- ✅ Stale-state scan found no old current inventory stats or stale continue-launch implementation references in current meta/index/plan/handoff docs.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
- ❓ Runtime/build verification was not run: `package/package.json` only defines the guarded `prepare` script, no root `package.json` or `tsconfig.json` was found, and `git status --short` reports this workspace is not a git repository.
