# Bridge Commander Index

## Purpose
Index the bridge-related `remote-control` and `assistant` Commander registration now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/bridgeCommands.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerBridgeCommands(program)` after auto-mode command registration and before the doctor command.
- `restored-src/src/startup/bridgeCommands.ts` registers `remote-control` only when `feature('BRIDGE_MODE')` is true.
- `remote-control` is hidden, uses alias `rc`, and dynamically imports `bridgeMain` from `restored-src/src/bridge/bridgeMain.ts`.
- Source comments state `remote-control` is normally intercepted by `restored-src/src/entrypoints/cli.tsx` before Commander runs.
- `restored-src/src/startup/bridgeCommands.ts` registers `assistant [sessionId]` only when `feature('KAIROS')` is true.
- The `assistant` action writes usage text to stderr and exits with code `1`.

## Command Index
| Line | Command | Registration | Handler |
| ---: | --- | --- | --- |
| 14 | `remote-control` | `program.command('remote-control', { hidden: true })` | `bridgeMain` from `restored-src/src/bridge/bridgeMain.ts`. |
| 26 | `assistant [sessionId]` | `program.command('assistant [sessionId]')` | Inline usage/error action. |

## Option Index
| Line | Command | Options |
| ---: | --- | --- |
| 14 | `remote-control` | Hidden command metadata; alias `rc`. |

## Runtime Wiring
| Line | Command | Runtime dependency |
| ---: | --- | --- |
| 13 | `remote-control` | `feature('BRIDGE_MODE')` gate. |
| 21 | `remote-control` | Dynamic import `../bridge/bridgeMain.js`. |
| 25 | `assistant [sessionId]` | `feature('KAIROS')` gate. |
| 31 | `assistant [sessionId]` | Writes usage text to `process.stderr`. |
| 32 | `assistant [sessionId]` | Exits with `process.exit(1)`. |

## Refactor Notes
- Keep this helper after auto-mode command registration and before doctor registration to preserve current root command order.
- Do not move the CLI fast-path logic from `restored-src/src/entrypoints/cli.tsx` as part of this registration helper.
- Bridge runtime behavior lives in `restored-src/src/bridge/bridgeMain.ts`; this helper should stay limited to feature gates, Commander registration, aliasing, and handler wiring.

## Open Questions
- Whether a runtime `claude remote-control --help` or `claude assistant --help` smoke test is available in this restored workspace remains unconfirmed because no build/test script has been identified.
