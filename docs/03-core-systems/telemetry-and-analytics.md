# Telemetry And Analytics

## Purpose
Document telemetry, analytics, diagnostics, and startup logging responsibilities.

## Source Facts
- `restored-src/src/main.tsx` imports analytics helpers from `restored-src/src/services/analytics`.
- `restored-src/src/main.tsx` defines `logManagedSettings`, `logSessionTelemetry`, `getCertEnvVarTelemetry`, and `logStartupTelemetry`.
- `restored-src/src/services/analytics/growthbook.ts` handles GrowthBook-related behavior.
- `restored-src/src/services/analytics/index.ts` exports event logging helpers.
- `restored-src/src/services/analytics/sink.ts` initializes analytics sinks.
- `restored-src/src/utils/diagLogs.ts` and `restored-src/src/utils/debug.ts` are used for diagnostics/debug logging.

## Key Files
- `restored-src/src/services/analytics/index.ts`: event logging interface.
- `restored-src/src/services/analytics/growthbook.ts`: feature/dynamic config service.
- `restored-src/src/services/analytics/sink.ts`: sink initialization.
- `restored-src/src/services/analytics/config.ts`: analytics configuration.
- `restored-src/src/main.tsx`: startup/session telemetry calls.

## Main Interfaces
- `logEvent(...)`.
- GrowthBook initialization and cached feature value helpers.
- Analytics sink initialization helpers.

## Runtime Flow
Startup initializes analytics gates and sinks, logs startup/session metadata, records managed settings metadata, and uses GrowthBook for feature and dynamic config behavior. Diagnostics utilities log debugging and no-PII information throughout runtime.

## Dependencies
Telemetry depends on config, auth/user state, feature flags, managed settings, plugin/skill load state, startup profiling, and runtime session metadata.

## Risks
- Telemetry code can accidentally collect sensitive data if metadata contracts are not respected.
- Feature flags influence runtime behavior, not only reporting.
- Disabling analytics may need to preserve feature gate behavior.

## Refactor Notes
Keep event metadata construction close to explicit type markers and privacy comments. Do not merge diagnostics, analytics, and feature gates without preserving privacy boundaries.

## Open Questions
- The external analytics backend behavior is not visible in this repository.

