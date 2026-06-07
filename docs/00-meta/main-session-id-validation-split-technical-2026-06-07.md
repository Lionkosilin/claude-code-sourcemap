# Main Session ID Validation Split Technical Checklist - 2026-06-07

## Task
Extract the `--session-id` validation block from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirmed source block starts at `if (sessionId)`.
- ✅ Confirmed source block ends before file resource download setup.
- ✅ Confirmed direct dependencies: `chalk`, `validateUuid`, and `sessionIdExists`.
- ✅ Create a new startup helper for session ID validation.
- ✅ Replace inline validation block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, docs paths, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `sessionIdExists` is exported by `restored-src/src/utils/sessionStorage.ts`.
- `validateUuid` is exported by `restored-src/src/utils/uuid.ts`.
- `validateUuid` remains used elsewhere in `restored-src/src/main.tsx` after this extraction.

## Implementation Notes
- The helper should be synchronous and return `void`.
- Use a narrow options type containing only `continue`, `resume`, and `forkSession`.
- Keep the SDK URL bypass explicit in the helper.

## Verification Evidence
- ✅ Added `restored-src/src/startup/sessionIdValidation.ts`.
- ✅ `restored-src/src/main.tsx` calls `validateSessionIdOption(sessionId, options, sdkUrl);`.
- ✅ `restored-src/src/main.tsx` no longer imports or calls `sessionIdExists`.
- ✅ `restored-src/src/startup/sessionIdValidation.ts` retains the continue/resume/fork conflict error.
- ✅ `restored-src/src/startup/sessionIdValidation.ts` retains the SDK URL bypass before UUID validation.
- ✅ `restored-src/src/startup/sessionIdValidation.ts` retains UUID validation, invalid-ID error, and local reuse error.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Added focused index `docs/04-file-index/session-id-validation-index.md`.
- ✅ Export parity against `package/cli.js.map`: `../src/main.tsx` and `../src/commands.ts` have no missing or added export names.
- ✅ Generated line-anchor validation checked 42392 rows with 0 errors.
- ✅ Focused moved-index validation checked 17 focused indexes, including `docs/04-file-index/session-id-validation-index.md`, with 0 errors.
- ✅ Docs path validation checked 3469 Markdown path references with 0 errors.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
