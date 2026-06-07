# Main Prompt Tool Loading Split Context - 2026-06-07

## Purpose
Record the context for extracting the default root action prompt-reading and initial tool-loading sequence from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `validateInputOutputOptions(...)` in `restored-src/src/main.tsx`.
- The block reads the effective prompt through local `getInputPrompt(...)`.
- The block checkpoints `action_after_input_prompt` immediately after prompt reading.
- The block calls local `maybeActivateProactive(...)` before `getTools(...)` so proactive-only tools can be enabled before tool assembly.
- The block calls `getTools(toolPermissionContext)` and optionally applies `applyCoordinatorToolFilter(...)` from `restored-src/src/utils/toolPool.ts`.
- The block checkpoints `action_tools_loaded` after initial tool loading and coordinator filtering.
- The next block still owns structured output JSON schema parsing and SyntheticOutputTool insertion.

## Constraints
- Do not move the local `getInputPrompt(...)` implementation yet.
- Do not move the local `maybeActivateProactive(...)` implementation yet.
- Preserve checkpoint order.
- Preserve dynamic import behavior for `applyCoordinatorToolFilter(...)`.
- Preserve the existing coordinator-mode environment gate.
- Do not include structured output/SyntheticOutputTool insertion in this split.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only prompt reading, proactive activation, initial built-in tool loading, and coordinator-mode tool filtering into a focused startup helper.

## Risks
- Moving prompt reading later could change stdin consumption timing.
- Calling `getTools(...)` before proactive activation could omit proactive-only tools.
- Replacing the dynamic coordinator import with a static import could change module loading or circular dependency behavior.

## Open Questions
- Whether local `getInputPrompt(...)` should later move into a dedicated stdin/prompt helper remains unconfirmed.
- Whether structured output/SyntheticOutputTool insertion should become the next bounded helper remains unconfirmed.
