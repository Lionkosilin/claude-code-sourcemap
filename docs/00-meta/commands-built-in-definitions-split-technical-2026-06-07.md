# Commands Built-In Definitions Split Technical Checklist - 2026-06-07

## Scope
Split the built-in command definition list from `restored-src/src/commands.ts` into a dedicated registry module.

## Task Checklist
- ✅ Read `restored-src/src/commands.ts` and existing registry helpers.
- ✅ Create context documentation for the split.
- ✅ Add `restored-src/src/commands/registry/builtInCommands.ts`.
- ✅ Update `restored-src/src/commands.ts` to import and re-export built-in registry surfaces.
- ✅ Regenerate source function index, feature-line index, and source inventory.
- ✅ Verify command facade export parity against source-map original.
- ✅ Verify unresolved import target parity for command facade plus registry helpers.
- ✅ Verify generated line anchors.
- ✅ Update command-system and handoff docs.

## Compatibility Requirements
- `restored-src/src/commands.ts` must keep exporting `INTERNAL_ONLY_COMMANDS`.
- `restored-src/src/commands.ts` must keep exporting `builtInCommandNames`.
- `getCommands(cwd)` must still pass the same built-in command callback shape to `loadAllCommands`.
- `clearCommandMemoizationCaches()` must still clear dynamic command memoizers and `clearSkillIndexCache`.

## Verification Evidence
- ✅ Command facade export parity against source-map original: original 26, current 26, missing 0, added 0.
- ✅ Built-in command snippets matched source-map original after whitespace/comment normalization: `INTERNAL_ONLY_COMMANDS`, `COMMANDS`, `builtInCommandNames`.
- ✅ Resolved import/require target parity for original `commands.ts` versus current command facade plus registry helpers: original 91, current 91, missing 0, added 0 after excluding new registry modules themselves.
- ✅ Unresolved target parity after target de-duplication: original 31, current 31, missing 0, added 0.
- ✅ Generated indexes currently cover 1935 source files after later compatible splits.
- ✅ Source-function index: 12570 validated rows, 0 line errors.
- ✅ Source-feature-line index: 18128 validated rows, 0 line errors.
- ✅ Source-file inventory: 11815 validated important-anchor rows, 0 line errors.
- ✅ Docs hygiene: 98 Markdown files checked, no placeholder markers or Chinese residuals found, path reference errors 0.

## Risks
- Relative import paths change when command imports move under `restored-src/src/commands/registry/`.
- Feature-gated `require(...)` import type references must use paths relative to the new registry module.
- The lazy `/insights` import must keep deferring `restored-src/src/commands/insights.ts`.

## Notes
No source behavior change is intended in this step.
