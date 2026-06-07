# Risk Register

## Purpose
Collect cross-cutting risks that apply to future source cleanup.

## Source Facts
- The repository is reconstructed from source maps.
- `main.tsx`, `commands.ts`, `tools.ts`, `REPL.tsx`, MCP, plugin loading, and permissions are high-impact areas.
- The workspace currently has no `.git` directory metadata.

## Key Files
- `restored-src/src/main.tsx`
- `restored-src/src/commands.ts`
- `restored-src/src/tools.ts`
- `restored-src/src/screens/REPL.tsx`
- `restored-src/src/utils/permissions/*`

## Main Interfaces
Interfaces most likely to be relied on externally within the source tree:
- `Command`.
- `ToolUseContext`.
- `ToolPermissionContext`.
- `PermissionMode`.
- `QueryEngine`.

## Runtime Flow
Risks concentrate where startup, dynamic capability loading, permissions, UI state, and model/tool streaming intersect.

## Dependencies
Risk areas depend on auth, settings, policy, telemetry, plugins, MCP, feature flags, and terminal state.

## Risks
- Source map recovery may not preserve original module boundaries.
- Import timing can be behaviorally significant.
- Feature-gated code may be untestable without specific build flags.
- Permission and shell/file validation are security-sensitive.
- Dynamic plugin/MCP/skill loading can change behavior during a session.
- No standard test command has been identified in package metadata.

## Refactor Notes
Mitigations:
- Keep facade exports stable during first splits.
- Change one central file at a time.
- Add or document smoke checks before moving security-sensitive code.
- Record any unverified inference in the relevant doc.

## Open Questions
- Which local runtime smoke test is acceptable for future agents.

