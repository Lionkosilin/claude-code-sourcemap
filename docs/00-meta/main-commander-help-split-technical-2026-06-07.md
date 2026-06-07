# Main Commander Help Split Technical Checklist - 2026-06-07

## Scope
Extract `createSortedHelpConfig()` from `restored-src/src/main.tsx` into `restored-src/src/startup/commanderHelp.ts`.

## Task Checklist
- ✅ Inspect `createSortedHelpConfig()` implementation and call sites.
- ✅ Inspect available Commander package files for local type definitions.
- ✅ Create context documentation for the split.
- ✅ Add `restored-src/src/startup/commanderHelp.ts`.
- ✅ Update `restored-src/src/main.tsx` to import `createSortedHelpConfig`.
- ✅ Remove the local helper from `run()`.
- ✅ Regenerate source indexes and Commander index.
- ✅ Verify `main.tsx` export parity.
- ✅ Verify generated line anchors and docs hygiene.
- ✅ Update handoff and refactor docs.

## Compatibility Requirements
- `configureHelp(createSortedHelpConfig())` call sites must stay in the same order and locations.
- The helper must keep sorting by long option name first, then short option name.
- `main.tsx` must keep exporting `main()` and `startDeferredPrefetches()`.

## Verification Evidence
- ✅ `main.tsx` export parity against source-map original: original 2, current 2, missing 0, added 0.
- ✅ `commands.ts` export parity against source-map original: original 26, current 26, missing 0, added 0.
- ✅ Current source files: 1935.
- ✅ Current total source lines: 513599.
- ✅ Source-function index: 12570 validated rows, 0 line errors.
- ✅ Source-feature-line index: 18128 validated rows, 0 line errors.
- ✅ Source-file inventory: 11815 validated important-anchor rows, 0 line errors.
- ✅ Commander index: 52 command registrations, 149 option registrations, 46 action handlers, 247 validated rows, 0 line errors.
- ✅ Docs hygiene: 98 Markdown files checked, no placeholder markers or Chinese residuals found.

## Risks
- Commander help configuration is user-visible in `--help` output.
- The local `@commander-js/extra-typings` package did not expose a readable `.d.ts`; the extracted helper uses a structural type for the `long` and `short` fields the original code reads.

## Notes
No option or action registration behavior change is intended.
