# Prompt Tool Loading Index

## Purpose
Index the prompt-reading and initial tool-loading helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/promptToolLoading.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `preparePromptAndTools(...)` at line 998 after input/output validation and before structured output handling.
- `restored-src/src/startup/promptToolLoading.ts` imports `getTools(...)` from `restored-src/src/tools.ts`.
- `restored-src/src/startup/promptToolLoading.ts` keeps coordinator-mode filtering as a dynamic import from `restored-src/src/utils/toolPool.ts`.
- `restored-src/src/main.tsx` still owns the local `getInputPrompt(...)` and `maybeActivateProactive(...)` implementations.
- `restored-src/src/main.tsx` still owns structured output JSON schema parsing and SyntheticOutputTool insertion after this helper returns.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 17 | `preparePromptAndTools` | Reads the prompt, activates proactive mode before tool loading, builds the initial tool list, applies coordinator filtering, and returns `inputPrompt` plus `tools`. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 32 | effective prompt fallback | Converts an undefined prompt to an empty string before stdin/prompt reading. |
| 33 | prompt reading | Calls the caller-provided `getInputPrompt(...)` before tool loading. |
| 37 | prompt checkpoint | Preserves `action_after_input_prompt` immediately after prompt reading. |
| 42 | proactive activation | Calls the caller-provided `maybeActivateProactive(...)` before `getTools(...)`. |
| 43 | initial tool loading | Calls `getTools(toolPermissionContext)` to build built-in tools with permission filtering. |
| 47 | coordinator-mode gate | Preserves the `COORDINATOR_MODE` feature gate and `CLAUDE_CODE_COORDINATOR_MODE` environment gate. |
| 51 | coordinator dynamic import | Dynamically imports `applyCoordinatorToolFilter(...)`. |
| 54 | tools checkpoint | Preserves `action_tools_loaded` after coordinator filtering. |
| 56 | return values | Returns both `inputPrompt` and `tools` to `restored-src/src/main.tsx`. |

## Refactor Notes
- Keep `getInputPrompt(...)` local until stdin behavior gets a separate focused split.
- Keep `maybeActivateProactive(...)` local until proactive/brief startup state helpers are mapped together.
- Keep structured output insertion separate because it mutates `tools` after initial filtering.

## Open Questions
- Whether structured output JSON schema parsing should become the next bounded helper remains unconfirmed.
