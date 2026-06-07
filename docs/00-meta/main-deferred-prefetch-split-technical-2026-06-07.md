# Main Deferred Prefetch Split Technical 2026-06-07

## Purpose
Track implementation of the deferred prefetch split from `main.tsx`.

## Source Facts
- `startDeferredPrefetches` is a public export of `main.tsx`.
- `prefetchSystemContextIfSafe` is private helper logic used by `startDeferredPrefetches`.

## Key Files
- `restored-src/src/main.tsx`
- `restored-src/src/startup/deferredPrefetches.ts`

## Main Interfaces
No public export names should be removed or renamed.

## Runtime Flow
`main.tsx` should remain the compatibility facade for `startDeferredPrefetches`.

## Dependencies
Use existing relative `.js` import style.

## Risks
- ❓ Verification remains limited by the absence of a local TypeScript compiler config.

## Refactor Notes
Task checklist:

- ✅ Inspect `main.tsx` low-risk extraction candidates.
- ✅ Create context and technical docs.
- ✅ Extract `prefetchSystemContextIfSafe`.
- ✅ Extract `startDeferredPrefetches` implementation.
- ✅ Keep `main.tsx` as facade export for `startDeferredPrefetches`.
- ✅ Regenerate source indexes.
- ✅ Run available verification.

Verification completed:
- Facade export parity with source-map original: 2 exports, 0 missing, 0 added.
- Relative import/require unresolved target set: unchanged from source-map original.
- Current source-function index coverage: 1935 source files, 12570 validated rows.
- Current source-feature-line index coverage: 1935 source files, 18128 validated rows.

## Open Questions
- Whether Commander registration should be extracted after settings flag parsing.
