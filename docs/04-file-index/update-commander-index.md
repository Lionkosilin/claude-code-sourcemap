# Update Commander Index

## Purpose
Index the `update` Commander registration now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/updateCommand.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerUpdateCommand(program)` after doctor command registration and before ant-only `up` and `rollback` registrations.
- `restored-src/src/startup/updateCommand.ts` registers `update` as a root command.
- `update` has alias `upgrade`.
- The action dynamically imports `update` from `restored-src/src/cli/update.ts` through the existing `src/cli/update.js` alias specifier.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 10 | `update` | `program.command('update').alias('upgrade')` | `update` from `restored-src/src/cli/update.ts`. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 10 | `update` | No command-specific options. |

## Runtime Wiring
| Line | Command | Runtime dependency |
| ---: | --- | --- |
| 13 | `update` | Dynamic import `src/cli/update.js`, mapped to `restored-src/src/cli/update.ts` in the restored source tree. |
| 14 | `update` | Calls `update()`. |

## Refactor Notes
- Keep this helper after doctor command registration and before ant-only `up` registration to preserve current root command order.
- Handler behavior lives in `restored-src/src/cli/update.ts`; this helper should stay limited to Commander registration, aliasing, and handler wiring.
- `install [target]` now lives in `restored-src/src/startup/installCommand.ts`; ant-only `up` and `rollback [target]` now live in `restored-src/src/startup/antVersionCommands.ts` between the update and install helper calls.

## Open Questions
- Whether a runtime `claude update --help` smoke test is available in this restored workspace remains unconfirmed because no build/test script has been identified.
