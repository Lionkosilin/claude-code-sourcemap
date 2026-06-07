# Direct Connect Commander Index

## Purpose
Index the `server`, `ssh <host> [dir]`, and `open <cc-url>` Commander registrations now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/directConnectCommands.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerDirectConnectCommands(program, () => _pendingConnect?.dangerouslySkipPermissions)` after `registerMcpCommands(program)` and before `registerAuthCommands(program)`.
- `restored-src/src/startup/directConnectCommands.ts` keeps `server` and `open <cc-url>` behind `feature('DIRECT_CONNECT')`.
- `restored-src/src/startup/directConnectCommands.ts` keeps `ssh <host> [dir]` behind `feature('SSH_REMOTE')`.
- `open <cc-url>` uses `createDirectConnectSession` and `DirectConnectError` from `restored-src/src/server/createDirectConnectSession.ts`.
- Most server command dynamic imports are unresolved restored-source gaps that were already present in original `../src/main.tsx` sourcemap source.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 9 | `server` | `program.command('server')` | Inline action starts the direct-connect server. |
| 93 | `ssh <host> [dir]` | `program.command('ssh <host> [dir]')` | Help/usage stub; real flow is handled by early argv rewriting in `main.tsx`. |
| 106 | `open <cc-url>` | `program.command('open <cc-url>')` | Headless direct-connect client action. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 9 | `server` | `--port <number>`; `--host <string>`; `--auth-token <token>`; `--unix <path>`; `--workspace <dir>`; `--idle-timeout <ms>`; `--max-sessions <n>`. |
| 93 | `ssh <host> [dir]` | `--permission-mode <mode>`; `--dangerously-skip-permissions`; `--local`. |
| 106 | `open <cc-url>` | `-p, --print [prompt]`; `--output-format <format>`. |

## Runtime Wiring
| Line | Command | Runtime dependency |
| ---: | --- | --- |
| 20 | `server` | Dynamic import `crypto`, Node built-in. |
| 23 | `server` | Dynamic import `../server/server.js`; original sourcemap source contained `./server/server.js`, but no restored source target exists. |
| 26 | `server` | Dynamic import `../server/sessionManager.js`; original sourcemap source contained `./server/sessionManager.js`, but no restored source target exists. |
| 29 | `server` | Dynamic import `../server/backends/dangerousBackend.js`; original sourcemap source contained `./server/backends/dangerousBackend.js`, but no restored source target exists. |
| 32 | `server` | Dynamic import `../server/serverBanner.js`; original sourcemap source contained `./server/serverBanner.js`, but no restored source target exists. |
| 35 | `server` | Dynamic import `../server/serverLog.js`; original sourcemap source contained `./server/serverLog.js`, but no restored source target exists. |
| 40 | `server` | Dynamic import `../server/lockfile.js`; original sourcemap source contained `./server/lockfile.js`, but no restored source target exists. |
| 97 | `ssh <host> [dir]` | Writes usage guidance and exits with status 1 when argv rewriting did not consume `ssh`. |
| 112 | `open <cc-url>` | Dynamic import `../server/parseConnectUrl.js`; original sourcemap source contained `./server/parseConnectUrl.js`, but no restored source target exists. |
| 119 | `open <cc-url>` | Calls `createDirectConnectSession(...)` from `restored-src/src/server/createDirectConnectSession.ts`. |
| 123 | `open <cc-url>` | Reads pending skip-permissions state through the getter passed by `main.tsx`. |
| 126 | `open <cc-url>` | Updates original cwd and cwd state when the server returns `workDir`. |
| 129 | `open <cc-url>` | Updates direct-connect server URL state. |
| 138 | `open <cc-url>` | Dynamic import `../server/connectHeadless.js`; original sourcemap source contained `./server/connectHeadless.js`, but no restored source target exists. |
| 141 | `open <cc-url>` | Calls `runConnectHeadless(connectConfig, prompt, opts.outputFormat, interactive)`. |

## Refactor Notes
- Keep this helper after MCP command registration and before auth command registration to preserve current root command order.
- Do not move `_pendingConnect` ownership into this helper until the earlier direct-connect argv rewriting path is split.
- `main.tsx` still imports `createDirectConnectSession` and `DirectConnectError` for the earlier interactive direct-connect path.

## Open Questions
- Whether runtime `claude server --help`, `claude ssh --help`, or `claude open --help` smoke tests are available in this restored workspace remains unconfirmed because no build/test script has been identified.
