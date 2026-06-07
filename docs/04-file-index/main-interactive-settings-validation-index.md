# Main Interactive Settings Validation Index

## Purpose
Index the interactive invalid-settings dialog helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/interactiveSettingsValidation.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `showInteractiveSettingsValidationDialog(...)` at line 191.
- `restored-src/src/main.tsx` calls `showInteractiveSettingsValidationDialog(...)` at line 1248 after `initializeLspServerManager()`.
- `restored-src/src/startup/interactiveSettingsValidation.ts` imports `launchInvalidSettingsDialog(...)` from `restored-src/src/dialogLaunchers.tsx`.
- `restored-src/src/startup/interactiveSettingsValidation.ts` imports `gracefulShutdownSync(...)` from `restored-src/src/utils/gracefulShutdown.ts`.
- `restored-src/src/startup/interactiveSettingsValidation.ts` imports `getSettingsWithErrors()` from `restored-src/src/utils/settings/settings.ts`.
- `restored-src/src/dialogLaunchers.tsx` exports `launchInvalidSettingsDialog(...)` at line 44.
- `restored-src/src/utils/settings/settings.ts` exports `getSettingsWithErrors()` at line 856.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 6 | `showInteractiveSettingsValidationDialog` | Shows the invalid-settings dialog only for interactive sessions after filtering out MCP config errors. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 1 | root type import | Types the Ink root passed from `main.tsx`. |
| 13 | non-interactive guard | Skips dialog rendering in print/headless sessions. |
| 16 | settings error read | Reads settings validation errors from the existing settings loader. |
| 17 | MCP error filtering | Preserves the original exclusion of MCP config errors. |
| 18 | dialog condition | Launches UI only when non-MCP settings errors remain. |
| 19 | dialog launch | Uses the existing invalid-settings dialog launcher. |
| 21 | exit callback | Preserves `gracefulShutdownSync(1)` on dialog exit. |

## Refactor Notes
- Keep this helper after the graceful-shutdown guard in `main.tsx`.
- Keep MCP config error handling separate from settings validation dialog behavior.
- A later split can target the graceful-shutdown guard itself or the startup prefetch block after settings validation.

## Open Questions
- Whether settings validation and LSP initialization should be grouped under a broader trust-established startup helper is unconfirmed.
