# Ant Version Commander Index

## Purpose
Index the ant-only `up` and `rollback [target]` Commander registrations now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/antVersionCommands.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerAntVersionCommands(program)` after `registerUpdateCommand(program)` and before `registerInstallCommand(program)`.
- `restored-src/src/startup/antVersionCommands.ts` keeps both commands behind their original `if ("external" === 'ant')` gates.
- `up` dynamically imports `up` through the existing `src/cli/up.js` alias specifier; no corresponding restored source file exists under `restored-src/src/cli`.
- `rollback [target]` dynamically imports `rollback` through the existing `src/cli/rollback.js` alias specifier; no corresponding restored source file exists under `restored-src/src/cli`.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 6 | `up` | `program.command('up')` | `up` from unresolved original specifier `src/cli/up.js`. |
| 17 | `rollback [target]` | `program.command('rollback [target]')` | `rollback` from unresolved original specifier `src/cli/rollback.js`. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 6 | `up` | No command-specific options. |
| 17 | `rollback [target]` | `-l, --list`; `--dry-run`; `--safe`. |

## Runtime Wiring
| Line | Command | Runtime dependency |
| ---: | --- | --- |
| 9 | `up` | Dynamic import `src/cli/up.js`; original sourcemap source contains this specifier, but no restored source target exists. |
| 10 | `up` | Calls `up()`. |
| 24 | `rollback [target]` | Dynamic import `src/cli/rollback.js`; original sourcemap source contains this specifier, but no restored source target exists. |
| 25 | `rollback [target]` | Calls `rollback(target, options)`. |

## Refactor Notes
- Keep this helper after update command registration and before install command registration to preserve current root command order.
- Keep the two command gates as separate `if ("external" === 'ant')` blocks to preserve source shape.
- The larger ant-only `log`, `error`, `export`, `task`, and `completion <shell>` command block now lives in `restored-src/src/startup/antMiscCommands.ts`.

## Open Questions
- Whether runtime `claude up --help` or `claude rollback --help` smoke tests are available in this restored workspace remains unconfirmed because no build/test script has been identified.
