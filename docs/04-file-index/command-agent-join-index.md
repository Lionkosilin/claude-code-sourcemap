# Command Agent Join Index

## Purpose
Index the command and agent-definition join helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/commandAgentJoin.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `joinCommandsAndAgents(...)` at line 189.
- `restored-src/src/main.tsx` calls `joinCommandsAndAgents(...)` at line 1072 after model option normalization and before CLI agent JSON parsing.
- `restored-src/src/startup/commandAgentJoin.ts` imports `getCommands` from `restored-src/src/commands.ts`.
- `restored-src/src/startup/commandAgentJoin.ts` imports `getAgentDefinitionsWithOverrides` and `AgentDefinitionsResult` from `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- `restored-src/src/startup/commandAgentJoin.ts` imports `getCwd`, `logForDebugging`, and `profileCheckpoint`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 17 | `joinCommandsAndAgents` | Chooses the current cwd, joins prestarted command/agent promises or starts fresh loads, logs duration, checkpoints `action_commands_loaded`, and returns loaded commands, agent definitions, and cwd. |

## Type Index
| Line | Type | Purpose |
| ---: | --- | --- |
| 11 | `JoinedCommandsAndAgents` | Return shape for loaded commands, loaded agent definitions, and resolved current cwd. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 30 | cwd choice | Uses post-setup `getCwd()` in worktree mode and `preSetupCwd` otherwise. |
| 31 | loading start log | Preserves startup timing diagnostics. |
| 35 | promise join | Joins prestarted setup/bootstrap promises or starts fresh loads for worktree mode. |
| 39 | loading duration log | Preserves command/agent load duration logging. |
| 42 | profiler checkpoint | Preserves `action_commands_loaded`. |
| 44 | return values | Returns `commands`, `agentDefinitionsResult`, and `currentCwd` to the root action. |

## Refactor Notes
- Keep CLI `--agents` parsing and agent-definition merging outside this helper; those are separate agent-selection concerns.
- Keep this helper after model option normalization and before CLI agent parsing to preserve the previous root-action order.

## Open Questions
- Whether CLI agent parsing and merge should become the next bounded helper remains unconfirmed.
