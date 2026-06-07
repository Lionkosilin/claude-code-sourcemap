# Main Settings Flags Split Technical Checklist - 2026-06-07

## Scope
Extract settings flag parsing and eager settings loading from `restored-src/src/main.tsx` into `restored-src/src/startup/settingsFlags.ts`.

## Task Checklist
- ✅ Inspect `restored-src/src/main.tsx` settings flag helper definitions and call site.
- ✅ Confirm which imports are exclusive to settings flag helpers.
- ✅ Create context documentation for the split.
- ✅ Add `restored-src/src/startup/settingsFlags.ts`.
- ✅ Update `restored-src/src/main.tsx` to import `eagerLoadSettings`.
- ✅ Remove moved helper definitions and exclusive imports from `main.tsx`.
- ✅ Regenerate source function index, feature-line index, and source inventory.
- ✅ Verify `main.tsx` export parity against source-map original.
- ✅ Verify new module relative imports resolve.
- ✅ Verify generated line anchors.
- ✅ Update main-system and handoff docs.

## Compatibility Requirements
- `restored-src/src/main.tsx` must keep exporting `main()`.
- `restored-src/src/main.tsx` must keep re-exporting `startDeferredPrefetches()`.
- `eagerLoadSettings()` must still run before `run()`.
- `--settings` JSON and path handling must preserve existing error handling and cache reset behavior.
- `--setting-sources` parsing must preserve existing error handling and cache reset behavior.

## Verification Evidence
- ✅ `main.tsx` export parity against source-map original: original 2, current 2, missing 0, added 0.
- ✅ `restored-src/src/startup/settingsFlags.ts` relative import targets resolve: unresolved 0.
- ✅ Key settings error strings and checkpoints remain present after the move.
- ✅ Current source files: 1935.
- ✅ Current total source lines: 513599.
- ✅ Source-function index: 12570 validated rows, 0 line errors.
- ✅ Source-feature-line index: 18128 validated rows, 0 line errors.
- ✅ Source-file inventory: 11815 validated important-anchor rows, 0 line errors.
- ✅ Docs hygiene: 98 Markdown files checked, no placeholder markers or Chinese residuals found.

## Risks
- `--settings` accepts both JSON strings and file paths; moving code must preserve both branches.
- `safeResolvePath(getFsImplementation(), settingsFile)` and `isENOENT` behavior must remain unchanged.
- The content-hash temp path behavior must remain unchanged for API prompt cache stability.

## Notes
No runtime behavior change is intended in this step.
