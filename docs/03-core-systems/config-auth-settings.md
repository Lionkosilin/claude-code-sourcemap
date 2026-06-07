# Config Auth Settings

## Purpose
Describe configuration, authentication, managed settings, and model-related startup inputs.

## Source Facts
- `restored-src/src/main.tsx` imports config helpers from `restored-src/src/utils/config.ts`.
- `restored-src/src/main.tsx` imports authentication helpers from `restored-src/src/utils/auth.ts`.
- `restored-src/src/main.tsx` imports managed settings helpers from `restored-src/src/services/remoteManagedSettings/index.ts` and `restored-src/src/utils/settings`.
- `restored-src/src/utils/config.ts` and `restored-src/src/utils/auth.ts` are large utility files.
- `restored-src/src/bootstrap/state.ts` stores startup/session state setters and getters.

## Key Files
- `restored-src/src/utils/config.ts`: global and project configuration.
- `restored-src/src/utils/auth.ts`: auth and provider credential handling.
- `restored-src/src/utils/settings/settings.ts`: settings loading.
- `restored-src/src/utils/settings/mdm/settings.ts`: managed device settings.
- `restored-src/src/bootstrap/state.ts`: boot/session state.

## Main Interfaces
- `getGlobalConfig`, `saveGlobalConfig`, and related config helpers.
- Auth helpers imported by startup, including subscriber and credential prefetch helpers.
- Settings loaders and source selectors from `utils/settings`.
- State setters/getters from `bootstrap/state.ts`.

## Runtime Flow
Startup reads settings and managed settings, applies safe environment variables, resolves auth/provider status, initializes user and model state, and records session-level boot state. Later systems consume these values for command availability, model selection, permissions, telemetry, and policy enforcement.

## Dependencies
This system depends on local files, environment variables, secure storage, managed settings, policy limits, model providers, and telemetry.

## Risks
- Some startup code intentionally prefetches keychain and MDM data before heavy imports.
- Config and auth influence command visibility, tool permissions, model routing, and telemetry.
- Changing load order can alter startup latency or policy behavior.

## Refactor Notes
Keep pure parsing separate from side-effectful storage and environment mutation. Preserve startup prefetch ordering until measured.

## Open Questions
- The complete external auth/provider matrix is not documented locally.

