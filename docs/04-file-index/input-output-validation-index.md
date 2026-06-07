# Input Output Validation Index

## Purpose
Index the input/output validation helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/inputOutputValidation.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `validateInputOutputOptions(...)` at line 989 after MCP config promise setup.
- `restored-src/src/startup/inputOutputValidation.ts` imports `writeToStderr`.
- `restored-src/src/main.tsx` still owns `inputFormat` and `outputFormat` mutation before validation.
- `restored-src/src/main.tsx` still reads the prompt with `getInputPrompt(...)` after validation.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 3 | `validateInputOutputOptions` | Validates root action input/output format compatibility and exits on invalid option combinations. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 20 | input format validation | Rejects unsupported input formats through `console.error(...)` and `process.exit(1)`. |
| 25 | stream-json output validation | Requires stream-json output when input is stream-json. |
| 32 | SDK URL validation | Requires stream-json input and output when SDK URL is set. |
| 41 | replay user messages validation | Requires stream-json input and output for replay mode. |
| 50 | partial messages validation | Requires print/non-interactive mode and stream-json output for partial messages. |
| 52 | partial messages error output | Preserves `writeToStderr(...)` output channel. |
| 58 | session persistence validation | Requires print/non-interactive mode for `--no-session-persistence`. |
| 59 | session persistence error output | Preserves `writeToStderr(...)` output channel. |

## Refactor Notes
- Keep SDK URL auto-format mutation separate because it changes `inputFormat`, `outputFormat`, `verbose`, and `print`.
- Keep prompt reading separate because invalid options should fail before stdin is consumed.

## Open Questions
- Whether SDK URL auto-format preparation should become an earlier bounded helper remains unconfirmed.
