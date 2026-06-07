# Permission Mode Preparation Index

## Purpose
Index the permission mode preparation helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/permissionModePreparation.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `preparePermissionMode(...)` at line 938 after teammate prompt addendum composition.
- `restored-src/src/startup/permissionModePreparation.ts` imports `feature`, `PermissionMode`, `setSessionBypassPermissionsMode`, `initialPermissionModeFromCLI`, and `isDefaultPermissionModeAuto`.
- `restored-src/src/main.tsx` still owns the lazy `autoModeStateModule` require and passes its setter to the helper.
- Later tool permission context initialization remains in `restored-src/src/main.tsx`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 9 | `PreparedPermissionMode` | Return type carrying resolved permission mode and optional notification text. |
| 14 | `preparePermissionMode` | Resolves initial permission mode, stores session bypass state, and records auto-mode CLI intent under the feature gate. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 17 | call `initialPermissionModeFromCLI` | Converts CLI permission flags into the initial runtime permission mode and notification. |
| 26 | session bypass state update | Stores whether the session is in `bypassPermissions` for trust-dialog checks. |
| 27 | `TRANSCRIPT_CLASSIFIER` gate | Keeps auto-mode intent tracking behind the existing feature gate. |
| 34 | auto-mode intent check | Detects `--enable-auto-mode`, `--permission-mode auto`, resolved auto mode, or default auto mode. |
| 35 | optional setter call | Preserves `main.tsx` lazy `autoModeStateModule` loading by using the provided callback. |
| 39 | return prepared mode | Returns values consumed by later permission and UI setup in `main.tsx`. |

## Refactor Notes
- Keep later tool permission context initialization outside this helper until tool-list and auto-mode gate dependencies are mapped.
- Keep the optional setter callback to avoid importing `autoModeState` eagerly.

## Open Questions
- Whether tool permission context initialization should be extracted as a separate helper remains unconfirmed.
