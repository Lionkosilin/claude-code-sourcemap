# Main Structured Output Split Technical Checklist - 2026-06-07

## Task
Extract root action structured output handling from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after prompt/tool loading.
- ✅ Confirm source block ends before setup checkpoint.
- ✅ Confirm dependencies: `ToolInputJSONSchema`, `Tools`, `createSyntheticOutputTool(...)`, `isSyntheticOutputToolEnabled(...)`, `jsonParse(...)`, `logEvent(...)`, and analytics metadata type.
- ✅ Confirm `jsonSchema` remains needed later by `runHeadless(...)`.
- ✅ Create a new startup helper for structured output handling.
- ✅ Replace inline block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove no-longer-needed imports from `restored-src/src/main.tsx`.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, package artifact equality, and facade exports.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `ToolInputJSONSchema` and `Tools` are exported by `restored-src/src/Tool.ts`.
- `createSyntheticOutputTool(...)` and `isSyntheticOutputToolEnabled(...)` are exported by `restored-src/src/tools/SyntheticOutputTool/SyntheticOutputTool.ts`.
- `jsonParse(...)` is exported by `restored-src/src/utils/slowOperations.ts`.
- `logEvent(...)` and `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` are exported by `restored-src/src/services/analytics/index.ts`.

## Implementation Notes
- The helper should accept the current `tools` array and return the possibly extended `tools` array plus optional `jsonSchema`.
- Keep the generic telemetry failure value exactly as the original block used it.
- Keep structured output insertion separate from prompt/tool loading because it intentionally happens after `getTools(...)` filtering.

## Verification Evidence
- ✅ Added `restored-src/src/startup/structuredOutput.ts`.
- ✅ `restored-src/src/main.tsx` calls `prepareStructuredOutput(...)` at line 1007 after prompt/tool loading and before setup.
- ✅ `restored-src/src/main.tsx` no longer imports `ToolInputJSONSchema`, `createSyntheticOutputTool(...)`, `isSyntheticOutputToolEnabled(...)`, or `jsonParse(...)` directly.
- ✅ `restored-src/src/main.tsx` assigns `tools = structuredOutput.tools`, preserving SyntheticOutputTool insertion.
- ✅ `restored-src/src/main.tsx` keeps the returned `jsonSchema` for the later `runHeadless(...)` options object.
- ✅ Added focused index `docs/04-file-index/structured-output-index.md`.
- ✅ Regenerated source-function index: 1935 source files, 12570 rows.
- ✅ Regenerated source-feature-line index: 1935 source files, 18128 feature anchors.
- ✅ Regenerated source-file inventory: 1935 source files, 11815 important-anchor rows, 513599 total source lines.
- ✅ Regenerated Commander index: 0 command registrations, 0 option registrations, 1 action handler.
- ✅ Generated line-anchor validation checked 42513 rows with 0 errors.
- ✅ Focused moved-index validation checked 32 focused indexes, including `docs/04-file-index/structured-output-index.md`, with 0 errors.
- ✅ Docs path validation currently checks 206 Markdown files and 4417 repository path-like references, including glob patterns, with 0 errors after later compatible splits.
- ✅ Stale-stat phrase scan found no legacy count references after updating older evidence.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the corresponding `package 2` files.
- ✅ Facade export validation checked `main()`, `startDeferredPrefetches`, `getCommands(...)`, `getTools`, and `getAllBaseTools` with 0 errors.
- ❓ Runtime/build verification remains limited because this workspace has no identified TypeScript config or package script for the restored source tree.
