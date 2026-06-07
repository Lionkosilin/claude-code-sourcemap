# Main Teammate Prompt Split Technical Checklist - 2026-06-07

## Task
Extract teammate prompt addendum composition from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirmed source block starts after `preparePromptOptions(options, fallbackModel)`.
- ✅ Confirmed source block ends before `initialPermissionModeFromCLI(...)`.
- ✅ Confirmed direct dependencies: `isAgentSwarmsEnabled`, `storedTeammateOpts`, and lazy `getTeammatePromptAddendum`.
- ✅ Create a new startup helper for teammate prompt addendum composition.
- ✅ Replace inline teammate prompt addendum block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, docs paths, focused indexes, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `isAgentSwarmsEnabled` is exported by `restored-src/src/utils/agentSwarmsEnabled.ts`.
- `TEAMMATE_SYSTEM_PROMPT_ADDENDUM` is exported by `restored-src/src/utils/swarm/teammatePromptAddendum.ts`.
- `getTeammatePromptAddendum` is a lazy `require` helper in `restored-src/src/main.tsx`.

## Implementation Notes
- The helper should accept an addendum provider callback instead of importing `teammatePromptAddendum` directly.
- The helper should return the updated `appendSystemPrompt` value.
- Keep later custom teammate agent prompt logic in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ Added `restored-src/src/startup/teammatePrompt.ts`.
- ✅ `restored-src/src/main.tsx` calls `appendTeammatePromptAddendum(...)`.
- ✅ `restored-src/src/main.tsx` still owns the lazy `getTeammatePromptAddendum()` require boundary.
- ✅ Later custom teammate agent prompt handling remains in `restored-src/src/main.tsx`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Added focused index `docs/04-file-index/teammate-prompt-index.md`.
- ✅ Export parity against `package/cli.js.map`: `../src/main.tsx` remains 2/2 exports and `../src/commands.ts` remains 26/26 exports.
- ✅ Generated line-anchor validation checked 42409 rows with 0 errors.
- ✅ Focused moved-index validation checked 20 focused indexes, including `docs/04-file-index/teammate-prompt-index.md`, with 0 errors.
- ✅ Docs path validation checked 3620 Markdown path references with 0 errors.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
