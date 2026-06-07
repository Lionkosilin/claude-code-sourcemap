# Main Headless Global State Split Context - 2026-06-07

## Purpose
Record the context for extracting headless session persistence and SDK beta global-state setup from `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` imports `setSdkBetas(...)` and `setSessionPersistenceDisabled(...)` from `restored-src/src/bootstrap/state.ts`.
- `restored-src/src/main.tsx` imports `filterAllowedSdkBetas(...)` from `restored-src/src/utils/betas.ts`.
- `restored-src/src/main.tsx` disables session persistence at lines 1573-1575 when `options.sessionPersistence === false`.
- `restored-src/src/main.tsx` stores filtered SDK betas at line 1579 with `setSdkBetas(filterAllowedSdkBetas(betas))`.
- `restored-src/src/bootstrap/state.ts` exports `setSdkBetas(...)` at line 860.
- `restored-src/src/bootstrap/state.ts` exports `setSessionPersistenceDisabled(...)` at line 1325.
- `restored-src/src/utils/betas.ts` exports `filterAllowedSdkBetas(...)` at line 64.
- After this split, `restored-src/src/main.tsx` imports `prepareHeadlessGlobalState(...)` at line 197.
- After this split, `restored-src/src/main.tsx` calls `prepareHeadlessGlobalState(...)` at line 1572.
- After this split, `restored-src/src/startup/headlessGlobalState.ts` exports `prepareHeadlessGlobalState(...)` at line 7.

## Constraints
- Preserve the exact `options.sessionPersistence === false` condition.
- Preserve the exact `setSdkBetas(filterAllowedSdkBetas(betas))` behavior.
- Keep this helper focused on global-state setup only; do not move MCP connection or headless run invocation.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move headless global-state setup into a focused startup helper and update indexes so future agents can locate the behavior by file and line.

## Risks
- Running SDK beta filtering earlier or later could change warning timing or context-window calculation setup.
- Accidentally setting session persistence for truthy/default values would change behavior.
- Pulling unrelated headless branch work into the same helper would broaden the verification surface.

## Open Questions
- Whether this helper should later merge into a larger headless launch-preparation module is unconfirmed.
