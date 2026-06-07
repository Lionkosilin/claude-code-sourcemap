# Permission And Security

## Purpose
Document the permission system that decides whether tools may run, should ask the user, or must be denied.

## Source Facts
- `restored-src/src/types/permissions.ts` defines `PermissionMode` and `PermissionResult`.
- `restored-src/src/Tool.ts` defines a `ToolPermissionContext` type for tool runtime context.
- `restored-src/src/utils/permissions/PermissionMode.ts` defines permission mode helpers.
- `restored-src/src/utils/permissions/permissionSetup.ts` defines `initialPermissionModeFromCLI`, `parseToolListFromCLI`, `initializeToolPermissionContext`, and related setup functions.
- `restored-src/src/hooks/useCanUseTool.tsx` is imported by `REPL.tsx` for interactive permission checks.
- `restored-src/src/utils/permissions/permissions.ts` contains tool permission decision logic.

## Key Files
- `restored-src/src/types/permissions.ts`: permission type definitions.
- `restored-src/src/utils/permissions/permissionSetup.ts`: CLI/settings initialization.
- `restored-src/src/utils/permissions/permissions.ts`: runtime permission checks.
- `restored-src/src/hooks/useCanUseTool.tsx`: React hook for interactive approval.
- `restored-src/src/components/permissions`: UI components for permission management.

## Main Interfaces
- `PermissionMode`.
- `PermissionResult`.
- `ToolPermissionContext`.
- `initializeToolPermissionContext(...)`.
- `initialPermissionModeFromCLI(...)`.
- `parseToolListFromCLI(...)`.

## Runtime Flow
Startup resolves initial permission mode and rule sets from CLI flags, settings, managed policy, and defaults. During tool execution, each tool input is checked against tool-specific validation, allow/deny/ask rules, automated safety checks, and interactive prompts when available. The resulting permission decision controls execution or rejection.

## Dependencies
Permissions depend on settings, managed policy, tool schemas, filesystem validation, shell safety validators, React UI queues, and hooks.

## Risks
- `Tool.ts` and `types/permissions.ts` both expose permission-context-related types; avoid changing one without checking the other.
- Some agents/background contexts cannot show permission prompts.
- Filesystem and shell validation are high-risk security boundaries.

## Refactor Notes
Keep policy parsing, context initialization, and runtime decision evaluation separate. Add tests before changing shell, filesystem, or auto/bypass mode behavior.

## Open Questions
- The full managed policy matrix is not documented in this repository.

