# Main Post Onboarding Auth Refresh Split Technical Checklist - 2026-06-07

## Task
Extract post-onboarding `/login` prompt clearing and auth-dependent refresh side effects from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after pending agent memory snapshot update handling.
- ✅ Confirm source block ends before force-login org validation.
- ✅ Confirm direct dependencies: `prompt`, `onboardingShown`, `refreshRemoteManagedSettings`, `refreshPolicyLimits`, `resetUserCache`, `refreshGrowthBookAfterAuthChange`, and dynamic trusted-device import.
- ✅ Create a new startup helper for post-onboarding auth refresh handling.
- ✅ Replace inline post-onboarding block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove moved direct imports from `restored-src/src/main.tsx` where no longer needed.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `refreshRemoteManagedSettings` is exported by `restored-src/src/services/remoteManagedSettings/index.ts`.
- `refreshPolicyLimits` is exported by `restored-src/src/services/policyLimits/index.ts`.
- `refreshGrowthBookAfterAuthChange` is exported by `restored-src/src/services/analytics/growthbook.ts`.
- `resetUserCache` is exported by `restored-src/src/utils/user.ts`.
- `clearTrustedDeviceToken` and `enrollTrustedDevice` are exported by `restored-src/src/bridge/trustedDevice.ts`.

## Implementation Notes
- The helper should accept `prompt` and `onboardingShown`.
- The helper should return the possibly updated `prompt`.
- Keep helper side effects non-blocking where the original source used `void`.
- Use the same dynamic trusted-device import target adjusted for the startup directory.

## Verification Evidence
- ✅ `restored-src/src/startup/postOnboardingAuthRefresh.ts` now exports `processPostOnboardingAuthRefresh(...)` at line 6.
- ✅ `restored-src/src/main.tsx` imports `processPostOnboardingAuthRefresh(...)` at line 192 and calls it at line 1226.
- ✅ `refreshRemoteManagedSettings`, `refreshPolicyLimits`, `resetUserCache`, and `refreshGrowthBookAfterAuthChange` direct imports were removed from `restored-src/src/main.tsx`; the helper owns those dependencies now.
- ✅ Current source count: 1940 `.ts` and `.tsx` files under `restored-src/src`.
- ✅ Current `restored-src/src/main.tsx` line count: 2966.
- ✅ Generated indexes were regenerated: source-function index covers 1940 files and 12578 top-level declarations; source-feature-line index covers 1940 files and 18140 feature anchors; source-file inventory covers 1940 files and 11827 retained important anchors.
- ✅ Generated line-anchor validation checked 42545 generated rows with 0 errors.
- ✅ Focused index validation checked 45 focused docs and 445 rows with 0 errors.
- ✅ Markdown path validation checked 221 docs and 4611 path references with 0 errors.
- ✅ Stale-stats scan found no old current-count values in the maintained handoff/index/meta docs.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the matching `package 2` artifacts.
- ❓ Runtime/build verification remains unavailable: there is no root `package.json`, no package manifest under `restored-src`, no `tsconfig*.json`, and the only package script found is the guarded `prepare` script in `package/package.json`.
