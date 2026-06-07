# Main Prompt Tool Loading Split Technical Checklist - 2026-06-07

## Task
Extract root action prompt reading and initial tool loading from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after input/output validation.
- ✅ Confirm source block ends before structured output JSON schema parsing.
- ✅ Confirm local dependencies: `getInputPrompt(...)`, `maybeActivateProactive(...)`, `profileCheckpoint(...)`, `getTools(...)`, `feature(...)`, `isEnvTruthy(...)`, `toolPermissionContext`, `inputFormat`, `prompt`, and `options`.
- ✅ Keep `getInputPrompt(...)` and `maybeActivateProactive(...)` in `restored-src/src/main.tsx` for this split.
- ✅ Create a new startup helper for prompt reading and initial tool loading.
- ✅ Replace inline block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, package artifact equality, and facade exports.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `getInputPrompt(...)` is defined in `restored-src/src/main.tsx`.
- `maybeActivateProactive(...)` is defined in `restored-src/src/main.tsx`.
- `getTools(...)` is exported from `restored-src/src/tools.ts`.
- `applyCoordinatorToolFilter(...)` is exported from `restored-src/src/utils/toolPool.ts`.
- `Tools` and `ToolPermissionContext` are exported from `restored-src/src/Tool.ts`.

## Implementation Notes
- The helper should accept `getInputPrompt` and `maybeActivateProactive` as explicit callback parameters.
- The helper should return both `inputPrompt` and `tools`.
- Keep the coordinator filter as a dynamic import from the helper.
- Keep structured output insertion in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ Added `restored-src/src/startup/promptToolLoading.ts`.
- ✅ `restored-src/src/main.tsx` calls `preparePromptAndTools(...)` at line 998 after input/output validation and before structured output handling.
- ✅ `restored-src/src/main.tsx` no longer imports or directly calls `getTools(...)`; the new helper imports it from `restored-src/src/tools.ts`.
- ✅ The helper keeps `getInputPrompt(...)` and `maybeActivateProactive(...)` as explicit callbacks, so their implementations remain in `restored-src/src/main.tsx`.
- ✅ The helper keeps `applyCoordinatorToolFilter(...)` as a dynamic import from `restored-src/src/utils/toolPool.ts`.
- ✅ Added focused index `docs/04-file-index/prompt-tool-loading-index.md`.
- ✅ Regenerated source-function index: 1935 source files, 12570 rows.
- ✅ Regenerated source-feature-line index: 1935 source files, 18128 feature anchors.
- ✅ Regenerated source-file inventory: 1935 source files, 11815 important-anchor rows, 513599 total source lines.
- ✅ Regenerated Commander index: 0 command registrations, 0 option registrations, 1 action handler.
- ✅ Generated line-anchor validation checked 42513 rows with 0 errors.
- ✅ Focused moved-index validation checked 31 focused indexes, including `docs/04-file-index/prompt-tool-loading-index.md`, with 0 errors.
- ✅ Docs path validation currently checks 206 Markdown files and 4417 repository path-like references, including glob patterns, with 0 errors after later compatible splits.
- ✅ Stale-stat scan found no legacy count references after updating older evidence.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the corresponding `package 2` files.
- ✅ Facade export validation checked `main()`, `startDeferredPrefetches`, `getCommands(...)`, `getTools`, and `getAllBaseTools` with 0 errors.
- ❓ Runtime/build verification remains limited because this workspace has no identified TypeScript config or package script for the restored source tree.
