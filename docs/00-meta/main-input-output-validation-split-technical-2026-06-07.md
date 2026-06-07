# Main Input Output Validation Split Technical Checklist - 2026-06-07

## Task
Extract root action input/output format validation from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after MCP config promise setup.
- ✅ Confirm source block ends before `effectivePrompt` and `getInputPrompt(...)`.
- ✅ Confirm validation does not mutate `inputFormat` or `outputFormat`.
- ✅ Confirm direct dependencies: `writeToStderr`, `process.exit`, `console.error`, and already computed option values.
- ✅ Create a new startup helper for input/output option validation.
- ✅ Replace inline validation block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `writeToStderr` is exported by `restored-src/src/utils/process.ts`.
- `getInputPrompt(...)` remains in `restored-src/src/main.tsx` and consumes `inputFormat` after this validation.
- `outputFormat` remains used later by headless execution, telemetry, and output rendering.

## Implementation Notes
- The helper should accept explicit values rather than the full Commander options object where practical.
- The helper should accept `replayUserMessages` and `sessionPersistence` as plain values.
- The helper should return `void`.
- Keep comments explaining the validation groups near their checks.

## Verification Evidence
- ✅ Added `restored-src/src/startup/inputOutputValidation.ts`.
- ✅ `restored-src/src/main.tsx` imports `validateInputOutputOptions` and calls it at line 989 after `prepareMcpConfigPromises(...)` and before `getInputPrompt(...)`.
- ✅ `restored-src/src/main.tsx` no longer imports `writeToStderr` directly; the new helper imports it from `restored-src/src/utils/process.ts`.
- ✅ Added focused index `docs/04-file-index/input-output-validation-index.md`.
- ✅ Regenerated source-function index: 1935 source files, 12570 rows.
- ✅ Regenerated source-feature-line index: 1935 source files, 18128 feature anchors.
- ✅ Regenerated source-file inventory: 1935 source files, 11815 important-anchor rows, 513599 total source lines.
- ✅ Regenerated Commander index: 0 command registrations, 0 option registrations, 1 action handler.
- ✅ Generated line-anchor validation checked 42513 rows with 0 errors.
- ✅ Focused moved-index validation checked 30 focused indexes, including `docs/04-file-index/input-output-validation-index.md`, with 0 errors.
- ✅ Docs path validation currently checks 206 Markdown files and 4417 repository path-like references, including glob patterns, with 0 errors after later compatible splits.
- ✅ Stale-stat scan found no legacy count references.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the corresponding `package 2` files.
- ✅ Facade export validation checked `main()`, `startDeferredPrefetches`, `getCommands(...)`, `getTools`, and `getAllBaseTools` with 0 errors.
- ❓ Runtime/build verification remains limited because this workspace has no identified TypeScript config or package script for the restored source tree.
