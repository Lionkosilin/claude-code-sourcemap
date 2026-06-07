# Main Agent Prompt Model Index

## Purpose
Index the selected-agent initial prompt and model fallback helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/mainThreadAgentPromptModel.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `prepareMainThreadAgentPromptAndModel(...)` at line 191.
- `restored-src/src/main.tsx` calls `prepareMainThreadAgentPromptAndModel(...)` at line 1096 after main-thread agent selection and before initial/advisor model setup.
- `restored-src/src/startup/mainThreadAgentPromptModel.ts` imports `setMainLoopModelOverride` from `restored-src/src/bootstrap/state.ts`.
- `restored-src/src/startup/mainThreadAgentPromptModel.ts` imports `AgentDefinition` from `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- `restored-src/src/startup/mainThreadAgentPromptModel.ts` imports `ModelName` and `parseUserSpecifiedModel` from `restored-src/src/utils/model/model.ts`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 13 | `prepareMainThreadAgentPromptAndModel` | Prepends the selected agent's initial prompt when safe, computes the effective model from user or agent settings, and writes the main-loop model override. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 28 | initial-prompt guard | Only prepends when the selected agent has `initialPrompt`. |
| 29 | string prompt prepend | Prepends agent `initialPrompt` to existing string input with a blank-line separator. |
| 33 | empty prompt fallback | Uses agent `initialPrompt` as the input prompt when no prompt exists yet. |
| 40 | model precedence | Starts `effectiveModel` from `userSpecifiedModel`. |
| 41 | agent model fallback | Uses selected agent model only when no user model exists and the agent model is not `inherit`. |
| 46 | model parsing | Resolves the selected agent model through `parseUserSpecifiedModel(...)`. |
| 48 | model override write | Calls `setMainLoopModelOverride(effectiveModel)` before later model/advisor setup. |
| 50 | return object | Returns updated `inputPrompt` and `effectiveModel` to `restored-src/src/main.tsx`. |

## Refactor Notes
- Keep advisor model validation outside this helper.
- Keep teammate custom prompt merging outside this helper.
- Keep the `AsyncIterable` guard intact for SDK stream-json input.

## Open Questions
- Whether teammate custom-agent prompt merging should become a later helper remains unconfirmed.
