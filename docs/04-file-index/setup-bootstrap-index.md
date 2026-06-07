# Setup Bootstrap Index

## Purpose
Index the setup/bootstrap helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/setupBootstrap.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareSetupBootstrap(...)` at line 1020 after structured output handling and before replay-user-message handling.
- `restored-src/src/startup/setupBootstrap.ts` keeps `setup()` as a dynamic import from `restored-src/src/setup.ts`.
- `restored-src/src/startup/setupBootstrap.ts` returns `preSetupCwd`, `commandsPromise`, and `agentDefsPromise`.
- `restored-src/src/main.tsx` still joins `commandsPromise` and `agentDefsPromise` later after non-interactive prefetch helper work.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 22 | `prepareSetupBootstrap` | Runs setup bootstrap, initializes bundled plugin/skill registries before command preload, starts optional commands/agent-definition promises, awaits setup, and returns preload state. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 42 | setup start checkpoint | Preserves `action_before_setup`. |
| 45 | setup dynamic import | Dynamically imports `setup(...)` from `restored-src/src/setup.ts`. |
| 46 | messaging socket path | Reads `messagingSocketPath` only when `UDS_INBOX` is enabled. |
| 56 | cwd snapshot | Captures `preSetupCwd` before setup may change cwd. |
| 61 | bundled init gate | Skips bundled plugin/skill initialization for `local-agent`. |
| 65 | setup start | Starts `setup(...)` with permission, worktree, tmux, session, PR, and messaging socket options. |
| 76 | command preload | Starts `getCommands(preSetupCwd)` when worktree mode allows preloading. |
| 77 | agent preload | Starts `getAgentDefinitionsWithOverrides(preSetupCwd)` when worktree mode allows preloading. |
| 82 | command rejection guard | Suppresses transient unhandled rejection before later `Promise.all`. |
| 83 | agent rejection guard | Suppresses transient unhandled rejection before later `Promise.all`. |
| 84 | setup await | Awaits setup before later cwd-dependent work. |
| 85 | setup duration log | Preserves setup completion timing log. |
| 86 | setup done checkpoint | Preserves `action_after_setup`. |
| 88 | return values | Returns cwd and optional preload promises for later use in `main.tsx`. |

## Refactor Notes
- Keep command/agent joining outside this helper because `main.tsx` intentionally overlaps later non-interactive env/git work before awaiting them.
- Keep replay-user-message handling separate because it depends on output format and messaging socket flags, not setup completion internals.

## Open Questions
- Whether command/agent join and CLI-agent merge should become a later bounded helper remains unconfirmed.
