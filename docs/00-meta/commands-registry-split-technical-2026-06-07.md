# Commands Registry Split Technical 2026-06-07

## Purpose
Track the compatible commands registry helper split.

## Source Facts
- `commands.ts` currently defines `meetsAvailabilityRequirement`, lookup helpers, and `formatDescriptionWithSource` inline.
- These helpers can be extracted without changing command list construction.

## Key Files
- `restored-src/src/commands.ts`
- `restored-src/src/commands/registry/availability.ts`
- `restored-src/src/commands/registry/lookup.ts`

## Main Interfaces
No public export names should be removed or renamed.

## Runtime Flow
`commands.ts` should remain the compatibility facade for callers.

## Dependencies
Use existing relative `.js` import style.

## Risks
- ❓ Verification remains limited by the absence of a local TypeScript compiler config.

## Refactor Notes
Task checklist:

- ✅ Inspect current helper functions and caller imports.
- ✅ Create context and technical docs.
- ✅ Extract `meetsAvailabilityRequirement`.
- ✅ Extract command lookup and description formatting helpers.
- ✅ Keep `commands.ts` as the facade.
- ✅ Regenerate source indexes.
- ✅ Run available verification.

Verification completed:
- Facade export parity with source-map original: 26 exports, 0 missing, 0 added.
- Relative import/require unresolved target set: unchanged from source-map original.
- Current regenerated source-function index coverage: 1935 source files, 12570 validated rows.
- Current regenerated source-feature-line index coverage: 1935 source files, 18128 validated rows.

## Open Questions
- Whether later work should extract dynamic command loading from `commands.ts`.
