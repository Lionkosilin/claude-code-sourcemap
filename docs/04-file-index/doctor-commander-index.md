# Doctor Commander Index

## Purpose
Index the `doctor` Commander registration now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/doctorCommand.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerDoctorCommand(program)` after bridge command registration and before the update command.
- `restored-src/src/startup/doctorCommand.ts` registers `doctor` as a root command.
- `doctor` dynamically imports `doctorHandler` from `restored-src/src/cli/handlers/util.tsx`.
- `doctor` dynamically imports `createRoot` from `restored-src/src/ink.ts` and creates the root with `getBaseRenderOptions(false)` from `restored-src/src/utils/renderOptions.ts`.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 6 | `doctor` | `program.command('doctor')` | `doctorHandler` from `restored-src/src/cli/handlers/util.tsx`. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 6 | `doctor` | No command-specific options. |

## Runtime Wiring
| Line | Command | Runtime dependency |
| ---: | --- | --- |
| 11 | `doctor` | Dynamic imports `../cli/handlers/util.js` and `../ink.js`. |
| 12 | `doctor` | Creates the Ink root with `getBaseRenderOptions(false)`. |
| 13 | `doctor` | Calls `doctorHandler(root)`. |

## Refactor Notes
- Keep this helper after bridge command registration and before update registration to preserve current root command order.
- Handler behavior lives in `restored-src/src/cli/handlers/util.tsx`; this helper should stay limited to Commander registration and handler wiring.
- `install [target]` also imports `installHandler` from `restored-src/src/cli/handlers/util.tsx`; its Commander wiring now lives in `restored-src/src/startup/installCommand.ts`.

## Open Questions
- Whether a runtime `claude doctor --help` smoke test is available in this restored workspace remains unconfirmed because no build/test script has been identified.
