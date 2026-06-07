# Main Migrations Split Technical 2026-06-07

## Purpose
Track implementation of the startup migration split from `main.tsx`.

## Source Facts
- `runMigrations` and `CURRENT_MIGRATION_VERSION` now live in `restored-src/src/startup/migrations.ts`.
- `restored-src/src/main.tsx` imports `runMigrations` from `restored-src/src/startup/migrations.ts` and keeps the same startup call site.
- The current migration version is `11`.

## Key Files
- `restored-src/src/main.tsx`
- `restored-src/src/startup/migrations.ts`

## Main Interfaces
No public export names should be removed or renamed.

## Runtime Flow
`runMigrations()` should remain called from `main.tsx` at the same startup point.

## Dependencies
Use existing relative `.js` import style.

## Risks
- ❓ Verification remains limited by the absence of an identified local TypeScript compiler command.
- ✅ Export parity was checked against `package/cli.js.map`: original `main.tsx` exports 2 names and current `main.tsx` exports 2 names.
- ✅ Internal unresolved target parity was checked for original `main.tsx` versus current `main.tsx`, `startup/deferredPrefetches.ts`, and `startup/migrations.ts`: 22 targets in both sets, with no added targets.

## Refactor Notes
Task checklist:

- ✅ Inspect migration helper dependencies.
- ✅ Create context and technical docs.
- ✅ Extract `CURRENT_MIGRATION_VERSION`.
- ✅ Extract `runMigrations`.
- ✅ Preserve migration order and call site.
- ✅ Regenerate source indexes.
- ✅ Run available verification.

Verification evidence:

- ✅ `restored-src/src` currently contains 1935 `.ts` and `.tsx` files after later compatible splits.
- ✅ Current source-function index coverage: 1935 source files, 12570 validated rows.
- ✅ Current source-feature-line index coverage: 1935 source files, 18128 validated rows.
- ✅ Generated function and feature line anchors validated: 26845 rows checked, 0 errors.

## Open Questions
- Whether Commander registration should be extracted after settings flag parsing.
