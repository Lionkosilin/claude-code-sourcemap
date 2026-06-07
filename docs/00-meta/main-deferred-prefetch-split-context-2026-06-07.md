# Main Deferred Prefetch Split Context 2026-06-07

## Purpose
Record context for the first compatible `main.tsx` split: extracting deferred startup prefetch work.

## Source Facts
- `restored-src/src/main.tsx` exports `startDeferredPrefetches`.
- `restored-src/src/interactiveHelpers.tsx` imports `startDeferredPrefetches` from `./main.js`.
- `main.tsx` also calls `startDeferredPrefetches` internally.
- The deferred prefetch block is after startup initialization and is not part of the top-level side-effect ordering comments at the top of `main.tsx`.

## Key Files
- `restored-src/src/main.tsx`
- `restored-src/src/startup/deferredPrefetches.ts`
- `restored-src/src/interactiveHelpers.tsx`

## Main Interfaces
Must remain compatible:
- `startDeferredPrefetches`
- `main`

## Runtime Flow
No runtime flow should change. `main.tsx` keeps exporting `startDeferredPrefetches`, while implementation moves to `startup/deferredPrefetches.ts`.

## Dependencies
Deferred prefetches depend on user/context prefetching, settings/skill change detectors, model capabilities refresh, analytics gate initialization, MCP URL prefetch, auth prefetches, and trust-aware system context prefetching.

## Risks
- `main.tsx` has strict top-level startup side effects; this split must not move those.
- Prefetch timing affects startup performance and first-turn responsiveness.

## Refactor Notes
This split intentionally avoids migrations, settings flag loading, Commander setup, and full `run` logic.

## Open Questions
- Whether startup telemetry should be the next `main.tsx` split.

