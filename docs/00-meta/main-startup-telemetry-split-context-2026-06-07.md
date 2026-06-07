# Main Startup Telemetry Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` remains a large startup orchestrator after the deferred prefetch and migration splits. Its startup telemetry helpers are adjacent near the top of the file and are called from later interactive and non-interactive startup branches.

## Constraints
- Preserve top-level side-effect ordering in `restored-src/src/main.tsx`.
- Preserve `main()` and `startDeferredPrefetches()` exports.
- Do not move Commander option registration in this step.
- Do not change telemetry event names or payload keys.
- Use real source paths only.

## Primary Goal
Move startup telemetry helper functions from `restored-src/src/main.tsx` into `restored-src/src/startup/telemetry.ts`, keeping call sites behaviorally identical.

## Source Facts
- `restored-src/src/main.tsx` defines `logManagedSettings`, `logSessionTelemetry`, `getCertEnvVarTelemetry`, and `logStartupTelemetry`.
- `logManagedSettings` is called in `restored-src/src/main.tsx` after initialization.
- `logSessionTelemetry` is called in both headless and interactive startup paths.
- `logStartupTelemetry` is scheduled with `setImmediate` in the interactive startup path.

## Inferred Conclusions
- These helpers can move because they have no intentional top-level side effects and are only invoked from existing call sites.
- Keeping the helpers in `startup/telemetry.ts` matches the existing `startup/deferredPrefetches.ts` and `startup/migrations.ts` pattern.

## Open Questions
- Whether product telemetry has snapshot tests is unknown in this restored source tree.
