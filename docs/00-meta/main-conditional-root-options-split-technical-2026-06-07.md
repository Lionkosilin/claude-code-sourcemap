# Main Conditional Root Options Split Technical Checklist - 2026-06-07

## Task
Move the contiguous conditional root option registration block out of `restored-src/src/main.tsx` while preserving the root Commander program behavior.

## Checklist
- ✅ Confirmed the source block starts after `.version(...)` in `restored-src/src/main.tsx` and ends before `profileCheckpoint('run_main_options_built')`.
- ✅ Confirmed the block depends on `feature`, `Option`, `canUserConfigureAdvisor`, and Commander root program methods.
- ✅ Create a new startup helper for conditional root option registration.
- ✅ Replace the inline block in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify the new helper's relative imports resolve.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify exported names for `restored-src/src/main.tsx` still match the sourcemap source.
- ✅ Verify generated line anchors remain in range.
- ✅ Update refactor and handoff docs with the new split.

## Source Facts
- The extracted helper is `restored-src/src/startup/conditionalRootOptions.ts`.
- `restored-src/src/main.tsx` calls `registerConditionalRootOptions(program)` before `profileCheckpoint('run_main_options_built')`.
- The extracted helper includes unconditional worktree flags.
- Advisor CLI registration is guarded by `canUserConfigureAdvisor()`.
- Several options are guarded by `feature(...)`, including `TRANSCRIPT_CLASSIFIER`, `PROACTIVE`, `KAIROS`, `UDS_INBOX`, `KAIROS_BRIEF`, `KAIROS_CHANNELS`, `BRIDGE_MODE`, and `HARD_FAIL`.
- `"external" === 'ant'` is a literal build-target comparison in the recovered source.

## Implementation Notes
- The helper accepts the existing Commander root program and mutates it by calling `option()` and `addOption()`.
- The helper does not call `profileCheckpoint`; `main.tsx` keeps the existing checkpoint after registration.
- Comments that explain option groups were preserved because they are useful reverse-engineering anchors.

## Verification Evidence
- ✅ Helper extraction complete: `restored-src/src/startup/conditionalRootOptions.ts` has 70 lines.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 rows.
- ✅ Commander index: 52 command registrations, 120 option registrations, 46 action handlers in `restored-src/src/main.tsx`.
- ✅ Conditional root option index: `docs/04-file-index/conditional-root-options-index.md` lists 29 moved root flags.
- ✅ Export parity against `package/cli.js.map`: `restored-src/src/main.tsx` keeps 2 exports and `restored-src/src/commands.ts` keeps 26 exports, with no missing or added names.
- ✅ Generated line-anchor validation completed with 0 errors.
- ✅ Docs path validation checked 2615 references, including 27 glob references, with 0 errors.
- ✅ `package` and `package 2` still have identical `cli.js`, `cli.js.map`, `package/package.json`, and `package 2/package.json` contents.
