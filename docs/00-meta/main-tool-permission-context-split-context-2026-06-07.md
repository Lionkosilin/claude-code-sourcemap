# Main Tool Permission Context Split Context - 2026-06-07

## Purpose
Record the context for extracting tool permission context initialization from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `prepareSdkSendUserMessageOptIn(baseTools)` in `restored-src/src/main.tsx`.
- The block calls `initializeToolPermissionContext(...)` from `restored-src/src/utils/permissions/permissionSetup.ts`.
- The block passes `allowedTools`, `disallowedTools`, `baseTools`, `permissionMode`, `allowDangerouslySkipPermissions`, and `addDir`.
- The block stores `toolPermissionContext` for later tool construction, context metrics, headless setup, and REPL setup.
- The block stores `overlyBroadBashPermissions` for later ant-only warning text.
- The block removes overly broad shell permissions for ant users with `removeDangerousPermissions(...)`.
- The block strips dangerous permissions under `feature('TRANSCRIPT_CLASSIFIER')` with `stripDangerousPermissionsForAutoMode(...)`.
- The block prints initialization warnings to stderr and calls `void assertMinVersion()`.

## Constraints
- Preserve ordering after SDK SendUserMessage opt-in and before MCP config promise setup.
- Preserve `void assertMinVersion()` as a non-blocking call.
- Preserve the `console.error(...)` warning output and Biome suppression comment.
- Return `overlyBroadBashPermissions` because later root action code reads it.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move tool permission context initialization and immediate warning/filter handling into a focused startup helper.

## Risks
- Returning only `toolPermissionContext` would break later ant-only warning rendering.
- Awaiting `assertMinVersion()` would change startup ordering.
- Moving downstream tool construction into this helper would increase scope and risk.

## Open Questions
- Whether later tool construction with `getTools(toolPermissionContext)` should become a separate helper remains unconfirmed.
