# Main Thread Agent Selection Index

## Purpose
Index the main-thread agent selection helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/mainThreadAgentSelection.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `selectMainThreadAgent(...)` at line 190.
- `restored-src/src/main.tsx` calls `selectMainThreadAgent(...)` at line 1085 after CLI-agent merge and before initial prompt prepending.
- `restored-src/src/startup/mainThreadAgentSelection.ts` imports `logEvent` and `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` from `restored-src/src/services/analytics/index.ts`.
- `restored-src/src/startup/mainThreadAgentSelection.ts` imports `setMainThreadAgentType` from `restored-src/src/bootstrap/state.ts`.
- `restored-src/src/startup/mainThreadAgentSelection.ts` imports `AgentDefinition`, `AgentDefinitionsResult`, and `isBuiltInAgent` from `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- `restored-src/src/startup/mainThreadAgentSelection.ts` imports `logForDebugging` from `restored-src/src/utils/debug.ts`.
- `restored-src/src/startup/mainThreadAgentSelection.ts` imports `saveAgentSetting` from `restored-src/src/utils/sessionStorage.ts`.
- `restored-src/src/startup/mainThreadAgentSelection.ts` imports `getInitialSettings` from `restored-src/src/utils/settings/settings.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 18 | `selectMainThreadAgent` | Selects the main-thread agent from CLI/settings, writes bootstrap state, logs privacy-preserving analytics, persists the selected agent setting, and applies non-interactive custom/plugin agent system-prompt fallback. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 30 | selection precedence | Uses `agentCli` before `getInitialSettings().agent`. |
| 33 | active-agent lookup | Searches `agentDefinitions.activeAgents` for a matching `agentType`. |
| 37 | missing-agent warning | Logs a warning with available agent types and keeps default behavior. |
| 46 | bootstrap state write | Stores selected main-thread agent type for later hook/session access. |
| 50 | agent flag telemetry | Emits `tengu_agent_flag` only when an agent definition is selected. |
| 51 | analytics privacy guard | Reports built-in agent names and collapses non-built-in agents to `custom`. |
| 62 | transcript cache write | Caches the selected agent setting for resume display/restoration. |
| 67 | non-interactive prompt fallback | Applies custom/plugin agent system prompt only when no explicit system prompt exists. |
| 79 | return object | Returns `agentSetting`, `mainThreadAgentDefinition`, and possibly updated `systemPrompt` to the caller. |

## Refactor Notes
- Keep later initial-prompt prepending, model selection, memory snapshot handling, resume restoration, and launch logic outside this helper.
- Keep `mainThreadAgentDefinition` mutable in `restored-src/src/main.tsx` because resume paths reassign it.
- Preserve the analytics privacy guard if this helper is split further.

## Open Questions
- Whether adjacent agent initial-prompt and model handling should be grouped into a later helper remains unconfirmed.
