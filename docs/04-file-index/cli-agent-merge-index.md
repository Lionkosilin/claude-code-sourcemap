# CLI Agent Merge Index

## Purpose
Index the CLI `--agents` parsing and merge helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/cliAgentMerge.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `mergeCliAgents(...)` at line 189.
- `restored-src/src/main.tsx` calls `mergeCliAgents(...)` at line 1079 after command/agent joining and before main-thread agent lookup.
- `restored-src/src/startup/cliAgentMerge.ts` imports `safeParseJSON` from `restored-src/src/utils/json.ts`.
- `restored-src/src/startup/cliAgentMerge.ts` imports `logError` from `restored-src/src/utils/log.ts`.
- `restored-src/src/startup/cliAgentMerge.ts` imports `parseAgentsFromJson`, `getActiveAgentsFromList`, `AgentDefinition`, and `AgentDefinitionsResult` from `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 10 | `mergeCliAgents` | Parses optional CLI `--agents` JSON, converts it to flag-sourced agent definitions, appends them after existing agents, and recomputes active agents. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 18 | CLI agent accumulator | Starts with no CLI agents when `--agents` is absent or invalid. |
| 19 | CLI JSON guard | Only parses when `agentsJson` is present. |
| 21 | JSON parse | Uses `safeParseJSON(agentsJson)` and preserves null-return behavior. |
| 23 | agent parse | Parses CLI agents with `source: 'flagSettings'`. |
| 26 | parse error logging | Logs caught parse errors without rethrowing. |
| 31 | merge order | Appends CLI agents after existing agent definitions. |
| 35 | active-agent recompute | Recomputes active agents through `getActiveAgentsFromList(allAgents)`. |

## Refactor Notes
- Keep main-thread agent lookup and telemetry outside this helper.
- Preserve existing-agent-first merge order because `getActiveAgentsFromList(...)` resolves duplicate groups by source order.

## Open Questions
- Whether main-thread agent lookup, flag telemetry, and transcript persistence should become the next bounded helper remains unconfirmed.
