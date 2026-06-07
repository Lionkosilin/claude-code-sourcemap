# Tool Permission Context Preparation Index

## Purpose
Index the tool permission context helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/toolPermissionContextPreparation.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareToolPermissionContext(...)` at line 966 after SDK SendUserMessage opt-in.
- `restored-src/src/startup/toolPermissionContextPreparation.ts` imports permission initialization/filtering APIs, `feature`, `assertMinVersion`, and debug logging.
- `restored-src/src/main.tsx` still uses returned `toolPermissionContext` for tool construction, metrics, headless setup, and REPL setup.
- `restored-src/src/main.tsx` still uses returned `overlyBroadBashPermissions` for later ant-only warning rendering.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 13 | `PreparedToolPermissionContext` | Return type carrying the permission context and later-used overly broad shell permissions. |
| 18 | `prepareToolPermissionContext` | Initializes tool permission context, applies immediate safety filters, prints warnings, and starts min-version assertion. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 36 | `initializeToolPermissionContext` | Builds permission context from CLI allow/deny/base tools, permission mode, skip flag, and additional dirs. |
| 44 | context capture | Keeps mutable local context for immediate filtering before return. |
| 52 | ant-only broad permission check | Preserves original ant-only shell broad-rule handling. |
| 56 | `removeDangerousPermissions` | Removes overly broad shell permissions from the returned context. |
| 58 | auto-mode danger check | Applies dangerous-permission stripping under `TRANSCRIPT_CLASSIFIER`. |
| 59 | `stripDangerousPermissionsForAutoMode` | Preserves auto-mode safety filtering. |
| 63 | warning output | Prints initialization warnings to stderr immediately. |
| 67 | `assertMinVersion` | Preserves non-blocking minimum version assertion. |
| 69 | return values | Returns both values still needed later in `main.tsx`. |

## Refactor Notes
- Keep this helper before MCP config promise setup.
- Keep downstream tool construction separate because it depends on MCP, tool registries, and runtime session state.

## Open Questions
- Whether `getTools(toolPermissionContext)` and immediate tool-list adjustments should become the next bounded helper remains unconfirmed.
