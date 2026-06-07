# Main Prompt Options Split Technical Checklist - 2026-06-07

## Task
Extract fallback-model validation and system prompt option preparation from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirmed source block starts after `const isNonInteractiveSession = getIsNonInteractiveSession();`.
- ✅ Confirmed source block ends before teammate-specific prompt addendum logic.
- ✅ Confirmed direct dependencies: `chalk`, `readFileSync`, `resolve`, `errorMessage`, and `getErrnoCode`.
- ✅ Create a new startup helper for prompt option preparation.
- ✅ Replace inline prompt option block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, docs paths, focused indexes, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `errorMessage` and `getErrnoCode` are exported by `restored-src/src/utils/errors.ts`.
- `readFileSync` is imported from `fs` only for prompt option file loading in the current `restored-src/src/main.tsx`.
- `resolve` remains used elsewhere in `restored-src/src/main.tsx` after this extraction.

## Implementation Notes
- The helper should return `{ systemPrompt, appendSystemPrompt }`.
- Keep fallback-model validation in the helper because it is adjacent option validation and has no later dependencies.
- Keep teammate-specific prompt addendum logic in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ Added `restored-src/src/startup/promptOptions.ts`.
- ✅ `restored-src/src/main.tsx` calls `preparePromptOptions(options, fallbackModel);`.
- ✅ `readFileSync` is no longer imported by `restored-src/src/main.tsx`.
- ✅ `resolve`, `errorMessage`, and `getErrnoCode` remain in `restored-src/src/main.tsx` because later MCP/resume/auth paths still use them.
- ✅ Later prompt addendum mutation remains in `restored-src/src/main.tsx`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Added focused index `docs/04-file-index/prompt-options-index.md`.
- ✅ Export parity against `package/cli.js.map`: `../src/main.tsx` remains 2/2 exports and `../src/commands.ts` remains 26/26 exports.
- ✅ Generated line-anchor validation checked 42403 rows with 0 errors.
- ✅ Focused moved-index validation checked 19 focused indexes, including `docs/04-file-index/prompt-options-index.md`, with 0 errors.
- ✅ Docs path validation checked 3570 Markdown path references with 0 errors.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
