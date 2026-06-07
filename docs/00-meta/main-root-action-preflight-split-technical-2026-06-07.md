# Main Root Action Preflight Split Technical Checklist - 2026-06-07

## Task
Extract the first prompt/bare preflight block from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirmed source block starts after `profileCheckpoint('action_handler_start')`.
- ✅ Confirmed source block ends before the assistant mode comment.
- ✅ Confirmed direct dependencies: `chalk` and `logEvent`.
- ✅ Create a new startup helper for root action preflight.
- ✅ Replace inline preflight block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, docs paths, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `restored-src/src/main.tsx` has a default root action handler at `program.action(async (prompt, options) => {`.
- The preflight block mutates `process.env.CLAUDE_CODE_SIMPLE`.
- The preflight block can rewrite `prompt` from `code` to `undefined`.

## Implementation Notes
- The helper should accept `prompt` and `options`, then return the prompt value to keep later action logic equivalent.
- Keep the helper small and synchronous.
- Do not type the entire Commander options object; use a narrow `bare?: boolean` shape.

## Verification Evidence
- Created `restored-src/src/startup/rootActionPreflight.ts` with `prepareRootActionPrompt(prompt, options)`.
- `restored-src/src/main.tsx` now calls `prompt = prepareRootActionPrompt(prompt, options);` immediately after `profileCheckpoint('action_handler_start')`.
- Split integrity check confirmed `restored-src/src/main.tsx` no longer contains `CLAUDE_CODE_SIMPLE`, `tengu_code_prompt_ignored`, or `tengu_single_word_prompt`; those remain in `restored-src/src/startup/rootActionPreflight.ts`.
- Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- Source-function index: 12570 rows.
- Source-feature-line index: 18128 rows.
- Source-file inventory: 11815 rows.
- Commander index: 0 command registrations, 0 option registrations, and 1 action handler in `restored-src/src/main.tsx`.
- Root action preflight index: `docs/04-file-index/root-action-preflight-index.md` lists moved behavior and line anchors.
- Export parity against `package/cli.js.map`: `restored-src/src/main.tsx` keeps 2 exports and `restored-src/src/commands.ts` keeps 26 exports, with no missing or added names.
- Generated line-anchor validation checked 42389 generated rows with zero out-of-range rows.
- Focused moved-index validation checked `docs/04-file-index/root-action-preflight-index.md` plus Commander-related moved indexes with zero out-of-range rows.
- Documentation path validation checked 3401 source/doc references with zero missing references.
- recovered-symbol scan found only intentional source symbol names from recovered code: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
