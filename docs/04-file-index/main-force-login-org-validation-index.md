# Main Force Login Org Validation Index

## Purpose
Index the interactive force-login organization validation helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/forceLoginOrgValidation.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `validateInteractiveForceLoginOrg(...)` at line 193.
- `restored-src/src/main.tsx` calls `validateInteractiveForceLoginOrg(...)` at line 1233 after post-onboarding auth refresh and before the graceful-shutdown guard.
- `restored-src/src/main.tsx` no longer imports `validateForceLoginOrg` directly; interactive validation uses `restored-src/src/startup/forceLoginOrgValidation.ts`, and non-interactive validation uses `restored-src/src/startup/nonInteractiveForceLoginOrgValidation.ts`.
- `restored-src/src/main.tsx` still imports `exitWithError` directly because later resume, remote, assistant, teleport, and download paths call it.
- `restored-src/src/startup/forceLoginOrgValidation.ts` imports `Root` from `restored-src/src/ink.ts`.
- `restored-src/src/startup/forceLoginOrgValidation.ts` imports `exitWithError` from `restored-src/src/interactiveHelpers.tsx`.
- `restored-src/src/startup/forceLoginOrgValidation.ts` imports `validateForceLoginOrg` from `restored-src/src/utils/auth.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 5 | `validateInteractiveForceLoginOrg` | Validates the active token against managed `forceLoginOrgUUID` and renders an Ink error through `exitWithError(...)` when invalid. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 6 | org validation | Calls `validateForceLoginOrg()` after onboarding and auth refreshes have completed. |
| 7 | invalid branch | Checks the validation result and only exits when `valid` is false. |
| 8 | Ink fatal error | Calls `exitWithError(root, orgValidation.message)` so the interactive root renders the fatal policy message. |

## Refactor Notes
- Keep interactive and non-interactive force-login org validation as separate helpers because their error surfaces differ.
- Keep interactive validation after onboarding so login state and managed settings are loaded.
- Keep `validateForceLoginOrg` as the single policy decision point; this helper only chooses the interactive presentation path.

## Open Questions
- Whether a shared lower-level presentation adapter would be useful remains unconfirmed.
