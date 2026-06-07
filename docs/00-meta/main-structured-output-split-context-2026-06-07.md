# Main Structured Output Split Context - 2026-06-07

## Purpose
Record the context for extracting structured output JSON schema handling from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `preparePromptAndTools(...)` in `restored-src/src/main.tsx`.
- The block parses `options.jsonSchema` with `jsonParse(...)` only when `isSyntheticOutputToolEnabled({ isNonInteractiveSession })` is true.
- The block casts the parsed schema to `ToolInputJSONSchema`.
- The block calls `createSyntheticOutputTool(jsonSchema)`.
- When tool creation succeeds, the block appends `syntheticOutputResult.tool` to `tools`.
- Success telemetry uses `tengu_structured_output_enabled`.
- Failure telemetry uses `tengu_structured_output_failure` with `error: 'Invalid JSON schema'`.
- `jsonSchema` is still passed later to `runHeadless(...)` in `restored-src/src/main.tsx`.

## Constraints
- Preserve JSON parsing behavior and exception propagation.
- Preserve telemetry event names and metadata values.
- Preserve SyntheticOutputTool insertion after initial `getTools(...)` and coordinator filtering.
- Preserve the `jsonSchema` value for the later `runHeadless(...)` options object.
- Do not move headless execution or `runHeadless(...)`.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only structured output JSON schema parsing, SyntheticOutputTool creation, tool array insertion, and related telemetry into a focused startup helper.

## Risks
- Moving this block before prompt/tool loading would add SyntheticOutputTool before normal tool filtering.
- Swallowing `jsonParse(...)` errors would change invalid JSON behavior.
- Logging the detailed AJV error instead of the original generic value would change telemetry shape.

## Open Questions
- Whether later headless setup around `runHeadless(...)` should receive its own helper remains unconfirmed.
