# Auto Mode Commander Index

## Purpose
Index the feature-gated `auto-mode` Commander registration now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/autoModeCommands.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerAutoModeCommands(program)` after utility command registration and before the remote-control help-only command.
- `restored-src/src/startup/autoModeCommands.ts` registers `auto-mode` only when `feature('TRANSCRIPT_CLASSIFIER')` is true.
- The command group is skipped when `getAutoModeEnabledStateIfCached()` from `restored-src/src/utils/permissions/permissionSetup.ts` returns `disabled`.
- `auto-mode` actions dynamically import handlers from `restored-src/src/cli/handlers/autoMode.ts`.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 10 | `auto-mode` | `program.command('auto-mode')` | Parent command. |
| 11 | `defaults` | `autoModeCmd.command('defaults')` | `autoModeDefaultsHandler` from `restored-src/src/cli/handlers/autoMode.ts`. |
| 18 | `config` | `autoModeCmd.command('config')` | `autoModeConfigHandler` from `restored-src/src/cli/handlers/autoMode.ts`. |
| 25 | `critique` | `autoModeCmd.command('critique')` | `autoModeCritiqueHandler` from `restored-src/src/cli/handlers/autoMode.ts`. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 25 | `critique` | `--model <model>` |

## Runtime Wiring
| Line | Command | Runtime dependency |
| ---: | --- | --- |
| 6 | `auto-mode` group | `feature('TRANSCRIPT_CLASSIFIER')` gate. |
| 9 | `auto-mode` group | `getAutoModeEnabledStateIfCached() !== 'disabled'` kill-switch check. |
| 14 | `defaults` | Dynamic import `../cli/handlers/autoMode.js`. |
| 21 | `config` | Dynamic import `../cli/handlers/autoMode.js`. |
| 28 | `critique` | Dynamic import `../cli/handlers/autoMode.js`. |

## Refactor Notes
- Keep this helper after utility command registration and before bridge/remote-control registration to preserve current root command order.
- Handler behavior lives in `restored-src/src/cli/handlers/autoMode.ts`; this helper should stay limited to feature gates, Commander registration, options, and handler wiring.
- Root `--enable-auto-mode` option registration is separate and remains in `restored-src/src/startup/conditionalRootOptions.ts`.

## Open Questions
- Whether a runtime `claude auto-mode --help` smoke test is available in this restored workspace remains unconfirmed because no build/test script has been identified.
