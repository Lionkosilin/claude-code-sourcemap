# Conditional Root Options Index

## Purpose
Index root-level CLI options that are registered by `restored-src/src/startup/conditionalRootOptions.ts` after the default root action is configured in `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerConditionalRootOptions(program)` before `profileCheckpoint('run_main_options_built')`.
- `restored-src/src/startup/conditionalRootOptions.ts` mutates the existing Commander root program; it does not create or parse a program.
- The helper imports `Option` from `@commander-js/extra-typings`, `feature` from `bun:bundle`, and `canUserConfigureAdvisor` from `restored-src/src/utils/advisor.ts`.

## Option Index
| Line | Option | Gate | Notes |
| ---: | --- | --- | --- |
| 7 | `-w, --worktree [name]` | Always registered | Worktree session creation flag. |
| 8 | `--tmux` | Always registered | Tmux mode for worktree sessions. |
| 10 | `--advisor <model>` | `canUserConfigureAdvisor()` | Hidden server-side advisor model flag. |
| 13 | `--delegate-permissions` | `"external" === 'ant'` | ANT-only alias implying `permissionMode: 'auto'`. |
| 16 | `--dangerously-skip-permissions-with-classifiers` | `"external" === 'ant'` | Hidden deprecated ANT-only alias implying `permissionMode: 'auto'`. |
| 19 | `--afk` | `"external" === 'ant'` | Hidden deprecated ANT-only alias implying `permissionMode: 'auto'`. |
| 22 | `--tasks [id]` | `"external" === 'ant'` | Hidden ANT-only tasks mode flag. |
| 23 | `--agent-teams` | `"external" === 'ant'` | ANT-only multi-agent mode flag. |
| 26 | `--enable-auto-mode` | `feature('TRANSCRIPT_CLASSIFIER')` | Hidden auto-mode opt-in flag. |
| 29 | `--proactive` | `feature('PROACTIVE') || feature('KAIROS')` | Starts proactive autonomous mode. |
| 32 | `--messaging-socket-path <path>` | `feature('UDS_INBOX')` | UDS messaging socket path. |
| 35 | `--brief` | `feature('KAIROS') || feature('KAIROS_BRIEF')` | Enables agent-to-user communication tool path. |
| 38 | `--assistant` | `feature('KAIROS')` | Hidden assistant mode flag for daemon use. |
| 41 | `--channels <servers...>` | `feature('KAIROS') || feature('KAIROS_CHANNELS')` | Hidden MCP channel registration list. |
| 42 | `--dangerously-load-development-channels <servers...>` | `feature('KAIROS') || feature('KAIROS_CHANNELS')` | Hidden local channel development override. |
| 47 | `--agent-id <id>` | Always registered | Hidden teammate identity flag. |
| 48 | `--agent-name <name>` | Always registered | Hidden teammate display-name flag. |
| 49 | `--team-name <name>` | Always registered | Hidden swarm team-name flag. |
| 50 | `--agent-color <color>` | Always registered | Hidden teammate UI color flag. |
| 51 | `--plan-mode-required` | Always registered | Hidden teammate plan-mode requirement flag. |
| 52 | `--parent-session-id <id>` | Always registered | Hidden analytics correlation flag. |
| 53 | `--teammate-mode <mode>` | Always registered | Hidden teammate spawn-mode flag with `auto`, `tmux`, and `in-process` choices. |
| 54 | `--agent-type <type>` | Always registered | Hidden custom teammate agent type flag. |
| 57 | `--sdk-url <url>` | Always registered | Hidden remote WebSocket SDK URL flag. |
| 60 | `--teleport [session]` | Always registered | Hidden teleport resume flag. |
| 61 | `--remote [description]` | Always registered | Hidden remote session creation flag. |
| 63 | `--remote-control [name]` | `feature('BRIDGE_MODE')` | Hidden bridge-mode root flag. |
| 64 | `--rc [name]` | `feature('BRIDGE_MODE')` | Hidden alias for `--remote-control`. |
| 67 | `--hard-fail` | `feature('HARD_FAIL')` | Hidden crash-on-logError flag. |

## Refactor Notes
- Keep this helper before the print-mode fast path in `restored-src/src/main.tsx`; print mode still needs these root flags even though it skips subcommand registration.
- If more root option groups are extracted from `restored-src/src/main.tsx`, split this index by helper rather than merging unrelated subcommand options here.

## Open Questions
- Whether the ANT-only literal gate appears in distributed builds with a different constant replacement is not confirmed from this repository alone.
