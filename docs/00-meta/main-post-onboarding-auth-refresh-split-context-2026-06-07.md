# Main Post Onboarding Auth Refresh Split Context - 2026-06-07

## Purpose
Record the context for extracting post-onboarding login prompt handling and auth-dependent refresh side effects from `restored-src/src/main.tsx`.

## Source Facts
- Before this split, `restored-src/src/main.tsx` handled post-onboarding prompt clearing and auth refresh side effects at lines 1226-1248.
- The block runs only in the interactive setup-screen branch after `showSetupScreens(...)` and after pending agent memory snapshot update handling.
- The block clears `prompt` when onboarding completed and the requested prompt is `/login`.
- The block calls `refreshRemoteManagedSettings()`, `refreshPolicyLimits()`, `resetUserCache()`, and `refreshGrowthBookAfterAuthChange()`.
- The block dynamically imports the module specifier `./bridge/trustedDevice.js`, then calls `clearTrustedDeviceToken()` and `enrollTrustedDevice()`.
- `restored-src/src/bridge/trustedDevice.ts` exports `clearTrustedDeviceToken()` at line 72 and `enrollTrustedDevice()` at line 98.
- `restored-src/src/services/remoteManagedSettings/index.ts` exports `refreshRemoteManagedSettings()` at line 562.
- `restored-src/src/services/policyLimits/index.ts` exports `refreshPolicyLimits()` at line 581.
- `restored-src/src/services/analytics/growthbook.ts` exports `refreshGrowthBookAfterAuthChange()` at line 943.
- `restored-src/src/utils/user.ts` exports `resetUserCache()` at line 67.

## Constraints
- Preserve the ordering: remote managed settings refresh, policy limits refresh, user cache reset, GrowthBook refresh, trusted-device clear/enroll.
- Preserve non-blocking `void` behavior for refresh promises and trusted-device enrollment.
- Preserve the `/login` prompt clearing only when onboarding was shown.
- Do not modify `package/`, `package 2/`, or source-map artifacts.
- Keep this as a compatibility split; do not change onboarding, login, or bridge policy behavior.

## Primary Goal
Move post-onboarding auth refresh and prompt clearing into a focused startup helper and update line indexes/handoff docs.

## Risks
- Changing the order around `resetUserCache()` and `refreshGrowthBookAfterAuthChange()` can make GrowthBook reuse stale user data.
- Awaiting the refresh calls would change startup behavior.
- Trusted-device enrollment intentionally self-gates and should remain best-effort.
