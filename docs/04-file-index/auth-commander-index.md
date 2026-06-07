# Auth Commander Index

## Purpose
Index the `claude auth` Commander registration now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/authCommands.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerAuthCommands(program)` after `registerDirectConnectCommands(program, ...)` and before plugin command registration.
- `restored-src/src/startup/authCommands.ts` creates the root `auth` command and registers `login`, `status`, and `logout`.
- The auth command actions dynamically import handlers from `restored-src/src/cli/handlers/auth.ts`.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 5 | `auth` | `program.command('auth')` | Parent command. |
| 6 | `login` | `auth.command('login')` | `authLogin` from `restored-src/src/cli/handlers/auth.ts`. |
| 27 | `status` | `auth.command('status')` | `authStatus` from `restored-src/src/cli/handlers/auth.ts`. |
| 36 | `logout` | `auth.command('logout')` | `authLogout` from `restored-src/src/cli/handlers/auth.ts`. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 6 | `login` | `--email <email>`; `--sso`; `--console`; `--claudeai` |
| 27 | `status` | `--json`; `--text` |

## Refactor Notes
- Keep this helper after `registerDirectConnectCommands(program, ...)`, because this preserves the current Commander registration order.
- Handler behavior lives in `restored-src/src/cli/handlers/auth.ts`; this helper should stay limited to registration and option wiring.
- Future command-family splits should keep dedicated indexes like this one so command line anchors are not lost when `docs/04-file-index/main-commander-index.md` shrinks.

## Open Questions
- Whether a runtime `claude auth --help` smoke test is available in this restored workspace remains unconfirmed because no build/test script has been identified.
