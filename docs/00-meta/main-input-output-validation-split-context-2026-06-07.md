# Main Input Output Validation Split Context - 2026-06-07

## Purpose
Record the context for extracting root action input/output format validation from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `prepareMcpConfigPromises(...)` in `restored-src/src/main.tsx`.
- The block ends before `effectivePrompt` and `getInputPrompt(...)`.
- The block validates `inputFormat`, `outputFormat`, `sdkUrl`, `options.replayUserMessages`, `effectiveIncludePartialMessages`, `options.sessionPersistence`, and `isNonInteractiveSession`.
- Invalid `inputFormat`, stream-json mismatch, SDK URL mismatch, and replay-user-messages mismatch use `console.error(...)` and `process.exit(1)`.
- Invalid `--include-partial-messages` and `--no-session-persistence` usage uses `writeToStderr(...)` and `process.exit(1)`.
- `inputFormat` and `outputFormat` are still used later by prompt reading, headless setup, telemetry, and output rendering.

## Constraints
- Preserve exact error messages and output channels.
- Preserve `process.exit(1)` behavior.
- Do not move `getInputPrompt(...)` or prompt reading.
- Do not move earlier SDK URL auto-format assignment.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only input/output format and related option validation into a focused startup helper.

## Risks
- Using `writeToStderr(...)` where the original used `console.error(...)` would alter stderr formatting and maybe newline behavior.
- Moving validation after `getInputPrompt(...)` would delay failures and could consume stdin before rejecting invalid options.
- Moving SDK URL auto-format assignment into this helper would increase scope because it mutates `inputFormat`, `outputFormat`, `verbose`, and `print`.

## Open Questions
- Whether SDK URL auto-format preparation should become its own earlier helper remains unconfirmed.
