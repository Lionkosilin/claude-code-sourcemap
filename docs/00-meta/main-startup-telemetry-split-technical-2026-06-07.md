# Main Startup Telemetry Split Technical Checklist - 2026-06-07

## Scope
Extract startup telemetry helpers from `restored-src/src/main.tsx` into `restored-src/src/startup/telemetry.ts`.

## Task Checklist
- ✅ Inspect `restored-src/src/main.tsx` telemetry helper definitions and call sites.
- ✅ Create context documentation for the split.
- ✅ Add `restored-src/src/startup/telemetry.ts`.
- ✅ Update `restored-src/src/main.tsx` imports and remove local telemetry helper definitions.
- ✅ Regenerate source function index, feature-line index, and source inventory.
- ✅ Verify `main.tsx` export parity against source-map original.
- ✅ Verify import target resolution after the split.
- ✅ Verify generated line anchors.
- ✅ Update main-system and handoff docs.

## Compatibility Requirements
- `restored-src/src/main.tsx` must keep exporting `main()`.
- `restored-src/src/main.tsx` must keep re-exporting `startDeferredPrefetches()`.
- Call sites for `logManagedSettings`, `logSessionTelemetry`, and `logStartupTelemetry` must remain in the same runtime branches.
- Telemetry event names and payload keys must remain unchanged.

## Verification Evidence
- ✅ `main.tsx` export parity against source-map original: original 2, current 2, missing 0, added 0.
- ✅ New `restored-src/src/startup/telemetry.ts` relative import targets resolve.
- ✅ Current source files: 1935.
- ✅ Current total source lines: 513599.
- ✅ Source-function index: 12570 validated rows, 0 line errors.
- ✅ Source-feature-line index: 18128 validated rows, 0 line errors.
- ✅ Source-file inventory: 11815 validated important-anchor rows, 0 line errors.
- ✅ Docs hygiene: 98 Markdown files checked, no placeholder markers or Chinese residuals found.

## Risks
- `logSessionTelemetry` reads model and cwd bootstrap state; call timing must not change.
- `logStartupTelemetry` gathers async git and GitHub auth state; it should remain fire-and-forget at the call site.
- Removing imports from `main.tsx` must not remove bindings used elsewhere in startup.

## Notes
No runtime behavior change is intended in this step.
