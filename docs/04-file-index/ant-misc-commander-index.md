# Ant Misc Commander Index

## Purpose
Index the remaining ant-only `log`, `error`, `export`, `task`, and `completion <shell>` Commander registrations now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/antMiscCommands.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerAntMiscCommands(program)` after `registerInstallCommand(program)` and before `profileCheckpoint('run_before_parse')`.
- `restored-src/src/startup/antMiscCommands.ts` keeps the outer command block behind the original `if ("external" === 'ant')` gate.
- The nested `task` command block keeps its original nested `if ("external" === 'ant')` gate.
- `completion <shell>` passes the root Commander program to `completionHandler(shell, opts, program)`.
- All moved command actions dynamically import handlers through `../cli/handlers/ant.js`; no corresponding restored source file exists under `restored-src/src/cli/handlers`.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 15 | `log` | `program.command('log')` | `logHandler` from unresolved original ant handler specifier `../cli/handlers/ant.js`. |
| 23 | `error` | `program.command('error')` | `errorHandler` from unresolved original ant handler specifier `../cli/handlers/ant.js`. |
| 31 | `export` | `program.command('export')` | `exportHandler` from unresolved original ant handler specifier `../cli/handlers/ant.js`. |
| 44 | `task` | `program.command('task')` | Parent command for task subcommands. |
| 45 | `task create <subject>` | `taskCmd.command('create <subject>')` | `taskCreateHandler` from unresolved original ant handler specifier `../cli/handlers/ant.js`. |
| 54 | `task list` | `taskCmd.command('list')` | `taskListHandler` from unresolved original ant handler specifier `../cli/handlers/ant.js`. |
| 64 | `task get <id>` | `taskCmd.command('get <id>')` | `taskGetHandler` from unresolved original ant handler specifier `../cli/handlers/ant.js`. |
| 72 | `task update <id>` | `taskCmd.command('update <id>')` | `taskUpdateHandler` from unresolved original ant handler specifier `../cli/handlers/ant.js`. |
| 85 | `task dir` | `taskCmd.command('dir')` | `taskDirHandler` from unresolved original ant handler specifier `../cli/handlers/ant.js`. |
| 96 | `completion <shell>` | `program.command('completion <shell>', { hidden: true })` | `completionHandler` from unresolved original ant handler specifier `../cli/handlers/ant.js`. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 15 | `log` | Positional `[number|sessionId]` parsed by local `validateLogId`. |
| 23 | `error` | Positional `[number]` parsed by `parseInt`. |
| 31 | `export` | Positional `<source>` and `<outputFile>` arguments. |
| 45 | `task create <subject>` | `-d, --description <text>`; `-l, --list <id>`. |
| 54 | `task list` | `-l, --list <id>`; `--pending`; `--json`. |
| 64 | `task get <id>` | `-l, --list <id>`. |
| 72 | `task update <id>` | `-l, --list <id>`; `-s, --status <status>`; `--subject <text>`; `-d, --description <text>`; `--owner <agentId>`; `--clear-owner`. |
| 85 | `task dir` | `-l, --list <id>`. |
| 98 | `completion <shell>` | `--output <file>`. |

## Runtime Wiring
| Line | Command | Runtime dependency |
| ---: | --- | --- |
| 8 | `log` | Local `validateLogId` checks `validateUuid(value)` before falling back to `Number(value)`. |
| 18 | `log` | Dynamic import `../cli/handlers/ant.js`; original sourcemap source contained `./cli/handlers/ant.js`, but no restored source target exists. |
| 26 | `error` | Dynamic import `../cli/handlers/ant.js`; original sourcemap source contained `./cli/handlers/ant.js`, but no restored source target exists. |
| 39 | `export` | Dynamic import `../cli/handlers/ant.js`; original sourcemap source contained `./cli/handlers/ant.js`, but no restored source target exists. |
| 51 | `task create <subject>` | Dynamic import `../cli/handlers/ant.js`; original sourcemap source contained `./cli/handlers/ant.js`, but no restored source target exists. |
| 61 | `task list` | Dynamic import `../cli/handlers/ant.js`; original sourcemap source contained `./cli/handlers/ant.js`, but no restored source target exists. |
| 69 | `task get <id>` | Dynamic import `../cli/handlers/ant.js`; original sourcemap source contained `./cli/handlers/ant.js`, but no restored source target exists. |
| 72 | `task update <id>` | Uses `TASK_STATUSES.join(', ')` from `restored-src/src/utils/tasks.ts` for help text. |
| 82 | `task update <id>` | Dynamic import `../cli/handlers/ant.js`; original sourcemap source contained `./cli/handlers/ant.js`, but no restored source target exists. |
| 90 | `task dir` | Dynamic import `../cli/handlers/ant.js`; original sourcemap source contained `./cli/handlers/ant.js`, but no restored source target exists. |
| 103 | `completion <shell>` | Dynamic import `../cli/handlers/ant.js`; original sourcemap source contained `./cli/handlers/ant.js`, but no restored source target exists. |
| 104 | `completion <shell>` | Calls `completionHandler(shell, opts, program)` with the root Commander program. |

## Refactor Notes
- Keep this helper after install command registration and before `profileCheckpoint('run_before_parse')` to preserve current root command order.
- Keep task subcommands together until there is stronger test coverage for nested Commander behavior.
- `main.tsx` still imports `validateUuid` for session/resume paths, but no longer imports `TASK_STATUSES`.

## Open Questions
- Whether runtime `claude task --help` or `claude completion zsh` smoke tests are available in this restored workspace remains unconfirmed because no build/test script has been identified.
