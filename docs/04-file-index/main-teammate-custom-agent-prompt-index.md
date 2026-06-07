# Main Teammate Custom Agent Prompt Index

## Purpose
Index the tmux teammate custom-agent prompt and memory telemetry helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/teammateCustomAgentPrompt.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `appendTeammateCustomAgentPrompt(...)` at line 188.
- `restored-src/src/main.tsx` calls `appendTeammateCustomAgentPrompt(...)` at line 1132 after advisor model setup and before `maybeActivateBrief(options)`.
- `restored-src/src/startup/teammateCustomAgentPrompt.ts` imports `logEvent` and `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` from `restored-src/src/services/analytics/index.ts`.
- `restored-src/src/startup/teammateCustomAgentPrompt.ts` imports `AgentDefinition` from `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- `restored-src/src/startup/teammateCustomAgentPrompt.ts` imports `isAgentSwarmsEnabled` from `restored-src/src/utils/agentSwarmsEnabled.ts`.
- `restored-src/src/startup/teammateCustomAgentPrompt.ts` imports `logForDebugging` from `restored-src/src/utils/debug.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 13 | `appendTeammateCustomAgentPrompt` | Appends a selected tmux teammate custom/plugin agent prompt to `appendSystemPrompt` and emits agent-memory telemetry when applicable. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 23 | teammate identity gate | Returns the existing prompt unless agent swarms are enabled and teammate agent identity fields are present. |
| 34 | active agent lookup | Finds the active agent definition matching `teammateOpts.agentType`. |
| 37 | missing agent logging | Logs a debug message and leaves the prompt unchanged when the teammate agent type is unavailable. |
| 46 | built-in agent skip | Skips built-in agents because their `getSystemPrompt` requires a tool-use context not available at this point. |
| 54 | custom/plugin prompt read | Calls no-argument `getSystemPrompt()` for custom and plugin agent definitions. |
| 58 | memory telemetry gate | Emits `tengu_agent_memory_loaded` only when the selected agent definition has memory metadata. |
| 70 | empty prompt guard | Leaves `appendSystemPrompt` unchanged when no custom prompt was produced. |
| 74 | prompt append | Adds a `# Custom Agent Instructions` section to the existing appended system prompt or uses it as the full append prompt. |

## Refactor Notes
- Keep generic teammate addendum handling in `restored-src/src/startup/teammatePrompt.ts`.
- Keep later `AGENT_MEMORY_SNAPSHOT` handling in `restored-src/src/main.tsx` until that block is mapped separately.
- Preserve the built-in-agent skip unless the call site can pass a full `ToolUseContext`.

## Open Questions
- Whether `TeammateOptions` and `extractTeammateOptions(...)` should move into a shared teammate startup module remains unconfirmed.
