# Commands Remote Filtering Split Technical 2026-06-07

## Purpose
Track implementation of the commands remote filtering extraction.

## Source Facts
- The target exports currently live in `restored-src/src/commands.ts`.
- Existing consumers import them from the `commands.ts` facade.

## Key Files
- `restored-src/src/commands.ts`
- `restored-src/src/commands/registry/remoteFiltering.ts`
- `docs/05-refactor-plans/commands-ts-split-plan.md`

## Main Interfaces
No public export names should be removed or renamed.

## Runtime Flow
Remote mode and bridge command filtering should continue flowing through the same exported predicates and sets.

## Dependencies
Use existing relative `.js` import style.

## Risks
- ❓ Verification remains limited by the absence of an identified local TypeScript compiler command.
- ❓ Allowlist command identity must remain consistent with the command objects used elsewhere.

## Refactor Notes
Task checklist:

- ✅ Inspect current remote and bridge filtering functions.
- ✅ Create context and technical docs.
- ✅ Extract remote filtering allowlists and predicates.
- ✅ Keep `commands.ts` facade exports stable.
- ✅ Regenerate generated source indexes and inventory.
- ✅ Run available verification.

Verification evidence:

- ✅ Facade export parity with source-map original: 26 exports, 0 missing, 0 added.
- ✅ Internal unresolved target parity with source-map original: 13 targets in both sets, 0 missing, 0 added.
- ✅ Current source-function index coverage: 1935 source files, 12570 validated rows.
- ✅ Current source-feature-line index coverage: 1935 source files, 18128 validated rows.
- ✅ Current source-file inventory coverage: 1935 source files, 11815 validated important-anchor rows.

## Open Questions
- ❓ Whether a later runtime smoke test should exercise remote command filtering directly.
