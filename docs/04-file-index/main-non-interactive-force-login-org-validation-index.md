# Main Non-Interactive Force Login Org Validation Index

## Purpose
Index the non-interactive force-login organization validation helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/nonInteractiveForceLoginOrgValidation.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `validateNonInteractiveForceLoginOrg(...)` at line 194.
- `restored-src/src/main.tsx` calls `validateNonInteractiveForceLoginOrg(...)` at line 1541 after `profileCheckpoint('before_validateForceLoginOrg')` and before headless command filtering.
- `restored-src/src/main.tsx` no longer imports `validateForceLoginOrg` directly; it still imports `getSubscriptionType` from `restored-src/src/utils/auth.ts`.
- `restored-src/src/startup/nonInteractiveForceLoginOrgValidation.ts` imports `validateForceLoginOrg` from `restored-src/src/utils/auth.ts`.
- `restored-src/src/startup/nonInteractiveForceLoginOrgValidation.ts` preserves the non-interactive invalid-org behavior by writing to stderr and calling `process.exit(1)`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 3 | `validateNonInteractiveForceLoginOrg` | Validates the active token against managed `forceLoginOrgUUID` and exits headless execution with a stderr policy message when invalid. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 4 | org validation | Calls `validateForceLoginOrg()` from the shared auth policy decision point. |
| 5 | invalid branch | Checks the validation result and only exits when `valid` is false. |
| 6 | stderr message | Writes the policy failure message plus newline to stderr. |
| 7 | process exit | Exits the non-interactive process with status code 1. |

## Refactor Notes
- Keep this helper separate from `restored-src/src/startup/forceLoginOrgValidation.ts` because the interactive path renders through Ink while this path writes to stderr and exits directly.
- Keep the `profileCheckpoint('before_validateForceLoginOrg')` marker in `restored-src/src/main.tsx` unless profiling ownership is moved deliberately.

## Open Questions
- Whether nearby headless command filtering should be the next bounded extraction remains unconfirmed.
