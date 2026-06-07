# Install Commander Index

## Purpose
Index the `install [target]` Commander registration now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/installCommand.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerInstallCommand(program)` after ant-only `up` and `rollback` registrations and before the larger ant-only command block.
- `restored-src/src/startup/installCommand.ts` registers `install [target]` as a root command.
- `install [target]` has one option: `--force`.
- The action dynamically imports `installHandler` from `restored-src/src/cli/handlers/util.tsx` through `../cli/handlers/util.js`.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 5 | `install [target]` | `program.command('install [target]')` | `installHandler` from `restored-src/src/cli/handlers/util.tsx`. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 5 | `install [target]` | `--force`: force installation even if already installed. |

## Runtime Wiring
| Line | Command | Runtime dependency |
| ---: | --- | --- |
| 10 | `install [target]` | Dynamic import `../cli/handlers/util.js`, mapped to `restored-src/src/cli/handlers/util.tsx` in the restored source tree. |
| 11 | `install [target]` | Calls `installHandler(target, options)`. |

## Refactor Notes
- Keep this helper after ant-only `rollback` registration and before the larger ant-only command block to preserve current root command order.
- Handler behavior lives in `restored-src/src/cli/handlers/util.tsx`; this helper should stay limited to Commander registration and handler wiring.
- The adjacent ant-only command blocks now live in `restored-src/src/startup/antVersionCommands.ts` and `restored-src/src/startup/antMiscCommands.ts`.

## Open Questions
- Whether a runtime `claude install --help` smoke test is available in this restored workspace remains unconfirmed because no build/test script has been identified.
