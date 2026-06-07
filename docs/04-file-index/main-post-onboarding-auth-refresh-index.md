# Main Post Onboarding Auth Refresh Index

## Purpose
Index the post-onboarding `/login` prompt clearing and auth-dependent refresh helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/postOnboardingAuthRefresh.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `processPostOnboardingAuthRefresh(...)` at line 192.
- `restored-src/src/main.tsx` calls `processPostOnboardingAuthRefresh(...)` at line 1228 after pending agent memory snapshot update handling and before force-login org validation.
- `restored-src/src/startup/postOnboardingAuthRefresh.ts` imports `refreshGrowthBookAfterAuthChange` from `restored-src/src/services/analytics/growthbook.ts`.
- `restored-src/src/startup/postOnboardingAuthRefresh.ts` imports `refreshPolicyLimits` from `restored-src/src/services/policyLimits/index.ts`.
- `restored-src/src/startup/postOnboardingAuthRefresh.ts` imports `refreshRemoteManagedSettings` from `restored-src/src/services/remoteManagedSettings/index.ts`.
- `restored-src/src/startup/postOnboardingAuthRefresh.ts` imports `resetUserCache` from `restored-src/src/utils/user.ts`.
- The helper dynamically imports the module specifier `../bridge/trustedDevice.js`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 6 | `processPostOnboardingAuthRefresh` | Clears a just-completed onboarding `/login` prompt, runs post-login refresh side effects, and returns the updated prompt. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 13 | prompt copy | Starts from the current prompt value and returns a possibly updated copy. |
| 16 | `/login` skip | Clears `prompt` only when onboarding was shown and the prompt is `/login` after trim/lowercase normalization. |
| 20 | onboarding gate | Returns immediately without refresh side effects when onboarding was not shown. |
| 26 | remote settings refresh | Starts remote managed settings refresh without awaiting it. |
| 27 | policy limits refresh | Starts policy limit refresh without awaiting it. |
| 29 | user cache reset | Clears cached user data before GrowthBook refresh. |
| 31 | GrowthBook refresh | Refreshes GrowthBook after login so auth-dependent feature flags update. |
| 37 | trusted-device refresh | Dynamically imports trusted-device helpers, clears stale token state, and starts enrollment without awaiting it. |
| 42 | return prompt | Returns the current prompt or the cleared prompt to `restored-src/src/main.tsx`. |

## Refactor Notes
- Keep this helper after `showSetupScreens(...)`; it depends on whether onboarding completed.
- Keep `resetUserCache()` before `refreshGrowthBookAfterAuthChange()`.
- Keep refresh calls non-blocking unless a later behavior change is explicitly planned.

## Open Questions
- Whether this helper should later be shared with `restored-src/src/commands/login/login.tsx` has not been confirmed.
