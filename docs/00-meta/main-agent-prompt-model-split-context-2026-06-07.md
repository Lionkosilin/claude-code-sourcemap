# Main Agent Prompt Model Split Context - 2026-06-07

## Purpose
Record the context for extracting selected-agent initial prompt prepending and agent model fallback from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `selectMainThreadAgent(...)` in `restored-src/src/main.tsx`.
- The block ends before `setInitialMainLoopModel(getUserSpecifiedModelSetting() || null)` in `restored-src/src/main.tsx`.
- `inputPrompt` is produced earlier by `preparePromptAndTools(...)` and can be a `string` or an `AsyncIterable<string>`.
- The selected agent's `initialPrompt` is prepended only when `mainThreadAgentDefinition?.initialPrompt` exists.
- When `inputPrompt` is a string, the block prepends `initialPrompt` with a blank-line separator if user input already exists.
- When `inputPrompt` is a non-string falsy value, the block sets `inputPrompt` to `initialPrompt`.
- When `inputPrompt` is an `AsyncIterable`, the block intentionally avoids string interpolation.
- `effectiveModel` starts as `userSpecifiedModel`.
- When no user model is set and the selected agent has `model` not equal to `inherit`, the block parses the agent model with `parseUserSpecifiedModel(...)` from `restored-src/src/utils/model/model.ts`.
- The block writes `effectiveModel` through `setMainLoopModelOverride(...)` from `restored-src/src/bootstrap/state.ts`.

## Constraints
- Preserve the `AsyncIterable` guard so SDK stream-json input is not coerced to `[object Object]`.
- Preserve blank-line separation between agent initial prompt and existing string input.
- Preserve no-op behavior when the selected agent has no `initialPrompt`.
- Preserve user-specified model precedence over agent model.
- Preserve `model !== 'inherit'` before parsing an agent model.
- Preserve `setMainLoopModelOverride(...)` timing before later model/advisor setup.
- Do not move advisor model validation, teammate prompt merging, memory snapshot handling, resume handling, or session launch logic in this split.
- Do not modify `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only selected-agent initial prompt and agent model fallback preparation into a focused startup helper.

## Risks
- Coercing an `AsyncIterable` input prompt to a string would break SDK stream-json behavior.
- Changing model precedence could make an agent override an explicit user model.
- Moving advisor model setup into the same helper would broaden the dependency surface and risk error behavior changes.

## Open Questions
- Whether teammate-specific custom agent prompt merging should become a later helper remains unconfirmed.
