# Tools Registry Split Technical 2026-06-07

## Purpose
Track the implementation of the compatible tools registry split.

## Source Facts
- `restored-src/src/tools.ts` currently combines imports, presets, base tool list, deny filtering, runtime filtering, and pool merging.
- The project package metadata does not define a normal build or test script.

## Key Files
- `restored-src/src/tools.ts`
- `restored-src/src/tools/registry/baseTools.ts`
- `restored-src/src/tools/registry/filtering.ts`
- `restored-src/src/tools/registry/runtimeTools.ts`
- `restored-src/src/tools/registry/toolPool.ts`

## Main Interfaces
No public export names should be removed or renamed.

## Runtime Flow
`tools.ts` should become a compatibility facade over the extracted modules.

## Dependencies
Use the existing relative `.js` import style.

## Risks
- ❓ Node cannot execute these TypeScript sources directly because they contain TS syntax and `bun:bundle` imports.
- ❓ Syntax verification may need to rely on parser-less checks and import/export text checks unless a TS compiler is added.

## Refactor Notes
Task checklist:

- ✅ Inspect current exports and caller imports.
- ✅ Create context and technical docs.
- ✅ Extract base tool imports and `getAllBaseTools`.
- ✅ Extract permission deny filtering.
- ✅ Extract runtime `getTools`.
- ✅ Extract pool merge helpers.
- ✅ Keep `tools.ts` as the facade.
- ✅ Regenerate source indexes.
- ✅ Run available verification.

Verification completed:
- Facade export parity with source-map original: 14 exports, 0 missing, 0 added.
- Relative import/require unresolved target set: unchanged from source-map original.
- Current regenerated source-function index coverage: 1935 source files, 12570 validated rows.
- Current regenerated source-feature-line index coverage: 1935 source files, 18128 validated rows.

## Open Questions
- Whether later work should introduce a temporary TypeScript compiler dependency for stronger checks.
