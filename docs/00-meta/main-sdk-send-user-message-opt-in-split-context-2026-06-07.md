# Main SDK SendUserMessage Opt-In Split Context - 2026-06-07

## Purpose
Record the context for extracting SDK SendUserMessage opt-in handling from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `prepareChannelFlags(options, isNonInteractiveSession)` in `restored-src/src/main.tsx`.
- The block ends before `initializeToolPermissionContext(...)`.
- The block is gated by `feature('KAIROS') || feature('KAIROS_BRIEF')` and `baseTools.length > 0`.
- The block lazy-requires `BRIEF_TOOL_NAME` and `LEGACY_BRIEF_TOOL_NAME` from `restored-src/src/tools/BriefTool/prompt.ts`.
- The block lazy-requires `isBriefEntitled` from `restored-src/src/tools/BriefTool/BriefTool.ts`.
- The block parses `baseTools` with `parseToolListFromCLI(...)` from `restored-src/src/utils/permissions/permissionSetup.ts`.
- When parsed base tools include `SendUserMessage` or `Brief` and `isBriefEntitled()` returns true, the block calls `setUserMsgOptIn(true)` from `restored-src/src/bootstrap/state.ts`.

## Constraints
- Preserve the feature gate to avoid leaking Brief tool-name strings into external builds.
- Preserve lazy `require(...)` calls for BriefTool modules.
- Preserve ordering before `initializeToolPermissionContext(...)`.
- Do not move later interactive/default-view Brief opt-in logic.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only SDK `--tools` SendUserMessage opt-in handling into a focused startup helper.

## Risks
- Moving this block after `initializeToolPermissionContext(...)` would change base-tool disallow filtering.
- Eager imports of BriefTool modules could change dead-code elimination behavior.
- Confusing `baseTools` with `allowedTools` would change the opt-in signal.

## Open Questions
- Whether later Brief/default-view opt-in logic should become a separate helper remains unconfirmed.
