# Prompt Options Index

## Purpose
Index the fallback-model and prompt option preparation helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/promptOptions.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `preparePromptOptions(options, fallbackModel)` at line 930 after `getIsNonInteractiveSession()`.
- `restored-src/src/startup/promptOptions.ts` imports `chalk`, `readFileSync`, `resolve`, `errorMessage`, and `getErrnoCode`.
- `restored-src/src/main.tsx` still owns later prompt addendum mutations for teammate, Chrome, custom instruction, proactive, and assistant flows.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 6 | `PreparedPromptOptions` | Return type carrying prepared `systemPrompt` and `appendSystemPrompt` values. |
| 11 | `preparePromptOptions` | Validates fallback-model compatibility and resolves `--system-prompt[-file]` plus `--append-system-prompt[-file]` values. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 19 | fallback-model equality check | Exits with the existing error when fallback and main model flags match. |
| 25 | initial system prompt value | Starts from `options.systemPrompt`. |
| 26 | system prompt file branch | Switches to file loading when `--system-prompt-file` is present. |
| 27 | system prompt conflict check | Rejects simultaneous `--system-prompt` and `--system-prompt-file`. |
| 32 | system prompt file resolve | Resolves the system prompt file path before reading. |
| 33 | system prompt file read | Reads the system prompt file as UTF-8. |
| 36 | system prompt ENOENT check | Emits the existing not-found error for missing system prompt files. |
| 46 | initial append system prompt value | Starts from `options.appendSystemPrompt`. |
| 47 | append system prompt file branch | Switches to file loading when `--append-system-prompt-file` is present. |
| 48 | append system prompt conflict check | Rejects simultaneous `--append-system-prompt` and `--append-system-prompt-file`. |
| 53 | append system prompt file resolve | Resolves the append system prompt file path before reading. |
| 54 | append system prompt file read | Reads the append system prompt file as UTF-8. |
| 57 | append system prompt ENOENT check | Emits the existing not-found error for missing append system prompt files. |
| 66 | return prepared prompts | Returns both prompt values for later mutation in `main.tsx`. |

## Refactor Notes
- Keep teammate, Chrome, and assistant prompt addenda outside this helper until those later dependencies are mapped.
- `resolve`, `errorMessage`, and `getErrnoCode` remain used elsewhere in `restored-src/src/main.tsx`; only `readFileSync` moved out completely.

## Open Questions
- Whether later prompt addendum composition should become a separate helper remains unconfirmed.
