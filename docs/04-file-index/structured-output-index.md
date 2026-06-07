# Structured Output Index

## Purpose
Index the structured output helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/structuredOutput.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareStructuredOutput(...)` at line 1007 after prompt/tool loading and before setup.
- `restored-src/src/startup/structuredOutput.ts` imports `createSyntheticOutputTool(...)` and `isSyntheticOutputToolEnabled(...)`.
- `restored-src/src/startup/structuredOutput.ts` imports `jsonParse(...)` from `restored-src/src/utils/slowOperations.ts`.
- `restored-src/src/main.tsx` still passes the returned `jsonSchema` to `runHeadless(...)`.
- `restored-src/src/main.tsx` assigns `tools = structuredOutput.tools` so SyntheticOutputTool insertion is preserved.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 17 | `prepareStructuredOutput` | Parses structured output JSON schema, creates SyntheticOutputTool when enabled, appends it to the tool list, emits telemetry, and returns `jsonSchema` plus `tools`. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 26 | schema state | Initializes optional `jsonSchema` for later headless output options. |
| 27 | tool state | Preserves the incoming tool list unless SyntheticOutputTool is created. |
| 28 | enablement gate | Checks non-interactive SyntheticOutputTool eligibility and `jsonSchemaOption`. |
| 34 | JSON schema parsing | Parses `jsonSchemaOption` with `jsonParse(...)` and preserves thrown parse errors. |
| 37 | SyntheticOutputTool creation | Calls `createSyntheticOutputTool(jsonSchema)`. |
| 42 | tool insertion | Appends the synthetic tool after prior tool filtering. |
| 43 | success telemetry | Emits `tengu_structured_output_enabled`. |
| 52 | failure telemetry | Emits `tengu_structured_output_failure` with the original generic error value. |
| 59 | return values | Returns both `jsonSchema` and the possibly extended `tools` array. |

## Refactor Notes
- Keep this helper after prompt/tool loading so the synthetic tool bypasses normal user-controlled filtering as before.
- Keep headless execution outside this helper because `jsonSchema` is consumed later by `runHeadless(...)`.

## Open Questions
- Whether headless setup should become the next bounded helper remains unconfirmed.
